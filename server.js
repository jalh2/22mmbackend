require('dotenv').config()
const express = require('express')
const cors = require('cors')
const session = require('express-session')
const MongoStore = require('connect-mongo')
const connectDB = require('./config')
const { notFound, errorHandler } = require('./middleware/errorMiddleware')

// Route Imports
const userRoutes = require('./routes/userRoutes')
const homeRoutes = require('./routes/homeRoutes')
const aboutRoutes = require('./routes/aboutRoutes')
const newsRoutes = require('./routes/newsRoutes')
const workshopRoutes = require('./routes/workshopRoutes')
const outreachRoutes = require('./routes/outreachRoutes')
const teamRoutes = require('./routes/teamRoutes')
const galleryRoutes = require('./routes/galleryRoutes')
const donateRoutes = require('./routes/donateRoutes')
const contactRoutes = require('./routes/contactRoutes')
const imageRoutes = require('./routes/imageRoutes')

connectDB()

const app = express()

// Request Logging Middleware - Place at the very top
app.use((req, res, next) => {
  console.log(`[Server] ${req.method} ${req.url}`);
  next();
});

app.use(
  cors({
    origin(origin, callback) {
      return callback(null, true)
    },
    credentials: true,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS']
  })
)

app.set('trust proxy', 1)
app.use(express.json({ limit: '100mb' }))
app.use(express.urlencoded({ extended: true, limit: '100mb' }))

const sessionSecret = process.env.SESSION_SECRET || 'default_secret'
app.use(session({
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI, collectionName: 'sessions' }),
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
  }
}))

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: '26Minutes Ministry Backend API' })
})

// API Routes
app.use('/api/users', userRoutes)
app.use('/api/home', homeRoutes)
app.use('/api/about', aboutRoutes)
app.use('/api/news', newsRoutes)
app.use('/api/workshops', workshopRoutes)
app.use('/api/outreach', outreachRoutes)
app.use('/api/team', teamRoutes)
app.use('/api/gallery', galleryRoutes)
app.use('/api/donate', donateRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/images', imageRoutes)

app.use(notFound)
app.use(errorHandler)

const port = process.env.PORT || 5000
app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
