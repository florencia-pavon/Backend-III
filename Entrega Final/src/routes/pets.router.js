import { Router } from 'express';
import petsController from '../controllers/pets.controller.js';
import uploader from '../utils/uploader.js';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Pet:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: ID autogenerado por MongoDB.
 *         name:
 *           type: string
 *           description: Nombre de la mascota.
 *         specie:
 *           type: string
 *           description: Especie de la mascota.
 *         birthDate:
 *           type: string
 *           format: date
 *           description: Fecha de nacimiento de la mascota.
 *         adopted:
 *           type: boolean
 *           description: Estado de adopción.
 *         owner:
 *           type: string
 *           description: ID del dueño (referencia a User).
 *         image:
 *           type: string
 *           description: URL o path a la imagen de la mascota.
 *       example:
 *         _id: 60f1b2c3d4e5f6a7b8c9d0b2
 *         name: Bobby
 *         specie: perro
 *         birthDate: 2020-01-15T00:00:00.000Z
 *         adopted: false
 *         owner: null
 *         image: /images/bobby.jpg
 */

/**
 * @swagger
 * tags:
 *   - name: Pets
 *     description: API para la gestión de mascotas.
 */

/**
 * @swagger
 * /api/pets:
 *   get:
 *     summary: Obtiene todas las mascotas.
 *     tags: [Pets]
 *     responses:
 *       200:
 *         description: Listado de mascotas.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Pet'
 */
router.get('/', petsController.getAllPets);

/**
 * @swagger
 * /api/pets:
 *   post:
 *     summary: Crea una nueva mascota (sin imagen).
 *     tags: [Pets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               specie:
 *                 type: string
 *               birthDate:
 *                 type: string
 *                 format: date
 *             example:
 *               name: Twinky
 *               specie: gato
 *               birthDate: 2021-05-10
 *     responses:
 *       200:
 *         description: Mascota creada.
 *       400:
 *         description: Valores incompletos.
 */
router.post('/', petsController.createPet);

/**
 * @swagger
 * /api/pets/withimage:
 *   post:
 *     summary: Crea una nueva mascota con imagen (multipart/form-data).
 *     tags: [Pets]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               specie:
 *                 type: string
 *               birthDate:
 *                 type: string
 *                 format: date
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Archivo de imagen de la mascota.
 *     responses:
 *       200:
 *         description: Mascota creada con imagen.
 *       400:
 *         description: Valores incompletos.
 */
router.post('/withimage', uploader.single('image'), petsController.createPetWithImage);

/**
 * @swagger
 * /api/pets/{pid}:
 *   put:
 *     summary: Actualiza una mascota por su ID.
 *     tags: [Pets]
 *     parameters:
 *       - in: path
 *         name: pid
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de la mascota.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               specie:
 *                 type: string
 *             example:
 *               name: Bobby II
 *               specie: perro
 *     responses:
 *       200:
 *         description: Mascota actualizada.
 */
router.put('/:pid', petsController.updatePet);

/**
 * @swagger
 * /api/pets/{pid}:
 *   delete:
 *     summary: Elimina una mascota por su ID.
 *     tags: [Pets]
 *     parameters:
 *       - in: path
 *         name: pid
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de la mascota.
 *     responses:
 *       200:
 *         description: Mascota eliminada.
 */
router.delete('/:pid', petsController.deletePet);

export default router;
