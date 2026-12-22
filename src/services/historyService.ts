import {api,unwrap} from './api'; export const historyService={list:()=>unwrap(api.get('/api/history'))};
