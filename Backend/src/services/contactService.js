const ContactMessage = require('../models/ContactMessage');
const createCrudService = require('./crudServiceFactory');
const { MESSAGE_STATUS } = require('../constants/enums');

const baseService = createCrudService(ContactMessage, 'Contact message');

const submitMessage = async (payload, ipAddress) => {
  return ContactMessage.create({ ...payload, ipAddress });
};

const markAsRead = async (id) => {
  return baseService.updateById(id, { status: MESSAGE_STATUS.READ });
};

const getUnreadCount = async () => {
  return ContactMessage.countDocuments({ status: MESSAGE_STATUS.UNREAD });
};

module.exports = {
  ...baseService,
  submitMessage,
  markAsRead,
  getUnreadCount,
};
