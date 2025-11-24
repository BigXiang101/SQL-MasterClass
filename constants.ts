

import { Difficulty, Domain, Level, KnowledgeItem, Badge, LeaderboardEntry } from './types';

export const UI_TEXT = {
  en: {
    runQuery: "Run Query",
    running: "Running...",
    getHint: "Get Hint",
    thinking: "Thinking...",
    missionGoal: "Mission Goal",
    schema: "Table Schema",
    dataPreview: "Data Preview",
    table: "Table",
    cheatSheet: "Cheat Sheet",
    levelComplete: "Level Complete!",
    levelCompleteDesc: "You nailed the query.",
    nextChallenge: "Next Challenge",
    rowsReturned: "rows returned",
    executionError: "Execution Error",
    querySuccessNoData: "Query executed successfully, but returned no rows.",
    curriculum: "Curriculum",
    knowledgeBase: "Knowledge Base",
    leaderboard: "Leaderboard",
    points: "XP",
    badges: "Badges",
    rank: "Rank",
    player: "Player",
    xp: "XP",
    congrats: "Congratulations!",
    badgeUnlocked: "New Badge Unlocked!",
    pointsEarned: "XP Earned",
    businessContext: "Business Scenario",
    whyItMatters: "Why This Matters",
    selectPath: "Select Your Career Path",
    foundationsTitle: "Phase 1: SQL Foundations",
    foundationsDesc: "Start here if you are new. Learn the core syntax used by every analyst.",
    careerTitle: "Phase 2: Career Specializations",
    careerDesc: "Apply your skills to real-world industry datasets.",
    backToHome: "Change Path",
    viewStructure: "Structure",
    viewData: "Preview Data",
    startButton: "Start Learning",
    viewTable: "Data Table",
    viewChart: "Visual Chart",
    noChartData: "Not enough numeric data to generate a chart.",
  },
  zh: {
    runQuery: "运行查询",
    running: "运行中...",
    getHint: "获取提示",
    thinking: "思考中...",
    missionGoal: "任务目标",
    schema: "表结构",
    dataPreview: "数据预览",
    table: "表名",
    cheatSheet: "知识速查",
    levelComplete: "关卡完成！",
    levelCompleteDesc: "查询非常完美。",
    nextChallenge: "下一关",
    rowsReturned: "行数据",
    executionError: "执行错误",
    querySuccessNoData: "查询执行成功，但未返回任何数据。",
    curriculum: "课程目录",
    knowledgeBase: "知识库",
    leaderboard: "排行榜",
    points: "经验值",
    badges: "徽章",
    rank: "排名",
    player: "玩家",
    xp: "经验",
    congrats: "恭喜！",
    badgeUnlocked: "解锁新徽章！",
    pointsEarned: "获得经验",
    businessContext: "业务场景",
    whyItMatters: "业务价值",
    selectPath: "选择你的职业路径",
    foundationsTitle: "第一阶段：SQL 基础训练营",
    foundationsDesc: "新手请从这里开始。学习每位分析师必备的核心语法。",
    careerTitle: "第二阶段：职业专项进阶",
    careerDesc: "将你的技能应用于真实的行业数据集。",
    backToHome: "切换路径",
    viewStructure: "结构定义",
    viewData: "数据样本",
    startButton: "开始学习",
    viewTable: "数据表格",
    viewChart: "可视化图表",
    noChartData: "没有足够的数字数据生成图表。",
  }
};

export const BADGES: Badge[] = [
  { 
    id: 'rookie', 
    name: { en: 'SQL Rookie', zh: 'SQL 新手' }, 
    description: { en: 'Complete Foundations Track', zh: '完成基础训练营' }, 
    icon: '🎓', 
    levelRequired: 109 
  },
  { 
    id: 'analyst', 
    name: { en: 'E-Com Analyst', zh: '电商分析师' }, 
    description: { en: 'Complete E-Commerce Track', zh: '完成电商分析课程' }, 
    icon: '🛒', 
    levelRequired: 4 
  },
  { 
    id: 'quant', 
    name: { en: 'Quant Master', zh: '量化大师' }, 
    description: { en: 'Complete Finance Track', zh: '完成金融分析课程' }, 
    icon: '📈', 
    levelRequired: 204 
  },
  { 
    id: 'scout', 
    name: { en: 'Top Scout', zh: '王牌球探' }, 
    description: { en: 'Complete Sports Track', zh: '完成体育分析课程' }, 
    icon: '🏀', 
    levelRequired: 302 
  }
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: '1', name: 'Alice_Data', points: 1250, isUser: false, avatar: '👩‍💻' },
  { id: '2', name: 'SQL_Wizard', points: 980, isUser: false, avatar: '🧙‍♂️' },
  { id: '3', name: 'QueryBot', points: 850, isUser: false, avatar: '🤖' },
];

