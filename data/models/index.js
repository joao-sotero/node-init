import Pet from './Pet.js';
import Tutor from './Tutor.js';

// Relacionamento um-para-um: Um Pet pertence a um Tutor
Pet.belongsTo(Tutor, {
  foreignKey: 'tutorId',
  as: 'tutor'
});

// Relacionamento um-para-um: Um Tutor tem um Pet
Tutor.hasOne(Pet, {
  foreignKey: 'tutorId',
  as: 'pet'
});

export { Pet, Tutor };