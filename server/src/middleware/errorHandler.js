export function notFound(req, res) {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
}

export function errorHandler(err, req, res, _next) {
  console.error('[error]', err.stack || err.message);

  // Handle JSON body-too-large
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request body too large (max 10kb)' });
  }

  res.status(500).json({ error: 'An unexpected error occurred. Please try again later.' });
}

