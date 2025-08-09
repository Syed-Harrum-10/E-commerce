const express = require('express')
const app = express()
const PORT = 5000
const route = require('./routes/auth')


app.use("/", route)


app.listen(PORT, ()=>{
    console.log(`Server is runing at ${PORT}`)
})