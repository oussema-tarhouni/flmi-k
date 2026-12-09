import {useMemo} from 'react';
import {CARS} from './data';
import {useReservations} from './store';

// ⚠️ À REMPLACER par les vraies réservations de l'agence (ou par une API).
// Format : id du véhicule -> liste de [départ, retour] en 'AAAA-MM-JJ'.
// Le véhicule est occupé les nuits de "départ" jusqu'à la veille de "retour".
const rel=(n:number)=>{const d=new Date();d.setDate(d.getDate()+n);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
export const BUSY:Record<string,[string,string][]>={
  'renault-clio-5':[[rel(6),rel(10)],[rel(20),rel(25)]],
  'kia-picanto':[[rel(3),rel(7)]],
  'peugeot-208':[[rel(12),rel(18)]],
  'dacia-duster':[[rel(9),rel(14)]],
};

export const dkey=(d:Date)=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
const parse=(s:string)=>{const [y,m,d]=s.slice(0,10).split('-').map(Number);return new Date(y,m-1,d)};

/** Returns a function telling whether the car is already taken for the night of a given day.
 *  Memoized: the Set is only rebuilt when the car or the reservations change, so `busy` keeps the same identity
 *  between renders (the calendar relies on that to skip re-rendering). */
export function useBusy(carName:string){
  const res=useReservations();
  const list=res?.list;
  return useMemo(()=>{
    const car:any=CARS.find((c:any)=>c.n===carName);
    const set=new Set<number>();
    const fill=(a:Date,b:Date)=>{for(const d=new Date(a);d<b;d.setDate(d.getDate()+1))set.add(dkey(d))};
    (BUSY[car?.id]||[]).forEach(([a,b])=>fill(parse(a),parse(b)));
    // the user's own active reservations also block the car
    (list||[]).filter((r:any)=>r.car===carName&&r.status!=='cancelled')
      .forEach((r:any)=>{const a=new Date(r.d1),b=new Date(r.d2);
        fill(new Date(a.getFullYear(),a.getMonth(),a.getDate()),new Date(b.getFullYear(),b.getMonth(),b.getDate()))});
    return {busy:(d:Date)=>set.has(dkey(d)),carOk:!!car?.ok};
  },[carName,list]);
}
