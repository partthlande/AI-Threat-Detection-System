-- ==========================================================
-- AI POWERED CYBERSECURITY SOC PLATFORM
-- MASTER DATABASE SCHEMA V3
-- ==========================================================

-- ==========================================================
-- DEVELOPMENT CLEANUP
-- ==========================================================

DROP TABLE IF EXISTS api_logs CASCADE;
DROP TABLE IF EXISTS audit_logs CASCADE;
DROP TABLE IF EXISTS permissions CASCADE;
DROP TABLE IF EXISTS roles CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS soar_logs CASCADE;
DROP TABLE IF EXISTS email_logs CASCADE;
DROP TABLE IF EXISTS dashboard_cache CASCADE;
DROP TABLE IF EXISTS threat_hunting CASCADE;
DROP TABLE IF EXISTS ai_chat_history CASCADE;
DROP TABLE IF EXISTS ai_decisions CASCADE;
DROP TABLE IF EXISTS threat_intelligence CASCADE;
DROP TABLE IF EXISTS mitre_attack CASCADE;
DROP TABLE IF EXISTS low_risk_events CASCADE;
DROP TABLE IF EXISTS threat_statistics CASCADE;
DROP TABLE IF EXISTS analyst_performance CASCADE;
DROP TABLE IF EXISTS executive_reports CASCADE;
DROP TABLE IF EXISTS incident_response_log CASCADE;
DROP TABLE IF EXISTS incident_timeline CASCADE;
DROP TABLE IF EXISTS incident_lifecycle CASCADE;
DROP TABLE IF EXISTS incidents CASCADE;
DROP TABLE IF EXISTS alerts CASCADE;
DROP TABLE IF EXISTS logs CASCADE;

-- ==========================================================
-- RAW LOGS
-- ==========================================================

