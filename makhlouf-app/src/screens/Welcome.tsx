import React from 'react';
import {ImageBackground,View,Text,StatusBar} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {HERO_IDS} from '../data';
import {useI18n} from '../i18n';
import {useMedia} from '../store';
import {Btn,LangPills,Row} from '../ui';
import {C} from '../theme';

export default function Welcome({onStart}:{onStart:()=>void}){
  const {t,rtl}=useI18n();const md=useMedia();const {top,bottom}=useSafeAreaInsets();
  const uri=md.pic(HERO_IDS[0],1280);
  return <ImageBackground source={uri?{uri}:undefined} resizeMode="cover" style={{flex:1,backgroundColor:'#16161a'}}>
    <StatusBar barStyle="light-content"/>
    <View style={{position:'absolute',top:0,left:0,right:0,bottom:0,backgroundColor:'rgba(0,0,0,.45)'}}/>
    <View style={{paddingTop:top+12,paddingHorizontal:20,alignItems:rtl?'flex-start':'flex-end'}}><LangPills dark/></View>
    <View style={{flex:1,justifyContent:'flex-end',padding:24,paddingBottom:bottom+28}}>
      <Row style={{gap:6,marginBottom:12}}><Ionicons name="location" size={16} color="#fca5a5"/><Text style={{color:'#fca5a5',fontFamily:'Inter_500Medium',fontSize:12,letterSpacing:1}}>MONASTIR · TUNISIE</Text></Row>
      <Text style={{color:'#fff',fontFamily:'Poppins_700Bold',fontSize:40,lineHeight:48,textAlign:rtl?'right':'left'}}>{t('wt')}</Text>
      <Text style={{color:'#e4e4e7',fontFamily:'Inter_400Regular',fontSize:16,lineHeight:24,marginTop:12,marginBottom:28,textAlign:rtl?'right':'left'}}>{t('ws')}</Text>
      <Btn label={t('wb')} icon={rtl?'arrow-back':'arrow-forward'} onPress={onStart} style={{paddingVertical:16}}/>
    </View></ImageBackground>;
}
