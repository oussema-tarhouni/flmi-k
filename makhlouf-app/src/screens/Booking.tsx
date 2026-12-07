import React,{useEffect} from 'react';
import {ScrollView,View} from 'react-native';
import {CARS,LOCS} from '../data';
import {useI18n} from '../i18n';
import {useBook} from '../store';
import {Btn,Check,DateField,Field,Label,PageHead,Row,Select,Total,open} from '../ui';
import {PHONE} from '../theme';
import {useAuth} from '../auth';
import {Alert} from 'react-native';

export default function Booking({navigation}:any){
  const {t}=useI18n();const b=useBook();const {user}=useAuth();
  useEffect(()=>{if(user){if(!b.nm)b.setNm(user.name);if(!b.tel&&user.tel)b.setTel(user.tel)}},[user?.id]);
  return <ScrollView style={{backgroundColor:'#fff'}} keyboardShouldPersistTaps="handled" contentContainerStyle={{paddingBottom:30}}>
    <PageHead title={t('n4')}/>
    <View style={{padding:16}}>
      <Select label={t('car')} value={b.car} options={CARS.map((c:any)=>c.n)} onChange={b.setCar}/>
      <Select label={t('pu')} value={b.pl} options={LOCS} onChange={b.setPl}/>
      <Select label={t('dr')} value={b.dl} options={LOCS} onChange={b.setDl}/>
      <Row style={{gap:12,alignItems:'flex-start'}}>
        <DateField label={t('d1')} value={b.d1} min={new Date()} onChange={(d:Date)=>{b.setD1(d);if(+d>=+b.d2)b.setD2(new Date(+d+864e5))}}/>
        <DateField label={t('d2')} value={b.d2} min={b.d1} onChange={b.setD2}/></Row>
      <View style={{marginBottom:12}}><Label>{t('nm')}</Label><Field value={b.nm} onChangeText={b.setNm} autoComplete="name"/></View>
      <View style={{marginBottom:12}}><Label>{t('tel')}</Label><Field value={b.tel} onChangeText={b.setTel} keyboardType="phone-pad"/></View>
      <Check label={t('o1')} value={b.o1} onChange={b.setO1}/><Check label={t('o2')} value={b.o2} onChange={b.setO2}/><Check label={t('o3')} value={b.o3} onChange={b.setO3}/>
      <Total b={b} t={t}/>
      <View style={{gap:10}}>
        <Btn icon="card" label={t('cont')} onPress={()=>{
          const car:any=CARS.find((c:any)=>c.n===b.car);
          if(b.days<=0)return Alert.alert(t('e_dates'));
          if(!car?.ok)return Alert.alert(t('e_car'));
          if(!b.nm.trim())return Alert.alert(t('e_name'));
          if(b.tel.replace(/\D/g,'').length<8)return Alert.alert(t('e_tel'));
          if(!user)return navigation.navigate('Auth',{redirect:'Checkout'});
          navigation.navigate('Checkout')}}/>
        <Btn v="green" icon="logo-whatsapp" label={t('wa')} onPress={()=>user?open(b.link):navigation.navigate('Auth')}/>
        <Btn v="white" icon="call" label={t('call')} onPress={()=>open('tel:'+PHONE)}/></View>
    </View></ScrollView>;
}
