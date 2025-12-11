# Liquibase Database Migrations

This directory contains Liquibase database migration files for the Chezhiyan Cars application.

## Structure

- `db.changelog-master.xml` - Master changelog file that includes all migration files
- `../migrations/` - Directory containing SQL migration files

## Adding New Migrations

1. Create a new SQL file in the `db/migrations/` directory following the naming convention:
   - Format: `XXX-description.sql` (e.g., `004-add-order-table.sql`)
   - Use sequential numbers to maintain order

2. Add your changeset(s) to the new file using Liquibase SQL format:
```sql
--liquibase formatted sql

--changeset author:id
CREATE TABLE example (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

--rollback DROP TABLE IF EXISTS example CASCADE;
```

3. Include the new file in `db.changelog-master.xml`:
```xml
<include file="db/migrations/XXX-description.sql"/>
```

## Migration Files

- `001-create-company-table.sql` - Creates the company table
- `002-create-user-table.sql` - Creates the user table with foreign key to company
- `003-create-car-table.sql` - Creates car, car_image_gallery, and car_feature tables

## Running Migrations

Migrations run automatically when the Spring Boot application starts. Liquibase will:
- Check the current database state
- Apply any pending migrations
- Track applied changes in the `databasechangelog` and `databasechangeloglock` tables

## Database Configuration

The application is configured to use H2 in-memory database by default. To use PostgreSQL or another database:

1. Update `application.yml` with your database connection details
2. Ensure the appropriate JDBC driver dependency is in `pom.xml` (PostgreSQL is already included)

## Liquibase Commands (Optional)

If you have Liquibase CLI installed, you can run migrations manually:

```bash
# Update database
liquibase update

# Rollback last change
liquibase rollback-count 1

# Generate SQL without executing
liquibase update-sql
```

