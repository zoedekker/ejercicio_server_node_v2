import envs from './config/env.js'

import iniciarservidor from './server/server.js'

const main =()=>{
    iniciarservidor({
        port: envs.PORT,
        public_path: envs.PUBLIC_PATH
    })
    console.log(envs)
}

( async ()=>{
    main()
})()
