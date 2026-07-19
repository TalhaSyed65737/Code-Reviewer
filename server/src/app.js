const express = require('express')
const aiRoutes = require('./routes/aiRoutes')
const cors = require("cors");

const app = express()

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.use(express.json())
app.use(express.urlencoded({ extended: true }));



app.use('/ai', aiRoutes)



module.exports = app