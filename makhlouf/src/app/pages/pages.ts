import {Component,signal,computed,effect,input,Input,OnDestroy,ViewChild,ElementRef} from '@angular/core';
import {RouterLink} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {HERO_IDS,REVIEWS} from '../media';
import {Ic,CarArt,Rv,I18n,Book,Media,Filter,CARS,LOCS,S,ver} from '../core';
const LOCOPT=`@for(l of locs;track l){<option>{{l}}</option>}`;
// Brand logos shown in the home page strip. Files live in public/brands/<file>.png (Angular 18+).
// On older projects put them in src/assets/brands/ and set BRAND_DIR to 'assets/brands/'.
const BRAND_DIRS=['brands/','/brands/','assets/brands/','/assets/brands/'],BRAND_EXT=['png','svg','webp','jpg','jpeg'],BRAND_LIST=BRAND_DIRS.flatMap(d=>BRAND_EXT.map(x=>[d,x]));
const BRANDS=[{f:'renault',n:'Renault'},{f:'citroen',n:'Citroën'},{f:'cupra',n:'Cupra'},{f:'peugeot',n:'Peugeot'},{f:'dacia',n:'Dacia'},{f:'volkswagen',n:'Volkswagen'}];
const MAP=`<iframe loading="lazy" title="map" [src]="i.map()"></iframe>`;

@Component({selector:'car-card',standalone:true,imports:[RouterLink,CarArt,Ic],template:`
<a class="card cc" [routerLink]="['/vehicules',c.id]"><div class="ph"><span class="badge" [class.n]="!c.ok">{{i.t(c.ok?'av1':'av0')}}</span><car-art [t]="c.c"/>
@if(md.img(c.id)){<img class="pic" [src]="md.pic(c.id,960)" [alt]="c.n" referrerpolicy="no-referrer" (load)="md.ok($event)" (error)="md.er($event,c.id)">}
<div class="hov"><span>{{i.t('det')}} <ic n="arrow"/></span></div></div>
<div class="bd2"><div class="row"><b>{{c.n}}</b><span class="tag">{{i.t(c.c)}}</span></div>
<div class="sp2"><span><ic n="gear"/>{{c.a?i.t('au'):i.t('ma')}}</span><span><ic n="users"/>{{c.s}}</span><span><ic n="bag"/>{{c.b}}</span></div>
<div class="price">{{c.p}} TND<small> {{i.t('jr')}}</small></div></div></a>`})
export class CarCard{@Input() c:any;constructor(public i:I18n,public md:Media){}}

@Component({selector:'filter-panel',standalone:true,imports:[FormsModule,Ic],template:`
<div class="pnl" [class.ov]="dates">
@if(dates){<div class="bar2"><span class="eb">{{i.t('ro')}}</span><div class="fi4"><label class="f">{{i.t('pu')}}<select [(ngModel)]="b.pl">${LOCOPT}</select></label>
<label class="f">{{i.t('dr')}}<select [(ngModel)]="b.dl">${LOCOPT}</select></label>
<label class="f">{{i.t('d1')}}<input type="datetime-local" [(ngModel)]="b.d1"></label><label class="f">{{i.t('d2')}}<input type="datetime-local" [(ngModel)]="b.d2"></label></div></div>}
<div class="frow"><div class="sr"><ic n="search"/><input [placeholder]="i.t('sr')" [(ngModel)]="f.q"></div>
<div class="seg"><button [class.on]="f.tr()==''" (click)="f.tr.set('')">{{i.t('all')}}</button><button [class.on]="f.tr()=='a'" (click)="f.tr.set('a')">{{i.t('au')}}</button><button [class.on]="f.tr()=='m'" (click)="f.tr.set('m')">{{i.t('ma')}}</button></div>
<div class="seg"><button [class.on]="f.seats()=='0'" (click)="f.seats.set('0')">{{i.t('seats')}}</button><button [class.on]="f.seats()=='5'" (click)="f.seats.set('5')">5+</button><button [class.on]="f.seats()=='7'" (click)="f.seats.set('7')">7</button></div>
<select class="srt" [(ngModel)]="f.sort"><option value="a">{{i.t('pa')}}</option><option value="d">{{i.t('pd')}}</option></select>
<div class="seg"><button [class.on]="f.view()=='grid'" (click)="f.view.set('grid')" aria-label="grid"><ic n="grid"/></button><button [class.on]="f.view()=='list'" (click)="f.view.set('list')" aria-label="list"><ic n="rows"/></button></div></div>
<div class="pills"><button [class.on]="f.cat()==''" (click)="f.cat.set('')">{{i.t('catall')}}</button>@for(c of cats;track c){<button [class.on]="f.cat()==c" (click)="f.cat.set(c)">{{i.t(c)}}</button>}</div>
<div class="frow2"><label>{{i.t('mx')}}: <b>{{f.max()}} TND</b><input type="range" [min]="i.S.minP" [max]="i.S.maxP" step="10" [(ngModel)]="f.max"></label>
<label class="sw"><input type="checkbox" [(ngModel)]="f.onlyOk"><span></span>{{i.t('okl')}}</label>
<span class="mut cn">@for(k of [f.list().length];track k){<b class="cnt">{{k}}</b>} {{i.t('res')}}</span></div>
@if(f.chips().length){<div class="act"><span class="mut">{{i.t('act')}}</span>@for(ch of f.chips();track ch.k){<button class="chip" (click)="f.clear(ch.k)">{{i.t(ch.l)}} <ic n="x"/></button>}<button class="btn o" style="padding:5px 12px;font-size:.8rem" (click)="f.reset()">{{i.t('reset')}}</button></div>}
</div>`})
export class FilterPanel{@Input() dates=false;cats=S.cats;locs=LOCS;constructor(public i:I18n,public f:Filter,public b:Book){}}

