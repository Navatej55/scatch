const mongoose = require('mongoose')
const debug = require('debug')('development:mongoose')
const config = require('config')


mongoose.connect(`${config.get("MONGODB_URI")}/scatch`)
.then(function(){
    debug("MongoDB connected📊")
})
.catch(function(err){
    console.error(err)
})


module.exports = mongoose.connection