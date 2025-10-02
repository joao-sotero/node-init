import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Petshop API',
      version: '1.0.0',
      description: 'API de exemplo para o curso de Node.js com Express e Sequelize',
    },
    servers: [
      { url: 'http://localhost:3000' }
    ],
  },
  apis: ['./routes/*.js'], // onde os comentários Swagger estarão
};

const swaggerSpec = swaggerJsdoc(options);

export { swaggerUi, swaggerSpec };
