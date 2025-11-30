const mongoose = require('mongoose')
const crypto = require('crypto')

const userSchema = mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['superAdmin', 'admin'], default: 'admin' },
}, { timestamps: true })

userSchema.methods.matchPassword = function (enteredPassword) {
  const [salt, hash] = this.password.split(':')
  const newHash = crypto.pbkdf2Sync(enteredPassword, salt, 1000, 64, 'sha512').toString('hex')
  return hash === newHash
}

userSchema.pre('save', function (next) {
  if (!this.isModified('password')) return next()
  const salt = crypto.randomBytes(16).toString('hex')
  const hash = crypto.pbkdf2Sync(this.password, salt, 1000, 64, 'sha512').toString('hex')
  this.password = `${salt}:${hash}`
  next()
})

module.exports = mongoose.model('User', userSchema)
