import Pet from '../data/models/Pet.js';

class PetService {
  async getAllPets() {
    return await Pet.findAll();
  }

  async getPetById(id) {
    const pet = await Pet.findByPk(id);
    if (!pet) {
      throw new Error('Pet não encontrado');
    }
    return pet;
  }

  async createPet(petData) {
    const { name, type, age } = petData;
    if (!name) {
      throw new Error('Nome é obrigatório');
    }
    return await Pet.create({ name, type, age });
  }

  async updatePet(id, updateData) {
    const pet = await Pet.findByPk(id);
    if (!pet) {
      throw new Error('Pet não encontrado');
    }
    const { name, type, age } = updateData;
    await pet.update({ name, type, age });
    return pet;
  }

  async deletePet(id) {
    const pet = await Pet.findByPk(id);
    if (!pet) {
      throw new Error('Pet não encontrado');
    }
    await pet.destroy();
  }
}

export default new PetService();