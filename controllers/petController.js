import petService from '../services/petService.js';

class PetController {
  async getAllPets(req, res, next) {
    try {
      const pets = await petService.getAllPets();
      res.json(pets);
    } catch (err) {
      next(err);
    }
  }

  async getPetById(req, res, next) {
    try {
      const pet = await petService.getPetById(req.params.id);
      res.json(pet);
    } catch (err) {
      if (err.message === 'Pet não encontrado') {
        return res.status(404).json({ error: err.message });
      }
      next(err);
    }
  }

  async createPet(req, res, next) {
    try {
      const newPet = await petService.createPet(req.body);
      res.status(201).json(newPet);
    } catch (err) {
      if (err.message === 'Nome é obrigatório') {
        return res.status(400).json({ error: err.message });
      }
      next(err);
    }
  }

  async updatePet(req, res, next) {
    try {
      const updatedPet = await petService.updatePet(req.params.id, req.body);
      res.json(updatedPet);
    } catch (err) {
      if (err.message === 'Pet não encontrado') {
        return res.status(404).json({ error: err.message });
      }
      next(err);
    }
  }

  async deletePet(req, res, next) {
    try {
      await petService.deletePet(req.params.id);
      res.status(204).send();
    } catch (err) {
      if (err.message === 'Pet não encontrado') {
        return res.status(404).json({ error: err.message });
      }
      next(err);
    }
  }
}

export default new PetController();