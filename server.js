import "dotenv/config";
import app from "./src/app.js"
import connectDB from "./src/common/config/db.js";

const PORT = process.env.PORT || 1404

const start = async () => {
    await connectDB() //Error throw hua to rejected promise return ho jayega

    app.listen(PORT, () => {
        console.log(`Server listening at http://127.0.0.1:${PORT}`)
    })
} 

start().catch(error => {
    console.log('Failed to start server : ', error)
    process.exit(1)
})
