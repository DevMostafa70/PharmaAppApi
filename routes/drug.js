const { drugController } = require('../controllers');
const {Router} = require("express");

const router = Router()

router.post('/add', drugController.add)
    .get('/list', drugController.list)
    .put('/update/:id', drugController.update)
    .delete('/delete/:id', drugController.remove);

module.exports = router;
