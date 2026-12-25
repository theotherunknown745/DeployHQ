export type DeployStatus = "Live" | "Building" | "Failed" | "Queued";
export type Deploy = { id:string; service:string; environment:"Production"|"Staging"|"Preview"; status:DeployStatus; branch:string; commit:string; author:string; time:string; duration:string };
export const deployments: Deploy[] = [
{id:"dpl_8f21",service:"api-gateway",environment:"Production",status:"Live",branch:"main",commit:"a82f19c",author:"Maya Chen",time:"2 min ago",duration:"1m 42s"},
{id:"dpl_8f20",service:"web-client",environment:"Production",status:"Building",branch:"release/v2.8",commit:"c19b4e2",author:"Jordan Lee",time:"5 min ago",duration:"—"},
{id:"dpl_8f19",service:"worker-jobs",environment:"Staging",status:"Failed",branch:"feat/batch-retry",commit:"8de31a0",author:"Sam Rivera",time:"18 min ago",duration:"43s"},
{id:"dpl_8f18",service:"docs-site",environment:"Preview",status:"Live",branch:"docs/refresh",commit:"f31a9d8",author:"Alex Morgan",time:"31 min ago",duration:"58s"},
{id:"dpl_8f17",service:"billing-api",environment:"Production",status:"Queued",branch:"main",commit:"4a0d1f6",author:"Maya Chen",time:"36 min ago",duration:"—"},
{id:"dpl_8f16",service:"web-client",environment:"Staging",status:"Live",branch:"develop",commit:"b67c2d1",author:"Jordan Lee",time:"1 hr ago",duration:"1m 08s"}
];
export const services = [
{name:"api-gateway",detail:"Public API · Node.js",health:"Operational",uptime:"99.98%",region:"Sydney, AU",color:"violet"},
{name:"web-client",detail:"Customer dashboard · Next.js",health:"Operational",uptime:"99.96%",region:"Singapore, SG",color:"blue"},
{name:"worker-jobs",detail:"Background processing · Go",health:"Degraded",uptime:"98.72%",region:"Sydney, AU",color:"orange"},
{name:"billing-api",detail:"Payments · Node.js",health:"Operational",uptime:"99.99%",region:"Frankfurt, DE",color:"green"}
];
