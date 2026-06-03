import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(
  process.env.DB_NAME || 'lms', 
  process.env.DB_USER || 'root', 
  process.env.DB_PASS || '', 
  {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    dialect: 'mysql',
    logging: false
  }
);

export const connectDb = async () => {
    try {
        await sequelize.authenticate();
        console.log("MySQL DB connected");
    } catch (error) {
        console.error("MySQL DB connection error:", error);
    }
};

export default sequelize;
