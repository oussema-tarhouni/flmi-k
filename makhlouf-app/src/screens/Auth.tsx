import React, {useEffect, useRef, useState} from 'react';
import {
  ScrollView, View, KeyboardAvoidingView, Platform, Pressable, Animated, Easing,
  TextInput, ActivityIndicator, StyleSheet, LayoutAnimation, UIManager,
} from 'react-native';
import {useI18n} from '../i18n';
import {useAuth} from '../auth';
import {Screen, Txt} from '../ui';
import {C} from '../theme';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// Extra strings used only by this screen (existing keys: a_li, a_su, a_needd, a_em, a_pw, a_noacc, a_hasacc)
const L: any = {
  fr: {nm: 'Nom complet', tel: 'Téléphone', show: 'Afficher', hide: 'Masquer',
    eNm: 'Entrez votre nom complet.', eTel: 'Entrez un numéro valide.',
    eEm: 'Entrez une adresse e-mail valide.', ePw: '6 caractères minimum.', ePw0: 'Entrez votre mot de passe.',
    phEm: 'nom@exemple.com', phNm: 'Prénom et nom',
    str: ['Trop court', 'Faible', 'Moyen', 'Bon', 'Solide'], strT: 'Sécurité du mot de passe',
    hint: 'Utilisez 10 caractères ou plus, avec des chiffres.'},
  en: {nm: 'Full name', tel: 'Phone', show: 'Show', hide: 'Hide',
    eNm: 'Enter your full name.', eTel: 'Enter a valid phone number.',
    eEm: 'Enter a valid email address.', ePw: 'At least 6 characters.', ePw0: 'Enter your password.',
    phEm: 'name@example.com', phNm: 'First and last name',
    str: ['Too short', 'Weak', 'Fair', 'Good', 'Strong'], strT: 'Password strength',
    hint: 'Use 10+ characters with numbers for a stronger password.'},
  ar: {nm: 'الاسم الكامل', tel: 'الهاتف', show: 'إظهار', hide: 'إخفاء',
    eNm: 'أدخل اسمك الكامل.', eTel: 'أدخل رقم هاتف صالحًا.',
    eEm: 'أدخل بريدًا إلكترونيًا صالحًا.', ePw: '6 أحرف على الأقل.', ePw0: 'أدخل كلمة المرور.',
    phEm: 'name@example.com', phNm: 'الاسم واللقب',
    str: ['قصيرة جدًا', 'ضعيفة', 'متوسطة', 'جيدة', 'قوية'], strT: 'قوة كلمة المرور',
    hint: 'استخدم 10 أحرف أو أكثر مع أرقام لكلمة مرور أقوى.'},
};

const INK = '#1B1B1F';
const MUTED = '#6B6B76';
const SURFACE = '#F3F3F6';
const ERR = '#B3261E';
const STRENGTH = ['#D9D9DF', '#D9534F', '#E8A33D', '#7BB662', '#2E9B5B'];

type Errs = {nm?: string; tel?: string; em?: string; pw?: string};

// 0 = too short, 1..4 = weak..strong
function strength(pw: string) {
  if (pw.length < 6) return 0;
  let s = 1;
  if (pw.length >= 10) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  else if (/\d/.test(pw) && pw.length >= 8) s++;
  return Math.min(s, 4);
}

