const authRouter     = require('./auth');
const pharmacyRouter = require('./pharmacy');
const drugRouter     = require('./drug');
const altDrugRouter  = require('./altDrug');

module.exports = (app) => {

    app.get('/', (_req, res) => {
        res.status(200).json({
            status: true,
            message: null
        });
    });


    app.use('/auth',        authRouter);
    app.use('/pharmacies',  pharmacyRouter);
    app.use('/drugs',       drugRouter);
    app.use('/alt-drugs',   altDrugRouter);
};
