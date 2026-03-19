//En este archivo llamamos nuestras variables de entorno

import {config} from 'dotenv';
config() // Permite que el process dotenv maneje las variables de entorno de mi archivo .env
//SIEMPRE TOCA LLAMAR EL CONFIG DEL dotenv

import env from 'env-var';

//llamamos nuestras variables de entorno desde el .env
//creamos un objeto con las variables de entorno
//es un objeto porque tiene objetos clave: valor dentro de las llaves
const envs ={
    PORT: env.get('PORT').required().asPortNumber(), //acá digo que es requerido si o si
    PUBLIC_PATH: env.get('PUBLIC_PATH').default('public').asString()
    
}

export default envs;