-- PostgreSQL Database Initialization Script
-- This script creates the database if it doesn't exist
-- Run this script as a PostgreSQL superuser (usually 'postgres')

-- Create database (if it doesn't exist)
SELECT 'CREATE DATABASE chezhiyancars'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'chezhiyancars')\gexec

-- Connect to the database
\c chezhiyancars

-- Create extensions if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Note: Tables will be created automatically by Liquibase migrations
-- when the Spring Boot application starts

