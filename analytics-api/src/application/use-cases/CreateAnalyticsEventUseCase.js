const AnalyticsEvent = require('../../domain/entities/AnalyticsEvent');
const AnalyticsEventDTO = require('../dto/AnalyticsEventDTO');

class CreateAnalyticsEventUseCase {
  constructor(analyticsRepository) {
    this.analyticsRepository = analyticsRepository;
  }

  async execute(eventData) {
    try {
      const validatedData = AnalyticsEventDTO.validate(eventData);
      const analyticsEvent = AnalyticsEvent.create(validatedData);
      const createdEvent = await this.analyticsRepository.create(analyticsEvent);
      return createdEvent;
    } catch (error) {
      throw new Error(`Failed to create analytics event: ${error.message}`);
    }
  }
}

module.exports = CreateAnalyticsEventUseCase;
