const express =require('express');


module.exports = {
    global: (app) => {
        app.use((req, res, next) => {
            next(); // فقط نكمل إذا كان كل شيء تمام
        });
        app.use(express.json())

    },
    auth: require('./auth')
}