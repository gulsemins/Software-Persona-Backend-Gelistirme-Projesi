const logger = (req, res, next) => {
  const baslangic = Date.now();

  res.on('finish', () => {
    const sure  = Date.now() - baslangic;
    const renk  = res.statusCode < 400 ? '\x1b[32m' : '\x1b[31m';
    const sifir = '\x1b[0m';
    const zaman = new Date().toISOString();

    console.log(
      `[${zaman}]`,
      `${renk}[${res.statusCode}]${sifir}`,
      `${req.method.padEnd(7)} ${req.originalUrl.padEnd(30)}`,
      `${sure}ms`
    );
  });

  next();
};

module.exports = logger;