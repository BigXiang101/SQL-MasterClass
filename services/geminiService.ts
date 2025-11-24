import { GoogleGenAI, Type } from "@google/genai";
import { Level, SqlResult, Language } from "../types";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please set REACT_APP_GEMINI_API_KEY or provided environment variable.");
  }
  return new GoogleGenAI({ apiKey });
};

export const executeSqlWithAi = async (level: Level, userSql: string, lang: Language): Promise<SqlResult> => {
  try {
    const ai = getAiClient();
    const isZh = lang === 'zh';
    
    const systemInstruction = `
      You are a SQL Engine and Tutor for a learning application.
      Your job is to simulate the execution of a SQL query based on a provided schema and virtual data.
      
      Schema Definition: Table '${level.schema.tableName}' with columns: ${level.schema.columns.map(c => `${c.name} (${c.type})`).join(', ')}.
      Context/Data Description: ${level.schema.sampleDataDescription}.
      
      Task:
      1. Analyze the User's SQL.
      2. If the SQL is syntactically invalid or references non-existent columns, return success: false.
      3. If the SQL is valid, simulate the result set (generate 3-5 rows of realistic mock data matching the query).
      4. Check if the User's SQL meets the 'Goal': "${level.goal}".
      
      Return ONLY JSON.
    `;

    const prompt = `
      User SQL: \`${userSql}\`
      
      Goal: ${level.goal}
      
      Generate a response in this JSON structure:
      {
        "success": boolean, // true if valid SQL
        "isGoalMet": boolean, // true if it achieves the specific goal
        "data": array of objects, // The result rows (empty if error)
        "columns": array of strings, // The column names in result
        "message": string, // Error message or "Query executed successfully" in ${isZh ? 'Simplified Chinese' : 'English'}
        "explanation": string // Brief educational explanation of what happened or why it failed in ${isZh ? 'Simplified Chinese' : 'English'}
      }
      
      IMPORTANT: Ensure 'message' and 'explanation' are written in ${isZh ? 'Simplified Chinese' : 'English'}.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    const result = JSON.parse(text);
    return result as SqlResult;

  } catch (error: any) {
    console.error("AI Error:", error);
    return {
      success: false,
      isGoalMet: false,
      data: [],
      columns: [],
      message: error.message || "An unexpected error occurred.",
      explanation: lang === 'zh' ? "系统错误，请重试。" : "We couldn't process your request due to a system error. Please try again."
    };
  }
};

export const getHintFromAi = async (level: Level, currentSql: string, lang: Language): Promise<string> => {
  try {
    const ai = getAiClient();
    const isZh = lang === 'zh';
    const prompt = `
      The user is stuck on a SQL learning level.
      Level Goal: "${level.goal}"
      Table Schema: ${level.schema.tableName} (${level.schema.columns.map(c => c.name).join(', ')})
      User's current code: "${currentSql}"
      
      Provide a helpful, encouraging hint in ${isZh ? 'Simplified Chinese' : 'English'}. 
      Do not give the full answer directly. Focus on the SQL concept: ${level.concept}.
      Keep it under 50 words.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });

    return response.text || (isZh ? "请检查拼写和表名。" : "Try reviewing the schema and keywords.");
  } catch (error) {
    return lang === 'zh' ? "检查拼写并确保选择了正确的表。" : "Check your spelling and ensure you are selecting from the correct table.";
  }
};