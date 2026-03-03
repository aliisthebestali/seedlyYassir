-- Seed data for Seedly Platform

-- Insert Cohorts
INSERT INTO cohorts (name, start_date, end_date, description) VALUES
  ('Winter 2025', '2025-01-15', '2025-04-15', 'Q1 2025 cohort for pre-incubation'),
  ('Spring 2025', '2025-04-01', '2025-06-30', 'Q2 2025 cohort for pre-incubation'),
  ('Summer 2025', '2025-07-01', '2025-09-30', 'Q3 2025 cohort for pre-incubation')
ON CONFLICT DO NOTHING;

-- Insert Phases
INSERT INTO phases (phase_number, title, description, icon, color) VALUES
  (1, 'Explore', 'Discover entrepreneurship and find your passion', '🔍', '#F97316'),
  (2, 'Validate', 'Test your idea and understand your market', '✓', '#EA580C'),
  (3, 'Build', 'Create your MVP and start development', '🛠️', '#DC2626'),
  (4, 'Launch', 'Prepare and execute your go-to-market strategy', '🚀', '#9333EA'),
  (5, 'Scale', 'Grow your user base and improve your product', '📈', '#0EA5E9'),
  (6, 'Pitch', 'Perfect your story and pitch to investors', '🎤', '#10B981')
ON CONFLICT DO NOTHING;

-- Insert Capsules for Phase 1: Explore
INSERT INTO capsules (phase_id, title, description, content, duration_minutes, order_index) 
SELECT id, 'What is Entrepreneurship?', 'Understand the fundamentals of being an entrepreneur', 
  'Entrepreneurship is the process of creating and developing a new business venture. This capsule covers the basic concepts and mindset required to succeed as an entrepreneur.',
  8, 1
FROM phases WHERE phase_number = 1
ON CONFLICT DO NOTHING;

INSERT INTO capsules (phase_id, title, description, content, duration_minutes, order_index) 
SELECT id, 'Finding Your Passion', 'Discover what problems you want to solve',
  'Learn techniques to identify problems in the world that excite you and align with your skills and values.',
  10, 2
FROM phases WHERE phase_number = 1
ON CONFLICT DO NOTHING;

INSERT INTO capsules (phase_id, title, description, content, duration_minutes, order_index) 
SELECT id, 'Idea Generation', 'Brainstorm and develop initial ideas',
  'Explore brainstorming techniques and learn how to develop rough ideas into viable business concepts.',
  12, 3
FROM phases WHERE phase_number = 1
ON CONFLICT DO NOTHING;

-- Insert Capsules for Phase 2: Validate
INSERT INTO capsules (phase_id, title, description, content, duration_minutes, order_index) 
SELECT id, 'Customer Discovery', 'Talk to your potential customers',
  'Learn how to conduct interviews and gather feedback from potential customers to validate your idea.',
  15, 1
FROM phases WHERE phase_number = 2
ON CONFLICT DO NOTHING;

INSERT INTO capsules (phase_id, title, description, content, duration_minutes, order_index) 
SELECT id, 'Market Research', 'Analyze your market opportunity',
  'Understand how to research your market size, competition, and trends to validate market demand.',
  12, 2
FROM phases WHERE phase_number = 2
ON CONFLICT DO NOTHING;

-- Insert Capsules for Phase 3: Build
INSERT INTO capsules (phase_id, title, description, content, duration_minutes, order_index) 
SELECT id, 'MVP Development', 'Create your minimum viable product',
  'Learn the lean approach to building your first version quickly with essential features only.',
  20, 1
FROM phases WHERE phase_number = 3
ON CONFLICT DO NOTHING;

INSERT INTO capsules (phase_id, title, description, content, duration_minutes, order_index) 
SELECT id, 'No-Code Tools', 'Build without coding',
  'Explore no-code and low-code tools that can help you launch your product faster.',
  10, 2
FROM phases WHERE phase_number = 3
ON CONFLICT DO NOTHING;

-- Insert Capsules for Phase 4: Launch
INSERT INTO capsules (phase_id, title, description, content, duration_minutes, order_index) 
SELECT id, 'Go-to-Market Strategy', 'Plan your launch strategy',
  'Develop a comprehensive plan for reaching your first customers and launching your product.',
  18, 1
FROM phases WHERE phase_number = 4
ON CONFLICT DO NOTHING;

-- Insert Capsules for Phase 5: Scale
INSERT INTO capsules (phase_id, title, description, content, duration_minutes, order_index) 
SELECT id, 'Growth Hacking', 'Accelerate your growth',
  'Learn techniques to acquire users and grow your business exponentially with limited resources.',
  15, 1
FROM phases WHERE phase_number = 5
ON CONFLICT DO NOTHING;

