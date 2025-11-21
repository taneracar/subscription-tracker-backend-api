
import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name:{type:String, required:[true, "Name is required"], trim:true, minLength:[3, "Name must be at least 3 characters"], maxLength:[100, "Name must be at most 100 characters"]},
    email:{type:String, required:[true, "Email is required"], unique:true, trim:true, lowercase:true, match:[/.+@.+\..+/, "Please enter a valid email address"]},
    password:{type:String, required:[true, "Password is required"], trim:true, minLength:[8, "Password must be at least 8 characters"], maxLength:[100, "Password must be at most 100 characters"]},
    
}, {timestamps:true});

const User = mongoose.model("User", userSchema);

export default User;