const {Router} =require('express')
const { altDrugController } = require('../controllers');

const router = Router()

router.post('/add', altDrugController.add)
    .get('/list', altDrugController.list)
    .put('/update/:id', altDrugController.update)
    .delete('/delete/:id', altDrugController.remove)
    .get('/search', altDrugController.searchByDrugName);

module.exports = router;
