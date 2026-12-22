import {api,unwrap} from './api';
export const simulationService={run:(data:Record<string,unknown>)=>unwrap(api.post('/api/simulation/run',data)),history:()=>unwrap(api.get('/api/simulation/history'))};
