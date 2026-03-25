// require express
const express = require("express")

// instance of express
const app = express()

// middleware body parser 
app.use(express.json())

// require dotenv
require("dotenv").config()

// set PORT
const PORT = process.env.PORT || process.env.PORT1

// create server
app.listen(PORT, (error) => {
    error ? console.log(`Error while running server ${error}`)
    : console.log(`Server is running on http://localhost:${PORT}`)
})

// route api
app.get("/", (req, res) => {
    res.send("API is running....")
})

// require connectDB function
const connectDB = require("./config/connectDB")
connectDB()

// require users routes
app.use("/api/users", require("./routes/userRoutes"))