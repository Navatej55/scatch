const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { generateToken }= require('../utils/generatetoken')


module.exports.registerUser = async function (req, res) {
    try {
      let { email, password, fullname } = req.body;
      let user = await userModel.findOne({email:email})
      if(user) return res.status(401).send("You already have an account , Please Login with that credintails.")

      bcrypt.genSalt(10, function (err, salt) {
        bcrypt.hash(password, salt, function (err, hash) {
          if (err) return res.send(err.message);
          else {
            if (!email || !password || !fullname) {
              return res.status(400).send("Missing required fields: email, password, or fullname");
            }
            bcrypt.genSalt(10, async function (err, salt) {
              if (err) return res.status(500).send("Error generating salt: " + err.message);
              bcrypt.hash(password, salt, async function (err, hash) {
                if (err) {
                  return res.status(500).send("Error hashing password: " + err.message);
                }
                try {
                  let user = await userModel.create({
                    email,
                    password: hash,
                    fullname,
                  });
  
                  let token = generateToken(user);
                  res.cookie("token", token);
                  res.redirect("/shop");
                } catch (createErr) {
                  console.error(createErr.message);
                  res
                    .status(500)
                    .send("Error creating user: " + createErr.message);
                }
              });
            });
          }
        });
      });
    } catch (err) {
      console.error(err.message);
      if (!res.headersSent) {
        res.status(500).send("Error creating user: " + err.message);
      }
    }
  }

module.exports.loginUser = async function(req,res){
  let {email, password} = req.body;
  let user = await userModel.findOne({email: email})

  if(!user) return res.send("Email or password incorrect")
  
  bcrypt.compare(password, user.password, function(err, result){
    if(result){
      let token = generateToken(user)
      res.cookie("token", token)
      return res.redirect("/shop")
    }
  })
}

module.exports.logout = function(req,res){
  res.cookie("token", "")
  res.redirect('/')
}