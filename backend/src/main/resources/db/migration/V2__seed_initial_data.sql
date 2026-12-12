-- CWSA Seed Data (Preserving existing CWSA prototype entities + Initial Restricted Funds, Activities, Expenses, Audit)

INSERT INTO app_users (id, full_name, email, password_hash, role, title, permissions_csv, active) VALUES
('USR-001', 'Dr. Rajeshwar Sen', 'director@cwsa-wildlife.org', 'SEED_DEFAULT_CWSA2026', 'ADMIN', 'Executive Director & Chief Conservator', 'ALL_ACCESS,MANAGE_DONORS,MANAGE_DOCUMENTS,MANAGE_PROJECTS,MANAGE_ACTIVITIES,ADMIN_APPROVE_EXPENSE,USER_MANAGEMENT', TRUE),
('USR-002', 'Shalini Murthy', 'donors@cwsa-wildlife.org', 'SEED_DEFAULT_CWSA2026', 'SUPERVISOR', 'Donor Relations & Field Verification Supervisor', 'VIEW_DONORS,EDIT_DONORS,MANAGE_DOCUMENTS,VERIFY_ACTIVITIES,VIEW_PROJECTS,VIEW_REPORTS', TRUE),
('USR-003', 'Captain Devraj Singh', 'patrol@cwsa-wildlife.org', 'SEED_DEFAULT_CWSA2026', 'FIELD_OFFICER', 'Field Operations & Anti-Poaching Officer', 'VIEW_ASSIGNED_ACTIVITIES,SUBMIT_FIELD_REPORT,UPLOAD_EVIDENCE,VIEW_PROJECTS', TRUE),
('USR-004', 'R. S. Negi', 'negi.field@cwsa-wildlife.org', 'SEED_DEFAULT_CWSA2026', 'FIELD_OFFICER', 'Senior Range Field Officer (Corbett)', 'VIEW_ASSIGNED_ACTIVITIES,SUBMIT_FIELD_REPORT,UPLOAD_EVIDENCE,VIEW_PROJECTS', TRUE),
('USR-005', 'Meenakshi Krishnan', 'finance@cwsa-wildlife.org', 'SEED_DEFAULT_CWSA2026', 'FINANCE_OFFICER', 'Chief Finance & Compliance Officer', 'MANAGE_EXPENSES,FINANCE_APPROVE_EXPENSE,PROCESS_PAYMENTS,BANK_RECONCILIATION,VIEW_LEDGER', TRUE),
('USR-006', 'Arvind Kulkarni, FCA', 'auditor@kulkarni-audit.in', 'SEED_DEFAULT_CWSA2026', 'EXTERNAL_AUDITOR', 'Independent External Statutory Auditor', 'READ_FINANCIALS,READ_EVIDENCE,CREATE_AUDIT_FINDING,REQUEST_AUDIT_EVIDENCE,SUBMIT_AUDIT_REPORT', TRUE),
('USR-DON-1001', 'Vikramaditya Sharma', 'vikram.sharma@example.com', 'SEED_DEFAULT_CWSA2026', 'DONOR', 'Wildlife Guardian Donor', 'DONOR_PORTAL,VIEW_OWN_DONATIONS,UPLOAD_KYC,VIEW_IMPACT_JOURNEY', TRUE),
('USR-DON-1002', 'Pooja V. Iyer', 'pooja.iyer@naturemail.org', 'SEED_DEFAULT_CWSA2026', 'DONOR', 'Wildlife Guardian Donor', 'DONOR_PORTAL,VIEW_OWN_DONATIONS,UPLOAD_KYC,VIEW_IMPACT_JOURNEY', TRUE);

