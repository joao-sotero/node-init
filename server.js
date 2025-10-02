import express from 'express'; // Importa o framework Express
import dotenv from 'dotenv'; // Importa dotenv para carregar variáveis de ambiente
import sequelize from './data/db.js'; // Importa a instância do Sequelize para conexão com BD
import petRoutes from './routes/pets.js'; // Importa as rotas dos pets
import authRoutes from './routes/auth.js'; // Importa as rotas de autenticação
import { swaggerUi, swaggerSpec } from './swagger.js'; // Importa configurações do Swagger

dotenv.config(); // Carrega variáveis de ambiente do arquivo .env

const app = express(); // Cria uma instância da aplicação Express
app.use(express.json()); // Middleware para parsear JSON no body das requisições

// Rotas
app.use('/auth', authRoutes); // Define que rotas de autenticação ficam no caminho /auth (público)
app.use('/pets', petRoutes); // Define que rotas de pets ficam no caminho /pets (protegido)

// Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec)); // Configura Swagger UI no caminho /api-docs

// Middleware de erro
app.use((err, req, res, next) => { // Middleware global para capturar erros
  console.error(err); // Exibe o erro no console
  res.status(err.status || 500).json({ error: err.message || 'Erro interno' }); // Retorna erro em JSON
});

// Iniciar servidor e sincronizar DB
const PORT = process.env.PORT || 3000; // Define porta do servidor (env ou 3000)
await sequelize.sync(); // Sincroniza modelos com o banco de dados
app.listen(PORT, () => { // Inicia o servidor na porta especificada
  console.log(`Servidor rodando em http://localhost:${PORT}`); // Log de confirmação do servidor
  console.log(`Swagger docs em http://localhost:${PORT}/api-docs`); // Log do endereço da documentação
});
