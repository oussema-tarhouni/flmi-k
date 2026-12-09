import React,{useEffect,useMemo,useRef} from 'react';
import {View,Text,ScrollView,Pressable,StyleSheet,Animated,Easing,Image} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {CARS,LOCS,POSTS,REVIEWS} from '../data';
import {useI18n} from '../i18n';
import {useBook} from '../store';
import {Btn,CarCard,Card,DateField,H,Mut,Row,Select,Txt,open} from '../ui';
import {C,FACEBOOK,REVIEWS_URL} from '../theme';

const GRID:[string,string,string,string][]=[['n1','car-sport','Fleet','tab'],['n4','calendar','Booking','tab'],['mybk','receipt','MyBookings','tab'],['tbd','airplane','Delivery','stack'],['n5','chatbubbles','Contact','tab'],['n3','information-circle','About','stack']];
// Brand logos (files in assets/brands). To add or remove a brand, edit this list.
const LOGOS=[require('../../assets/brands/renault.png'),require('../../assets/brands/citroen.png'),require('../../assets/brands/cupra.png'),
  require('../../assets/brands/peugeot.png'),require('../../assets/brands/dacia.png'),require('../../assets/brands/volkswagen.png')];
const LW=96,LH=52,LG=40,SET=(LW+LG)*LOGOS.length;

// Endless auto-scrolling logo strip: the list is rendered twice and shifted by exactly one list width, then restarts (seamless).
function BrandMarquee(){
  const x=useRef(new Animated.Value(0)).current;
  useEffect(()=>{
    x.setValue(0);
    const loop=Animated.loop(Animated.timing(x,{toValue:-SET,duration:SET*30,easing:Easing.linear,useNativeDriver:true}));
    loop.start();return()=>loop.stop();
  },[x]);
  return <View pointerEvents="none" style={{height:LH+24,overflow:'hidden'}}>
    <Animated.View style={{flexDirection:'row',alignItems:'center',height:'100%',width:SET*2,transform:[{translateX:x}]}}>
      {[...LOGOS,...LOGOS].map((src,i)=><Image key={i} source={src} resizeMode="contain" style={{width:LW,height:LH,marginRight:LG}}/>)}
    </Animated.View></View>;
}
const ok=(f:(c:any)=>boolean)=>CARS.find((c:any)=>c.ok&&f(c)) as any;
const SUG=[['sug1',[...CARS].filter((c:any)=>c.ok).sort((a:any,b:any)=>a.p-b.p)[0]],['sug2',ok(c=>c.c==='family')],['sug3',ok(c=>c.c==='suv')],['sug4',ok(c=>c.a&&c.c==='city')]]
  .filter((x:any,i,a:any[])=>x[1]&&a.findIndex(y=>y[1]&&y[1].id===x[1].id)===i) as [string,any][];

// Quick booking card. It is the only part of Home that reads the dates, so changing a date no longer
// re-renders the whole home screen (car cards, posts, reviews...).
function QuickBook({navigation}:any){
  const {t}=useI18n();const b=useBook();
  const minDay=useMemo(()=>new Date(),[]); // was `new Date()` inline: a new value on every render for the native picker
  return <Card><Text style={s.ebr}>{t('qb').toUpperCase()}</Text>
    <Select label={t('pu')} value={b.pl} options={LOCS} onChange={b.setPl}/>
    <Row style={{gap:12,alignItems:'flex-start'}}>
      <DateField label={t('d1')} value={b.d1} min={minDay} onChange={(d:Date)=>{b.setD1(d);if(+d>=+b.d2)b.setD2(new Date(+d+864e5))}}/>
      <DateField label={t('d2')} value={b.d2} min={b.d1} onChange={b.setD2}/></Row>
    <Btn label={t('see')} icon="car-sport" onPress={()=>navigation.navigate('Fleet')}/></Card>;
}

