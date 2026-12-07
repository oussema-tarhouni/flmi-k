import React,{useEffect,useRef} from 'react';
import {Animated,Easing,View,Text} from 'react-native';
import {logo} from '../ui';
import {C} from '../theme';

export default function Splash({onDone}:{onDone:()=>void}){
  const a=useRef(new Animated.Value(0)).current;const bar=useRef(new Animated.Value(0)).current;
  useEffect(()=>{
    Animated.parallel([Animated.timing(a,{toValue:1,duration:900,easing:Easing.out(Easing.cubic),useNativeDriver:true}),
      Animated.timing(bar,{toValue:1,duration:1900,easing:Easing.inOut(Easing.quad),useNativeDriver:false})]).start();
    const x=setTimeout(onDone,2100);return()=>clearTimeout(x)},[]);
  return <View style={{flex:1,backgroundColor:'#fff',alignItems:'center',justifyContent:'center'}}>
    <Animated.Image source={logo} resizeMode="contain" style={{width:230,height:97,opacity:a,transform:[{scale:a.interpolate({inputRange:[0,1],outputRange:[.8,1]})}]}}/>
    <Animated.Text style={{opacity:a,marginTop:14,color:C.mut,fontFamily:'Inter_500Medium',letterSpacing:1.5,fontSize:12}}>LOCATION DE VOITURES · MONASTIR</Animated.Text>
    <View style={{position:'absolute',bottom:70,width:120,height:3,borderRadius:2,backgroundColor:C.soft,overflow:'hidden'}}>
      <Animated.View style={{height:3,backgroundColor:C.red,width:bar.interpolate({inputRange:[0,1],outputRange:['0%','100%']})}}/></View>
  </View>;
}
