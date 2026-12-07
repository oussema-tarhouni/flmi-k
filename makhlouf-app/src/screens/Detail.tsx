import React,{useEffect,useRef,useState} from 'react';
import {Animated,Easing,View,Text,StyleSheet,Pressable,TouchableOpacity,ScrollView} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {LinearGradient} from 'expo-linear-gradient';
import {CARS} from '../data';
import {useI18n} from '../i18n';
import {useBook,useMedia} from '../store';
import {H,Mut,Row,Txt,open,CarCard} from '../ui';
import {C,PHONE,wa} from '../theme';
import {promoPct,promoPrice} from '../promo';
import RangeCalendar from '../RangeCalendar';
import {useBusy} from '../availability';

const HERO=300;

export default function Detail({route,navigation}:any){
  const {t,lang}=useI18n();const md=useMedia();const b=useBook();const {bottom}=useSafeAreaInsets();
  const c:any=CARS.find((x:any)=>x.id===route.params.id);
  const [bad,setBad]=useState(false);const [fav,setFav]=useState(false);
  const y=useRef(new Animated.Value(0)).current;
  const img=useRef(new Animated.Value(0)).current;
  const bar=useRef(new Animated.Value(0)).current;
  const heart=useRef(new Animated.Value(1)).current;
  const {busy,carOk}=useBusy(c?.n||'');
  useEffect(()=>{Animated.timing(bar,{toValue:1,duration:450,delay:250,easing:Easing.out(Easing.cubic),useNativeDriver:true}).start()},[]);
  if(!c)return null;

  const pct=promoPct(c),price=promoPrice(c);
  const uri=md.pic(c.id,1280);
  const more=CARS.filter((x:any)=>x.id!==c.id);
  const book=()=>{b.setCar(c.n);navigation.navigate('Tabs',{screen:'Booking'})};
  const toggleFav=()=>{setFav(f=>!f);heart.setValue(.6);Animated.spring(heart,{toValue:1,friction:5,useNativeDriver:true}).start()};
  const L:any=({fr:{sp:'Caractéristiques',cal:'Disponibilité',inc:'Inclus',from:'dès',d:'j',total:'Total estimé'},
    en:{sp:'Features',cal:'Availability',inc:'Included',from:'from',d:'d',total:'Estimated total'},
    ar:{sp:'المواصفات',cal:'التوفر',inc:'مشمول',from:'من',d:'ي',total:'المجموع التقديري'}} as any)[lang];

  const specs:[string,string,any][]=[
    ['settings-outline',t('tr'),c.a?t('au'):t('ma')],['people-outline',t('st'),String(c.s)],
    ['briefcase-outline',t('lg'),String(c.b)],['snow-outline',t('ac'),t('yes')]];

  return <View style={{flex:1,backgroundColor:'#fff'}}>
    <Animated.ScrollView scrollEventThrottle={16} showsVerticalScrollIndicator={false}
      onScroll={Animated.event([{nativeEvent:{contentOffset:{y}}}],{useNativeDriver:true})}
      contentContainerStyle={{paddingBottom:bottom+110}}>

      {/* parallax hero */}
      <View style={{height:HERO,backgroundColor:C.soft,overflow:'hidden',alignItems:'center',justifyContent:'center'}}>
        {uri&&!bad?<Animated.Image source={{uri}} resizeMode="cover" onError={()=>setBad(true)}
          onLoad={()=>Animated.timing(img,{toValue:1,duration:400,useNativeDriver:true}).start()}
          style={{position:'absolute',top:0,left:0,right:0,height:HERO,opacity:img,transform:[
            {translateY:y.interpolate({inputRange:[-HERO,0,HERO],outputRange:[0,0,HERO*.2],extrapolate:'clamp'})}]}}/>
          :<Ionicons name="car-sport" size={96} color="#d4d4d8"/>}
        <LinearGradient colors={['rgba(0,0,0,.3)','transparent','rgba(0,0,0,.45)']} style={StyleSheet.absoluteFill} pointerEvents="none"/>
        <Row style={{position:'absolute',top:14,left:14,gap:6,backgroundColor:'#fff',borderRadius:99,paddingHorizontal:11,paddingVertical:6}}>
          <View style={{width:8,height:8,borderRadius:4,backgroundColor:c.ok?'#16a34a':'#dc2626'}}/>
          <Text style={{fontSize:12,fontFamily:'Inter_500Medium',color:C.tx}}>{t(c.ok?'av1':'av0')}</Text></Row>
        {pct>0&&<Row style={{position:'absolute',top:14,right:14,gap:4,backgroundColor:C.red,borderRadius:99,paddingHorizontal:12,paddingVertical:6}}>
          <Ionicons name="flame" size={14} color="#fff"/><Text style={{color:'#fff',fontFamily:'Poppins_700Bold',fontSize:13}}>PROMO -{pct}%</Text></Row>}
      </View>

      {/* sheet */}
      <View style={{marginTop:-30,backgroundColor:'#fff',borderTopLeftRadius:30,borderTopRightRadius:30,padding:20,paddingTop:22}}>
        <Row style={{justifyContent:'space-between',alignItems:'flex-start'}}>
          <View style={{flex:1}}>
            <Text style={{color:C.red,fontFamily:'Inter_500Medium',fontSize:12,letterSpacing:1.4,textTransform:'uppercase'}}>{t(c.c)}</Text>
            <H style={{fontSize:30,lineHeight:38,marginTop:2}}>{c.n}</H></View>
          <Pressable onPress={toggleFav} hitSlop={8} style={{width:44,height:44,borderRadius:22,backgroundColor:C.soft,alignItems:'center',justifyContent:'center'}}>
            <Animated.View style={{transform:[{scale:heart}]}}><Ionicons name={fav?'heart':'heart-outline'} size={24} color={fav?C.red:C.tx}/></Animated.View></Pressable>
        </Row>

        {/* price card */}
        <View style={{marginTop:16,borderRadius:20,backgroundColor:C.ink,padding:16}}>
          <Row style={{justifyContent:'space-between',alignItems:'flex-end'}}>
            <View>
              {pct>0&&<Row style={{gap:8}}>
                <Text style={{color:'#a1a1aa',fontFamily:'Inter_500Medium',fontSize:15,textDecorationLine:'line-through'}}>{c.p} TND</Text>
                <View style={{backgroundColor:C.red,borderRadius:6,paddingHorizontal:7,paddingVertical:2}}>
                  <Text style={{color:'#fff',fontFamily:'Poppins_700Bold',fontSize:12}}>-{pct}%</Text></View></Row>}
              <Txt style={{color:'#fff',fontFamily:'Poppins_700Bold',fontSize:34,lineHeight:42}}>{price}<Text style={{fontSize:14,fontFamily:'Inter_500Medium',color:'#d4d4d8'}}> TND {t('jr')}</Text></Txt></View>
            <Ionicons name="pricetags" size={34} color="#ffffff22"/></Row>
          <Row style={{gap:10,marginTop:12}}>
            {[[.15,7],[.25,30]].map(([d,n],i)=><View key={i} style={{flex:1,backgroundColor:'#ffffff14',borderRadius:14,padding:10}}>
              <Text style={{color:'#fff',fontFamily:'Poppins_700Bold',fontSize:18}}>-{Math.round(d*100)}%
                <Text style={{fontSize:12,fontFamily:'Inter_500Medium',color:'#d4d4d8'}}> {L.from} {n}{L.d}</Text></Text>
              <Text style={{color:'#fca5a5',fontFamily:'Inter_500Medium',fontSize:13}}>{Math.round(price*(1-d))} TND {t('jr')}</Text></View>)}</Row>
        </View>

        <Mut style={{marginTop:16,lineHeight:22}}>{t('d_'+c.c)}</Mut>

        {/* specs */}
        <H style={{fontSize:18,marginTop:24,marginBottom:12}}>{L.sp}</H>
        <Row style={{flexWrap:'wrap',gap:10}}>
          {specs.map(([ic,k,v],i)=><View key={i} style={{width:'48%',flexDirection:'row',alignItems:'center',gap:12,backgroundColor:C.soft,borderRadius:16,padding:12}}>
            <View style={{width:40,height:40,borderRadius:20,backgroundColor:'#d4161d18',alignItems:'center',justifyContent:'center'}}><Ionicons name={ic as any} size={20} color={C.red}/></View>
            <View style={{flex:1}}><Mut style={{fontSize:12}}>{k}</Mut><Txt numberOfLines={1} style={{fontFamily:'Poppins_600SemiBold',fontSize:15}}>{v}</Txt></View></View>)}</Row>

        {/* included */}
        <H style={{fontSize:18,marginTop:24,marginBottom:12}}>{L.inc}</H>
        <View style={{gap:10}}>
          {[['airplane',t('dv'),t('dvd')],['shield-checkmark',t('cd'),t('cdd')]].map(([ic,k,v],i)=>
            <Row key={i} style={{gap:12,alignItems:'flex-start',borderWidth:1,borderColor:C.bd,borderRadius:16,padding:14}}>
              <View style={{width:40,height:40,borderRadius:12,backgroundColor:C.ink,alignItems:'center',justifyContent:'center'}}><Ionicons name={ic as any} size={20} color="#fff"/></View>
              <View style={{flex:1}}><Txt style={{fontFamily:'Poppins_600SemiBold'}}>{k}</Txt><Mut style={{marginTop:2}}>{v}</Mut></View></Row>)}</View>

        {/* availability */}
        <H style={{fontSize:18,marginTop:24,marginBottom:12}}>{L.cal}</H>
        <RangeCalendar start={b.d1} end={b.d2} busy={busy} carOk={carOk}
          onChange={(a:Date,e:Date)=>{const x=new Date(a),z=new Date(e);x.setHours(10,0,0,0);z.setHours(10,0,0,0);b.setD1(x);b.setD2(z)}}/>

        {md.txt(c.id)?<View style={{marginTop:6,backgroundColor:C.soft,borderRadius:16,padding:14}}>
          <Txt style={{fontFamily:'Poppins_600SemiBold'}}>{t('abm')}</Txt><Mut style={{marginTop:6}}>{md.txt(c.id)}</Mut>
          <Mut style={{fontStyle:'italic',fontSize:12,marginTop:4}}>{t('src')}</Mut></View>:null}

        <H style={{fontSize:18,marginTop:26,marginBottom:12}}>{t('more')}</H>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} snapToInterval={316} decelerationRate="fast"
        contentContainerStyle={{paddingHorizontal:20,gap:16,paddingBottom:14}}>
        {more.map((o:any)=><View key={o.id} style={{width:300}}><CarCard c={o} onPress={()=>navigation.push('CarDetail',{id:o.id})}/></View>)}</ScrollView>
    </Animated.ScrollView>

    {/* sticky action bar */}
    <Animated.View style={{position:'absolute',left:0,right:0,bottom:0,backgroundColor:'#fff',borderTopWidth:1,borderTopColor:C.bd,
      paddingHorizontal:16,paddingTop:12,paddingBottom:bottom+12,flexDirection:'row',alignItems:'center',gap:10,
      shadowColor:'#000',shadowOpacity:.1,shadowRadius:14,elevation:12,
      opacity:bar,transform:[{translateY:bar.interpolate({inputRange:[0,1],outputRange:[80,0]})}]}}>
      <TouchableOpacity onPress={()=>open(wa(`Bonjour Makhlouf, je suis intéressé par : ${c.n}`))} style={s.round}>
        <Ionicons name="logo-whatsapp" size={24} color="#fff"/></TouchableOpacity>
      <TouchableOpacity onPress={()=>open('tel:'+PHONE)} style={[s.round,{backgroundColor:C.ink}]}>
        <Ionicons name="call" size={22} color="#fff"/></TouchableOpacity>
      <TouchableOpacity activeOpacity={.85} onPress={book} style={{flex:1,height:54,borderRadius:27,backgroundColor:C.red,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8}}>
        <Ionicons name="calendar" size={20} color="#fff"/>
        <Text style={{color:'#fff',fontFamily:'Poppins_600SemiBold',fontSize:16}}>{t('hrv')}</Text></TouchableOpacity>
    </Animated.View>
  </View>;
}
const s=StyleSheet.create({round:{width:54,height:54,borderRadius:27,backgroundColor:'#16a34a',alignItems:'center',justifyContent:'center'}});
