const mongoose = require("mongoose")

const followSchema = new mongoose.Schema(
{

    follower :{
        type : String,
        ref: "users",
        require : [true,"Follower is required"]
    },
    followee: {
        type : String,
        ref: "users",
        require : [true,"Followee is required"]
    },
    status:{
        type : String,
        default : "pending",
        enum : {
            values : ["pending","accepted","rejected"],
            message : "status can only be pending, accepted or rejected"
        } 
    }
},{
        timestamps : true
})

followSchema.index({ follower: 1, followee: 1},{ unique: true})


const followModel = mongoose.model("follows",followSchema)

module.exports = followModel