export const KNOWLEDGE_BASE: KnowledgeItem[] = [
  {
    id: 'select',
    title: 'Basic Queries (SELECT)',
    title_zh: '基础查询 (SELECT)',
    content: 'The SELECT statement is used to select data from a database.',
    content_zh: 'SELECT 语句用于从数据库中选取数据。',
    syntax: 'SELECT column1, column2 FROM table_name;',
    example: 'SELECT name, email FROM users;',
  },
  {
    id: 'where',
    title: 'Filtering Data (WHERE)',
    title_zh: '数据过滤 (WHERE)',
    content: 'The WHERE clause is used to filter records that satisfy a specified condition.',
    content_zh: 'WHERE 子句用于提取满足指定条件的记录。',
    syntax: 'SELECT * FROM table_name WHERE condition;',
    example: "SELECT * FROM orders WHERE amount > 100;",
  },
  {
    id: 'calc',
    title: 'Calculations (+ - * /)',
    title_zh: '数值计算 (+ - * /)',
    content: 'You can perform arithmetic operations directly on columns.',
    content_zh: '你可以直接对列进行算术运算。',
    syntax: 'SELECT price * quantity FROM orders;',
    example: "SELECT salary * 1.1 AS new_salary FROM employees;",
  },
  {
    id: 'agg',
    title: 'Aggregations (COUNT, SUM)',
    title_zh: '聚合函数 (COUNT, SUM)',
    content: 'Aggregate functions calculate a set of values and return a single value.',
    content_zh: '聚合函数计算一组值并返回单个值。',
    syntax: 'SELECT COUNT(*) FROM table_name;',
    example: 'SELECT SUM(price) FROM sales;',
  },
  {
    id: 'group',
    title: 'Grouping (GROUP BY)',
    title_zh: '分组 (GROUP BY)',
    content: 'Groups rows that have the same values into summary rows.',
    content_zh: '将具有相同值的行分组为汇总行，通常与聚合函数配合使用。',
    syntax: 'SELECT dept, COUNT(*) FROM table GROUP BY dept;',
    example: "SELECT country, COUNT(*) FROM users GROUP BY country;",
  },
  {
    id: 'having',
    title: 'Filtering Groups (HAVING)',
    title_zh: '过滤分组 (HAVING)',
    content: 'The HAVING clause was added to SQL because the WHERE keyword could not be used with aggregate functions.',
    content_zh: 'HAVING 子句用于过滤聚合后的结果（例如过滤 SUM 后的值），因为 WHERE 不能与聚合函数一起使用。',
    syntax: 'SELECT dept, SUM(salary) FROM table GROUP BY dept HAVING SUM(salary) > 5000;',
    example: "SELECT user_id, COUNT(*) FROM orders GROUP BY user_id HAVING COUNT(*) > 5;",
  },
  {
    id: 'join',
    title: 'Joining Tables (JOIN)',
    title_zh: '连接表 (JOIN)',
    content: 'A JOIN clause is used to combine rows from two or more tables.',
    content_zh: 'JOIN 子句用于结合两个或多个表中的行。',
    syntax: 'SELECT * FROM table1 JOIN table2 ON table1.id = table2.id;',
    example: "SELECT u.name, o.amount FROM users u JOIN orders o ON u.id = o.user_id;",
  },
  {
    id: 'nulls',
    title: 'Handling NULLs (COALESCE)',
    title_zh: '处理空值 (COALESCE)',
    content: 'COALESCE returns the first non-null value in a list.',
    content_zh: 'COALESCE 返回列表中的第一个非空值。常用于将 NULL 替换为 0 或默认文本。',
    syntax: 'SELECT COALESCE(column_name, 0) FROM table;',
    example: "SELECT COALESCE(phone, 'No Phone') FROM users;",
  }
];

