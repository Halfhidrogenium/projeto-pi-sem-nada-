import mongoose from'mongoose'

const UserSchema=new mongoose.Schema({
    email:String,
    Password:String
})
export default mongoose.model('user',UserSchema)