INSERT INTO donors (
    id, user_id, full_name, email, mobile, city, state, donor_type, preferred_language,
    preferred_contact_method, engagement_status, total_contribution, donation_count,
    last_communication_date, follow_up_date, interest_tiger, interest_elephant, interest_forest,
    interest_research, interest_volunteer, receive_project_updates, consent_marketing, consent_data_sharing, notes, created_at
) VALUES
('DNR-1001', 'USR-DON-1001', 'Vikramaditya Sharma', 'vikram.sharma@example.com', '+91 98201-44589', 'Mumbai', 'Maharashtra', 'Individual', 'English', 'Email', 'Highly Engaged', 30000.00, 2, '2026-11-12', '2026-12-01', TRUE, FALSE, TRUE, TRUE, TRUE, TRUE, TRUE, FALSE, 'Very interested in camera trap footage from Corbett. Inquired about sponsoring ranger thermal vision kit.', '2025-03-12'),
('DNR-1002', 'USR-DON-1002', 'Pooja V. Iyer', 'pooja.iyer@naturemail.org', '+91 94441-23901', 'Bengaluru', 'Karnataka', 'Individual', 'English', 'WhatsApp', 'Regular', 10000.00, 1, '2026-10-25', '2026-12-10', FALSE, TRUE, TRUE, FALSE, TRUE, TRUE, TRUE, FALSE, 'Active participant in Western Ghats corridor awareness webinar. Donates quarterly.', '2025-06-20'),
('DNR-1003', NULL, 'Apex Global CSR Foundation (Rep: Rahul Mehta)', 'csr-director@apexcorp.in', '+91 98112-99882', 'New Delhi', 'Delhi NCR', 'Corporate', 'English', 'Email', 'Highly Engaged', 250000.00, 1, '2026-11-05', '2026-11-28', TRUE, TRUE, TRUE, TRUE, FALSE, TRUE, TRUE, TRUE, 'Major CSR partner. Requires formal audited 80G utilisation certificates and quarterly camera trap reports.', '2024-11-15'),
('DNR-1004', NULL, 'Dr. Sunita Deshmukh', 'sunita.d@puneuniv.edu', '+91 98500-11234', 'Pune', 'Maharashtra', 'Individual', 'Hindi', 'Email', 'Occasional', 12000.00, 1, '2026-08-14', '2026-11-25', FALSE, FALSE, FALSE, TRUE, TRUE, TRUE, TRUE, FALSE, 'Interested in genetics of snow leopards in Spiti.', '2025-01-08'),
('DNR-1005', NULL, 'Anand R. Verma', 'anand.verma77@gmail.com', '+91 97118-44211', 'Jaipur', 'Rajasthan', 'Individual', 'Hindi', 'Mobile', 'At Risk / Lapsed', 0.00, 0, '2026-03-12', '2026-11-20', FALSE, FALSE, TRUE, FALSE, FALSE, FALSE, FALSE, FALSE, 'Has not contributed in 8+ months. Send friendly re-engagement letter.', '2024-04-10'),
('DNR-1006', NULL, 'Himachal Ecocare Society', 'contact@himecocare.org', '+91 94180-88221', 'Shimla', 'Himachal Pradesh', 'Organisation', 'English', 'Email', 'Regular', 20000.00, 1, '2026-10-10', '2026-12-15', FALSE, FALSE, TRUE, TRUE, TRUE, TRUE, TRUE, FALSE, 'Co-hosts school outreach programs in Spiti valley.', '2025-08-01');

