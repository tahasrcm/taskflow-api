// Tanımlı olmayan bir rotaya istek geldiğinde 404 döner
function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Endpoint bulunamadı: ${req.method} ${req.originalUrl}`,
  });
}

// Uygulamadaki tüm hataları tek noktadan yakalar
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  // Bozuk JSON gövdesi gönderildiğinde express.json() bu hatayı fırlatır
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Geçersiz JSON formatı.' });
  }

  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Sunucu hatası.',
  });
}

module.exports = { notFound, errorHandler };
