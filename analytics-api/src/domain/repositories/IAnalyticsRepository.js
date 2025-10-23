class IAnalyticsRepository {
  async create(event) {
    throw new Error('Method create must be implemented');
  }

  async findById(id) {
    throw new Error('Method findById must be implemented');
  }

  async findBySessionId(sessionId) {
    throw new Error('Method findBySessionId must be implemented');
  }

  async findByDateRange(startDate, endDate) {
    throw new Error('Method findByDateRange must be implemented');
  }

  async getTotalVisits() {
    throw new Error('Method getTotalVisits must be implemented');
  }

  async getAverageLoadTime() {
    throw new Error('Method getAverageLoadTime must be implemented');
  }

  async getBounceRate() {
    throw new Error('Method getBounceRate must be implemented');
  }

  async getVisitsByLocation() {
    throw new Error('Method getVisitsByLocation must be implemented');
  }

  async getVisitsByDevice() {
    throw new Error('Method getVisitsByDevice must be implemented');
  }

  async getVisitsByOS() {
    throw new Error('Method getVisitsByOS must be implemented');
  }

  async getVisitsByBrowser() {
    throw new Error('Method getVisitsByBrowser must be implemented');
  }

  async getTopPages() {
    throw new Error('Method getTopPages must be implemented');
  }
}

module.exports = IAnalyticsRepository;