function InputRow(p: {
  label: string; value: string; onChangeText: (v: string) => void; error?: string;
  rtl: boolean; secure?: boolean; toggleLabel?: string; onToggle?: () => void;
  inputRef?: React.RefObject<TextInput>; onSubmitEditing?: () => void; returnKeyType?: any;
  placeholder?: string; keyboardType?: any; autoCapitalize?: any; autoComplete?: any; textContentType?: any;
}) {
  const [focus, setFocus] = useState(false);
  const align = p.rtl ? 'right' : 'left';
  return (
    <View>
      <Txt style={{fontSize: 13, fontWeight: '600', color: focus ? C.red : INK, marginBottom: 6, textAlign: align}}>
        {p.label}
      </Txt>
      <View style={[
        s.inputWrap,
        {flexDirection: p.rtl ? 'row-reverse' : 'row'},
        focus && {borderColor: C.red, backgroundColor: '#fff'},
        !!p.error && {borderColor: ERR, backgroundColor: '#fff'},
      ]}>
        <TextInput
          ref={p.inputRef}
          value={p.value}
          onChangeText={p.onChangeText}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          secureTextEntry={p.secure}
          placeholder={p.placeholder}
          placeholderTextColor="#A4A4AE"
          keyboardType={p.keyboardType}
          autoCapitalize={p.autoCapitalize}
          autoCorrect={false}
          autoComplete={p.autoComplete}
          textContentType={p.textContentType}
          returnKeyType={p.returnKeyType}
          onSubmitEditing={p.onSubmitEditing}
          blurOnSubmit={!p.onSubmitEditing}
          style={[s.input, {textAlign: align, writingDirection: p.rtl ? 'rtl' : 'ltr'}]}
        />
        {p.onToggle && (
          <Pressable onPress={p.onToggle} hitSlop={10} style={s.toggle} accessibilityRole="button">
            <Txt style={{color: C.red, fontSize: 13, fontWeight: '600'}}>{p.toggleLabel}</Txt>
          </Pressable>
        )}
      </View>
      {!!p.error && (
        <Txt style={{color: ERR, fontSize: 12, marginTop: 5, textAlign: align}}>{p.error}</Txt>
      )}
    </View>
  );
}

