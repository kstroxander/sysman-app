class AnalyticsController {
  constructor(createAnalyticsEventUseCase, getAnalyticsMetricsUseCase) {
    this.createAnalyticsEventUseCase = createAnalyticsEventUseCase;
    this.getAnalyticsMetricsUseCase = getAnalyticsMetricsUseCase;
  }

  async createEvent(req, res, next) {
    try {
      const eventData = {
        ...req.body,
        ipAddress: req.ip || req.connection.remoteAddress
      };

      const createdEvent = await this.createAnalyticsEventUseCase.execute(eventData);
      
      res.status(201).json({
        success: true,
        message: 'Analytics event created successfully',
        data: createdEvent.toJSON()
      });
    } catch (error) {
      next(error);
    }
  }

  async getMetrics(req, res, next) {
    try {
      const metrics = await this.getAnalyticsMetricsUseCase.execute();
      
      res.status(200).json({
        success: true,
        message: 'Analytics metrics retrieved successfully',
        data: metrics
      });
    } catch (error) {
      next(error);
    }
  }

  async healthCheck(req, res) {
    res.status(200).json({
      success: true,
      message: 'Analytics API is healthy',
      timestamp: new Date().toISOString()
    });
  }
}

module.exports = AnalyticsController;
