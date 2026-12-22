import {api,unwrap} from './api';
export type CostInput={serviceModel:'iaas'|'reserved-iaas'|'paas'|'saas'|'on-premise';computeUnits:number;storageGB:number;dataTransferGB:number;usageHours?:number;instanceCount:number;additionalServices?:number};
export const costService={calculate:(data:CostInput)=>unwrap(api.post('/api/cost/calculate',data)),compare:(params:Omit<CostInput,'serviceModel'|'additionalServices'>)=>unwrap(api.get('/api/cost/compare',{params})),history:()=>unwrap(api.get('/api/cost/history'))};
