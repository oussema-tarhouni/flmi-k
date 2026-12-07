import React from 'react';
import {ScrollView,View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {LOCS} from '../data';
import {useI18n} from '../i18n';
import {Btn,H,Mut,PageHead,Row,Txt} from '../ui';
import {C} from '../theme';

export default function Delivery({navigation}:any){
  const {t}=useI18n();
  return <ScrollView style={{backgroundColor:'#fff'}} contentContainerStyle={{paddingBottom:30}}>
    <PageHead title={t('dl')} sub={t('dld')}/>
    <View style={{padding:16}}>
      {LOCS.map(l=><Row key={l} style={{gap:14,paddingVertical:16,borderBottomWidth:1,borderBottomColor:C.bd}}>
        <Ionicons name={l.startsWith('Aéro')?'airplane':'location'} size={22} color={C.red}/><Txt style={{flex:1,fontFamily:'Poppins_600SemiBold'}}>{l}</Txt></Row>)}
      <View style={{backgroundColor:C.ink,borderRadius:22,padding:24,marginTop:22}}>
        <H style={{color:'#fff'}}>{t('cta')}</H><Txt style={{color:'#a1a1aa',marginVertical:8}}>{t('dld')}</Txt>
        <Btn v="white" label={t('n4')} icon="arrow-forward" onPress={()=>navigation.navigate('Tabs',{screen:'Booking'})}/></View>
    </View></ScrollView>;
}
