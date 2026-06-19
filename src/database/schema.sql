CREATE TYPE user_role AS ENUM ('employer', 'candidate', 'admin');
CREATE TYPE job_status AS ENUM ('draft', 'published', 'closed');
CREATE TYPE application_status AS ENUM ('pending', 'reviewed', 'rejected', 'accepted');

CREATE TABLE users (
  id          SERIAL PRIMARY KEY,
  email       VARCHAR(255) UNIQUE NOT NULL,
  password    VARCHAR(255) NOT NULL,
  role        user_role NOT NULL,
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE employer_profiles (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
  company     VARCHAR(255) NOT NULL,
  website     VARCHAR(255),
  description TEXT
);

CREATE TABLE candidate_profiles (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
  full_name   VARCHAR(255) NOT NULL,
  skills      TEXT[],         -- array of strings trong PostgreSQL
  cv_url      VARCHAR(255)
);

CREATE TABLE jobs (
  id           SERIAL PRIMARY KEY,
  employer_id  INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title        VARCHAR(255) NOT NULL,
  description  TEXT NOT NULL,
  salary_min   INTEGER,
  salary_max   INTEGER,
  location     VARCHAR(255),
  skills       TEXT[],
  status       job_status DEFAULT 'draft',
  created_at   TIMESTAMP DEFAULT NOW()
);

CREATE TABLE applications (
  id            SERIAL PRIMARY KEY,
  job_id        INTEGER REFERENCES jobs(id) ON DELETE CASCADE,
  candidate_id  INTEGER REFERENCES users(id) ON DELETE CASCADE,
  status        application_status DEFAULT 'pending',
  cover_letter  TEXT,
  applied_at    TIMESTAMP DEFAULT NOW(),
  UNIQUE(job_id, candidate_id)  -- không apply 2 lần
);