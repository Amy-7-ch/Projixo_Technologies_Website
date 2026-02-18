-- ============================================
-- Projixo Database Schema
-- Database: projixo_db
-- Version: 1.0
-- Description: Database for Projixo website
-- ============================================

-- Drop database if exists and recreate
DROP DATABASE IF EXISTS projixo_db;
CREATE DATABASE projixo_db;
USE projixo_db;

-- ============================================
-- PROJECT REQUESTS TABLE (Main Form Submissions)
-- This table stores all project order form submissions
-- ============================================
CREATE TABLE project_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    contact VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL,
    organization VARCHAR(150) NOT NULL,
    project_title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    modifications TEXT,
    comments TEXT,
    status ENUM('pending', 'contacted', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
    priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
    assigned_to VARCHAR(100),
    estimated_cost DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- CLIENTS TABLE (Customer Database)
-- Stores registered client information
-- ============================================
CREATE TABLE clients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    organization VARCHAR(150),
    total_projects INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- PROJECTS TABLE (Active Projects)
-- Stores project details after confirmation
-- ============================================
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT,
    request_id INT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category ENUM('final_year', 'ai_based', 'hackathon', 'company_based', 'science_exhibition', 'competition', 'full_stack', 'website', 'data_science', 'data_analytics', 'real_time', 'database') NOT NULL,
    technologies JSON,
    status ENUM('planning', 'development', 'testing', 'review', 'delivered') DEFAULT 'planning',
    start_date DATE,
    end_date DATE,
    delivery_date DATE,
    cost DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE SET NULL,
    FOREIGN KEY (request_id) REFERENCES project_requests(id) ON DELETE SET NULL,
    INDEX idx_status (status),
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TESTIMONIALS TABLE (Client Reviews)
-- Stores client testimonials for display
-- ============================================
CREATE TABLE testimonials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(100) NOT NULL,
    client_designation VARCHAR(150),
    client_image VARCHAR(500),
    testimonial_text TEXT NOT NULL,
    rating INT DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    is_active BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- FOUNDERS TABLE (Team Members)
-- Stores founder/team member information
-- ============================================
CREATE TABLE founders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(100) NOT NULL,
    bio TEXT,
    image_url VARCHAR(500),
    linkedin_url VARCHAR(500),
    phone VARCHAR(20),
    email VARCHAR(100),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- PROJECT DOCUMENTS TABLE (Deliverables)
-- Stores project deliverable files
-- ============================================
CREATE TABLE project_documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    document_type ENUM('repository', 'report', 'presentation', 'manual', 'other') NOT NULL,
    document_name VARCHAR(200) NOT NULL,
    document_path VARCHAR(500),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- CONTACT MESSAGES TABLE (General Inquiries)
-- Stores general contact form submissions
-- ============================================
CREATE TABLE contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    replied BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_is_read (is_read)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- NEWSLETTER SUBSCRIBERS TABLE (Email List)
-- Stores newsletter subscriptions
-- ============================================
CREATE TABLE newsletter_subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- VIEW: Project Statistics
-- Provides real-time dashboard statistics
-- ============================================
CREATE VIEW project_statistics AS
SELECT 
    COUNT(*) as total_requests,
    SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_requests,
    SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_requests,
    SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as ongoing_projects
FROM project_requests;

-- ============================================
-- STORED PROCEDURE: Get Recent Requests
-- Returns the most recent project requests
-- Usage: CALL GetRecentRequests(10);
-- ============================================
DELIMITER //
CREATE PROCEDURE GetRecentRequests(IN limit_count INT)
BEGIN
    SELECT * FROM project_requests 
    ORDER BY created_at DESC 
    LIMIT limit_count;
END //
DELIMITER ;

-- ============================================
-- STORED PROCEDURE: Get Active Testimonials
-- Returns all active testimonials in order
-- Usage: CALL GetActiveTestimonials();
-- ============================================
DELIMITER //
CREATE PROCEDURE GetActiveTestimonials()
BEGIN
    SELECT * FROM testimonials 
    WHERE is_active = TRUE 
    ORDER BY display_order ASC;
END //
DELIMITER ;

-- ============================================
-- STORED PROCEDURE: Insert Project Request
-- Inserts a new project request from the form
-- Usage: CALL InsertProjectRequest('name', 'contact', 'email', 'org', 'title', 'desc', 'mods', 'comments');
-- ============================================
DELIMITER //
CREATE PROCEDURE InsertProjectRequest(
    IN p_name VARCHAR(100),
    IN p_contact VARCHAR(20),
    IN p_email VARCHAR(100),
    IN p_organization VARCHAR(150),
    IN p_project_title VARCHAR(200),
    IN p_description TEXT,
    IN p_modifications TEXT,
    IN p_comments TEXT
)
BEGIN
    INSERT INTO project_requests (
        name, 
        contact, 
        email, 
        organization, 
        project_title, 
        description, 
        modifications, 
        comments
    ) VALUES (
        p_name, 
        p_contact, 
        p_email, 
        p_organization, 
        p_project_title, 
        p_description, 
        p_modifications, 
        p_comments
    );
    
    -- Return the inserted ID
    SELECT LAST_INSERT_ID() as request_id;
END //
DELIMITER ;

-- ============================================
-- STORED PROCEDURE: Get Pending Requests
-- Returns all pending project requests
-- Usage: CALL GetPendingRequests();
-- ============================================
DELIMITER //
CREATE PROCEDURE GetPendingRequests()
BEGIN
    SELECT * FROM project_requests 
    WHERE status = 'pending' 
    ORDER BY created_at DESC;
END //
DELIMITER ;

-- ============================================
-- STORED PROCEDURE: Update Request Status
-- Updates the status of a project request
-- Usage: CALL UpdateRequestStatus(1, 'contacted');
-- ============================================
DELIMITER //
CREATE PROCEDURE UpdateRequestStatus(
    IN p_request_id INT,
    IN p_status ENUM('pending', 'contacted', 'in_progress', 'completed', 'cancelled')
)
BEGIN
    UPDATE project_requests 
    SET status = p_status 
    WHERE id = p_request_id;
    
    SELECT ROW_COUNT() as rows_affected;
END //
DELIMITER ;

-- ============================================
-- TRIGGER: Update Client Project Count
-- Automatically increments total_projects when new project is added
-- ============================================
DELIMITER //
CREATE TRIGGER update_client_project_count
AFTER INSERT ON projects
FOR EACH ROW
BEGIN
    UPDATE clients 
    SET total_projects = total_projects + 1 
    WHERE id = NEW.client_id;
END //
DELIMITER ;

-- ============================================
-- TRIGGER: Auto Create Client from Request
-- Automatically creates a client when request is marked as in_progress
-- ============================================
DELIMITER //
CREATE TRIGGER auto_create_client
AFTER UPDATE ON project_requests
FOR EACH ROW
BEGIN
    IF NEW.status = 'in_progress' AND OLD.status != 'in_progress' THEN
        INSERT IGNORE INTO clients (name, email, phone, organization)
        VALUES (NEW.name, NEW.email, NEW.contact, NEW.organization);
    END IF;
END //
DELIMITER ;

-- ============================================
-- End of Schema
-- ============================================