-- Insert Capsules for Phase 6: Pitch
INSERT INTO capsules (phase_id, title, description, content, duration_minutes, order_index) 
SELECT id, 'Pitching Basics', 'Master the art of pitching',
  'Learn how to tell a compelling story and pitch your startup to investors effectively.',
  20, 1
FROM phases WHERE phase_number = 6
ON CONFLICT DO NOTHING;

INSERT INTO capsules (phase_id, title, description, content, duration_minutes, order_index) 
SELECT id, 'Investor Relations', 'Build relationships with investors',
  'Understand how to network and build relationships with potential investors and advisors.',
  12, 2
FROM phases WHERE phase_number = 6
ON CONFLICT DO NOTHING;

-- Insert Assignments
INSERT INTO assignments (capsule_id, title, description, type, xp_reward)
SELECT c.id, 'Entrepreneurship Quiz', 'Test your understanding of entrepreneurship basics', 'quiz', 50
FROM capsules c JOIN phases p ON c.phase_id = p.id WHERE p.phase_number = 1 AND c.order_index = 1;

INSERT INTO assignments (capsule_id, title, description, type, xp_reward)
SELECT c.id, 'Passion Statement', 'Write about what problems excite you', 'reflection', 100
FROM capsules c JOIN phases p ON c.phase_id = p.id WHERE p.phase_number = 1 AND c.order_index = 2;

INSERT INTO assignments (capsule_id, title, description, type, xp_reward)
SELECT c.id, 'Idea Submission', 'Submit your initial business idea', 'submission', 150
FROM capsules c JOIN phases p ON c.phase_id = p.id WHERE p.phase_number = 1 AND c.order_index = 3;

-- Insert Opportunities
INSERT INTO opportunities (title, description, category, link, deadline, is_featured) VALUES
  ('StartupWeek 2025', 'Annual startup showcase and competition', 'Competition', 'https://startupweek.com', '2025-03-31', true),
  ('Y Combinator Spring 2025', 'World-renowned startup accelerator', 'Funding', 'https://ycombinator.com', '2025-01-15', true),
  ('TechCrunch Disrupt 2025', 'Major tech conference and startup showcase', 'Event', 'https://techcrunch.com/disrupt', '2025-06-30', true),
  ('500 Startups Demo Day', 'Investor pitch event', 'Funding', 'https://500.co', '2025-02-28', false),
  ('Women in Entrepreneurship Summit', 'Networking and learning event for female founders', 'Event', 'https://wie-summit.com', '2025-04-15', false)
ON CONFLICT DO NOTHING;

-- Insert Resources
INSERT INTO resources (title, description, type, link, relevant_phase) VALUES
  ('Business Model Canvas', 'One-page template to develop your business model', 'Template', 'https://businessmodelcanvas.com', 1),
  ('Customer Interview Guide', 'Step-by-step guide to conducting customer interviews', 'Guide', 'https://resources.com/interviews', 2),
  ('Figma Prototyping', 'Tool to design your MVP interface', 'Tool', 'https://figma.com', 3),
  ('Launch Checklist', 'Complete checklist for product launch', 'Guide', 'https://resources.com/launch', 4),
  ('Growth Metrics Dashboard', 'Template for tracking key growth metrics', 'Template', 'https://resources.com/metrics', 5),
  ('Pitch Deck Template', 'Professional pitch deck template for investors', 'Template', 'https://resources.com/pitch', 6),
  ('Startup Metrics 101', 'Article on key metrics every startup should track', 'Article', 'https://resources.com/metrics-article', 3)
ON CONFLICT DO NOTHING;

-- Insert Badges
INSERT INTO badges (name, description, icon_url, unlock_criteria) VALUES
  ('Explorer', 'Completed the Explore phase', '/badges/explorer.png', 'complete_phase_1'),
  ('Validator', 'Completed the Validate phase', '/badges/validator.png', 'complete_phase_2'),
  ('Builder', 'Completed the Build phase', '/badges/builder.png', 'complete_phase_3'),
  ('Launcher', 'Completed the Launch phase', '/badges/launcher.png', 'complete_phase_4'),
  ('Scaler', 'Completed the Scale phase', '/badges/scaler.png', 'complete_phase_5'),
  ('Pitcher', 'Completed the Pitch phase', '/badges/pitcher.png', 'complete_phase_6'),
  ('Level 5', 'Reached level 5', '/badges/level-5.png', 'reach_level_5'),
  ('Level 10', 'Reached level 10', '/badges/level-10.png', 'reach_level_10'),
  ('Consistency Champion', 'Logged in 30 days in a row', '/badges/consistency.png', 'login_30_days'),
  ('First Project', 'Created your first project', '/badges/first-project.png', 'create_project')
ON CONFLICT DO NOTHING;
