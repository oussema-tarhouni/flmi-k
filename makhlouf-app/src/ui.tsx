import React,{useState} from 'react';
import {View,Text,Pressable,Modal,FlatList,Image,Platform,Linking,StyleSheet,TextInput} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import DateTimePicker,{DateTimePickerAndroid} from '@react-native-community/datetimepicker';
import {C} from './theme';
import {useI18n} from './i18n';
import {useMedia} from './store';

export const Txt=({style,children,...p}:any)=>{const {rtl}=useI18n();
  return <Text {...p} style={[{color:C.tx,fontFamily:'Inter_400Regular',fontSize:15,lineHeight:22},rtl&&{textAlign:'right',writingDirection:'rtl'},style]}>{children}</Text>};
export const H=({style,children,...p}:any)=><Txt {...p} style={[{fontFamily:'Poppins_600SemiBold',fontSize:22,lineHeight:30},style]}>{children}</Txt>;
export const Mut=({style,children,...p}:any)=><Txt {...p} style={[{color:C.mut,fontSize:14},style]}>{children}</Txt>;
export const Row=({style,children,...p}:any)=>{const {rtl}=useI18n();
  return <View {...p} style={[{flexDirection:rtl?'row-reverse':'row',alignItems:'center'},style]}>{children}</View>};
export const open=(url:string)=>Linking.openURL(url).catch(()=>{});

const V:any={red:[C.red,'#fff',C.red],white:['#fff',C.tx,C.bd],green:[C.green,'#fff',C.green],dark:[C.ink,'#fff',C.ink]};
export function Btn({label,icon,onPress,v='red',style}:any){
  const [bg,fg,bd]=V[v];
  return <Pressable onPress={onPress} style={({pressed})=>[s.btn,{backgroundColor:bg,borderColor:bd,opacity:pressed?.85:1},style]}>
    <Row style={{gap:8,justifyContent:'center'}}>{icon?<Ionicons name={icon} size={18} color={fg}/>:null}
    <Text style={{color:fg,fontFamily:'Poppins_600SemiBold',fontSize:15}}>{label}</Text></Row></Pressable>;
}
export const Card=({style,children}:any)=><View style={[s.card,style]}>{children}</View>;
export const Label=({children}:any)=><Mut style={{fontSize:12,marginBottom:4}}>{children}</Mut>;
export const Field=({style,...p}:any)=>{const {rtl}=useI18n();
  return <TextInput placeholderTextColor={C.mut} {...p} style={[s.input,rtl&&{textAlign:'right'},style]}/>};

export function Select({label,value,options,onChange}:any){
  const [o,setO]=useState(false);
  return <View style={{marginBottom:12}}><Label>{label}</Label>
    <Pressable onPress={()=>setO(true)} style={s.input}><Row style={{justifyContent:'space-between'}}>
      <Txt style={{flex:1}} numberOfLines={1}>{value}</Txt><Ionicons name="chevron-down" size={18} color={C.mut}/></Row></Pressable>
    <Modal visible={o} transparent animationType="slide" onRequestClose={()=>setO(false)}>
      <Pressable style={s.ov} onPress={()=>setO(false)}/>
      <SafeAreaView style={s.sheet}><Txt style={{fontFamily:'Poppins_600SemiBold',padding:16}}>{label}</Txt>
        <FlatList data={options} keyExtractor={(x:string)=>x} renderItem={({item}:any)=>
          <Pressable onPress={()=>{onChange(item);setO(false)}} style={s.opt}><Row style={{justifyContent:'space-between'}}>
            <Txt style={item===value?{color:C.red,fontFamily:'Inter_500Medium'}:undefined}>{item}</Txt>
            {item===value?<Ionicons name="checkmark" size={18} color={C.red}/>:null}</Row></Pressable>}/>
      </SafeAreaView></Modal></View>;
}

