const Joi = require('@hapi/joi');

const schema = Joi.object({
    name: Joi.string().min(2).required(),
    description: Joi.string().allow('').optional(),
    isAvailable: Joi.boolean().default(false)
});

module.exports = schema;
