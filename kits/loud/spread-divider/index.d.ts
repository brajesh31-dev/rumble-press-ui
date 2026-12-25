export interface DividerValue{ratio:number;direction:'horizontal'|'vertical'}
export interface DividerResult extends DividerValue{first:number;second:number}
export interface SpreadDivider extends HTMLElement{value:DividerValue;readonly result:DividerResult}
export interface SplitChange extends DividerResult{source:'pointer'|'keyboard'|'direction'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-spread-divider':SpreadDivider}}
