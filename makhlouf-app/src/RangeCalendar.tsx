import React,{useCallback,useMemo,useRef,useState} from 'react';
import {View,Text,Pressable} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {useI18n} from './i18n';
import {dkey} from './availability';
import {useDates} from './store';
import {C} from './theme';

const L:any={
  fr:{ok:'Disponible du {a} au {b}',no:'Indisponible sur ces dates, choisissez d’autres dates',car:'Ce véhicule n’est pas disponible actuellement',
      end:'Choisissez maintenant la date de retour',free:'Libre',taken:'Réservé',sel:'Votre choix',title:'Dates de location',days:'jours'},
  en:{ok:'Available from {a} to {b}',no:'Not available on these dates, pick other dates',car:'This vehicle is currently unavailable',
      end:'Now choose the return date',free:'Free',taken:'Booked',sel:'Your choice',title:'Rental dates',days:'days'},
  ar:{ok:'متاحة من {a} إلى {b}',no:'غير متاحة في هذه التواريخ، اختر تواريخ أخرى',car:'هذه السيارة غير متاحة حاليا',
      end:'اختر الآن تاريخ الإرجاع',free:'متاح',taken:'محجوز',sel:'اختيارك',title:'تواريخ الكراء',days:'أيام'},
};
const sod=(d:Date)=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
const addD=(d:Date,n:number)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const H=44;

type P={start:Date;end:Date;busy:(d:Date)=>boolean;carOk:boolean;onChange:(s:Date,e:Date)=>void};

type DayP={ts:number;n:number;isS:boolean;isE:boolean;inR:boolean;conflict:boolean;taken:boolean;disabled:boolean;isToday:boolean;onTap:(ts:number)=>void};
// One calendar cell. Memoized: when a date is tapped only the cells whose props really changed re-render
// (before, all ~42 cells and their nested views were rebuilt on every tap).
const Day=React.memo(function Day({ts,n,isS,isE,inR,conflict,taken,disabled,isToday,onTap}:DayP){
  const sel=isS||isE;
  return <Pressable disabled={disabled} onPress={()=>onTap(ts)} style={{flex:1,height:H,justifyContent:'center',alignItems:'center'}}>
    {inR&&<View style={{position:'absolute',top:5,bottom:5,left:isS?'50%':0,right:isE?'50%':0,backgroundColor:conflict?'#fee2e2':'#fde8e9'}}/>}
    <View style={{width:38,height:38,borderRadius:19,alignItems:'center',justifyContent:'center',
      backgroundColor:sel?(conflict?'#b91c1c':C.red):taken?'#fee2e2':'transparent',
      borderWidth:isToday&&!sel?1.5:0,borderColor:C.red}}>
      <Text style={{fontFamily:sel?'Poppins_600SemiBold':'Inter_500Medium',fontSize:14,
        color:sel?'#fff':taken?'#b91c1c':disabled?'#c4c4cc':C.tx,
        textDecorationLine:taken?'line-through':'none'}}>{n}</Text></View>
  </Pressable>;
});
const Blank=React.memo(function Blank(){return <View style={{flex:1,height:H}}/>});

