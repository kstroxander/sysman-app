import '../css/main.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import $ from 'jquery';
import config from './config.js';
import domUtils from './dom-utils.js';
import './env-test.js'; // Remove this after testing

class AnalyticsCollector {
  constructor() {
    this.config = config;
    this.dom = domUtils;
    this.apiConfig = this.config.getApiConfig();
    this.featureFlags = this.config.getFeatureFlags();
    this.initializeElements();
    this.bindEvents();
    this.initializeForm();
    
    if (this.config.isDebug()) {
      this.config.debug('AnalyticsCollector initialized', {
        apiConfig: this.apiConfig,
        featureFlags: this.featureFlags
      });
    }
  }

  initializeElements() {
    this.form = $('#analyticsForm');
    this.responseArea = $('#responseArea');
    this.errorArea = $('#errorArea');
    this.responseMessage = $('#responseMessage');
    this.errorMessage = $('#errorMessage');
    this.themeToggle = $('#themeToggle');
    this.getLocationBtn = $('#getLocationBtn');
    this.detectDeviceBtn = $('#detectDeviceBtn');
    this.clearFormBtn = $('#clearFormBtn');
  }

  bindEvents() {
    this.form.on('submit', (e) => this.handleSubmit(e));
    this.themeToggle.on('click', () => this.toggleTheme());
    this.getLocationBtn.on('click', () => this.getCurrentLocation());
    this.detectDeviceBtn.on('click', () => this.detectDeviceInfo());
    this.clearFormBtn.on('click', () => this.clearForm());
  }

  initializeForm() {
    this.generateSessionId();
    this.detectDeviceInfo();
    this.setPageUrl();
  }

  generateSessionId() {
    const sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    $('#sessionId').val(sessionId);
  }

  setPageUrl() {
    $('#pageUrl').val(window.location.href);
  }

  detectDeviceInfo() {
    if (!this.featureFlags.deviceDetection) {
      this.config.debug('Device detection disabled by configuration');
      return;
    }

    const userAgent = navigator.userAgent;
    const deviceInfo = this.parseUserAgent(userAgent);
    
    $('#operatingSystem').val(deviceInfo.os);
    $('#browser').val(deviceInfo.browser);
    $('#deviceType').val(deviceInfo.deviceType);
    
    this.config.debug('Device info detected', deviceInfo);
  }

  parseUserAgent(userAgent) {
    const os = this.detectOS(userAgent);
    const browser = this.detectBrowser(userAgent);
    const deviceType = this.detectDeviceType(userAgent);
    
    return { os, browser, deviceType };
  }

  detectOS(userAgent) {
    if (userAgent.includes('Windows NT 10.0')) return 'Windows 10';
    if (userAgent.includes('Windows NT 6.3')) return 'Windows 8.1';
    if (userAgent.includes('Windows NT 6.1')) return 'Windows 7';
    if (userAgent.includes('Mac OS X')) return 'macOS';
    if (userAgent.includes('Linux')) return 'Linux';
    if (userAgent.includes('Android')) return 'Android';
    if (userAgent.includes('iPhone') || userAgent.includes('iPad')) return 'iOS';
    return 'Unknown';
  }

