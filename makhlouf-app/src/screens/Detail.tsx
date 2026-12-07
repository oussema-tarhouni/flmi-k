import React,{useState} from 'react';
import {ScrollView,View,Image,Text,StyleSheet} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {CARS} from '../data';
import {useI18n} from '../i18n';
import {useBook,useMedia} from '../store';
import {Btn,Card,H,Mut,Row,Txt,open,CarCard} from '../ui';
import {C,PHONE,wa} from '../theme';

export default function Detail({route,navigation}:any){
  const {t}=useI18n();const md=useMedia();const b=useBook();const [bad,setBad]=useState(false);
  const c:any=CARS.find((x:any)=>x.id===route.params.id);
  if(!c)return null;
  const uri=md.pic(c.id,1280);
  const more=CARS.filter((x:any)=>x.id!==c.id).slice(0,4);
  const book=()=>{b.setCar(c.n);navigation.navigate('Tabs',{screen:'Booking'})};
  return <ScrollView style={{backgroundColor:'#fff'}} contentContainerStyle={{paddingBottom:30}}>
    <View style={s.ph}>{uri&&!bad?<Image source={{uri}} style={StyleSheet.absoluteFill} resizeMode="cover" onError={()=>setBad(true)}/>:<Ionicons name="car-sport" size={90} color="#d4d4d8"/>}</View>
    <View style={{padding:16}}>
      <Row style={{gap:8}}><View style={s.tag}><Text style={s.tt}>{t(c.c)}</Text></View>
        <View style={[s.tag,{backgroundColor:c.ok?'#dcfce7':'#fee2e2'}]}><Text style={[s.tt,{color:c.ok?'#166534':'#991b1b'}]}>{t(c.ok?'av1':'av0')}</Text></View></Row>
      <H style={{fontSize:30,lineHeight:38,marginTop:10}}>{c.n}</H>
      <Txt style={{fontFamily:'Poppins_600SemiBold',fontSize:28,marginVertical:6}}>{c.p} TND<Text style={{fontSize:13,color:C.mut,fontFamily:'Inter_400Regular'}}> {t('jr')}</Text></Txt>
      <Mut>{t('d_'+c.c)}</Mut>
      <Row style={{flexWrap:'wrap',gap:10,marginTop:16}}>
        {[[t('tr'),c.a?t('au'):t('ma')],[t('st'),c.s],[t('lg'),c.b],[t('ac'),t('yes')]].map(([k,v]:any)=>
          <View key={k} style={s.spec}><Mut style={{fontSize:12}}>{k}</Mut><Txt style={{fontFamily:'Inter_500Medium'}}>{v}</Txt></View>)}</Row>
      <View style={{gap:10,marginTop:18}}>
        <Btn label={t('hrv')} icon="calendar" onPress={book}/>
        <Btn v="green" label={t('wa')} icon="logo-whatsapp" onPress={()=>open(wa(`Bonjour Makhlouf, je suis intéressé par : ${c.n}`))}/>
        <Btn v="white" label={t('call')} icon="call" onPress={()=>open('tel:'+PHONE)}/></View>
      <Card style={{backgroundColor:C.soft,borderWidth:0,marginTop:18,gap:10}}>
        <View><Txt style={{fontFamily:'Poppins_600SemiBold'}}>{t('dv')}</Txt><Mut>{t('dvd')}</Mut></View>
        <View><Txt style={{fontFamily:'Poppins_600SemiBold'}}>{t('cd')}</Txt><Mut>{t('cdd')}</Mut></View></Card>
      {md.txt(c.id)?<Card style={{marginTop:14}}><Txt style={{fontFamily:'Poppins_600SemiBold'}}>{t('abm')}</Txt><Mut style={{marginTop:6}}>{md.txt(c.id)}</Mut><Mut style={{fontStyle:'italic',fontSize:12,marginTop:4}}>{t('src')}</Mut></Card>:null}
      <H style={{marginTop:26,marginBottom:12}}>{t('more')}</H>
      <View style={{gap:14}}>{more.map((o:any)=><CarCard key={o.id} c={o} onPress={()=>navigation.push('CarDetail',{id:o.id})}/>)}</View>
    </View></ScrollView>;
}
const s=StyleSheet.create({ph:{height:260,backgroundColor:C.soft,alignItems:'center',justifyContent:'center'},
  tag:{backgroundColor:'#d4161d14',borderRadius:99,paddingHorizontal:12,paddingVertical:3},tt:{color:C.red,fontSize:12,fontFamily:'Inter_500Medium'},
  spec:{backgroundColor:C.soft,borderRadius:12,padding:12,width:'48%'}});
