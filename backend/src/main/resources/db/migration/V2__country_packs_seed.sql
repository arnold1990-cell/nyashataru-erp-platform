INSERT INTO countries (iso2_code, iso3_code, name, region, active) VALUES
('BW', 'BWA', 'Botswana', 'Africa', TRUE),
('ZA', 'ZAF', 'South Africa', 'Africa', TRUE),
('IN', 'IND', 'India', 'Asia', TRUE);

INSERT INTO authorities (country_id, name, short_name, authority_type, official_website, description, active)
SELECT id, 'Botswana Qualifications Authority', 'BQA', 'QUALIFICATIONS_AUTHORITY', 'https://www.bqa.org.bw', 'Authority record requires source-by-source verification before production use.', TRUE FROM countries WHERE iso2_code = 'BW';
INSERT INTO authorities (country_id, name, short_name, authority_type, official_website, description, active)
SELECT id, 'South African Qualifications Authority', 'SAQA', 'QUALIFICATIONS_AUTHORITY', 'https://www.saqa.org.za', 'Authority record requires source-by-source verification before production use.', TRUE FROM countries WHERE iso2_code = 'ZA';
INSERT INTO authorities (country_id, name, short_name, authority_type, official_website, description, active)
SELECT id, 'University Grants Commission', 'UGC', 'UNIVERSITY_REGULATOR', 'https://www.ugc.gov.in', 'Authority record requires source-by-source verification before production use.', TRUE FROM countries WHERE iso2_code = 'IN';
INSERT INTO authorities (country_id, name, short_name, authority_type, official_website, description, active)
SELECT id, 'All India Council for Technical Education', 'AICTE', 'ACCREDITATION_AUTHORITY', 'https://www.aicte-india.org', 'Authority record requires source-by-source verification before production use.', TRUE FROM countries WHERE iso2_code = 'IN';

INSERT INTO official_sources (country_id, authority_id, title, source_url, source_type, document_type, status, notes)
SELECT c.id, a.id, 'Official institution recognition source requires research', a.official_website, 'OFFICIAL_REGISTER', 'WEBPAGE', 'NEEDS_SOURCE_RESEARCH', 'Country pack placeholder: verify exact register URL and data extraction rules before production use.'
FROM countries c JOIN authorities a ON a.country_id = c.id;

INSERT INTO recognition_rules (country_id, authority_id, rule_type, purpose, qualification_type, delivery_mode, rule_text, official_source_id, status)
SELECT c.id, a.id, 'FOREIGN_QUALIFICATION_RECOGNITION', 'Employment', NULL, NULL, 'NEEDS_SOURCE_RESEARCH: formal rule text must be captured from official authority source before a recognition conclusion is made.', s.id, 'NEEDS_SOURCE_RESEARCH'
FROM countries c JOIN authorities a ON a.country_id = c.id JOIN official_sources s ON s.authority_id = a.id
WHERE c.iso2_code IN ('BW', 'ZA') AND a.short_name IN ('BQA', 'SAQA');

INSERT INTO professional_regulators (country_id, profession, regulator_name, status, recognition_notes)
SELECT id, profession, 'NEEDS_SOURCE_RESEARCH', 'NEEDS_SOURCE_RESEARCH', 'Profession regulator must be researched from official sources.'
FROM countries CROSS JOIN (
    SELECT 'Medicine' AS profession UNION ALL SELECT 'Nursing' UNION ALL SELECT 'Engineering' UNION ALL SELECT 'Law'
    UNION ALL SELECT 'Teaching' UNION ALL SELECT 'Accounting' UNION ALL SELECT 'Pharmacy' UNION ALL SELECT 'Architecture'
) professions
WHERE iso2_code IN ('BW', 'ZA', 'IN');

INSERT INTO credential_evaluators (country_id, authority_id, name, short_name, website, evaluator_type, notes, status)
SELECT c.id, a.id, a.name, a.short_name, a.official_website, 'PUBLIC_AUTHORITY', 'Evaluator role requires source-by-source confirmation for the relevant purpose.', 'NEEDS_SOURCE_RESEARCH'
FROM countries c JOIN authorities a ON a.country_id = c.id
WHERE a.short_name IN ('BQA', 'SAQA');

INSERT INTO credential_evaluators (country_id, name, short_name, evaluator_type, notes, status)
SELECT id, 'UK ENIC', 'UK ENIC', 'COUNTRY_SPECIFIC_EVALUATOR', 'Stored as known evaluator name only; verify official workflow before production use.', 'NEEDS_SOURCE_RESEARCH' FROM countries WHERE iso2_code = 'GB';
