import {api,unwrap} from './api';
export const authService={register:(data:{name:string;email:string;password:string})=>unwrap(api.post('/api/auth/register',data)),login:(data:{email:string;password:string})=>unwrap(api.post('/api/auth/login',data)),me:()=>unwrap(api.get('/api/auth/me')),updateProfile:(data:{name:string;email:string})=>unwrap(api.patch('/api/auth/me',data))};
