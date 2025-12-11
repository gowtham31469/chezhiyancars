# PostgreSQL Database Setup

This guide explains how to set up the PostgreSQL database for the Chezhiyan Cars application.

## Option 1: Using Docker Compose (Recommended)

The easiest way to set up PostgreSQL is using Docker Compose:

1. **Start PostgreSQL container:**
   ```bash
   cd backend
   docker-compose up -d
   ```

2. **Verify the database is running:**
   ```bash
   docker-compose ps
   ```

3. **The database will be available at:**
   - Host: `localhost`
   - Port: `5432`
   - Database: `chezhiyancars`
   - Username: `postgres`
   - Password: `postgres`

4. **Stop the database:**
   ```bash
   docker-compose down
   ```

5. **Stop and remove all data:**
   ```bash
   docker-compose down -v
   ```

## Option 2: Local PostgreSQL Installation

If you have PostgreSQL installed locally:

1. **Create the database:**
   ```bash
   psql -U postgres -f init-db.sql
   ```

   Or manually:
   ```sql
   CREATE DATABASE chezhiyancars;
   ```

2. **Update `application.yml` if needed:**
   - Change `DB_USERNAME` and `DB_PASSWORD` environment variables
   - Or update the default values in `application.yml`

## Configuration

The application is configured to use PostgreSQL with the following defaults:
- **Host:** `localhost`
- **Port:** `5432`
- **Database:** `chezhiyancars`
- **Username:** `postgres` (configurable via `DB_USERNAME` env variable)
- **Password:** `postgres` (configurable via `DB_PASSWORD` env variable)

### Environment Variables

You can override the database credentials using environment variables:

```bash
export DB_USERNAME=your_username
export DB_PASSWORD=your_password
```

Or create a `.env` file in the backend directory (if using a tool that supports it).

## Database Migrations

Liquibase will automatically create all tables when you start the Spring Boot application. The migrations are located in:
- `src/main/resources/db/changelog/`

## Connecting to the Database

### Using psql command line:
```bash
psql -h localhost -U postgres -d chezhiyancars
```

### Using Docker:
```bash
docker exec -it chezhiyan-cars-db psql -U postgres -d chezhiyancars
```

## Troubleshooting

1. **Connection refused:**
   - Make sure PostgreSQL is running
   - Check if port 5432 is available
   - Verify firewall settings

2. **Authentication failed:**
   - Check username and password
   - Verify PostgreSQL authentication settings in `pg_hba.conf`

3. **Database does not exist:**
   - Run the `init-db.sql` script
   - Or create it manually: `CREATE DATABASE chezhiyancars;`

4. **Port already in use:**
   - Change the port in `docker-compose.yml` if using Docker
   - Or update the connection URL in `application.yml`

