import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Tutor = sequelize.define('Tutor', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isEmail: true
    }
  },
  phone: {
    type: DataTypes.STRING
  },
  address: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'tutors',
  timestamps: false
});

export default Tutor;