export default function Home({navigation}:any){
  const {t,lang}=useI18n();
  const go=(post:any)=>post.cta==='fb'?open(FACEBOOK):navigation.navigate(post.cta);
  return <ScrollView style={{backgroundColor:'#fff'}} contentContainerStyle={{paddingBottom:30}}>
    <View style={{backgroundColor:C.ink,padding:20,paddingBottom:56}}>
      <Text style={s.ebr}>MAKHLOUF RENT A CAR</Text>
      <H style={{color:'#fff',fontSize:26}}>{t('hi')}</H><Txt style={{color:'#a1a1aa'}}>{t('hid')}</Txt></View>

    <View style={{paddingHorizontal:16,marginTop:-34}}>
      <Card style={{padding:12,shadowColor:'#000',shadowOpacity:.12,shadowRadius:16,elevation:6}}>
        <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}}>
          {GRID.map(([k,ic,to,kind])=><Pressable key={to} onPress={()=>navigation.navigate(to)} style={({pressed})=>[s.tile,{opacity:pressed?.8:1}]}>
            <View style={s.ti}><Ionicons name={ic as any} size={24} color={C.red}/></View>
            <Txt style={{fontFamily:'Inter_500Medium',fontSize:12,textAlign:'center',lineHeight:16}} numberOfLines={2}>{t(k)}</Txt></Pressable>)}</View>
      </Card></View>

    <View style={{padding:16}}>
      <QuickBook navigation={navigation}/></View>

    <BrandMarquee/>

    <View style={{paddingHorizontal:20,marginTop:10}}><Text style={s.ebr}>{t('sug').toUpperCase()}</Text></View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:12,paddingHorizontal:16,paddingBottom:8}}>
      {SUG.map(([k,c])=><View key={c.id} style={{width:290}}>
        <View style={s.sg}><Text style={{color:'#fff',fontSize:12,fontFamily:'Inter_500Medium'}}>{t(k)}</Text></View>
        <CarCard c={c} onPress={()=>navigation.navigate('CarDetail',{id:c.id})}/></View>)}</ScrollView>

    <View style={{paddingHorizontal:20,marginTop:18}}><Text style={s.ebr}>{t('ann').toUpperCase()}</Text></View>
    <View style={{paddingHorizontal:16,gap:12}}>
      {POSTS.map((p:any)=><View key={p.id} style={s.post}>
        <View style={s.tag}><Text style={{color:C.red,fontSize:11,fontFamily:'Inter_500Medium'}}>{p.tag[lang]||p.tag.fr}</Text></View>
        <H style={{fontSize:18,lineHeight:25,marginTop:8}}>{p.t[lang]||p.t.fr}</H>
        <Mut style={{marginVertical:8}}>{p.d[lang]||p.d.fr}</Mut>
        <Pressable onPress={()=>go(p)}><Row style={{gap:6}}><Txt style={{color:C.red,fontFamily:'Inter_500Medium'}}>{t('more2')}</Txt><Ionicons name="arrow-forward" size={16} color={C.red}/></Row></Pressable></View>)}</View>

    <View style={{padding:20,paddingBottom:0,marginTop:10}}><Text style={s.ebr}>{t('rv').toUpperCase()}</Text><H>{t('rvt')}</H></View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:12,padding:16}}>
      <View style={[s.rc,{backgroundColor:C.ink}]}>
        <Row style={{gap:2}}>{[0,1,2,3,4].map(i=><Ionicons key={i} name="star" size={18} color="#f59e0b"/>)}</Row>
        <Text style={{color:'#fff',marginTop:8}}><Text style={{fontFamily:'Poppins_700Bold',fontSize:38}}>4,5</Text> / 5 · 164 {t('g')}</Text>
        <Txt style={{color:'#a1a1aa',fontSize:13,marginBottom:14}}>{t('rvd')}</Txt>
        <Btn v="white" label={t('rvl')} onPress={()=>open(REVIEWS_URL)}/></View>
      {REVIEWS.map((r:any)=><View key={r.n} style={[s.rc,{borderWidth:1,borderColor:C.bd}]}>
        <Row style={{gap:10}}><View style={s.av}><Text style={{color:'#fff',fontFamily:'Poppins_600SemiBold'}}>{r.n[0]}</Text></View>
          <View style={{flex:1}}><Txt style={{fontFamily:'Poppins_600SemiBold'}}>{r.n}</Txt><Mut style={{fontSize:12}}>{r.m[lang]||r.m.fr}</Mut></View></Row>
        <Txt style={{marginVertical:10}}>{r.t}</Txt><Mut style={{fontSize:12}}>{t('gv')} · {r.w[lang]||r.w.fr}</Mut></View>)}
    </ScrollView>
  </ScrollView>;
}
const s=StyleSheet.create({
  ebr:{color:C.red,fontSize:12,letterSpacing:1.2,fontFamily:'Inter_500Medium',marginBottom:8},
  tile:{width:'31.5%',alignItems:'center',paddingVertical:12,gap:8},ti:{width:52,height:52,borderRadius:16,backgroundColor:'#d4161d14',alignItems:'center',justifyContent:'center'},
  sg:{position:'absolute',zIndex:2,top:20,right:20,backgroundColor:C.red,borderRadius:99,paddingHorizontal:10,paddingVertical:3},
  post:{borderWidth:1,borderColor:C.bd,borderRadius:18,padding:16},tag:{alignSelf:'flex-start',backgroundColor:'#d4161d14',borderRadius:99,paddingHorizontal:10,paddingVertical:2},
  rc:{borderRadius:20,padding:20,width:280},av:{width:42,height:42,borderRadius:21,backgroundColor:C.red,alignItems:'center',justifyContent:'center'},
});
