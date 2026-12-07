import React,{useEffect,useState} from 'react';
import {ScrollView,View,Text,KeyboardAvoidingView,Platform,Pressable,ActivityIndicator} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {useI18n} from '../i18n';
import {useBook,useReservations} from '../store';
import {Btn,Card,CardBrand,Field,H,Label,Mut,Row,Txt,fmtDate} from '../ui';
import {brandOf,DEMO_MODE,fmtCard,fmtExp,payByCard,validCard,validCvc,validExp} from '../payments';
import {C} from '../theme';
import {useAuth} from '../auth';

export default function Checkout({navigation}:any){
  const {t,lang}=useI18n();const b=useBook();const R=useReservations();const {user}=useAuth();
  useEffect(()=>{if(!user)navigation.replace('Auth',{redirect:'Checkout'})},[user]);
  const [method,setMethod]=useState<'card'|'agency'>('card');
  const [num,setNum]=useState('');const [exp,setExp]=useState('');const [cvc,setCvc]=useState('');const [holder,setHolder]=useState(b.nm);
  const [err,setErr]=useState<any>({});const [busy,setBusy]=useState(false);
  const brand=brandOf(num);
  const base={car:b.car,pl:b.pl,dl:b.dl,d1:b.d1.toISOString(),d2:b.d2.toISOString(),days:b.days,total:b.total,name:b.nm,tel:b.tel};

  const submit=async()=>{
    if(busy)return;
    if(method==='agency'){const r=R.add({...base,status:'pending',method:'agency'});return navigation.replace('Confirmation',{id:r.id})}
    const e:any={};
    if(!validCard(num))e.num=t('e_card');if(!validExp(exp))e.exp=t('e_exp');if(!validCvc(cvc))e.cvc=t('e_cvc');if(!holder.trim())e.holder=t('e_name');
    setErr(e);if(Object.keys(e).length)return;
    setBusy(true);
    const res=await payByCard(b.total,{number:num,exp,cvc,name:holder});
    setBusy(false);
    if(!res.ok)return setErr({pay:t('e_decl')});
    const r=R.add({...base,status:'paid',method:'card',payId:res.id,card:{brand:brand||'',last4:num.replace(/\D/g,'').slice(-4)}});
    navigation.replace('Confirmation',{id:r.id});
  };
  const opt=(k:'card'|'agency',ic:any,title:string,sub:string)=><Pressable onPress={()=>setMethod(k)} style={[{borderWidth:1.5,borderColor:C.bd,borderRadius:14,padding:14,marginBottom:10},method===k&&{borderColor:C.red,backgroundColor:'#d4161d0a'}]}>
    <Row style={{gap:12}}><Ionicons name={method===k?'radio-button-on':'radio-button-off'} size={22} color={method===k?C.red:C.mut}/>
      <View style={{flex:1}}><Txt style={{fontFamily:'Poppins_600SemiBold'}}>{title}</Txt><Mut style={{fontSize:13}}>{sub}</Mut></View><Ionicons name={ic} size={22} color={C.mut}/></Row></Pressable>;
  const E=({k}:any)=>err[k]?<Text style={{color:'#dc2626',fontSize:12,marginTop:4,fontFamily:'Inter_400Regular'}}>{err[k]}</Text>:null;

  if(!user)return null;
  return <KeyboardAvoidingView style={{flex:1,backgroundColor:'#fff'}} behavior={Platform.OS==='ios'?'padding':undefined}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:16,paddingBottom:40}}>
      <Card style={{backgroundColor:C.soft,borderWidth:0}}>
        <Mut style={{fontSize:12}}>{t('sum').toUpperCase()}</Mut>
        <H style={{fontSize:20}}>{b.car}</H>
        <Mut>{fmtDate(b.d1,lang)} → {fmtDate(b.d2,lang)} · {b.days} {t('dd')}</Mut>
        <Mut>{b.pl} → {b.dl}</Mut>
        <Row style={{justifyContent:'space-between',marginTop:10}}><Txt>{t('est')}</Txt><Txt style={{fontFamily:'Poppins_700Bold',fontSize:22}}>{b.total} TND</Txt></Row>
      </Card>

      <H style={{fontSize:18,marginTop:22,marginBottom:10}}>{t('pm')}</H>
      {opt('card','card-outline',t('pcard'),t('pcardd'))}
      {opt('agency','storefront-outline',t('pag'),t('pagd'))}

      {method==='card'&&<View style={{marginTop:6}}>
        {DEMO_MODE&&<View style={{backgroundColor:'#fef3c7',borderRadius:10,padding:10,marginBottom:14}}><Txt style={{fontSize:13,color:'#92400e'}}>{t('demo')}</Txt></View>}
        <Label>{t('cn')}</Label>
        <View><Field value={num} onChangeText={(v:string)=>setNum(fmtCard(v))} keyboardType="number-pad" placeholder="1234 5678 9012 3456" maxLength={19} autoComplete="cc-number" style={{paddingRight:60}}/>
          <View style={{position:'absolute',right:14,top:0,bottom:0,justifyContent:'center'}}><CardBrand brand={brand} dim/></View></View><E k="num"/>
        <Row style={{gap:12,alignItems:'flex-start',marginTop:12}}>
          <View style={{flex:1}}><Label>{t('ex')}</Label><Field value={exp} onChangeText={(v:string)=>setExp(fmtExp(v))} keyboardType="number-pad" placeholder="MM/YY" maxLength={5} autoComplete="cc-exp"/><E k="exp"/></View>
          <View style={{flex:1}}><Label>{t('cvc')}</Label><Field value={cvc} onChangeText={(v:string)=>setCvc(v.replace(/\D/g,'').slice(0,3))} keyboardType="number-pad" placeholder="123" maxLength={3} secureTextEntry autoComplete="cc-csc"/><E k="cvc"/></View></Row>
        <View style={{marginTop:12}}><Label>{t('cnm')}</Label><Field value={holder} onChangeText={setHolder} autoCapitalize="characters" autoComplete="cc-name"/><E k="holder"/></View>
        <Row style={{gap:6,marginTop:12}}><Ionicons name="lock-closed" size={14} color={C.mut}/><Mut style={{fontSize:12,flex:1}}>{t('sec')}</Mut></Row>
        {err.pay?<Text style={{color:'#dc2626',marginTop:10,fontFamily:'Inter_500Medium'}}>{err.pay}</Text>:null}
      </View>}

      <Btn style={{marginTop:20,paddingVertical:16}} icon={busy?undefined:method==='card'?'lock-closed':'checkmark'}
        label={busy?'…':method==='card'?`${t('pay')} ${b.total} TND`:t('okt')} onPress={submit}/>
      {busy&&<ActivityIndicator style={{marginTop:12}} color={C.red}/>}
    </ScrollView></KeyboardAvoidingView>;
}