export default function Auth({navigation, route}: any) {
  const {t, lang} = useI18n();
  const {signIn, signUp} = useAuth();
  const l = L[lang] || L.en;
  const rtl = lang === 'ar';
  const align = rtl ? 'right' : 'left';

  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [nm, setNm] = useState('');
  const [tel, setTel] = useState('');
  const [em, setEm] = useState('');
  const [pw, setPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errs, setErrs] = useState<Errs>({});
  const [serverErr, setServerErr] = useState('');
  const [segW, setSegW] = useState(0);

  const telRef = useRef<TextInput>(null);
  const emRef = useRef<TextInput>(null);
  const pwRef = useRef<TextInput>(null);

  const isUp = mode === 'up';
  const score = strength(pw);

  // Sliding thumb for the segmented switch
  const slide = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(slide, {
      toValue: isUp ? 1 : 0, duration: 220, easing: Easing.out(Easing.cubic), useNativeDriver: true,
    }).start();
  }, [isUp, slide]);
  const thumbW = segW > 0 ? (segW - 8) / 2 : 0;

  // One shake when validation or the server rejects the form
  const shake = useRef(new Animated.Value(0)).current;
  const runShake = () =>
    Animated.sequence([
      Animated.timing(shake, {toValue: 8, duration: 60, useNativeDriver: true}),
      Animated.timing(shake, {toValue: -8, duration: 60, useNativeDriver: true}),
      Animated.timing(shake, {toValue: 5, duration: 60, useNativeDriver: true}),
      Animated.timing(shake, {toValue: 0, duration: 60, useNativeDriver: true}),
    ]).start();

  const switchMode = (m: 'in' | 'up') => {
    if (m === mode) return;
    LayoutAnimation.configureNext(LayoutAnimation.create(200, 'easeInEaseOut', 'opacity'));
    setMode(m);
    setErrs({});
    setServerErr('');
  };

  const validate = () => {
    const e: Errs = {};
    if (isUp && nm.trim().length < 2) e.nm = l.eNm;
    if (isUp && tel.replace(/\D/g, '').length < 8) e.tel = l.eTel;
    if (!/^\S+@\S+\.\S+$/.test(em.trim())) e.em = l.eEm;
    if (!pw) e.pw = l.ePw0;
    else if (isUp && pw.length < 6) e.pw = l.ePw;
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (busy) return;
    setServerErr('');
    if (!validate()) return runShake();
    setBusy(true);
    const r = isUp ? await signUp(nm.trim(), em.trim(), tel.trim(), pw) : await signIn(em.trim(), pw);
    setBusy(false);
    if (!r.ok) {
      setServerErr(t(r.error));
      return runShake();
    }
    const to = route?.params?.redirect;
    if (to && to !== 'Booking') navigation.replace(to);
    else navigation.goBack();
  };

  const clear = (k: keyof Errs) => errs[k] && setErrs({...errs, [k]: undefined});

  return (
    <Screen>
      <KeyboardAvoidingView style={{flex: 1}} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{paddingBottom: 40}}
          showsVerticalScrollIndicator={false}>

          {/* Hero: the one bold element on the screen */}
          <View style={s.hero}>
            <View style={s.ringA} pointerEvents="none" />
            <View style={s.ringB} pointerEvents="none" />
            <Txt
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              style={{fontSize: 30, lineHeight: 38, fontWeight: '800', color: '#fff', textAlign: align, letterSpacing: -0.4}}>
              {t(isUp ? 'a_su' : 'a_li')}
            </Txt>
            <Txt style={{fontSize: 15, color: 'rgba(255,255,255,0.85)', marginTop: 8, lineHeight: 21, textAlign: align}}>
              {t('a_needd')}
            </Txt>
          </View>

          {/* Form card overlapping the hero */}
          <Animated.View style={[s.card, {transform: [{translateX: shake}]}]}>

            {/* Segmented switch with sliding thumb */}
            <View
              onLayout={e => setSegW(e.nativeEvent.layout.width)}
              style={[s.segment, {flexDirection: rtl ? 'row-reverse' : 'row'}]}>
              {thumbW > 0 && (
                <Animated.View
                  pointerEvents="none"
                  style={[s.thumb, {
                    width: thumbW,
                    [rtl ? 'right' : 'left']: 4,
                    transform: [{translateX: slide.interpolate({
                      inputRange: [0, 1], outputRange: [0, rtl ? -thumbW : thumbW],
                    })}],
                  }]}
                />
              )}
              {(['in', 'up'] as const).map(m => (
                <Pressable
                  key={m}
                  onPress={() => switchMode(m)}
                  accessibilityRole="tab"
                  accessibilityState={{selected: mode === m}}
                  style={s.segBtn}>
                  <Txt
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.75}
                    style={{fontSize: 14, lineHeight: 20, fontWeight: '700', textAlign: 'center',
                      color: mode === m ? C.red : MUTED}}>
                    {t(m === 'in' ? 'a_li' : 'a_su')}
                  </Txt>
                </Pressable>
              ))}
            </View>

            {/* Fields */}
            <View style={{gap: 16, marginTop: 22}}>
              {isUp && (
                <>
                  <InputRow
                    label={l.nm} value={nm} rtl={rtl} error={errs.nm} placeholder={l.phNm}
                    onChangeText={v => {setNm(v); clear('nm');}}
                    autoCapitalize="words" autoComplete="name" textContentType="name"
                    returnKeyType="next" onSubmitEditing={() => telRef.current?.focus()}
                  />
                  <InputRow
                    label={l.tel} value={tel} rtl={rtl} error={errs.tel} inputRef={telRef}
                    onChangeText={v => {setTel(v); clear('tel');}}
                    keyboardType="phone-pad" autoComplete="tel" textContentType="telephoneNumber"
                    returnKeyType="next" onSubmitEditing={() => emRef.current?.focus()}
                  />
                </>
              )}
              <InputRow
                label={t('a_em')} value={em} rtl={rtl} error={errs.em} inputRef={emRef}
                onChangeText={v => {setEm(v); clear('em');}}
                placeholder={l.phEm}
                keyboardType="email-address" autoCapitalize="none" autoComplete="email" textContentType="emailAddress"
                returnKeyType="next" onSubmitEditing={() => pwRef.current?.focus()}
              />
              <View>
                <InputRow
                  label={t('a_pw')} value={pw} rtl={rtl} error={errs.pw} inputRef={pwRef}
                  onChangeText={v => {setPw(v); clear('pw');}}
                  secure={!showPw} toggleLabel={showPw ? l.hide : l.show} onToggle={() => setShowPw(!showPw)}
                  autoCapitalize="none"
                  autoComplete={isUp ? 'password-new' : 'password'}
                  textContentType={isUp ? 'newPassword' : 'password'}
                  returnKeyType="go" onSubmitEditing={submit}
                />
                {isUp && pw.length > 0 && (
                  <View style={{marginTop: 10}} accessibilityLabel={`${l.strT}: ${l.str[score]}`}>
                    <View style={{flexDirection: rtl ? 'row-reverse' : 'row', gap: 5}}>
                      {[1, 2, 3, 4].map(i => (
                        <View key={i} style={[s.bar, {backgroundColor: i <= score ? STRENGTH[score] : STRENGTH[0]}]} />
                      ))}
                    </View>
                    <Txt style={{fontSize: 12, color: MUTED, marginTop: 6, textAlign: align}}>
                      {l.str[score]}{score > 0 && score < 4 ? ` · ${l.hint}` : ''}
                    </Txt>
                  </View>
                )}
              </View>
            </View>

            {/* Server error */}
            {!!serverErr && (
              <View style={s.banner} accessibilityLiveRegion="polite">
                <Txt style={{color: ERR, fontSize: 13, lineHeight: 18, textAlign: align}}>{serverErr}</Txt>
              </View>
            )}

            {/* Primary action */}
            <Pressable
              onPress={submit}
              disabled={busy}
              accessibilityRole="button"
              style={({pressed}) => [s.cta, {opacity: busy ? 0.7 : 1, transform: [{scale: pressed ? 0.98 : 1}]}]}>
              {busy
                ? <ActivityIndicator color="#fff" />
                : <Txt numberOfLines={1} adjustsFontSizeToFit style={{color: '#fff', fontSize: 16, lineHeight: 22, fontWeight: '700'}}>{t(isUp ? 'a_su' : 'a_li')}</Txt>}
            </Pressable>
          </Animated.View>

          {/* Mode switch link */}
          <Pressable onPress={() => switchMode(isUp ? 'in' : 'up')} style={{alignItems: 'center', paddingVertical: 22}}>
            <Txt style={{color: C.red, fontSize: 14, fontWeight: '600'}}>{t(isUp ? 'a_hasacc' : 'a_noacc')}</Txt>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const s = StyleSheet.create({
  hero: {
    backgroundColor: C.red, paddingHorizontal: 22, paddingTop: 34, paddingBottom: 64,
    borderBottomLeftRadius: 32, borderBottomRightRadius: 32, overflow: 'hidden',
  },
  ringA: {
    position: 'absolute', top: -60, right: -50, width: 190, height: 190, borderRadius: 95,
    borderWidth: 26, borderColor: 'rgba(255,255,255,0.10)',
  },
  ringB: {
    position: 'absolute', bottom: -70, left: -40, width: 150, height: 150, borderRadius: 75,
    borderWidth: 18, borderColor: 'rgba(255,255,255,0.07)',
  },
  card: {
    marginTop: -36, marginHorizontal: 16, backgroundColor: '#fff', borderRadius: 22, padding: 18,
    shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 18, shadowOffset: {width: 0, height: 8}, elevation: 6,
  },
  segment: {backgroundColor: SURFACE, borderRadius: 14, padding: 4},
  thumb: {
    position: 'absolute', top: 4, bottom: 4, backgroundColor: '#fff', borderRadius: 10,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: {width: 0, height: 1}, elevation: 2,
  },
  segBtn: {flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 10, paddingHorizontal: 6, minHeight: 44},
  inputWrap: {
    alignItems: 'center', backgroundColor: SURFACE, borderWidth: 1.5, borderColor: 'transparent',
    borderRadius: 12, paddingHorizontal: 14, minHeight: 52,
  },
  input: {flex: 1, fontSize: 16, color: INK, paddingVertical: 12},
  toggle: {paddingHorizontal: 4, paddingVertical: 6},
  bar: {flex: 1, height: 4, borderRadius: 2},
  banner: {marginTop: 16, backgroundColor: '#FDECEA', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 14},
  cta: {
    marginTop: 22, backgroundColor: C.red, borderRadius: 14, minHeight: 54,
    alignItems: 'center', justifyContent: 'center',
  },
});
