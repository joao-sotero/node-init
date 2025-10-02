import jwt from 'jsonwebtoken';

// Chave secreta para verificar o JWT (deve ser a mesma usada para assinar)
const JWT_SECRET = process.env.JWT_SECRET || 'sua-chave-secreta-super-segura';

/**
 * Middleware para validar token JWT
 * Verifica se o token está presente e é válido
 */
export const authenticateToken = (req, res, next) => {
  // Pega o token do header Authorization
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  // Se não há token, retorna erro 401
  if (!token) {
    return res.status(401).json({ 
      error: 'Token de acesso requerido. Use POST /auth para obter um token.' 
    });
  }

  // Verifica se o token é válido
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      // Token inválido ou expirado
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({ 
          error: 'Token expirado. Use POST /auth para obter um novo token.' 
        });
      }
      
      return res.status(403).json({ 
        error: 'Token inválido.' 
      });
    }

    // Token válido, adiciona informações do usuário à requisição
    req.user = user;
    next();
  });
};