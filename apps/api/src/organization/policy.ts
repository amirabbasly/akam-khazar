export type Permission = 'canView'|'canCreate'|'canEdit'|'canRefer'|'canApprove'|'canArchive';
export type Membership = {unit:string;active:boolean;position:string;canView:boolean;canCreate:boolean;canEdit:boolean;canRefer:boolean;canApprove:boolean;canArchive:boolean};
export type Actor = {role:string;id:string};
// System/CEO global oversight is explicit. No position implies a permission.
export function hasUnitPermission(actor:Actor,memberships:readonly Membership[],unit:string,permission:Permission):boolean {
 if(actor.role==='ADMIN'||actor.role==='CEO')return true;
 if(!['DEPT_MANAGER','EXPERT','CONSULTANT'].includes(actor.role))return false;
 return memberships.some(m=>m.active&&m.unit===unit&&m[permission]===true);
}
// Unit-wide viewing is only granted to supervisors, deputies and managers.
export function canViewWorkflow(actor:Actor,memberships:readonly Membership[],item:{destinationUnit:string;assigneeId:string|null}):boolean {
 if(actor.role==='ADMIN'||actor.role==='CEO')return true;
 if(!hasUnitPermission(actor,memberships,item.destinationUnit,'canView'))return false;
 return item.assigneeId===actor.id||memberships.some(m=>m.active&&m.unit===item.destinationUnit&&m.canView&&['SUPERVISOR','MANAGER','DEPUTY'].includes(m.position));
}
