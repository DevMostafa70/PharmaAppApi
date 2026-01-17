const jwt = require('jsonwebtoken')
const createError = require('http-errors')
const { readFileSync} = require('fs');

module.exports = (req ,res , next) => {
  const  authHeader = req.get('Authorization')

    if(!authHeader){
        return next(createError(401))
    }
    const token = authHeader.split(' ')[1]

    const secretKey = readFileSync('./configurations/private.key')


        try {
            const decode=jwt.verify(token, secretKey)
            req._user_id = decode._id
            next()
        } catch(err){
       return next(createError(401))
        }

}