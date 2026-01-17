const { Drug } = require('../models');
const createError = require('http-errors');
const { ObjectId } = require('mongodb');
const { returnJson } = require('../my_modules/json_response');


const add = (req, res, next) => {
    const validation = Drug.validate(req.body);
    if (validation.error)
        return next(createError(400, validation.error.message));

    const drug = new Drug(req.body);
    drug.isExist()
        .then(result => {
            if (result.check) return next(createError(409, result.message));

            drug.save(status => {
                if (!status.status)
                    return next(createError(500, status.message));

                return returnJson(res, 201, true, 'Drug added successfully', { _id: status._id });
            });
        })
        .catch(err => next(createError(500, err.message)));
};


const list = (_req, res, next) => {
    Drug.getAll()
        .then(data => returnJson(res, 200, true, '', data))
        .catch(err => next(createError(500, err.message)));
};


const update = (req, res, next) => {
    if (!ObjectId.isValid(req.params.id))
        return next(createError(400, 'Invalid ID'));

    const _id = new ObjectId(req.params.id);

    const validation = Drug.validate(req.body);
    if (validation.error)
        return next(createError(400, validation.error.message));

    Drug.update(_id, req.body, result => {
        if (!result.status)
            return next(createError(500, result.message));

        return returnJson(res, 200, true, 'Drug updated successfully', null);
    });
};


const remove = (req, res, next) => {
    if (!ObjectId.isValid(req.params.id))
        return next(createError(400, 'Invalid ID'));

    const _id = new ObjectId(req.params.id);

    Drug.remove(_id, result => {
        if (!result.status)
            return next(createError(500, result.message));

        return returnJson(res, 200, true, 'Drug deleted successfully', null);
    });
};

module.exports = {
    add ,list ,update,remove
}
