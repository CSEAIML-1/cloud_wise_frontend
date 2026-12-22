import app from './app.js';import {env} from './config.js';app.listen(env.port,()=>console.log(`CloudWise API listening on ${env.port}`));
