const express = require('express');
const authRouter = express.Router();
const cookieParser = require('cookie-parser'); 
const authController = require('../controllers/auth.controller');
const identifyUser = require('../middlewares/auth.middleware')

authRouter.use(cookieParser());

/**
 * POST /api/auth/register
 */
authRouter.post("/register", authController.registerController);

/**
 * POSt /api/auth/login
 */
authRouter.post("/login", authController.loginController);


/**
 * @route GET /api/auth/get-me
 */

authRouter.get("/get-me",identifyUser,authController.getMeController)

module.exports = authRouter;

