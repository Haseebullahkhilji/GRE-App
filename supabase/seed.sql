-- Default Roles
INSERT INTO roles (id, name, description)
VALUES 
    ('11111111-1111-1111-1111-111111111111', 'STUDENT', 'Standard student role'),
    ('22222222-2222-2222-2222-222222222222', 'ADMIN', 'Administrator role')
ON CONFLICT (name) DO NOTHING;

-- Sample Complete Course
INSERT INTO courses (id, title, description, is_published)
VALUES 
    ('33333333-3333-3333-3333-333333333333', 'Complete GRE Preparation Course', 'The most comprehensive GRE course in Pakistan', true)
ON CONFLICT DO NOTHING;

-- Sub Courses
INSERT INTO sub_courses (id, course_id, title, description, position, is_published)
VALUES 
    ('44444444-4444-4444-4444-444444444441', '33333333-3333-3333-3333-333333333333', 'Quantitative Reasoning', 'Math fundamentals and strategies', 1, true),
    ('44444444-4444-4444-4444-444444444442', '33333333-3333-3333-3333-333333333333', 'Verbal Reasoning', 'Vocabulary and reading comprehension', 2, true)
ON CONFLICT DO NOTHING;

-- Lessons
INSERT INTO lessons (id, sub_course_id, title, description, position, is_published)
VALUES 
    ('55555555-5555-5555-5555-555555555551', '44444444-4444-4444-4444-444444444441', 'Introduction to Algebra', 'Basic algebraic rules and linear equations', 1, true),
    ('55555555-5555-5555-5555-555555555552', '44444444-4444-4444-4444-444444444442', 'Text Completion Strategies', 'How to approach text completion questions', 1, true)
ON CONFLICT DO NOTHING;

-- Products
INSERT INTO products (id, type, active)
VALUES 
    ('66666666-6666-6666-6666-666666666661', 'COMPLETE_COURSE', true),
    ('66666666-6666-6666-6666-666666666662', 'SUB_COURSE', true),
    ('66666666-6666-6666-6666-666666666663', 'SUB_COURSE', true)
ON CONFLICT DO NOTHING;

-- Product Items
INSERT INTO product_items (product_id, course_id, price)
VALUES 
    ('66666666-6666-6666-6666-666666666661', '33333333-3333-3333-3333-333333333333', 15000.00);

INSERT INTO product_items (product_id, sub_course_id, price)
VALUES 
    ('66666666-6666-6666-6666-666666666662', '44444444-4444-4444-4444-444444444441', 5000.00),
    ('66666666-6666-6666-6666-666666666663', '44444444-4444-4444-4444-444444444442', 5000.00);
