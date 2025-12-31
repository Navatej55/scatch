const express = require('express');
const router = express.Router();
const productModel = require('../models/product-model');
const upload = require('../config/multer-config')
router.get('/', function(req,res){
    res.send("Product Route");
});

router.post('/create', upload.single('image'),async function(req, res) {
    let {image, name , price, discount, bgcolor, panelcolor, textcolor} = req.body
    try {
        const product = await productModel.create({
            image: req.file.buffer,
            name,   
            price,
            discount,
            bgColor:bgcolor,
            panelColor: panelcolor,
            textColor:textcolor
        });
        req.flash("success", "product created successfully")
        res.redirect('/owners/admin');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error creating sample product');
    }
});

module.exports = router;