@Component({standalone:true,imports:[RouterLink,Ic,CarCard,FilterPanel,Rv],template:`
<section class="fs" [class.paused]="pause" (mouseenter)="pause=true" (mouseleave)="pause=false">
@for(s of slides();track s.c.id){<div class="sl" [class.on]="s.c.id==cur().id">@if(md.img(s.c.id)){<img class="bg" [src]="md.pic(s.c.id,1920)" alt="" referrerpolicy="no-referrer" (error)="md.er($event,s.c.id)">}</div>}
<div class="shade"></div>
<div class="w fs-in"><div class="tx" #tx>@for(k of [cur().id];track k){<div class="txi"><span class="eb">{{i.t(cur().c)}} · <span class="dot" [class.n]="!cur().ok"></span> {{i.t(cur().ok?'av1':'av0')}}</span>
<h1 class="nm">{{cur().n}}</h1>
<div class="chips2"><span><ic n="gear"/>{{cur().a?i.t('au'):i.t('ma')}}</span><span><ic n="users"/>{{cur().s}} {{i.t('pl')}}</span><span><ic n="bag"/>{{cur().b}} {{i.t('bg')}}</span><span><ic n="check"/>{{i.t('ac')}}</span></div>
<p class="ds">{{cur().d?.[i.lang()]||i.t('d_'+cur().c)}}</p>
<div class="pr2"><b>{{cur().p}}</b> TND<small> {{i.t('jr')}}</small></div>
<div class="acts"><a class="btn wh" [routerLink]="['/vehicules',cur().id]">{{i.t('det')}}</a><a class="btn gl" routerLink="/reservation" (click)="b.car.set(cur().n)">{{i.t('hrv')}}<ic n="arrow"/></a></div></div>}</div>
<div class="ths">@for(s of slides();track s.c.id;let n=$index){<button class="th" [class.on]="n==idx()" (click)="idx.set(n)">@if(md.img(s.c.id)){<img [src]="md.pic(s.c.id,250)" alt="" referrerpolicy="no-referrer">}<span><small>0{{n+1}}</small>{{s.c.n}}</span>@if(n==idx()){<i class="tp"></i>}</button>}</div></div></section>
<section class="sec" style="padding-top:0"><div class="w"><filter-panel [dates]="true"/></div></section>
<div class="bst" (mouseenter)="bp=true" (mouseleave)="bp=false" role="img" [attr.aria-label]="brandNames"><div class="bt" [style.animation-play-state]="bp?'paused':'running'">@for(n of copies;track n){@for(b of brands;track b.f){<img [src]="u(b.f)" alt="" draggable="false" (error)="er($event,b.f)" (load)="ok($event)">}}</div></div>
<section class="sec" style="padding-top:0"><div class="w"><div class="head" rv><div><span class="eb">{{i.t('feat')}}</span><h2>{{i.t('filt')}}</h2><p class="mut">{{i.t('filtd')}}</p></div><a class="btn o" routerLink="/vehicules">{{i.t('allc')}}<ic n="arrow"/></a></div>
<div class="grid" [class.list]="f.view()=='list'">@for(c of f.list();track c.id;let n=$index){<car-card [c]="c" [style.animation-delay]="n*70+'ms'"/>}@empty{<p class="mut">{{i.t('none')}}</p>}</div></div></section>
<section class="sec dk"><div class="w"><div rv><span class="eb">{{i.t('sv')}}</span><h2 style="font-size:2.2rem;max-width:14em">{{i.t('why')}}</h2></div>
<div class="tiles">@for(t of tiles;track t.k;let n=$index){<div class="tile" rv [style.transition-delay]="n*90+'ms'"><span class="bn">0{{t.k}}</span><ic [n]="t.ic"/><h3>{{i.t('s'+t.k)}}</h3><p>{{i.t('s'+t.k+'d')}}</p></div>}</div></div></section>
<div class="mq" aria-hidden="true"><div class="mqi">@for(n of [0,1];track n){@for(l of locs;track l){<span><ic [n]="l.startsWith('Aéro')?'plane':'pin'"/>{{l}}</span>}}</div></div>
<section class="sec"><div class="w"><div class="head" rv><div><span class="eb">{{i.t('rv')}}</span><h2>{{i.t('rvt')}}</h2></div>
<div class="row"><button class="ar dk" (click)="nx(-1)" [attr.aria-label]="i.t('prev')"><span class="flip"><ic n="arrow"/></span></button><button class="ar dk" (click)="nx(1)" [attr.aria-label]="i.t('next')"><ic n="arrow"/></button></div></div>
<div class="trk" #t (mouseenter)="rp=true" (mouseleave)="rp=false"><div class="ink rs" rv><div class="stars"><ic n="star"/><ic n="star"/><ic n="star"/><ic n="star"/><ic n="star"/></div><p style="margin-top:8px"><b style="font-size:2.6rem">{{i.S.rating}}</b> / 5 · {{i.S.rc}} {{i.t('g')}}</p><p class="mut">{{i.t('rvd')}}</p><br>
<a class="btn wh" target="_blank" rel="noopener" [href]="i.S.gUrl">{{i.t('rvl')}}</a></div>
@for(r of rv;track r.n){<div class="card rc" rv><div class="row"><div class="av">{{r.n[0]}}</div><div style="flex:1"><b>{{r.n}}</b><div class="mut sm">{{r.m[i.lang()]||r.m.fr}}</div></div>@if(r.nw){<span class="tag">{{i.t('nw')}}</span>}</div>
@if(r.stars){<div class="stars" style="margin-top:10px"><ic n="star"/><ic n="star"/><ic n="star"/><ic n="star"/><ic n="star"/></div>}
<p class="rt">{{r.t}}</p><div class="mut sm">{{i.t('gv')}} · {{r.w[i.lang()]||r.w.fr}}</div></div>}</div></div></section>
<section class="sec" style="padding-top:0"><div class="w"><div class="cta" rv [style.backgroundImage]="ctaBg()"><h2>{{i.t('cta')}}</h2><a class="btn k" routerLink="/reservation">{{i.t('n4')}}<ic n="arrow"/></a></div></div></section>`,styles:[`
.bst{overflow:hidden;direction:ltr;padding:30px 0}
.bt{display:flex;align-items:center;width:max-content;animation:bst 40s linear infinite;will-change:transform}
.bst:hover .bt{animation-play-state:paused}
.bt img{flex:none;width:110px;height:48px;object-fit:contain;margin-right:48px;user-select:none}
@keyframes bst{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.bt{animation:none}}
`]})
export class Home implements OnDestroy{locs=LOCS;brands=BRANDS;copies=[0,1,2,3];static w=0;bp=false;brandNames=BRANDS.map(b=>b.n).join(', ');rv=REVIEWS;pause=false;rp=false;idx=signal(0);
slides=computed(()=>{ver();const a=HERO_IDS.map(id=>CARS.find(c=>c.id==id)).filter(Boolean).map(c=>({c:c!}));return a.length?a:[{c:CARS[0]}]});cur=computed(()=>this.slides()[this.idx()%this.slides().length].c);
tiles=[{k:1,ic:'clock'},{k:2,ic:'plane'},{k:3,ic:'cal'},{k:4,ic:'file'}];
@ViewChild('t') t!:ElementRef<HTMLElement>;t1:any;t2:any;
constructor(public i:I18n,public b:Book,public md:Media,public f:Filter){this.t1=setInterval(()=>{if(!this.pause)this.idx.set((this.idx()+1)%this.slides().length)},6500);this.t2=setInterval(()=>{if(!this.rp)this.nx(1)},6000)}
ctaBg(){const u=S.cta||this.md.pic('dacia-duster',1400);return 'linear-gradient(#d4161de8,#d4161dcc)'+(u?',url("'+u+'")':'')}
nx(d:number){const e=this.t?.nativeElement;if(!e)return;if(d>0&&e.scrollLeft+e.clientWidth>=e.scrollWidth-6)e.scrollTo({left:0,behavior:'smooth'});else e.scrollBy({left:d*e.clientWidth*.8,behavior:'smooth'})}
u(f:string){const [d,x]=BRAND_LIST[Home.w];return d+f+'.'+x}
er(e:Event,f:string){const t=e.target as HTMLImageElement,k=(t.dataset['k']!==undefined?+t.dataset['k']:0)+1;if(k>=BRAND_LIST.length)return;t.dataset['k']=''+k;const [d,x]=BRAND_LIST[k];t.src=d+f+'.'+x}
ok(e:Event){const k=(e.target as HTMLImageElement).dataset['k'];if(k!==undefined)Home.w=+k}
ngOnDestroy(){clearInterval(this.t1);clearInterval(this.t2)}}

