import React from 'react';
import {FlatList,View,Text,Alert} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {useI18n} from '../i18n';
import {useReservations} from '../store';
import {Btn,Card,CardBrand,H,Mut,PageHead,Row,Screen,Txt,fmtDate,open} from '../ui';
import {C,wa} from '../theme';
import {useAuth} from '../auth';

const ST:any={paid:['stp','#dcfce7','#166534'],pending:['stw','#fef3c7','#92400e'],cancelled:['stc','#fee2e2','#991b1b']};
export default function MyBookings({navigation}:any){
  const {t,lang}=useI18n();const R=useReservations();const {user,signOut}=useAuth();
  const ask=(id:string)=>Alert.alert(t('cnlq'),'',[{text:t('no2'),style:'cancel'},{text:t('yes'),style:'destructive',onPress:()=>R.cancel(id)}]);
  if(!user)return <Screen><PageHead title={t('mybk')}/>
    <View style={{alignItems:'center',padding:40,gap:14}}><Ionicons name="lock-closed-outline" size={56} color="#d4d4d8"/><Mut style={{textAlign:'center'}}>{t('a_mbl')}</Mut>
      <Btn label={t('a_li')} icon="log-in" onPress={()=>navigation.navigate('Auth')}/></View></Screen>;
  return <Screen><FlatList data={R.list} keyExtractor={(r:any)=>r.id} contentContainerStyle={{paddingBottom:30}}
    ListHeaderComponent={<View><PageHead title={t('mybk')}/>
      <Row style={{justifyContent:'space-between',padding:16,gap:10}}><Mut style={{flex:1}} numberOfLines={1}>{user.email}</Mut>
        <Btn v="white" icon="log-out" label={t('a_lo')} style={{paddingVertical:7,paddingHorizontal:14}} onPress={signOut}/></Row></View>}
    ItemSeparatorComponent={()=><View style={{height:12}}/>}
    ListEmptyComponent={<View style={{alignItems:'center',padding:40,gap:14}}><Ionicons name="receipt-outline" size={56} color="#d4d4d8"/><Mut>{t('mbe')}</Mut>
      <Btn label={t('n1')} icon="car-sport" onPress={()=>navigation.navigate('Fleet')}/></View>}
    renderItem={({item:r}:any)=>{const [k,bg,fg]=ST[r.status];return <View style={{paddingHorizontal:16}}><Card>
      <Row style={{justifyContent:'space-between'}}><Txt style={{fontFamily:'Poppins_600SemiBold',color:C.mut,fontSize:13}}>{r.ref}</Txt>
        <View style={{backgroundColor:bg,borderRadius:99,paddingHorizontal:10,paddingVertical:2}}><Text style={{color:fg,fontSize:12,fontFamily:'Inter_500Medium'}}>{t(k)}</Text></View></Row>
      <H style={{fontSize:19,marginTop:6}}>{r.car}</H>
      <Mut>{fmtDate(r.d1,lang)} → {fmtDate(r.d2,lang)} · {r.days} {t('dd')}</Mut><Mut>{r.pl} → {r.dl}</Mut>
      <Row style={{justifyContent:'space-between',marginTop:10}}>
        <Row style={{gap:6}}>{r.card?<><CardBrand brand={r.card.brand||null}/><Mut style={{fontSize:13}}>•••• {r.card.last4}</Mut></>:<Mut style={{fontSize:13}}>{t('pag')}</Mut>}</Row>
        <Txt style={{fontFamily:'Poppins_700Bold',fontSize:18}}>{r.total} TND</Txt></Row>
      {r.status==='paid'&&<Mut style={{fontSize:12,marginTop:8}}>{t('mbn')}</Mut>}
      {r.status!=='cancelled'&&<Row style={{gap:10,marginTop:12}}>
        <Btn v="white" icon="logo-whatsapp" label="WhatsApp" style={{flex:1,paddingVertical:9}} onPress={()=>open(wa(`Bonjour Makhlouf, réservation ${r.ref}`))}/>
        {r.status==='pending'&&<Btn v="white" label={t('cnl')} style={{flex:1,paddingVertical:9}} onPress={()=>ask(r.id)}/>}</Row>}
    </Card></View>}}/></Screen>;
}
