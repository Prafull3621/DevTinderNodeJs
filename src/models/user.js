const mongoose= require("mongoose");
const validator = require("validator");
// const userSchema= new mongoose.Schema({
//     name:{type:String,minlength:3,maxlength:100,trim:true},
//     email:{type:String,required:true, unique:true},
//     password:{type:String, required:true},
//     age:{type:Number, required:false}
// },{timestamps:true});
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true
    },

    password: {
      type: String,
      required: true
    },

    age: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);
const User= mongoose.model('User', userSchema);
module.exports= User;