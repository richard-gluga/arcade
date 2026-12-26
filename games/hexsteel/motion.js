// Presentation time is independent of saved tactical state. Orders settle exactly once on arrival.
export function movementFrame(actor,path,elapsed,stepMs=170){
 const points=[{x:actor.x,y:actor.y},...path],duration=path.length*stepMs;
 const progress=Math.min(path.length,Math.max(0,elapsed/stepMs)),segment=Math.min(Math.floor(progress),Math.max(0,path.length-1)),fraction=progress-segment;
 const a=points[segment],b=points[segment+1]||a;
 return {x:a.x+(b.x-a.x)*fraction,y:a.y+(b.y-a.y)*fraction,dx:b.x-a.x,dy:b.y-a.y,segment,done:elapsed>=duration,duration,progress};
}
