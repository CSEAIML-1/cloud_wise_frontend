import axios from 'axios';
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000',headers:{'Content-Type':'application/json'}});
api.interceptors.request.use(config=>{const token=localStorage.getItem('cloudwise_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config});
export const unwrap=<T>(p:Promise<{data:{data:T}}>)=>p.then(r=>r.data.data);
