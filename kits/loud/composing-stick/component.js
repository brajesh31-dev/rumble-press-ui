/* Original Rumble Press standalone control. MIT code. No imports, assets or audio. */
const MAX=12;
const scalars=v=>Array.from(String(v??'').replace(/[\u0000-\u001f\u007f]/g,' ')).slice(0,MAX);
const bounded=(n,max)=>Math.max(0,Math.min(max,Number.isFinite(Number(n))?Math.trunc(Number(n)):0));
class RumbleComposingStick extends HTMLElement{
 static formAssociated=true; static observedAttributes=['value','disabled'];
 #internals; #letters=Array.from('RUMBLE'); #cursor=6; #proof=''; #formDisabled=false;
 constructor(){
  super();this.#internals=this.attachInternals();const s=this.attachShadow({mode:'open'});
  s.innerHTML=`<style>
 :host{display:block;max-width:430px;box-sizing:border-box;container-type:inline-size;color:#171a1b;font:700 12px/1.35 Arial,sans-serif}
 *,*:before,*:after{box-sizing:border-box}
 .plate{background:#f2dfbb;border:3px solid #171a1b;box-shadow:5px 5px #171a1b;padding:9px;position:relative;overflow:hidden}
 .head{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;margin-bottom:8px;border-bottom:3px solid;padding:0 1px 6px}
 .head h2{font:950 clamp(19px,6cqi,31px)/.84 Arial Black,Arial,sans-serif;letter-spacing:-.09em;margin:0}
 .head small{background:#171a1b;color:#f9e9c7;padding:4px 6px;white-space:nowrap;font:700 9px monospace}
 .bed{background:radial-gradient(#202123 0.65px,transparent .9px) 0 0/4px 4px,#736d5e;border:3px solid #171a1b;box-shadow:inset 0 0 0 3px #cdbb91;padding:8px 5px 7px;position:relative}
 .rail{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:2px;padding:4px 1px;background:#332f28;border:1px solid #171a1b;min-height:52px}
 .sort{appearance:none;display:grid;place-items:center;min-width:0;min-height:43px;color:#f8e4af;font:950 clamp(12px,4.2cqi,25px)/1 Arial Black,Arial,sans-serif;background:linear-gradient(135deg,#74716b,#312e2b 46%,#625d52);border:1px solid #191919;border-top-color:#e3c997;box-shadow:inset 0 -5px #211f1b;text-shadow:0 1px #0b0c0a,1px 0 #0b0c0a;padding:1px 0;position:relative}
 .sort:after{content:'';position:absolute;bottom:6px;height:1px;width:65%;background:#ddd1aa80}
 .sort.empty{background:#28251f;border:1px dashed #726956;box-shadow:none;color:#9c927c}
 .sort.empty:after{height:0}
 .sort.caret{outline:2px solid #f8d322;outline-offset:-2px}
 .sort.new{animation:seat .25s cubic-bezier(.15,.88,.45,1.18) both}
 @keyframes seat{0%{transform:translateY(-24px) rotate(-17deg);opacity:.15}70%{transform:translateY(3px) rotate(3deg);opacity:1}100%{transform:none}}
 .measure{display:flex;justify-content:space-between;color:#f7e4c0;font:700 9px monospace;margin:5px 2px 0}
 .pointer{height:5px;background:repeating-linear-gradient(90deg,#171a1b 0 1px,transparent 1px 8.333%);position:relative;border-top:1px solid #171a1b;margin:0 6px}
 .pointer i{position:absolute;top:-3px;width:8px;height:8px;background:#f5d12e;border:1px solid #171a1b;transform:translateX(-50%) rotate(45deg);transition:left .16s}
 .sheet{margin:8px 0;background:radial-gradient(#171a1b1a .65px,transparent .9px) 0 0/4px 4px,#fff1cf;border:2px solid #171a1b;min-height:65px;display:grid;place-items:center;position:relative;overflow:hidden;padding:14px 5px 8px}
 .sheet:before{content:'PROOF / 01';position:absolute;top:3px;left:5px;color:#4a443a;font:700 8px monospace}
 .proof{font:950 clamp(17px,6cqi,29px)/1 Arial Black,Arial,sans-serif;letter-spacing:-.07em;text-align:center;overflow-wrap:anywhere;min-height:24px;color:#e42139;text-shadow:1px 1px #171a1b;white-space:pre-wrap}
 .proof:empty:after{content:'AWAITING IMPRESSION';font:700 10px monospace;letter-spacing:.04em;color:#686053;text-shadow:none}
 .sheet.imprint .proof{animation:strike .28s cubic-bezier(.2,.8,.35,1) both}
 @keyframes strike{0%{transform:scale(.65,1.55) translateY(-8px);opacity:0}55%{transform:scale(1.06,.9);opacity:1}100%{transform:none}}
 .range{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 7px;align-items:center;font:800 10px monospace;margin:5px 0}
 .range input{grid-column:1/-1;width:100%;accent-color:#e42139;margin:0;height:20px}
 .entry{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:5px;align-items:end}
 label.glyph{display:grid;gap:2px;font:800 9px monospace;min-width:0}
 input[type=text]{width:100%;min-width:0;background:#fff1cf;color:#171a1b;border:2px solid #171a1b;padding:6px 5px;font:900 15px monospace;height:34px}
 button{font:900 10px/1 monospace;cursor:pointer;background:#f6d72d;color:#171a1b;border:2px solid #171a1b;box-shadow:2px 2px #171a1b;padding:6px;min-height:34px;white-space:nowrap}
 button:active:not(:disabled){transform:translate(2px,2px);box-shadow:0 0}
 button:disabled{opacity:.45;cursor:default}
 :focus-visible{outline:3px dashed #cf1432;outline-offset:2px}
 .lower{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px;align-items:center;margin-top:7px}
 .imprint-btn{background:#e42139;color:white;font:950 13px Arial Black,Arial,sans-serif;letter-spacing:-.04em}
 .status{font:700 9px monospace;overflow-wrap:anywhere}
 @media(max-width:350px){.plate{padding:7px}.entry button{padding:5px 3px}.entry{gap:4px}.head small{font-size:8px}}
 @media(prefers-reduced-motion:reduce){.sort.new,.sheet.imprint .proof{animation:none}.pointer i{transition:none}}
 </style><section class="plate"><div class="head"><h2>COMPOSE<br>&amp; STRIKE!</h2><small>STICK Nº 12</small></div>
 <div class="bed" part="bed"><div class="rail" aria-hidden="true"></div><div class="measure" aria-hidden="true"><span>01</span><span>06</span><span>12</span></div><div class="pointer" aria-hidden="true"><i></i></div></div>
 <div class="range"><label for="cursor">INSERTION SLOT</label><output class="position"></output><input id="cursor" type="range" min="0" max="6" step="1" value="6" aria-label="Insertion slot"></div>
 <div class="entry"><label class="glyph">TYPE TO ADD <input type="text" aria-label="Text to insert" placeholder="A" maxlength="24" autocomplete="off" spellcheck="false"></label><button class="insert" type="button">INSERT</button><button class="delete" type="button" aria-label="Delete preceding glyph">⌫</button></div>
 <div class="sheet" part="proof" aria-label="Last printed proof"><div class="proof" aria-live="polite"></div></div>
 <div class="lower"><button class="clear" type="button">CLEAR</button><output class="status" aria-live="polite"></output><button class="imprint-btn" type="button">STRIKE!</button></div>
 </section>`;
  this.$('input[type=text]').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();this.#add()}});this.$('.insert').addEventListener('click',()=>this.#add());this.$('.delete').addEventListener('click',()=>this.backspace());this.$('.clear').addEventListener('click',()=>this.#commit([],0));this.$('.imprint-btn').addEventListener('click',()=>this.imprint());
  this.$('#cursor').addEventListener('input',e=>{e.stopPropagation();if(!this.disabled){this.cursor=+e.target.value;this.dispatchEvent(new CustomEvent('cursor-change',{detail:{cursor:this.cursor},bubbles:true,composed:true}))}});
  this.$('input[type=text]').addEventListener('input',e=>{e.stopPropagation();this.#syncButtons()});
  this.$('input[type=text]').addEventListener('change',e=>e.stopPropagation());this.$('#cursor').addEventListener('change',e=>e.stopPropagation());
 }
 $(q){return this.shadowRoot.querySelector(q)}
 connectedCallback(){this.#render()}
 attributeChangedCallback(k,o,v){if(o!==v){if(k==='value'){this.#letters=scalars(v??'RUMBLE');this.#cursor=this.#letters.length}this.#render()}}
 get value(){return this.#letters.join('')} set value(v){this.#letters=scalars(v);this.#cursor=this.#letters.length;this.#render()}
 get cursor(){return this.#cursor} set cursor(v){this.#cursor=bounded(v,this.#letters.length);this.#render()}
 get proof(){return this.#proof}
 get disabled(){return this.hasAttribute('disabled')||this.#formDisabled}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get form(){return this.#internals.form}get name(){return this.getAttribute('name')??''}set name(v){this.setAttribute('name',v)}
 formDisabledCallback(v){this.#formDisabled=Boolean(v);this.#render()}
 formResetCallback(){this.#letters=scalars(this.getAttribute('value')??'RUMBLE');this.#cursor=this.#letters.length;this.#proof='';this.$('input[type=text]').value='';this.#render()}
 formStateRestoreCallback(v){if(typeof v==='string')this.value=v}
 #add(){const input=this.$('input[type=text]');if(this.insert(input.value)){input.value='';this.#syncButtons()}}
 insert(text){if(this.disabled)return false;const inserted=scalars(text).slice(0,MAX-this.#letters.length);if(!inserted.length)return false;const at=this.#cursor;const next=this.#letters.slice();next.splice(at,0,...inserted);this.#commit(next,at+inserted.length,at,inserted.length);return true}
 backspace(){if(this.disabled||!this.#cursor)return false;const next=this.#letters.slice(),at=this.#cursor-1;next.splice(at,1);this.#commit(next,at);return true}
 imprint(){if(this.disabled||!this.#letters.length)return false;this.#proof=this.value;this.#render();const sheet=this.$('.sheet');sheet.classList.remove('imprint');void sheet.offsetWidth;sheet.classList.add('imprint');this.dispatchEvent(new CustomEvent('imprint',{detail:{text:this.#proof},bubbles:true,composed:true}));return true}
 #commit(letters,cursor,from=-1,count=0){if(this.disabled)return;const old=this.value;this.#letters=letters.slice(0,MAX);this.#cursor=bounded(cursor,this.#letters.length);this.#render(from,count);if(this.value!==old){for(const type of ['input','change'])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}));this.dispatchEvent(new CustomEvent('composition-change',{detail:{value:this.value,cursor:this.cursor},bubbles:true,composed:true}))}}
 #syncButtons(){const disabled=this.disabled,input=this.$('input[type=text]');this.$('.insert').disabled=disabled||!input.value||this.#letters.length>=MAX;this.$('.delete').disabled=disabled||!this.#cursor;this.$('.clear').disabled=disabled||!this.#letters.length;this.$('.imprint-btn').disabled=disabled||!this.#letters.length;input.disabled=disabled;this.$('#cursor').disabled=disabled}
 #render(from=-1,count=0){const rail=this.$('.rail');rail.replaceChildren();for(let i=0;i<MAX;i++){const b=document.createElement('span');b.className='sort'+(i>=this.#letters.length?' empty':'')+(i===this.#cursor?' caret':'')+(i>=from&&i<from+count?' new':'');b.textContent=i>=this.#letters.length?'·':this.#letters[i]===' '?'␣':this.#letters[i];rail.append(b)}const range=this.$('#cursor');range.max=String(this.#letters.length);range.value=String(this.#cursor);range.setAttribute('aria-valuetext',this.#cursor+' of '+this.#letters.length+' glyphs');this.$('.position').value=(this.#cursor+1)+' / '+(this.#letters.length+1);this.$('.pointer i').style.left=(this.#cursor/MAX*100)+'%';this.$('.proof').textContent=this.#proof;this.$('.status').value=this.#letters.length+'/'+MAX+' SORTS · '+(this.#letters.length===MAX?'FULL':'READY');this.#internals.setFormValue(this.disabled?null:this.value);this.#syncButtons()}
}
if(!customElements.get('rumble-composing-stick'))customElements.define('rumble-composing-stick',RumbleComposingStick);
export {RumbleComposingStick};
