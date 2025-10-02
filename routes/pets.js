import express from 'express';
import PetRepository from '../data/PetRepository.js';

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
    const pets = await PetRepository.findAll();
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
    const pet = await PetRepository.findById(req.params.id);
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
    const { name, type, age } = req.body;
    if (!name) return res.status(400).json({ error: 'Nome é obrigatório' });
    const newPet = await PetRepository.create({ name, type, age });
    res.status(201).json(newPet);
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
    const { name, type, age } = req.body;
    const updatedPet = await PetRepository.update(req.params.id, { name, type, age });
    if (!updatedPet) return res.status(404).json({ error: 'Pet não encontrado' });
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
    const deletedPet = await PetRepository.delete(req.params.id);
    if (!deletedPet) return res.status(404).json({ error: 'Pet não encontrado' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
