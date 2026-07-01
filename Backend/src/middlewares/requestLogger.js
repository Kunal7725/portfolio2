const morgan = require('morgan');
const logger = require('../utils/logger');

// pipes morgan's output into winston instead of raw console.log
const stream = {
  write: (message) => logger.info(message.trim()),
};

const requestLogger = morgan(
  ':method :url :status :res[content-length] - :response-time ms',
  { stream }
);

module.exports = requestLogger;
