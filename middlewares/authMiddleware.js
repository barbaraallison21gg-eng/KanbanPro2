const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    // 1. Obtener el token del header 'Authorization'
    // El formato suele ser: "Bearer <token>"
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    // 2. Si no hay token, denegar el acceso (Error 401)
    if (!token) {
        return res.status(401).json({ error: "Acceso denegado. No se encontró un token." });
    }

    try {
        // 3. Verificar si el token es válido usando tu clave secreta
        // IMPORTANTE: Usa la misma clave que usaste en el login
      const verified = jwt.verify(token, 'secret_key');

        // 4. Guardar los datos del usuario verificado en el objeto 'req'
        // Esto permite que las rutas siguientes sepan QUIÉN está haciendo la petición
        req.user = verified;

        // 5. ¡Todo bien! Pasar al siguiente paso (el controlador de la ruta)
        next();
    } catch (error) {
        // Si el token expiró o es falso (Error 403)
        res.status(403).json({ error: "Token inválido o expirado." });
    }
};

module.exports = authMiddleware;