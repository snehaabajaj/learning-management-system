import { genToken } from "../configs/token.js"
import validator from "validator"

import bcrypt from "bcryptjs"
import User from "../models/userModel.js"
import { OAuth2Client } from 'google-auth-library'

const sanitizeUser = (user) => {
    if (!user) return null
    const userResponse = typeof user.toJSON === 'function' ? user.toJSON() : { ...user }
    delete userResponse.password
    return userResponse
}

export const signUp = async (req, res) => {
    try {
        let { name, email, password, role } = req.body
        let validRole = ["student", "educator"].includes(role) ? role : "student"
        let existUser = await User.findOne({ where: { email } })
        if (existUser) {
            return res.status(400).json({ message: "email already exist" })
        }
        if (!validator.isEmail(email)) {
            return res.status(400).json({ message: "Please enter valid Email" })
        }
        if (password.length < 8) {
            return res.status(400).json({ message: "Please enter a Strong Password" })
        }

        let hashPassword = await bcrypt.hash(password, 10)
        let user = await User.create({
            name,
            email,
            password: hashPassword,
            role: validRole,
        })
        let token = await genToken(user.id)
        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        }
        res.cookie("token", token, cookieOptions)

        return res.status(201).json(sanitizeUser(user))
    } catch (error) {
        console.log("signUp error")
        return res.status(500).json({ message: `signUp Error ${error}` })
    }
}

export const login = async (req, res) => {
    try {
        let { email, password } = req.body
        let user = await User.findOne({ where: { email } })
        if (!user) {
            return res.status(400).json({ message: "user does not exist" })
        }
        let isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "incorrect Password" })
        }
        let token = await genToken(user.id)
        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        }
        res.cookie("token", token, cookieOptions)

        return res.status(200).json(sanitizeUser(user))
    } catch (error) {
        console.log("login error")
        return res.status(500).json({ message: `login Error ${error}` })
    }
}

export const logOut = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
        })
        return res.status(200).json({ message: "logOut Successfully" })
    } catch (error) {
        return res.status(500).json({ message: `logout Error ${error}` })
    }
}

export const googleAuth = async (req, res) => {
    try {
        const { id_token } = req.body
        if (!id_token) return res.status(400).json({ message: "id_token missing" })

        const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)
        const ticket = await client.verifyIdToken({ idToken: id_token, audience: process.env.GOOGLE_CLIENT_ID })
        const payload = ticket.getPayload()
        const { email, name, picture, sub } = payload || {}
        if (!email) return res.status(400).json({ message: "Google account has no email" })

        let user = await User.findOne({ where: { email } })
        if (!user) {
            const hashPassword = await bcrypt.hash(Date.now().toString(), 10)
            user = await User.create({ name, email, password: hashPassword, role: "student", isGoogle: true, googleId: sub, photoUrl: picture })
        } else {
            let changed = false
            if (!user.isGoogle) { user.isGoogle = true; changed = true }
            if (!user.googleId && sub) { user.googleId = sub; changed = true }
            if (!user.photoUrl && picture) { user.photoUrl = picture; changed = true }
            if (changed) await user.save()
        }

        const token = await genToken(user.id)
        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        }
        res.cookie("token", token, cookieOptions)
        return res.status(200).json(sanitizeUser(user))
    } catch (error) {
        console.log("googleAuth error", error)
        return res.status(500).json({ message: `Google auth error ${error}` })
    }
}

export const linkGoogle = async (req, res) => {
    try {
        const { id_token } = req.body
        if (!id_token) return res.status(400).json({ message: "id_token missing" })

        const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)
        const ticket = await client.verifyIdToken({ idToken: id_token, audience: process.env.GOOGLE_CLIENT_ID })
        const payload = ticket.getPayload()
        const { email, sub, picture } = payload || {}
        if (!email) return res.status(400).json({ message: "Google account has no email" })

        const currentUserId = req.userId
        if (!currentUserId) return res.status(401).json({ message: "Not authenticated" })

        const user = await User.findByPk(currentUserId)
        if (!user) return res.status(404).json({ message: "User not found" })

        if (user.email !== email) {
            return res.status(400).json({ message: "Google email does not match your account email. Please use the same Google account or update your account email first." })
        }

        const other = await User.findOne({ where: { googleId: sub } })
        if (other && other.id.toString() !== user.id.toString()) {
            return res.status(400).json({ message: "This Google account is already linked with another user." })
        }

        user.isGoogle = true
        user.googleId = sub
        if (picture) user.photoUrl = user.photoUrl || picture
        await user.save()

        return res.status(200).json(sanitizeUser(user))
    } catch (error) {
        console.log("linkGoogle error", error)
        return res.status(500).json({ message: `link Google error ${error}` })
    }
}
