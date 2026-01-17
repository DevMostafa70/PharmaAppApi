// controllers/pharmacy.js
const { Pharmacy }  = require('../models');
const createError   = require('http-errors');
const { ObjectId }  = require('mongodb');
const { returnJson} = require('../my_modules/json_response');


const add = (req, res, next) => {
    const validation = Pharmacy.validate(req.body);
    if (validation.error) return next(createError(400, validation.error.message));

    const pharmacy = new Pharmacy(req.body);
    pharmacy.isExist()
        .then(result => {
            if (result.check) return next(createError(409, result.message));

            pharmacy.save(status => {
                if (!status.status) return next(createError(500, status.message));
                return returnJson(res, 201, true, 'Pharmacy added', { _id: status._id });
            });
        })
        .catch(err => next(createError(500, err.message)));
};


const list = (_req, res, next) => {
    Pharmacy.getAll()
        .then(data => returnJson(res, 200, true, '', data))
        .catch(err  => next(createError(500, err.message)));
};


const update = (req, res, next) => {
    if (!ObjectId.isValid(req.params.id))
        return next(createError(400, 'Invalid ID'));

    const _id = new ObjectId(req.params.id);
    const validation = Pharmacy.validate(req.body);
    if (validation.error) return next(createError(400, validation.error.message));

    Pharmacy.update(_id, req.body, result => {
        if (!result.status) return next(createError(500, result.message));
        return returnJson(res, 200, true, 'Pharmacy updated', null);
    });
};


const remove = (req, res, next) => {
    if (!ObjectId.isValid(req.params.id))
        return next(createError(400, 'Invalid ID'));

    const _id = new ObjectId(req.params.id);

    Pharmacy.remove(_id, result => {
        if (!result.status) return next(createError(500, result.message));
        return returnJson(res, 200, true, 'Pharmacy deleted', null);
    });
};

module.exports = {
    add ,list ,update,remove
}
