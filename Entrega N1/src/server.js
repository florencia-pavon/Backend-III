import app from './app.js';
import { conectarDB } from './config/db.config.js';
import dotenv from 'dotenv';
dotenv.config();

const PUERTO = process.env.PORT || 8080;

conectarDB();

app.listen(PUERTO, () => {
    console.log(`Servidor Express escuchando en http://localhost:${PUERTO}`);
});