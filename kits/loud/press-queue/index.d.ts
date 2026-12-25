export type JobStatus='queued'|'printing'|'done';
export interface PressJob{id:string;label:string;status:JobStatus}
export interface PressQueue extends HTMLElement{value:PressJob[];start():void;complete():void;reset():void;move(id:string,direction:number):void}
export interface QueueChange{jobs:PressJob[];source:'start'|'complete'|'reset'|'reorder'}
declare global{interface HTMLElementTagNameMap{'rumble-press-queue':PressQueue}}
