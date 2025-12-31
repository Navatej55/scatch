const express = require('express');
const router = express.Router();
const isloggedin = require('../middlewares/isLoggedin');
const productModel = require('../models/product-model');
const userModel = require('../models/user-model');

router.get('/', function (req,res){
    let error = req.flash("error");
    res.render('index', { error , loggedin: false});
});

router.get('/shop', isloggedin, async function(req,res){
    try {
        const products = await productModel.find();
        let success = req.flash("success")
        res.render("shop", { products, success, loggedin: true });
    } catch (err) {
        console.error(err);
        res.render("shop", { products: [], loggedin: true });
    }
});

router.get("/addtocart/:productid", isloggedin, async function (req,res) {
    let user = await userModel.findOne({email: req.user.email})
    user.cart.push(req.params.productid)
    await user.save()
    req.flash("success", "Added to cart")
    res.redirect('/shop')
})  

router.get('/cart', isloggedin, async function (req,res) {
    let user = await userModel.findOne({email: req.user.email}).populate('cart')

    res.render('cart', {user, loggedin: true})
})

module.exports = router;