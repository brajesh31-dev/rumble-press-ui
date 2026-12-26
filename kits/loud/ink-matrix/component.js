/* Original Rumble Press single-file runtime. MIT code. No imports, assets or audio. */
const SIZE=5,LENGTH=SIZE*SIZE,DEFAULT='0010001100111110010000100';
const bitsFor=v=>Array.from({length:LENGTH},(_,i)=>String(v??'')[i]==='1'?'1':'0').join('');
const indexFor=v=>Math.max(0,Math.min(LENGTH-1,Number.isInteger(v)?v:0));
class RumbleInkMatrix extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','disabled'];#internals;#bits=DEFAULT;#active=0;#formDisabled=false;
 constructor(){super();this.#internals=this.attachInternals();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:block;width:100%;min-width:0;max-width:430px;color:#171914;container-type:inline-size;font:700 12px/1.3 Arial,sans-serif}*{box-sizing:border-box}
 .frame{background:#f2e1bb;border:3px solid #171914;box-shadow:5px 5px #171914;padding:9px}
 header{display:flex;justify-content:space-between;align-items:end;gap:6px;border-bottom:3px solid;padding-bottom:6px;margin-bottom:8px}h2{font:950 clamp(23px,7cqi,34px)/.85 Arial Black,Arial,sans-serif;letter-spacing:-.087em;transform:skew(-4deg);margin:0}header small{background:#171914;color:#f8ebc8;padding:5px;font:800 9px monospace;white-space:nowrap}
 .machine{display:grid;grid-template-columns:minmax(0,1fr) minmax(90px,.57fr);gap:7px;background:radial-gradient(#171914a0 .7px,transparent 1.1px) 0 0/4px 4px,#756d55;border:3px solid #171914;padding:7px}
 .bed{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(5,minmax(0,1fr));gap:2px;aspect-ratio:1;min-width:0;background:#292b24;border:2px solid #171914;padding:4px}
 .dot{position:relative;background:linear-gradient(#f4dfaa,#d8bd82);border:1px solid #171914;box-shadow:inset 0 1px #fff0ce,inset 0 -3px #7a6947;color:#171914;min-width:0;width:100%;min-height:0;aspect-ratio:1;cursor:pointer;padding:0;display:grid;place-items:center}
 .dot::before{content:'';width:54%;height:54%;background:radial-gradient(#17191426 1px,transparent 1.2px) 0 0/3px 3px;border:1px solid #b39b67;border-radius:50%}
 .dot[aria-pressed=true]{background:#df2b40;box-shadow:inset 0 2px #ff8372,inset 0 -3px #741a28}
 .dot[aria-pressed=true]::before{background:#171914;border-color:#171914;box-shadow:2px 2px #a01d2e;width:62%;height:62%;border-radius:1px}
 .dot.hit{animation:stamp .19s cubic-bezier(.2,.9,.35,1)}@keyframes stamp{0%{transform:scale(.72)}65%{transform:scale(1.11)}100%{transform:none}}
 .dot:focus-visible{outline:2px solid #f8d42c;outline-offset:-3px;z-index:2}
 .dot:disabled{cursor:default;opacity:.7}
 .specimen{min-width:0;display:grid;align-content:center;gap:6px;padding:5px;background:#fff0ce;border:2px solid #171914;box-shadow:2px 2px #171914}
 .proof{display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(5,1fr);width:100%;aspect-ratio:1;gap:0;background:#e8d6a6;border:1px solid #171914;overflow:hidden}
 .proof i{background:transparent}.proof i.ink{background:#171914;box-shadow:inset -2px -2px #302c22}
 .specimen strong{font:950 clamp(16px,5cqi,26px)/1 Arial Black,Arial,sans-serif;letter-spacing:-.05em;color:#d9243b}
 .specimen small{font:800 8px monospace;color:#504631}
 .actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:8px}button{min-width:0;cursor:pointer}
 .actions button{background:#fff0ce;color:#171914;border:2px solid #171914;box-shadow:2px 2px #171914;padding:5px 2px;font:900 9px monospace;min-height:30px;white-space:nowrap}
 .actions .rotate{background:#f7d62b}.actions .invert{background:#df2b40;color:white}.actions button:active:not(:disabled){transform:translate(2px,2px);box-shadow:none}.actions button:disabled{opacity:.45;cursor:default}
 .status{display:block;margin-top:7px;background:#171914;color:#fff0ce;padding:5px;font:700 9px monospace;overflow-wrap:anywhere}
 .actions button:focus-visible{outline:3px dashed #df2b40;outline-offset:2px}
 @media(prefers-reduced-motion:reduce){.dot.hit{animation:none}}
 </style><section class="frame"><header><h2>INK<br>MATRIX!</h2><small>BITMAP / 25</small></header><div class="machine"><div class="bed" role="group" aria-label="Five by five bitmap editor" part="matrix"></div><div class="specimen" aria-hidden="true"><div class="proof" part="proof"></div><strong class="fill"></strong><small>INKED CELLS</small></div></div><div class="actions"><button type="button" class="rotate">↻ ROTATE</button><button type="button" class="invert">INVERT</button><button type="button" class="clear">CLEAR</button></div><output class="status" aria-live="polite"></output></section>`;
 const bed=this.$('.bed'),proof=this.$('.proof');for(let i=0;i<LENGTH;i++){const b=document.createElement('button');b.type='button';b.className='dot';b.dataset.index=String(i);b.setAttribute('aria-label','Row '+(Math.floor(i/SIZE)+1)+', column '+(i%SIZE+1));b.addEventListener('click',()=>{if(this.disabled)return;this.#active=i;this.toggle(i)});b.addEventListener('focus',()=>{this.#active=i;this.#syncTabs()});b.addEventListener('keydown',e=>this.#key(e,i));bed.append(b);proof.append(document.createElement('i'))}
 this.$('.rotate').addEventListener('click',()=>this.rotate());this.$('.invert').addEventListener('click',()=>this.invert());this.$('.clear').addEventListener('click',()=>this.clear())
 }
 $(q){return this.shadowRoot.querySelector(q)}
 connectedCallback(){this.#render()}
 attributeChangedCallback(k,o,v){if(o!==v){if(k==='value')this.#bits=bitsFor(v??DEFAULT);this.#render()}}
 get value(){return this.#bits}set value(v){this.#bits=bitsFor(v);this.#render()}
 get inked(){return [...this.#bits].filter(x=>x==='1').length}
 get disabled(){return this.hasAttribute('disabled')||this.#formDisabled}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get name(){return this.getAttribute('name')??''}set name(v){this.setAttribute('name',v)}
 get form(){return this.#internals.form}
 formDisabledCallback(v){this.#formDisabled=Boolean(v);this.#render()}
 formResetCallback(){this.value=bitsFor(this.getAttribute('value')??DEFAULT);this.#active=0;this.#syncTabs()}
 formStateRestoreCallback(v){if(typeof v==='string')this.value=v}
 toggle(index){if(this.disabled||!Number.isInteger(index)||index<0||index>=LENGTH)return false;const next=this.#bits.slice(0,index)+(this.#bits[index]==='1'?'0':'1')+this.#bits.slice(index+1);return this.#commit(next,'toggle',index)}
 rotate(){if(this.disabled)return false;const next=Array.from({length:LENGTH},(_,i)=>this.#bits[(SIZE-1-(i%SIZE))*SIZE+Math.floor(i/SIZE)]).join('');return this.#commit(next,'rotate')}
 invert(){if(this.disabled)return false;return this.#commit([...this.#bits].map(x=>x==='1'?'0':'1').join(''),'invert')}
 clear(){if(this.disabled)return false;return this.#commit('0'.repeat(LENGTH),'clear')}
 #key(e,i){if(this.disabled)return;let j=i;switch(e.key){case'ArrowRight':j=Math.floor(i/SIZE)*SIZE+Math.min(SIZE-1,i%SIZE+1);break;case'ArrowLeft':j=Math.floor(i/SIZE)*SIZE+Math.max(0,i%SIZE-1);break;case'ArrowDown':j=Math.min(LENGTH-1,i+SIZE);if(i+SIZE>=LENGTH)j=i;break;case'ArrowUp':j=i-SIZE<0?i:i-SIZE;break;case'Home':j=e.ctrlKey?0:Math.floor(i/SIZE)*SIZE;break;case'End':j=e.ctrlKey?LENGTH-1:Math.floor(i/SIZE)*SIZE+SIZE-1;break;default:return}e.preventDefault();this.#active=indexFor(j);this.#syncTabs();this.$('.bed').children[this.#active].focus()}
 #commit(bits,action,index=-1){if(bits===this.#bits)return false;const old=this.#bits;this.#bits=bits;this.#render(old);for(const type of ['input','change'])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}));this.dispatchEvent(new CustomEvent('matrix-change',{detail:{action,index,value:this.value,inked:this.inked},bubbles:true,composed:true}));return true}
 #syncTabs(){[...this.$('.bed').children].forEach((b,i)=>b.tabIndex=!this.disabled&&i===this.#active?0:-1)}
 #render(old=null){const bed=this.$('.bed'),proof=this.$('.proof');for(let i=0;i<LENGTH;i++){const b=bed.children[i],on=this.#bits[i]==='1';b.setAttribute('aria-pressed',String(on));b.disabled=this.disabled;b.classList.remove('hit');if(old&&old[i]!==this.#bits[i]){void b.offsetWidth;b.classList.add('hit')}proof.children[i].classList.toggle('ink',on)}this.#syncTabs();this.$('.fill').textContent=this.inked+'/25';this.$('.status').value=this.inked+' INKED / '+(LENGTH-this.inked)+' CLEAR';this.$('.rotate').disabled=this.disabled;this.$('.invert').disabled=this.disabled;this.$('.clear').disabled=this.disabled||this.inked===0;this.#internals.setFormValue(this.disabled?null:this.value)}
}
if(!customElements.get('rumble-ink-matrix'))customElements.define('rumble-ink-matrix',RumbleInkMatrix);
export {RumbleInkMatrix};
