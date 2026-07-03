const followModel = require("../models/follow.model")
const userModel = require("../models/user.model")


async function followUserController(req,res){
    const followerUsername = req.user.username
    const followeeUsername = req.params.username 

    const isFolloweeExist = await userModel.findOne({
        username : followeeUsername
    })

    if (!isFolloweeExist) {
        return res.status(404).json({
            message : "User you are trying to follow does not exist"
        })
    }

    if (followeeUsername === followerUsername) {
        return res.status(400).json({
            message : "You can't follow yourself"
        })
    }

    const existingFollow = await followModel.findOne({
        follower : followerUsername,
        followee : followeeUsername
    })

    if (existingFollow) {
        if (existingFollow.status === "pending") {
            return res.status(200).json({
                message : `Follow request to ${followeeUsername} is already pending`,
                follow : existingFollow
            })
        }

        if (existingFollow.status === "accepted") {
            return res.status(200).json({
                message : `You are already following ${followeeUsername}`,
                follow : existingFollow
            })
        }

        if (existingFollow.status === "rejected") {
            existingFollow.status = "pending"
            await existingFollow.save()
            return res.status(200).json({
                message : `Follow request to ${followeeUsername} has been resent`,
                follow : existingFollow
            })
        }
    }

    const followRecord = await followModel.create({
        follower : followerUsername,
        followee : followeeUsername,
        status : "pending"
    })

    res.status(201).json({
        message : `Follow request sent to ${followeeUsername}`,
        follow : followRecord
    })
}


async function unfollowUserController(req,res) {
    const followerUsername = req.user.username
    const followeeUsername = req.params.username



    const isUserFollowing = await followModel.findOne({
         follower : followerUsername,
        followee : followeeUsername
    })

    if(!isUserFollowing){
        return res.status(200).json({
        message : `you are not following ${followeeUsername}`

    })
    }

    await followModel.findByIdAndDelete(isUserFollowing._id)

    res.status(200).json({
        message : `you have unfollowed ${followeeUsername}`
    })
}

async function acceptFollowRequestController(req, res) {
    const followeeUsername = req.user.username
    const followerUsername = req.params.username

    const followRequest = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername,
        status: "pending"
    })

    if (!followRequest) {
        return res.status(404).json({
            message: `No pending follow request from ${followerUsername}`
        })
    }

    followRequest.status = "accepted"
    await followRequest.save()

    res.status(200).json({
        message: `Follow request from ${followerUsername} accepted`,
        follow: followRequest
    })
}

async function rejectFollowRequestController(req, res) {
    const followeeUsername = req.user.username
    const followerUsername = req.params.username

    const followRequest = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername,
        status: "pending"
    })

    if (!followRequest) {
        return res.status(404).json({
            message: `No pending follow request from ${followerUsername}`
        })
    }

    followRequest.status = "rejected"
    await followRequest.save()

    res.status(200).json({
        message: `Follow request from ${followerUsername} rejected`,
        follow: followRequest
    })
}

module.exports = {
    followUserController,
    unfollowUserController,
    acceptFollowRequestController,
    rejectFollowRequestController
}