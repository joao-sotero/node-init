import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Pet = sequelize.define('Pet', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  type: {
    type: DataTypes.STRING
  },
  age: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'pets',
  timestamps: false
});

export default Pet;
