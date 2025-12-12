const express = require('express')
const morgan = require('morgan')
const mongoose = require('mongoose')
const path = require('path')

const transactionRoutes = require('./routes/transactionRoutes')
const bugetRoutes = require('./routes/bugetRoutes')

const app = express()
const port = 3000;

app.use(morgan('dev'))

app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'view'))

app.use('/transactions', transactionRoutes)
app.use('/bugets', bugetRoutes)

app.get('/', (req, res) => {
    res.render('index')
})

mongoose.connect('mongodb://localhost:27017/eksamensopgave');

app.listen(port, () => {
    console.log(`server kører på http://localhost:${port}`);
});