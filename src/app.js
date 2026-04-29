import express from "express"
import authRouter from "./module/auth/auth.route.js"

const app = express()

app.use(express.json())

app.use('/auth', authRouter)

app.get('/health', (req, res)=> {
    res.status(200).send({
        success : true,
        message : 'Server is running',
        data : null
    })
})

export default app