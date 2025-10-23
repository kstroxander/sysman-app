const AnalyticsEvent = require('../../domain/entities/AnalyticsEvent');
const IAnalyticsRepository = require('../../domain/repositories/IAnalyticsRepository');

class AnalyticsRepository extends IAnalyticsRepository {
  constructor(analyticsEventModel) {
    super();
    this.analyticsEventModel = analyticsEventModel;
  }

  async create(event) {
    try {
      const eventData = event.toJSON();
      const createdEvent = await this.analyticsEventModel.create(eventData);
      return AnalyticsEvent.create(createdEvent.dataValues);
    } catch (error) {
      throw new Error(`Failed to create analytics event: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const event = await this.analyticsEventModel.findByPk(id);
      return event ? AnalyticsEvent.create(event.dataValues) : null;
    } catch (error) {
      throw new Error(`Failed to find analytics event: ${error.message}`);
    }
  }

  async findBySessionId(sessionId) {
    try {
      const events = await this.analyticsEventModel.findAll({
        where: { sessionId }
      });
      return events.map(event => AnalyticsEvent.create(event.dataValues));
    } catch (error) {
      throw new Error(`Failed to find events by session: ${error.message}`);
    }
  }

  async findByDateRange(startDate, endDate) {
    try {
      const events = await this.analyticsEventModel.findAll({
        where: {
          timestamp: {
            [this.analyticsEventModel.sequelize.Sequelize.Op.between]: [startDate, endDate]
          }
        }
      });
      return events.map(event => AnalyticsEvent.create(event.dataValues));
    } catch (error) {
      throw new Error(`Failed to find events by date range: ${error.message}`);
    }
  }

  async getTotalVisits() {
    try {
      const count = await this.analyticsEventModel.count({
        where: { eventType: 'page_view' }
      });
      return count;
    } catch (error) {
      throw new Error(`Failed to get total visits: ${error.message}`);
    }
  }

  async getAverageLoadTime() {
    try {
      const result = await this.analyticsEventModel.findOne({
        attributes: [
          [this.analyticsEventModel.sequelize.Sequelize.fn('AVG', this.analyticsEventModel.sequelize.Sequelize.col('load_time')), 'average_load_time']
        ],
        where: {
          loadTime: { [this.analyticsEventModel.sequelize.Sequelize.Op.ne]: null }
        }
      });
      return result ? parseFloat(result.dataValues.averageLoadTime) : 0;
    } catch (error) {
      throw new Error(`Failed to get average load time: ${error.message}`);
    }
  }

  async getBounceRate() {
    try {
      const result = await this.analyticsEventModel.findOne({
        attributes: [
          [this.analyticsEventModel.sequelize.Sequelize.fn('AVG', this.analyticsEventModel.sequelize.Sequelize.col('bounce_rate')), 'average_bounce_rate']
        ],
        where: {
          bounceRate: { [this.analyticsEventModel.sequelize.Sequelize.Op.ne]: null }
        }
      });
      return result ? parseFloat(result.dataValues.averageBounceRate) : 0;
    } catch (error) {
      throw new Error(`Failed to get bounce rate: ${error.message}`);
    }
  }

  async getVisitsByLocation() {
    try {
      const results = await this.analyticsEventModel.findAll({
        attributes: [
          'latitude',
          'longitude',
          [this.analyticsEventModel.sequelize.Sequelize.fn('COUNT', '*'), 'visit_count']
        ],
        where: {
          latitude: { [this.analyticsEventModel.sequelize.Sequelize.Op.ne]: null },
          longitude: { [this.analyticsEventModel.sequelize.Sequelize.Op.ne]: null }
        },
        group: ['latitude', 'longitude'],
        order: [[this.analyticsEventModel.sequelize.Sequelize.literal('visit_count'), 'DESC']],
        limit: 100
      });
      return results.map(result => ({
        latitude: parseFloat(result.latitude),
        longitude: parseFloat(result.longitude),
        visitCount: parseInt(result.dataValues.visitCount)
      }));
    } catch (error) {
      throw new Error(`Failed to get visits by location: ${error.message}`);
    }
  }

  async getVisitsByDevice() {
    try {
      const results = await this.analyticsEventModel.findAll({
        attributes: [
          'deviceType',
          [this.analyticsEventModel.sequelize.Sequelize.fn('COUNT', '*'), 'visit_count']
        ],
        group: ['deviceType'],
        order: [[this.analyticsEventModel.sequelize.Sequelize.literal('visit_count'), 'DESC']]
      });
      return results.map(result => ({
        deviceType: result.deviceType,
        visitCount: parseInt(result.dataValues.visitCount)
      }));
    } catch (error) {
      throw new Error(`Failed to get visits by device: ${error.message}`);
    }
  }

  async getVisitsByOS() {
    try {
      const results = await this.analyticsEventModel.findAll({
        attributes: [
          'operatingSystem',
          [this.analyticsEventModel.sequelize.Sequelize.fn('COUNT', '*'), 'visit_count']
        ],
        group: ['operatingSystem'],
        order: [[this.analyticsEventModel.sequelize.Sequelize.literal('visit_count'), 'DESC']]
      });
      return results.map(result => ({
        operatingSystem: result.operatingSystem,
        visitCount: parseInt(result.dataValues.visitCount)
      }));
    } catch (error) {
      throw new Error(`Failed to get visits by OS: ${error.message}`);
    }
  }

  async getVisitsByBrowser() {
    try {
      const results = await this.analyticsEventModel.findAll({
        attributes: [
          'browser',
          [this.analyticsEventModel.sequelize.Sequelize.fn('COUNT', '*'), 'visit_count']
        ],
        group: ['browser'],
        order: [[this.analyticsEventModel.sequelize.Sequelize.literal('visit_count'), 'DESC']]
      });
      return results.map(result => ({
        browser: result.browser,
        visitCount: parseInt(result.dataValues.visitCount)
      }));
    } catch (error) {
      throw new Error(`Failed to get visits by browser: ${error.message}`);
    }
  }

  async getTopPages() {
    try {
      const results = await this.analyticsEventModel.findAll({
        attributes: [
          'pageUrl',
          [this.analyticsEventModel.sequelize.Sequelize.fn('COUNT', '*'), 'visit_count']
        ],
        group: ['pageUrl'],
        order: [[this.analyticsEventModel.sequelize.Sequelize.literal('visit_count'), 'DESC']],
        limit: 20
      });
      return results.map(result => ({
        pageUrl: result.pageUrl,
        visitCount: parseInt(result.dataValues.visitCount)
      }));
    } catch (error) {
      throw new Error(`Failed to get top pages: ${error.message}`);
    }
  }
}

module.exports = AnalyticsRepository;
