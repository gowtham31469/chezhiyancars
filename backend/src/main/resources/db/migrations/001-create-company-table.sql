--liquibase formatted sql

--changeset chezhiyan-cars:001-create-company-table
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE company (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL UNIQUE,
    description TEXT,
    email VARCHAR(100),
    phone VARCHAR(20),
    address TEXT,
    website VARCHAR(200),
    logo_url VARCHAR(500),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_company_name ON company(name);
CREATE INDEX idx_company_email ON company(email);
CREATE INDEX idx_company_is_active ON company(is_active);

--rollback DROP TABLE IF EXISTS company CASCADE;