@Component({standalone:true,imports:[RouterLink,CarCard,FilterPanel],template:`
<div class="pg"><div class="w"><div class="crumb"><a routerLink="/">{{i.t('home')}}</a> › {{i.t('n1')}}</div><h1 style="font-size:2.6rem">{{i.t('avt')}}</h1><p class="mut" style="max-width:40em">{{i.t('avd')}}</p></div></div>
<section class="sec"><div class="w"><filter-panel/><div class="grid" style="margin-top:30px" [class.list]="f.view()=='list'">@for(c of f.list();track c.id;let n=$index){<car-card [c]="c" [style.animation-delay]="n*70+'ms'"/>}@empty{<p class="mut">{{i.t('none')}}</p>}</div></div></section>`})
export class Fleet{constructor(public i:I18n,public f:Filter){}}

@Component({standalone:true,imports:[RouterLink,FormsModule,Ic,CarArt,CarCard],template:`
@if(car(); as c){<section class="sec"><div class="w"><div class="crumb"><a routerLink="/">{{i.t('home')}}</a> › <a routerLink="/vehicules">{{i.t('n1')}}</a> › {{c.n}}</div>
<div class="dt"><div><div class="big ph"><car-art [t]="c.c"/>@if(md.img(c.id)){<img class="pic" [src]="md.pic(c.id,1280)" [alt]="c.n" referrerpolicy="no-referrer" (load)="md.ok($event)" (error)="md.er($event,c.id)">}</div>
@if(md.txt(c.id)){<div class="card" style="margin-top:16px"><b>{{i.t('abm')}}</b><p class="mut sm" style="margin-top:6px">{{md.txt(c.id)}}</p>@if(!c.ab){<p class="mut sm"><i>{{i.t('src')}}</i></p>}</div>}</div>
<div><span class="tag">{{i.t(c.c)}}</span> <span class="tag" [style.color]="c.ok?'#166534':'#991b1b'">{{i.t(c.ok?'av1':'av0')}}</span>
<h1 style="font-size:2.4rem;margin:10px 0">{{c.n}}</h1><div class="price" style="font-size:1.9rem">{{c.p}} TND<small> {{i.t('jr')}}</small></div>
<p class="mut" style="margin-top:8px">{{c.d?.[i.lang()]||i.t('d_'+c.c)}}</p>
<div class="specs"><div><span>{{i.t('tr')}}</span>{{c.a?i.t('au'):i.t('ma')}}</div><div><span>{{i.t('st')}}</span>{{c.s}}</div><div><span>{{i.t('lg')}}</span>{{c.b}}</div><div><span>{{i.t('ac')}}</span>{{c.ac===false?'—':i.t('yes')}}</div>@if(c.fuel){<div><span>{{i.t('fuel')}}</span>{{c.fuel}}</div>}@if(c.yr){<div><span>{{i.t('yr')}}</span>{{c.yr}}</div>}</div>
<div class="fi"><label class="f">{{i.t('pu')}}<select [(ngModel)]="b.pl">${LOCOPT}</select></label><label class="f">{{i.t('dr')}}<select [(ngModel)]="b.dl">${LOCOPT}</select></label>
<label class="f">{{i.t('d1')}}<input type="datetime-local" [(ngModel)]="b.d1"></label><label class="f">{{i.t('d2')}}<input type="datetime-local" [(ngModel)]="b.d2"></label></div>
<div class="fi"><label class="chk"><input type="checkbox" [(ngModel)]="b.o1">{{i.t('o1')}}</label><label class="chk"><input type="checkbox" [(ngModel)]="b.o2">{{i.t('o2')}}</label><label class="chk"><input type="checkbox" [(ngModel)]="b.o3">{{i.t('o3')}}</label></div>
<div class="total">{{i.t('est')}}: <b>{{b.days()>0?b.total()+' TND':'—'}}</b><div class="spec">{{b.days()>0?b.days()+' '+i.t('dd')+' × '+b.base()+' TND'+(b.disc()?' (−'+b.disc()*100+'% '+i.t('rem')+')':''):i.t('sel')}}</div></div>
<a class="btn g" target="_blank" rel="noopener" [href]="b.wa()"><ic n="chat"/>{{i.t('wa')}}</a> <a class="btn o" [href]="'tel:'+i.S.phone"><ic n="phone"/>{{i.t('call')}}</a>
<div class="note"><div><b>{{i.t('dv')}}</b>{{i.t('dvd')}}</div><div><b>{{i.t('cd')}}</b>{{i.t('cdd')}}</div></div></div></div>
<br><h2>{{i.t('more')}}</h2><br><div class="grid">@for(o of more();track o.id;let n=$index){<car-card [c]="o" [style.animation-delay]="n*70+'ms'"/>}</div></div></section>}`})
export class Detail{id=input<string>();car=computed(()=>{ver();return CARS.find(c=>c.id==this.id())});more=computed(()=>{ver();return CARS.filter(c=>c.id!=this.id()).slice(0,4)});locs=LOCS;
constructor(public i:I18n,public b:Book,public md:Media){effect(()=>{const c=this.car();if(c)b.car.set(c.n)})}}

