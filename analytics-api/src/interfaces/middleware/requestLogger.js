const morgan = require('morgan');

const requestLogger = morgan('combined', {
  skip: (req, res) => res.statusCode < 400
});

module.exports = requestLogger;
