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
  },
  tutorId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'tutors',
      key: 'id'
    }
  }
}, {
  tableName: 'pets',
  timestamps: false
});

export default Pet;
