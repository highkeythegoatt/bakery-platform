import userModel from "../models/user.model.js";
import bcrypt from 'bcrypt';
import config from "../config/config.js";
import jwt, { decode } from "jsonwebtoken"
import sessionModel from "../models/session.model.js";
import crypto from "crypto"
import { createHash } from 'node:crypto';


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


    const refreshTokenHash = await createHash('sha256').update(refreshToken).digest('hex');

    const session = await sessionModel.create({
        userId: user._id,
        refreshTokenHash: refreshTokenHash,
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
        refreshTokenHash: refreshTokenHash,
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

async function rotateToken(req, res) {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({
            message: "No refresh token found"
        })
    }

    const decoded = jwt.verify(refreshToken, config.JWT_SECRET);
    console.log(decoded)

    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sessionModel.findOne({
        refreshTokenHash,
        userId: decoded.userId,
        revoked: false
    })

    if (!session) {
        return res.status(401).json({
            message: "No active session"
        })
    }
    const user = await userModel.findById(session.userId)

    if (!user) {
        return res.status(401).json({
            message: "User no longer exists"
        });
    }



    const newAccessToken = jwt.sign({
        userId: user._id,
        sessionId: session._id
    }, config.JWT_SECRET,
        {
            expiresIn: "15m"
        }
    )

    const newRefreshToken = jwt.sign({
        userId: user._id
    }, config.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    )
    const newRefreshTokenHash = crypto.createHash("sha256").update(newRefreshToken).digest("hex");

    session.refreshTokenHash = newRefreshTokenHash;
    await session.save();


    res.cookie("refreshToken", newRefreshToken, {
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
        accessToken: newAccessToken,
    })
}
async function logout(req, res) {
    const refreshToken = req.cookies.refreshToken


    if (!refreshToken) {
        return res.status(400).json({
            message: "Refresh token not found"
        })
    }

    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sessionModel.findOne({
        refreshTokenHash,
        revoked: false
    })

    if (!session) {
        return res.status(400).json({
            message: "invalid refresh token"
        })
    }

    session.revoked = true;
    await session.save();

    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: true,
        sameSite: "strict"
    });


    res.status(200).json({
        message: "Logged out successfully"
    })
}


export default { login, register, rotateToken, logout }