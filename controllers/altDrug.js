const { AltDrug } = require('../models');
const createError = require('http-errors');
const { ObjectId }  = require('mongodb');
const { returnJson } = require('../my_modules/json_response');


const add = (req, res, next) => {
    const validation = AltDrug.validate(req.body);
    if (validation.error)
        return next(createError(400, validation.error.message));

    const altDrug = new AltDrug(req.body);
    altDrug.isExist()
        .then(result => {
            if (result.check) return next(createError(409, result.message));

            altDrug.save(status => {
                if (!status.status)
                    return next(createError(500, status.message));

                return returnJson(res, 201, true,
                    'Alternative drug added', { _id: status._id });
            });
        })
        .catch(err => next(createError(500, err.message)));
};


const list = (_req, res, next) => {
    AltDrug.getAll()
        .then(data => returnJson(res, 200, true, '', data))
        .catch(err => next(createError(500, err.message)));
};


const update = (req, res, next) => {
    if (!ObjectId.isValid(req.params.id))
        return next(createError(400, 'Invalid ID'));

    const _id = new ObjectId(req.params.id);
    const validation = AltDrug.validate(req.body);
    if (validation.error)
        return next(createError(400, validation.error.message));

    AltDrug.update(_id, req.body, result => {
        if (!result.status)
            return next(createError(500, result.message));

        return returnJson(res, 200, true, 'Alternative drug updated');
    });
};


const remove = (req, res, next) => {
    if (!ObjectId.isValid(req.params.id))
        return next(createError(400, 'Invalid ID'));

    const _id = new ObjectId(req.params.id);

    AltDrug.remove(_id, result => {
        if (!result.status)
            return next(createError(500, result.message));

        return returnJson(res, 200, true, 'Alternative drug deleted');
    });
};

const searchByDrugName = (req, res, next) => {
    const name = (req.query.name || '').trim();
    if (!name) return next(createError(400, 'Drug name is required'));

    AltDrug.findByDrugName(name)
        .then(list => {
            if (!list.length)
                return next(createError(404, 'No alternatives found for this drug'));
            return returnJson(res, 200, true, '', list);
        })
        .catch(err => next(createError(500, err.message)));
};

module.exports = {
    add ,list , update ,remove ,searchByDrugName
}
