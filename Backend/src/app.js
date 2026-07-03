const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors')

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
    credentials : true,
    origin : "http://localhost:5173",
    optionsSuccessStatus: 200
})) // cors is use to to resolve error from frontend api call (CROS origin )

// simple request logger to help diagnose 404s from browser
app.use((req, res, next) => {
    console.log(new Date().toISOString(), req.method, req.originalUrl);
    next();
});

/* require routes*/
const authRouter = require('./routes/auth.routes');
const postRouter = require("./routes/post.routes");
const userRouter = require("./routes/user.routes");

/* using routes*/
app.use("/api/auth", authRouter);
app.use("/api/users",postRouter);
app.use("/api/users",userRouter);
app.use("/api/posts",postRouter);
module.exports = app; 