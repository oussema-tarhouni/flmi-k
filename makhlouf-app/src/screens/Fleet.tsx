import React,{useMemo,useState} from 'react';
import {FlatList,View,TextInput,Pressable,Modal,ScrollView} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {CARS} from '../data';
import {useI18n} from '../i18n';
import {Btn,Check,CarCard,Mut,PageHead,Pills,Row,Txt,Screen} from '../ui';
import {C} from '../theme';

const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const D={cat:'',tr:'',seats:'0',sort:'a',ok:false};

export default function Fleet({navigation}:any){
  const {t,rtl}=useI18n();const {bottom}=useSafeAreaInsets();
  const [q,setQ]=useState('');
  const [f,setF]=useState(D);          // applied filters
  const [d,setD]=useState(D);          // draft inside the sheet
  const [open,setOpen]=useState(false);
  const active=(f.cat?1:0)+(f.tr?1:0)+(f.seats!=='0'?1:0)+(f.sort!=='a'?1:0)+(f.ok?1:0);

  const index=useMemo(()=>CARS.map((c:any)=>({c,h:norm([c.n,c.c,t(c.c),
    c.a?`${t('au')} auto automatic automatique`:`${t('ma')} manual manuelle`,
    `${c.s} ${c.s}+ places seats`,`${c.p}`].join(' '))})),[t]);

  const list=useMemo(()=>{
    const w=norm(q).split(/\s+/).filter(Boolean);
    return index.filter(({h})=>w.every(x=>h.includes(x))).map(x=>x.c)
      .filter((c:any)=>(!f.cat||c.c===f.cat)&&(!f.tr||(f.tr==='a')===c.a)&&c.s>=+f.seats&&(!f.ok||c.ok))
      .sort((a:any,b:any)=>f.sort==='d'?b.p-a.p:a.p-b.p);
  },[q,f,index]);

  const show=()=>{setD(f);setOpen(true)};
  const apply=()=>{setF(d);setOpen(false)};
  const Lbl=({children}:any)=><Txt style={{fontFamily:'Poppins_600SemiBold',fontSize:14,marginBottom:8,marginTop:6}}>{children}</Txt>;

  return <Screen><FlatList data={list} keyExtractor={(c:any)=>c.id} keyboardShouldPersistTaps="handled"
    contentContainerStyle={{paddingBottom:24}} ItemSeparatorComponent={()=><View style={{height:14}}/>}
    ListHeaderComponent={<View>
      <PageHead title={t('avt')} sub={t('avd')}/>
      <View style={{padding:16,gap:12}}>
        <Row style={{gap:10}}>
          <Row style={{flex:1,height:50,borderRadius:25,borderWidth:1.5,borderColor:q?C.red:C.bd,backgroundColor:'#fff',paddingHorizontal:16,gap:10}}>
            <Ionicons name="search" size={20} color={q?C.red:C.mut}/>
            <TextInput value={q} onChangeText={setQ} placeholder={t('sr')} placeholderTextColor={C.mut}
              returnKeyType="search" autoCorrect={false} autoCapitalize="none"
              style={{flex:1,fontFamily:'Inter_400Regular',fontSize:15,color:C.tx,textAlign:rtl?'right':'left',paddingVertical:0}}/>
            {!!q&&<Pressable onPress={()=>setQ('')} hitSlop={10}><Ionicons name="close-circle" size={20} color={C.mut}/></Pressable>}
          </Row>
          <Pressable onPress={show} style={{width:50,height:50,borderRadius:25,backgroundColor:active?C.red:C.ink,alignItems:'center',justifyContent:'center'}}>
            <Ionicons name="options" size={22} color="#fff"/>
            {active>0&&<View style={{position:'absolute',top:-4,right:-4,minWidth:20,height:20,borderRadius:10,backgroundColor:'#fff',borderWidth:1.5,borderColor:C.red,alignItems:'center',justifyContent:'center'}}>
              <Txt style={{color:C.red,fontSize:11,fontFamily:'Inter_500Medium'}}>{active}</Txt></View>}
          </Pressable>
        </Row>
        <Row style={{justifyContent:'space-between'}}>
          <Txt style={{color:C.mut}}><Txt style={{color:C.red,fontFamily:'Poppins_600SemiBold',fontSize:20}}>{list.length}</Txt> {t('res')}</Txt>
          {active>0&&<Pressable onPress={()=>setF(D)} hitSlop={8}><Txt style={{color:C.red,fontFamily:'Inter_500Medium'}}>{t('reset')}</Txt></Pressable>}
        </Row>
      </View></View>}
    ListEmptyComponent={<Mut style={{padding:20}}>{t('none')}</Mut>}
    renderItem={({item,index}:any)=><View style={{paddingHorizontal:16}}><CarCard c={item} index={index} onPress={()=>navigation.navigate('CarDetail',{id:item.id})}/></View>}/>

    <Modal visible={open} transparent animationType="slide" onRequestClose={()=>setOpen(false)}>
      <Pressable style={{flex:1,backgroundColor:'rgba(0,0,0,.5)'}} onPress={()=>setOpen(false)}/>
      <View style={{backgroundColor:'#fff',borderTopLeftRadius:24,borderTopRightRadius:24,paddingHorizontal:20,paddingTop:14,paddingBottom:bottom+16,maxHeight:'85%'}}>
        <View style={{alignSelf:'center',width:40,height:4,borderRadius:2,backgroundColor:C.bd,marginBottom:12}}/>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Lbl>{t('catall')}</Lbl>
          <Pills value={d.cat} onChange={(v:string)=>setD({...d,cat:v})} items={[['',t('catall')],['city',t('city')],['family',t('family')],['suv',t('suv')],['long',t('long')]]}/>
          <Lbl>{t('allT')}</Lbl>
          <Pills value={d.tr} onChange={(v:string)=>setD({...d,tr:v})} items={[['',t('all')],['a',t('au')],['m',t('ma')]]}/>
          <Lbl>{t('seats')}</Lbl>
          <Pills value={d.seats} onChange={(v:string)=>setD({...d,seats:v})} items={[['0',t('all')],['5','5+'],['7','7']]}/>
          <Lbl>{t('pa')} / {t('pd')}</Lbl>
          <Pills value={d.sort} onChange={(v:string)=>setD({...d,sort:v})} items={[['a',t('pa')],['d',t('pd')]]}/>
          <View style={{marginTop:14}}><Check label={t('okl')} value={d.ok} onChange={(v:boolean)=>setD({...d,ok:v})}/></View>
        </ScrollView>
        <Row style={{gap:10,marginTop:18}}>
          <Btn v="white" label={t('reset')} onPress={()=>setD(D)} style={{flex:1,paddingVertical:14}}/>
          <Btn label={t('res')} onPress={apply} style={{flex:2,paddingVertical:14}}/>
        </Row>
      </View>
    </Modal>
  </Screen>;
}
