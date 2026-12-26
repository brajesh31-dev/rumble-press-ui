/* Original Rumble Press standalone control. MIT code. No imports, assets or audio. */
const MODES=['upper','lower','title','sentence'];
const clean=v=>Array.from(String(v??'').replace(/[\u0000-\u001f\u007f]/g,' ')).slice(0,120).join('');
const modeFor=v=>MODES.includes(v)?v:'upper';
function caseResult(text,mode){
 if(mode==='upper')return text.toUpperCase();
 if(mode==='lower')return text.toLowerCase();
 const lower=text.toLowerCase();
 if(mode==='title')return lower.replace(/(^|\s+)([^\s]*?)(\p{L})/gu,(_,gap,prefix,letter)=>gap+prefix+letter.toUpperCase());
 let initial=true,result='';
 for(const ch of lower){if(initial&&/\p{L}/u.test(ch)){result+=ch.toUpperCase();initial=false}else result+=ch;if(/[.!?]/u.test(ch))initial=true}
 return result;
}
class RumbleCaseFlip extends HTMLElement{
 static formAssociated=true;static observedAttributes=['source','mode','disabled'];
 #source='print loud. ink bites!';#mode='upper';#internals;#formDisabled=false;
 constructor(){super();this.#internals=this.attachInternals();const s=this.attachShadow({mode:'open'});
 s.innerHTML=`<style>
 :host{display:block;max-width:430px;color:#16191b;container-type:inline-size;font:700 12px/1.3 Arial,sans-serif}
 *{box-sizing:border-box}
 .frame{background:#f2e5c6;border:3px solid #16191b;padding:9px;box-shadow:5px 5px #16191b;overflow:hidden}
 header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:5px;align-items:end;border-bottom:3px solid;padding-bottom:6px;margin-bottom:7px}
 h2{font:950 clamp(24px,7cqi,35px)/.9 Arial Black,Arial,sans-serif;letter-spacing:-.095em;margin:0;transform:skew(-5deg)}
 header small{font:700 9px monospace;background:#16191b;color:#f2e5c6;padding:5px}
 .machine{position:relative;isolation:isolate;border:3px solid #16191b;background:repeating-linear-gradient(135deg,#282b2b 0 6px,#373636 6px 12px);padding:8px 8px 10px;min-height:112px;overflow:hidden}
 .machine:before,.machine:after{content:'';position:absolute;top:0;bottom:0;width:10px;background:radial-gradient(circle,#d9d0b2 1px,#55544c 2px,transparent 3px) 0 0/10px 15px;pointer-events:none;z-index:3}
 .machine:before{left:0}.machine:after{right:0}
 .roller{height:7px;background:linear-gradient(#d1c8ad,#4d4d47 40%,#211f1c 78%,#c4bca1);border:1px solid #121412;box-shadow:0 1px #817c67;margin:0 3px}
 .paper{position:relative;min-height:92px;padding:15px 7px 14px;margin:0 8px;background:radial-gradient(#37281c2a .6px,transparent 1px) 0 0/4px 4px,#fbefd0;display:flex;align-items:center;justify-content:center;perspective:240px;border-left:1px solid #a89676;border-right:1px solid #a89676}
 .lettering{font:950 clamp(17px,6.1cqi,32px)/.99 Arial Black,Arial,sans-serif;letter-spacing:-.07em;color:#d8223d;text-shadow:1px 1px #16191b;margin:0;text-align:center;overflow-wrap:anywhere;white-space:pre-wrap}
 .paper[data-mode=lower] .lettering{font-style:italic;letter-spacing:-.035em;color:#1b2528}
 .paper[data-mode=title] .lettering{color:#1b2528;letter-spacing:-.05em}
 .paper[data-mode=sentence] .lettering{font-family:Georgia,serif;letter-spacing:-.045em;color:#ae1630}
 .paper.flip{animation:paper-flip .31s cubic-bezier(.25,.8,.25,1)}
 @keyframes paper-flip{0%{transform:rotateX(-82deg);filter:brightness(.6)}75%{transform:rotateX(8deg)}100%{transform:none}}
 .meter{position:absolute;bottom:1px;right:1px;background:#f5cf2c;color:#16191b;font:900 9px monospace;border:1px solid #16191b;padding:3px;transform:skew(-5deg)}
 .source-label{display:grid;gap:3px;font:800 9px monospace;margin:7px 0}
 input[type=text]{min-width:0;width:100%;background:#fff5db;color:#16191b;border:2px solid #16191b;padding:6px;font:700 13px monospace}
 fieldset{border:0;padding:0;margin:0;min-width:0}legend{font:800 9px monospace;margin-bottom:4px}
 .modes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
 .choice{display:block;position:relative;cursor:pointer;min-width:0;text-align:center;background:#fff2cf;border:2px solid #16191b;box-shadow:2px 2px #16191b;padding:4px 2px 5px;color:#16191b}
 .choice:has(input:checked){background:#f5cf2c;transform:translate(2px,2px);box-shadow:none}
 .choice:has(input:disabled){opacity:.45;cursor:default}.choice:has(input:focus-visible){outline:3px dashed #c52237;outline-offset:2px}
 .choice input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:inherit}
 .choice b{font:950 clamp(14px,5cqi,23px)/1 Arial Black,Arial,sans-serif;display:block;letter-spacing:-.07em}
 .choice span{display:block;font:800 8px monospace;overflow-wrap:anywhere}
 .foot{display:flex;align-items:center;justify-content:space-between;gap:4px;margin-top:8px;border:2px solid #16191b;padding:5px;background:#16191b;color:#f8e6be}
 .info{font:700 9px monospace;overflow-wrap:anywhere}
 button{background:#e42139;color:#fff;border:1px solid #16191b;padding:5px 7px;font:900 10px monospace;cursor:pointer;white-space:nowrap}
 button:disabled{opacity:.45;cursor:default}:focus-visible{outline:3px dashed #d8223d;outline-offset:2px}
 @media(prefers-reduced-motion:reduce){.paper.flip{animation:none}}
 </style><section class="frame"><header><h2>CASE<br>FLIP!</h2><small>LETTER SORT / 04</small></header><div class="machine"><div class="roller"></div><div class="paper" part="paper"><div class="lettering" aria-live="polite" part="lettering"></div></div><div class="roller"></div><span class="meter" aria-hidden="true">K-CHIK!</span></div><label class="source-label">TEXT BEFORE CONVERSION<input type="text" aria-label="Text before conversion" maxlength="240" spellcheck="false"></label><fieldset><legend>CASE STYLE</legend><div class="modes"><label class="choice"><input type="radio" name="case" value="upper" aria-label="Uppercase"><b>AB</b><span>UPPER</span></label><label class="choice"><input type="radio" name="case" value="lower" aria-label="Lowercase"><b>ab</b><span>LOWER</span></label><label class="choice"><input type="radio" name="case" value="title" aria-label="Title case"><b>Ab</b><span>TITLE</span></label><label class="choice"><input type="radio" name="case" value="sentence" aria-label="Sentence case"><b>Aa.</b><span>SENTENCE</span></label></div></fieldset><div class="foot"><output class="info" aria-live="polite"></output><button class="reset" type="button">RESET</button></div></section>`;
 const source=this.$('input[type=text]');source.addEventListener('input',e=>{e.stopPropagation();if(!this.disabled)this.#commit(clean(source.value),this.#mode,false,'input')});source.addEventListener('change',e=>{e.stopPropagation();if(!this.disabled)this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))});
 s.addEventListener('change',e=>{if(e.target.matches('input[type=radio]')){e.stopPropagation();if(!this.disabled)this.#commit(this.#source,modeFor(e.target.value),true,'both')}});s.addEventListener('input',e=>{if(e.target.matches('input[type=radio]'))e.stopPropagation()});
 this.$('.reset').addEventListener('click',()=>{if(!this.disabled)this.#commit(clean(this.getAttribute('source')??'print loud. ink bites!'),modeFor(this.getAttribute('mode')),true,'both')});
 }
 $(q){return this.shadowRoot.querySelector(q)}
 connectedCallback(){this.#render()}
 attributeChangedCallback(k,o,v){if(o===v)return;if(k==='source')this.#source=clean(v??'print loud. ink bites!');if(k==='mode')this.#mode=modeFor(v);this.#render()}
 get source(){return this.#source}set source(v){this.#source=clean(v);this.#render()}
 get mode(){return this.#mode}set mode(v){this.#mode=modeFor(v);this.#render()}
 get value(){return caseResult(this.#source,this.#mode)}
 get disabled(){return this.hasAttribute('disabled')||this.#formDisabled}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get form(){return this.#internals.form}get name(){return this.getAttribute('name')??''}set name(v){this.setAttribute('name',v)}
 formDisabledCallback(v){this.#formDisabled=Boolean(v);this.#render()}
 formResetCallback(){this.#source=clean(this.getAttribute('source')??'print loud. ink bites!');this.#mode=modeFor(this.getAttribute('mode'));this.#render()}
 formStateRestoreCallback(state){try{const v=JSON.parse(state);if(typeof v.source==='string'&&MODES.includes(v.mode)){this.#source=clean(v.source);this.#mode=v.mode;this.#render()}}catch{}}
 #commit(source,mode,animate,events){const changed=source!==this.#source||mode!==this.#mode;this.#source=source;this.#mode=mode;this.#render();if(!changed)return;if(animate){const p=this.$('.paper');p.classList.remove('flip');void p.offsetWidth;p.classList.add('flip')}this.dispatchEvent(new Event('input',{bubbles:true,composed:true}));if(events==='both')this.dispatchEvent(new Event('change',{bubbles:true,composed:true}));this.dispatchEvent(new CustomEvent('case-change',{detail:{source:this.source,mode:this.mode,value:this.value},bubbles:true,composed:true}))}
 #render(){const text=this.$('input[type=text]');if(text.value!==this.#source)text.value=this.#source;text.disabled=this.disabled;for(const input of this.shadowRoot.querySelectorAll('input[type=radio]')){input.checked=input.value===this.#mode;input.disabled=this.disabled}this.$('.reset').disabled=this.disabled;this.$('.paper').dataset.mode=this.#mode;this.$('.lettering').textContent=this.value;this.$('.info').value=this.#mode.toUpperCase()+' · '+Array.from(this.value).length+' CHARS';this.#internals.setFormValue(this.disabled?null:this.value,JSON.stringify({source:this.#source,mode:this.#mode}))}
}
if(!customElements.get('rumble-case-flip'))customElements.define('rumble-case-flip',RumbleCaseFlip);
export {RumbleCaseFlip};