export function DateField({label,value,onChange,min}:any){
  const {lang}=useI18n();
  const txt=value.toLocaleDateString(lang==='ar'?'ar-TN':lang==='en'?'en-GB':'fr-FR',{day:'2-digit',month:'short',year:'numeric'});
  const pick=(_:any,d?:Date)=>{if(d){d.setHours(10,0,0,0);onChange(d)}};
  return <View style={{marginBottom:12,flex:1}}><Label>{label}</Label>
    {Platform.OS==='ios'
      ?<View style={{alignItems:'flex-start'}}><DateTimePicker value={value} mode="date" display="compact" minimumDate={min} onChange={pick}/></View>
      :<Pressable style={s.input} onPress={()=>DateTimePickerAndroid.open({value,mode:'date',minimumDate:min,onChange:pick})}>
        <Row style={{justifyContent:'space-between'}}><Txt>{txt}</Txt><Ionicons name="calendar-outline" size={18} color={C.mut}/></Row></Pressable>}
  </View>;
}

export function Check({label,value,onChange}:any){
  return <Pressable onPress={()=>onChange(!value)} style={[s.chk,value&&{borderColor:C.red}]}><Row style={{gap:10}}>
    <Ionicons name={value?'checkbox':'square-outline'} size={22} color={value?C.red:C.mut}/><Txt style={{flex:1,fontSize:14}}>{label}</Txt></Row></Pressable>;
}
export function Pills({items,value,onChange}:any){
  return <Row style={{flexWrap:'wrap',gap:8}}>{items.map(([k,l]:any)=>
    <Pressable key={k} onPress={()=>onChange(k)} style={[s.pill,value===k&&{backgroundColor:C.ink,borderColor:C.ink}]}>
      <Text style={{color:value===k?'#fff':C.tx,fontFamily:'Inter_500Medium',fontSize:13}}>{l}</Text></Pressable>)}</Row>;
}
export function Total({b,t}:any){
  return <View style={s.total}><Txt>{t('est')}: <Text style={{fontFamily:'Poppins_700Bold',fontSize:24}}>{b.days>0?b.total+' TND':'—'}</Text></Txt>
    <Mut style={{fontSize:12}}>{b.days>0?`${b.days} ${t('dd')} × ${b.base} TND`+(b.disc?` (−${Math.round(b.disc*100)}% ${t('rem')})`:''):t('sel')}</Mut></View>;
}

export function CarCard({c,onPress}:any){
  const {t}=useI18n();const md=useMedia();const [bad,setBad]=useState(false);
  const uri=md.pic(c.id,640);
  return <Pressable onPress={onPress} style={({pressed})=>[s.card,{padding:10,opacity:pressed?.9:1}]}>
    <View style={s.ph}>{uri&&!bad?<Image source={{uri}} style={StyleSheet.absoluteFill} resizeMode="cover" onError={()=>setBad(true)}/>
      :<Ionicons name="car-sport" size={64} color="#d4d4d8"/>}
      <View style={[s.badge,!c.ok&&{backgroundColor:'#fee2e2'}]}><Text style={{fontSize:11,fontFamily:'Inter_500Medium',color:c.ok?'#166534':'#991b1b'}}>{t(c.ok?'av1':'av0')}</Text></View></View>
    <View style={{padding:6,paddingTop:12}}>
      <Row style={{justifyContent:'space-between'}}><Txt style={{fontFamily:'Poppins_600SemiBold',fontSize:17}}>{c.n}</Txt><View style={s.tag}><Text style={{color:C.red,fontSize:11,fontFamily:'Inter_500Medium'}}>{t(c.c)}</Text></View></Row>
      <Row style={{gap:16,marginVertical:8}}>
        <Row style={{gap:4}}><Ionicons name="settings-outline" size={15} color={C.mut}/><Mut style={{fontSize:13}}>{c.a?t('au'):t('ma')}</Mut></Row>
        <Row style={{gap:4}}><Ionicons name="people-outline" size={15} color={C.mut}/><Mut style={{fontSize:13}}>{c.s}</Mut></Row>
        <Row style={{gap:4}}><Ionicons name="briefcase-outline" size={15} color={C.mut}/><Mut style={{fontSize:13}}>{c.b}</Mut></Row></Row>
      <Txt style={{fontFamily:'Poppins_600SemiBold',fontSize:20}}>{c.p} TND<Text style={{fontSize:12,color:C.mut,fontFamily:'Inter_400Regular'}}> {t('jr')}</Text></Txt>
    </View></Pressable>;
}

