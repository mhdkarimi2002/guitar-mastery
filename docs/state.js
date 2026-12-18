export const STORAGE_KEY='stillnote-v1';
export const collections=['checks','songs','sessions','reviews','scores','ear','settings'];
export function emptyState(){return {version:1,...Object.fromEntries(collections.map(k=>[k,{}]))}}
export function validateState(input){
 if(!input||input.version!==1)throw Error('Unsupported progress format.');
 const output=emptyState();
 for(const k of collections){
  const values=input[k];if(values===undefined)continue;
  if(!values||typeof values!=='object'||Array.isArray(values))throw Error('Invalid progress collection: '+k);
  output[k]=Object.fromEntries(Object.entries(values).filter(([id,o])=>id.length<240&&o&&typeof o==='object'&&typeof o.updatedAt==='number'&&Number.isFinite(o.updatedAt)&&Object.hasOwn(o,'value')));
 }
 return output;
}
export function mergeStates(a,b){
 a=validateState(a);b=validateState(b);const s=emptyState();
 for(const k of collections){for(const id of new Set([...Object.keys(a[k]),...Object.keys(b[k])])){
  const x=a[k][id],y=b[k][id];s[k][id]=!x?y:!y?x:x.updatedAt!==y.updatedAt?(x.updatedAt>y.updatedAt?x:y):(JSON.stringify(x.value)>JSON.stringify(y.value)?x:y);
 }}
 return s;
}
export function writeRecord(s,collection,id,value,now=Date.now()){
 if(!collections.includes(collection))throw Error('Unknown collection.');
 s[collection][id]={updatedAt:Math.max(now,(s[collection][id]?.updatedAt||0)+1),value};
}
export function getRecord(s,k,id,fallback){return s[k]?.[id]?.value??fallback}
export const localDate=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
export function dayOffset(date,days){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+days);return localDate(d)}
export function weekDates(date=localDate()){const d=new Date(date+'T12:00:00');const start=dayOffset(date,-((d.getDay()+1)%7));return Array.from({length:7},(_,i)=>dayOffset(start,i))}
export const reviewIntervals=[1,3,7,14,30];
export function scheduleReview(previous,good,today=localDate()){
 const step=good?Math.min((previous?.step??-1)+1,reviewIntervals.length-1):0;
 return {step,due:dayOffset(today,reviewIntervals[step]),last:today};
}
const enc=new TextEncoder(),dec=new TextDecoder();
function b64(arr){let s='';const a=new Uint8Array(arr);for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode(...a.subarray(i,i+32768));return btoa(s)}
function from64(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
async function keyFor(pass,salt,iterations){
 const base=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
export async function encryptState(state,password){
 if(password.length<12)throw Error('Use an encryption passphrase of at least 12 characters.');
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),iterations=600000;
 const key=await keyFor(password,salt,iterations);
 const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(validateState(state))));
 return {format:'stillnote-aes-gcm-v1',kdf:'PBKDF2-SHA256',iterations,salt:b64(salt),iv:b64(iv),ciphertext:b64(cipher)};
}
export async function decryptState(blob,password){
 if(blob?.format!=='stillnote-aes-gcm-v1'||blob.iterations!==600000||typeof blob.ciphertext!=='string')throw Error('Unsupported encrypted progress file.');
 try{
 const key=await keyFor(password,from64(blob.salt),blob.iterations);
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:from64(blob.iv)},key,from64(blob.ciphertext));
 return validateState(JSON.parse(dec.decode(plain)));
 }catch{throw Error('Could not decrypt progress. Check your passphrase; existing data was not overwritten.')}
}
export const REMOTE_PATH='data/progress.enc.json';
export async function syncWithGitHub({repo,branch='main',token,password,getLocal,fetcher=fetch}){
 if(!/^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/.test(repo)||!branch||!token)throw Error('A valid owner/repository, branch and token are required.');
 const api='https://api.github.com/repos/'+repo;
 const headers={Accept:'application/vnd.github+json',Authorization:'Bearer '+token,'X-GitHub-Api-Version':'2022-11-28'};
 const url=api+'/contents/'+REMOTE_PATH;
 const fail=async res=>{let msg='';try{msg=(await res.json()).message||''}catch{};return Error('GitHub '+res.status+(msg?': '+msg:''));};
 // Authenticate and verify write access before treating a missing file as a first sync.
 const meta=await fetcher(api,{headers});
 if(!meta.ok)throw await fail(meta);
 for(let attempt=0;attempt<2;attempt++){
  const res=await fetcher(url+'?ref='+encodeURIComponent(branch),{headers,cache:'no-store'});
  let sha,remote=emptyState();
  if(res.ok){
   const file=await res.json();sha=file.sha;
   if(!sha||!file.content)throw Error('The encrypted progress file could not be read.');
   remote=await decryptState(JSON.parse(dec.decode(from64(file.content.replace(/\s/g,'')))),password);
  }else if(res.status!==404)throw await fail(res);
  const local=validateState(getLocal());
  const merged=mergeStates(local,remote);
  if(sha && JSON.stringify(merged)===JSON.stringify(remote))return {state:merged,written:false};
  const ciphertext=await encryptState(merged,password);
  const put=await fetcher(url,{method:'PUT',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({message:'Sync encrypted guitar practice progress',branch,content:b64(enc.encode(JSON.stringify(ciphertext))),...(sha?{sha}:{})})});
  if(put.ok)return {state:merged,written:true};
  if((put.status===409||put.status===422)&&attempt===0)continue;
  throw await fail(put);
 }
 throw Error('Concurrent update. Try again.');
}
