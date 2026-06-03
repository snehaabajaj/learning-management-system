import { User, Course } from "../models/index.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

const sanitizeUser = (user) => {
    if (!user) return null;
    const userResponse = typeof user.toJSON === 'function' ? user.toJSON() : { ...user };
    delete userResponse.password;
    return userResponse;
};

export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.userId, {
            attributes: { exclude: ['password'] },
            include: [{ model: Course, as: 'enrolledCourses' }]
        });
        if (!user) {
            return res.status(400).json({ message: "user does not found" });
        }
        return res.status(200).json(user);
    } catch (error) {
        console.error(error);
        return res.status(400).json({ message: "get current user error" });
    }
}

export const UpdateProfile = async (req, res) => {
    try {
        const userId = req.userId;
        const { name, description } = req.body;
        
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        let updateData = {};
        if (name) updateData.name = name;
        if (description) updateData.description = description;

        if (req.file) {
            const secureUrl = await uploadOnCloudinary(req.file.path);
            if (secureUrl) updateData.photoUrl = secureUrl;
        }
        
        await user.update(updateData);
        
        return res.status(200).json(sanitizeUser(user));
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: `Update Profile Error ${error}` });
    }
}

export const getEnrolledCourses = async (req, res) => {
    try {
        const user = await User.findByPk(req.userId, {
            include: [{ model: Course, as: "enrolledCourses" }]
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user.enrolledCourses);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to fetch enrolled courses" });
    }
};

export const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.userId, {
            attributes: { exclude: ['password'] }
        });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json(user);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error fetching user by ID" });
    }
};
