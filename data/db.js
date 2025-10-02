import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false
});

try {
  await sequelize.authenticate();
  console.log('Conexão com o banco estabelecida com sucesso!');
} catch (err) {
  console.error('Não foi possível conectar ao banco:', err);
}

export default sequelize;
