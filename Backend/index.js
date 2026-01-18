const express = require('express')
const rootRouter = require("./routes/index.js")
const cors = require('cors')
const { ConnectDB } = require("./db")

const app = express()

app.use(express.json())
app.use(cors())

app.use("/api/v1", rootRouter)

ConnectDB().catch(err => {
    console.error("Database connection failed:", err)
    process.exit(1)
})

app.listen(3000)
console.log("server running on port 3000")