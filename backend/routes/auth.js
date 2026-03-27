const express = require('express');
const router = express.Router()
const { body, validationResult } = require('express-validator');
const User = require('../modules/User');

router.post('/',
[
    body('name','Enter a valid name').isLength({ min: 3 }),
    body('password').isLength({ min: 5 }),
    body('email').isEmail()
] ,
(req,res)=>{
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
   
    User.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
      }).then(user => res.json(user))
      // .catch(err=>console.log(err));
    
})

module.exports = router