export function Screen({children,...p}:any){return <View style={{flex:1,backgroundColor:C.bg}}>{children}</View>}
export const PageHead=({title,sub}:any)=><View style={{backgroundColor:C.soft,padding:20,paddingBottom:18,borderBottomWidth:1,borderBottomColor:C.bd}}>
  <H style={{fontSize:26,lineHeight:34}}>{title}</H>{sub?<Mut style={{marginTop:4}}>{sub}</Mut>:null}</View>;

export const logo=require('../assets/logo.png');
export const s=StyleSheet.create({
  btn:{borderWidth:1,borderRadius:12,paddingVertical:13,paddingHorizontal:20},
  card:{backgroundColor:'#fff',borderWidth:1,borderColor:C.bd,borderRadius:18,padding:16},
  input:{borderWidth:1,borderColor:C.bd,borderRadius:12,paddingHorizontal:14,paddingVertical:12,fontSize:15,color:C.tx,backgroundColor:'#fff',fontFamily:'Inter_400Regular'},
  ov:{flex:1,backgroundColor:'#0008'},sheet:{backgroundColor:'#fff',maxHeight:'65%',borderTopLeftRadius:22,borderTopRightRadius:22},
  opt:{paddingHorizontal:16,paddingVertical:14,borderTopWidth:1,borderTopColor:C.bd},
  chk:{borderWidth:1,borderColor:C.bd,borderRadius:12,padding:12,marginBottom:8},
  pill:{borderWidth:1,borderColor:C.bd,borderRadius:99,paddingHorizontal:14,paddingVertical:7},
  total:{borderLeftWidth:3,borderLeftColor:C.red,backgroundColor:C.soft,padding:14,borderRadius:8,marginVertical:14},
  ph:{height:190,borderRadius:12,overflow:'hidden',backgroundColor:C.soft,alignItems:'center',justifyContent:'center'},
  badge:{position:'absolute',top:10,left:10,backgroundColor:'#dcfce7',borderRadius:99,paddingHorizontal:10,paddingVertical:2},
  tag:{backgroundColor:'#d4161d14',borderRadius:99,paddingHorizontal:10,paddingVertical:2},
});

export const fmtDate=(d:Date|string,lang:string)=>new Date(d).toLocaleDateString(lang==='ar'?'ar-TN':lang==='en'?'en-GB':'fr-FR',{day:'2-digit',month:'short',year:'numeric'});
export function LangPills({dark}:{dark?:boolean}){
  const {lang,setLang}=useI18n();
  return <View style={{flexDirection:'row',backgroundColor:dark?'rgba(255,255,255,.18)':C.soft,borderRadius:10,padding:3}}>{['fr','en','ar'].map(l=>
    <Pressable key={l} onPress={()=>setLang(l)} style={[{paddingHorizontal:10,paddingVertical:5,borderRadius:8},lang===l&&{backgroundColor:'#fff'}]}>
      <Text style={{fontSize:12,fontFamily:'Inter_500Medium',color:lang===l?C.red:(dark?'#fff':C.mut)}}>{l.toUpperCase()}</Text></Pressable>)}</View>;
}
export function CardBrand({brand,dim}:{brand:string|null;dim?:boolean}){
  if(brand==='visa')return <Text style={{fontFamily:'Poppins_700Bold',fontStyle:'italic',color:'#1a1f71',fontSize:16}}>VISA</Text>;
  if(brand==='mastercard')return <View style={{flexDirection:'row'}}><View style={{width:20,height:20,borderRadius:10,backgroundColor:'#eb001b'}}/><View style={{width:20,height:20,borderRadius:10,backgroundColor:'#f79e1b',marginLeft:-8,opacity:.9}}/></View>;
  return <Ionicons name="card-outline" size={22} color={dim?'#d4d4d8':C.mut}/>;
}
