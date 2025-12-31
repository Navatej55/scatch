const cookieParser = require('cookie-parser')
const express = require('express')
const path = require('path')
const db = require('./config/mongoose-connection')
const ownerRouter = require('./routes/ownerRouter')
const userRouter = require('./routes/userRouter')
const productRouter = require('./routes/productRouter')
const indexRouter = require('./routes/index')
const expressSession = require("express-session")
const flash = require('connect-flash')

require('dotenv').config()

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())

app.use(expressSession({
    resave:false,
    saveUninitialized:false,
    secret:process.env.EXPRESS_SESSION_KEY
}))
app.use(flash())

// Debug middleware to log requests
app.use((req, res, next) => {
    
    console.log(`${req.method} ${req.path}`);
    console.log('Content-Type:', req.get('Content-Type'));
    console.log('Body:', req.body);
    next();
})

app.use((req, res, next) => {
    res.locals.error = req.flash('error')
    res.locals.success = req.flash('success')
    res.locals.loggedin = !!req.user
    next()
})

app.use(express.static(path.join(__dirname, 'public')))
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

app.use('/owners', ownerRouter);
app.use('/users', userRouter);
app.use('/products', productRouter);
app.use('/', indexRouter)


app.listen(3000, function(req,res){
    console.log("Server started on port 3000🚀")
})

