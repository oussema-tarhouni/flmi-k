import React from 'react';
import {ScrollView,View} from 'react-native';
import {useI18n} from '../i18n';
import {Btn,Card,H,Mut,PageHead,Row,Txt,open} from '../ui';
import {ADDRESS,C,MAPS} from '../theme';

export default function About(){
  const {t}=useI18n();
  return <ScrollView style={{backgroundColor:'#fff'}} contentContainerStyle={{paddingBottom:30}}>
    <PageHead title={t('abt')} sub={t('ab')}/>
    <View style={{padding:16}}>
      <H style={{marginBottom:6}}>{t('abv')}</H>
      {[['01','s1'],['02','s2'],['03','s4']].map(([n,k])=><Row key={n} style={{gap:14,alignItems:'flex-start',paddingVertical:14,borderTopWidth:1,borderTopColor:C.bd}}>
        <Txt style={{color:C.red,fontFamily:'Poppins_700Bold'}}>{n}</Txt><View style={{flex:1}}><Txt style={{fontFamily:'Poppins_600SemiBold'}}>{t(k)}</Txt><Mut>{t(k+'d')}</Mut></View></Row>)}
      <Card style={{marginTop:14}}><Txt style={{fontFamily:'Poppins_600SemiBold'}}>{t('req')}</Txt><Mut>{t('reqd')}</Mut></Card>
      <Mut style={{marginTop:14}}>{t('hrs')}</Mut><Mut style={{marginBottom:14}}>{ADDRESS}</Mut>
      <Btn v="white" icon="map" label={t('map')} onPress={()=>open(MAPS)}/>
    </View></ScrollView>;
}
