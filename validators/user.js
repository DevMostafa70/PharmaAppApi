const Joi = require('@hapi/joi');

const userValidator = Joi.object({
    name: Joi.string().min(2).required(),

    email: Joi.string().email().required(),

    username: Joi.string().alphanum().min(4).max(10).required(),

    password: Joi.string()
        .pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/)
        .message('Password must contain at least one lowercase, one uppercase, one digit, and be at least 8 characters long')
        .required(),

    role: Joi.string().valid('admin').default('admin')
});

const loginValidator = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required()
});

module.exports = {
    userValidator,
    loginValidator
};
