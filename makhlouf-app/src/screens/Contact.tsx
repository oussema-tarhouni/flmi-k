import React,{useState} from 'react';
import {ScrollView,View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {useI18n} from '../i18n';
import {Btn,Field,Label,PageHead,Row,Txt,open} from '../ui';
import {ADDRESS,C,FACEBOOK,MAPS,PHONE,PHONE_TXT,wa} from '../theme';

export default function Contact({navigation}:any){
  const {t}=useI18n();const [nm,setNm]=useState('');const [tel,setTel]=useState('');const [msg,setMsg]=useState('');
  const info=(ic:any,txt:string,url?:string)=><Row style={{gap:12,paddingVertical:10}}>
    <Ionicons name={ic} size={20} color={C.red}/><Txt style={{flex:1,color:url?C.red:C.tx}} onPress={url?()=>open(url):undefined}>{txt}</Txt></Row>;
  return <ScrollView style={{backgroundColor:'#fff'}} keyboardShouldPersistTaps="handled" contentContainerStyle={{paddingBottom:30}}>
    <PageHead title={t('ct')} sub={t('ctd')}/>
    <View style={{padding:16}}>
      <View style={{marginBottom:12}}><Label>{t('nm')}</Label><Field value={nm} onChangeText={setNm}/></View>
      <View style={{marginBottom:12}}><Label>{t('tel')}</Label><Field value={tel} onChangeText={setTel} keyboardType="phone-pad"/></View>
      <View style={{marginBottom:14}}><Label>{t('msg')}</Label><Field value={msg} onChangeText={setMsg} multiline numberOfLines={5} style={{minHeight:110,textAlignVertical:'top'}}/></View>
      <Btn v="green" icon="logo-whatsapp" label={t('send')} onPress={()=>open(wa(`${msg}\n${nm} ${tel}`))}/>
      <View style={{backgroundColor:C.ink,borderRadius:22,padding:20,marginTop:22}}>
        {info('call',PHONE_TXT,'tel:'+PHONE)}{info('location',ADDRESS,MAPS)}{info('time',t('hrs'))}{info('logo-facebook',t('fb'),FACEBOOK)}</View>
      <View style={{gap:10,marginTop:14}}>
        <Btn v="white" icon="map" label={t('map')} onPress={()=>open(MAPS)}/>
        <Btn v="white" icon="information-circle" label={t('ab_l')} onPress={()=>navigation.navigate('About')}/></View>
    </View></ScrollView>;
}
