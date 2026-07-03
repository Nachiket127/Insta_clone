const express = require("express")
const postRouter = express.Router()
const postController = require("../controllers/post.controller")
const multer = require("multer")
const upload = multer({storage:multer.memoryStorage()})
const identifyUser = require("../middlewares/auth.middleware")

/**
 * upload a post using post 
 */

postRouter.post("/", upload.any(), identifyUser, postController.createPostController)

/**
 * get /api/posts/
 */

postRouter.get("/",identifyUser,postController.getPostController)

/**
 * get /api/posts/details/:postid
 * - return detail about specific post with the id. also check whether the post belomg to the user that request come from
 */

postRouter.get("/details/:postId",identifyUser,postController.getPostDetails)


/**
 * @route post /api/posts/like/:postid
 * @description like a post with id provided in params
 */

postRouter.post("/like/:postId",identifyUser,postController.likePostController)
postRouter.post("/unlike/:postId", identifyUser, postController.unLikePostController)


/**
 * @Route POST /api/posts/feed
 * @description get alll the post created in the DB
 * @access private
 */

    postRouter.get("/feed",identifyUser,postController.getFeedController)

module.exports = postRouter  