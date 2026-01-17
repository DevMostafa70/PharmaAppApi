const Joi = require('@hapi/joi');

const schema = Joi.object({
    name: Joi.string().min(2).required(),
    location: Joi.string().required(),
    phone: Joi.string().pattern(/^[0-9+()\- ]+$/)
        .message('Phone must contain only digits, spaces or symbols like +, -, ( )')
        .required()
});

module.exports = schema;
