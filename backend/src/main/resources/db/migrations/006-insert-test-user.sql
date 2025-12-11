--liquibase formatted sql

--changeset chezhiyan-cars:006-insert-test-user
-- Insert a test user with email: admin@chezhiyancars.com, password: admin123
-- BCrypt hash for "admin123": $2a$10$vOSvZ3H/V33OZlirpRwnSuuSS/iT0ZcXawgEUe3gFKvXb6APOf8CW
INSERT INTO "user" (id, email, password, name, phone, role, is_active)
VALUES (
    uuid_generate_v4(),
    'admin@chezhiyancars.com',
    '$2a$10$vOSvZ3H/V33OZlirpRwnSuuSS/iT0ZcXawgEUe3gFKvXb6APOf8CW',
    'Admin User',
    '+91-9876543210',
    'ADMIN',
    true
)
ON CONFLICT (email) DO NOTHING;

--rollback DELETE FROM "user" WHERE email = 'admin@chezhiyancars.com';

