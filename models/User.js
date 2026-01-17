const { dbConnection } = require('../configurations');
const { userValidator, loginValidator } = require('../validators');
const { hashSync, compareSync } = require('bcryptjs');

class User {
    constructor(data) {
        this.userData = data;
    }

    static validate(data) {
        return userValidator.validate(data, { abortEarly: false });
    }

    isExist() {
        return new Promise((resolve, reject) => {
            dbConnection('users', async (col) => {
                try {
                    const u = await col.findOne({
                        $or: [
                            { email: this.userData.email },
                            { username: this.userData.username }
                        ]
                    });
                    if (!u) {
                        return resolve({ check: false });
                    } else if (u.email === this.userData.email) {
                        return resolve({ check: true, message: 'Email already exists' });
                    } else {
                        return resolve({ check: true, message: 'Username already exists' });
                    }
                } catch (err) {
                    reject(err);
                }
            });
        });
    }

    save(cb) {
        this.userData.password = hashSync(this.userData.password, 10);
        dbConnection('users', async (col) => {
            try {
                const r = await col.insertOne(this.userData);
                cb({ status: true, _id: r.insertedId });
            } catch (err) {
                cb({ status: false, message: err.message });
            }
        });
    }

    static login(data) {

        return new Promise((resolve, reject) => {
            const v = loginValidator.validate(data);
            if (v.error) {
                resolve({ status: false, code: 400, message: v.error.message });
            }

            dbConnection('users', async (col) => {
                try {
                    const u = await col.findOne({ username: data.username });
                    if (!u) {
                        return resolve({ status: false, code: 404, message: 'User not found' });
                    }

                    const ok = compareSync(data.password, u.password);
                    if (!ok) {
                        return resolve({ status: false, code: 401, message: 'Invalid password' });
                    }

                    resolve({ status: true, data: u });
                } catch (err) {
                    reject(err);
                }
            });
        });
    }
}

module.exports = User;
