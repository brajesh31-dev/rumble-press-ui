/* Original Rumble Press standalone control. MIT code. No imports, assets or audio. */
const clean=v=>Array.from(String(v??'').replace(/[\u0000-\u001f\u007f]/g,' ')).slice(0,80).join('');
const LIMIT=8;
class RumbleProofReel extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','disabled'];
 #internals;#history=['PRINT LOUD'];#index=0;#draft='PRINT LOUD';#formDisabled=false;
 constructor(){super();this.#internals=this.attachInternals();const s=this.attachShadow({mode:'open'});
 s.innerHTML=`<style>
 :host{display:block;width:100%;min-width:0;max-width:430px;color:#171914;container-type:inline-size;font:700 12px/1.3 Arial,sans-serif}*{box-sizing:border-box}
 .frame{background:#f2e3bc;border:3px solid #171914;padding:9px;box-shadow:5px 5px #171914;overflow:hidden}
 header{display:flex;justify-content:space-between;align-items:end;gap:6px;border-bottom:3px solid;padding-bottom:6px;margin-bottom:7px}h2{font:950 clamp(23px,7cqi,34px)/.85 Arial Black,Arial,sans-serif;letter-spacing:-.09em;transform:skew(-5deg);margin:0}header small{font:900 9px monospace;background:#171914;color:#f8ebc2;padding:5px;white-space:nowrap}
 .reel{background:radial-gradient(#17191494 .9px,transparent 1.1px) 0 0/5px 5px,#77715c;padding:6px 9px 9px;border:3px solid #171914;position:relative;overflow:hidden}
 .stack{height:61px;position:relative;isolation:isolate;display:grid;place-items:center;margin:6px 4px 7px}
 .back{position:absolute;inset:5px;background:#d2bf89;border:1px solid #171914;transform:translateY(6px) rotate(-3deg)}
 .back.two{transform:translateY(3px) rotate(2deg);background:#f1cf72}
 .paper{position:absolute;inset:0;min-width:0;background:radial-gradient(#17191420 .6px,transparent .9px) 0 0/4px 4px,#fff0ce;border:2px solid #171914;box-shadow:2px 2px #171914;padding:5px 8px;display:grid;place-items:center;overflow:hidden}
 .paper::before{content:'';position:absolute;inset:3px;border:1px dashed #615947;pointer-events:none}
 .lettering{position:relative;z-index:1;font:950 clamp(15px,5.9cqi,25px)/1 Arial Black,Arial,sans-serif;color:#da253d;text-shadow:1px 1px #171914;letter-spacing:-.06em;overflow-wrap:anywhere;text-align:center;white-space:pre-wrap;max-width:100%;max-height:40px;overflow:hidden}
 .paper.turn{animation:flip .23s cubic-bezier(.2,.8,.25,1)}
 @keyframes flip{0%{transform:translateY(-32px) rotate(-9deg);opacity:.1}70%{transform:translateY(2px) rotate(1deg);opacity:1}100%{transform:none}}
 .timeline{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:2px}
 .snap{padding:3px 1px;min-height:26px;min-width:0;box-shadow:1px 1px #171914;border:1px solid #171914;background:linear-gradient(#fff0ce 0 60%,#c9b88c 60%);color:#171914;font:800 9px monospace;text-align:center;cursor:pointer}
 .snap[aria-current=true]{background:#efce30;box-shadow:none;transform:translate(1px,1px);color:#171914}
 .snap.future{background:#bbad87;color:#171914;border-style:dashed}
 .snap.empty{background:#32342b;color:#a9a28b;cursor:default;border:1px dashed #776d53;box-shadow:none}
 .snap:disabled:not(.empty){opacity:.5}
 .position{font:800 9px monospace;color:#fff0ce;display:block;margin-top:5px}
 label{min-width:0;display:grid;gap:3px;font:800 9px monospace;margin:7px 0 4px}
 input{width:100%;min-width:0;background:#fff0ce;color:#171914;border:2px solid #171914;padding:5px;font:800 13px monospace;height:32px}
 .buttons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr)) auto auto;gap:5px}
 .buttons button{background:#fff0ce;color:#171914;font:900 9px monospace;min-height:30px;padding:5px 4px;border:2px solid #171914;box-shadow:2px 2px #171914;cursor:pointer;white-space:nowrap}
 .buttons .commit{background:#e3293f;color:white}.buttons .discard{background:#f1cf2d}
 .buttons button:active:not(:disabled){transform:translate(2px,2px);box-shadow:none}
 .buttons button:disabled{opacity:.45;cursor:default}
 .status{display:block;background:#171914;color:#fff0ce;padding:5px;margin-top:7px;font:800 9px monospace}
 :focus-visible{outline:3px dashed #e3293f;outline-offset:2px}
 @media(prefers-reduced-motion:reduce){.paper.turn{animation:none}}
 </style><section class="frame"><header><h2>PROOF<br>REEL!</h2><small>REVISIONS / 08</small></header><div class="reel"><div class="stack" part="stack" aria-hidden="true"><div class="back"></div><div class="back two"></div><div class="paper"><div class="lettering"></div></div></div><div class="timeline" role="group" aria-label="Revision snapshots"></div><output class="position" aria-live="polite"></output></div><label>NEXT REVISION <input type="text" aria-label="Draft revision text" maxlength="160" autocomplete="off" spellcheck="false"></label><div class="buttons"><button class="undo" type="button">UNDO</button><button class="redo" type="button">REDO</button><button class="discard" type="button">DISCARD</button><button class="commit" type="button">COMMIT!</button></div><output class="status" aria-live="polite"></output></section>`;
 const text=this.$('input');text.addEventListener('input',e=>{e.stopPropagation();if(this.disabled)return;this.#draft=clean(text.value);if(text.value!==this.#draft)text.value=this.#draft;this.#updateDraftControls()});text.addEventListener('change',e=>e.stopPropagation());text.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();this.commit()}});
 this.$('.undo').addEventListener('click',()=>this.undo());this.$('.redo').addEventListener('click',()=>this.redo());this.$('.discard').addEventListener('click',()=>this.discard());this.$('.commit').addEventListener('click',()=>this.commit());
 }
 $(q){return this.shadowRoot.querySelector(q)}
 connectedCallback(){this.#render()}
 attributeChangedCallback(k,o,v){if(o===v)return;if(k==='value'){this.#history=[clean(v??'PRINT LOUD')];this.#index=0;this.#draft=this.value}this.#render()}
 get value(){return this.#history[this.#index]}set value(v){this.#history=[clean(v)];this.#index=0;this.#draft=this.value;this.#render()}
 get history(){return this.#history.slice()}get index(){return this.#index}
 get draft(){return this.#draft}set draft(v){this.#draft=clean(v);this.#render()}
 get disabled(){return this.hasAttribute('disabled')||this.#formDisabled}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get name(){return this.getAttribute('name')??''}set name(v){this.setAttribute('name',v)}
 get form(){return this.#internals.form}
 formDisabledCallback(v){this.#formDisabled=Boolean(v);this.#render()}
 formResetCallback(){this.value=clean(this.getAttribute('value')??'PRINT LOUD')}
 formStateRestoreCallback(v){try{const s=JSON.parse(v);if(Array.isArray(s.history)&&s.history.length){this.#history=s.history.slice(0,LIMIT).map(clean);this.#index=Math.max(0,Math.min(this.#history.length-1,Number.isInteger(s.index)?s.index:0));this.#draft=this.value;this.#render()}}catch{}}
 commit(text=this.#draft){if(this.disabled)return false;const next=clean(text);if(next===this.value)return false;this.#history=this.#history.slice(0,this.#index+1);this.#history.push(next);if(this.#history.length>LIMIT)this.#history.shift();this.#index=this.#history.length-1;this.#draft=next;this.#render(true);this.#emit('commit');return true}
 select(index){if(this.disabled||!Number.isInteger(index)||index<0||index>=this.#history.length||index===this.#index)return false;this.#index=index;this.#draft=this.value;this.#render(true);this.#emit('select');return true}
 undo(){if(this.disabled||this.#index===0)return false;this.#index--;this.#draft=this.value;this.#render(true);this.#emit('undo');return true}
 redo(){if(this.disabled||this.#index===this.#history.length-1)return false;this.#index++;this.#draft=this.value;this.#render(true);this.#emit('redo');return true}
 discard(){if(this.disabled||this.#draft===this.value)return false;this.#draft=this.value;this.#render();return true}
 #emit(action){for(const type of ['input','change'])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}));this.dispatchEvent(new CustomEvent('reel-change',{detail:{action,value:this.value,history:this.history,index:this.index},bubbles:true,composed:true}))}
 #updateDraftControls(){const disabled=this.disabled,dirty=this.#draft!==this.value;this.$('.undo').disabled=disabled||this.#index===0;this.$('.redo').disabled=disabled||this.#index===this.#history.length-1;this.$('.discard').disabled=disabled||!dirty;this.$('.commit').disabled=disabled||!dirty;this.$('input').disabled=disabled;this.$('.status').value=dirty?'UNCOMMITTED DRAFT / COMMIT OR DISCARD':'CURRENT PROOF / '+(this.value||'EMPTY');}
 #render(animate=false){const timeline=this.$('.timeline');if(!timeline.children.length){for(let i=0;i<LIMIT;i++){const b=document.createElement('button');b.type='button';b.className='snap';b.addEventListener('click',()=>this.select(i));timeline.append(b)}}for(let i=0;i<LIMIT;i++){const b=timeline.children[i],exists=i<this.#history.length;b.textContent=exists?String(i+1).padStart(2,'0'):'·';b.disabled=this.disabled||!exists;b.classList.toggle('empty',!exists);b.classList.toggle('future',exists&&i>this.#index);b.setAttribute('aria-current',i===this.#index?'true':'false');b.setAttribute('aria-label',exists?'Revision '+(i+1)+': '+(this.#history[i]||'Empty'):'Unused revision slot '+(i+1))}
 const paper=this.$('.paper');this.$('.lettering').textContent=this.value||'EMPTY';if(animate){paper.classList.remove('turn');void paper.offsetWidth;paper.classList.add('turn')}this.$('.position').value='REV '+(this.#index+1)+' / '+this.#history.length+' · '+(LIMIT-this.#history.length)+' FREE';this.$('input').value=this.#draft;this.#updateDraftControls();this.#internals.setFormValue(this.disabled?null:this.value,JSON.stringify({history:this.#history,index:this.#index}))
 }
}
if(!customElements.get('rumble-proof-reel'))customElements.define('rumble-proof-reel',RumbleProofReel);
export {RumbleProofReel};
