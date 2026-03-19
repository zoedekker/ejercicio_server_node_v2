import express from 'express'
import path from 'path'

import { fileURLToPath } from 'url'; // 1. Add this import

// In the old way (CommonJS), Node.js gave you __dirname for free. In the new way (import), __dirname does not exist. You have to "recreate" it manually using import.meta.url.

// The Fix: Adding the ESM "Boilerplate"
// Add these two lines to the top of your server.js file, right after your imports. This will define __dirname so your code can find your files again.


// 2. Recreate __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const iniciarservidor = (op)=>{
    //Con esta constante importo mis variables de entorno 
    const {port, public_path} = op;

    const app = express();
    app.use(express.static(public_path))

    app.get('/',(req, res) => {
        const indexpath = path.join(__dirname + `../../../${public_path}/ejercicio.html`) //permite acceder a la carpeta webserver, que creamos
        res.sendFile(indexpath)
    })

    app.listen(port,
        console.log(`iniciando el servidor por el puerto ${port}`)
    )


}

export default iniciarservidor
