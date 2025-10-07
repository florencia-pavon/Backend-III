import { faker } from '@faker-js/faker';
import { crearHash } from './hash.utils.js';

const CONTRA_ENCRIPTADA = crearHash("coder123");

const generarUsuarioMock = () => {
    return {
        _id: faker.database.mongodbObjectId(),
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        email: faker.internet.email(),
        password: CONTRA_ENCRIPTADA,
        role: faker.helpers.arrayElement(['user', 'admin']),
        pets: [],
        __v: 0,
    };
};

export const generarUsuariosMock = (cantidad) => {
    const usuarios = [];
    for (let i = 0; i < cantidad; i++) {
        usuarios.push(generarUsuarioMock());
    }
    return usuarios;
};

const generarMascotaMock = () => {
    return {
        _id: faker.database.mongodbObjectId(),
        name: faker.animal.dog(),
        specie: faker.helpers.arrayElement(['perro', 'gato', 'pajaro', 'conejo']),
        birthDate: faker.date.past({ years: 5 }), 
        adopted: faker.datatype.boolean(),
        owner: faker.database.mongodbObjectId(),
        image: faker.image.urlLoremFlickr({ category: 'animals' }),
        __v: 0,
    };
};

export const generarMascotasMock = (cantidad) => {
    const mascotas = [];
    for (let i = 0; i < cantidad; i++) {
        mascotas.push(generarMascotaMock());
    }
    return mascotas;
};