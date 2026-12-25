export function axis(v){return Number(v)===90?90:0}
export function compare(grain,fold){const g=axis(grain),f=axis(fold);return {grain:g,fold:f,aligned:g===f,relation:g===f?'parallel':'cross-grain'}}
export function rotatePaper(grain){return axis(grain)===0?90:0}
