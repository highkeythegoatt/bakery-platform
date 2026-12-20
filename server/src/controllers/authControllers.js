import userModel from "../models/user.model";
import bcrypt from 'brcypt';
import config from "../config/config.js";
import jwt from "jsonwebtoken"
import sessionModel from "../models/session.model.js";

async function register(req, res) {
    const { name, email, password } = req.body;

    const data = await userModel.findOne({ email });

    if (data) {
        return res.status(409).json({
            message: "User already exists"
        })
    }

    const hashedPass = await bcrypt.hash(password, 12);

    const user = await userModel.create({
        name,
        email,
        password: hashedPass
    })


    const refreshToken = jwt.sign({
        userId: user._id
    }, config.JWT_SECRET,
        {
            expiresIn: '7d'
        })


    const refreshTokenHash = await createHash('sha256').update(data).digest('hex');

    const session = await sessionModel.create({
        userId: user._id,
        refreshToken: refreshTokenHash,
        ip: req.ip,
        userAgent: req.headers['user-agent']
    })


    const accessToken = jwt.sign({
        userId: user._id,
        sessionId: session._id
    }, config.JWT_SECRET,
        {
            expiresIn: "15m"

        })

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
    })

    res.status(201).json({
        message: "user registered successfully",
        user: {
            username: user.username,
            email: user.email,
            accessToken
        }
    })

}


async function login(req, res) {

    const { email, password } = req.body;

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(401).json({
            message: "invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid email or password"
        })
    }
    const refreshToken = jwt.sign({
        id: user._id
    }, config.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    )

    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sessionModel.create({
        userId: user._id,
        refreshTokenHash,
        ip: req.ip,
        userAgent: req.headers["user-agent"]
    })

    const accessToken = jwt.sign({
        id: user._id,
        sessionId: session._id
    }, config.JWT_SECRET,
        {
            expiresIn: "15m"
        }
    )

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    })

    res.status(200).json({
        message: "Logged in successfully",
        user: {
            username: user.username,
            email: user.email,
        },
        accessToken,
    })

}


export default { login, register }