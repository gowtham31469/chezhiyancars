--changeset chezhiyan-cars:003-create-car-image-gallery-table
CREATE TABLE car_image_gallery (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    car_id UUID NOT NULL,
    company_id UUID NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    display_order INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT fk_car_image_gallery_car FOREIGN KEY (car_id) REFERENCES car(id) ON DELETE CASCADE,
    CONSTRAINT fk_car_image_gallery_company FOREIGN KEY (company_id) REFERENCES company(id) ON DELETE CASCADE
);

CREATE INDEX idx_car_image_gallery_car_id ON car_image_gallery(car_id);
CREATE INDEX idx_car_image_gallery_company_id ON car_image_gallery(company_id);

--rollback DROP TABLE IF EXISTS car_image_gallery CASCADE;