export const LEVELS: Level[] = [
  // ================= FOUNDATIONS TRACK (BOOTCAMP) =================
  {
    id: 100,
    domain: Domain.FOUNDATIONS,
    title: "Lesson 1: The SELECT Statement",
    title_zh: "第一课：SELECT 语句",
    difficulty: Difficulty.BEGINNER,
    scenario: "You are a new HR Intern at 'Global Corp'. The manager asks for a list of all employee names.",
    scenario_zh: "你是 'Global Corp' 的 HR 实习生。经理想要一份所有员工姓名的清单。",
    practicalApplication: "Retrieving specific columns reduces data load compared to selecting everything.",
    practicalApplication_zh: "检索特定列比选择所有内容能减少数据加载量。",
    description: "Retrieve the `first_name` and `last_name` of all employees.",
    description_zh: "检索所有员工的 `first_name` 和 `last_name`。",
    goal: "Select specific columns from employees.",
    goal_zh: "从 employees 表中选择特定列。",
    concept: "SELECT col1, col2",
    concept_zh: "基础列选择",
    initialCode: "SELECT ... \nFROM employees",
    schema: {
      tableName: "employees",
      columns: [
        { name: "emp_id", type: "INT", desc: "ID" },
        { name: "first_name", type: "VARCHAR", desc: "First Name" },
        { name: "last_name", type: "VARCHAR", desc: "Last Name" },
        { name: "dept_id", type: "INT", desc: "Department ID" }
      ],
      sampleDataDescription: "Employee directory.",
      sampleRows: [
        { emp_id: 1, first_name: "John", last_name: "Doe", dept_id: 101 },
        { emp_id: 2, first_name: "Jane", last_name: "Smith", dept_id: 102 },
      ]
    }
  },
  {
    id: 101,
    domain: Domain.FOUNDATIONS,
    title: "Lesson 2: Filtering with WHERE",
    title_zh: "第二课：使用 WHERE 过滤",
    difficulty: Difficulty.BEGINNER,
    scenario: "The Sales Manager only wants to see employees in the 'Sales' department (dept_id = 102).",
    scenario_zh: "销售经理只想查看 'Sales' 部门（dept_id = 102）的员工。",
    practicalApplication: "Filtering reduces noise and focuses analysis on relevant segments.",
    practicalApplication_zh: "过滤可以减少噪音，将分析集中在相关部分。",
    description: "Select all columns for employees where `dept_id` is 102.",
    description_zh: "查询 `dept_id` 为 102 的员工的所有列。",
    goal: "Filter by department ID.",
    goal_zh: "按部门 ID 筛选。",
    concept: "WHERE condition",
    concept_zh: "条件筛选",
    initialCode: "SELECT * \nFROM employees \nWHERE ...",
    schema: {
      tableName: "employees",
      columns: [
        { name: "emp_id", type: "INT", desc: "ID" },
        { name: "name", type: "VARCHAR", desc: "Full Name" },
        { name: "dept_id", type: "INT", desc: "Dept Code" },
        { name: "salary", type: "INT", desc: "Annual Salary" }
      ],
      sampleDataDescription: "Staff list with department codes.",
      sampleRows: [
        { emp_id: 1, name: "Alice", dept_id: 101, salary: 50000 },
        { emp_id: 2, name: "Bob", dept_id: 102, salary: 60000 },
        { emp_id: 3, name: "Charlie", dept_id: 102, salary: 62000 },
      ]
    }
  },
  {
    id: 102,
    domain: Domain.FOUNDATIONS,
    title: "Lesson 3: Sorting and Limits",
    title_zh: "第三课：排序与限制",
    difficulty: Difficulty.BEGINNER,
    scenario: "We need to find the top 3 highest earners for the end-of-year bonus review.",
    scenario_zh: "我们需要找出薪水最高的前 3 名员工，进行年终奖金评估。",
    practicalApplication: "Ranking data is essential for finding outliers or top performers.",
    practicalApplication_zh: "对数据进行排名对于发现异常值或表现最好的人员至关重要。",
    description: "Select name and salary, order by salary descending, and limit to 3.",
    description_zh: "选择姓名和薪水，按薪水降序排列，并限制为 3 条。",
    goal: "Order by salary DESC LIMIT 3.",
    goal_zh: "按薪水降序排序并限制前 3。",
    concept: "ORDER BY ... DESC LIMIT ...",
    concept_zh: "排序与行数限制",
    initialCode: "SELECT name, salary \nFROM employees \nORDER BY ... \nLIMIT ...",
    chartConfig: { type: 'bar', xKey: 'name', yKey: 'salary', label: 'Salary' },
    schema: {
      tableName: "employees",
      columns: [
        { name: "emp_id", type: "INT", desc: "ID" },
        { name: "name", type: "VARCHAR", desc: "Name" },
        { name: "salary", type: "INT", desc: "Salary" }
      ],
      sampleDataDescription: "Salary data.",
      sampleRows: [
        { emp_id: 5, name: "Director X", salary: 120000 },
        { emp_id: 2, name: "Manager Y", salary: 95000 },
        { emp_id: 8, name: "Intern Z", salary: 30000 },
      ]
    }
  },
  {
    id: 103,
    domain: Domain.FOUNDATIONS,
    title: "Lesson 4: Aggregation (SUM/COUNT)",
    title_zh: "第四课：聚合函数 (SUM/COUNT)",
    difficulty: Difficulty.BEGINNER,
    scenario: "Finance needs to know the total monthly salary cost for the company.",
    scenario_zh: "财务部需要知道公司每月的总薪资成本。",
    practicalApplication: "Aggregates summarize raw data into metrics (KPIs).",
    practicalApplication_zh: "聚合函数将原始数据汇总为关键指标 (KPI)。",
    description: "Calculate the sum of all salaries.",
    description_zh: "计算所有薪水的总和。",
    goal: "Use SUM(salary).",
    goal_zh: "使用 SUM(salary)。",
    concept: "SUM()",
    concept_zh: "求和函数",
    initialCode: "SELECT ...(salary) as total_cost \nFROM employees",
    schema: {
      tableName: "employees",
      columns: [
        { name: "name", type: "VARCHAR", desc: "Name" },
        { name: "salary", type: "INT", desc: "Salary" }
      ],
      sampleDataDescription: "Payroll data.",
      sampleRows: [
        { name: "A", salary: 5000 },
        { name: "B", salary: 6000 },
      ]
    }
  },
  {
    id: 104,
    domain: Domain.FOUNDATIONS,
    title: "Lesson 5: Grouping Data",
    title_zh: "第五课：数据分组",
    difficulty: Difficulty.INTERMEDIATE,
    scenario: "Now, Finance wants to see the average salary PER department.",
    scenario_zh: "现在，财务部想查看“每个”部门的平均薪水。",
    practicalApplication: "GROUP BY allows you to compare metrics across different segments.",
    practicalApplication_zh: "GROUP BY 允许你比较不同细分市场的指标。",
    description: "Select `dept_id` and the average salary (`AVG`) for each department.",
    description_zh: "查询 `dept_id` 和每个部门的平均薪水 (`AVG`)。",
    goal: "Group by dept_id and calculate avg.",
    goal_zh: "按 dept_id 分组并计算平均值。",
    concept: "GROUP BY",
    concept_zh: "分组统计",
    initialCode: "SELECT dept_id, AVG(salary) \nFROM employees \nGROUP BY ...",
    chartConfig: { type: 'bar', xKey: 'dept_id', yKey: 'avg_salary', label: 'Avg Salary' },
    schema: {
      tableName: "employees",
      columns: [
        { name: "name", type: "VARCHAR", desc: "Name" },
        { name: "dept_id", type: "INT", desc: "Dept" },
        { name: "salary", type: "INT", desc: "Salary" }
      ],
      sampleDataDescription: "Employees in different depts.",
      sampleRows: [
        { name: "A", dept_id: 101, salary: 5000 },
        { name: "B", dept_id: 101, salary: 7000 },
        { name: "C", dept_id: 102, salary: 6000 },
      ]
    }
  },
  {
    id: 105,
    domain: Domain.FOUNDATIONS,
    title: "Lesson 6: Introduction to JOINS",
    title_zh: "第六课：JOIN 连接简介",
    difficulty: Difficulty.INTERMEDIATE,
    scenario: "We have employee names in one table and department names in another. Match them up.",
    scenario_zh: "我们在一个表中有员工姓名，在另一个表中有部门名称。把它们匹配起来。",
    practicalApplication: "Data is normalized (split) across tables to save space. JOINs reconstruct the view.",
    practicalApplication_zh: "数据通常归一化（拆分）存储在多个表中。JOIN 用于重构完整视图。",
    description: "Join `employees` and `departments` on `dept_id`. Select employee name and department name.",
    description_zh: "通过 `dept_id` 连接 `employees` 和 `departments` 表。选择员工姓名和部门名称。",
    goal: "INNER JOIN two tables.",
    goal_zh: "内连接两个表。",
    concept: "INNER JOIN",
    concept_zh: "内连接",
    initialCode: "SELECT e.name, d.dept_name \nFROM employees e \nJOIN departments d ON ...",
    schema: {
      tableName: "employees_and_departments",
      columns: [
        { name: "employees.dept_id", type: "INT", desc: "Foreign Key" },
        { name: "departments.dept_id", type: "INT", desc: "Primary Key" }
      ],
      sampleDataDescription: "Two conceptual tables: employees (id, name, dept_id) and departments (dept_id, dept_name).",
      sampleRows: [
        { "e.name": "Alice", "e.dept_id": 101, "d.dept_id": 101, "d.dept_name": "HR" },
        { "e.name": "Bob", "e.dept_id": 102, "d.dept_id": 102, "d.dept_name": "Sales" },
      ]
    }
  },
  {
    id: 106,
    domain: Domain.FOUNDATIONS,
    title: "Lesson 7: Calculations & Math",
    title_zh: "第七课：数值计算",
    difficulty: Difficulty.INTERMEDIATE,
    scenario: "Inflation is up! Management wants to simulate a 5% salary increase for everyone.",
    scenario_zh: "通货膨胀来了！管理层想模拟给所有人加薪 5%。",
    practicalApplication: "SQL can perform real-time arithmetic. No need to export to Excel for basic math.",
    practicalApplication_zh: "SQL 可以执行实时算术运算。无需导出到 Excel 进行基础计算。",
    description: "Select `name`, `salary`, and a new column `projected_salary` (salary * 1.05).",
    description_zh: "选择 `name`，`salary`，以及一个新列 `projected_salary` (即 salary * 1.05)。",
    goal: "Perform arithmetic on a column.",
    goal_zh: "对列执行算术运算。",
    concept: "Arithmetic (+ - * /)",
    concept_zh: "算术运算符 (+ - * /)",
    initialCode: "SELECT name, salary, \n       ... as projected_salary \nFROM employees",
    schema: {
      tableName: "employees",
      columns: [
        { name: "name", type: "VARCHAR", desc: "Name" },
        { name: "salary", type: "INT", desc: "Current Salary" }
      ],
      sampleDataDescription: "Employee payroll.",
      sampleRows: [
        { name: "Alice", salary: 50000 },
        { name: "Bob", salary: 60000 }
      ]
    }
  },
  {
    id: 107,
    domain: Domain.FOUNDATIONS,
    title: "Lesson 8: Date Logic & Functions",
    title_zh: "第八课：日期逻辑与函数",
    difficulty: Difficulty.INTERMEDIATE,
    scenario: "We need to find all employees who were hired in the year 2023 for their annual review.",
    scenario_zh: "我们需要找出所有在 2023 年入职的员工，进行年度评估。",
    practicalApplication: "Working with dates (extracting years, months, days) is a daily task for analysts.",
    practicalApplication_zh: "处理日期（提取年、月、日）是分析师的日常任务。",
    description: "Select `name` and `hire_date` where the year of `hire_date` is 2023.",
    description_zh: "选择 `hire_date` 年份为 2023 的员工 `name` 和 `hire_date`。",
    goal: "Use YEAR() function in WHERE.",
    goal_zh: "在 WHERE 中使用 YEAR() 函数。",
    concept: "YEAR(date_column)",
    concept_zh: "日期函数 YEAR()",
    initialCode: "SELECT name, hire_date \nFROM employees \nWHERE YEAR(...) = ...",
    schema: {
      tableName: "employees",
      columns: [
        { name: "emp_id", type: "INT", desc: "ID" },
        { name: "name", type: "VARCHAR", desc: "Name" },
        { name: "hire_date", type: "DATE", desc: "Date Joined" }
      ],
      sampleDataDescription: "Staff records with hire dates.",
      sampleRows: [
        { emp_id: 1, name: "Alice", hire_date: "2023-05-15" },
        { emp_id: 2, name: "Bob", hire_date: "2022-11-20" },
        { emp_id: 3, name: "Charlie", hire_date: "2023-01-10" }
      ]
    }
  },
  {
    id: 108,
    domain: Domain.FOUNDATIONS,
    title: "Capstone 1: Department Analysis",
    title_zh: "综合应用 1：部门成本分析",
    difficulty: Difficulty.ADVANCED,
    scenario: "CEO's Request: 'I need a report showing each Department Name and the Total Salary spending, sorted by the most expensive department first.'",
    scenario_zh: "CEO 要求：'我需要一份报告，显示每个部门名称和总薪资支出，并按支出最高的部门排序。'",
    practicalApplication: "combining JOINS, AGGREGATION, and SORTING is the bread and butter of reporting.",
    practicalApplication_zh: "结合 JOIN、聚合和排序是报表制作的核心技能。",
    description: "Join Employees and Departments. Select `dept_name` and `SUM(salary)`. Group by name. Order by sum descending.",
    description_zh: "连接员工表和部门表。选择 `dept_name` 和 `SUM(salary)`。按名称分组。按总和降序排列。",
    goal: "Combine JOIN, GROUP BY, SUM, ORDER BY.",
    goal_zh: "结合 JOIN, GROUP BY, SUM, ORDER BY。",
    concept: "Capstone Project",
    concept_zh: "综合项目",
    initialCode: "SELECT d.dept_name, SUM(e.salary) as total_spend \nFROM employees e \nJOIN ... \nGROUP BY ... \nORDER BY ...",
    chartConfig: { type: 'bar', xKey: 'dept_name', yKey: 'total_spend', label: 'Total Spend' },
    schema: {
      tableName: "emp_dept_relational",
      columns: [
        { name: "employees.salary", type: "INT", desc: "Salary" },
        { name: "employees.dept_id", type: "INT", desc: "FK" },
        { name: "departments.dept_id", type: "INT", desc: "PK" },
        { name: "departments.dept_name", type: "VARCHAR", desc: "Dept Name" }
      ],
      sampleDataDescription: "Relational data across two tables.",
      sampleRows: [
        { "d.dept_name": "Engineering", "total_spend": 150000 },
        { "d.dept_name": "HR", "total_spend": 80000 }
      ]
    }
  },
  {
    id: 109,
    domain: Domain.FOUNDATIONS,
    title: "Capstone 2: High-Value Orders",
    title_zh: "综合应用 2：高价值订单分析",
    difficulty: Difficulty.ADVANCED,
    scenario: "Marketing wants to reward big spenders. Find all orders where the total value (price * quantity) exceeds $500.",
    scenario_zh: "市场部想奖励大客户。找出所有总价值（价格 * 数量）超过 $500 的订单。",
    practicalApplication: "You often need to calculate a metric first, then filter based on that result using HAVING.",
    practicalApplication_zh: "通常你需要先计算一个指标，然后使用 HAVING 基于该结果进行筛选。",
    description: "Calculate `SUM(price * quantity)` for each `order_id`. Filter groups where this sum > 500.",
    description_zh: "为每个 `order_id` 计算 `SUM(price * quantity)`。筛选总和 > 500 的分组。",
    goal: "Use GROUP BY and HAVING with Math.",
    goal_zh: "结合算术运算使用 GROUP BY 和 HAVING。",
    concept: "GROUP BY & HAVING",
    concept_zh: "分组与过滤",
    initialCode: "SELECT order_id, SUM(price * quantity) as total_value \nFROM order_items \nGROUP BY ... \nHAVING ...",
    schema: {
      tableName: "order_items",
      columns: [
        { name: "order_id", type: "INT", desc: "ID" },
        { name: "product_name", type: "VARCHAR", desc: "Item" },
        { name: "price", type: "DECIMAL", desc: "Unit Price" },
        { name: "quantity", type: "INT", desc: "Qty" }
      ],
      sampleDataDescription: "Line items for orders.",
      sampleRows: [
        { order_id: 101, price: 50, quantity: 2 },
        { order_id: 101, price: 100, quantity: 1 },
        { order_id: 102, price: 10, quantity: 5 },
      ]
    }
  },

  // ================= E-COMMERCE TRACK (ADVANCED) =================
  {
    id: 1,
    domain: Domain.ECOMMERCE,
    title: "1. User Base Overview",
    title_zh: "1. 用户概况概览",
    difficulty: Difficulty.BEGINNER,
    scenario: "You are a Data Analyst at 'ShopStream'. The CEO wants to know who our users are.",
    scenario_zh: "你是 'ShopStream' 的数据分析师。CEO 想知道我们的用户群体是谁。",
    practicalApplication: "Before analyzing behavior, you must understand the raw entity data available to you.",
    practicalApplication_zh: "在分析用户行为之前，必须先了解现有的原始实体数据。",
    description: "Retrieve all columns for all users.",
    description_zh: "检索所有用户的所有列信息。",
    goal: "Select everything from the users table.",
    goal_zh: "从 users 表中查询所有内容。",
    concept: "SELECT *",
    concept_zh: "全量查询",
    initialCode: "-- Write your SQL here\nSELECT * FROM users",
    schema: {
      tableName: "users",
      columns: [
        { name: "user_id", type: "INT", desc: "ID" },
        { name: "username", type: "VARCHAR", desc: "Handle" },
        { name: "email", type: "VARCHAR", desc: "Contact" },
        { name: "status", type: "VARCHAR", desc: "active/inactive" }
      ],
      sampleDataDescription: "100 registered users.",
      sampleRows: [
        { user_id: 101, username: "alice_w", email: "alice@example.com", status: "active" },
        { user_id: 102, username: "bob_dev", email: "bob@work.net", status: "inactive" },
        { user_id: 103, username: "charlie_1", email: "  Charlie@GMAIL.com ", status: "active" },
      ]
    }
  },
  {
    id: 2,
    domain: Domain.ECOMMERCE,
    title: "2. Data Cleaning: Email Prep",
    title_zh: "2. 数据清洗：邮箱预处理",
    difficulty: Difficulty.INTERMEDIATE,
    scenario: "Marketing wants to send a newsletter, but user inputs are messy (mixed case, spaces).",
    scenario_zh: "市场部想发送时事通讯，但用户输入的数据很乱（大小写混合，有空格）。",
    practicalApplication: "Real-world data is dirty. Pre-processing (Standardization) is crucial for matching.",
    practicalApplication_zh: "现实世界的数据是脏的。预处理（标准化）对于匹配至关重要。",
    description: "Clean the email addresses: convert to lowercase and remove spaces.",
    description_zh: "清洗邮箱地址：转换为小写并去除空格。",
    goal: "Select username and cleaned email.",
    goal_zh: "选择用户名并生成清洗后的邮箱。",
    concept: "LOWER() & TRIM()",
    concept_zh: "文本清洗函数",
    initialCode: "SELECT username, \n       ... as clean_email \nFROM users",
    schema: {
      tableName: "users",
      columns: [
        { name: "user_id", type: "INT", desc: "ID" },
        { name: "username", type: "VARCHAR", desc: "Handle" },
        { name: "email", type: "VARCHAR", desc: "Messy inputs" }
      ],
      sampleDataDescription: "Users with messy email formatting.",
      sampleRows: [
        { user_id: 101, username: "dave", email: " Dave@Email.com " },
        { user_id: 102, username: "eve", email: "EVE@HOST.NET" }
      ]
    }
  },
  {
    id: 3,
    domain: Domain.ECOMMERCE,
    title: "3. Missing Data (NULL Handling)",
    title_zh: "3. 缺失数据处理 (NULL)",
    difficulty: Difficulty.ADVANCED,
    scenario: "We want to contact users by phone, but some users haven't provided a number.",
    scenario_zh: "我们要通过电话联系用户，但有些用户没有提供号码。",
    practicalApplication: "NULLs can break applications. Replacing them with defaults is a common ETL task.",
    practicalApplication_zh: "NULL 值可能会破坏应用程序。将其替换为默认值是常见的 ETL 任务。",
    description: "Select `username` and `phone`. If phone is NULL, display 'No Phone Provided'.",
    description_zh: "查询 `username` 和 `phone`。如果 phone 为 NULL，则显示 'No Phone Provided'。",
    goal: "Use COALESCE to handle NULLs.",
    goal_zh: "使用 COALESCE 处理空值。",
    concept: "COALESCE()",
    concept_zh: "空值合并",
    initialCode: "SELECT username, \n       COALESCE(..., '...') as contact_phone \nFROM users",
    schema: {
      tableName: "users",
      columns: [
        { name: "user_id", type: "INT", desc: "ID" },
        { name: "username", type: "VARCHAR", desc: "Name" },
        { name: "phone", type: "VARCHAR", desc: "Phone Number (Nullable)" }
      ],
      sampleDataDescription: "User contact info with gaps.",
      sampleRows: [
        { user_id: 1, username: "Alice", phone: "555-1234" },
        { user_id: 2, username: "Bob", phone: null },
        { user_id: 3, username: "Charlie", phone: null },
      ]
    }
  },

  // ================= FINANCE TRACK (ADVANCED) =================
  {
    id: 201,
    domain: Domain.FINANCE,
    title: "1. Credit Risk Scoring",
    title_zh: "1. 信用风险评分",
    difficulty: Difficulty.INTERMEDIATE,
    scenario: "We need to label loan applicants based on credit scores.",
    scenario_zh: "我们需要根据信用分给贷款申请人打标签。",
    practicalApplication: "Business logic often creates new categories (bucketing) from raw numbers.",
    practicalApplication_zh: "业务逻辑通常需要将原始数字转换为新的类别（分桶）。",
    description: "Create 'risk_level': 'Low' if score > 750, else 'High'.",
    description_zh: "创建 'risk_level'：分数 > 750 为 'Low'，否则为 'High'。",
    goal: "Use CASE WHEN for logic.",
    goal_zh: "使用 CASE WHEN 进行逻辑判断。",
    concept: "CASE WHEN",
    concept_zh: "条件逻辑",
    initialCode: "SELECT applicant_id, score, \n  CASE \n    WHEN ... \n  END as risk_level \nFROM applicants",
    schema: {
      tableName: "applicants",
      columns: [
        { name: "applicant_id", type: "INT", desc: "ID" },
        { name: "name", type: "VARCHAR", desc: "Name" },
        { name: "score", type: "INT", desc: "FICO Score" }
      ],
      sampleDataDescription: "Loan applicants.",
      sampleRows: [
        { applicant_id: 1, name: "John", score: 780 },
        { applicant_id: 2, name: "Jane", score: 620 },
      ]
    }
  },
  {
    id: 202,
    domain: Domain.FINANCE,
    title: "2. Running Totals (Window Func)",
    title_zh: "2. 累计总额 (窗口函数)",
    difficulty: Difficulty.ADVANCED,
    scenario: "Analyze the cash flow. We need to see the balance accumulation transaction by transaction.",
    scenario_zh: "分析现金流。我们需要逐笔交易查看余额累积情况。",
    practicalApplication: "Window functions allow calculations across rows related to the current row (e.g., Running Total).",
    practicalApplication_zh: "窗口函数允许跨行计算（例如累计总和），这在金融中非常重要。",
    description: "Calculate a running total of the `amount` ordered by `txn_date`.",
    description_zh: "按 `txn_date` 排序计算 `amount` 的累计总和。",
    goal: "Use SUM() OVER (ORDER BY ...).",
    goal_zh: "使用 SUM() OVER (ORDER BY ...)。",
    concept: "Window Functions",
    concept_zh: "窗口函数",
    initialCode: "SELECT txn_id, txn_date, amount, \n       SUM(amount) OVER (ORDER BY ...) as running_balance \nFROM transactions",
    chartConfig: { type: 'line', xKey: 'txn_date', yKey: 'running_balance', label: 'Balance' },
    schema: {
      tableName: "transactions",
      columns: [
        { name: "txn_id", type: "INT", desc: "ID" },
        { name: "txn_date", type: "DATE", desc: "Date" },
        { name: "amount", type: "DECIMAL", desc: "Value" }
      ],
      sampleDataDescription: "Bank ledger.",
      sampleRows: [
        { txn_id: 1, txn_date: "2023-01-01", amount: 1000 },
        { txn_id: 2, txn_date: "2023-01-02", amount: -200 },
        { txn_id: 3, txn_date: "2023-01-03", amount: 500 },
      ]
    }
  },
  {
    id: 204,
    domain: Domain.FINANCE,
    title: "3. Fraud Detection (Flags)",
    title_zh: "3. 欺诈检测 (标记)",
    difficulty: Difficulty.ADVANCED,
    scenario: "Identify suspicious transactions. Any transaction over $10,000 should be flagged.",
    scenario_zh: "识别可疑交易。任何超过 10,000 美元的交易都应被标记。",
    practicalApplication: "Rule-based systems use SQL to flag anomalies for human review.",
    practicalApplication_zh: "基于规则的系统使用 SQL 标记异常情况以供人工审查。",
    description: "Select ID and amount. Add column `is_suspicious` (1 if amount > 10000, else 0).",
    description_zh: "选择 ID 和金额。添加列 `is_suspicious`（如果金额 > 10000 则为 1，否则为 0）。",
    goal: "Flag data based on thresholds.",
    goal_zh: "基于阈值标记数据。",
    concept: "CASE / Boolean Logic",
    concept_zh: "布尔逻辑",
    initialCode: "SELECT txn_id, amount, \n       CASE WHEN ... THEN 1 ELSE 0 END as is_suspicious \nFROM transactions",
    schema: {
      tableName: "transactions",
      columns: [
        { name: "txn_id", type: "INT", desc: "ID" },
        { name: "amount", type: "DECIMAL", desc: "Amount" },
        { name: "country", type: "VARCHAR", desc: "Origin" }
      ],
      sampleDataDescription: "Transactions stream.",
      sampleRows: [
        { txn_id: 99, amount: 500, country: "US" },
        { txn_id: 100, amount: 15000, country: "US" },
      ]
    }
  },

  // ================= SPORTS TRACK =================
  {
    id: 301,
    domain: Domain.SPORTS,
    title: "1. Top Scorer Hunt",
    title_zh: "1. 寻找得分王",
    difficulty: Difficulty.BEGINNER,
    scenario: "Identify players averaging more than 20 points per game.",
    scenario_zh: "找出场均得分超过 20 分的球员。",
    practicalApplication: "Filtering on performance thresholds.",
    practicalApplication_zh: "基于绩效阈值进行筛选。",
    description: "Select player_name and ppg where ppg > 20.",
    description_zh: "选择 ppg > 20 的球员姓名和得分。",
    goal: "Filter players table.",
    goal_zh: "筛选球员表。",
    concept: "Basic Filtering",
    concept_zh: "基础过滤",
    initialCode: "SELECT player_name, ppg \nFROM player_stats \nWHERE ...",
    chartConfig: { type: 'bar', xKey: 'player_name', yKey: 'ppg', label: 'Points Per Game' },
    schema: {
      tableName: "player_stats",
      columns: [
        { name: "player_name", type: "VARCHAR", desc: "Name" },
        { name: "ppg", type: "DECIMAL", desc: "Points Per Game" },
        { name: "team", type: "VARCHAR", desc: "Team Code" }
      ],
      sampleDataDescription: "Season averages.",
      sampleRows: [
        { player_name: "LeBron", ppg: 27.1, team: "LAL" },
        { player_name: "Curry", ppg: 29.5, team: "GSW" },
      ]
    }
  },
  {
    id: 302,
    domain: Domain.SPORTS,
    title: "2. Performance vs Average",
    title_zh: "2. 表现与平均水平对比",
    difficulty: Difficulty.ADVANCED,
    scenario: "Which players are scoring above the league average?",
    scenario_zh: "哪些球员的得分高于联盟平均水平？",
    practicalApplication: "Comparing individuals to the population mean (Subqueries) is a key statistical method.",
    practicalApplication_zh: "将个体与总体平均值进行比较（子查询）是一种关键的统计方法。",
    description: "Select players where ppg is greater than the average ppg of all players.",
    description_zh: "选择 ppg 大于所有球员平均 ppg 的球员。",
    goal: "Use a Subquery in WHERE clause.",
    goal_zh: "在 WHERE 子句中使用子查询。",
    concept: "Subqueries",
    concept_zh: "子查询",
    initialCode: "SELECT player_name, ppg \nFROM player_stats \nWHERE ppg > (SELECT ... )",
    chartConfig: { type: 'bar', xKey: 'player_name', yKey: 'ppg', label: 'Points > Avg' },
    schema: {
      tableName: "player_stats",
      columns: [
        { name: "player_name", type: "VARCHAR", desc: "Name" },
        { name: "ppg", type: "DECIMAL", desc: "Points" }
      ],
      sampleDataDescription: "Player statistics.",
      sampleRows: [
        { player_name: "Star A", ppg: 30.0 },
        { player_name: "Average Joe", ppg: 10.0 },
        { player_name: "Bench B", ppg: 5.0 },
      ]
    }
  }
];
