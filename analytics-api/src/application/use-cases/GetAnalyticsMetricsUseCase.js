class GetAnalyticsMetricsUseCase {
  constructor(analyticsRepository) {
    this.analyticsRepository = analyticsRepository;
  }

  async execute() {
    try {
      const [
        totalVisits,
        averageLoadTime,
        bounceRate,
        visitsByLocation,
        visitsByDevice,
        visitsByOS,
        visitsByBrowser,
        topPages
      ] = await Promise.all([
        this.analyticsRepository.getTotalVisits(),
        this.analyticsRepository.getAverageLoadTime(),
        this.analyticsRepository.getBounceRate(),
        this.analyticsRepository.getVisitsByLocation(),
        this.analyticsRepository.getVisitsByDevice(),
        this.analyticsRepository.getVisitsByOS(),
        this.analyticsRepository.getVisitsByBrowser(),
        this.analyticsRepository.getTopPages()
      ]);

      return {
        totalVisits,
        averageLoadTime,
        bounceRate,
        visitsByLocation,
        visitsByDevice,
        visitsByOS,
        visitsByBrowser,
        topPages
      };
    } catch (error) {
      throw new Error(`Failed to get analytics metrics: ${error.message}`);
    }
  }
}

module.exports = GetAnalyticsMetricsUseCase;
