--changeset chezhiyan-cars:003-create-car-features-table
CREATE TABLE car_feature (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    car_id UUID NOT NULL,
    company_id UUID NOT NULL,
    feature_name VARCHAR(100) NOT NULL,
    feature_category VARCHAR(50) NOT NULL,
    display_order INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT fk_car_feature_car FOREIGN KEY (car_id) REFERENCES car(id) ON DELETE CASCADE,
    CONSTRAINT fk_car_feature_company FOREIGN KEY (company_id) REFERENCES company(id) ON DELETE CASCADE,
    CONSTRAINT chk_feature_category CHECK (feature_category IN ('COMFORT_CONVENIENCE', 'SAFETY', 'ENTERTAINMENT_COMMUNICATION'))
);

CREATE INDEX idx_car_feature_car_id ON car_feature(car_id);
CREATE INDEX idx_car_feature_company_id ON car_feature(company_id);
CREATE INDEX idx_car_feature_category ON car_feature(feature_category);

--rollback DROP TABLE IF EXISTS car_feature CASCADE;
