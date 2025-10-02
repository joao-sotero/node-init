import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Chave secreta para assinar o JWT (em produção deve estar no .env)
const JWT_SECRET = process.env.JWT_SECRET || 'sua-chave-secreta-super-segura';

/**
 * @swagger
 * components:
 *   schemas:
 *     AuthResponse:
 *       type: object
 *       properties:
 *         token:
 *           type: string
 *           description: Token JWT para autenticacao
 *         expiresIn:
 *           type: string
 *           description: Tempo de expiracao do token
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

/**
 * @swagger
 * /auth:
 *   post:
 *     summary: Gera um token JWT para autenticacao
 *     tags: [Auth]
 *     description: Endpoint publico que gera um JWT valido sem necessidade de credenciais
 *     responses:
 *       200:
 *         description: Token JWT gerado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
router.post('/', async (req, res, next) => {
  try {
    // Payload do token (pode incluir informações do usuário se necessário)
    const payload = {
      userId: 'anonymous', // Usuário anônimo
      role: 'user',
      iat: Math.floor(Date.now() / 1000) // Issued at
    };

    // Gera o token JWT com expiração de 1 hora
    const token = jwt.sign(payload, JWT_SECRET, { 
      expiresIn: '1h',
      issuer: 'petshop-api'
    });

    res.json({
      token,
      expiresIn: '1h',
      message: 'Token gerado com sucesso. Use este token no header Authorization: Bearer <token>'
    });
  } catch (err) {
    next(err);
  }
});

export default router;