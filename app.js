// app.js  ───────────────────────────────────────────
const express      = require('express');
const createError  = require('http-errors');
const middlewares  = require('./middlewares');
const routes       = require('./routes');
const { returnJson } = require('./my_modules/json_response');


global.returnJson = returnJson;


process.on('unhandledRejection', reason => {
    console.error('[UnhandledRejection] →', reason);
    process.exit(1);
});

const app = express();


middlewares.global(app);


routes(app);


app.use((req, _res, next) => {
    next(createError(404, 'Route Not Found'));
});


app.use((error, _req, res, _next) => {
    const status = error.statusCode || error.status || 500;
    return returnJson(res, status, false, error.message || 'Internal Server Error', null);
});

module.exports = app;
