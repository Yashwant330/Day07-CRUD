let express= require('express')
const { createListController, getAllListsController, updateListController, deleteListsController } = require('../controller/list.controller')

let router=express.Router()

router.post('/create',createListController)
router.get('/',getAllListsController)
router.put('/update/:id',updateListController)
router.delete('/delete/:id',deleteListsController)

module.exports=router