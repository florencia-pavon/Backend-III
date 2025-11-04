import { Router } from 'express';
import sessionsController from '../controllers/sessions.controller.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Sessions
 *     description: API para la gestión de sesiones (registro y login).
 */

/**
 * @swagger
 * /api/sessions/register:
 *   post:
 *     summary: Registra un nuevo usuario.
 *     tags: [Sessions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *             example:
 *               first_name: Juan
 *               last_name: Perez
 *               email: juan.perez@example.com
 *               password: password123
 *     responses:
 *       200:
 *         description: Usuario registrado con éxito.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   type: string
 *                   example: 60f1b2c3d4e5f6a7b8c9d0e1
 *       400:
 *         description: Valores incompletos o el usuario ya existe.
 */
router.post('/register', sessionsController.register);

/**
 * @swagger
 * /api/sessions/login:
 *   post:
 *     summary: Inicia sesión de un usuario.
 *     tags: [Sessions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *             example:
 *               email: juan.perez@example.com
 *               password: password123
 *     responses:
 *       200:
 *         description: Logueado exitosamente. Setea una cookie de autenticación.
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
 *                   example: Logged in
 *       400:
 *         description: Valores incompletos o contraseña incorrecta.
 *       404:
 *         description: El usuario no existe.
 */
router.post('/login', sessionsController.login);

/**
 * @swagger
 * /api/sessions/current:
 *   get:
 *     summary: Obtiene la información del usuario actual (basado en la cookie).
 *     tags: [Sessions]
 *     responses:
 *       200:
 *         description: Datos del usuario actual.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                     role:
 *                       type: string
 *                     email:
 *                       type: string
 *                   example:
 *                     name: Juan Perez
 *                     role: user
 *                     email: juan.perez@example.com
 *       401:
 *         description: No autorizado (sin cookie o cookie inválida).
 */
router.get('/current', sessionsController.current);

// Rutas auxiliares sin documentación Swagger
router.get('/unprotectedLogin', sessionsController.unprotectedLogin);
router.get('/unprotectedCurrent', sessionsController.unprotectedCurrent);

export default router;
