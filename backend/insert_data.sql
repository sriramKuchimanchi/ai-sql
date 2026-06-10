-- ============================================================
--  QueryMind — Insert Data (10 rows per table)
--  Columns match EXACTLY the order defined in seed.sql
--  Run: psql -U postgres -d student_db -f insert_data.sql
-- ============================================================

-- Clear existing data and reset IDs
TRUNCATE submissions, enrollments, assignments, students, courses RESTART IDENTITY CASCADE;


-- ============================================================
--  TABLE 1: STUDENTS
--  id | name | email | age | gender | department | year | gpa | enrolled_at
-- ============================================================

INSERT INTO students (name, email, age, gender, department, year, gpa, enrolled_at) VALUES
  ('Ravi Kumar',      'ravi.kumar@uni.edu',      20, 'Male',   'Computer Science', 2, 3.75, '2023-08-15'),
  ('Priya Sharma',    'priya.sharma@uni.edu',    21, 'Female', 'Computer Science', 3, 3.90, '2022-08-15'),
  ('Arjun Reddy',     'arjun.reddy@uni.edu',     19, 'Male',   'Mathematics',      1, 3.50, '2024-08-15'),
  ('Sneha Patel',     'sneha.patel@uni.edu',     22, 'Female', 'Physics',          4, 3.20, '2021-08-15'),
  ('Mohammed Ali',    'mohammed.ali@uni.edu',    20, 'Male',   'Engineering',      2, 3.65, '2023-08-15'),
  ('Divya Nair',      'divya.nair@uni.edu',      21, 'Female', 'Computer Science', 3, 3.80, '2022-08-15'),
  ('Kiran Verma',     'kiran.verma@uni.edu',     19, 'Male',   'Mathematics',      1, 3.40, '2024-08-15'),
  ('Anjali Singh',    'anjali.singh@uni.edu',    22, 'Female', 'Engineering',      4, 2.95, '2021-08-15'),
  ('Rohit Gupta',     'rohit.gupta@uni.edu',     20, 'Male',   'Physics',          2, 3.10, '2023-08-15'),
  ('Lakshmi Iyer',    'lakshmi.iyer@uni.edu',    21, 'Female', 'Computer Science', 3, 3.95, '2022-08-15');

-- IDs assigned: Ravi=1, Priya=2, Arjun=3, Sneha=4, Mohammed=5
--               Divya=6, Kiran=7, Anjali=8, Rohit=9, Lakshmi=10


-- ============================================================
--  TABLE 2: COURSES
--  id | code | title | department | credits | instructor
-- ============================================================

INSERT INTO courses (code, title, department, credits, instructor) VALUES
  ('CS101', 'Introduction to Programming',  'Computer Science', 3, 'Dr. Sharma'),
  ('CS201', 'Data Structures & Algorithms', 'Computer Science', 4, 'Dr. Patel'),
  ('CS301', 'Database Management Systems',  'Computer Science', 3, 'Prof. Reddy'),
  ('CS401', 'Machine Learning',             'Computer Science', 4, 'Dr. Kumar'),
  ('MA101', 'Calculus I',                   'Mathematics',      4, 'Prof. Iyer'),
  ('MA201', 'Linear Algebra',               'Mathematics',      3, 'Dr. Nair'),
  ('PH101', 'Classical Mechanics',          'Physics',          4, 'Dr. Singh'),
  ('EN101', 'Engineering Fundamentals',     'Engineering',      3, 'Prof. Verma'),
  ('EN201', 'Circuits & Electronics',       'Engineering',      4, 'Dr. Ali'),
  ('CS501', 'Artificial Intelligence',      'Computer Science', 3, 'Dr. Gupta');

-- IDs assigned: CS101=1, CS201=2, CS301=3, CS401=4, MA101=5
--               MA201=6, PH101=7, EN101=8, EN201=9, CS501=10


-- ============================================================
--  TABLE 3: ASSIGNMENTS
--  id | course_id | title | due_date | max_score
-- ============================================================

INSERT INTO assignments (course_id, title, due_date, max_score) VALUES
  (1,  'Hello World Project',          '2024-09-10', 100),
  (1,  'Loops and Conditionals Quiz',  '2024-09-25',  50),
  (2,  'Linked List Implementation',   '2024-09-20', 100),
  (3,  'ER Diagram Assignment',        '2024-09-28', 100),
  (4,  'Linear Regression Model',      '2024-10-12', 100),
  (5,  'Derivatives Problem Set',      '2024-09-15',  80),
  (6,  'Matrix Operations Lab',        '2024-10-05', 100),
  (7,  'Projectile Motion Report',     '2024-09-22', 100),
  (8,  'Bridge Design Challenge',      '2024-10-15', 100),
  (10, 'AI Ethics Essay',              '2024-10-20',  60);

-- IDs assigned: 1 to 10 matching rows above


-- ============================================================
--  TABLE 4: ENROLLMENTS
--  id | student_id | course_id | grade | semester | year
-- ============================================================

INSERT INTO enrollments (student_id, course_id, grade, semester, year) VALUES
  (1,  1,  'A',  'Fall',   2023),
  (2,  1,  'A+', 'Fall',   2023),
  (3,  5,  'B+', 'Fall',   2024),
  (4,  7,  'B-', 'Fall',   2021),
  (5,  8,  'A-', 'Fall',   2023),
  (6,  2,  'A+', 'Spring', 2023),
  (7,  6,  'B+', 'Fall',   2024),
  (8,  8,  'C+', 'Fall',   2021),
  (9,  7,  'C+', 'Spring', 2024),
  (10, 4,  'A',  'Fall',   2024);


-- ============================================================
--  TABLE 5: SUBMISSIONS
--  id | assignment_id | student_id | submitted_at | score | status
-- ============================================================

INSERT INTO submissions (assignment_id, student_id, submitted_at, score, status) VALUES
  (1,  1,  '2024-09-09 10:00:00', 95,  'graded'),
  (1,  2,  '2024-09-10 08:30:00', 100, 'graded'),
  (3,  6,  '2024-09-19 14:00:00', 92,  'graded'),
  (4,  1,  '2024-09-27 11:00:00', 78,  'graded'),
  (5,  10, '2024-10-11 09:00:00', 97,  'graded'),
  (6,  3,  '2024-09-14 10:00:00', 74,  'graded'),
  (7,  7,  '2024-10-04 15:00:00', 85,  'graded'),
  (8,  4,  '2024-09-21 13:00:00', 82,  'graded'),
  (9,  5,  '2024-10-14 10:00:00', 88,  'graded'),
  (10, 6,  '2024-10-19 09:00:00', 55,  'graded');


-- ============================================================
--  VERIFY: Row counts for all 5 tables
-- ============================================================

SELECT 'students'     AS table_name, COUNT(*) AS total_rows FROM students
UNION ALL
SELECT 'courses',     COUNT(*) FROM courses
UNION ALL
SELECT 'assignments', COUNT(*) FROM assignments
UNION ALL
SELECT 'enrollments', COUNT(*) FROM enrollments
UNION ALL
SELECT 'submissions', COUNT(*) FROM submissions;