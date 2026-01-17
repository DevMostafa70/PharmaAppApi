const { dbConnection } = require('../configurations');
const { ObjectId } = require('mongodb');
const drugValidator = require('../validators/drug');

class Drug {
    constructor(data) {
        this.data = data;
    }

    static validate(data) {
        return drugValidator.validate(data);
    }

    isExist() {
        return new Promise((resolve, reject) => {
            dbConnection('drugs', async (collection) => {
                try {
                    const drug = await collection.findOne({ name: this.data.name });
                    if (!drug) {
                        resolve({ check: false });
                    } else {
                        resolve({
                            check: true,
                            message: 'Drug already exists'
                        });
                    }
                } catch (err) {
                    reject({ check: false, message: err.message });
                }
            });
        });
    }

    save(cb) {

        dbConnection('drugs', async (collection) => {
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
            dbConnection('drugs', async (collection) => {
                try {
                    const drugs = await collection.find().toArray();
                    resolve(drugs);
                } catch (err) {
                    reject({ status: false, message: err.message });
                }
            });
        });
    }

    static update(_id, newData, cb) {

        if (!ObjectId.isValid(_id))
            return cb({ status: false, message: "Invalid ID" }
            );

        dbConnection('drugs', async (collection) => {
            try {
                await collection.updateOne(
                    { _id: new ObjectId(_id) },
                    { $set: newData }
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

        dbConnection('drugs', async (collection) => {
            try {
                await collection.deleteOne({ _id: new ObjectId(_id) });
                cb({ status: true });
            } catch (err) {
                cb({ status: false, message: err.message });
            }
        });
    }
}

module.exports = Drug;
