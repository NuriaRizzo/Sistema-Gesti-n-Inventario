const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const Router = require('./routes/test.routes')

const app = express()

app.use(morgan('dev'))
app.use(cors())

app.use(express.json())

app.use(Router)


app.use((err, req, res, next) =>{
    return res.status(err.status || 500).json({
        message: err.message || "Problemas con el servidor"
    })
})




app.listen(3000)
console.log('Servidor activo...');
