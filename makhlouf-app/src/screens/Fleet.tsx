import React,{useMemo,useState} from 'react';
import {FlatList,View} from 'react-native';
import {CARS} from '../data';
import {useI18n} from '../i18n';
import {Btn,CarCard,Card,Field,Mut,PageHead,Pills,Row,Txt,Screen,Check} from '../ui';
import {C} from '../theme';

export default function Fleet({navigation}:any){
  const {t}=useI18n();
  const [q,setQ]=useState('');const [cat,setCat]=useState('');const [tr,setTr]=useState('');const [seats,setSeats]=useState('0');const [sort,setSort]=useState('a');const [ok,setOk]=useState(false);
  const list=useMemo(()=>CARS.filter((c:any)=>(!q||c.n.toLowerCase().includes(q.toLowerCase()))&&(!cat||c.c===cat)&&(!tr||(tr==='a')===c.a)&&c.s>=+seats&&(!ok||c.ok))
    .sort((a:any,b:any)=>sort==='d'?b.p-a.p:a.p-b.p),[q,cat,tr,seats,sort,ok]);
  const reset=()=>{setQ('');setCat('');setTr('');setSeats('0');setSort('a');setOk(false)};
  return <Screen><FlatList data={list} keyExtractor={(c:any)=>c.id} keyboardShouldPersistTaps="handled"
    contentContainerStyle={{paddingBottom:24}} ItemSeparatorComponent={()=><View style={{height:14}}/>}
    ListHeaderComponent={<View>
      <PageHead title={t('avt')} sub={t('avd')}/>
      <View style={{padding:16,gap:12}}>
        <Field placeholder={t('sr')} value={q} onChangeText={setQ}/>
        <Pills value={cat} onChange={setCat} items={[['',t('catall')],['city',t('city')],['family',t('family')],['suv',t('suv')],['long',t('long')]]}/>
        <Pills value={tr} onChange={setTr} items={[['',t('allT')+': '+t('all')],['a',t('au')],['m',t('ma')]]}/>
        <Pills value={seats} onChange={setSeats} items={[['0',t('seats')],['5','5+'],['7','7']]}/>
        <Pills value={sort} onChange={setSort} items={[['a',t('pa')],['d',t('pd')]]}/>
        <Check label={t('okl')} value={ok} onChange={setOk}/>
        <Row style={{justifyContent:'space-between'}}><Txt style={{color:C.mut}}><Txt style={{color:C.red,fontFamily:'Poppins_600SemiBold',fontSize:20}}>{list.length}</Txt> {t('res')}</Txt>
          <Btn v="white" label={t('reset')} onPress={reset} style={{paddingVertical:7,paddingHorizontal:14}}/></Row>
      </View></View>}
    ListEmptyComponent={<Mut style={{padding:20}}>{t('none')}</Mut>}
    renderItem={({item}:any)=><View style={{paddingHorizontal:16}}><CarCard c={item} onPress={()=>navigation.navigate('CarDetail',{id:item.id})}/></View>}/></Screen>;
}
