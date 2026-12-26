/* Original Rumble Press standalone control. MIT code. No imports, assets or audio. */
const limit=v=>Math.max(1,Math.min(8,Number.isFinite(Number(v))?Math.round(Number(v)):6));
const prefixFor=v=>String(v??'RP').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4)||'RP';
class RumblePerforationStrip extends HTMLElement{
 static formAssociated=true;static observedAttributes=['prefix','count','disabled'];
 #internals;#prefix='RP';#count=6;#removed=[];#formDisabled=false;
 constructor(){super();this.#internals=this.attachInternals();const s=this.attachShadow({mode:'open'});
 s.innerHTML=`<style>
 :host{display:block;width:100%;min-width:0;max-width:430px;color:#191b18;container-type:inline-size;font:700 12px/1.3 Arial,sans-serif}
 *{box-sizing:border-box}
 .frame{background:#f1e0b5;border:3px solid #191b18;box-shadow:5px 5px #191b18;padding:9px}
 header{display:flex;justify-content:space-between;align-items:end;gap:6px;margin-bottom:8px;padding-bottom:6px;border-bottom:3px solid}
 h2{font:950 clamp(25px,7.5cqi,34px)/.83 Arial Black,Arial,sans-serif;letter-spacing:-.09em;transform:skew(-5deg);margin:0}
 header small{font:900 9px monospace;color:#f7ebc7;background:#191b18;padding:4px;white-space:nowrap}
 .tray{position:relative;isolation:isolate;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;padding:7px;background:radial-gradient(#17191777 .7px,transparent 1px) 0 0/4px 4px,#716e56;border:3px solid #191b18;overflow:hidden}
 .ticket{position:relative;appearance:none;min-width:0;border:0;background:none;padding:0;text-align:left;cursor:pointer;height:45px;font-family:monospace;color:#191b18;display:block;perspective:150px}
 .stub{position:absolute;inset:0 0 0 auto;width:32%;display:flex;align-items:center;justify-content:center;text-align:center;background:#ccbf98;border:1px solid #191b18;border-left:2px dashed #191b18}
 .stub span{font:900 8px/1 monospace;transform:rotate(-90deg);white-space:nowrap}
 .body{position:absolute;inset:0 32% 0 0;display:grid;grid-template-columns:minmax(0,1fr) 13px;align-items:center;gap:1px;background:repeating-linear-gradient(135deg,transparent 0 4px,#191b1810 4px 5px),#f9ecc5;border:1px solid #191b18;border-right:0;padding:4px 2px 4px 5px;box-shadow:0 3px #191b18b3}
 .serial{font:950 clamp(12px,4.2cqi,19px)/1 Arial Black,Arial,sans-serif;letter-spacing:-.07em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .mark{grid-row:1/3;grid-column:2;font:950 11px Arial Black,Arial,sans-serif;color:#e42b43;line-height:1}
 .serial small{display:block;font:900 8px monospace;letter-spacing:.03em;margin-top:2px;color:#3f3c31}
 .ticket:nth-child(2n) .body{background:repeating-linear-gradient(135deg,transparent 0 4px,#191b1818 4px 5px),#f5d52d}
 .ticket:hover:not(:disabled) .body{transform:translateX(-2px);box-shadow:2px 3px #191b18}
 .ticket:active:not(:disabled) .body{transform:translate(-3px,-1px) rotate(-2deg)}
 .hole{position:absolute;inset:1px 32% 1px 1px;display:grid;place-items:center;border:1px dashed #b7a67f;color:#e3d1a9;background:#292b23;font:900 9px monospace;visibility:hidden;pointer-events:none}
 .ticket.torn .body{visibility:hidden}
 .ticket.torn .hole{visibility:visible}
 .ticket.torn .stub{background:#91886f;color:#171917}
 .ticket.depart .body{visibility:visible;animation:tear .34s cubic-bezier(.16,.78,.45,1) forwards;pointer-events:none}
 @keyframes tear{0%{transform:none;opacity:1}26%{transform:translateX(-4px) rotate(-7deg);opacity:1}100%{transform:translate(-120%,-38%) rotate(-33deg) scale(.72);opacity:0;visibility:hidden}}
 .ticket.return .body{animation:seat .28s ease-out both}
 @keyframes seat{from{transform:translate(-30%,-26%) rotate(-8deg);opacity:.3}to{transform:none;opacity:1}}
 .footer{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;align-items:center;margin-top:8px}
 .count{background:#191b18;padding:5px 6px;color:#f7ebc7;font:800 10px/1.2 monospace;min-width:0}
 .count strong{font:950 20px/1 Arial Black,Arial,sans-serif;letter-spacing:-.04em;color:#f5d52d;display:block}
 .actions{display:grid;grid-template-columns:repeat(2,auto);gap:5px}
 .actions button{background:#fff0c8;color:#191b18;border:2px solid #191b18;box-shadow:2px 2px #191b18;padding:6px 4px;font:900 10px monospace;min-height:31px;cursor:pointer}
 .actions button:first-child{background:#e42b43;color:white}
 .actions button:active:not(:disabled){transform:translate(2px,2px);box-shadow:none}
 button:disabled{cursor:default}.actions button:disabled{opacity:.45}
 :focus-visible{outline:3px dashed #e42b43;outline-offset:2px}
 @media(prefers-reduced-motion:reduce){.ticket.depart .body{animation:none;visibility:hidden}.ticket.return .body{animation:none}}
 </style><section class="frame"><header><h2>TEAR<br>ISSUE!</h2><small>PERFORATION / STRIP</small></header><div class="tray" role="group" aria-label="Available proof tickets" part="tray"></div><div class="footer"><output class="count" aria-live="polite"><strong></strong><span></span></output><div class="actions"><button type="button" class="undo">UNDO</button><button type="button" class="restore">RESTORE</button></div></div></section>`;
 this.$('.undo').addEventListener('click',()=>this.undo());this.$('.restore').addEventListener('click',()=>this.restore());
 }
 $(q){return this.shadowRoot.querySelector(q)}
 connectedCallback(){this.#render()}
 attributeChangedCallback(k,o,v){if(o===v)return;if(k==='prefix'){this.#prefix=prefixFor(v);this.#removed=[]}else if(k==='count'){this.#count=limit(v??6);this.#removed=[]}this.#render()}
 get prefix(){return this.#prefix}set prefix(v){this.setAttribute('prefix',prefixFor(v))}
 get count(){return this.#count}set count(v){this.setAttribute('count',String(limit(v)))}
 get #ids(){return Array.from({length:this.#count},(_,n)=>this.#prefix+'-'+String(n+1).padStart(2,'0'))}
 get value(){return this.#ids.filter(id=>!this.#removed.includes(id))}
 set value(v){const selected=new Set(Array.isArray(v)?v:[]);this.#removed=this.#ids.filter(id=>!selected.has(id));this.#render()}
 get torn(){return this.#removed.slice()}
 get disabled(){return this.hasAttribute('disabled')||this.#formDisabled}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get name(){return this.getAttribute('name')??''}set name(v){this.setAttribute('name',v)}
 get form(){return this.#internals.form}
 formDisabledCallback(v){this.#formDisabled=Boolean(v);this.#render()}
 formResetCallback(){this.#removed=[];this.#render()}
 formStateRestoreCallback(v){try{const state=JSON.parse(v);if(Array.isArray(state)){const ids=new Set(this.#ids);this.#removed=[...new Set(state.filter(x=>ids.has(x)))];this.#render()}}catch{}}
 tear(id){if(this.disabled||!this.#ids.includes(id)||this.#removed.includes(id))return false;this.#removed.push(id);this.#render(id,'depart');this.#emit('tear',id);return true}
 undo(){if(this.disabled||!this.#removed.length)return false;const id=this.#removed.pop();this.#render(id,'return');this.#emit('undo',id);return true}
 restore(){if(this.disabled||!this.#removed.length)return false;this.#removed=[];this.#render();this.#emit('restore',null);return true}
 #emit(action,id){for(const type of ['input','change'])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}));this.dispatchEvent(new CustomEvent('strip-change',{detail:{action,id,remaining:this.value,torn:this.torn},bubbles:true,composed:true}))}
 #make(id){const b=document.createElement('button');b.type='button';b.className='ticket';b.dataset.id=id;b.innerHTML='<div class="hole" aria-hidden="true">TORN</div><div class="body" aria-hidden="true"><div class="serial"></div><div class="mark">✳</div></div><div class="stub" aria-hidden="true"><span></span></div>';const serial=b.querySelector('.serial');const code=document.createTextNode(id),kind=document.createElement('small');kind.textContent='PROOF';serial.append(code,kind);b.querySelector('.stub span').textContent=id;
 b.addEventListener('click',()=>{if(this.tear(id)){const focus=[...this.$('.tray').querySelectorAll('.ticket:not(:disabled)')][0]||this.$('.undo');focus.focus()}});return b}
 #render(animated,animation){const tray=this.$('.tray'),ids=this.#ids,buttons=[...tray.querySelectorAll('.ticket')];if(buttons.length!==ids.length||buttons.some((b,i)=>b.dataset.id!==ids[i]))tray.replaceChildren(...ids.map(id=>this.#make(id)));
 for(const b of tray.querySelectorAll('.ticket')){const id=b.dataset.id,torn=this.#removed.includes(id);b.classList.toggle('torn',torn);b.classList.remove('return','depart');if(id===animated&&animation)b.classList.add(animation);b.disabled=this.disabled||torn;b.setAttribute('aria-label',(torn?'Torn ticket ':'Tear ticket ')+id)}
 const remaining=this.value.length;this.$('.count strong').textContent=remaining+'/'+this.#count;this.$('.count span').textContent=remaining+' AVAILABLE · '+this.#removed.length+' TORN';this.$('.undo').disabled=this.disabled||!this.#removed.length;this.$('.restore').disabled=this.disabled||!this.#removed.length;this.#internals.setFormValue(this.disabled?null:JSON.stringify(this.value),JSON.stringify(this.#removed))}
}
if(!customElements.get('rumble-perforation-strip'))customElements.define('rumble-perforation-strip',RumblePerforationStrip);
export {RumblePerforationStrip};
