const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: `Rota ${req.originalUrl} não encontrada`
    }
  });
};

module.exports = { notFound };