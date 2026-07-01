const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const contactService = require('../services/contactService');

const submitMessage = asyncHandler(async (req, res) => {
  const ipAddress = req.ip;
  const message = await contactService.submitMessage(req.body, ipAddress);

  return new ApiResponse(201, 'Your message has been sent successfully', message).send(res);
});

const getAllMessages = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = status ? { status } : {};

  const messages = await contactService.getAll(filter, { sort: { createdAt: -1 } });

  return new ApiResponse(200, 'Messages fetched successfully', messages).send(res);
});

const getMessageById = asyncHandler(async (req, res) => {
  const message = await contactService.getById(req.params.id);
  return new ApiResponse(200, 'Message fetched successfully', message).send(res);
});

const markAsRead = asyncHandler(async (req, res) => {
  const message = await contactService.markAsRead(req.params.id);
  return new ApiResponse(200, 'Message marked as read', message).send(res);
});

const updateStatus = asyncHandler(async (req, res) => {
  const message = await contactService.updateById(req.params.id, { status: req.body.status });
  return new ApiResponse(200, 'Message status updated', message).send(res);
});

const deleteMessage = asyncHandler(async (req, res) => {
  await contactService.deleteById(req.params.id);
  return new ApiResponse(200, 'Message deleted successfully').send(res);
});

module.exports = {
  submitMessage,
  getAllMessages,
  getMessageById,
  markAsRead,
  updateStatus,
  deleteMessage,
};
