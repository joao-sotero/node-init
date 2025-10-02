import jwt from 'jsonwebtoken';

class AuthService {
  constructor() {
    this.JWT_SECRET = process.env.JWT_SECRET || 'sua-chave-secreta-super-segura';
  }

  generateAuthToken() {
    const payload = {
      userId: 'anonymous',
      role: 'user',
      iat: Math.floor(Date.now() / 1000)
    };

    const token = jwt.sign(payload, this.JWT_SECRET, { 
      expiresIn: '1h',
      issuer: 'petshop-api'
    });
    
    return {
      token,
      expiresIn: '1h',
      message: 'Token gerado com sucesso. Use este token no header Authorization: Bearer <token>'
    };
  }
}

export default new AuthService();