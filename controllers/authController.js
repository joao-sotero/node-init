import authService from '../services/authService.js';

class AuthController {
  async generateToken(req, res, next) {
    try {
      const result = await authService.generateAuthToken();
      res.json(result);
    } catch (err) {
      next(err);
    }
  }
}

export default new AuthController();