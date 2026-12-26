/* Original Rumble Press single-file runtime. MIT code. No imports, assets or audio. */
const textFor=(v,max)=>Array.from(String(v??'').replace(/[\u0000-\u001f\u007f]/g,' ')).slice(0,max).join('');
const escaped=v=>Array.from(v,ch=>'\\^$.*+?()[]{}|'.includes(ch)?'\\'+ch:ch).join('');
const matches=(text,find,sensitive)=>find?[...text.matchAll(new RegExp(escaped(find),sensitive?'gu':'giu'))].map(m=>({start:m.index,end:m.index+m[0].length})): [];
class RumbleReplacePress extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','find','replacement','case-sensitive','disabled'];
 #internals;#text='INK IN INK. PRINT INK.';#find='INK';#replacement='PRINT';#sensitive=false;#cursor=0;#notice='';#formDisabled=false;
 constructor(){super();this.#internals=this.attachInternals();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:block;width:100%;min-width:0;max-width:430px;color:#171914;container-type:inline-size;font:700 12px/1.3 Arial,sans-serif}*{box-sizing:border-box}
 .frame{background:#f1e1b9;border:3px solid #171914;box-shadow:5px 5px #171914;padding:9px}
 header{display:flex;justify-content:space-between;align-items:end;gap:6px;border-bottom:3px solid;padding-bottom:6px;margin-bottom:7px}
 h2{font:950 clamp(23px,7cqi,33px)/.83 Arial Black,Arial,sans-serif;letter-spacing:-.08em;transform:skew(-5deg);margin:0}
 header small{background:#171914;color:#f6e5bc;font:800 9px monospace;padding:5px;white-space:nowrap}
 .proof{background:radial-gradient(#1719141c .6px,transparent .9px) 0 0/4px 4px,#fff0ce;border:3px solid #171914;box-shadow:2px 2px #171914;padding:16px 7px 7px;position:relative;min-height:70px;max-height:120px;overflow:auto}
 .proof::before{content:'EDITORIAL PROOF / LIVE';position:absolute;top:2px;left:5px;font:800 8px monospace;color:#655842}
 .preview{font:950 clamp(17px,5.5cqi,24px)/1.1 Arial Black,Arial,sans-serif;color:#171914;letter-spacing:-.06em;white-space:pre-wrap;overflow-wrap:anywhere}
 mark{display:inline;background:#f5d42b;box-shadow:inset 0 -2px #171914;color:#171914;padding:0 .5px}
 mark.next{background:#df293e;color:#fff0ce;box-shadow:inset 0 -2px #171914;outline:1px solid #171914}
 .proof.hit{animation:press .21s cubic-bezier(.2,.85,.35,1)}@keyframes press{0%{transform:scale(.97,1.04)}70%{transform:scale(1.02,.96)}100%{transform:none}}
 label{min-width:0;display:grid;gap:3px;font:800 9px monospace}
 label.source{margin-top:7px}textarea,input[type=text]{font:700 12px/1.25 monospace;min-width:0;width:100%;color:#171914;background:#fff0ce;border:2px solid #171914;padding:5px}
 textarea{height:42px;resize:vertical;min-height:34px;max-height:100px}input[type=text]{height:30px}
 .params{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:5px;margin-top:5px}
 .case{display:flex;gap:5px;align-items:center;margin-top:5px;font:800 9px monospace;cursor:pointer}.case input{margin:0;accent-color:#df293e;width:17px;height:17px}
 .actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:6px 0 0}
 button{font:900 10px monospace;background:#f5d42b;color:#171914;border:2px solid #171914;box-shadow:2px 2px #171914;padding:5px 4px;min-height:31px;cursor:pointer}
 button.all{background:#df293e;color:white}button:active:not(:disabled){transform:translate(2px,2px);box-shadow:none}button:disabled{opacity:.45;cursor:default}
 .status{display:block;background:#171914;color:#fff0ce;padding:5px;margin-top:7px;font:800 9px monospace;overflow-wrap:anywhere}
 :focus-visible{outline:3px dashed #df293e;outline-offset:2px}
 @media(prefers-reduced-motion:reduce){.proof.hit{animation:none}}
 </style><section class="frame"><header><h2>FIND<br>&amp; STRIKE!</h2><small>LITERAL / EDIT</small></header><div class="proof" part="proof" aria-hidden="true"><div class="preview"></div></div><label class="source">EDITABLE TEXT<textarea aria-label="Text to edit" maxlength="320"></textarea></label><div class="params"><label>FIND<input class="find" type="text" aria-label="Literal text to find" maxlength="80"></label><label>REPLACE WITH<input class="replacement" type="text" aria-label="Replacement text" maxlength="80"></label></div><label class="case"><input class="sensitive" type="checkbox">MATCH CASE</label><div class="actions"><button class="next-btn" type="button">REPLACE NEXT</button><button class="all" type="button">REPLACE ALL</button></div><output class="status" aria-live="polite"></output></section>`;
 const text=this.$('textarea'),find=this.$('.find'),rep=this.$('.replacement'),sense=this.$('.sensitive');
 text.addEventListener('input',e=>{e.stopPropagation();if(this.disabled)return;const next=textFor(text.value,160),changed=next!==this.value;this.#text=next;this.#cursor=0;this.#notice='';this.#render();if(changed)this.#emit('input','edit',1)});
 text.addEventListener('change',e=>{e.stopPropagation();if(!this.disabled)this.#emit('change','edit',1)});
 for(const field of [find,rep]){field.addEventListener('input',e=>{e.stopPropagation();if(this.disabled)return;this.#find=textFor(find.value,40);this.#replacement=textFor(rep.value,40);this.#cursor=0;this.#notice='';this.#render();this.#query()});field.addEventListener('change',e=>e.stopPropagation())}
 sense.addEventListener('input',e=>e.stopPropagation());sense.addEventListener('change',e=>{e.stopPropagation();if(this.disabled)return;this.#sensitive=sense.checked;this.#cursor=0;this.#notice='';this.#render();this.#query()});
 this.$('.next-btn').addEventListener('click',()=>this.replaceNext());this.$('.all').addEventListener('click',()=>this.replaceAll())
 }
 $(q){return this.shadowRoot.querySelector(q)}
 connectedCallback(){this.#render()}
 attributeChangedCallback(k,o,v){if(o===v)return;if(k==='value')this.#text=textFor(v??'INK IN INK. PRINT INK.',160);else if(k==='find')this.#find=textFor(v??'INK',40);else if(k==='replacement')this.#replacement=textFor(v??'PRINT',40);else if(k==='case-sensitive')this.#sensitive=v!==null;this.#cursor=0;this.#notice='';this.#render()}
 get value(){return this.#text}set value(v){this.#text=textFor(v,160);this.#cursor=0;this.#notice='';this.#render()}
 get find(){return this.#find}set find(v){this.#find=textFor(v,40);this.#cursor=0;this.#notice='';this.#render()}
 get replacement(){return this.#replacement}set replacement(v){this.#replacement=textFor(v,40);this.#cursor=0;this.#notice='';this.#render()}
 get caseSensitive(){return this.#sensitive}set caseSensitive(v){this.#sensitive=Boolean(v);this.#cursor=0;this.#notice='';this.#render()}
 get matchCount(){return matches(this.value,this.find,this.caseSensitive).length}
 get disabled(){return this.hasAttribute('disabled')||this.#formDisabled}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get name(){return this.getAttribute('name')??''}set name(v){this.setAttribute('name',v)}
 get form(){return this.#internals.form}
 formDisabledCallback(v){this.#formDisabled=Boolean(v);this.#render()}
 formResetCallback(){this.#text=textFor(this.getAttribute('value')??'INK IN INK. PRINT INK.',160);this.#find=textFor(this.getAttribute('find')??'INK',40);this.#replacement=textFor(this.getAttribute('replacement')??'PRINT',40);this.#sensitive=this.hasAttribute('case-sensitive');this.#cursor=0;this.#notice='';this.#render()}
 formStateRestoreCallback(v){try{const s=JSON.parse(v);this.#text=textFor(s.text,160);this.#find=textFor(s.find,40);this.#replacement=textFor(s.replacement,40);this.#sensitive=Boolean(s.sensitive);this.#cursor=0;this.#notice='';this.#render()}catch{}}
 #next(list){return list.find(m=>m.start>=this.#cursor)??list[0]}
 replaceNext(){if(this.disabled)return false;const m=this.#next(matches(this.value,this.find,this.caseSensitive));if(!m)return false;const next=this.value.slice(0,m.start)+this.replacement+this.value.slice(m.end);return this.#commit(next,'next',1,m.start+this.replacement.length)}
 replaceAll(){if(this.disabled)return false;const list=matches(this.value,this.find,this.caseSensitive);if(!list.length)return false;let next='',offset=0;for(const m of list){next+=this.value.slice(offset,m.start)+this.replacement;offset=m.end}next+=this.value.slice(offset);return this.#commit(next,'all',list.length,0)}
 #commit(text,action,count,cursor){if(Array.from(text).length>160){this.#notice='RESULT TOO LONG / 160 LIMIT';this.#render();return false}if(text===this.value){this.#notice='NO TEXT CHANGE';this.#cursor=cursor;this.#render();return false}this.#text=text;this.#cursor=cursor;this.#notice=count+' REPLACED';this.#render();const proof=this.$('.proof');proof.classList.remove('hit');void proof.offsetWidth;proof.classList.add('hit');this.#emit('input',action,count);this.#emit('change',action,count);return true}
 #query(){this.dispatchEvent(new CustomEvent('query-change',{detail:{find:this.find,replacement:this.replacement,caseSensitive:this.caseSensitive,count:this.matchCount},bubbles:true,composed:true}))}
 #emit(type,action,count){this.dispatchEvent(new Event(type,{bubbles:true,composed:true}));this.dispatchEvent(new CustomEvent('replace-'+type,{detail:{action,count,value:this.value,remaining:this.matchCount},bubbles:true,composed:true}))}
 #render(){const text=this.$('textarea'),find=this.$('.find'),rep=this.$('.replacement'),sense=this.$('.sensitive');if(text.value!==this.value)text.value=this.value;if(find.value!==this.find)find.value=this.find;if(rep.value!==this.replacement)rep.value=this.replacement;sense.checked=this.caseSensitive;for(const f of [text,find,rep,sense])f.disabled=this.disabled;
 const list=matches(this.value,this.find,this.caseSensitive),next=this.#next(list),preview=this.$('.preview');preview.replaceChildren();let offset=0;for(const m of list){preview.append(document.createTextNode(this.value.slice(offset,m.start)));const mark=document.createElement('mark');mark.textContent=this.value.slice(m.start,m.end);mark.classList.toggle('next',m===next);preview.append(mark);offset=m.end}preview.append(document.createTextNode(this.value.slice(offset)));this.$('.next-btn').disabled=this.disabled||!list.length;this.$('.all').disabled=this.disabled||!list.length;this.$('.status').value=(this.#notice?this.#notice+' · ':'')+list.length+' MATCH'+(list.length===1?'':'ES');this.#internals.setFormValue(this.disabled?null:this.value,JSON.stringify({text:this.value,find:this.find,replacement:this.replacement,sensitive:this.caseSensitive}))}
}
if(!customElements.get('rumble-replace-press'))customElements.define('rumble-replace-press',RumbleReplacePress);
export {RumbleReplacePress};
