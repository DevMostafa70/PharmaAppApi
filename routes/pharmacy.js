const { pharmacyController } = require('../controllers');
const {Router} = require("express");

const router = Router()
router.post('/add', pharmacyController.add)
    .get('/list', pharmacyController.list)
    .put('/update/:id', pharmacyController.update)
    .delete('/delete/:id', pharmacyController.remove);

module.exports = router;
