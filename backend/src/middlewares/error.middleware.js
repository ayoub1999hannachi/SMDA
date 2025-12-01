export default function(err, req, res, next) {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(err.status || 500).json({ ok:false, error: err.message || 'Internal error' });
}
