const { dbConnection } = require('../configurations');
const { ObjectId }     = require('mongodb');
const { altDrugValidator } = require('../validators');

class AltDrug {
    constructor(data) {
        this.data =data;
    }


    save(cb) {
        dbConnection('altDrugs', async (collection) => {
            try {
                const result = await collection.insertOne(this.data);
                cb({ status: true, _id: result.insertedId });
            } catch (err) {
                cb({ status: false, message: err.message });
            }
        });
    }

    static getAll() {
        return new Promise((resolve, reject) => {
            dbConnection('altDrugs', async (collection) => {
                try {
                    const items = await collection.aggregate([
                        {
                            $lookup: {
                                from: 'drugs',
                                localField: 'for_drug_id',
                                foreignField: '_id',
                                as: 'drug'
                            }
                        },
                        { $unwind: '$drug' },
                        {
                            $lookup: {
                                from: 'pharmacies',
                                localField: 'pharmacy_ids',
                                foreignField: '_id',
                                as: 'pharmacies'
                            }
                        },
                        {
                            $project: {
                                _id: 1,
                                name: 1,
                                for_drug_id: 1,
                                pharmacy_ids: 1,
                                drug: {
                                    _id: '$drug._id',
                                    name: '$drug.name',
                                    description: '$drug.description',
                                    isAvailable: '$drug.isAvailable'
                                },
                                pharmacies: {
                                    $map: {
                                        input: '$pharmacies',
                                        as: 'ph',
                                        in: {
                                            _id: '$$ph._id',
                                            name: '$$ph.name',
                                            location: '$$ph.location',
                                            phone: '$$ph.phone'
                                        }
                                    }
                                }
                            }
                        }
                    ]).toArray();

                    resolve(items);
                } catch (err) {
                    reject({ status: false, message: err.message });
                }
            });
        });
    }

    static findByDrugName(baseDrugName) {
        return new Promise((resolve, reject) => {
            dbConnection('altDrugs', async (altCol, db) => {
                try {

                    const drug = await db.collection('drugs').findOne({ name: baseDrugName });
                    if (!drug) return resolve([]);


                    const results = await altCol.aggregate([
                        { $match: { for_drug_id: drug._id } },

                        {
                            $lookup: {
                                from: 'pharmacies',
                                localField: 'pharmacy_ids',
                                foreignField: '_id',
                                as: 'pharmacies'
                            }
                        },
                        {
                            $project: {
                                _id: 1,
                                altDrug_name: '$name',
                                pharmacies: {
                                    $map: {
                                        input: '$pharmacies',
                                        as: 'ph',
                                        in: {
                                            _id:      '$$ph._id',
                                            name:     '$$ph.name',
                                            location: '$$ph.location',
                                            phone:    '$$ph.phone'
                                        }
                                    }
                                }
                            }
                        }
                    ]).toArray();

                    resolve(results);
                } catch (err) {
                    reject(err);
                }
            });
        });
    }



    static update(_id, data, cb) {

        if (!ObjectId.isValid(_id))
            return cb({ status: false, message: "Invalid ID" }
            );

        dbConnection('altDrugs', async (collection) => {
            try {
                await collection.updateOne(
                    { _id: new ObjectId(_id) },
                    {
                        $set: {
                            name: data.name,
                            for_drug_id:  new ObjectId(data.for_drug_id),
                            pharmacy_ids: data.pharmacy_ids.map(id => new ObjectId(id))
                        }
                    }
                );
                cb({ status: true });
            } catch (err) {
                cb({ status: false, message: err.message });
            }
        });
    }


    static remove(_id, cb) {

        if (!ObjectId.isValid(_id))
            return cb({ status: false, message: "Invalid ID" }
            );

        dbConnection('altDrugs', async (collection) => {
            try {
                await collection.deleteOne({ _id: new ObjectId(_id) });
                cb({ status: true });
            } catch (err) {
                cb({ status: false, message: err.message });
            }
        });
    }


    static validate(data) {
        return altDrugValidator.validate(data);
    }


    isExist() {
        return new Promise((resolve, reject) => {
            dbConnection('altDrugs', async (collection) => {
                try {
                    const found = await collection.findOne({
                        name: this.data.name,
                        for_drug_id: this.data.for_drug_id
                    });

                    if (!found) {
                        resolve({ check: false });
                    } else {
                        resolve({
                            check: true,
                            message: 'Alternative drug already exists for this drug'
                        });
                    }
                } catch (err) {
                    reject(err);
                }
            });
        });
    }
}

module.exports = AltDrug;
