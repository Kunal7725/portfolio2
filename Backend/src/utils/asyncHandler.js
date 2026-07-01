// Wraps async route handlers so we don't repeat try/catch in every controller.
// Any rejected promise gets forwarded straight to the error middleware.
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
