CREATE DATABASE IF NOT EXISTS jobconnect CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE jobconnect;

CREATE TABLE users (
 id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
 name VARCHAR(120) NOT NULL,
 email VARCHAR(254) NOT NULL UNIQUE,
 password_hash VARCHAR(255) NOT NULL,
 role ENUM('seeker','employer','admin') NOT NULL DEFAULT 'seeker',
 status ENUM('active','suspended','disabled') NOT NULL DEFAULT 'active',
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE companies (
 id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
 name VARCHAR(180) NOT NULL,
 description TEXT,
 website VARCHAR(255),
 industry VARCHAR(100),
 location VARCHAR(150),
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE seeker_profiles (
 id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
 user_id BIGINT UNSIGNED NOT NULL UNIQUE,
 headline VARCHAR(180),
 bio TEXT,
 location VARCHAR(150),
 qualification VARCHAR(200),
 cv_path VARCHAR(500),
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 CONSTRAINT fk_seeker_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE employer_profiles (
 id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
 user_id BIGINT UNSIGNED NOT NULL UNIQUE,
 company_id BIGINT UNSIGNED NOT NULL,
 job_title VARCHAR(120),
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_employer_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
 CONSTRAINT fk_employer_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE jobs (
 id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
 company_id BIGINT UNSIGNED NOT NULL,
 posted_by BIGINT UNSIGNED NOT NULL,
 title VARCHAR(180) NOT NULL,
 description TEXT NOT NULL,
 requirements TEXT,
 location VARCHAR(150) NOT NULL,
 job_type ENUM('Full-time','Part-time','Contract','Internship','Temporary') NOT NULL,
 category VARCHAR(100),
 salary_range VARCHAR(100),
 status ENUM('pending','published','rejected','closed') NOT NULL DEFAULT 'pending',
 expires_at DATE,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 CONSTRAINT fk_job_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE RESTRICT,
 CONSTRAINT fk_job_employer FOREIGN KEY (posted_by) REFERENCES users(id) ON DELETE RESTRICT,
 INDEX idx_jobs_search(status,location,job_type,created_at),
 FULLTEXT INDEX ft_jobs_text(title,description,requirements)
) ENGINE=InnoDB;

CREATE TABLE applications (
 id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
 job_id BIGINT UNSIGNED NOT NULL,
 seeker_profile_id BIGINT UNSIGNED NOT NULL,
 status ENUM('submitted','reviewing','shortlisted','accepted','rejected') NOT NULL DEFAULT 'submitted',
 cover_letter TEXT,
 cv_path VARCHAR(500),
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 CONSTRAINT fk_application_job FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE RESTRICT,
 CONSTRAINT fk_application_seeker FOREIGN KEY (seeker_profile_id) REFERENCES seeker_profiles(id) ON DELETE RESTRICT,
 CONSTRAINT uq_application_once UNIQUE(job_id,seeker_profile_id),
 INDEX idx_app_status(status,created_at)
) ENGINE=InnoDB;

CREATE TABLE saved_jobs (
 seeker_profile_id BIGINT UNSIGNED NOT NULL,
 job_id BIGINT UNSIGNED NOT NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(seeker_profile_id,job_id),
 CONSTRAINT fk_saved_seeker FOREIGN KEY (seeker_profile_id) REFERENCES seeker_profiles(id) ON DELETE CASCADE,
 CONSTRAINT fk_saved_job FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE skills (
 id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
 name VARCHAR(80) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE seeker_skills (
 seeker_profile_id BIGINT UNSIGNED NOT NULL,
 skill_id BIGINT UNSIGNED NOT NULL,
 proficiency ENUM('beginner','intermediate','advanced','expert') DEFAULT 'intermediate',
 PRIMARY KEY(seeker_profile_id,skill_id),
 CONSTRAINT fk_ss_seeker FOREIGN KEY (seeker_profile_id) REFERENCES seeker_profiles(id) ON DELETE CASCADE,
 CONSTRAINT fk_ss_skill FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE job_skills (
 job_id BIGINT UNSIGNED NOT NULL,
 skill_id BIGINT UNSIGNED NOT NULL,
 PRIMARY KEY(job_id,skill_id),
 CONSTRAINT fk_js_job FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
 CONSTRAINT fk_js_skill FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE application_status_history (
 id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
 application_id BIGINT UNSIGNED NOT NULL,
 status ENUM('submitted','reviewing','shortlisted','accepted','rejected') NOT NULL,
 changed_by BIGINT UNSIGNED NOT NULL,
 changed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_history_application FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
 CONSTRAINT fk_history_user FOREIGN KEY (changed_by) REFERENCES users(id) ON DELETE RESTRICT,
 INDEX idx_history_application(application_id,changed_at)
) ENGINE=InnoDB;
