--liquibase formatted sql

--changeset chezhiyan-cars:003-create-car-table
CREATE TABLE car (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL,
    manufacturing_year INTEGER NOT NULL,
    manufacturing_month VARCHAR(20),
    registration_year INTEGER,
    registration_month VARCHAR(20),
    km_driven INTEGER NOT NULL,
    fuel_type VARCHAR(20) NOT NULL,
    transmission VARCHAR(20) NOT NULL,
    owner_count INTEGER NOT NULL DEFAULT 1,
    insurance_validity_date DATE,
    insurance_available BOOLEAN NOT NULL DEFAULT false,
    rto VARCHAR(20),
    location VARCHAR(100) NOT NULL,
    has_alloy_wheels BOOLEAN DEFAULT false,
    tyre_condition VARCHAR(20),
    service_record_available BOOLEAN DEFAULT false,
    variant VARCHAR(20),
    loan_amount_max DECIMAL(15, 2),
    featured BOOLEAN NOT NULL DEFAULT false,
    description TEXT,
    price DECIMAL(15, 2) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_car_company FOREIGN KEY (company_id) REFERENCES company(id) ON DELETE CASCADE
);

CREATE INDEX idx_car_company_id ON car(company_id);
CREATE INDEX idx_car_price ON car(price);
CREATE INDEX idx_car_featured ON car(featured);
CREATE INDEX idx_car_location ON car(location);
CREATE INDEX idx_car_fuel_type ON car(fuel_type);
CREATE INDEX idx_car_transmission ON car(transmission);
CREATE INDEX idx_car_variant ON car(variant);

--rollback DROP TABLE IF EXISTS car CASCADE;

