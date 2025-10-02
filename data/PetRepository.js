import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

// Para resolver o caminho do arquivo no ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class PetRepository {
  constructor() {
    this.filePath = path.join(__dirname, '..', 'data', 'pets.json');
  }

  // Ler dados do arquivo JSON
  async readData() {
    try {
      const data = await fs.readFile(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      // Se arquivo não existir, criar com estrutura inicial
      const initialData = { pets: [], nextId: 1 };
      await this.writeData(initialData);
      return initialData;
    }
  }

  // Escrever dados no arquivo JSON
  async writeData(data) {
    await fs.writeFile(this.filePath, JSON.stringify(data, null, 2), 'utf8');
  }

  // Buscar todos os pets
  async findAll() {
    const data = await this.readData();
    return data.pets;
  }

  // Buscar pet por ID
  async findById(id) {
    const data = await this.readData();
    return data.pets.find(pet => pet.id === parseInt(id));
  }

  // Criar novo pet
  async create(petData) {
    const data = await this.readData();
    
    const newPet = {
      id: data.nextId,
      name: petData.name,
      type: petData.type || null,
      age: petData.age || null
    };

    data.pets.push(newPet);
    data.nextId += 1;
    
    await this.writeData(data);
    return newPet;
  }

  // Atualizar pet existente
  async update(id, petData) {
    const data = await this.readData();
    const petIndex = data.pets.findIndex(pet => pet.id === parseInt(id));
    
    if (petIndex === -1) {
      return null;
    }

    // Atualizar apenas campos fornecidos
    const updatedPet = {
      ...data.pets[petIndex],
      ...(petData.name !== undefined && { name: petData.name }),
      ...(petData.type !== undefined && { type: petData.type }),
      ...(petData.age !== undefined && { age: petData.age })
    };

    data.pets[petIndex] = updatedPet;
    await this.writeData(data);
    return updatedPet;
  }

  // Deletar pet
  async delete(id) {
    const data = await this.readData();
    const petIndex = data.pets.findIndex(pet => pet.id === parseInt(id));
    
    if (petIndex === -1) {
      return null;
    }

    const deletedPet = data.pets[petIndex];
    data.pets.splice(petIndex, 1);
    await this.writeData(data);
    return deletedPet;
  }
}

export default new PetRepository();