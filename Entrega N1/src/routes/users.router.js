import { Router } from 'express';
import { UserModel } from '../models/User.model.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const usuarios = await UserModel.find({});
        res.send({ status: "exito", payload: usuarios });
    } catch (error) {
        res.status(500).send({ status: "error", message: "Error al obtener usuarios." });
    }
});

export default router;