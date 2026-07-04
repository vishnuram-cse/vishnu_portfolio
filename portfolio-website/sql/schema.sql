-- Create Database (optional, user can run this or select existing)
-- CREATE DATABASE IF NOT EXISTS portfolio_db;
-- USE portfolio_db;

-- Table structure for projects
CREATE TABLE IF NOT EXISTS `projects` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(100) NOT NULL,
  `description` TEXT NOT NULL,
  `tech_stack` VARCHAR(150) NOT NULL,
  `live_link` VARCHAR(255) NOT NULL,
  `display_order` INT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table structure for messages (contact form)
CREATE TABLE IF NOT EXISTS `messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `message` TEXT NOT NULL,
  `submitted_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Clear projects table to avoid duplication
TRUNCATE TABLE `projects`;

-- Seed projects data
INSERT INTO `projects` (`title`, `description`, `tech_stack`, `live_link`, `display_order`) VALUES
('Calculator', 'A functional calculator web app covering basic arithmetic operations with a clean UI.', 'HTML, CSS, JavaScript', 'https://vishnuram-cse.github.io/CodeAlpha_Calculator/', 1),
('AI Tool Vault', 'A curated collection/directory of useful AI tools, built as a browsable web app.', 'HTML, CSS, JavaScript', 'https://vishnuram-cse.github.io/AI-Vault/', 2),
('Image Gallery', 'A responsive image gallery with filtering/lightbox-style viewing.', 'HTML, CSS, JavaScript', 'https://vishnuram-cse.github.io/CodeAlpha_tasks/', 3);
