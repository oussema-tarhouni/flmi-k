import React,{createContext,useContext,useEffect,useMemo,useState} from 'react';
import {promoPrice} from './promo';
import {CARS} from './data';
import {wa} from './theme';
import {load,save} from './storage';
import {useAuth} from './auth';
const day=864e5;
const at10=(offset:number)=>{const d=new Date(Date.now()+offset*day);d.setHours(10,0,0,0);return d};

// ---- Photos et descriptions (Wikipedia / Wikimedia Commons) ----
const MediaCtx=createContext<any>(null);
export function MediaProvider({children}:{children:React.ReactNode}){
  const [m,setM]=useState<Record<string,{s:string;t:string}>>({});
  useEffect(()=>{CARS.forEach(async(c:any)=>{
    try{const r=await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(c.w));const j=await r.json();
      setM(o=>({...o,[c.id]:{s:j.thumbnail?.source||j.originalimage?.source||'',t:j.extract||''}}))}catch{}})},[]);
  const v=useMemo(()=>({
    img:(id:string)=>m[id]?.s||'',txt:(id:string)=>m[id]?.t||'',
    pic:(id:string,w:number)=>(m[id]?.s||'').replace(/\/\d+px-/,'/'+w+'px-')}),[m]);
  return <MediaCtx.Provider value={v}>{children}</MediaCtx.Provider>;
}
export const useMedia=()=>useContext(MediaCtx);

// ---- Réservation ----
const BookCtx=createContext<any>(null);      // everything (re-renders on any change, incl. dates)
const BookBaseCtx=createContext<any>(null);  // everything except the dates and the values derived from them
const DatesCtx=createContext<any>(null);     // only d1/d2 and their setters
export function BookProvider({children}:{children:React.ReactNode}){
  const [car,setCar]=useState(CARS[1].n);
  const [pl,setPl]=useState('Aéroport Monastir Habib Bourguiba');
  const [dl,setDl]=useState('Aéroport Monastir Habib Bourguiba');
  const [d1,setD1]=useState(at10(1));const [d2,setD2]=useState(at10(4));
  const [o1,setO1]=useState(false);const [o2,setO2]=useState(false);const [o3,setO3]=useState(false);
  const [nm,setNm]=useState('');const [tel,setTel]=useState('');
  // Screens that do not show prices or dates (e.g. the car detail page) subscribe to these two small
  // contexts, so picking a date no longer re-renders them.
  const dates=useMemo(()=>({d1,d2,setD1,setD2}),[d1,d2]);
  const core=useMemo(()=>({car,setCar,pl,setPl,dl,setDl,o1,setO1,o2,setO2,o3,setO3,nm,setNm,tel,setTel}),
    [car,pl,dl,o1,o2,o3,nm,tel]);
  const v=useMemo(()=>{
    const days=Math.ceil((+d2-+d1)/day);
    const disc=days>=30?.25:days>=7?.15:0;
    const cc:any=CARS.find((c:any)=>c.n===car);const base=cc?promoPrice(cc):0;
    const extra=(o1?5*days:0)+(o3?10*days:0)+(o2?30:0);
    const total=days>0?Math.round(base*days*(1-disc)+extra):0;
    const p2=(n:number)=>String(n).padStart(2,'0');
    const f=(d:Date)=>`${p2(d.getDate())}/${p2(d.getMonth()+1)}/${d.getFullYear()}`; // same as fr-FR, without the slow Intl call
    const link=wa(`Bonjour Makhlouf, réservation :\n${car}\n${pl} → ${dl}\n${f(d1)} → ${f(d2)}\nTotal estimé : ${total} TND\n${nm} ${tel}`);
    return {car,setCar,pl,setPl,dl,setDl,d1,setD1,d2,setD2,o1,setO1,o2,setO2,o3,setO3,nm,setNm,tel,setTel,days,disc,base,total,link};
  },[car,pl,dl,d1,d2,o1,o2,o3,nm,tel]);
  return <BookBaseCtx.Provider value={core}><DatesCtx.Provider value={dates}><BookCtx.Provider value={v}>{children}</BookCtx.Provider></DatesCtx.Provider></BookBaseCtx.Provider>;
}
export const useBook=()=>useContext(BookCtx);
export const useBookBase=()=>useContext(BookBaseCtx);
export const useDates=()=>useContext(DatesCtx);

// ---- Mes réservations (enregistrées sur le téléphone) ----
export type Reservation={id:string;ref:string;car:string;pl:string;dl:string;d1:string;d2:string;days:number;total:number;
  status:'paid'|'pending'|'cancelled';method:'card'|'agency';card?:{brand:string;last4:string};payId?:string;name:string;tel:string;createdAt:number};
const ResCtx=createContext<any>(null);
export function ReservationsProvider({children}:{children:React.ReactNode}){
  const {user}=useAuth();
  const [list,setList]=useState<Reservation[]>([]);const [owner,setOwner]=useState<string|null>(null);
  // Chaque compte a ses propres réservations ; on ne sauvegarde qu'une fois celles du bon compte chargées.
  useEffect(()=>{let live=true;setList([]);setOwner(null);if(!user)return;
    load('reservations.v1.'+user.id).then(v=>{if(!live)return;setList(Array.isArray(v)?v:[]);setOwner(user.id)});
    return()=>{live=false}},[user?.id]);
  useEffect(()=>{if(user&&owner===user.id)save('reservations.v1.'+user.id,list)},[list,owner,user?.id]);
  const v=useMemo(()=>({list,
    add:(r:Omit<Reservation,'id'|'ref'|'createdAt'>)=>{
      const id=Date.now().toString(36);const ref='MK-'+id.slice(-5).toUpperCase()+Math.floor(Math.random()*90+10);
      const rec:Reservation={...r,id,ref,createdAt:Date.now()};setList(l=>[rec,...l]);return rec},
    cancel:(id:string)=>setList(l=>l.map(r=>r.id===id?{...r,status:'cancelled'}:r))}),[list]);
  return <ResCtx.Provider value={v}>{children}</ResCtx.Provider>;
}
export const useReservations=()=>useContext(ResCtx);
