const { schema, loginSchema } = require('./user');
const pharmacySchema = require('./pharmacy');
const drugSchema = require('./drug');
const altDrugSchema = require('./altDrug');

module.exports = {
    userValidator: schema,
    loginValidator: loginSchema,
    pharmacyValidator: pharmacySchema,
    drugValidator: drugSchema,
    altDrugValidator: altDrugSchema
};
