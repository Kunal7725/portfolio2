// run with: npm run seed:admin
// useful for deployments where you want to create the super admin without
// hitting the public /auth/register endpoint
const mongoose = require('mongoose');
const env = require('../config/env');
const logger = require('../utils/logger');
const Admin = require('../models/Admin');
const ROLES = require('../constants/roles');

const seedSuperAdmin = async () => {
  if (!env.superAdmin.email || !env.superAdmin.password) {
    logger.error('SUPER_ADMIN_EMAIL and SUPER_ADMIN_PASSWORD must be set in .env to run this script');
    process.exit(1);
  }

  await mongoose.connect(env.mongoUri);

  const existing = await Admin.findOne({ email: env.superAdmin.email });

  if (existing) {
    logger.info('Super admin already exists, skipping seed');
    await mongoose.disconnect();
    return;
  }

  await Admin.create({
    name: env.superAdmin.name,
    email: env.superAdmin.email,
    password: env.superAdmin.password,
    role: ROLES.SUPER_ADMIN,
  });

  logger.info(`Super admin created: ${env.superAdmin.email}`);
  await mongoose.disconnect();
};

seedSuperAdmin().catch((err) => {
  logger.error(`Seed failed: ${err.message}`);
  process.exit(1);
});
