import React,{useEffect} from 'react';
import {ScrollView,View} from 'react-native';
import {CARS,LOCS} from '../data';
import {useI18n} from '../i18n';
import {useBook} from '../store';
import {Btn,Check,PageHead,Select,Total,open} from '../ui';
import {PHONE} from '../theme';
import {useAuth} from '../auth';
import {Alert} from 'react-native';
import RangeCalendar from '../RangeCalendar';
import {useBusy} from '../availability';

export default function Booking({navigation}:any){
  const {t}=useI18n();const b=useBook();const {user}=useAuth();const {busy,carOk}=useBusy(b.car);
  useEffect(()=>{if(user){if(!b.nm)b.setNm(user.name);if(!b.tel&&user.tel)b.setTel(user.tel)}},[user?.id]);
  return <ScrollView style={{backgroundColor:'#fff'}} keyboardShouldPersistTaps="handled" contentContainerStyle={{paddingBottom:30}}>
    <PageHead title={t('n4')}/>
    <View style={{padding:16}}>
      <Select label={t('car')} value={b.car} options={CARS.map((c:any)=>c.n)} onChange={b.setCar}/>
      <Select label={t('pu')} value={b.pl} options={LOCS} onChange={b.setPl}/>
      <Select label={t('dr')} value={b.dl} options={LOCS} onChange={b.setDl}/>
      <RangeCalendar start={b.d1} end={b.d2} busy={busy} carOk={carOk}
        onChange={(a:Date,e:Date)=>{const x=new Date(a),y=new Date(e);x.setHours(10,0,0,0);y.setHours(10,0,0,0);b.setD1(x);b.setD2(y)}}/>
      <Check label={t('o1')} value={b.o1} onChange={b.setO1}/><Check label={t('o2')} value={b.o2} onChange={b.setO2}/><Check label={t('o3')} value={b.o3} onChange={b.setO3}/>
      <Total b={b} t={t}/>
      <View style={{gap:10}}>
        <Btn icon="card" label={t('cont')} onPress={()=>{
          const car:any=CARS.find((c:any)=>c.n===b.car);
          if(b.days<=0)return Alert.alert(t('e_dates'));
          if(!car?.ok)return Alert.alert(t('e_car'));
          for(let d=new Date(b.d1);d<b.d2;d.setDate(d.getDate()+1))if(busy(d))return Alert.alert('Indisponible','Ce véhicule est déjà réservé sur ces dates.');
          if(!user)return navigation.navigate('Auth',{redirect:'Booking'});
          navigation.navigate('Checkout')}}/>
        <Btn v="green" icon="logo-whatsapp" label={t('wa')} onPress={()=>user?open(b.link):navigation.navigate('Auth')}/>
        <Btn v="white" icon="call" label={t('call')} onPress={()=>open('tel:'+PHONE)}/></View>
    </View></ScrollView>;
}
