require('dotenv').config()

const express = require('express')

const app = express()

const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('Tum Tum Tadaon')
})

app.get('/login', (req, res) => {
    res.send('Please Login First')
})

app.get('/youtube', (req, res) => {
    res.send('Welcome to YouTube')
})

app.get('/facebook', (req, res) => {
    res.send('Welcome to Facebook')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})