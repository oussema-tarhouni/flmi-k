import React,{useState} from 'react';
import {View,Text,Pressable} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {useI18n} from './i18n';
import {dkey} from './availability';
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

export default function RangeCalendar({start,end,busy,carOk,onChange}:P){
  const {lang}=useI18n();const l=L[lang]||L.fr;
  const loc=lang==='ar'?'ar-TN':lang==='en'?'en-GB':'fr-FR';
  const today=sod(new Date());
  const [month,setMonth]=useState(new Date(start.getFullYear(),start.getMonth(),1));
  const [anchor,setAnchor]=useState<Date|null>(null); // waiting for the return date

  const s=sod(start),e=sod(end);
  // first booked night after the pickup day: the return date cannot go beyond it
  let limit:Date|null=null;
  if(anchor){for(let d=addD(anchor,1),i=0;i<400;i++,d=addD(d,1)){if(busy(d)){limit=d;break}}}

  const conflict=!carOk||(()=>{for(let d=new Date(s);d<e;d=addD(d,1))if(busy(d))return true;return false})();
  const fmt=(d:Date)=>d.toLocaleDateString(loc,{day:'2-digit',month:'short'});

  const tap=(d:Date)=>{
    if(!anchor||d<=anchor){setAnchor(d);onChange(d,addD(d,1));return}
    onChange(anchor,d);setAnchor(null);
  };

  // build the month grid (weeks start on Monday)
  const first=new Date(month.getFullYear(),month.getMonth(),1);
  const lead=(first.getDay()+6)%7;
  const total=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
  const cells:(Date|null)[]=[...Array(lead).fill(null),...Array.from({length:total},(_,i)=>new Date(month.getFullYear(),month.getMonth(),i+1))];
  while(cells.length%7)cells.push(null);
  const weeks:(Date|null)[][]=[];for(let i=0;i<cells.length;i+=7)weeks.push(cells.slice(i,i+7));
  const wd=Array.from({length:7},(_,i)=>new Date(2024,0,1+i).toLocaleDateString(loc,{weekday:'narrow'}));
  const canPrev=month>new Date(today.getFullYear(),today.getMonth(),1);

  return <View style={{marginBottom:12}}>
    <Text style={{fontFamily:'Poppins_600SemiBold',fontSize:15,color:C.tx,marginBottom:8}}>{l.title}</Text>
    <View style={{borderWidth:1,borderColor:C.bd,borderRadius:18,padding:12,backgroundColor:'#fff'}}>
      {/* month header */}
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:6}}>
        <Pressable disabled={!canPrev} onPress={()=>setMonth(new Date(month.getFullYear(),month.getMonth()-1,1))} hitSlop={10}
          style={{width:36,height:36,borderRadius:18,backgroundColor:C.soft,alignItems:'center',justifyContent:'center',opacity:canPrev?1:.35}}>
          <Ionicons name="chevron-back" size={20} color={C.tx}/></Pressable>
        <Text style={{fontFamily:'Poppins_600SemiBold',fontSize:16,color:C.tx,textTransform:'capitalize'}}>
          {month.toLocaleDateString(loc,{month:'long',year:'numeric'})}</Text>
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
          if(!d)return <View key={c} style={{flex:1,height:H}}/>;
          const k=dkey(d);
          const past=d<today;
          const taken=!past&&(!carOk||busy(d));
          const beyond=!!anchor&&!!limit&&d>limit;      // after the next booking
          const disabled=past||taken||beyond;
          const isS=k===dkey(s),isE=k===dkey(e)&&e>s;
          const inR=d>=s&&d<=e&&e>s;
          return <Pressable key={c} disabled={disabled} onPress={()=>tap(d)} style={{flex:1,height:H,justifyContent:'center',alignItems:'center'}}>
            {inR&&<View style={{position:'absolute',top:5,bottom:5,left:isS?'50%':0,right:isE?'50%':0,backgroundColor:conflict?'#fee2e2':'#fde8e9'}}/>}
            <View style={{width:38,height:38,borderRadius:19,alignItems:'center',justifyContent:'center',
              backgroundColor:(isS||isE)?(conflict?'#b91c1c':C.red):taken?'#fee2e2':'transparent',
              borderWidth:dkey(d)===dkey(today)&&!(isS||isE)?1.5:0,borderColor:C.red}}>
              <Text style={{fontFamily:(isS||isE)?'Poppins_600SemiBold':'Inter_500Medium',fontSize:14,
                color:(isS||isE)?'#fff':taken?'#b91c1c':disabled?'#c4c4cc':C.tx,
                textDecorationLine:taken?'line-through':'none'}}>{d.getDate()}</Text></View>
          </Pressable>;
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
      <Text style={{flex:1,fontFamily:'Inter_500Medium',fontSize:13,lineHeight:19,color:anchor?'#1d4ed8':conflict?'#991b1b':'#166534'}}>
        {anchor?l.end:!carOk?l.car:conflict?l.no:l.ok.replace('{a}',fmt(s)).replace('{b}',fmt(e))}</Text>
    </View>
  </View>;
}
