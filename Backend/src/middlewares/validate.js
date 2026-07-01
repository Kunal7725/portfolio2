const ApiError = require('../utils/ApiError');

// generic validator factory — pass it a Joi schema and where to look (body/query/params)
const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const messages = error.details.map((detail) => detail.message).join(', ');
      return next(new ApiError(422, messages));
    }

    req[source] = value;
    next();
  };
};

module.exports = validate;
