const Router=require('express');
const { createContact, allContacts, singleContact, updateContact, deleteContact } = require('../controller/cntController');
const router=Router()

router.post('/contact',createContact)
router.get('/contact',allContacts)
router.get('/contact/:id',singleContact)
router.put('/contact/:id',updateContact)
router.delete('/contact/:id',deleteContact)
module.exports=router;