const mongoose = require('mongoose');
const env = require('./env');
const logger = require('../utils/logger');

const connectDatabase = async () => {
  try {
    mongoose.set('strictQuery', true);

    const conn = await mongoose.connect(env.mongoUri);

    logger.info(`MongoDB connected -> ${conn.connection.host}/${conn.connection.name}`);

    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB connection lost, attempting will be handled by driver retry logic');
    });

    mongoose.connection.on('error', (err) => {
      logger.error(`MongoDB connection error: ${err.message}`);
    });
  } catch (err) {
    logger.error(`Failed to connect to MongoDB: ${err.message}`);
    // no point starting the server without a DB connection
    process.exit(1);
  }
};

module.exports = connectDatabase;