@Component({standalone:true,imports:[Ic,RouterLink],template:`
<div class="pg"><div class="w"><div class="crumb"><a routerLink="/">{{i.t('home')}}</a> › {{i.t('n2')}}</div><h1 style="font-size:2.6rem">{{i.t('dl')}}</h1><p class="mut">{{i.t('dld')}}</p></div></div>
<section class="sec"><div class="w two"><div class="list">@for(l of locs;track l){<div><ic [n]="l.startsWith('Aéro')?'plane':'pin'"/><p><b>{{l}}</b></p></div>}</div>
<div class="ink" style="align-self:start"><h2>{{i.t('cta')}}</h2><p class="mut">{{i.t('dld')}}</p><br><a class="btn wh" routerLink="/reservation">{{i.t('n4')}}<ic n="arrow"/></a></div></div></section>`})
export class Delivery{locs=LOCS;constructor(public i:I18n){}}

@Component({standalone:true,imports:[Ic,RouterLink],template:`
<div class="pg"><div class="w"><div class="crumb"><a routerLink="/">{{i.t('home')}}</a> › {{i.t('n3')}}</div><h1 style="font-size:2.6rem">{{i.t('abt')}}</h1><p class="mut" style="max-width:40em">{{i.t('ab')}}</p></div></div>
<section class="sec"><div class="w two"><div><h2>{{i.t('abv')}}</h2><div class="list"><div><span class="n">01</span><p><b>{{i.t('s1')}}</b><span class="mut">{{i.t('s1d')}}</span></p></div>
<div><span class="n">02</span><p><b>{{i.t('s2')}}</b><span class="mut">{{i.t('s2d')}}</span></p></div><div><span class="n">03</span><p><b>{{i.t('s4')}}</b><span class="mut">{{i.t('s4d')}}</span></p></div></div></div>
<div><div class="card"><b>{{i.t('req')}}</b><p class="mut">{{i.t('reqd')}}</p></div><br><p class="mut"><ic n="clock"/> {{i.t('hrs')}}</p><p class="mut"><ic n="pin"/> {{i.S.addr}}</p><br>${MAP}</div></div></section>`})
export class About{constructor(public i:I18n){}}

