//require mongoose
const mongoose = require("mongoose")

// set schema
const Schema = mongoose.Schema

// create user Schema
const userSchema = new Schema({
    fullName: {
        type: String,
        required: true
    },
    phone: String,
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    }
}, {
    timestamps: true,
    collection: "users"
})

// export user model
module.exports = User = mongoose.model("User", userSchema)