-- Sample Data Insertion Script
-- This script inserts sample analytics data for testing and demonstration
-- Author: Analytics System
-- Version: 1.0.0

-- Ensure we're connected to the analytics database
\c analytics_db;

-- Insert sample analytics events
INSERT INTO analytics_events (
    session_id, user_id, event_type, page_url, referrer, user_agent, 
    ip_address, latitude, longitude, device_type, operating_system, 
    browser, load_time, bounce_rate, timestamp
) VALUES 
-- Sample data for desktop users
('session_001', 'user_001', 'page_view', 'https://example.com/', NULL, 
 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
 '192.168.1.100', 40.7128, -74.0060, 'desktop', 'Windows 10', 'Chrome', 1200, 0.15, NOW() - INTERVAL '1 hour'),

('session_001', 'user_001', 'click', 'https://example.com/', 'https://google.com', 
 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
 '192.168.1.100', 40.7128, -74.0060, 'desktop', 'Windows 10', 'Chrome', NULL, NULL, NOW() - INTERVAL '59 minutes'),

('session_002', 'user_002', 'page_view', 'https://example.com/products', 'https://example.com/', 
 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
 '192.168.1.101', 37.7749, -122.4194, 'desktop', 'macOS', 'Chrome', 800, 0.05, NOW() - INTERVAL '2 hours'),

('session_003', 'user_003', 'page_view', 'https://example.com/about', NULL, 
 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
 '192.168.1.102', 51.5074, -0.1278, 'desktop', 'Linux', 'Chrome', 950, 0.20, NOW() - INTERVAL '3 hours'),

-- Sample data for mobile users
('session_004', 'user_004', 'page_view', 'https://example.com/', 'https://facebook.com', 
 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
 '192.168.1.103', 34.0522, -118.2437, 'mobile', 'iOS', 'Safari', 1500, 0.30, NOW() - INTERVAL '4 hours'),

('session_005', 'user_005', 'page_view', 'https://example.com/contact', 'https://example.com/', 
 'Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
 '192.168.1.104', 41.8781, -87.6298, 'mobile', 'Android', 'Chrome', 1800, 0.25, NOW() - INTERVAL '5 hours'),

('session_006', 'user_006', 'page_view', 'https://example.com/blog', 'https://twitter.com', 
 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
 '192.168.1.105', 35.6762, 139.6503, 'mobile', 'Android', 'Chrome', 1600, 0.40, NOW() - INTERVAL '6 hours'),

-- Sample data for tablet users
('session_007', 'user_007', 'page_view', 'https://example.com/', NULL, 
 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
 '192.168.1.106', 48.8566, 2.3522, 'tablet', 'iOS', 'Safari', 1100, 0.10, NOW() - INTERVAL '7 hours'),

('session_008', 'user_008', 'page_view', 'https://example.com/services', 'https://example.com/', 
 'Mozilla/5.0 (Linux; Android 13; SM-T970) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
 '192.168.1.107', 55.7558, 37.6176, 'tablet', 'Android', 'Chrome', 1300, 0.15, NOW() - INTERVAL '8 hours'),

-- Additional events for the same sessions
('session_001', 'user_001', 'scroll', 'https://example.com/', NULL, 
 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
 '192.168.1.100', 40.7128, -74.0060, 'desktop', 'Windows 10', 'Chrome', NULL, NULL, NOW() - INTERVAL '58 minutes'),

('session_002', 'user_002', 'click', 'https://example.com/products', 'https://example.com/', 
 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
 '192.168.1.101', 37.7749, -122.4194, 'desktop', 'macOS', 'Chrome', NULL, NULL, NOW() - INTERVAL '1 hour 59 minutes'),

('session_004', 'user_004', 'scroll', 'https://example.com/', 'https://facebook.com', 
 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
 '192.168.1.103', 34.0522, -118.2437, 'mobile', 'iOS', 'Safari', NULL, NULL, NOW() - INTERVAL '3 hours 59 minutes'),

('session_004', 'user_004', 'exit', 'https://example.com/', 'https://facebook.com', 
 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
 '192.168.1.103', 34.0522, -118.2437, 'mobile', 'iOS', 'Safari', NULL, NULL, NOW() - INTERVAL '3 hours 58 minutes'),

-- More diverse geographic data
('session_009', 'user_009', 'page_view', 'https://example.com/', NULL, 
 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:120.0) Gecko/20100101 Firefox/120.0',
 '192.168.1.108', -33.8688, 151.2093, 'desktop', 'Windows 10', 'Firefox', 1000, 0.12, NOW() - INTERVAL '9 hours'),

('session_010', 'user_010', 'page_view', 'https://example.com/', NULL, 
 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
 '192.168.1.109', 52.5200, 13.4050, 'desktop', 'macOS', 'Safari', 900, 0.08, NOW() - INTERVAL '10 hours'),

('session_011', 'user_011', 'page_view', 'https://example.com/', NULL, 
 'Mozilla/5.0 (X11; Linux x86_64; rv:120.0) Gecko/20100101 Firefox/120.0',
 '192.168.1.110', 28.6139, 77.2090, 'desktop', 'Linux', 'Firefox', 1100, 0.18, NOW() - INTERVAL '11 hours'),

('session_012', 'user_012', 'page_view', 'https://example.com/', NULL, 
 'Mozilla/5.0 (Linux; Android 13; SM-A515F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
 '192.168.1.111', -22.9068, -43.1729, 'mobile', 'Android', 'Chrome', 1700, 0.35, NOW() - INTERVAL '12 hours');

-- Add comment about the sample data
COMMENT ON TABLE analytics_events IS 'Sample data includes diverse geographic locations, device types, operating systems, and browsers for comprehensive testing';
