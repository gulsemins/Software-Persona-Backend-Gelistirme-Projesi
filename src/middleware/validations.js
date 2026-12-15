const validation = (requireAllFields  = true) =>(req, res, next) => {
   const {ad, yonetmen, yil, puan, tur} = req.body|| {};
   const hatalar = [];
   
   if (!requireAllFields  && Object.keys(req.body || {}).length === 0) {
    return res.status(400).json({
        basarili: false,
        hatalar: ['En az bir alan gönderilmelidir']
    });
}

  if(requireAllFields  || ad !== undefined) {
    if(!ad || typeof ad !== 'string' || !ad.trim()) {
      hatalar.push('Film adı zorunlu ve metin olmalıdır');
    }
  }
  if (requireAllFields  || yonetmen !== undefined) {
        if (typeof yonetmen !== 'string' || !yonetmen.trim())
             hatalar.push('yonetmen zorunlu ve metin olmalı');
    }
    if (requireAllFields  || yil !== undefined) {
        if (!Number.isInteger(yil) || yil < 1888 || yil > new Date().getFullYear() + 5) {
            hatalar.push('yil geçerli bir tam sayı olmalı');
        }
    }
    if (requireAllFields  || puan !== undefined) {
        if (typeof puan !== 'number' || puan < 0 || puan > 10) {
            hatalar.push('puan 0 ile 10 arasında bir sayı olmalı');
        }
    }
    if (requireAllFields  || tur !== undefined) {
        if (typeof tur !== 'string' || !tur.trim()) hatalar.push('tür zorunlu ve metin olmalı');
    }

    if (hatalar.length > 0) {
        return res.status(400).json({ basarili: false, hatalar });
    }
   next();
};

module.exports = validation;