const express = require('express');
const rateLimit = require('express-rate-limit');

const router = express.Router();

const createAnalyticsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: 'Too many analytics requests, please try again later'
  }
});

const getMetricsLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: 'Too many metrics requests, please try again later'
  }
});

const setupRoutes = (analyticsController) => {
  router.post('/events', createAnalyticsLimiter, (req, res, next) => {
    analyticsController.createEvent(req, res, next);
  });

  router.get('/metrics', getMetricsLimiter, (req, res, next) => {
    analyticsController.getMetrics(req, res, next);
  });

  router.get('/health', (req, res) => {
    analyticsController.healthCheck(req, res);
  });

  return router;
};

module.exports = setupRoutes;
