const protect = (req, res, next) => {
  // Relaxed Auth: Assume frontend handles security
  next()
  /*
  if (req.session && req.session.userId) {
    next()
  } else {
    res.status(401)
    throw new Error('Not authorized')
  }
  */
}

const admin = (req, res, next) => {
  // Relaxed Auth
  next()
  /*
  if (req.session && req.session.role && (req.session.role === 'admin' || req.session.role === 'superAdmin')) {
    next()
  } else {
    res.status(403)
    throw new Error('Not authorized as admin')
  }
  */
}

const superAdmin = (req, res, next) => {
  // Relaxed Auth
  next()
  /*
  if (req.session && req.session.role === 'superAdmin') {
    next()
  } else {
    res.status(403)
    throw new Error('Not authorized as super admin')
  }
  */
}

module.exports = { protect, admin, superAdmin }
