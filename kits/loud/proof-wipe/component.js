/* Original Rumble Press standalone control. MIT code. No imports, assets or audio. */
const bounded=n=>Math.max(0,Math.min(100,Number.isFinite(Number(n))?Math.round(Number(n)):50));
const clean=(v,fallback)=>Array.from(String(v??fallback).replace(/[\u0000-\u001f\u007f]/g,' ')).slice(0,78).join('');
class RumbleProofWipe extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','before','after','disabled'];
 #internals;#value=48;#before='MAKE NOISE. IN INK.';#after='MAKE NOISE! IN INK.';#formDisabled=false;#drag=null;
 constructor(){super();this.#internals=this.attachInternals();const s=this.attachShadow({mode:'open'});
 s.innerHTML=`<style>
 :host{display:block;color:#171917;max-width:430px;container-type:inline-size;font:700 12px/1.3 Arial,sans-serif}
 *{box-sizing:border-box}
 .frame{background:#f1e1ba;border:3px solid #171917;box-shadow:5px 5px #171917;padding:9px}
 header{display:flex;justify-content:space-between;align-items:flex-end;gap:6px;border-bottom:3px solid;padding-bottom:6px;margin-bottom:8px}
 h2{font:950 clamp(23px,7cqi,34px)/.84 Arial Black,Arial,sans-serif;letter-spacing:-.08em;transform:skew(-4deg);margin:0}
 header small{font:800 9px monospace;color:#f5e6ba;background:#171917;padding:5px}
 .stage{position:relative;isolation:isolate;height:clamp(115px,38cqi,160px);background:#fff1ce;border:3px solid #171917;overflow:hidden;touch-action:none;cursor:ew-resize;--wipe:48%;}
 .print{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:12px 11px;pointer-events:none;overflow:hidden}
 .print:before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(#17191716 .9px,transparent 1.2px) 0 0/5px 5px}
 .print:after{content:'';position:absolute;inset:6px;border:1px solid #1719176c;pointer-events:none}
 .letter{font:950 clamp(21px,8.5cqi,36px)/.86 Arial Black,Arial,sans-serif;letter-spacing:-.075em;color:#171917;transform:skew(-6deg);text-align:center;overflow-wrap:anywhere;white-space:pre-wrap;text-shadow:1px 1px #f2d8a1}
 .revision{background:#e62b43;clip-path:inset(0 calc(100% - var(--wipe)) 0 0);z-index:2}
 .revision:before{background:repeating-linear-gradient(135deg,transparent 0 5px,#66162830 5px 6px),radial-gradient(#20191b55 1px,transparent 1.2px) 0 0/4px 4px}
 .revision:after{border-color:#fff1ce88}
 .revision .letter{color:#fff1ce;text-shadow:3px 3px #171917;transform:skew(-7deg) rotate(-2deg)}
 .knife{position:absolute;z-index:3;top:0;bottom:0;left:var(--wipe);width:3px;transform:translateX(-50%);background:#171917;box-shadow:-1px 0 #fff1ce,1px 0 #fff1ce;pointer-events:none}
 .knife b{position:absolute;top:50%;left:50%;width:28px;height:30px;transform:translate(-50%,-50%);background:#f7d82d;border:2px solid #171917;box-shadow:2px 2px #171917;color:#171917;display:grid;place-items:center;font:950 18px/1 Arial Black,Arial,sans-serif;clip-path:polygon(16% 0,84% 0,100% 50%,84% 100%,16% 100%,0 50%)}
 .scales{display:flex;justify-content:space-between;gap:6px;margin:5px 0;font:800 9px monospace}
 .scales span:first-child{color:#b51a31}.scales span:last-child{color:#171917}
 .range{display:grid;grid-template-columns:1fr auto;gap:2px 6px;margin:4px 0;font:800 10px monospace;align-items:center}
 input[type=range]{grid-column:1/-1;margin:0;width:100%;accent-color:#d81e37;height:23px;}
 .actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:3px}
 button{background:#fff0ce;color:#171917;border:2px solid #171917;box-shadow:2px 2px #171917;padding:6px 2px;font:900 9px monospace;min-height:31px;cursor:pointer;white-space:nowrap}
 button:nth-child(2){background:#f7d82d}button[aria-pressed=true]{box-shadow:none;transform:translate(2px,2px);background:#171917;color:#fff0ce}button:disabled{opacity:.45;cursor:default}
 .sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}
 .status{background:#171917;color:#f8edce;padding:5px 6px;margin-top:7px;font:700 9px monospace;display:block}
 :focus-visible{outline:3px dashed #d81e37;outline-offset:2px}
 :host([disabled]) .stage{cursor:default}
 @media(prefers-reduced-motion:no-preference){.stage:not(.dragging) .revision{transition:clip-path .12s ease-out}.stage:not(.dragging) .knife{transition:left .12s ease-out}}
 </style><section class="frame"><header><h2>PROOF<br>WIPE!</h2><small>REV / A:B</small></header><div class="stage" part="proof" aria-hidden="true"><div class="print original"><div class="letter before"></div></div><div class="print revision"><div class="letter after"></div></div><div class="knife"><b>↔</b></div></div><div class="scales"><span>REVISION / RED</span><span>ORIGINAL / INK</span></div><label class="range">REVEAL THE REVISION <output class="percent"></output><input type="range" min="0" max="100" value="48" aria-label="Revision reveal percentage" aria-describedby="comparison-text"></label><p class="sr" id="comparison-text"></p><div class="actions"><button type="button" data-value="0">ORIGINAL</button><button type="button" data-value="50">SPLIT</button><button type="button" data-value="100">REVISION</button></div><output class="status" aria-live="polite"></output></section>`;
 const range=this.$('input'),stage=this.$('.stage');
 range.addEventListener('input',e=>{e.stopPropagation();if(!this.disabled)this.#commit(range.value,'input')});
 range.addEventListener('change',e=>{e.stopPropagation();if(!this.disabled)this.#emit('change')});
 s.querySelectorAll('button[data-value]').forEach(b=>b.addEventListener('click',()=>{if(!this.disabled)this.#commit(b.dataset.value,'both')}));
 stage.addEventListener('pointerdown',e=>{if(this.disabled||!e.isPrimary||e.button!==0)return;e.preventDefault();stage.setPointerCapture(e.pointerId);this.#drag={id:e.pointerId,initial:this.#value};stage.classList.add('dragging');this.#pointer(e)});
 stage.addEventListener('pointermove',e=>{if(this.#drag?.id===e.pointerId&&!this.disabled)this.#pointer(e)});
 stage.addEventListener('pointerup',e=>{if(this.#drag?.id!==e.pointerId)return;if(!this.disabled)this.#pointer(e);this.#finish(e.pointerId)});
 stage.addEventListener('pointercancel',e=>this.#finish(e.pointerId));
 stage.addEventListener('lostpointercapture',e=>this.#finish(e.pointerId));
 }
 $(q){return this.shadowRoot.querySelector(q)}
 connectedCallback(){this.#render()}
 disconnectedCallback(){this.#drag=null;this.$('.stage').classList.remove('dragging')}
 attributeChangedCallback(k,o,v){if(o===v)return;if(k==='value')this.#value=bounded(v??48);else if(k==='before')this.#before=clean(v,'MAKE NOISE. IN INK.');else if(k==='after')this.#after=clean(v,'MAKE NOISE! IN INK.');this.#render()}
 get value(){return this.#value}set value(v){this.#value=bounded(v);this.#render()}
 get beforeText(){return this.#before}set beforeText(v){this.#before=clean(v,'');this.#render()}
 get afterText(){return this.#after}set afterText(v){this.#after=clean(v,'');this.#render()}
 get disabled(){return this.hasAttribute('disabled')||this.#formDisabled}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get name(){return this.getAttribute('name')??''}set name(v){this.setAttribute('name',v)}
 get form(){return this.#internals.form}
 formDisabledCallback(v){this.#formDisabled=Boolean(v);this.#render()}
 formResetCallback(){this.value=bounded(this.getAttribute('value')??48)}
 formStateRestoreCallback(v){if(typeof v==='string')this.value=v}
 #pointer(e){const rect=this.$('.stage').getBoundingClientRect();if(rect.width>0)this.#commit((e.clientX-rect.left)/rect.width*100,'input')}
 #finish(id){if(this.#drag?.id!==id)return;const old=this.#drag.initial;this.#drag=null;this.$('.stage').classList.remove('dragging');if(!this.disabled&&old!==this.#value)this.#emit('change')}
 #commit(v,events){const next=bounded(v);if(next===this.#value)return;this.value=next;this.#emit('input');if(events==='both')this.#emit('change')}
 #emit(type){this.dispatchEvent(new Event(type,{bubbles:true,composed:true}));this.dispatchEvent(new CustomEvent('wipe-'+type,{detail:{percentage:this.value},bubbles:true,composed:true}))}
 #render(){const q=s=>this.$(s),t=this.#value,range=q('input');q('.before').textContent=this.#before;q('.after').textContent=this.#after;q('#comparison-text').textContent='Original: '+this.#before+'. Revision: '+this.#after;q('.stage').style.setProperty('--wipe',t+'%');range.value=String(t);range.setAttribute('aria-valuetext',t+' percent revision');range.disabled=this.disabled;q('.percent').value=t+'%';q('.status').value=t+'% REVISION / '+(100-t)+'% ORIGINAL';for(const button of this.shadowRoot.querySelectorAll('button[data-value]')){button.disabled=this.disabled;button.setAttribute('aria-pressed',String(Number(button.dataset.value)===t))}this.#internals.setFormValue(this.disabled?null:String(t))}
}
if(!customElements.get('rumble-proof-wipe'))customElements.define('rumble-proof-wipe',RumbleProofWipe);
export {RumbleProofWipe};
