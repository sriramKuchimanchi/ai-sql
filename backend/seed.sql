CREATE TABLE IF NOT EXISTS students (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(150) UNIQUE NOT NULL,
  age         INT,
  gender      VARCHAR(10),
  department  VARCHAR(80),
  year        INT,           
  gpa         NUMERIC(3,2),
  enrolled_at DATE DEFAULT CURRENT_DATE
);


CREATE TABLE IF NOT EXISTS courses (
  id          SERIAL PRIMARY KEY,
  code        VARCHAR(20) UNIQUE NOT NULL,
  title       VARCHAR(150) NOT NULL,
  department  VARCHAR(80),
  credits     INT DEFAULT 3,
  instructor  VARCHAR(100)
);


CREATE TABLE IF NOT EXISTS enrollments (
  id          SERIAL PRIMARY KEY,
  student_id  INT REFERENCES students(id),
  course_id   INT REFERENCES courses(id),
  grade       VARCHAR(2),
  semester    VARCHAR(20),
  year        INT
);


CREATE TABLE IF NOT EXISTS assignments (
  id          SERIAL PRIMARY KEY,
  course_id   INT REFERENCES courses(id),
  title       VARCHAR(200),
  due_date    DATE,
  max_score   INT DEFAULT 100
);


CREATE TABLE IF NOT EXISTS submissions (
  id             SERIAL PRIMARY KEY,
  assignment_id  INT REFERENCES assignments(id),
  student_id     INT REFERENCES students(id),
  submitted_at   TIMESTAMP DEFAULT NOW(),
  score          INT,
  status         VARCHAR(20) DEFAULT 'submitted'
);



INSERT INTO students (name, email, age, gender, department, year, gpa, enrolled_at) VALUES
  ('Alice Johnson',   'alice@uni.edu',   20, 'Female', 'Computer Science', 2, 3.85, '2023-08-15'),
  ('Bob Smith',       'bob@uni.edu',     21, 'Male',   'Computer Science', 3, 3.20, '2022-08-15'),
  ('Carol White',     'carol@uni.edu',   19, 'Female', 'Mathematics',      1, 3.95, '2024-08-15'),
  ('David Brown',     'david@uni.edu',   22, 'Male',   'Physics',          4, 2.90, '2021-08-15'),
  ('Emma Davis',      'emma@uni.edu',    20, 'Female', 'Computer Science', 2, 3.60, '2023-08-15'),
  ('Frank Miller',    'frank@uni.edu',   23, 'Male',   'Engineering',      4, 3.10, '2021-08-15'),
  ('Grace Wilson',    'grace@uni.edu',   21, 'Female', 'Mathematics',      3, 3.75, '2022-08-15'),
  ('Henry Taylor',    'henry@uni.edu',   20, 'Male',   'Physics',          2, 2.80, '2023-08-15'),
  ('Iris Anderson',   'iris@uni.edu',    19, 'Female', 'Engineering',      1, 3.50, '2024-08-15'),
  ('Jack Thomas',     'jack@uni.edu',    22, 'Male',   'Computer Science', 3, 3.40, '2022-08-15'),
  ('Karen Lee',       'karen@uni.edu',   21, 'Female', 'Mathematics',      3, 3.90, '2022-08-15'),
  ('Liam Harris',     'liam@uni.edu',    20, 'Male',   'Computer Science', 2, 3.00, '2023-08-15'),
  ('Mia Martinez',    'mia@uni.edu',     19, 'Female', 'Physics',          1, 3.70, '2024-08-15'),
  ('Noah Jackson',    'noah@uni.edu',    22, 'Male',   'Engineering',      4, 2.75, '2021-08-15'),
  ('Olivia Garcia',   'olivia@uni.edu',  20, 'Female', 'Computer Science', 2, 3.55, '2023-08-15')
ON CONFLICT DO NOTHING;

INSERT INTO courses (code, title, department, credits, instructor) VALUES
  ('CS101', 'Introduction to Programming',    'Computer Science', 3, 'Dr. Stevens'),
  ('CS201', 'Data Structures & Algorithms',   'Computer Science', 4, 'Dr. Chen'),
  ('CS301', 'Database Systems',               'Computer Science', 3, 'Prof. Patel'),
  ('CS401', 'Machine Learning',               'Computer Science', 4, 'Dr. Kim'),
  ('MA101', 'Calculus I',                     'Mathematics',      4, 'Prof. Adams'),
  ('MA201', 'Linear Algebra',                 'Mathematics',      3, 'Dr. Brown'),
  ('PH101', 'Classical Mechanics',            'Physics',          4, 'Dr. Newton'),
  ('EN101', 'Engineering Fundamentals',       'Engineering',      3, 'Prof. Tesla'),
  ('EN201', 'Circuits & Electronics',         'Engineering',      4, 'Dr. Maxwell'),
  ('CS501', 'Artificial Intelligence',        'Computer Science', 3, 'Dr. Turing')
