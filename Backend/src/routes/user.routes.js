const express = require("express")
const UserController = require("../controllers/user.controller")
const identifyUser = require("../middlewares/auth.middleware")
const userRouter = express.Router();

/**
 * @route post /api/users/follow/:username
 * @description follow a user
 * @access Private
 */

userRouter.post("/follow/:username",identifyUser,UserController.followUserController)
userRouter.post("/follow/accept/:username",identifyUser,UserController.acceptFollowRequestController)
userRouter.post("/follow/reject/:username",identifyUser,UserController.rejectFollowRequestController)


/**
 * @route post /api/users/unfollow/:username
 * @description unfollow a user
 * @access //private
 */

userRouter.post("/unfollow/:username",identifyUser,UserController.unfollowUserController)


module.exports = userRouter;