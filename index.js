const express = require('express')
const { default: mongoose } = require('mongoose')
const dotenv = require('dotenv').config()
const app = express()
const port = 3000

app.use(express.json())
mongoose.connect(process.env.MONGO_URL).then(()=>(
    console.log("Connected to MongoDB")
)).catch((err) => {
    console.log("Error connecting to MongoDB:", err)
})

const AuthRoutes = require('./routes/authRoutes')

app.use('/api/v2/auth', AuthRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
