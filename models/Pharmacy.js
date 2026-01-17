const { dbConnection } = require('../configurations');
const pharmacyValidator = require('../validators/pharmacy');

class Pharmacy {
    constructor(data) {
        this.data = data;
    }

    static validate(data) {
        return pharmacyValidator.validate(data);
    }

    isExist() {
        return new Promise((resolve, reject) => {
            dbConnection('pharmacies', async (collection) => {
                const existing = await collection.findOne({ name: this.name });
                resolve({
                    check: !!existing,
                    message: existing ? 'Pharmacy already exists' : null
                });
            });
        });
    }

    save(cb) {
        dbConnection('pharmacies', async (collection) => {
            try {
                const result = await collection.insertOne({
                    name: this.name,
                    location: this.location,
                    phone: this.phone
                });
                cb({ status: true, _id: result.insertedId });
            } catch (err) {
                cb({ status: false, message: err.message });
            }
        });
    }

    static getAll() {
        return new Promise((resolve, reject) => {
            dbConnection('pharmacies', async (collection) => {
                try {
                    const data = await collection.find().toArray();
                    resolve(data);
                } catch (err) {
                    reject(err);
                }
            });
        });
    }
}

module.exports = Pharmacy;