@Component({standalone:true,imports:[Ic,FormsModule,RouterLink],template:`
<div class="pg"><div class="w"><div class="crumb"><a routerLink="/">{{i.t('home')}}</a> › {{i.t('n5')}}</div><h1 style="font-size:2.6rem">{{i.t('ct')}}</h1><p class="mut">{{i.t('ctd')}}</p></div></div>
<section class="sec"><div class="w two"><div><div class="fi"><label class="f">{{i.t('nm')}}<input [(ngModel)]="nm"></label><label class="f">{{i.t('tel')}}<input type="tel" [(ngModel)]="tel"></label></div>
<label class="f">{{i.t('msg')}}<textarea rows="5" [(ngModel)]="msg"></textarea></label><br>
<a class="btn g" target="_blank" rel="noopener" [href]="wa()"><ic n="chat"/>{{i.t('send')}}</a></div>
<div><div class="ink"><p><ic n="phone"/> <a [href]="'tel:'+i.S.phone">{{i.S.phoneFull}}</a></p><br><p><ic n="pin"/> {{i.t('adr')}}: {{i.S.addr}}</p><br><p><ic n="clock"/> {{i.t('hrs')}}</p><br>@if(i.S.fb){<p><a target="_blank" rel="noopener" [href]="i.S.fb">Facebook</a></p>}@if(i.S.ig){<br><p><a target="_blank" rel="noopener" [href]="i.S.ig">Instagram</a></p>}@if(i.S.email){<br><p><a [href]="'mailto:'+i.S.email">{{i.S.email}}</a></p>}</div><br>${MAP}</div></div></section>`})
export class Contact{nm=signal('');tel=signal('');msg=signal('');
wa=computed(()=>"https://wa.me/"+S.wa+"?text="+encodeURIComponent(`${this.msg()}\n${this.nm()} ${this.tel()}`));constructor(public i:I18n){}}

