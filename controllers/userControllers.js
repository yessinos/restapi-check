const User = require("../models/user")

// test controller
exports.test = async (req, res) => {
    try {
        res.status(200).send("User controller test OK")
    } catch (error) {
        res.status(500).send(`Error in test user controller ${error}`)
    }
}

// add user controller
exports.addUser = async (req, res) => {
    try {
        const {fullName, email, phone, password} = req.body
        const newUser = new User({ fullName, email, phone, password });
        await newUser.save()
        return res.status(201).send({message: "User added successfully", user: newUser})
    } catch (error) {
        return res.status(500).send(`Error in add user controller ${error}`);
    }
}

// get user controller
exports.getUsers = async (req, res) => {
    try {
        const foundUsers = await User.find()
        if (foundUsers.length ===0)  {
             return res.status(400).send({message: "no users found"})
        }
        return res.status(200).send({message: "getting users succ", users: foundUsers})
    } catch (error) {
               return res
                 .status(500)
                 .send(`Error in getting users controller ${error}`); 
    }
}
// get user by id
exports.getUserById = async (req, res) => {
  try {
    const {id} = req.params
    const foundUser = await User.findById(id);
    if (!foundUser) {
      return res.status(404).send({ message: "user not found" });
    }
    return res
      .status(200)
      .send({ message: "getting user by id succ", user: foundUser });
  } catch (error) {
    return res.status(500).send(`Error in getting user by id controller ${error}`);
  }
};

// find user by id and delete
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id)
    if (!deletedUser) {
      return res.status(404).send({ message: "user not found" });
    }
    return res
      .status(200)
      .send({ message: "user deleted succ", user: deletedUser });
  } catch (error) {
    return res
      .status(500)
      .send(`Error in deleting user by id controller ${error}`);
  }
};

// find user by id and update
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const newData = req.body
    const updatedUser = await User.findByIdAndUpdate(id, newData, {
      returnDocument: "after",
    });
    if (!updatedUser) {
      return res.status(404).send({ message: "user not found" });
    }
    return res
      .status(200)
      .send({ message: "user updated succ", user: updatedUser });
  } catch (error) {
    return res
      .status(500)
      .send(`Error in updating user by id controller ${error}`);
  }
};