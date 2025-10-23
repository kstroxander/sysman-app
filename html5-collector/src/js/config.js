/**
 * Configuration service for handling environment variables
 * Provides a centralized way to access configuration values
 */
class Config {
  constructor() {
    this.config = {
      apiUrl: process.env.API_URL || 'http://localhost:8080/api/analytics',
      apiTimeout: parseInt(process.env.API_TIMEOUT) || 10000,
      appTitle: process.env.APP_TITLE || 'Analytics Data Collector',
      appVersion: process.env.APP_VERSION || '1.0.0',
      appDebug: process.env.APP_DEBUG === 'true',
      enableGeolocation: process.env.ENABLE_GEOLOCATION !== 'false',
      enableDeviceDetection: process.env.ENABLE_DEVICE_DETECTION !== 'false',
      enableAutoRefresh: process.env.ENABLE_AUTO_REFRESH !== 'false',
      autoRefreshInterval: parseInt(process.env.AUTO_REFRESH_INTERVAL) || 30000,
      defaultTheme: process.env.DEFAULT_THEME || 'light',
      showDebugInfo: process.env.SHOW_DEBUG_INFO === 'true'
    };
  }

  /**
   * Get a configuration value
   * @param {string} key - Configuration key
   * @param {*} defaultValue - Default value if key not found
   * @returns {*} Configuration value
   */
  get(key, defaultValue = null) {
    return this.config[key] !== undefined ? this.config[key] : defaultValue;
  }

  /**
   * Get all configuration
   * @returns {Object} All configuration values
   */
  getAll() {
    return { ...this.config };
  }

  /**
   * Check if debug mode is enabled
   * @returns {boolean} True if debug mode is enabled
   */
  isDebug() {
    return this.config.appDebug;
  }

  /**
   * Log debug information if debug mode is enabled
   * @param {string} message - Debug message
   * @param {*} data - Additional data to log
   */
  debug(message, data = null) {
    if (this.isDebug()) {
      console.log(`[DEBUG] ${message}`, data || '');
    }
  }

  /**
   * Get API configuration
   * @returns {Object} API configuration
   */
  getApiConfig() {
    return {
      url: this.config.apiUrl,
      timeout: this.config.apiTimeout
    };
  }

  /**
   * Get feature flags
   * @returns {Object} Feature flags
   */
  getFeatureFlags() {
    return {
      geolocation: this.config.enableGeolocation,
      deviceDetection: this.config.enableDeviceDetection,
      autoRefresh: this.config.enableAutoRefresh
    };
  }
}

// Export singleton instance
export default new Config();
