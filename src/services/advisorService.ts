import {api,unwrap} from './api';
export const advisorService={recommend:(data:Record<string,unknown>)=>unwrap(api.post('/api/advisor/recommend',data)),history:()=>unwrap(api.get('/api/advisor/history'))};
