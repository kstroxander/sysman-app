-- Analytics Views and Functions Creation Script
-- This script creates useful views and functions for analytics reporting
-- Author: Analytics System
-- Version: 1.0.0

-- Ensure we're connected to the analytics database
\c analytics_db;

-- Create a view for daily analytics summary
CREATE VIEW daily_analytics_summary AS
SELECT 
    DATE(timestamp) as date,
    COUNT(*) as total_events,
    COUNT(DISTINCT session_id) as unique_sessions,
    COUNT(DISTINCT ip_address) as unique_visitors,
    AVG(load_time) as avg_load_time,
    AVG(bounce_rate) as avg_bounce_rate,
    COUNT(CASE WHEN event_type = 'page_view' THEN 1 END) as page_views,
    COUNT(CASE WHEN event_type = 'click' THEN 1 END) as clicks,
    COUNT(CASE WHEN event_type = 'scroll' THEN 1 END) as scrolls,
    COUNT(CASE WHEN event_type = 'exit' THEN 1 END) as exits
FROM analytics_events
GROUP BY DATE(timestamp)
ORDER BY date DESC;

-- Add comment for the view
COMMENT ON VIEW daily_analytics_summary IS 'Daily summary of analytics metrics including events, sessions, visitors, and performance metrics';

-- Create a view for geographic analytics
CREATE VIEW geographic_analytics AS
SELECT 
    latitude,
    longitude,
    COUNT(*) as visit_count,
    COUNT(DISTINCT session_id) as unique_sessions,
    AVG(load_time) as avg_load_time,
    AVG(bounce_rate) as avg_bounce_rate
FROM analytics_events
WHERE latitude IS NOT NULL AND longitude IS NOT NULL
GROUP BY latitude, longitude
ORDER BY visit_count DESC;

-- Add comment for the view
COMMENT ON VIEW geographic_analytics IS 'Geographic distribution of visits with performance metrics by location coordinates';

-- Create a view for device analytics
CREATE VIEW device_analytics AS
SELECT 
    device_type,
    operating_system,
    browser,
    COUNT(*) as visit_count,
    COUNT(DISTINCT session_id) as unique_sessions,
    AVG(load_time) as avg_load_time,
    AVG(bounce_rate) as avg_bounce_rate
FROM analytics_events
GROUP BY device_type, operating_system, browser
ORDER BY visit_count DESC;

-- Add comment for the view
COMMENT ON VIEW device_analytics IS 'Device, OS, and browser analytics with performance metrics';

-- Create a view for top pages
CREATE VIEW top_pages AS
SELECT 
    page_url,
    COUNT(*) as visit_count,
    COUNT(DISTINCT session_id) as unique_sessions,
    AVG(load_time) as avg_load_time,
    AVG(bounce_rate) as avg_bounce_rate
FROM analytics_events
WHERE event_type = 'page_view'
GROUP BY page_url
ORDER BY visit_count DESC;

-- Add comment for the view
COMMENT ON VIEW top_pages IS 'Most visited pages with performance metrics';

-- Create function to get analytics metrics
CREATE OR REPLACE FUNCTION get_analytics_metrics()
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_visits', (
            SELECT COUNT(*) 
            FROM analytics_events 
            WHERE event_type = 'page_view'
        ),
        'average_load_time', (
            SELECT COALESCE(AVG(load_time), 0) 
            FROM analytics_events 
            WHERE load_time IS NOT NULL
        ),
        'bounce_rate', (
            SELECT COALESCE(AVG(bounce_rate), 0) 
            FROM analytics_events 
            WHERE bounce_rate IS NOT NULL
        ),
        'unique_sessions', (
            SELECT COUNT(DISTINCT session_id) 
            FROM analytics_events
        ),
        'unique_visitors', (
            SELECT COUNT(DISTINCT ip_address) 
            FROM analytics_events
        )
    ) INTO result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Add comment for the function
COMMENT ON FUNCTION get_analytics_metrics() IS 'Returns key analytics metrics as JSON for dashboard display';

-- Create function to get visits by location
CREATE OR REPLACE FUNCTION get_visits_by_location(limit_count INTEGER DEFAULT 100)
RETURNS TABLE(
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    visit_count BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        ae.latitude,
        ae.longitude,
        COUNT(*) as visit_count
    FROM analytics_events ae
    WHERE ae.latitude IS NOT NULL 
        AND ae.longitude IS NOT NULL
    GROUP BY ae.latitude, ae.longitude
    ORDER BY visit_count DESC
    LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;

-- Add comment for the function
COMMENT ON FUNCTION get_visits_by_location(INTEGER) IS 'Returns top locations by visit count for geographic visualization';

-- Create function to get visits by device type
CREATE OR REPLACE FUNCTION get_visits_by_device()
RETURNS TABLE(
    device_type device_type_enum,
    visit_count BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        ae.device_type,
        COUNT(*) as visit_count
    FROM analytics_events ae
    GROUP BY ae.device_type
    ORDER BY visit_count DESC;
END;
$$ LANGUAGE plpgsql;

-- Add comment for the function
COMMENT ON FUNCTION get_visits_by_device() IS 'Returns visit count by device type for device analytics';

-- Create function to get visits by operating system
CREATE OR REPLACE FUNCTION get_visits_by_os()
RETURNS TABLE(
    operating_system VARCHAR(255),
    visit_count BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        ae.operating_system,
        COUNT(*) as visit_count
    FROM analytics_events ae
    GROUP BY ae.operating_system
    ORDER BY visit_count DESC;
END;
$$ LANGUAGE plpgsql;

-- Add comment for the function
COMMENT ON FUNCTION get_visits_by_os() IS 'Returns visit count by operating system for OS analytics';

-- Create function to get visits by browser
CREATE OR REPLACE FUNCTION get_visits_by_browser()
RETURNS TABLE(
    browser VARCHAR(255),
    visit_count BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        ae.browser,
        COUNT(*) as visit_count
    FROM analytics_events ae
    GROUP BY ae.browser
    ORDER BY visit_count DESC;
END;
$$ LANGUAGE plpgsql;

-- Add comment for the function
COMMENT ON FUNCTION get_visits_by_browser() IS 'Returns visit count by browser for browser analytics';

-- Create function to get top pages
CREATE OR REPLACE FUNCTION get_top_pages(limit_count INTEGER DEFAULT 20)
RETURNS TABLE(
    page_url TEXT,
    visit_count BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        ae.page_url,
        COUNT(*) as visit_count
    FROM analytics_events ae
    WHERE ae.event_type = 'page_view'
    GROUP BY ae.page_url
    ORDER BY visit_count DESC
    LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;

-- Add comment for the function
COMMENT ON FUNCTION get_top_pages(INTEGER) IS 'Returns most visited pages for page analytics';

-- Create trigger function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
CREATE TRIGGER update_analytics_events_updated_at
    BEFORE UPDATE ON analytics_events
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Add comment for the trigger
COMMENT ON TRIGGER update_analytics_events_updated_at ON analytics_events IS 'Automatically updates the updated_at timestamp when a record is modified';
