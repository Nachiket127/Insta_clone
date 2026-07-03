const { default: ImageKit } = require("@imagekit/nodejs")
const postModel = require("../models/post.model")
const imageKit = require("@imagekit/nodejs") 
const { toFile } = require("@imagekit/nodejs")
const jwt = require("jsonwebtoken")
const likeModel = require('../models/like.model')


const imagekit = new ImageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY 

})

async function createPostController(req, res) {
    

    // Handle files from upload.any() which uses req.files array
    const uploadedFile = req.file || (req.files && req.files[0])
    
    if (!uploadedFile) {
        return res.status(400).json({ error: "No file uploaded" })
    }

    const file = await imagekit.files.upload({
        file : await toFile(Buffer.from(uploadedFile.buffer), uploadedFile.originalname),
        fileName : uploadedFile.originalname,
        folder : "cohort-2-instaclone"
    })

        const post = await postModel.create({
            caption : req.body.caption,
            imgUrl : file.url,
            user : req.user.userId

        })


            res.status(201).json({
                message : "post created sucessfully",
                post
            })
}

async function getPostController(req,res) {
    

const userId = req.user.userId

const posts = await postModel.find({user : userId})

res.status(200).json({
    message : "posts fetched succesfully",
    posts
})


}

async function getPostDetails(req,res) {


    const userId = req.user.userId
    const postId = req.params.postId

    const post = await postModel.findById(postId)

       if(!post){
        return res.status(404).json({
            message : "Post not found "
        })
    }

    const isValidUser = post.user.toString() === userId

     if(!isValidUser){
        return res.status(403).json({
            message : "Forbidden Content"
        })
    }


    res.status(200).json({
        message : "post fetced sucessfully",
        post
    })


    
}


async function likePostController(req, res) {
    const username = req.user.username
    const postId = req.params.postId

    const post = await postModel.findById(postId)

    if(!post){
        return res.status(404).json({
            message : "post not found"
        })
    }

       const like = await likeModel.create({
        post : postId,
        user : username
       })

        res.status(200).json({
            message : "post liked successfully",
            like
        })

}


async function getFeedController(req, res) {

    const user = req.user

    const posts = await Promise.all((await postModel.find({}).populate("user").lean())
        .map(async (post) => {
            const isLiked = await likeModel.findOne({
                user: user.username,
                post: post._id
            })

            post.isLiked = Boolean(isLiked)

            return post
        }))



    res.status(200).json({
        message: "posts fetched successfully.",
        posts
    })
}

async function unLikePostController(req, res) {
    const postId = req.params.postId
    const username = req.user.username

    const isLiked = await likeModel.findOne({
        post: postId,
        user: username
    })

    if (!isLiked) {
        return res.status(400).json({
            message: "Post didn't like"
        })
    }

    await likeModel.findOneAndDelete({ _id: isLiked._id })

    return res.status(200).json({
        message: "post un liked successfully."
    })
}

module.exports = {
    createPostController,
    getPostController,
    getPostDetails,
    likePostController,
    getFeedController,
    unLikePostController
}