import "dotenv/config"
import app from "./app.js"
import { sequelize } from "./models/index.js"

const port = process.env.PORT || 8000

app.listen(port, async () => {
    console.log("Server Started on port", port)
    try {
        await sequelize.authenticate()
        console.log("SQL Database Authenticated")

        await sequelize.sync()
        console.log("SQL Database schemas synchronized")
    } catch (e) {
        console.error("SQL Connection Error", e)
    }
})
