import React from 'react';
import {ScrollView,View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {useI18n} from '../i18n';
import {useReservations} from '../store';
import {Btn,Card,H,Mut,Row,Txt,fmtDate,open} from '../ui';
import {C,wa} from '../theme';

export default function Confirmation({route,navigation}:any){
  const {t,lang}=useI18n();const R=useReservations();
  const r=R.list.find((x:any)=>x.id===route.params.id);
  if(!r)return null;
  const paid=r.status==='paid';
  const msg=`Bonjour Makhlouf, réservation ${r.ref}\n${r.car}\n${r.pl} → ${r.dl}\n${fmtDate(r.d1,'fr')} → ${fmtDate(r.d2,'fr')}\n${r.total} TND (${paid?'payée':'à payer à l\'agence'})\n${r.name} ${r.tel}`;
  const row=(k:string,v:string)=><Row style={{justifyContent:'space-between',paddingVertical:6}}><Mut>{k}</Mut><Txt style={{fontFamily:'Inter_500Medium',flex:1,textAlign:'right',marginLeft:12}}>{v}</Txt></Row>;
  return <ScrollView style={{backgroundColor:'#fff'}} contentContainerStyle={{padding:20,paddingBottom:40,alignItems:'stretch'}}>
    <View style={{alignItems:'center',marginVertical:18}}>
      <View style={{width:84,height:84,borderRadius:42,backgroundColor:paid?'#dcfce7':'#fef3c7',alignItems:'center',justifyContent:'center'}}>
        <Ionicons name={paid?'checkmark':'time'} size={46} color={paid?C.green:'#d97706'}/></View>
      <H style={{marginTop:14,textAlign:'center'}}>{t('okt')}</H>
      <Mut style={{marginTop:4,textAlign:'center'}}>{paid?t('okp'):t('oka')}</Mut></View>
    <Card>
      {row(t('ref'),r.ref)}{row(t('car'),r.car)}{row(t('d1'),fmtDate(r.d1,lang))}{row(t('d2'),fmtDate(r.d2,lang))}{row(t('pu'),r.pl)}{row(t('dr'),r.dl)}
      {r.card?row(t('pcard'),`${r.card.brand==='visa'?'Visa':'Mastercard'} •••• ${r.card.last4}`):null}
      <Row style={{justifyContent:'space-between',borderTopWidth:1,borderTopColor:C.bd,marginTop:8,paddingTop:12}}><Txt>{t('est')}</Txt><Txt style={{fontFamily:'Poppins_700Bold',fontSize:20}}>{r.total} TND</Txt></Row></Card>
    <View style={{gap:10,marginTop:18}}>
      <Btn v="green" icon="logo-whatsapp" label={t('shwa')} onPress={()=>open(wa(msg))}/>
      <Btn v="dark" icon="receipt" label={t('mybk')} onPress={()=>navigation.navigate('Tabs',{screen:'MyBookings'})}/>
      <Btn v="white" icon="home" label={t('tbh')} onPress={()=>navigation.navigate('Tabs',{screen:'Home'})}/></View>
  </ScrollView>;
}
