// Données de l'agence : zones, voitures (tarifs en TND/jour), avis
export const LOCS=["Agence Monastir (Ribat)","Aéroport Monastir Habib Bourguiba","Sousse","Mahdia","Hammamet","Aéroport Enfidha–Hammamet","Aéroport Tunis-Carthage","Livraison personnalisée"];
export const CARS=[
{n:"Kia Picanto",c:"city",a:true,s:4,b:1,p:75,ok:true},{n:"Renault Clio 5",c:"city",a:false,s:5,b:2,p:85,ok:true},{n:"Peugeot 208",c:"city",a:true,s:5,b:2,p:95,ok:true},
{n:"Dacia Duster",c:"suv",a:false,s:5,b:4,p:140,ok:true},{n:"Hyundai Tucson",c:"suv",a:true,s:5,b:5,p:190,ok:true},
{n:"Citroën Berlingo",c:"family",a:false,s:7,b:5,p:130,ok:true},{n:"Kia Carnival",c:"family",a:true,s:7,b:6,p:240,ok:false},{n:"Renault Symbol",c:"long",a:false,s:5,b:3,p:70,ok:true}
].map(c=>({...c,id:c.n.toLowerCase().replace(/[^a-z0-9]+/g,'-'),w:c.n.replace(/ 5$/,'').replace(/ /g,'_')}));

export const HERO_IDS=['peugeot-208','dacia-duster','hyundai-tucson','citro-n-berlingo'];
// Avis Google affichés sur l'accueil
export const REVIEWS:{n:string;m:any;w:any;t:string;nw?:boolean;stars?:number}[]=[
{n:'Blii Mouayed',m:{fr:'2 avis · 1 photo',en:'2 reviews · 1 photo'},w:{fr:'Il y a 5 mois',en:'5 months ago'},t:'Professional team, smooth paperwork, and the vehicle was in great condition. Made our Tunisian road trip hassle-free.'},
{n:'Habli Siwar',m:{fr:'1 avis',en:'1 review'},w:{fr:'Il y a 2 semaines',en:'2 weeks ago'},t:'it was a great experience and an excellent staff i recommend the makhlouf rent car it is the top agency',nw:true}];

// Annonces affichées sur l'accueil. cta : écran à ouvrir ('Booking' | 'Fleet' | 'Delivery' | 'fb')
export const POSTS=[
{id:'p1',tag:{fr:'Nouveau',en:'New',ar:'جديد'},cta:'Booking',
 t:{fr:'Réservez et payez dans l\'application',en:'Book and pay in the app',ar:'احجز وادفع داخل التطبيق'},
 d:{fr:'Choisissez votre voiture, vos dates et payez par carte Visa ou Mastercard, ou à l\'agence.',en:'Pick your car and dates, then pay by Visa or Mastercard, or at the agency.',ar:'اختر سيارتك والتواريخ ثم ادفع ببطاقة فيزا أو ماستركارد أو في الوكالة.'}},
{id:'p2',tag:{fr:'Offre',en:'Offer',ar:'عرض'},cta:'Fleet',
 t:{fr:'Jusqu\'à −25% sur les longues durées',en:'Up to −25% on long rentals',ar:'خصم يصل إلى 25% للمدد الطويلة'},
 d:{fr:'−15% dès 7 jours de location et −25% dès 30 jours, appliqués automatiquement au calcul du prix.',en:'−15% from 7 days and −25% from 30 days, applied automatically to your price.',ar:'خصم 15% ابتداءً من 7 أيام و25% ابتداءً من 30 يومًا، يُطبَّق تلقائيًا على السعر.'}},
{id:'p3',tag:{fr:'Service',en:'Service',ar:'خدمة'},cta:'Delivery',
 t:{fr:'Livraison 24h/24 aux aéroports',en:'24/7 airport delivery',ar:'توصيل على مدار الساعة للمطارات'},
 d:{fr:'Monastir, Enfidha–Hammamet, Tunis-Carthage, Sousse, Mahdia et Hammamet : nous livrons et récupérons la voiture.',en:'Monastir, Enfidha–Hammamet, Tunis-Carthage, Sousse, Mahdia and Hammamet: we deliver and collect the car.',ar:'المنستير، النفيضة–الحمامات، تونس قرطاج، سوسة، المهدية والحمامات: نوصّل السيارة ونستلمها.'}},
{id:'p4',tag:{fr:'Communauté',en:'Community',ar:'المجتمع'},cta:'fb',
 t:{fr:'Suivez-nous sur Facebook',en:'Follow us on Facebook',ar:'تابعونا على فيسبوك'},
 d:{fr:'Retrouvez nos nouveautés et nos annonces sur notre page Facebook.',en:'Find our news and announcements on our Facebook page.',ar:'تابعوا جديدنا وإعلاناتنا على صفحتنا في فيسبوك.'}}];
