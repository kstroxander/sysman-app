/**
 * Test file to verify environment variables are working
 * This file can be removed after testing
 */

console.log('=== Environment Variables Test ===');
console.log('API_URL:', process.env.API_URL);
console.log('API_TIMEOUT:', process.env.API_TIMEOUT);
console.log('APP_DEBUG:', process.env.APP_DEBUG);
console.log('ENABLE_GEOLOCATION:', process.env.ENABLE_GEOLOCATION);
console.log('DEFAULT_THEME:', process.env.DEFAULT_THEME);
console.log('===================================');

// Test if variables are strings (as they should be after webpack processing)
console.log('Type of API_URL:', typeof process.env.API_URL);
console.log('Type of API_TIMEOUT:', typeof process.env.API_TIMEOUT);
console.log('Type of APP_DEBUG:', typeof process.env.APP_DEBUG);
