// ─────────────────────────────────────────────────────────────────────────────
// Paiement en ligne. MODE DÉMO : aucun argent n'est débité.
// Pour accepter de vrais paiements, remplacez payByCard() par un fournisseur :
//   • Stripe (@stripe/stripe-react-native, nécessite un build EAS, pas Expo Go) ou
//   • une passerelle tunisienne (Konnect, Paymee, ClickToPay) via leur page de paiement hébergée.
// Dans les deux cas : créer le paiement côté serveur (clé secrète jamais dans l'app) et
// laisser le fournisseur collecter la carte (champs sécurisés / page hébergée, 3D Secure).
// ─────────────────────────────────────────────────────────────────────────────
export const DEMO_MODE=true;
export type Brand='visa'|'mastercard'|null;
export type PayResult={ok:boolean;id?:string;error?:string};

export const digits=(s:string)=>s.replace(/\D/g,'');
export const fmtCard=(s:string)=>digits(s).slice(0,16).replace(/(.{4})/g,'$1 ').trim();
export const fmtExp=(s:string)=>{const d=digits(s).slice(0,4);return d.length>2?d.slice(0,2)+'/'+d.slice(2):d};
export function brandOf(n:string):Brand{
  const d=digits(n);
  if(/^4/.test(d))return 'visa';
  if(/^(5[1-5]|2(2[2-9][1-9]|2[3-9]\d|[3-6]\d\d|7[01]\d|720))/.test(d))return 'mastercard';
  return null;
}
export function luhn(n:string){
  const d=digits(n);if(d.length<13)return false;let sum=0,alt=false;
  for(let i=d.length-1;i>=0;i--){let x=+d[i];if(alt){x*=2;if(x>9)x-=9}sum+=x;alt=!alt}
  return sum%10===0;
}
export const validCard=(n:string)=>!!brandOf(n)&&digits(n).length===16&&luhn(n);
export function validExp(e:string){
  const m=/^(\d{2})\/(\d{2})$/.exec(e);if(!m)return false;const mo=+m[1],y=2000+ +m[2];
  if(mo<1||mo>12)return false;const now=new Date();
  return y>now.getFullYear()||(y===now.getFullYear()&&mo>=now.getMonth()+1);
}
export const validCvc=(c:string)=>/^\d{3}$/.test(c);

export async function payByCard(amount:number,card:{number:string;exp:string;cvc:string;name:string}):Promise<PayResult>{
  await new Promise(r=>setTimeout(r,1800));
  if(digits(card.number)==='4000000000000002')return {ok:false,error:'declined'}; // carte de test refusée
  return {ok:true,id:'demo_'+Math.random().toString(36).slice(2,10)};
}
