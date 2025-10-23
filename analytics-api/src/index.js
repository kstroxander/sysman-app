const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
require('dotenv').config();

const { connectDatabase, sequelize } = require('./infrastructure/database/connection');
const AnalyticsEventModel = require('./infrastructure/database/models/AnalyticsEventModel');
const AnalyticsRepository = require('./infrastructure/repositories/AnalyticsRepository');
const CreateAnalyticsEventUseCase = require('./application/use-cases/CreateAnalyticsEventUseCase');
const GetAnalyticsMetricsUseCase = require('./application/use-cases/GetAnalyticsMetricsUseCase');
const AnalyticsController = require('./interfaces/controllers/AnalyticsController');
const setupRoutes = require('./interfaces/routes/analyticsRoutes');
const errorHandler = require('./interfaces/middleware/errorHandler');
const requestLogger = require('./interfaces/middleware/requestLogger');

class AnalyticsAPI {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 3000;
    this.analyticsEventModel = AnalyticsEventModel(sequelize);
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  setupMiddleware() {
    this.app.use(helmet());
    this.app.use(cors());
    this.app.use(compression());
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(requestLogger);
  }

  setupRoutes() {
    const analyticsRepository = new AnalyticsRepository(this.analyticsEventModel);
    const createAnalyticsEventUseCase = new CreateAnalyticsEventUseCase(analyticsRepository);
    const getAnalyticsMetricsUseCase = new GetAnalyticsMetricsUseCase(analyticsRepository);
    const analyticsController = new AnalyticsController(
      createAnalyticsEventUseCase,
      getAnalyticsMetricsUseCase
    );

    this.app.use('/api/analytics', setupRoutes(analyticsController));
    
    this.app.get('/', (req, res) => {
      res.json({
        success: true,
        message: 'Analytics API is running',
        version: '1.0.0',
        endpoints: {
          health: '/api/analytics/health',
          createEvent: 'POST /api/analytics/events',
          getMetrics: 'GET /api/analytics/metrics'
        }
      });
    });
  }

  setupErrorHandling() {
    this.app.use(errorHandler);
  }

  async start() {
    try {
      await connectDatabase();
      await this.analyticsEventModel.sync({ alter: false });
      
      this.app.listen(this.port, () => {
        console.log(`Analytics API running on port ${this.port}`);
        console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
      });
    } catch (error) {
      console.error('Failed to start Analytics API:', error);
      process.exit(1);
    }
  }
}

const analyticsAPI = new AnalyticsAPI();
analyticsAPI.start();

module.exports = AnalyticsAPI;
