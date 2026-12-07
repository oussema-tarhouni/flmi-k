import {CARS,LOCS,S,T,ver} from './core';
import {HERO_IDS,REVIEWS} from './media';
export const DEF=JSON.parse(JSON.stringify(T));
// API address: ng serve (port 4200) talks to localhost:3000, otherwise same origin as the site
const ORIGIN=location.port=='4200'?'http://localhost:3000':'';
const API=ORIGIN+'/api',TK='mk_token';
export const tok=()=>sessionStorage.getItem(TK)||'';
const imgIn=(s:any)=>typeof s=='string'&&s.startsWith('/uploads/')?ORIGIN+s:s;
const imgOut=(s:any)=>typeof s=='string'&&ORIGIN&&s.startsWith(ORIGIN+'/uploads/')?s.slice(ORIGIN.length):s;
const mapImgs=(d:any,f:(x:any)=>any)=>{d.cars?.forEach((c:any)=>c.img=f(c.img));if(d.S)for(const k of ['logo','fav','cta'])d.S[k]=f(d.S[k])};
export const snap=()=>{const tr:any={};for(const l in T){tr[l]={};for(const k in T[l])if(T[l][k]!==DEF[l]?.[k])tr[l][k]=T[l][k]}return {v:1,cars:CARS,locs:LOCS,hero:HERO_IDS,reviews:REVIEWS,S,tr}};
export const apply=(d:any)=>{mapImgs(d,imgIn);
if(d.cars?.length)CARS.splice(0,CARS.length,...d.cars);if(d.locs?.length)LOCS.splice(0,LOCS.length,...d.locs);
if(d.hero)HERO_IDS.splice(0,HERO_IDS.length,...d.hero);if(d.reviews)REVIEWS.splice(0,REVIEWS.length,...d.reviews);
if(d.S){Object.assign(S,d.S);if(d.S.cats)S.cats.splice(0,S.cats.length,...d.S.cats)}
CARS.forEach(c=>c.d=c.d||{fr:'',en:'',ar:''});
for(const l in T){for(const k in T[l])if(!(k in DEF[l]))delete T[l][k];Object.assign(T[l],DEF[l],d.tr?.[l]||{})}
ver.update(v=>v+1);fx()};
export const fx=()=>{document.title=S.name;document.documentElement.style.setProperty('--red',S.red);
document.querySelector('meta[name=description]')?.setAttribute('content',S.desc);
if(S.fav)(document.querySelector('link[rel=icon]') as HTMLLinkElement)?.setAttribute('href',S.fav)};
const H=(json=true)=>({Authorization:'Bearer '+tok(),...(json?{'Content-Type':'application/json'}:{})});
const expired=()=>{sessionStorage.removeItem(TK);alert('Session expired, please log in again.');location.reload()};
let tm:any;
export const save=()=>{ver.update(v=>v+1);fx();return new Promise<boolean>(res=>{clearTimeout(tm);tm=setTimeout(async()=>{try{
const b=JSON.parse(JSON.stringify(snap()));mapImgs(b,imgOut);
const r=await fetch(API+'/content',{method:'PUT',headers:H(),body:JSON.stringify(b)});if(r.status==401)expired();res(r.ok)}catch{res(false)}},400)})};
export async function boot(){let d:any=null;
try{const r=await fetch(API+'/content',{cache:'no-store'});if(r.ok)d=await r.json()}catch{}
if(!d?.cars){try{const r=await fetch('content.json',{cache:'no-store'});if(r.ok)d=await r.json()}catch{}}
if(d?.cars)apply(d);fx()}
export async function login(password:string):Promise<any>{try{const r=await fetch(API+'/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})});const j=await r.json();
if(j.token)sessionStorage.setItem(TK,j.token);return j}catch{return {error:'Server unreachable'}}}
export async function me():Promise<any>{try{const r=await fetch(API+'/me',{headers:H()});return r.ok?await r.json():null}catch{return null}}
export const logoutTok=()=>sessionStorage.removeItem(TK);
export async function chgPw(current:string,next:string):Promise<any>{try{const r=await fetch(API+'/password',{method:'POST',headers:H(),body:JSON.stringify({current,next})});return await r.json()}catch{return {error:'Server unreachable'}}}
const shrink=(f:File,max:number,png:boolean)=>new Promise<Blob>((res,rej)=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onerror=()=>rej();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height));const c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d')!.drawImage(i,0,0,c.width,c.height);c.toBlob(b=>b?res(b):rej(),png?'image/png':'image/jpeg',.85)};i.src=r.result as string};r.readAsDataURL(f)});
export async function upload(f:File,max=1600,png=false):Promise<string>{try{const fd=new FormData();fd.append('file',await shrink(f,max,png),png?'i.png':'i.jpg');
const r=await fetch(API+'/upload',{method:'POST',headers:H(false),body:fd});if(r.status==401){expired();return ''}const j=await r.json();if(!r.ok){alert(j.error||'Upload failed');return ''}return ORIGIN+j.url}catch{alert('Upload failed');return ''}}
