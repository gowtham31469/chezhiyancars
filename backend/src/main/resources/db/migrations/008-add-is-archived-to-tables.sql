--liquibase formatted sql

--changeset chezhiyan-cars:008-add-is-archived-to-company
ALTER TABLE company ADD COLUMN is_archived BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX idx_company_is_archived ON company(is_archived);

--changeset chezhiyan-cars:008-add-is-archived-to-user
ALTER TABLE "user" ADD COLUMN is_archived BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX idx_user_is_archived ON "user"(is_archived);

--changeset chezhiyan-cars:008-add-is-archived-to-car
ALTER TABLE car ADD COLUMN is_archived BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX idx_car_is_archived ON car(is_archived);

--rollback DROP INDEX IF EXISTS idx_company_is_archived;
--rollback ALTER TABLE company DROP COLUMN IF EXISTS is_archived;
--rollback DROP INDEX IF EXISTS idx_user_is_archived;
--rollback ALTER TABLE "user" DROP COLUMN IF EXISTS is_archived;
--rollback DROP INDEX IF EXISTS idx_car_is_archived;
--rollback ALTER TABLE car DROP COLUMN IF EXISTS is_archived;

