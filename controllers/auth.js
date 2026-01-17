const { User } = require('../models');
const createError = require('http-errors');
const jwt = require('jsonwebtoken');
const { readFileSync } = require('fs');
const { returnJson } = require('../my_modules/json_response');


const login = (req, res, next) => {
    User.login(req.body)
        .then(result => {
            if (!result.status)
                return next(createError(result.code || 401, result.message));

            const secret = readFileSync('./configurations/private.key');
            const token = jwt.sign(
                { _id: result.data._id, role: result.data.role },
                secret
            );

            return returnJson(res, 200, true, 'Login successful', { token });
        })
        .catch(err => next(createError(500, err.message)));
};


const logout = (_req, res) => {
    return returnJson(res, 200, true, 'Logged out. Please delete token from client.');
};

module.exports = { login, logout };
