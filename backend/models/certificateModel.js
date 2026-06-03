import { DataTypes } from 'sequelize';
import sequelize from '../configs/db.js';
import User from './userModel.js';
import Course from './courseModel.js';

const Certificate = sequelize.define(
  'Certificate',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: 'id',
      },
    },

    courseId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Course,
        key: 'id',
      },
    },

    certificateCode: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    issuedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    // Simple flag for future extension (revocation, etc.)
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'ISSUED',
    },
  },
  {
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['userId', 'courseId'],
      },
    ],
  }
);

export default Certificate;