INSERT INTO projects (
    id, name, species, category, description, summary, location_name,
    public_latitude, public_longitude, exact_latitude, exact_longitude, sensitive_location,
    coordinator_name, coordinator_user_id, start_date, expected_completion_date,
    approved_budget, funding_received, amount_spent, remaining_funds,
    project_status, verification_status, urgency, image_url
) VALUES
('PROJ-TIGER-01', 'Project Panthera: Corbett Tiger Corridor Guardian', 'Bengal Tiger (Panthera tigris)', 'Tiger Conservation',
 'Human-tiger conflicts and poaching networks along peripheral tiger reserves threaten young dispersing tigers. Sustains community patrol units, solar water holes, and AI camera trap arrays.',
 'Equipping 40 anti-poaching forest rangers with thermal night-vision gear, camera traps, and rapid drone response systems.',
 'Jim Corbett National Park & Terai Arc, Uttarakhand',
 29.5300000, 78.7747000, 29.5482100, 78.7913400, TRUE,
 'Dr. Ananya Roy, Ph.D.', 'USR-001', '2026-01-01', '2027-03-31',
 2500000.00, 280000.00, 120000.00, 160000.00,
 'ACTIVE', 'VERIFIED', 'High', 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80'),

('PROJ-ELEPHANT-02', 'Western Ghats & Kaziranga Asian Elephant Corridors', 'Asian Elephant (Elephas maximus)', 'Elephant Conservation',
 'Securing ancient matriarchal migration routes via bee-fence bio-barriers and railway early-warning seismic detectors.',
 'Securing elephant migratory paths and mitigating railway collisions.',
 'Kaziranga Basin, Assam & Nilgiris, Tamil Nadu',
 11.4916000, 76.7337000, 11.4982000, 76.7419000, FALSE,
 'Dr. K. Ramanathan', 'USR-002', '2026-01-15', '2027-06-30',
 3500000.00, 10000.00, 0.00, 10000.00,
 'ACTIVE', 'VERIFIED', 'Critical', 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80'),

('PROJ-LEOPARD-03', 'High-Altitude Snow Leopard Research & Radio-Telemetry', 'Snow Leopard (Panthera uncia)', 'Wildlife Monitoring',
 'Satellite GPS telemetry collars, predator-proof livestock corrals, and non-invasive genetic scat analysis.',
 'Equipping high-altitude research teams with GPS telemetry and community corrals.',
 'Hemis National Park & Spiti Valley, Ladakh / HP',
 32.2461000, 78.0349000, 32.2614000, 78.0512000, TRUE,
 'Tenzin Dorjee', 'USR-002', '2026-02-01', '2027-04-30',
 1800000.00, 32000.00, 0.00, 32000.00,
 'ACTIVE', 'VERIFIED', 'Medium', 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=800&q=80'),

('PROJ-FOREST-04', 'Ancient Forest Canopy Preservation & Fire Rapid Response', 'Western Ghats Biodiversity Hotspot', 'Forest Protection',
 'Solar fire-watch towers, aerial drone thermal patrols, and native tree seed-ball dispersal.',
 'Establishing solar fire-watch towers and thermal drone patrols.',
 'Anamalai & Silent Valley Rainforest Reserves',
 10.3300000, 76.9500000, 10.3341000, 76.9589000, FALSE,
 'Meera Subramanian', 'USR-001', '2026-01-10', '2027-01-31',
 2000000.00, 0.00, 0.00, 0.00,
 'ACTIVE', 'VERIFIED', 'High', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80'),

('PROJ-RHINO-05', 'Greater One-Horned Rhino Anti-Poaching Armour', 'Greater One-Horned Rhinoceros (Rhinoceros unicornis)', 'Anti-poaching Support',
 'Monsoon flood patrol speedboats, K9 tracker squads, and veterinary orphan calf rehabilitation.',
 'River patrol boats, K9 anti-poaching squads, and veterinary treatment.',
 'Manas National Park & Kaziranga, Assam',
 26.6594000, 90.9392000, 26.6712000, 90.9541000, TRUE,
 'Pranjal Barua', 'USR-003', '2026-01-20', '2027-05-31',
 2200000.00, 0.00, 0.00, 0.00,
 'ACTIVE', 'VERIFIED', 'Critical', 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=800&q=80');

INSERT INTO restricted_funds (id, project_id, fund_name, approved_budget, total_received, total_spent, remaining_balance, locked_to_project) VALUES
('FUND-TIGER-01', 'PROJ-TIGER-01', 'Corbett Tiger Conservation Restricted Fund', 2500000.00, 280000.00, 120000.00, 160000.00, TRUE),
('FUND-ELEPHANT-02', 'PROJ-ELEPHANT-02', 'Elephant Corridor Restricted Fund', 3500000.00, 10000.00, 0.00, 10000.00, TRUE),
('FUND-LEOPARD-03', 'PROJ-LEOPARD-03', 'Snow Leopard Research Restricted Fund', 1800000.00, 32000.00, 0.00, 32000.00, TRUE),
('FUND-FOREST-04', 'PROJ-FOREST-04', 'Forest Fire & Canopy Restricted Fund', 2000000.00, 0.00, 0.00, 0.00, TRUE),
('FUND-RHINO-05', 'PROJ-RHINO-05', 'One-Horned Rhino Protection Restricted Fund', 2200000.00, 0.00, 0.00, 0.00, TRUE);

INSERT INTO project_milestones (project_id, name, milestone_type, target_metric, achieved_metric, planned_date, completed_date, status, verified_by) VALUES
('PROJ-TIGER-01', '30 AI-enabled camera traps deployed', 'OUTPUT', '30 camera traps', '30 camera traps active', '2026-02-15', '2026-02-15', 'VERIFIED', 'Shalini Murthy'),
('PROJ-TIGER-01', 'Night-vision thermal scopes supplied to 4 ranger teams', 'OUTPUT', '4 ranger teams equipped', '4 teams equipped', '2026-05-10', '2026-05-10', 'VERIFIED', 'Shalini Murthy'),
('PROJ-TIGER-01', 'Breeding tigress & cub survival monitoring in Ramganga sector', 'OUTCOME', 'Zero snare injuries in monitored cubs', '3 cubs observed healthy (CT-08)', '2026-11-30', '2026-11-10', 'VERIFIED', 'Dr. Rajeshwar Sen'),
('PROJ-ELEPHANT-02', '18 km community honeybee bio-fencing erected', 'OUTPUT', '18 km bio-fencing', '18 km installed', '2026-07-12', '2026-07-12', 'VERIFIED', 'Shalini Murthy'),
('PROJ-LEOPARD-03', '45 reinforced predator-proof livestock corrals built', 'OUTPUT', '45 corrals', '45 corrals completed', '2026-08-14', '2026-08-14', 'COMPLETED', NULL);

INSERT INTO campaigns (id, title, category, target_amount, raised_amount, donor_count, deadline, status, urgency, summary, related_project_id) VALUES
('CAMP-2026-01', 'Monsoon Emergency Anti-Poaching Fund', 'Emergency Appeal', 1500000.00, 280000.00, 2, '2026-12-31', 'Active', 'Urgent', 'Equip frontline anti-poaching forest guards with waterproof satellite radios and thermal scopes.', 'PROJ-TIGER-01'),
('CAMP-2026-02', 'Save the Nilgiri Elephant Corridor Bottleneck', 'Land & Habitat', 3000000.00, 10000.00, 1, '2027-03-31', 'Active', 'High', 'Acquiring conservation easements and community bio-fencing in fragmented elephant corridors.', 'PROJ-ELEPHANT-02'),
('CAMP-2026-03', 'Snow Leopard Satellite Collar & Genetic Census', 'Scientific Research', 1000000.00, 32000.00, 2, '2027-01-15', 'Active', 'Normal', 'Funding Iridium satellite telemetry collars and DNA scat kits.', 'PROJ-LEOPARD-03'),
('CAMP-2026-04', 'Wildfire Drone Early-Warning Patrols', 'Forest Protection', 1200000.00, 0.00, 0, '2026-12-15', 'Active', 'High', 'Deploying thermal surveillance drones for Western Ghats fire prevention.', 'PROJ-FOREST-04');

INSERT INTO donations (
    id, donor_id, project_id, campaign_id, restricted_fund_id, amount, currency,
    donation_date, payment_method, payment_reference, payment_status, donation_purpose,
    is_recurring, recurrence_frequency, receipt_number, tax_exemption_number
) VALUES
('TXN-2026-8801', 'DNR-1001', 'PROJ-TIGER-01', 'CAMP-2026-01', 'FUND-TIGER-01', 15000.00, 'INR', '2026-11-08', 'UPI', 'UPI-REF-8801', 'VERIFIED', 'Thermal Night-Vision Scope for Corbett Tiger Rangers', TRUE, 'Monthly', 'CWSA-80G-2026-99120', 'CWSA/80G/AAATC1298/2026'),
('TXN-2026-8745', 'DNR-1002', 'PROJ-ELEPHANT-02', 'CAMP-2026-02', 'FUND-ELEPHANT-02', 10000.00, 'INR', '2026-10-24', 'Credit Card', 'CC-REF-8745', 'VERIFIED', 'Bee-Fencing Installation in Nilgiri Elephant Corridor', TRUE, 'Quarterly', 'CWSA-80G-2026-98845', 'CWSA/80G/AAATC1298/2026'),
('TXN-2026-8600', 'DNR-1003', 'PROJ-TIGER-01', 'CAMP-2026-01', 'FUND-TIGER-01', 250000.00, 'INR', '2026-09-15', 'Cheque / Wire Transfer', 'NEFT-APEX-8600', 'VERIFIED', 'Annual Grant for Tiger Anti-Poaching Task Force & Drones', FALSE, 'One-time', 'CWSA-80G-2026-98102', 'CWSA/80G/AAATC1298/2026'),
('TXN-2026-8512', 'DNR-1004', 'PROJ-LEOPARD-03', 'CAMP-2026-03', 'FUND-LEOPARD-03', 12000.00, 'INR', '2026-08-12', 'Net Banking', 'NB-REF-8512', 'VERIFIED', 'Snow Leopard Satellite GPS Collar Tagging Expedition', FALSE, 'One-time', 'CWSA-80G-2026-97640', 'CWSA/80G/AAATC1298/2026'),
('TXN-2026-8409', 'DNR-1001', 'PROJ-TIGER-01', 'CAMP-2026-01', 'FUND-TIGER-01', 15000.00, 'INR', '2026-10-08', 'UPI', 'UPI-REF-8409', 'VERIFIED', 'Thermal Night-Vision Scope for Corbett Tiger Rangers', TRUE, 'Monthly', 'CWSA-80G-2026-97420', 'CWSA/80G/AAATC1298/2026'),
('TXN-2026-8290', 'DNR-1006', 'PROJ-LEOPARD-03', 'CAMP-2026-03', 'FUND-LEOPARD-03', 20000.00, 'INR', '2026-07-28', 'Net Banking', 'NB-REF-8290', 'VERIFIED', 'Predator-Proof Corral Construction for Mountain Pastoralists', FALSE, 'One-time', 'CWSA-80G-2026-96991', 'CWSA/80G/AAATC1298/2026');

INSERT INTO fund_transactions (restricted_fund_id, project_id, transaction_type, reference_id, amount, balance_after, description, created_by) VALUES
('FUND-TIGER-01', 'PROJ-TIGER-01', 'CREDIT_DONATION', 'TXN-2026-8600', 250000.00, 250000.00, 'Restricted grant received from Apex Global CSR Foundation', 'System'),
('FUND-TIGER-01', 'PROJ-TIGER-01', 'CREDIT_DONATION', 'TXN-2026-8409', 15000.00, 265000.00, 'Monthly donation received from Vikramaditya Sharma', 'System'),
('FUND-TIGER-01', 'PROJ-TIGER-01', 'CREDIT_DONATION', 'TXN-2026-8801', 15000.00, 280000.00, 'Monthly donation received from Vikramaditya Sharma', 'System'),
('FUND-TIGER-01', 'PROJ-TIGER-01', 'DEBIT_EXPENSE', 'EXP-2026-01', 120000.00, 160000.00, 'Paid dual-approved expense for Thermal Night-Vision Scopes', 'Meenakshi Krishnan'),
('FUND-ELEPHANT-02', 'PROJ-ELEPHANT-02', 'CREDIT_DONATION', 'TXN-2026-8745', 10000.00, 10000.00, 'Donation received from Pooja V. Iyer', 'System'),
('FUND-LEOPARD-03', 'PROJ-LEOPARD-03', 'CREDIT_DONATION', 'TXN-2026-8290', 20000.00, 20000.00, 'Donation received from Himachal Ecocare Society', 'System'),
('FUND-LEOPARD-03', 'PROJ-LEOPARD-03', 'CREDIT_DONATION', 'TXN-2026-8512', 12000.00, 32000.00, 'Donation received from Dr. Sunita Deshmukh', 'System');

INSERT INTO project_updates (id, project_id, title, author_name, verified, verification_badge, content, evidence_ref, published_date) VALUES
('UPD-T-101', 'PROJ-TIGER-01', 'Breeding Tigress CT-08 Recorded with 3 Healthy Cubs', 'Field Officer R. S. Negi', TRUE, 'Verified by Forest Department & GPS Tag', 'Camera trap station #14 captured tigress CT-08 escorting three healthy 4-month-old cubs into the Ramganga riverbed corridor.', 'Camera Trap Record #CT-CORB-2026-904', '2026-11-10'),
('UPD-T-102', 'PROJ-TIGER-01', 'Poaching Snare Sweep Neutralizes 14 Wire Traps', 'Rapid Anti-Poaching Task Force Beta', TRUE, 'Official Law Enforcement Dispatch', 'Ranger patrol teams completed an intensive 48-hour sweep along the southeastern forest boundary.', 'Patrol Logbook #AP-882-UTK', '2026-09-22'),
('UPD-E-201', 'PROJ-ELEPHANT-02', 'Zero Train Elephant Strikes Recorded in Monitored Sector (6 Months)', 'Kaziranga Railway Safety Cell', TRUE, 'Verified by Regional Railway Division', 'Automated optical and seismic sensor grid detected 17 herd crossings safely.', 'Sensor Log #KAZ-RR-2026-NOV', '2026-11-04');

INSERT INTO donor_documents (id, donor_id, document_type, document_title, document_number, file_name, file_size, file_type, submitted_at, source, status, reviewed_by, reviewed_at, notes, staff_remarks) VALUES
('DOC-2026-101', 'DNR-1001', 'PAN Card', 'PAN Card for Section 80G Form 10BE Filing', 'ABCPV4821K', 'vikram_sharma_pan_kyc.pdf', '184 KB', 'application/pdf', '2026-11-08', 'Donor Portal', 'VERIFIED', 'Shalini Murthy', '2026-11-09', 'Submitted for FY 2026-27 consolidated 80G tax filing.', 'PAN verified against Income Tax 10BE format.'),
('DOC-2026-102', 'DNR-1003', 'CSR Compliance / Board Resolution', 'FY 2026-27 CSR Grant Approval & Form CSR-1', 'CSR-APEX-2026-884', 'apex_board_resolution_csr1.pdf', '412 KB', 'application/pdf', '2026-09-14', 'Staff Logged', 'VERIFIED', 'Dr. Rajeshwar Sen', '2026-09-15', 'Signed corporate CSR board resolution.', 'Audited CSR-1 and PAN verified.'),
('DOC-2026-103', 'DNR-1002', 'Aadhaar / Govt ID', 'Address & Identity Proof (Masked Aadhaar)', 'XXXX-XXXX-7419', 'pooja_iyer_masked_id.jpg', '240 KB', 'image/jpeg', '2026-11-18', 'Donor Portal', 'PENDING_REVIEW', NULL, NULL, 'Uploaded for field sanctuary visitor pass.', ''),
('DOC-2026-104', 'DNR-1004', 'Payment / Bank UTR Proof', 'NEFT Transaction Acknowledgement & Corrected PIN Address', 'UTR-HDFC2622499104', 'neft_receipt_pune_sunita.png', '156 KB', 'image/png', '2026-08-21', 'Donation Form', 'NEEDS_CORRECTION', 'Shalini Murthy', '2026-08-22', 'Bank transfer screenshot with updated Pune PIN code 411007.', 'Please upload PAN copy if 80G Form 10BE is required.');

INSERT INTO field_activities (
    id, project_id, title, description, priority, planned_date, planned_location_name,
    planned_latitude, planned_longitude, assigned_officer_id, created_by_id, expected_deliverables,
    status, verification_status, sensitive_location, visit_timestamp, actual_latitude, actual_longitude,
    location_capture_authorized, location_notice_acknowledged, report_summary, submitted_at
) VALUES
('ACT-2026-01', 'PROJ-TIGER-01', 'Ramganga Sector Camera Trap Inspection & Snare Sweep',
 'Inspect 10 solar camera traps along Ramganga corridor and clear illegal wire snares.', 'HIGH',
 '2026-11-10', 'Ramganga Riverbed Sector B, Corbett', 29.5482100, 78.7913400,
 'USR-004', 'USR-001', 'Camera trap health log, 2+ photos, GPS waypoint verification, snare sweep report',
 'VERIFIED', 'VERIFIED', TRUE, '2026-11-10 06:15:00', 29.5481900, 78.7913100,
 TRUE, TRUE, 'All 10 camera traps operational; CT-08 tigress and 3 cubs verified; 0 active snares found.', '2026-11-10 14:30:00'),

('ACT-2026-02', 'PROJ-ELEPHANT-02', 'Nilgiri Bee-Fence Maintenance & Acoustic Sensor Check',
 'Inspect 4 km of community honeybee fencing and calibrate railway seismic detectors.', 'CRITICAL',
 '2026-12-14', 'Nilgiri Eastern Corridor, Tamil Nadu', 11.4982000, 76.7419000,
 'USR-003', 'USR-001', 'Sensor calibration log, hive health photos, community attendance sheet',
 'IN_PROGRESS', 'NOT_YET_REVIEWED', FALSE, NULL, NULL, NULL,
 FALSE, FALSE, NULL, NULL);

INSERT INTO activity_status_history (activity_id, from_status, to_status, changed_by_id, comment) VALUES
('ACT-2026-01', NULL, 'ASSIGNED', 'USR-001', 'Assigned to Field Officer R. S. Negi'),
('ACT-2026-01', 'ASSIGNED', 'ACCEPTED', 'USR-004', 'Accepted mission schedule'),
('ACT-2026-01', 'ACCEPTED', 'IN_PROGRESS', 'USR-004', 'Departed for Ramganga sector'),
('ACT-2026-01', 'IN_PROGRESS', 'SUBMITTED', 'USR-004', 'Submitted field report and camera trap photos'),
('ACT-2026-01', 'SUBMITTED', 'UNDER_REVIEW', 'USR-002', 'Supervisor started evidence review'),
('ACT-2026-01', 'UNDER_REVIEW', 'VERIFIED', 'USR-002', 'Verified location, deliverables, and camera logs'),
('ACT-2026-02', NULL, 'ASSIGNED', 'USR-001', 'Assigned to Capt. Devraj Singh'),
('ACT-2026-02', 'ASSIGNED', 'IN_PROGRESS', 'USR-003', 'Field team mobilized');

INSERT INTO activity_evidence (id, activity_id, officer_id, project_id, evidence_type, title, file_name, file_type, file_size, storage_url, captured_at, latitude, longitude, notes) VALUES
('EVD-2026-01', 'ACT-2026-01', 'USR-004', 'PROJ-TIGER-01', 'PHOTO', 'Camera Trap #14 Capture - Tigress CT-08', 'ct08_ramganga_cubs.jpg', 'image/jpeg', '1.4 MB', '/evidence/2026/ct08_ramganga_cubs.jpg', '2026-11-10 06:20:00', 29.5481900, 78.7913100, 'Clear daylight capture of tigress and 3 cubs.');

INSERT INTO activity_verifications (activity_id, supervisor_id, decision, location_match_verified, deliverables_verified, comments) VALUES
('ACT-2026-01', 'USR-002', 'VERIFIED', TRUE, TRUE, 'Actual GPS coordinates match planned sector within 5 meters. All deliverables verified.');

INSERT INTO expenses (id, project_id, restricted_fund_id, category, vendor_name, vendor_tax_id, invoice_number, invoice_file_ref, description, amount, status, created_by_id) VALUES
('EXP-2026-01', 'PROJ-TIGER-01', 'FUND-TIGER-01', 'Anti-Poaching Equipment', 'OptiGuard Thermal Optics Pvt Ltd', 'GSTIN-05AABCO1234F1Z5', 'INV-OG-2026-441', '/invoices/2026/inv_og_441.pdf', 'Procurement of 4 thermal night-vision scopes for Corbett ranger squads', 120000.00, 'PAID', 'USR-005'),
('EXP-2026-02', 'PROJ-LEOPARD-03', 'FUND-LEOPARD-03', 'Scientific Telemetry', 'Himalayan Field Logistics', 'GSTIN-02AABCH9921K1Z8', 'INV-HFL-2026-118', '/invoices/2026/inv_hfl_118.pdf', 'Satellite collar battery pack & cold-weather field supplies', 18000.00, 'PENDING_ADMIN_APPROVAL', 'USR-005');

INSERT INTO expense_approvals (expense_id, approval_stage, decision, approver_id, comments) VALUES
('EXP-2026-01', 'ADMIN_APPROVAL', 'APPROVED', 'USR-001', 'Approved for Corbett Tiger Corridor ranger units.'),
('EXP-2026-01', 'FINANCE_APPROVAL', 'APPROVED', 'USR-005', 'Verified GST invoice and restricted fund balance.');

INSERT INTO expense_payments (id, expense_id, payment_reference, payment_method, paid_amount, paid_date, processed_by_id, reconciled) VALUES
('PAY-2026-01', 'EXP-2026-01', 'UTR-HDFC-99881122', 'NEFT', 120000.00, '2026-10-20', 'USR-005', TRUE);

INSERT INTO bank_reconciliations (id, payment_id, statement_ref, statement_date, statement_amount, status, reconciled_by_id, notes) VALUES
('REC-2026-01', 'PAY-2026-01', 'HDFC-STMT-2026-OCT-104', '2026-10-21', 120000.00, 'MATCHED', 'USR-005', 'Matched against HDFC restricted project account statement.');

INSERT INTO expense_audit_log (expense_id, action, previous_status, new_status, actor_id, details) VALUES
('EXP-2026-01', 'CREATED', NULL, 'PENDING_ADMIN_APPROVAL', 'USR-005', 'Created expense record for thermal scopes'),
('EXP-2026-01', 'ADMIN_APPROVED', 'PENDING_ADMIN_APPROVAL', 'ADMIN_APPROVED', 'USR-001', 'Administrative approval granted'),
('EXP-2026-01', 'FINANCE_APPROVED', 'ADMIN_APPROVED', 'FINANCE_APPROVED', 'USR-005', 'Finance approval granted'),
('EXP-2026-01', 'PAYMENT_RECORDED', 'FINANCE_APPROVED', 'PAID', 'USR-005', 'NEFT payment PAY-2026-01 recorded and reconciled');

INSERT INTO audit_engagements (id, title, auditor_id, firm_name, appointment_reference, scope_description, period_start, period_end, status) VALUES
('AUD-2026-01', 'FY 2026-27 Independent Restricted Fund & Field Evidence Audit', 'USR-006', 'Kulkarni & Associates Chartered Accountants', 'BOARD-RES-2026-AUD-07', 'Independent statutory verification of restricted wildlife project funds, dual expense approvals, and verified field evidence.', '2026-04-01', '2027-03-31', 'ACTIVE');

INSERT INTO audit_findings (id, engagement_id, project_id, expense_id, severity, title, observation, recommendation, status, created_by_id) VALUES
('FND-2026-01', 'AUD-2026-01', 'PROJ-TIGER-01', 'EXP-2026-01', 'INFO', 'Thermal Scopes Procurement Verified', 'Dual approval (Admin + Finance), bank reconciliation, and field deployment photo evidence verified for EXP-2026-01.', 'Continue maintaining invoice-to-asset serial number linkage.', 'CLOSED', 'USR-006');

INSERT INTO volunteers (id, full_name, email, phone, city, state, occupation, skills_csv, preferred_region, availability, status, assigned_project_id, applied_date) VALUES
('VOL-2026-01', 'Aditi S. Nair', 'aditi.nair@biotech.ac.in', '+91 99881-22334', 'Kochi', 'Kerala', 'Ecologist / GIS Researcher', 'GIS Mapping,Field Photography,Wildlife Census', 'Western Ghats / Anamalai', 'Flexible (15 days/quarter)', 'Approved', 'PROJ-FOREST-04', '2026-03-10'),
('VOL-2026-02', 'Rohan Kapoor', 'rohan.k@techforge.io', '+91 98199-55667', 'Gurugram', 'Haryana', 'Software Engineer / Drone Pilot', 'Drone Piloting,Thermal Imaging Data,IT Infrastructure', 'Jim Corbett / Terai Arc', 'Weekends Only', 'Approved', 'PROJ-TIGER-01', '2026-05-18'),
('VOL-2026-03', 'Deepa N. Sengupta', 'deepa.sengupta@kolkatavets.org', '+91 98300-77112', 'Kolkata', 'West Bengal', 'Wildlife Veterinarian', 'Veterinary Care,Orphan Rehabilitation,Field First Aid', 'Kaziranga / Northeast India', 'Full-time (Emergency response)', 'Approved', 'PROJ-RHINO-05', '2026-07-22'),
('VOL-2026-04', 'Sanjay B. Rathore', 'sanjay.rathore@jaipurarts.in', '+91 94140-66778', 'Jaipur', 'Rajasthan', 'School Educator & Naturalist', 'Community Outreach,Public Speaking,Wildlife Photography', 'Ranthambore / Thar Grasslands', 'Weekends Only', 'Under Review', 'PROJ-TIGER-01', '2026-11-02');

INSERT INTO donor_feedback (id, donor_id, donor_name, feedback_date, communication_satisfaction, impact_understanding, suggested_improvements, would_support_another_project, raw_comments, category, sentiment, staff_resolution_status) VALUES
('FDB-2026-01', 'DNR-1001', 'Vikramaditya Sharma', '2026-11-12', 5, 5, 'Would love short 30-second camera trap video clips.', TRUE, 'Very transparent reporting.', 'Positive Feedback', 'Positive', 'Reviewed & Noted'),
('FDB-2026-02', 'DNR-1002', 'Pooja V. Iyer', '2026-10-25', 4, 4, 'Send WhatsApp updates once a month instead of fortnightly.', TRUE, 'Great project in Nilgiris!', 'Suggestions', 'Neutral', 'Actioned - Cadence Adjusted');

INSERT INTO email_logs (id, recipient_email, recipient_name, subject, template_code, sent_at, status, open_rate) VALUES
('LOG-EM-901', 'vikram.sharma@example.com', 'Vikramaditya Sharma', 'Your Official 80G Tax Exemption Receipt #CWSA-80G-2026-99120', 'TAX_RECEIPT_80G', '2026-11-08 10:15 AM', 'Delivered & Opened', 'Opened 3x'),
('LOG-EM-902', 'pooja.iyer@naturemail.org', 'Pooja V. Iyer', 'Field Dispatch: Verified Impact from Western Ghats', 'FIELD_DISPATCH', '2026-11-05 02:40 PM', 'Delivered & Clicked', 'Opened & Clicked link'),
('LOG-EM-903', 'csr-director@apexcorp.in', 'Apex Global CSR Foundation', 'Official 80G Tax Exemption Receipt #CWSA-80G-2026-98102', 'TAX_RECEIPT_80G', '2026-09-15 11:00 AM', 'Delivered & Downloaded', 'Downloaded PDF');
