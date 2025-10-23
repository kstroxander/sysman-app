const Joi = require('joi');

class AnalyticsEventDTO {
  static createSchema() {
    return Joi.object({
      sessionId: Joi.string().required(),
      userId: Joi.string().optional(),
      eventType: Joi.string().valid('page_view', 'click', 'scroll', 'exit').required(),
      pageUrl: Joi.string().uri().required(),
      referrer: Joi.string().uri().optional().allow(''),
      userAgent: Joi.string().required(),
      ipAddress: Joi.string().ip().required(),
      coordinates: Joi.object({
        latitude: Joi.number().min(-90).max(90).required(),
        longitude: Joi.number().min(-180).max(180).required()
      }).optional(),
      deviceType: Joi.string().valid('desktop', 'mobile', 'tablet').required(),
      operatingSystem: Joi.string().required(),
      browser: Joi.string().required(),
      loadTime: Joi.number().min(0).optional(),
      bounceRate: Joi.number().min(0).max(1).optional(),
      timestamp: Joi.date().optional()
    });
  }

  static validate(data) {
    const schema = this.createSchema();
    const { error, value } = schema.validate(data);
    
    if (error) {
      throw new Error(`Validation error: ${error.details.map(d => d.message).join(', ')}`);
    }
    
    return value;
  }
}

module.exports = AnalyticsEventDTO;
