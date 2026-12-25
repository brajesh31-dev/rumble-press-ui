const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),manifest=JSON.parse(fs.readFileSync(path.join(root,'kits/manifest.json'),'utf8'));const inherited=["toggle-1", "slider-1", "slider-2", "slider-3", "button-1", "button-2", "hold-1", "hold-2", "choice-1", "tabs-1", "field-1", "field-2", "step-1", "step-2", "load-1", "load-2", "agent-1", "note-1", "note-2", "note-3", "list-1", "list-2", "list-3", "play-1"];for(const id of inherited)assert(manifest[id],`missing inherited control ${id}`);const slugs=new Set(),tags=new Set();
for(const [id,v] of Object.entries(manifest)){
 assert(!slugs.has(v.slug),`duplicate slug ${v.slug}`);slugs.add(v.slug);
 assert(!tags.has(v.tag),`duplicate custom element ${v.tag}`);tags.add(v.tag);
 assert(v.preview===`/kits/loud/${v.slug}/index.html`);
 assert(v.install===`npm install ./kits/loud/${v.slug}`);
 const dir=path.join(root,'kits/loud',v.slug);
 for(const f of v.requiredFiles)assert(fs.statSync(path.join(dir,f)).isFile(),`missing ${id}/${f}`);
 if(v.thumb)assert(fs.statSync(path.join(root,v.thumb.slice(1))).isFile(),`missing thumb ${id}`);
 const js=fs.readFileSync(path.join(dir,'component.js'),'utf8');
 assert(!/data:audio\//i.test(js),`embedded audio in ${id}`);
 if(v.licensed){assert(js.includes('const SOUNDS = {};'),`audio map not absent: ${id}`);assert(fs.readFileSync(path.join(dir,'LICENSE-UPSTREAM.txt'),'utf8').includes('Justin Finkelman'))}
 if(fs.existsSync(path.join(dir,"model.test.mjs"))){const model=spawnSync(process.execPath,["--test",path.join(dir,"model.test.mjs")],{encoding:"utf8"});assert.equal(model.status,0,model.stdout+model.stderr)}
 const test=spawnSync(process.execPath,['--check',path.join(dir,'component.js')],{encoding:'utf8'});assert.equal(test.status,0,test.stderr);
}
assert.equal(slugs.size,Object.keys(manifest).length);
console.log(`${slugs.size} independent components passed manifest, license, silent-source and syntax checks.`);
