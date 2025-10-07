import { Router } from 'express';
import { PetModel } from '../models/Pet.model.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const mascotas = await PetModel.find({});
        res.send({ status: "exito", payload: mascotas });
    } catch (error) {
        res.status(500).send({ status: "error", message: "Error al obtener mascotas." });
    }
});

export default router;