@Component({standalone:true,imports:[FormsModule,Ic,RouterLink],template:`
<div class="pg"><div class="w"><div class="crumb"><a routerLink="/">{{i.t('home')}}</a> › {{i.t('n4')}}</div><h1 style="font-size:2.6rem">{{i.t('n4')}}</h1></div></div>
<section class="sec"><div class="w" style="max-width:780px">
<div class="fi"><label class="f">{{i.t('car')}}<select [(ngModel)]="b.car">@for(c of cars;track c.id){<option>{{c.n}}</option>}</select></label>
<label class="f">{{i.t('pu')}}<select [(ngModel)]="b.pl">${LOCOPT}</select></label><label class="f">{{i.t('dr')}}<select [(ngModel)]="b.dl">${LOCOPT}</select></label></div>
<div class="fi"><label class="f">{{i.t('d1')}}<input type="datetime-local" [(ngModel)]="b.d1"></label><label class="f">{{i.t('d2')}}<input type="datetime-local" [(ngModel)]="b.d2"></label></div>
<div class="fi"><label class="f">{{i.t('nm')}}<input [(ngModel)]="b.nm"></label><label class="f">{{i.t('tel')}}<input type="tel" [(ngModel)]="b.tel"></label></div>
<div class="fi"><label class="chk"><input type="checkbox" [(ngModel)]="b.o1">{{i.t('o1')}}</label><label class="chk"><input type="checkbox" [(ngModel)]="b.o2">{{i.t('o2')}}</label><label class="chk"><input type="checkbox" [(ngModel)]="b.o3">{{i.t('o3')}}</label></div>
<div class="total">{{i.t('est')}}: <b>{{b.days()>0?b.total()+' TND':'—'}}</b><div class="spec">{{b.days()>0?b.days()+' '+i.t('dd')+' × '+b.base()+' TND'+(b.disc()?' (−'+b.disc()*100+'% '+i.t('rem')+')':''):i.t('sel')}}</div></div>
<a class="btn g" target="_blank" rel="noopener" [href]="b.wa()"><ic n="chat"/>{{i.t('wa')}}</a> <a class="btn o" [href]="'tel:'+i.S.phone"><ic n="phone"/>{{i.t('call')}}</a></div></section>`})
export class Booking{locs=LOCS;cars=CARS;constructor(public i:I18n,public b:Book){}}
