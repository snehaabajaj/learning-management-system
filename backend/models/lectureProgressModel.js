import { DataTypes } from 'sequelize';
import sequelize from '../configs/db.js';
import Course from './courseModel.js';
import Lecture from './lectureModel.js';
import User from './userModel.js';

const LectureProgress = sequelize.define(
  'LectureProgress',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: 'id'
      }
    },

    courseId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Course,
        key: 'id'
      }
    },

    lectureId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Lecture,
        key: 'id'
      }
    },

    isCompleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    completedAt: {
      type: DataTypes.DATE
    }
  },
  {
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['userId', 'lectureId']
      }
    ]
  }
);

export default LectureProgress;

