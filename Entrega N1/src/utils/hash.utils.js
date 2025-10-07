import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 10;

export const crearHash = (contra) => {
    return bcrypt.hashSync(contra, bcrypt.genSaltSync(SALT_ROUNDS));
};