-- Schema for AcademiScope MySQL Database

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  institution VARCHAR(255),
  location VARCHAR(255),
  role ENUM('client', 'admin') DEFAULT 'client',
  joined DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS projects (
  id VARCHAR(255) PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL,
  description TEXT,
  deadline DATE NOT NULL,
  stage VARCHAR(50) DEFAULT 'intake',
  stage_index INT DEFAULT 1,
  consultant VARCHAR(255) DEFAULT 'TBD — Consultant Being Matched',
  consultant_avatar VARCHAR(10) DEFAULT '?',
  progress INT DEFAULT 5,
  locked BOOLEAN DEFAULT FALSE,
  created_at DATE NOT NULL,
  updated_at DATE NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS messages (
  id VARCHAR(255) PRIMARY KEY,
  project_id VARCHAR(255) NOT NULL,
  sender_role ENUM('student', 'consultant') NOT NULL,
  sender_name VARCHAR(255) NOT NULL,
  sender_avatar VARCHAR(10) NOT NULL,
  text TEXT NOT NULL,
  created_at DATETIME NOT NULL,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS file_uploads (
  id VARCHAR(255) PRIMARY KEY,
  project_id VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  size VARCHAR(50) NOT NULL,
  encrypted BOOLEAN DEFAULT TRUE,
  from_consultant BOOLEAN DEFAULT FALSE,
  uploaded_at DATE NOT NULL,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS invoices (
  id VARCHAR(255) PRIMARY KEY,
  project_id VARCHAR(255) NOT NULL,
  label VARCHAR(255) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  status ENUM('paid', 'unpaid', 'pending') DEFAULT 'unpaid',
  due_date DATE NOT NULL,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS payment_modes (
  id VARCHAR(255) PRIMARY KEY,
  type VARCHAR(100) NOT NULL,
  details TEXT NOT NULL
);
