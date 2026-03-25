// require express
const express = require("express")
const { test, addUser, getUsers, getUserById, deleteUser, updateUser } = require("../controllers/userControllers")

// get router instance
const router = express.Router()

// user route test
router.get("/test", test)
// add user route
router.post("/add_user", addUser)
// get users route
router.get("/get_users", getUsers)
// get user by id route
router.get("/get_user_by_id/:id", getUserById)
// delete user route
router.delete("/delete_user/:id", deleteUser)
// update user route
router.put("/update_user/:id", updateUser)

// export routes
module.exports = router