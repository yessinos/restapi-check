// require mongoose
const mongoose = require("mongoose")

// connectDB function
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URI)
        console.log("Connected to DB Successfully!!")
    } catch (error) {
        return console.log(`Error while connecting to MongoDB, ${error}`)
    }
}

// export function connectDB
module.exports = connectDB