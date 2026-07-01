const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'No file was uploaded');
  }

  const fileUrl = `/uploads/${req.uploadFolder}/${req.file.filename}`;

  return new ApiResponse(200, 'File uploaded successfully', { url: fileUrl }).send(res);
});

module.exports = { uploadFile };
