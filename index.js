import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import linkRouter from './routes/link.routes.js'

dotenv.config()
const app = express()
const port = 8001

app.use(express.json())

app.get('/', (req, res) => {
  res.send('API is running...')
})

connectDB()
app.use('/api', linkRouter)

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})
