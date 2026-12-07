import React,{useCallback,useEffect,useState} from 'react';
import {View,Pressable,Text,Image,ActivityIndicator} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {NavigationContainer,createNavigationContainerRef} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {SafeAreaProvider,useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {useFonts,Poppins_600SemiBold,Poppins_700Bold} from '@expo-google-fonts/poppins';
import {Inter_400Regular,Inter_500Medium} from '@expo-google-fonts/inter';
import {I18nProvider,useI18n} from './src/i18n';
import {AuthProvider,useAuth} from './src/auth';
import Auth from './src/screens/Auth';
import {BookProvider,MediaProvider,ReservationsProvider} from './src/store';
import {load,save} from './src/storage';
import {C,PHONE,WELCOME_EVERY_LAUNCH} from './src/theme';
import {logo,open,Row} from './src/ui';
import {CARS} from './src/data';
import Home from './src/screens/Home';
import Fleet from './src/screens/Fleet';
import Booking from './src/screens/Booking';
import Delivery from './src/screens/Delivery';
import Contact from './src/screens/Contact';
import Detail from './src/screens/Detail';
import Splash from './src/screens/Splash';
import Welcome from './src/screens/Welcome';
import Checkout from './src/screens/Checkout';
import Confirmation from './src/screens/Confirmation';
import MyBookings from './src/screens/MyBookings';
import About from './src/screens/About';

SplashScreen.preventAutoHideAsync().catch(()=>{});
const Tab=createBottomTabNavigator();
const Stack=createNativeStackNavigator();
const navRef=createNavigationContainerRef<any>();

function TopBar(){
  const {top}=useSafeAreaInsets();
  return <View style={{paddingTop:top+6,paddingBottom:8,paddingHorizontal:16,backgroundColor:'#fff',borderBottomWidth:1,borderBottomColor:C.bd}}>
    <Row style={{justifyContent:'space-between'}}>
      <Image source={logo} style={{width:100,height:42}} resizeMode="contain"/>
      <Pressable onPress={()=>open('tel:'+PHONE)} hitSlop={8} style={{flexDirection:'row',alignItems:'center',gap:6,backgroundColor:C.red,paddingHorizontal:16,paddingVertical:9,borderRadius:20}}>
        <Ionicons name="call" size={16} color="#fff"/><Text style={{color:'#fff',fontFamily:'Inter_500Medium',fontSize:14}}>Appeler</Text></Pressable></Row></View>;
}

function Tabs(){
  const {t}=useI18n();const {bottom}=useSafeAreaInsets();
  const icons:any={Home:['home','home-outline'],Fleet:['car-sport','car-sport-outline'],Booking:['calendar','calendar-outline'],MyBookings:['receipt','receipt-outline'],Contact:['chatbubbles','chatbubbles-outline']};
  return <Tab.Navigator screenOptions={({route}:any)=>({
      header:()=><TopBar/>,tabBarActiveTintColor:C.red,tabBarInactiveTintColor:C.mut,
      tabBarLabelStyle:{fontFamily:'Inter_500Medium',fontSize:11},
      tabBarStyle:{height:58+bottom,paddingTop:6,paddingBottom:Math.max(bottom,6),borderTopColor:C.bd},
      tabBarIcon:({focused,color,size}:any)=><Ionicons name={icons[route.name][focused?0:1]} size={size} color={color}/>})}>
    <Tab.Screen name="Home" component={Home} options={{tabBarLabel:t('tbh')}}/>
    <Tab.Screen name="Fleet" component={Fleet} options={{tabBarLabel:t('n1')}}/>
    <Tab.Screen name="Booking" component={Booking} options={{tabBarLabel:t('n4')}}/>
    <Tab.Screen name="MyBookings" component={MyBookings} options={{tabBarLabel:t('mybk')}}/>
    <Tab.Screen name="Contact" component={Contact} options={{tabBarLabel:t('n5')}}/>
  </Tab.Navigator>;
}

function Root(){
  const {t}=useI18n();
  return <Stack.Navigator screenOptions={{headerTintColor:C.tx,headerTitleStyle:{fontFamily:'Poppins_600SemiBold'},headerBackTitle:''}}>
    <Stack.Screen name="Tabs" component={Tabs} options={{headerShown:false}}/>
    <Stack.Screen name="CarDetail" component={Detail} options={({route}:any)=>({title:(CARS.find((c:any)=>c.id===route.params.id) as any)?.n||''})}/>
    <Stack.Screen name="About" component={About} options={{title:t('ab_l')}}/>
    <Stack.Screen name="Delivery" component={Delivery} options={{title:t('dl')}}/>
    <Stack.Screen name="Auth" component={Auth} options={{title:t('a_li')}}/>
    <Stack.Screen name="Checkout" component={Checkout} options={{title:t('ck')}}/>
    <Stack.Screen name="Confirmation" component={Confirmation} options={{title:t('okt'),headerBackVisible:false,gestureEnabled:false}}/>
  </Stack.Navigator>;
}

function Gate(){
  const {user,ready}=useAuth();
  const [phase,setPhase]=useState<'splash'|'check'|'welcome'|'app'>('splash');
  const [toAuth,setToAuth]=useState(false);
  useEffect(()=>{if(phase==='check'&&ready)setPhase(user?'app':'welcome')},[phase,ready,user]);
  if(phase==='splash')return <Splash onDone={()=>setPhase('check')}/>;
  if(phase==='check')return <Splash onDone={()=>{}}/>;
  if(phase==='welcome')return <Welcome onGuest={()=>setPhase('app')} onLogin={()=>{setToAuth(true);setPhase('app')}}/>;
  return <NavigationContainer ref={navRef} onReady={()=>{if(toAuth){setToAuth(false);navRef.navigate('Auth')}}}><StatusBar style="dark"/><Root/></NavigationContainer>;
}

export default function App(){
  const [ok]=useFonts({Poppins_600SemiBold,Poppins_700Bold,Inter_400Regular,Inter_500Medium});
  useEffect(()=>{if(ok)SplashScreen.hideAsync().catch(()=>{})},[ok]);
  if(!ok)return null;
  return <SafeAreaProvider><I18nProvider><AuthProvider><MediaProvider><BookProvider><ReservationsProvider>
    <Gate/>
  </ReservationsProvider></BookProvider></MediaProvider></AuthProvider></I18nProvider></SafeAreaProvider>;
}
