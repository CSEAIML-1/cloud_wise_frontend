import {api,unwrap} from './api'; export const dashboardService={overview:()=>unwrap(api.get('/api/dashboard/overview'))};