export default function RangeCalendar({start,end,busy,carOk,onChange}:P){
  const {lang}=useI18n();const l=L[lang]||L.fr;
  const loc=lang==='ar'?'ar-TN':lang==='en'?'en-GB':'fr-FR';
  const today=useMemo(()=>sod(new Date()),[]);
  const todayKey=dkey(today);
  const [month,setMonth]=useState(new Date(start.getFullYear(),start.getMonth(),1));
  const [anchor,setAnchor]=useState<Date|null>(null); // waiting for the return date

  const s=sod(start),e=sod(end);
  const sKey=dkey(s),eKey=dkey(e);

  // first booked night after the pickup day: the return date cannot go beyond it
  const limitKey=useMemo(()=>{
    if(!anchor)return null;
    for(let d=addD(anchor,1),i=0;i<400;i++,d=addD(d,1)){if(busy(d))return dkey(d)}
    return null;
  },[anchor,busy]);

  const conflict=useMemo(()=>{
    if(!carOk)return true;
    for(let d=new Date(s);d<e;d=addD(d,1))if(busy(d))return true;
    return false;
  },[carOk,busy,sKey,eKey]);

  // Intl formatting is slow (especially on Android/Hermes): compute each string once, not on every render.
  const wd=useMemo(()=>Array.from({length:7},(_,i)=>new Date(2024,0,1+i).toLocaleDateString(loc,{weekday:'narrow'})),[loc]);
  const monthLabel=useMemo(()=>month.toLocaleDateString(loc,{month:'long',year:'numeric'}),[month,loc]);
  const banner=useMemo(()=>{
    const fmt=(d:Date)=>d.toLocaleDateString(loc,{day:'2-digit',month:'short'});
    return anchor?l.end:!carOk?l.car:conflict?l.no:l.ok.replace('{a}',fmt(s)).replace('{b}',fmt(e));
  },[anchor,carOk,conflict,sKey,eKey,loc,l]);

  // tap handler with a stable identity (so the memoized cells never see a new prop)
  const tapRef=useRef<(ts:number)=>void>(()=>{});
  tapRef.current=(ts:number)=>{
    const d=new Date(ts);
    if(!anchor||d<=anchor){setAnchor(d);onChange(d,addD(d,1));return}
    onChange(anchor,d);setAnchor(null);
  };
  const onTap=useCallback((ts:number)=>tapRef.current(ts),[]);

  // build the month grid (weeks start on Monday)
  const weeks=useMemo(()=>{
    const y=month.getFullYear(),m=month.getMonth();
    const lead=(new Date(y,m,1).getDay()+6)%7;
    const total=new Date(y,m+1,0).getDate();
    const cells:(Date|null)[]=[...Array(lead).fill(null),...Array.from({length:total},(_,i)=>new Date(y,m,i+1))];
    while(cells.length%7)cells.push(null);
    const w:(Date|null)[][]=[];for(let i=0;i<cells.length;i+=7)w.push(cells.slice(i,i+7));
    return w;
  },[month]);
  const canPrev=month>new Date(today.getFullYear(),today.getMonth(),1);

  return <View style={{marginBottom:12}}>
    <Text style={{fontFamily:'Poppins_600SemiBold',fontSize:15,color:C.tx,marginBottom:8}}>{l.title}</Text>
    <View style={{borderWidth:1,borderColor:C.bd,borderRadius:18,padding:12,backgroundColor:'#fff'}}>
      {/* month header */}
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:6}}>
        <Pressable disabled={!canPrev} onPress={()=>setMonth(new Date(month.getFullYear(),month.getMonth()-1,1))} hitSlop={10}
          style={{width:36,height:36,borderRadius:18,backgroundColor:C.soft,alignItems:'center',justifyContent:'center',opacity:canPrev?1:.35}}>
          <Ionicons name="chevron-back" size={20} color={C.tx}/></Pressable>
        <Text style={{fontFamily:'Poppins_600SemiBold',fontSize:16,color:C.tx,textTransform:'capitalize'}}>{monthLabel}</Text>
        <Pressable onPress={()=>setMonth(new Date(month.getFullYear(),month.getMonth()+1,1))} hitSlop={10}
          style={{width:36,height:36,borderRadius:18,backgroundColor:C.soft,alignItems:'center',justifyContent:'center'}}>
          <Ionicons name="chevron-forward" size={20} color={C.tx}/></Pressable>
      </View>
      {/* weekday labels */}
      <View style={{flexDirection:'row',marginBottom:2}}>
        {wd.map((w,i)=><Text key={i} style={{flex:1,textAlign:'center',fontFamily:'Inter_500Medium',fontSize:12,color:C.mut,paddingVertical:4}}>{w}</Text>)}</View>
      {/* weeks */}
      {weeks.map((wk,r)=><View key={r} style={{flexDirection:'row'}}>
        {wk.map((d,c)=>{
          if(!d)return <Blank key={c}/>;
          const k=dkey(d);
          const past=k<todayKey;
          const taken=!past&&(!carOk||busy(d));
          const beyond=limitKey!==null&&k>limitKey;      // after the next booking
          const isS=k===sKey,isE=k===eKey&&eKey>sKey;
          const inR=k>=sKey&&k<=eKey&&eKey>sKey;
          return <Day key={c} ts={+d} n={d.getDate()} isS={isS} isE={isE} inR={inR} conflict={conflict}
            taken={taken} disabled={past||taken||beyond} isToday={k===todayKey} onTap={onTap}/>;
        })}</View>)}
      {/* legend */}
      <View style={{flexDirection:'row',justifyContent:'center',gap:16,marginTop:10}}>
        {[[ '#fff',C.bd,l.free],['#fee2e2','#fee2e2',l.taken],[C.red,C.red,l.sel]].map(([bg,bd,t],i)=>
          <View key={i} style={{flexDirection:'row',alignItems:'center',gap:6}}>
            <View style={{width:12,height:12,borderRadius:6,backgroundColor:bg,borderWidth:1,borderColor:bd}}/>
            <Text style={{fontFamily:'Inter_400Regular',fontSize:12,color:C.mut}}>{t}</Text></View>)}</View>
    </View>
    {/* availability banner */}
    <View style={{marginTop:10,flexDirection:'row',alignItems:'center',gap:10,padding:12,borderRadius:14,
      backgroundColor:anchor?'#eff6ff':conflict?'#fee2e2':'#dcfce7'}}>
      <Ionicons name={anchor?'hand-left':conflict?'close-circle':'checkmark-circle'} size={22} color={anchor?'#1d4ed8':conflict?'#b91c1c':'#166534'}/>
      <Text style={{flex:1,fontFamily:'Inter_500Medium',fontSize:13,lineHeight:19,color:anchor?'#1d4ed8':conflict?'#991b1b':'#166534'}}>{banner}</Text>
    </View>
  </View>;
}

/** The calendar wired to the booking dates. It is the only thing that subscribes to the dates, so the screen
 *  around it (car photo, specs, other cars...) is not re-rendered when a date is picked. */
export function BookingCalendar({busy,carOk}:{busy:(d:Date)=>boolean;carOk:boolean}){
  const {d1,d2,setD1,setD2}=useDates();
  const onChange=useCallback((a:Date,z:Date)=>{
    const x=new Date(a),y=new Date(z);x.setHours(10,0,0,0);y.setHours(10,0,0,0);setD1(x);setD2(y);
  },[setD1,setD2]);
  return <RangeCalendar start={d1} end={d2} busy={busy} carOk={carOk} onChange={onChange}/>;
}
