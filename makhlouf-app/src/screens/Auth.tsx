import React,{useState} from 'react';
import {ScrollView,View,Alert,KeyboardAvoidingView,Platform,Pressable} from 'react-native';
import {useI18n} from '../i18n';
import {useAuth} from '../auth';
import {Btn,Field,Label,Mut,PageHead,Screen,Txt} from '../ui';
import {C} from '../theme';

const L:any={fr:{nm:'Nom complet',tel:'Téléphone'},en:{nm:'Full name',tel:'Phone'},ar:{nm:'الاسم الكامل',tel:'الهاتف'}};

export default function Auth({navigation,route}:any){
  const {t,lang}=useI18n();const {signIn,signUp}=useAuth();
  const [mode,setMode]=useState<'in'|'up'>('in');
  const [nm,setNm]=useState('');const [tel,setTel]=useState('');const [em,setEm]=useState('');const [pw,setPw]=useState('');
  const [busy,setBusy]=useState(false);
  const submit=async()=>{
    setBusy(true);
    const r=mode==='in'?await signIn(em,pw):await signUp(nm,em,tel,pw);
    setBusy(false);
    if(!r.ok)return Alert.alert(t(r.error));
    const to=route?.params?.redirect;
    if(to&&to!=='Booking')navigation.replace(to);else navigation.goBack();
  };
  return <Screen><KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==='ios'?'padding':undefined}>
    <ScrollView keyboardShouldPersistTaps="handled">
      <PageHead title={t(mode==='in'?'a_li':'a_su')} sub={t('a_needd')}/>
      <View style={{padding:16,gap:12}}>
        {mode==='up'&&<><View><Label>{L[lang].nm}</Label><Field value={nm} onChangeText={setNm}/></View>
          <View><Label>{L[lang].tel}</Label><Field value={tel} onChangeText={setTel} keyboardType="phone-pad"/></View></>}
        <View><Label>{t('a_em')}</Label><Field value={em} onChangeText={setEm} autoCapitalize="none" keyboardType="email-address"/></View>
        <View><Label>{t('a_pw')}</Label><Field value={pw} onChangeText={setPw} secureTextEntry/></View>
        <Btn label={t(mode==='in'?'a_li':'a_su')} onPress={busy?undefined:submit}/>
        <Pressable onPress={()=>setMode(mode==='in'?'up':'in')} style={{alignItems:'center',padding:10}}>
          <Txt style={{color:C.red}}>{t(mode==='in'?'a_noacc':'a_hasacc')}</Txt></Pressable>
      </View></ScrollView></KeyboardAvoidingView></Screen>;
}
