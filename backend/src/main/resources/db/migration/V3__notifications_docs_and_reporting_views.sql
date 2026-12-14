-- CWSA V3: Donor Notifications, Project Documents, and SQL Analytics / Power BI Reporting Views

CREATE TABLE donor_notifications (
    id VARCHAR(64) PRIMARY KEY,
    donor_id VARCHAR(64) NOT NULL REFERENCES donors(id),
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    notification_type VARCHAR(60) NOT NULL DEFAULT 'INFO',
    reference_id VARCHAR(64),
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE project_documents (
    id VARCHAR(64) PRIMARY KEY,
    project_id VARCHAR(64) NOT NULL REFERENCES projects(id),
    title VARCHAR(255) NOT NULL,
    document_type VARCHAR(80) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_type VARCHAR(120),
    file_size VARCHAR(60),
    storage_url VARCHAR(500) NOT NULL,
    confidential BOOLEAN NOT NULL DEFAULT FALSE,
    uploaded_by_id VARCHAR(64) NOT NULL REFERENCES app_users(id),
    uploaded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_donor_notif_donor ON donor_notifications(donor_id);
CREATE INDEX idx_project_docs_project ON project_documents(project_id);

-- SQL Reporting Views (Compatible with PostgreSQL 16+ and H2)
CREATE OR REPLACE VIEW v_project_fund_utilization AS
SELECT
    p.id AS project_id,
    p.name AS project_name,
    p.category,
    p.project_status,
    p.approved_budget,
    COALESCE(rf.total_received, p.funding_received) AS total_received,
    COALESCE(rf.total_spent, p.amount_spent) AS total_spent,
    COALESCE(rf.remaining_balance, p.remaining_funds) AS remaining_balance,
    CASE
        WHEN p.approved_budget > 0 THEN ROUND((COALESCE(rf.total_spent, 0.00) * 100.0) / p.approved_budget, 2)
        ELSE 0.00
    END AS budget_utilization_pct,
    (SELECT COUNT(*) FROM field_activities fa WHERE fa.project_id = p.id AND fa.status = 'VERIFIED') AS verified_activities_count,
    (SELECT COUNT(*) FROM project_milestones pm WHERE pm.project_id = p.id AND pm.status IN ('COMPLETED', 'VERIFIED')) AS completed_milestones_count
FROM projects p
LEFT JOIN restricted_funds rf ON rf.project_id = p.id;

CREATE OR REPLACE VIEW v_donor_impact_summary AS
SELECT
    d.id AS donor_id,
    d.full_name,
    d.donor_type,
    d.city,
    d.state,
    d.engagement_status,
    d.total_contribution,
    d.donation_count,
    d.last_communication_date,
    COUNT(DISTINCT don.project_id) AS supported_projects_count
FROM donors d
LEFT JOIN donations don ON don.donor_id = d.id AND don.payment_status = 'VERIFIED'
GROUP BY d.id, d.full_name, d.donor_type, d.city, d.state, d.engagement_status,
         d.total_contribution, d.donation_count, d.last_communication_date;

CREATE OR REPLACE VIEW v_finance_audit_trail AS
SELECT
    e.id AS expense_id,
    e.project_id,
    e.restricted_fund_id,
    e.category,
    e.vendor_name,
    e.invoice_number,
    e.amount,
    e.status AS expense_status,
    ep.id AS payment_id,
    ep.payment_method,
    ep.payment_reference,
    ep.paid_date,
    COALESCE(ep.reconciled, FALSE) AS reconciled,
    e.created_at
FROM expenses e
LEFT JOIN expense_payments ep ON ep.expense_id = e.id;

INSERT INTO donor_notifications (id, donor_id, title, message, notification_type, reference_id, is_read) VALUES
('NTF-2026-01', 'DNR-1001', '80G Receipt Issued (#CWSA-80G-2026-99120)', 'Your ₹15,000.00 donation to Project Panthera has been verified and credited to FUND-TIGER-01.', 'RECEIPT', 'TXN-2026-8801', FALSE),
('NTF-2026-02', 'DNR-1001', 'Verified Field Update: CT-08 Cubs', 'Field Officer R. S. Negi verified camera trap capture #CT-CORB-2026-904 in Corbett corridor.', 'FIELD_UPDATE', 'ACT-2026-01', FALSE),
('NTF-2026-03', 'DNR-1002', 'Nilgiri Elephant Corridor Safety Milestone', 'Automated seismic sensor grid completed 6 months with zero train strikes.', 'MILESTONE', 'PROJ-ELEPHANT-02', FALSE);

INSERT INTO project_documents (id, project_id, title, document_type, file_name, file_type, file_size, storage_url, confidential, uploaded_by_id) VALUES
('PDOC-2026-01', 'PROJ-TIGER-01', 'Corbett Annual Corridor Budget & Patrol Charter', 'CHARTER', 'corbett_2026_charter.pdf', 'application/pdf', '310 KB', '/api/v1/files/projects/corbett_2026_charter.pdf', FALSE, 'USR-001'),
('PDOC-2026-02', 'PROJ-TIGER-01', 'Restricted Thermal Equipment Vendor Contract', 'CONTRACT', 'optiguard_vendor_contract.pdf', 'application/pdf', '420 KB', '/api/v1/files/projects/optiguard_vendor_contract.pdf', TRUE, 'USR-005');
