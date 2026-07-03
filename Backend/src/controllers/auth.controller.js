const bcrypt = require('bcrypt');
const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');



 async function registerController(req, res) {
    const { username, email, password, bio, profileImage } = req.body || {};

    if (!username || !email || !password) {
        return res.status(400).json({ message: "username, email, and password are required" });
    }

    const isUserExist = await userModel.findOne({ $or: [{ username }, { email }] });

    if (isUserExist) {
        return res.status(409).json(
            {
                 message: "User  already exists" + (isUserExist.username === username ? " with this username" : " with this email") 
        }); 
    }

    const hashedPassword =  await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hashedPassword,
        bio,
        profileImage
    }); 
 
     const token = jwt.sign(
        { 
            userId: user._id,
            username : user.username 
        }, process.env.JWT_SECRET, { expiresIn: '1d' });

        const cookieOptions = {
            httpOnly: true,
            sameSite: 'none',
            secure: true,
            maxAge: 24 * 60 * 60 * 1000
        };

        res.cookie("token", token, cookieOptions);

    res.status(201).json(
        { 
            message: "User registered successfully",
            user: {
                username: user.username,
                email: user.email,
                bio: user.bio,
                profileImage: user.profileImage
            },
            token 
        });
}



async function loginController(req, res) {
    const { username, email, password } = req.body || {};

    if ((!username && !email) || !password) {
        return res.status(400).json({ message: "username/email and password are required" });
    }

    const user = await userModel.findOne({
         $or: [
            { username }, 
            { email }
        ] 
    }).select("+password");

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
        { 
            userId: user._id,
            username : user.username 
        }, process.env.JWT_SECRET, { expiresIn: '1d' });

        const cookieOptions = {
            httpOnly: true,
            sameSite: 'lax',
            secure: false,
            maxAge: 24 * 60 * 60 * 1000
        };

        res.cookie("token", token, cookieOptions);

    res.status(200).json(
        { 
            message: "User logged in successfully",
            user : {
                username: user.username,
                email: user.email,
                bio: user.bio,
                profileImage: user.profileImage
            }   
        }); 

}

async function getMeController(req, res) {
    const userId = req.user && (req.user.userId || req.user.id);

    if (!userId) {
        return res.status(400).json({ message: "Invalid token payload" });
    }

    const user = await userModel.findById(userId);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage
        }
    });
}


module.exports = {
    registerController,
    loginController,
    getMeController
} 