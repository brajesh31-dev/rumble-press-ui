/* Original Rumble Press standalone control. MIT code. No imports, assets or audio. */
const digits=(v,n)=>String(v??'').replace(/[^0-9]/g,'').slice(0,n);
function checkDigit(body){return body.length===8?String((10-body.split('').reduce((s,d,i)=>s+Number(d)*(i%2===0?3:1),0)%10)%10):null}
class RumbleCheckDigitStamp extends HTMLElement{
 static formAssociated=true;static observedAttributes=['body','check-digit','disabled'];
 #internals;#body='12345678';#claimed='2';#formDisabled=false;
 constructor(){super();this.#internals=this.attachInternals();const s=this.attachShadow({mode:'open'});
 s.innerHTML=`<style>
 :host{display:block;width:100%;min-width:0;max-width:430px;color:#191b18;container-type:inline-size;font:700 12px/1.3 Arial,sans-serif}*{box-sizing:border-box}
 .frame{background:#f2e2bd;border:3px solid #191b18;box-shadow:5px 5px #191b18;padding:9px}
 header{display:flex;justify-content:space-between;align-items:end;gap:5px;margin:0 0 8px;padding-bottom:6px;border-bottom:3px solid}
 h2{font:950 clamp(23px,7cqi,34px)/.83 Arial Black,Arial,sans-serif;letter-spacing:-.085em;transform:skew(-5deg);margin:0}
 header small{background:#191b18;color:#f5e7c4;font:800 9px monospace;padding:5px;white-space:nowrap}
 .bed{background:radial-gradient(#191b18a0 .7px,transparent 1px) 0 0/4px 4px,#716958;border:3px solid #191b18;padding:7px;overflow:hidden}
 .label{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px;background:#fff0ce;padding:8px 5px 5px;border:2px solid #191b18;box-shadow:2px 2px #191b18;align-items:end}
 .label::before{content:'PRESS PROOF / LOCAL ID';position:absolute;top:2px;left:5px;font:800 7px monospace;letter-spacing:.03em;color:#4e483e}
 .wheels{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:1px;margin-top:7px;min-width:0}
 .wheel{background:linear-gradient(#61594b,#292a25 60%,#4c483b);box-shadow:inset 0 3px #9a8d7099,inset 0 -4px #151713;border:1px solid #191b18;color:#fff0ce;text-align:center;padding:5px 0 6px;font:900 clamp(12px,4.1cqi,20px)/1 monospace;min-width:0}
 .wheel.empty{color:#aa9d80;font-weight:600}
 .stamp{display:grid;place-items:center;background:#f8d52b;border:2px solid #191b18;box-shadow:2px 2px #191b18;width:42px;height:35px;color:#191b18;font:950 26px/1 Arial Black,Arial,sans-serif;letter-spacing:-.08em;transform:rotate(-5deg)}
 .stamp.strike{animation:slam .26s cubic-bezier(.16,.8,.5,1) both}
 @keyframes slam{0%{transform:scale(1.5) translateY(-30px) rotate(-15deg);opacity:.2}60%{transform:scale(.94,1.05) rotate(1deg);opacity:1}100%{transform:rotate(-5deg)}}
 .weights{font:700 9px monospace;color:#61594a;grid-column:1/-1;white-space:normal;padding-top:3px;border-top:1px dashed #675c43}
 .inputs{display:grid;grid-template-columns:minmax(0,1fr) 64px;gap:5px;margin-top:8px;font:800 9px monospace}
 label{display:grid;gap:3px;min-width:0}
 input{width:100%;min-width:0;height:33px;background:#fff0ce;color:#191b18;border:2px solid #191b18;padding:5px;font:900 15px monospace}
 input[aria-invalid=true]{border-color:#d82039}
 .actions{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,auto);gap:7px;margin-top:7px;align-items:stretch}
 .status{background:#191b18;color:#fff0ce;padding:4px 6px;min-width:0;font:800 9px/1.2 monospace;overflow-wrap:anywhere}
 .status strong{display:block;font:950 15px/1.1 Arial Black,Arial,sans-serif;letter-spacing:-.04em}
 .status[data-valid=true] strong{color:#f8d52b}.status[data-valid=false] strong{color:#ff7586}
 button{background:#e3263f;color:white;border:2px solid #191b18;box-shadow:2px 2px #191b18;cursor:pointer;padding:5px 7px;font:950 12px Arial Black,Arial,sans-serif;white-space:nowrap}
 button:active:not(:disabled){transform:translate(2px,2px);box-shadow:none}
 button:disabled{opacity:.45;cursor:default}:focus-visible{outline:3px dashed #d82039;outline-offset:2px}
 @media(prefers-reduced-motion:reduce){.stamp.strike{animation:none}}
 </style><section class="frame"><header><h2>CHECK<br>&amp; STAMP!</h2><small>MOD / 10</small></header><div class="bed" aria-hidden="true"><div class="label"><div class="wheels"></div><div class="stamp"></div><div class="weights"></div></div></div><div class="inputs"><label>8-DIGIT PROOF ID<input class="body" type="text" inputmode="numeric" maxlength="8" aria-label="Eight digit proof identifier" autocomplete="off" spellcheck="false"></label><label>CLAIMED<input class="digit" type="text" inputmode="numeric" maxlength="1" aria-label="Claimed check digit" autocomplete="off" spellcheck="false"></label></div><div class="actions"><output class="status" aria-live="polite"><strong></strong><span></span></output><button type="button" class="stamp-btn">STAMP</button></div></section>`;
 const body=this.$('.body'),claim=this.$('.digit');
 for(const input of [body,claim]){input.addEventListener('input',e=>{e.stopPropagation();if(this.disabled)return;this.#commit(digits(body.value,8),digits(claim.value,1),'input')});input.addEventListener('change',e=>{e.stopPropagation();if(!this.disabled)this.#emit('change')})}
 this.$('.stamp-btn').addEventListener('click',()=>this.stamp());
 }
 $(q){return this.shadowRoot.querySelector(q)}
 connectedCallback(){this.#render()}
 attributeChangedCallback(k,o,v){if(o===v)return;if(k==='body')this.#body=digits(v??'12345678',8);else if(k==='check-digit')this.#claimed=digits(v??'2',1);this.#render()}
 get body(){return this.#body}set body(v){this.#body=digits(v,8);this.#render()}
 get claimed(){return this.#claimed}set claimed(v){this.#claimed=digits(v,1);this.#render()}
 get expected(){return checkDigit(this.#body)}
 get valid(){return this.expected!==null&&this.#claimed===this.expected}
 get value(){return this.valid?this.#body+this.#claimed:''}set value(v){const str=digits(v,9);this.#body=str.slice(0,8);this.#claimed=str.slice(8,9);this.#render()}
 get disabled(){return this.hasAttribute('disabled')||this.#formDisabled}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get name(){return this.getAttribute('name')??''}set name(v){this.setAttribute('name',v)}
 get form(){return this.#internals.form}get validity(){return this.#internals.validity}get validationMessage(){return this.#internals.validationMessage}get willValidate(){return this.#internals.willValidate}
 checkValidity(){return this.#internals.checkValidity()}reportValidity(){return this.#internals.reportValidity()}
 formDisabledCallback(v){this.#formDisabled=Boolean(v);this.#render()}
 formResetCallback(){this.#body=digits(this.getAttribute('body')??'12345678',8);this.#claimed=digits(this.getAttribute('check-digit')??'2',1);this.#render()}
 formStateRestoreCallback(v){try{const s=JSON.parse(v);this.#body=digits(s.body,8);this.#claimed=digits(s.claimed,1);this.#render()}catch{}}
 stamp(){if(this.disabled||this.expected===null||this.#claimed===this.expected)return false;this.#commit(this.#body,this.expected,'both');const stamp=this.$('.stamp');stamp.classList.remove('strike');void stamp.offsetWidth;stamp.classList.add('strike');return true}
 #commit(body,claim,events){const changed=body!==this.#body||claim!==this.#claimed;this.#body=body;this.#claimed=claim;this.#render();if(changed){this.#emit('input');if(events==='both')this.#emit('change')}}
 #emit(type){this.dispatchEvent(new Event(type,{bubbles:true,composed:true}));this.dispatchEvent(new CustomEvent('check-'+type,{detail:{body:this.body,claimed:this.claimed,expected:this.expected,valid:this.valid,value:this.value},bubbles:true,composed:true}))}
 #render(){const expected=this.expected,body=this.$('.body'),claimed=this.$('.digit'),valid=this.valid;
 if(body.value!==this.#body)body.value=this.#body;if(claimed.value!==this.#claimed)claimed.value=this.#claimed;body.disabled=claimed.disabled=this.disabled;body.setAttribute('aria-invalid',String(this.#body.length!==8));claimed.setAttribute('aria-invalid',String(!valid&&this.#body.length===8));
 this.$('.wheels').replaceChildren(...Array.from({length:8},(_,i)=>{const d=document.createElement('span');d.className='wheel'+(!this.#body[i]?' empty':'');d.textContent=this.#body[i]??'·';return d}));this.$('.stamp').textContent=this.#claimed||'?';this.$('.weights').textContent='3 · 1 · 3 · 1 · 3 · 1 · 3 · 1  /  EXPECTED: '+(expected??'—');
 const status=this.$('.status');status.dataset.valid=String(valid);this.$('.status strong').textContent=valid?'CHECKED!':expected===null?'INCOMPLETE':'MISMATCH';this.$('.status span').textContent=valid?'Proof ID '+this.value+' accepted':expected===null?'Enter all 8 identifier digits':'Expected '+expected+' / received '+(this.#claimed||'—');const b=this.$('.stamp-btn');b.disabled=this.disabled||expected===null||valid;b.textContent=expected===null?'STAMP':'STAMP '+expected;
 if(this.disabled||valid)this.#internals.setValidity({});else this.#internals.setValidity({customError:true},expected===null?'Enter all eight proof identifier digits.':'Check digit must be '+expected+'.',expected===null?body:claimed);
 this.#internals.setFormValue(this.disabled||!valid?null:this.value,JSON.stringify({body:this.body,claimed:this.claimed}))
 }
}
if(!customElements.get('rumble-check-digit-stamp'))customElements.define('rumble-check-digit-stamp',RumbleCheckDigitStamp);
export {RumbleCheckDigitStamp};
