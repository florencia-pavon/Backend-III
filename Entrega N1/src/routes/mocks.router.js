import { Router } from 'express';
import { generarUsuariosMock, generarMascotasMock } from '../utils/mocking.module.js';
import { UserModel } from '../models/User.model.js';
import { PetModel } from '../models/Pet.model.js';

const router = Router();

router.get('/mockingpets', (req, res) => {
    const mascotas = generarMascotasMock(10); 
    res.send({ status: "exito", payload: mascotas });
});

router.get('/mockingusers', (req, res) => {
    const usuarios = generarUsuariosMock(50);
    res.send({ status: "exito", payload: usuarios });
});

router.post('/generateData', async (req, res) => {
    try {
        const { users: cantidadUsuarios, pets: cantidadMascotas } = req.body;

        if (!cantidadUsuarios || !cantidadMascotas) {
            return res.status(400).send({ status: "error", message: "Debe indicar cantidad de usuarios y mascotas a generar." });
        }

        const usuariosMock = generarUsuariosMock(cantidadUsuarios).map(u => ({
            first_name: u.first_name,
            last_name: u.last_name,
            email: u.email,
            password: u.password,
            role: u.role
        }));
        const usuariosInsertados = await UserModel.insertMany(usuariosMock);
        
        const idsUsuarios = usuariosInsertados.map(u => u._id);
        const mascotasMock = generarMascotasMock(cantidadMascotas).map(p => ({
            name: p.name,
            specie: p.specie,
            birthDate: p.birthDate,
            adopted: p.adopted,
            image: p.image,
            owner: idsUsuarios[Math.floor(Math.random() * idsUsuarios.length)] 
        }));
        const mascotasInsertadas = await PetModel.insertMany(mascotasMock);

        res.send({ 
            status: "exito", 
            message: `Creación exitosa.`,
            usuarios_insertados: usuariosInsertados.length,
            mascotas_insertadas: mascotasInsertadas.length,
        });

    } catch (error) {
        res.status(500).send({ status: "error", message: "Error interno al crear datos." });
    }
});

export default router;