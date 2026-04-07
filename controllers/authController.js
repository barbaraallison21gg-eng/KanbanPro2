const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user'); 

// 1. FUNCIÓN DE REGISTRO
exports.register = async (req, res) => {
    try {
        const { email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            email,
            password: hashedPassword
        });
        return res.status(201).json({ message: "Usuario creado", userId: newUser.id });
    } catch (error) {
        return res.status(500).json({ error: "Error al registrar" });
    }
};

// 2. FUNCIÓN DE LOGIN (¡Esta es la que falta y por eso falla!)
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });
        
        if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ error: "Clave incorrecta" });

      const token = jwt.sign({ id: user.id }, 'secret_key', { expiresIn: '1h' });
        return res.json({ message: "Login exitoso", token });
    } catch (error) {
        return res.status(500).json({ error: "Error en el login" });
    }
};