  detectBrowser(userAgent) {
    if (userAgent.includes('Chrome')) return 'Chrome';
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) return 'Safari';
    if (userAgent.includes('Edge')) return 'Edge';
    if (userAgent.includes('Opera')) return 'Opera';
    return 'Unknown';
  }

  detectDeviceType(userAgent) {
    if (userAgent.includes('Mobile') || userAgent.includes('Android')) return 'mobile';
    if (userAgent.includes('iPad') || userAgent.includes('Tablet')) return 'tablet';
    return 'desktop';
  }

  async getCurrentLocation() {
    if (!this.featureFlags.geolocation) {
      this.dom.showNotification('La geolocalización está deshabilitada por configuración', 'warning');
      return;
    }

    if (!navigator.geolocation) {
      this.dom.showNotification('La geolocalización no es compatible con este navegador.', 'error');
      return;
    }

    this.dom.showLoading(this.getLocationBtn, 'Obteniendo Ubicación...');

    try {
      const position = await this.getCurrentPositionAsync();
      const { latitude, longitude } = position.coords;
      
      $('#latitude').val(latitude.toFixed(8));
      $('#longitude').val(longitude.toFixed(8));
      
      this.dom.showNotification('¡Ubicación obtenida exitosamente!', 'success');
      this.config.debug('Location obtained', { latitude, longitude });
    } catch (error) {
      this.dom.showNotification(`Error al obtener ubicación: ${error.message}`, 'error');
      this.config.debug('Geolocation error', error);
    } finally {
      this.dom.hideLoading(this.getLocationBtn);
    }
  }

  getCurrentPositionAsync() {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      });
    });
  }

  toggleTheme() {
    const currentTheme = $('html').attr('data-bs-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    $('html').attr('data-bs-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    const icon = this.themeToggle.find('i');
    icon.attr('class', newTheme === 'dark' ? 'bi bi-sun' : 'bi bi-moon');
    
    this.config.debug('Theme toggled', { from: currentTheme, to: newTheme });
  }

  async handleSubmit(event) {
    event.preventDefault();
    
    const submitBtn = this.form.find('button[type="submit"]');
    
    try {
      this.dom.showLoading(submitBtn, 'Enviando...');
      
      const formData = this.collectFormData();
      this.config.debug('Sending analytics data', formData);
      
      const response = await this.sendAnalyticsData(formData);
      
      this.dom.showNotification('¡Datos de analíticas enviados exitosamente!', 'success');
      this.dom.clearForm(this.form);
      this.initializeForm();
      
    } catch (error) {
      this.dom.showNotification(`Error al enviar datos de analíticas: ${error.message}`, 'error');
      this.config.debug('Analytics submission error', error);
    } finally {
      this.dom.hideLoading(submitBtn);
    }
  }

  collectFormData() {
    const formData = this.dom.getFormData(this.form);
    
    // Add additional data
    formData.userAgent = navigator.userAgent;
    
    // Convert numeric values
    if (formData.loadTime) {
      formData.loadTime = parseInt(formData.loadTime);
    }
    if (formData.bounceRate) {
      formData.bounceRate = parseFloat(formData.bounceRate);
    }
    
    // Handle coordinates
    const latitude = formData.latitude;
    const longitude = formData.longitude;
    
    if (latitude && longitude) {
      formData.coordinates = {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude)
      };
      delete formData.latitude;
      delete formData.longitude;
    }

    return formData;
  }

  async sendAnalyticsData(data) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.apiConfig.timeout);

    try {
      const response = await fetch(`${this.apiConfig.url}/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to send analytics data');
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('Tiempo de espera agotado - por favor intenta de nuevo');
      }
      throw error;
    }
  }

  clearForm() {
    this.dom.clearForm(this.form);
    this.initializeForm();
    this.dom.showNotification('¡Formulario limpiado exitosamente!', 'info');
    this.config.debug('Form cleared');
  }

  // Legacy methods removed - using domUtils.showNotification instead
}

// Initialize the application when DOM is loaded
$(document).ready(() => {
  const collector = new AnalyticsCollector();
  
  // Load saved theme
  const savedTheme = localStorage.getItem('theme') || config.get('defaultTheme');
  $('html').attr('data-bs-theme', savedTheme);
  
  const themeToggle = $('#themeToggle');
  const icon = themeToggle.find('i');
  icon.attr('class', savedTheme === 'dark' ? 'bi bi-sun' : 'bi bi-moon');
  
  // Auto-refresh if enabled
  if (config.get('enableAutoRefresh')) {
    const interval = config.get('autoRefreshInterval');
    setInterval(() => {
      collector.initializeForm();
      config.debug('Auto-refresh triggered');
    }, interval);
  }
  
  config.debug('Application initialized', {
    theme: savedTheme,
    autoRefresh: config.get('enableAutoRefresh'),
    interval: config.get('autoRefreshInterval')
  });
});
