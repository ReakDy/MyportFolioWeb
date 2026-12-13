CREATE DATABASE IF NOT EXISTS srd_portfolio CHARACTER SET utf8mb4;
USE srd_portfolio;

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT,
  category VARCHAR(40) DEFAULT 'Web',
  tags VARCHAR(255),
  image VARCHAR(255),
  live_url VARCHAR(255),
  github_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  subject VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash CHAR(64) PRIMARY KEY,
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_admin_sessions_expires_at (expires_at)
);

INSERT INTO projects (title, description, category, tags, live_url, github_url) VALUES
('Trust Repair','Repair service booking platform.','Web','React.js,Tailwind CSS,JavaScript','#','https://github.com/'),
('SRD Store','Modern e-commerce website.','Web','React.js,Vite,CSS','#','https://github.com/'),
('Student Management System','Student information management application.','Desktop','Java,MySQL','#','https://github.com/');
