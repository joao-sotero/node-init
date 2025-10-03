import express from 'express';
import { Pet, Tutor } from '../data/models/index.js';

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Pet:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         id:
 *           type: integer
 *           description: ID unico do pet
 *         name:
 *           type: string
 *           description: Nome do pet
 *         type:
 *           type: string
 *           description: Tipo do pet (cao, gato)
 *         age:
 *           type: integer
 *           description: Idade do pet em anos
 *         tutorId:
 *           type: integer
 *           description: ID do tutor do pet
 *         tutor:
 *           $ref: '#/components/schemas/Tutor'
 *     Tutor:
 *       type: object
 *       required:
 *         - name
 *         - email
 *       properties:
 *         id:
 *           type: integer
 *           description: ID unico do tutor
 *         name:
 *           type: string
 *           description: Nome do tutor
 *         email:
 *           type: string
 *           format: email
 *           description: Email do tutor
 *         phone:
 *           type: string
 *           description: Telefone do tutor
 *         address:
 *           type: string
 *           description: Endereço do tutor
 *     Error:
 *       type: object
 *       properties:
 *         error:
 *           type: string
 *           description: Mensagem de erro
 */

/**
 * @swagger
 * /pets:
 *   get:
 *     summary: Lista todos os pets
 *     tags: [Pets]
 *     description: Retorna uma lista com todos os pets cadastrados
 *     responses:
 *       200:
 *         description: Lista de pets retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Pet'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/', async (req, res, next) => {
  try {
    const pets = await Pet.findAll({
      include: [{
        model: Tutor,
        as: 'tutor'
      }]
    });
    res.json(pets);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /pets/{id}:
 *   get:
 *     summary: Busca um pet pelo ID
 *     tags: [Pets]
 *     description: Retorna um pet especifico baseado no ID fornecido
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID único do pet
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pet encontrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pet'
 *       404:
 *         description: Pet nao encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:id', async (req, res, next) => {
  try {
    const pet = await Pet.findByPk(req.params.id, {
      include: [{
        model: Tutor,
        as: 'tutor'
      }]
    });
    if (!pet) return res.status(404).json({ error: 'Pet não encontrado' });
    res.json(pet);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /pets:
 *   post:
 *     summary: Cria um novo pet
 *     tags: [Pets]
 *     description: Cadastra um novo pet no sistema
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - tutor
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nome do pet (obrigatorio)
 *               type:
 *                 type: string
 *                 description: Tipo do pet
 *               age:
 *                 type: integer
 *                 description: Idade do pet em anos
 *               tutor:
 *                 type: object
 *                 required:
 *                   - name
 *                   - email
 *                 properties:
 *                   name:
 *                     type: string
 *                     description: Nome do tutor
 *                   email:
 *                     type: string
 *                     format: email
 *                     description: Email do tutor
 *                   phone:
 *                     type: string
 *                     description: Telefone do tutor
 *                   address:
 *                     type: string
 *                     description: Endereço do tutor
 *     responses:
 *       201:
 *         description: Pet criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pet'
 *       400:
 *         description: Dados invalidos (nome eh obrigatorio)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', async (req, res, next) => {
  try {
    const { name, type, age, tutor } = req.body;
    
    if (!name) return res.status(400).json({ error: 'Nome do pet é obrigatório' });
    if (!tutor || !tutor.name || !tutor.email) {
      return res.status(400).json({ error: 'Dados do tutor são obrigatórios (nome e email)' });
    }
    
    // Criar o tutor primeiro
    const newTutor = await Tutor.create({
      name: tutor.name,
      email: tutor.email,
      phone: tutor.phone,
      address: tutor.address
    });
    
    // Criar o pet com o ID do tutor
    const newPet = await Pet.create({ 
      name, 
      type, 
      age, 
      tutorId: newTutor.id 
    });
    
    // Buscar o pet com os dados do tutor para retornar
    const petWithTutor = await Pet.findByPk(newPet.id, {
      include: [{
        model: Tutor,
        as: 'tutor'
      }]
    });
    
    res.status(201).json(petWithTutor);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /pets/{id}:
 *   put:
 *     summary: Atualiza um pet existente
 *     tags: [Pets]
 *     description: Atualiza os dados de um pet especifico
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID unico do pet a ser atualizado
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nome do pet
 *               type:
 *                 type: string
 *                 description: Tipo do pet
 *               age:
 *                 type: integer
 *                 description: Idade do pet em anos
 *     responses:
 *       200:
 *         description: Pet atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pet'
 *       404:
 *         description: Pet nao encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', async (req, res, next) => {
  try {
    const pet = await Pet.findByPk(req.params.id, {
      include: [{
        model: Tutor,
        as: 'tutor'
      }]
    });
    if (!pet) return res.status(404).json({ error: 'Pet não encontrado' });
    const { name, type, age } = req.body;
    await pet.update({ name, type, age });
    
    // Buscar novamente para garantir que retorna com os dados do tutor atualizados
    const updatedPet = await Pet.findByPk(req.params.id, {
      include: [{
        model: Tutor,
        as: 'tutor'
      }]
    });
    
    res.json(updatedPet);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /pets/{id}:
 *   delete:
 *     summary: Remove um pet
 *     tags: [Pets]
 *     description: Remove um pet especifico do sistema
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID unico do pet a ser removido
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Pet removido com sucesso (sem conteudo)
 *       404:
 *         description: Pet nao encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const pet = await Pet.findByPk(req.params.id);
    if (!pet) return res.status(404).json({ error: 'Pet não encontrado' });
    await pet.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /pets/{id}/pet-data:
 *   patch:
 *     summary: Atualiza apenas os dados do pet
 *     tags: [Pets]
 *     description: Atualiza somente as informações específicas do pet (nome, tipo, idade)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID único do pet a ser atualizado
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nome do pet
 *               type:
 *                 type: string
 *                 description: Tipo do pet
 *               age:
 *                 type: integer
 *                 description: Idade do pet em anos
 *     responses:
 *       200:
 *         description: Dados do pet atualizados com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pet'
 *       404:
 *         description: Pet não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.patch('/:id/pet-data', async (req, res, next) => {
  try {
    const pet = await Pet.findByPk(req.params.id, {
      include: [{
        model: Tutor,
        as: 'tutor'
      }]
    });
    if (!pet) return res.status(404).json({ error: 'Pet não encontrado' });
    
    const { name, type, age } = req.body;
    await pet.update({ name, type, age });
    
    // Buscar novamente para garantir que retorna com os dados atualizados
    const updatedPet = await Pet.findByPk(req.params.id, {
      include: [{
        model: Tutor,
        as: 'tutor'
      }]
    });
    
    res.json(updatedPet);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /pets/{id}/tutor-data:
 *   patch:
 *     summary: Atualiza apenas os dados do tutor
 *     tags: [Pets]
 *     description: Atualiza somente as informações do tutor do pet
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID único do pet cujo tutor será atualizado
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nome do tutor
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Email do tutor
 *               phone:
 *                 type: string
 *                 description: Telefone do tutor
 *               address:
 *                 type: string
 *                 description: Endereço do tutor
 *     responses:
 *       200:
 *         description: Dados do tutor atualizados com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pet'
 *       404:
 *         description: Pet não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.patch('/:id/tutor-data', async (req, res, next) => {
  try {
    const pet = await Pet.findByPk(req.params.id, {
      include: [{
        model: Tutor,
        as: 'tutor'
      }]
    });
    if (!pet) return res.status(404).json({ error: 'Pet não encontrado' });
    
    const { name, email, phone, address } = req.body;
    await pet.tutor.update({ name, email, phone, address });
    
    // Buscar novamente para garantir que retorna com os dados atualizados
    const updatedPet = await Pet.findByPk(req.params.id, {
      include: [{
        model: Tutor,
        as: 'tutor'
      }]
    });
    
    res.json(updatedPet);
  } catch (err) {
    next(err);
  }
});

export default router;
