import React,{useEffect,useState} from 'react';
import {Image,View,Text,StatusBar} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {HERO_IDS} from '../data';
import {useI18n} from '../i18n';
import {useMedia} from '../store';
import {Btn,Row,logo} from '../ui';

export default function Welcome({onLogin,onGuest}:{onLogin:()=>void;onGuest:()=>void}){
  const {t,rtl}=useI18n();const md=useMedia();const {top,bottom}=useSafeAreaInsets();
  const [i,setI]=useState(0);
  useEffect(()=>{const x=setInterval(()=>setI(n=>(n+1)%HERO_IDS.length),4000);return()=>clearInterval(x)},[]);
  const al=rtl?'right':'left';
  return <View style={{flex:1,backgroundColor:'#16161a'}}>
    <StatusBar barStyle="light-content"/>
    {HERO_IDS.map((id:string,k:number)=>{const u=md.pic(id,1280);
      return u?<Image key={id} source={{uri:u}} resizeMode="cover" style={{position:'absolute',top:0,left:0,right:0,bottom:0,opacity:k===i?1:0}}/>:null})}
    <View style={{position:'absolute',top:0,left:0,right:0,bottom:0,backgroundColor:'rgba(0,0,0,.5)'}}/>
    <View style={{paddingTop:top+12,paddingHorizontal:20,alignItems:'center'}}>
      <Image source={logo} style={{width:130,height:54}} resizeMode="contain"/></View>
    <View style={{flex:1,justifyContent:'flex-end',padding:24,paddingBottom:bottom+28}}>
      <Row style={{gap:6,marginBottom:12}}><Ionicons name="location" size={16} color="#fca5a5"/><Text style={{color:'#fca5a5',fontFamily:'Inter_500Medium',fontSize:12,letterSpacing:1}}>MONASTIR · TUNISIE</Text></Row>
      <Text style={{color:'#fff',fontFamily:'Poppins_700Bold',fontSize:38,lineHeight:46,textAlign:al}}>{t('wt')}</Text>
      <Text style={{color:'#e4e4e7',fontFamily:'Inter_400Regular',fontSize:16,lineHeight:24,marginTop:12,marginBottom:26,textAlign:al}}>{t('ws')}</Text>
      <View style={{gap:10}}>
        <Btn icon="log-in" label={t('a_li')} onPress={onLogin} style={{paddingVertical:15}}/>
        <Btn v="white" icon="person-outline" label="Continuer en invité" onPress={onGuest} style={{paddingVertical:15}}/></View>
    </View></View>;
}
