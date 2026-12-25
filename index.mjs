/**
 * Local umbrella integration for Rumble Press. Each visual control runs in
 * its independent sandboxed preview, preserving the upstream isolated state.
 * This local entrypoint is separate from the original-code-only registry bundle.
 */
const base=new URL('./',import.meta.url);
export async function getCatalog(){const url=new URL('kits/manifest.json',base);url.searchParams.set('preview',String(Date.now()));const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error('Cannot load Rumble Press manifest');return Object.freeze(await r.json())}
export async function createPreview(slug,options={}){
 const catalog=await getCatalog(),entry=Object.values(catalog).find(v=>v.slug===slug);if(!entry)throw new Error('Unknown Rumble Press control');
 const iframe=document.createElement('iframe');iframe.title=options.title||slug+' interactive preview';iframe.src=new URL(entry.preview.replace(/^\//,''),base).href;iframe.loading='lazy';iframe.setAttribute('sandbox','allow-scripts allow-same-origin');iframe.style.border='0';iframe.style.width=options.width||'100%';iframe.style.height=options.height||'320px';return iframe;
}
