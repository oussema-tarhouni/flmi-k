import React,{useEffect,useRef,useState} from 'react';
import {Animated,Easing,View,Text,StatusBar,Image,TouchableOpacity,StyleSheet,useWindowDimensions} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {LinearGradient} from 'expo-linear-gradient';
import {useI18n} from '../i18n';
import {logo} from '../ui';
import {C} from '../theme';

const SLIDES:any[]=[
  require('../assets/welcome/1.jpg'),
  require('../assets/welcome/2.jpg'),
  require('../assets/welcome/3.jpg'),
  require('../assets/welcome/4.jpg'),
  require('../assets/welcome/5.jpg'),
  require('../assets/welcome/6.jpg'),
];
const SHOW=6000, FADE=1800;

export default function Welcome({onLogin,onGuest}:{onLogin:()=>void;onGuest:()=>void}){
  const {t,rtl}=useI18n();const {top,bottom}=useSafeAreaInsets();
  const {width:W,height:H}=useWindowDimensions();
  const n=SLIDES.length;
  const op=useRef(SLIDES.map((_,k)=>new Animated.Value(k===0?1:0))).current;

  const [act,setAct]=useState(0);   // slide on top
  useEffect(()=>{
    if(n<2)return;
    let cur=0,alive=true;
    const id=setInterval(()=>{
      const nx=(cur+1)%n,old=cur;cur=nx;
      op[nx].setValue(0);setAct(nx);                     // new slide goes on top, fades in over the old one
      Animated.timing(op[nx],{toValue:1,duration:FADE,easing:Easing.inOut(Easing.ease),useNativeDriver:true})
        .start(()=>{if(alive)op[old].setValue(0)});     // no dip to black, old one removed once covered
    },SHOW);
    return()=>{alive=false;clearInterval(id)};
  },[]);

  const al=rtl?'right':'left';
  const dir=rtl?'row-reverse':'row';
  return <View style={{flex:1,backgroundColor:'#111'}}>
    <StatusBar barStyle="light-content" translucent backgroundColor="transparent"/>

    {/* background slideshow */}
    <View style={[StyleSheet.absoluteFill,{overflow:'hidden'}]} pointerEvents="none">
      {SLIDES.map((src,k)=>
        <Animated.Image key={k} source={src} resizeMode="cover"
          style={{position:'absolute',top:0,left:0,width:W,height:H,opacity:op[k],zIndex:k===act?2:1}}/>)}
      <LinearGradient colors={['rgba(0,0,0,.35)','rgba(0,0,0,0)','rgba(0,0,0,.55)','rgba(0,0,0,.92)']}
        locations={[0,.3,.65,1]} style={StyleSheet.absoluteFill}/>
    </View>

    {/* logo */}
    <View style={{position:'absolute',top:top+14,left:0,right:0,alignItems:'center'}}>
      <View style={{backgroundColor:'#fff',borderRadius:16,paddingHorizontal:16,paddingVertical:8}}>
        <Image source={logo} style={{width:110,height:44}} resizeMode="contain"/></View></View>

    {/* title + buttons */}
    <View style={{position:'absolute',left:0,right:0,bottom:0,paddingHorizontal:24,paddingBottom:bottom+24}}>
      <Text style={{color:'#fff',fontFamily:'Poppins_700Bold',fontSize:38,lineHeight:46,textAlign:al}}>{t('wt')}</Text>
      <Text style={{color:'rgba(255,255,255,.88)',fontFamily:'Inter_400Regular',fontSize:16,lineHeight:24,marginTop:10,marginBottom:28,textAlign:al}}>{t('ws')}</Text>

      <TouchableOpacity activeOpacity={.85} onPress={onLogin}
        style={[b.btn,{backgroundColor:C.red,borderColor:C.red,flexDirection:dir}]}>
        <Text style={b.txt}>{t('a_li')}</Text>
        <Ionicons name={rtl?'arrow-back':'arrow-forward'} size={20} color="#fff"/></TouchableOpacity>

      <TouchableOpacity activeOpacity={.85} onPress={onGuest}
        style={[b.btn,{marginTop:12,backgroundColor:'rgba(255,255,255,.16)',borderColor:'#fff',flexDirection:dir}]}>
        <Ionicons name="person-outline" size={20} color="#fff"/>
        <Text style={b.txt}>Continuer en invité</Text></TouchableOpacity>
    </View>
  </View>;
}

const b=StyleSheet.create({
  btn:{height:58,borderRadius:29,borderWidth:2,alignItems:'center',justifyContent:'center',gap:10},
  txt:{color:'#fff',fontFamily:'Poppins_600SemiBold',fontSize:17},
});
