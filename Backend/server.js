const app = require('./src/app');
const connectDatabase = require('./src/config/database');
const env = require('./src/config/env');
const logger = require('./src/utils/logger');

let server;

const startServer = async () => {
  await connectDatabase();

  server = app.listen(env.port, () => {
    logger.info(`Server running in ${env.nodeEnv} mode on port ${env.port}`);
  });
};

// don't let an unhandled rejection or exception crash the process silently in prod —
// log it properly and shut down gracefully so the process manager can restart us
process.on('unhandledRejection', (err) => {
  logger.error(`Unhandled Rejection: ${err.message}`);
  if (server) {
    server.close(() => process.exit(1));
  } else {
    process.exit(1);
  }
});

process.on('uncaughtException', (err) => {
  logger.error(`Uncaught Exception: ${err.message}`);
  process.exit(1);
});

startServer();
