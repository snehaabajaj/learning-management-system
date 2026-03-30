import { DataTypes } from 'sequelize';
import sequelize from '../configs/db.js';

const Course = sequelize.define("Course", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    subTitle: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    category: { type: DataTypes.STRING, allowNull: false },
    level: { type: DataTypes.ENUM('Beginner','Intermediate','Advanced') },
    price: { type: DataTypes.FLOAT },
    thumbnail: { type: DataTypes.STRING },
    isPublished: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { 
    timestamps: true,
    indexes: [
        { type: "FULLTEXT", fields: ["title", "description"] }
    ]
});

export default Course;