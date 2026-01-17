const Joi = require('@hapi/joi');

const altDrugValidator = Joi.object({
    name: Joi.string().required(),
    for_drug_id: Joi.string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .message('Invalid for_drug_id format')
        .required(),
    pharmacy_ids: Joi.array()
        .items(
            Joi.string()
                .regex(/^[a-fA-F0-9]{24}$/)
                .message('Invalid pharmacy_id format')
        )
        .min(1)
        .required()
});

module.exports = altDrugValidator;
