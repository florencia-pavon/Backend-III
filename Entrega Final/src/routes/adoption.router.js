import { Router } from 'express';
import adoptionsController from '../controllers/adoptions.controller.js';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Adoption:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: ID autogenerado por MongoDB.
 *         owner:
 *           type: string
 *           description: ID del usuario que adopta (referencia a User).
 *         pet:
 *           type: string
 *           description: ID de la mascota adoptada (referencia a Pet).
 *       example:
 *         _id: 60f1b2c3d4e5f6a7b8c9d0e1
 *         owner: 60f1b2c3d4e5f6a7b8c9d0a1
 *         pet: 60f1b2c3d4e5f6a7b8c9d0b2
 */

/**
 * @swagger
 * tags:
 *   - name: Adoptions
 *     description: API para la gestión de adopciones.
 */

/**
 * @swagger
 * /api/adoptions:
 *   get:
 *     summary: Obtiene todas las adopciones.
 *     tags: [Adoptions]
 *     responses:
 *       200:
 *         description: Listado de adopciones.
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
 *                     $ref: '#/components/schemas/Adoption'
 */
router.get('/', adoptionsController.getAllAdoptions);

/**
 * @swagger
 * /api/adoptions/{aid}:
 *   get:
 *     summary: Obtiene una adopción por su ID.
 *     tags: [Adoptions]
 *     parameters:
 *       - in: path
 *         name: aid
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de la adopción.
 *     responses:
 *       200:
 *         description: Datos de la adopción.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   $ref: '#/components/schemas/Adoption'
 *       404:
 *         description: Adopción no encontrada.
 */
router.get('/:aid', adoptionsController.getAdoption);

/**
 * @swagger
 * /api/adoptions/{uid}/{pid}:
 *   post:
 *     summary: Crea una nueva adopción.
 *     tags: [Adoptions]
 *     parameters:
 *       - in: path
 *         name: uid
 *         schema:
 *           type: string
 *         required: true
 *         description: ID del usuario que adopta.
 *       - in: path
 *         name: pid
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de la mascota a ser adoptada.
 *     responses:
 *       200:
 *         description: Adopción completada con éxito.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Pet adopted
 *       400:
 *         description: La mascota ya está adoptada.
 *       404:
 *         description: Usuario o mascota no encontrado.
 */
router.post('/:uid/:pid', adoptionsController.createAdoption);

export default router;
