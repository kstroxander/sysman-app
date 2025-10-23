/**
 * DOM Utilities using jQuery for cross-browser compatibility
 * Provides a clean API for DOM manipulation and event handling
 */
import $ from 'jquery';

class DOMUtils {
  constructor() {
  }


  /**
   * Show element with animation
   * @param {string|jQuery} element - Element to show
   * @param {string} animation - Animation type (fade, slide, none)
   * @param {number} duration - Animation duration
   */
  show(element, animation = 'fade', duration = 300) {
    const $el = $(element);
    
    switch (animation) {
      case 'fade':
        $el.fadeIn(duration);
        break;
      case 'slide':
        $el.slideDown(duration);
        break;
      case 'none':
      default:
        $el.show();
        break;
    }
  }

  /**
   * Hide element with animation
   * @param {string|jQuery} element - Element to hide
   * @param {string} animation - Animation type (fade, slide, none)
   * @param {number} duration - Animation duration
   */
  hide(element, animation = 'fade', duration = 300) {
    const $el = $(element);
    
    switch (animation) {
      case 'fade':
        $el.fadeOut(duration);
        break;
      case 'slide':
        $el.slideUp(duration);
        break;
      case 'none':
      default:
        $el.hide();
        break;
    }
  }

  /**
   * Toggle element visibility
   * @param {string|jQuery} element - Element to toggle
   * @param {string} animation - Animation type
   * @param {number} duration - Animation duration
   */
  toggle(element, animation = 'fade', duration = 300) {
    const $el = $(element);
    
    if ($el.is(':visible')) {
      this.hide(element, animation, duration);
    } else {
      this.show(element, animation, duration);
    }
  }

  /**
   * Add CSS class with animation
   * @param {string|jQuery} element - Element
   * @param {string} className - CSS class name
   * @param {boolean} animated - Whether to animate the change
   */
  addClass(element, className, animated = true) {
    const $el = $(element);
    
    if (animated) {
      $el.addClass(className);
    } else {
      $el.addClass(className);
    }
  }

  /**
   * Remove CSS class with animation
   * @param {string|jQuery} element - Element
   * @param {string} className - CSS class name
   * @param {boolean} animated - Whether to animate the change
   */
  removeClass(element, className, animated = true) {
    const $el = $(element);
    
    if (animated) {
      $el.removeClass(className);
    } else {
      $el.removeClass(className);
    }
  }

  /**
   * Toggle CSS class
   * @param {string|jQuery} element - Element
   * @param {string} className - CSS class name
   * @param {boolean} animated - Whether to animate the change
   */
  toggleClass(element, className, animated = true) {
    const $el = $(element);
    
    if (animated) {
      $el.toggleClass(className);
    } else {
      $el.toggleClass(className);
    }
  }

  /**
   * Set element text content
   * @param {string|jQuery} element - Element
   * @param {string} text - Text content
   * @param {boolean} animated - Whether to animate the change
   */
  setText(element, text, animated = true) {
    const $el = $(element);
    
    if (animated) {
      $el.fadeOut(150, () => {
        $el.text(text);
        $el.fadeIn(150);
      });
    } else {
      $el.text(text);
    }
  }

  /**
   * Set element HTML content
   * @param {string|jQuery} element - Element
   * @param {string} html - HTML content
   * @param {boolean} animated - Whether to animate the change
   */
  setHTML(element, html, animated = true) {
    const $el = $(element);
    
    if (animated) {
      $el.fadeOut(150, () => {
        $el.html(html);
        $el.fadeIn(150);
      });
    } else {
      $el.html(html);
    }
  }

  /**
   * Get form data as object
   * @param {string|jQuery} form - Form element
   * @returns {Object} Form data object
   */
  getFormData(form) {
    const $form = $(form);
    const data = {};
    
    $form.find('input, select, textarea').each(function() {
      const $field = $(this);
      const name = $field.attr('name') || $field.attr('id');
      const value = $field.val();
      
      if (name && value !== '') {
        data[name] = value;
      }
    });
    
    return data;
  }

  /**
   * Set form data from object
   * @param {string|jQuery} form - Form element
   * @param {Object} data - Data object
   */
  setFormData(form, data) {
    const $form = $(form);
    
    Object.keys(data).forEach(key => {
      const $field = $form.find(`[name="${key}"], #${key}`);
      if ($field.length) {
        $field.val(data[key]);
      }
    });
  }

  /**
   * Clear form
   * @param {string|jQuery} form - Form element
   */
  clearForm(form) {
    const $form = $(form);
    $form[0].reset();
  }

  /**
   * Show loading state
   * @param {string|jQuery} element - Element to show loading on
   * @param {string} loadingText - Loading text
   */
  showLoading(element, loadingText = 'Loading...') {
    const $el = $(element);
    const originalContent = $el.html();
    
    $el.data('original-content', originalContent);
    $el.html(`<span class="loading"></span> ${loadingText}`);
    $el.prop('disabled', true);
  }

  /**
   * Hide loading state
   * @param {string|jQuery} element - Element to hide loading on
   */
  hideLoading(element) {
    const $el = $(element);
    const originalContent = $el.data('original-content');
    
    if (originalContent) {
      $el.html(originalContent);
      $el.removeData('original-content');
    }
    $el.prop('disabled', false);
  }

  /**
   * Show notification
   * @param {string} message - Notification message
   * @param {string} type - Notification type (success, error, warning, info)
   * @param {number} duration - Auto-hide duration (0 = no auto-hide)
   */
  showNotification(message, type = 'info', duration = 5000) {
    const notificationId = `notification-${Date.now()}`;
    const $notification = $(`<div id="${notificationId}" class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>`);
    
    // Add to page
    $('body').append($notification);
    
    // Auto-hide if duration > 0
    if (duration > 0) {
      setTimeout(() => {
        this.hide(`#${notificationId}`, 'fade', 300);
        setTimeout(() => $(`#${notificationId}`).remove(), 300);
      }, duration);
    }
  }

  /**
   * Debounce function execution
   * @param {Function} func - Function to debounce
   * @param {number} wait - Wait time in milliseconds
   * @returns {Function} Debounced function
   */
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * Throttle function execution
   * @param {Function} func - Function to throttle
   * @param {number} limit - Time limit in milliseconds
   * @returns {Function} Throttled function
   */
  throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
}

// Export singleton instance
export default new DOMUtils();