CREATE TABLE logs (

log_id SERIAL PRIMARY KEY,

source_ip VARCHAR(50),

destination_ip VARCHAR(50),

hostname VARCHAR(100),

username VARCHAR(100),

protocol VARCHAR(30),

port INTEGER,

event_type VARCHAR(100),

severity VARCHAR(30),

raw_log TEXT,

received_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- ALERTS
-- ==========================================================

CREATE TABLE alerts (

alert_id SERIAL PRIMARY KEY,

threat_id INTEGER,

alert_message TEXT,

priority VARCHAR(30),

status VARCHAR(30),

alert_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- INCIDENTS
-- ==========================================================

CREATE TABLE incidents (

incident_id SERIAL PRIMARY KEY,

description TEXT,

prediction VARCHAR(150),

confidence DECIMAL(5,2),

score DECIMAL(5,2),

risk_score INTEGER,

risk_level VARCHAR(50),

incident_category VARCHAR(100),

business_impact TEXT,

status VARCHAR(30),

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- INCIDENT LIFECYCLE
-- ==========================================================

CREATE TABLE incident_lifecycle (

lifecycle_id SERIAL PRIMARY KEY,

incident_id INTEGER,

ticket_id INTEGER,

current_stage VARCHAR(100),

assigned_team VARCHAR(100),

assigned_analyst VARCHAR(100),

analyst_tier VARCHAR(50),

escalation_required BOOLEAN,

sla_target VARCHAR(50),

created_time TIMESTAMP,

updated_time TIMESTAMP

);

-- ==========================================================
-- INCIDENT TIMELINE
-- ==========================================================

CREATE TABLE incident_timeline (

timeline_id SERIAL PRIMARY KEY,

incident_id INTEGER,

event_name VARCHAR(200),

event_status VARCHAR(100),

performed_by VARCHAR(100),

remarks TEXT,

event_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- INCIDENT RESPONSE
-- ==========================================================

CREATE TABLE incident_response_log (

response_id SERIAL PRIMARY KEY,

incident_id INTEGER,

ticket_id INTEGER,

response_action TEXT,

response_status VARCHAR(50),

response_team VARCHAR(100),

completion_time TIMESTAMP

);

-- ==========================================================
-- EXECUTIVE REPORTS
-- ==========================================================

CREATE TABLE executive_reports (

report_id SERIAL PRIMARY KEY,

incident_id INTEGER,

ticket_id INTEGER,

executive_summary TEXT,

business_impact TEXT,

recommended_action TEXT,

generated_by_ai BOOLEAN DEFAULT TRUE,

report_generated TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- ANALYST PERFORMANCE
-- ==========================================================

CREATE TABLE analyst_performance (

analyst_id SERIAL PRIMARY KEY,

analyst_name VARCHAR(100),

analyst_tier VARCHAR(50),

assigned_incidents INTEGER DEFAULT 0,

resolved_incidents INTEGER DEFAULT 0,

escalated_incidents INTEGER DEFAULT 0,

average_response_time DECIMAL(8,2),

sla_compliance DECIMAL(5,2),

performance_score DECIMAL(5,2),

report_date DATE

);

-- ==========================================================
-- THREAT STATISTICS
-- ==========================================================

CREATE TABLE threat_statistics (

stat_id SERIAL PRIMARY KEY,

report_date DATE,

total_logs INTEGER,

total_incidents INTEGER,

critical_count INTEGER,

high_count INTEGER,

medium_count INTEGER,

low_count INTEGER,

false_positive INTEGER,

closed_incidents INTEGER

);

-- ==========================================================
-- LOW RISK EVENTS
-- ==========================================================

CREATE TABLE low_risk_events (

event_id SERIAL PRIMARY KEY,

description TEXT,

prediction VARCHAR(100),

score DECIMAL(5,2),

priority VARCHAR(30),

assigned_team VARCHAR(100),

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- MITRE ATT&CK
-- ==========================================================

CREATE TABLE mitre_attack (

mitre_id SERIAL PRIMARY KEY,

technique_id VARCHAR(30),

technique_name VARCHAR(250),

tactic VARCHAR(200),

description TEXT,

severity VARCHAR(50)

);

-- ==========================================================
-- THREAT INTELLIGENCE
-- ==========================================================

CREATE TABLE threat_intelligence (

intel_id SERIAL PRIMARY KEY,

ioc_type VARCHAR(100),

ioc_value TEXT,

source VARCHAR(150),

confidence VARCHAR(50),

severity VARCHAR(50),

country VARCHAR(100),

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- AI DECISIONS
-- ==========================================================

CREATE TABLE ai_decisions (

decision_id SERIAL PRIMARY KEY,

incident_id INTEGER,

ticket_id INTEGER,

ai_model VARCHAR(100),

risk_prediction VARCHAR(100),

confidence_score DECIMAL(5,2),

recommended_action TEXT,

containment_steps TEXT,

eradication_steps TEXT,

recovery_steps TEXT,

mitre_mapping VARCHAR(100),

generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- AI CHAT HISTORY
-- ==========================================================

CREATE TABLE ai_chat_history (

chat_id SERIAL PRIMARY KEY,

analyst_name VARCHAR(100),

question TEXT,

ai_response TEXT,

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- THREAT HUNTING
-- ==========================================================

CREATE TABLE threat_hunting (

hunt_id SERIAL PRIMARY KEY,

hunt_name VARCHAR(200),

ioc TEXT,

query_used TEXT,

result TEXT,

analyst VARCHAR(100),

hunt_status VARCHAR(50),

started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

completed_at TIMESTAMP

);

-- ==========================================================
-- DASHBOARD CACHE
-- ==========================================================

CREATE TABLE dashboard_cache (

cache_id SERIAL PRIMARY KEY,

metric_name VARCHAR(200),

metric_value TEXT,

last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- EMAIL LOGS
-- ==========================================================

CREATE TABLE email_logs (

email_id SERIAL PRIMARY KEY,

recipient_email VARCHAR(255),

subject VARCHAR(300),

message TEXT,

delivery_status VARCHAR(50),

sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- SOAR AUTOMATION LOGS
-- ==========================================================

CREATE TABLE soar_logs (

soar_id SERIAL PRIMARY KEY,

incident_id INTEGER,

automation_name VARCHAR(200),

action_taken TEXT,

automation_status VARCHAR(50),

executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- USERS
-- ==========================================================

CREATE TABLE users (

user_id SERIAL PRIMARY KEY,

username VARCHAR(100) UNIQUE,

full_name VARCHAR(150),

email VARCHAR(200),

password_hash TEXT,

role VARCHAR(50),

department VARCHAR(100),

account_status VARCHAR(30),

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- ROLES
-- ==========================================================

CREATE TABLE roles (

role_id SERIAL PRIMARY KEY,

role_name VARCHAR(100),

description TEXT

);

-- ==========================================================
-- PERMISSIONS
-- ==========================================================

CREATE TABLE permissions (

permission_id SERIAL PRIMARY KEY,

role_id INTEGER,

permission_name VARCHAR(200),

description TEXT

);

-- ==========================================================
-- AUDIT LOGS
-- ==========================================================

CREATE TABLE audit_logs (

audit_id SERIAL PRIMARY KEY,

username VARCHAR(100),

action_performed TEXT,

ip_address VARCHAR(100),

action_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================================================
-- API LOGS
-- ==========================================================

CREATE TABLE api_logs (

api_log_id SERIAL PRIMARY KEY,

endpoint VARCHAR(200),

request_method VARCHAR(20),

response_code INTEGER,

response_time_ms INTEGER,

requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
-- ==========================================================
-- FOREIGN KEYS
-- ==========================================================

ALTER TABLE alerts
ADD CONSTRAINT fk_alert_threat
FOREIGN KEY (threat_id)
REFERENCES threats(id);

ALTER TABLE incident_lifecycle
ADD CONSTRAINT fk_lifecycle_incident
FOREIGN KEY (incident_id)
REFERENCES incidents(incident_id);

ALTER TABLE incident_timeline
ADD CONSTRAINT fk_timeline_incident
FOREIGN KEY (incident_id)
REFERENCES incidents(incident_id);

ALTER TABLE incident_response_log
ADD CONSTRAINT fk_response_incident
FOREIGN KEY (incident_id)
REFERENCES incidents(incident_id);

ALTER TABLE executive_reports
ADD CONSTRAINT fk_report_incident
FOREIGN KEY (incident_id)
REFERENCES incidents(incident_id);

ALTER TABLE ai_decisions
ADD CONSTRAINT fk_ai_incident
FOREIGN KEY (incident_id)
REFERENCES incidents(incident_id);

ALTER TABLE soar_logs
ADD CONSTRAINT fk_soar_incident
FOREIGN KEY (incident_id)
REFERENCES incidents(incident_id);

ALTER TABLE permissions
ADD CONSTRAINT fk_permission_role
FOREIGN KEY (role_id)
REFERENCES roles(role_id);

-- ==========================================================
-- PERFORMANCE INDEXES
-- ==========================================================

CREATE INDEX idx_logs_source_ip
ON logs(source_ip);

CREATE INDEX idx_logs_destination_ip
ON logs(destination_ip);

CREATE INDEX idx_logs_time
ON logs(received_time);

CREATE INDEX idx_incident_status
ON incidents(status);

CREATE INDEX idx_incident_score
ON incidents(score);

CREATE INDEX idx_alert_priority
ON alerts(priority);

CREATE INDEX idx_ticket_status
ON security_tickets(status);

CREATE INDEX idx_report_time
ON executive_reports(report_generated);

CREATE INDEX idx_ai_prediction
ON ai_decisions(risk_prediction);

CREATE INDEX idx_hunt_status
ON threat_hunting(hunt_status);

CREATE INDEX idx_email_status
ON email_logs(delivery_status);

CREATE INDEX idx_api_time
ON api_logs(requested_at);

-- ==========================================================
-- ENTERPRISE VIEWS
-- ==========================================================

CREATE VIEW active_incidents AS

SELECT

incident_id,

prediction,

score,

risk_level,

status,

created_at

FROM incidents

WHERE status <> 'Closed';

CREATE VIEW critical_alerts AS

SELECT

alert_id,

priority,

status,

alert_time

FROM alerts

WHERE priority='Critical';

CREATE VIEW analyst_summary AS

SELECT

analyst_name,

assigned_incidents,

resolved_incidents,

sla_compliance

FROM analyst_performance;

-- ==========================================================
-- DEFAULT ROLES
-- ==========================================================

INSERT INTO roles(role_name,description)

VALUES

('SOC Analyst','Tier 1 Analyst'),

('Senior Analyst','Tier 2 Analyst'),

('Incident Responder','Tier 3'),

('SOC Manager','Management'),

('Administrator','Platform Administrator');

-- ==========================================================
-- DEFAULT DASHBOARD CACHE
-- ==========================================================

INSERT INTO dashboard_cache(metric_name,metric_value)

VALUES

('Total Threats','0'),

('Critical Threats','0'),

('Open Incidents','0'),

('Open Tickets','0'),

('Resolved Today','0');

-- ==========================================================
-- END OF DATABASE
-- ==========================================================