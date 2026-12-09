import type { Exercise, LoggedSet, Session, SessionExercise, Template } from '../types/models'
import { uid,today } from '../database/db'
export const workingSets=(s:Session)=>s.exercises.flatMap(x=>x.category==='Strength'?x.sets.filter(y=>y.type==='working'&&y.complete):[])
export const completion=(s:Session)=>{const all=s.exercises.flatMap(x=>x.sets);return {done:all.filter(x=>x.complete).length,total:all.length,percent:all.length?Math.round(all.filter(x=>x.complete).length/all.length*100):0}}
export const epley=(weight:number,reps:number)=>weight>0&&reps>0?reps===1?weight:reps<=15?weight*(1+reps/30):0:0
export const sessionVolume=(s:Session)=>workingSets(s).reduce((n,x)=>n+x.weight*x.reps,0)
export function sessionFromTemplate(t:Template,exerciseMap:Map<string,Exercise>,history:Session[],deload=false):Session{
 const exercises:SessionExercise[]=t.exercises.map(item=>{
  const ex=exerciseMap.get(item.exerciseId);const last=history.filter(s=>s.status==='completed').sort((a,b)=>b.startedAt-a.startedAt).flatMap(s=>s.exercises).find(e=>e.exerciseId===item.exerciseId)
  const previous=last?.sets.filter(s=>s.complete&&s.type==='working')||[]
  const sets=Array.from({length:Math.max(1,Math.round(item.sets*(deload?.65:1)))},(_,i)=>({id:uid(),weight:deload?Math.round((previous[i]?.weight||previous[0]?.weight||0)*.9):previous[i]?.weight||previous[0]?.weight||0,reps:previous[i]?.reps||item.low,rir:item.rir,complete:false,type:'working' as const}))
  return {id:uid(),exerciseId:item.exerciseId,targetLow:item.low,targetHigh:item.high,targetRir:item.rir,rest:item.rest,category:item.category||ex?.category||'Strength',sets}
 });return{id:uid(),templateId:t.id,name:t.name,date:today(),startedAt:Date.now(),exercises,notes:'',pain:0,fatigue:0,deload,status:'active'}
}
export const emptySet=():LoggedSet=>({id:uid(),weight:0,reps:10,rir:1,type:'working',complete:false})
export function recommendNext(ex:SessionExercise, history:Session[],name:string){const past=history.filter(s=>s.status==='completed').sort((a,b)=>b.startedAt-a.startedAt).flatMap(s=>s.exercises).find(e=>e.exerciseId===ex.exerciseId);if(!past)return 'First session — establish a comfortable baseline.';const sets=past.sets.filter(s=>s.complete&&s.type==='working');if(!sets.length)return 'No completed working sets yet.';const last=sets[0];if(sets.every(s=>s.reps>=ex.targetHigh&&s.rir<=2))return `Double progression: all sets reached ${ex.targetHigh} reps. Consider increasing ${name.toLowerCase().includes('dumbbell')?'dumbbell ':''}weight by the smallest available increment.`;if(last.reps<ex.targetHigh)return `Aim for ${Math.min(ex.targetHigh,last.reps+1)} reps at ${last.weight} lb before increasing load.`;return `Repeat ${last.weight} lb and work toward the top of your rep range.`}
export function usageRank(exercise:Exercise, sessions:Session[]){return sessions.reduce((score,s)=>score+(s.exercises.some(e=>e.exerciseId===exercise.id)?1+Math.max(0,30-(Date.now()-s.startedAt)/86400000)/30:0),0)}
