export type Muscle = 'Chest'|'Lats'|'Upper back'|'Rear delts'|'Biceps'|'Triceps'|'Quads'|'Hamstrings'|'Glutes'|'Calves'|'Shoulders'|'Core'|'Lower traps'|'Serratus'|'Forearms'|'Full body'
export type Category = 'Strength'|'Activation'|'Rehabilitation'|'Mobility'
export interface Exercise { id:string; name:string; primary:Muscle; secondary:Muscle[]; equipment:string; pattern:string; category:Category; unilateral?:boolean; custom?:boolean; archived?:boolean }
export interface TemplateExercise { exerciseId:string; sets:number; low:number; high:number; rir:number; rest:number; category?:Category }
export interface Template { id:string; name:string; exercises:TemplateExercise[]; notes?:string; createdAt:number }
export interface LoggedSet { id:string; weight:number; reps:number; rir:number; complete:boolean; type:'working'|'warmup'|'drop'; note?:string }
export interface SessionExercise { id:string; exerciseId:string; targetLow:number; targetHigh:number; targetRir:number; rest:number; category:Category; sets:LoggedSet[] }
export interface Session { id:string; templateId?:string; name:string; date:string; startedAt:number; endedAt?:number; exercises:SessionExercise[]; notes:string; pain:number; fatigue:number; equipmentProfileId?:string; deload:boolean; status:'active'|'completed' }
export interface Nutrition { id:string; date:string; name:string; calories:number; protein:number; carbs:number; fat:number }
export interface Measurement { id:string; date:string; weight?:number; arm?:number; chest?:number; waist?:number; thigh?:number; note?:string }
export interface Photo { id:string; date:string; label:string; blob:Blob }
export interface EquipmentProfile { id:string; name:string; equipment:string[] }
export interface AppSetting { key:string; value:unknown }