ON CONFLICT DO NOTHING;

INSERT INTO assignments (course_id, title, due_date, max_score) VALUES
  (1, 'Hello World Project',        '2024-09-15', 100),
  (1, 'Variables & Loops Quiz',     '2024-10-01', 50),
  (2, 'Sorting Algorithms Lab',     '2024-09-20', 100),
  (3, 'ER Diagram Design',          '2024-09-25', 100),
  (4, 'Linear Regression Model',    '2024-10-10', 100),
  (5, 'Derivatives Problem Set',    '2024-09-18', 80),
  (6, 'Matrix Operations',          '2024-10-05', 100),
  (7, 'Projectile Motion Lab',      '2024-09-22', 100),
  (8, 'Bridge Design Challenge',    '2024-10-15', 100),
  (10,'AI Ethics Essay',            '2024-10-20', 60)
ON CONFLICT DO NOTHING;

INSERT INTO enrollments (student_id, course_id, grade, semester, year) VALUES
  (1, 1, 'A',  'Fall', 2023), (1, 2, 'A-', 'Spring', 2024), (1, 3, 'B+', 'Fall', 2024),
  (2, 2, 'B+', 'Fall', 2023), (2, 3, 'A-', 'Spring', 2024), (2, 4, 'B',  'Fall', 2024),
  (3, 5, 'A',  'Fall', 2024), (3, 6, 'A+', 'Fall', 2024),
  (4, 7, 'B-', 'Fall', 2021), (4, 8, 'C+', 'Spring', 2022),
  (5, 1, 'A-', 'Fall', 2023), (5, 3, 'B+', 'Spring', 2024),
  (6, 8, 'B',  'Fall', 2021), (6, 9, 'A-', 'Spring', 2022),
  (7, 5, 'A+', 'Fall', 2022), (7, 6, 'A',  'Spring', 2023),
  (8, 7, 'C',  'Fall', 2023), (8, 5, 'B-', 'Spring', 2024),
  (9, 8, 'B+', 'Fall', 2024), (9, 9, 'A-', 'Fall', 2024),
  (10,1, 'B',  'Fall', 2022), (10,2, 'B+', 'Spring', 2023),(10,10,'A',  'Fall', 2024),
  (11,5, 'A',  'Fall', 2022), (11,6, 'A+', 'Spring', 2023),(11,4, 'A-', 'Fall', 2024),
  (12,1, 'B-', 'Fall', 2023), (12,2, 'C+', 'Spring', 2024),
  (13,7, 'A-', 'Fall', 2024), (13,5, 'B+', 'Fall', 2024),
  (14,8, 'C',  'Fall', 2021), (14,9, 'B-', 'Spring', 2022),
  (15,1, 'B+', 'Fall', 2023), (15,3, 'A-', 'Spring', 2024)
ON CONFLICT DO NOTHING;

INSERT INTO submissions (assignment_id, student_id, submitted_at, score, status) VALUES
  (1, 1,  '2024-09-14 10:00', 95, 'graded'),
  (1, 5,  '2024-09-15 08:30', 88, 'graded'),
  (1, 12, '2024-09-16 23:55', 70, 'late'),
  (2, 1,  '2024-09-30 14:00', 48, 'graded'),
  (3, 2,  '2024-09-19 11:00', 92, 'graded'),
  (3, 10, '2024-09-20 09:00', 85, 'graded'),
  (4, 1,  '2024-09-25 16:00', 78, 'graded'),
  (5, 2,  '2024-10-09 10:00', 91, 'graded'),
  (5, 11, '2024-10-10 23:59', 97, 'graded'),
  (6, 3,  '2024-09-17 09:00', 79, 'graded'),
  (7, 7,  '2024-10-04 14:00', 88, 'graded'),
  (8, 4,  '2024-09-21 11:00', 82, 'graded'),
  (9, 6,  '2024-10-14 10:00', 90, 'graded'),
  (9, 9,  '2024-10-15 23:00', 95, 'graded'),
  (10,10, '2024-10-19 09:00', 55, 'graded')
ON CONFLICT DO NOTHING;
