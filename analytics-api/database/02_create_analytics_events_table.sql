-- Analytics Events Table Creation Script
-- This script creates the main table for storing analytics events
-- Author: Analytics System
-- Version: 1.0.0

-- Ensure we're connected to the analytics database
\c analytics_db;

-- Create enum types for better data integrity
CREATE TYPE event_type_enum AS ENUM ('page_view', 'click', 'scroll', 'exit');
CREATE TYPE device_type_enum AS ENUM ('desktop', 'mobile', 'tablet');

-- Create the analytics_events table
CREATE TABLE analytics_events (
    -- Primary key and identifiers
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id VARCHAR(255) NOT NULL,
    user_id VARCHAR(255),
    
    -- Event details
    event_type event_type_enum NOT NULL,
    page_url TEXT NOT NULL,
    referrer TEXT,
    
    -- User agent and network information
    user_agent TEXT NOT NULL,
    ip_address INET NOT NULL,
    
    -- Geographic coordinates (using standard decimal degrees)
    latitude DECIMAL(10, 8), -- Precision: 10 total digits, 8 after decimal point
    longitude DECIMAL(11, 8), -- Precision: 11 total digits, 8 after decimal point
    
    -- Device and system information
    device_type device_type_enum NOT NULL,
    operating_system VARCHAR(255) NOT NULL,
    browser VARCHAR(255) NOT NULL,
    
    -- Performance metrics
    load_time INTEGER, -- Page load time in milliseconds
    bounce_rate DECIMAL(3, 2), -- Bounce rate as decimal (0.00 to 1.00)
    
    -- Timestamps
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Add comprehensive table comment
COMMENT ON TABLE analytics_events IS 'Main table storing website analytics events and visitor data for comprehensive tracking and analysis';

-- Add column comments for documentation
COMMENT ON COLUMN analytics_events.id IS 'Unique identifier for each analytics event';
COMMENT ON COLUMN analytics_events.session_id IS 'Session identifier to group related events from the same user session';
COMMENT ON COLUMN analytics_events.user_id IS 'User identifier if user is authenticated (optional)';
COMMENT ON COLUMN analytics_events.event_type IS 'Type of analytics event: page_view, click, scroll, or exit';
COMMENT ON COLUMN analytics_events.page_url IS 'Full URL of the page where the event occurred';
COMMENT ON COLUMN analytics_events.referrer IS 'URL of the referring page that led to this page';
COMMENT ON COLUMN analytics_events.user_agent IS 'Complete user agent string from the browser for device/browser detection';
COMMENT ON COLUMN analytics_events.ip_address IS 'IP address of the visitor for geographic and security analysis';
COMMENT ON COLUMN analytics_events.latitude IS 'Latitude coordinate of visitor location (-90 to 90 degrees)';
COMMENT ON COLUMN analytics_events.longitude IS 'Longitude coordinate of visitor location (-180 to 180 degrees)';
COMMENT ON COLUMN analytics_events.device_type IS 'Type of device: desktop, mobile, or tablet';
COMMENT ON COLUMN analytics_events.operating_system IS 'Operating system of the visitor device (e.g., Windows, macOS, iOS, Android)';
COMMENT ON COLUMN analytics_events.browser IS 'Browser used by the visitor (e.g., Chrome, Firefox, Safari, Edge)';
COMMENT ON COLUMN analytics_events.load_time IS 'Page load time in milliseconds for performance analysis';
COMMENT ON COLUMN analytics_events.bounce_rate IS 'Bounce rate for the session as decimal (0.00 = 0%, 1.00 = 100%)';
COMMENT ON COLUMN analytics_events.timestamp IS 'Exact timestamp when the event occurred';
COMMENT ON COLUMN analytics_events.created_at IS 'Record creation timestamp';
COMMENT ON COLUMN analytics_events.updated_at IS 'Record last update timestamp';

-- Create indexes for optimal query performance
CREATE INDEX idx_analytics_events_session_id ON analytics_events(session_id);
CREATE INDEX idx_analytics_events_timestamp ON analytics_events(timestamp);
CREATE INDEX idx_analytics_events_event_type ON analytics_events(event_type);
CREATE INDEX idx_analytics_events_device_type ON analytics_events(device_type);
CREATE INDEX idx_analytics_events_coordinates ON analytics_events(latitude, longitude) WHERE latitude IS NOT NULL AND longitude IS NOT NULL;
CREATE INDEX idx_analytics_events_page_url ON analytics_events USING gin(page_url gin_trgm_ops);
CREATE INDEX idx_analytics_events_user_agent ON analytics_events USING gin(user_agent gin_trgm_ops);
CREATE INDEX idx_analytics_events_created_at ON analytics_events(created_at);

-- Create composite indexes for common query patterns
CREATE INDEX idx_analytics_events_session_timestamp ON analytics_events(session_id, timestamp);
CREATE INDEX idx_analytics_events_type_timestamp ON analytics_events(event_type, timestamp);
CREATE INDEX idx_analytics_events_device_timestamp ON analytics_events(device_type, timestamp);

-- Add comments for indexes
COMMENT ON INDEX idx_analytics_events_session_id IS 'Index for fast session-based queries';
COMMENT ON INDEX idx_analytics_events_timestamp IS 'Index for time-based analytics queries';
COMMENT ON INDEX idx_analytics_events_event_type IS 'Index for filtering by event type';
COMMENT ON INDEX idx_analytics_events_device_type IS 'Index for device-based analytics';
COMMENT ON INDEX idx_analytics_events_coordinates IS 'Partial index for geographic queries (only records with coordinates)';
COMMENT ON INDEX idx_analytics_events_page_url IS 'GIN index for full-text search on page URLs';
COMMENT ON INDEX idx_analytics_events_user_agent IS 'GIN index for full-text search on user agent strings';
COMMENT ON INDEX idx_analytics_events_created_at IS 'Index for record creation time queries';
COMMENT ON INDEX idx_analytics_events_session_timestamp IS 'Composite index for session-based time queries';
COMMENT ON INDEX idx_analytics_events_type_timestamp IS 'Composite index for event type time analysis';
COMMENT ON INDEX idx_analytics_events_device_timestamp IS 'Composite index for device-based time analysis';
