export const units = ['construction','investment','marketing','real-estate','architecture','academy','brands','store','finance','contracts','pr','it','support','advisors'] as const;
export const statuses = ['NEW','REFERRED','REVIEW','IN_PROGRESS','AWAITING_RESPONSE','AWAITING_APPROVAL','REVISION','APPROVED','DONE','REJECTED','ARCHIVED'] as const;
export type Status = typeof statuses[number];
export const transitions: Record<Status, readonly Status[]> = {
 NEW:['REFERRED','ARCHIVED'], REFERRED:['REVIEW','IN_PROGRESS','ARCHIVED'],
 REVIEW:['IN_PROGRESS','AWAITING_RESPONSE','AWAITING_APPROVAL','REVISION','REJECTED'],
 IN_PROGRESS:['AWAITING_RESPONSE','AWAITING_APPROVAL','REVISION'],
 AWAITING_RESPONSE:['IN_PROGRESS','REVIEW','REVISION'],
 AWAITING_APPROVAL:['APPROVED','REVISION','REJECTED'],
 REVISION:['IN_PROGRESS','REVIEW'], APPROVED:['DONE','REVISION'],
 DONE:['ARCHIVED'], REJECTED:['ARCHIVED'], ARCHIVED:[]
};
export function canTransition(from:string,to:string):boolean {return Object.prototype.hasOwnProperty.call(transitions,from) && (transitions[from as Status] as readonly string[]).includes(to)}
