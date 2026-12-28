module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store')
  res.json({ country: req.headers['x-vercel-ip-country'] || null })
}
