import { DataTypes } from 'sequelize';
import sequelize from '../configs/db.js';

const Review = sequelize.define("Review", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    rating: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
    comment: { type: DataTypes.TEXT },
    reviewedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { 
    timestamps: true,
    indexes: [ { unique: true, fields: ['userId', 'courseId'] } ] // Prevent duplicate reviews natively
});

export default Review;