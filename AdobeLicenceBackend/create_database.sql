-- =============================================================
--  AdobeLicence Database Setup Script
--  Database : AdobeLisence  (matches appsettings.json)
--  Engine   : PostgreSQL 14+
--  Run this as the 'postgres' superuser or a user with CREATEDB
-- =============================================================


-- -----------------------------------------------------------
-- 1. CREATE DATABASE
-- -----------------------------------------------------------
CREATE DATABASE "AdobeLisence"
    WITH
    OWNER     = postgres
    ENCODING  = 'UTF8'
    LC_COLLATE = 'en-US'
    LC_CTYPE   = 'en-US'
    TEMPLATE  = template0;

-- Connect to the newly created database before running the rest
-- \c AdobeLisence


-- -----------------------------------------------------------
-- 2. COMPANIES TABLE
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS companies (
    id           SERIAL          PRIMARY KEY,
    company_name VARCHAR(200)    NOT NULL,
    is_active    BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at   TIMESTAMPTZ     NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_companies_name UNIQUE (company_name)
);

CREATE INDEX IF NOT EXISTS idx_companies_name ON companies (company_name);


-- -----------------------------------------------------------
-- 3. USERS TABLE
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id            SERIAL          PRIMARY KEY,
    user_name     VARCHAR(200)    NOT NULL,
    user_email    VARCHAR(300)    NOT NULL,
    password_hash VARCHAR(500)    NOT NULL,
    company_id    INT             REFERENCES companies(id) ON DELETE SET NULL,
    is_active     BOOLEAN         NOT NULL DEFAULT TRUE,
    is_first_login BOOLEAN        NOT NULL DEFAULT TRUE,
    login_at      TIMESTAMPTZ,
    requirement   TEXT,
    select_plan   VARCHAR(300),
    checkout      VARCHAR(100),
    invoice       VARCHAR(100),
    activation    VARCHAR(100),
    status        VARCHAR(50)     NOT NULL DEFAULT 'Active',
    customer_type VARCHAR(100),
    created_at    TIMESTAMPTZ     NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_users_email UNIQUE (user_email)
);

CREATE INDEX IF NOT EXISTS idx_users_email      ON users (user_email);
CREATE INDEX IF NOT EXISTS idx_users_company_id ON users (company_id);
CREATE INDEX IF NOT EXISTS idx_users_is_active  ON users (is_active);


-- -----------------------------------------------------------
-- 4. QUESTIONS TABLE
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS questions (
    id             SERIAL          PRIMARY KEY,
    question_text  VARCHAR(500)    NOT NULL,
    display_order  INT             NOT NULL DEFAULT 0,
    is_active      BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at     TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_questions_display_order ON questions (display_order);
CREATE INDEX IF NOT EXISTS idx_questions_is_active     ON questions (is_active);


-- -----------------------------------------------------------
-- 5. USER QUESTION ANSWERS TABLE
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS user_question_answers (
    id           SERIAL          PRIMARY KEY,
    user_id      INT             NOT NULL REFERENCES users(id)     ON DELETE CASCADE,
    question_id  INT             NOT NULL REFERENCES questions(id) ON DELETE RESTRICT,
    answer       VARCHAR(2000),
    created_at   TIMESTAMPTZ     NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_user_question UNIQUE (user_id, question_id)
);

CREATE INDEX IF NOT EXISTS idx_uqa_user_id     ON user_question_answers (user_id);
CREATE INDEX IF NOT EXISTS idx_uqa_question_id ON user_question_answers (question_id);


-- -----------------------------------------------------------
-- 6. SEED DATA — Companies
-- -----------------------------------------------------------
INSERT INTO companies (id, company_name, is_active, created_at)
VALUES
    (1, 'Kryptos Technologies', TRUE, '2026-01-01 00:00:00+00'),
    (2, 'Adobe Systems',        TRUE, '2026-01-01 00:00:00+00'),
    (3, 'Verto AI',             TRUE, '2026-01-01 00:00:00+00')
ON CONFLICT (id) DO NOTHING;

-- Keep the sequence in sync after manual inserts
SELECT setval('companies_id_seq', (SELECT MAX(id) FROM companies));


-- -----------------------------------------------------------
-- 7. SEED DATA — Master Questions
-- -----------------------------------------------------------
INSERT INTO questions (id, question_text, display_order, is_active, created_at)
VALUES
    (1, 'What is your current Adobe product and how many users?',                                               1, TRUE, '2026-01-01 00:00:00+00'),
    (2, 'What is your approximate annual Adobe spend (AUD)?',                                                   2, TRUE, '2026-01-01 00:00:00+00'),
    (3, 'What type of users do you have? (e.g. Designers, PDF-only, Mixed)',                                    3, TRUE, '2026-01-01 00:00:00+00'),
    (4, 'What is the primary reason you are reviewing your Adobe licences?',                                    4, TRUE, '2026-01-01 00:00:00+00'),
    (5, 'How confident are you in choosing the right Adobe licence plan? (1 = Not at all, 5 = Very confident)', 5, TRUE, '2026-01-01 00:00:00+00')
ON CONFLICT (id) DO NOTHING;

-- Keep the sequence in sync after manual inserts
SELECT setval('questions_id_seq', (SELECT MAX(id) FROM questions));


-- -----------------------------------------------------------
-- 8. VERIFY — Quick sanity check
-- -----------------------------------------------------------
SELECT 'companies'              AS table_name, COUNT(*) AS row_count FROM companies
UNION ALL
SELECT 'users',                                COUNT(*)               FROM users
UNION ALL
SELECT 'questions',                            COUNT(*)               FROM questions
UNION ALL
SELECT 'user_question_answers',                COUNT(*)               FROM user_question_answers;
