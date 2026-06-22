const express = require('express')
const cors = require('cors')
const path = require('path')
const healthRoutes = require('./routes/health')
const authRoutes = require('./routes/auth')
const onibusRoutes = require('./routes/onibus')
const viagensRoutes = require('./routes/viagens')
const publicoRoutes = require('./routes/publico')
const reservasRoutes = require('./routes/reservas')

const app = express()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

app.use('/', healthRoutes)
app.use('/auth', authRoutes)
app.use('/onibus', onibusRoutes)
app.use('/viagens', viagensRoutes)
app.use('/publico', publicoRoutes)
app.use('/reservas', reservasRoutes)

module.exports = app
