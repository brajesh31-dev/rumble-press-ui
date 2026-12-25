'use strict';
(async () => {
  const cards=document.querySelector('#cards'),count=document.querySelector('#count'),search=document.querySelector('#search'),family=document.querySelector('#family'),origin=document.querySelector('#origin');
  const labels={toggle:'Toggles',slider:'Sliders and dials',button:'Buttons',hold:'Hold to confirm',choice:'Checkboxes and radios',tabs:'Tabs and segments',field:'Text and passwords',step:'Steppers and ratings',load:'Loading and progress',agent:'Agent status',note:'Messages and tips',list:'Lists, menus and files',play:'Players and objects',print:'Print production',typography:'Typography',layout:'Layout tools',editor:'Editing controls'};
  const path=x=>String(x).replace(/^\//,'./');
  const pretty=s=>s.split('-').map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(' ');
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
  try {
    const manifestURL=new URL('./kits/manifest.json',window.location.href);manifestURL.searchParams.set('preview',String(Date.now()));const res=await fetch(manifestURL,{cache:'no-store'});if(!res.ok)throw new Error('Component index unavailable');
    const items=Object.entries(await res.json()).map(([id,v])=>({...v,id,kind:v.kind||id.split('-')[0],title:v.title||pretty(v.slug)}));
    document.querySelector('#phase').textContent=items.length===94?'94 of 94 source controls available. Production documentation, security and publication verification still pending.':items.length+' of 94 target controls available in this preview. Expansion in development.';
    for(const k of new Set(items.map(x=>x.kind))){const o=el('option',null,labels[k]||pretty(k));o.value=k;family.append(o)}
    function render(){const query=search.value.toLowerCase().trim(), filtered=items.filter(v=>(family.value==='all'||v.kind===family.value)&&(origin.value==='all'||(v.licensed?'upstream':'original')===origin.value)&&(!query||[v.title,v.slug,labels[v.kind],v.description,v.tag].join(' ').toLowerCase().includes(query)));cards.replaceChildren();count.value=`${filtered.length} / ${items.length} COMPONENTS`;
      for(const v of filtered){const article=el('article','card');const preview=el('div','preview');const title=el('h3',null,v.title);const button=el('button',null,'Activate demo');button.type='button';const activate=()=>{const f=el('iframe');f.src=path(v.preview);f.title=v.title+' interactive demo';f.loading='lazy';f.sandbox='allow-scripts allow-same-origin';preview.replaceChildren(f)};if(v.thumb){const img=el('img');img.src=path(v.thumb);img.alt=v.title+' component preview';img.loading='lazy';preview.append(img,button);button.addEventListener('click',activate)}else activate();const content=el('div','card-content');content.append(el('div','meta',`${labels[v.kind]||pretty(v.kind)} / ${v.licensed?'Attributed MIT':'Original'}`),title,el('code',null,v.install));const links=el('div','card-links');for(const [label,href] of [['Open demo ↗',path(v.preview)],['Source ↗','https://github.com/brajesh31-dev/rumble-press-ui/tree/main/kits/loud/'+v.slug]]){const a=el('a',null,label);a.href=href;links.append(a)}content.append(links);article.append(preview,content);cards.append(article)}
      if(!filtered.length)cards.append(el('p',null,'No matching controls. Try another search.'));
    }
    for(const input of [search,family,origin])input.addEventListener('input',render);render();
  } catch (err) {cards.append(el('p',null,'The component manifest could not be loaded. Serve this directory over HTTP.'));count.value='Unavailable';}
})();
