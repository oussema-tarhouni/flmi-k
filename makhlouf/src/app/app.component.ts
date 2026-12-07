import {Component,signal,inject,effect,HostListener} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {Router,NavigationEnd,RouterOutlet,RouterLink,RouterLinkActive} from '@angular/router';
import {filter,map} from 'rxjs';
import {Ic,I18n,LOCS} from './core';
@Component({selector:'app-root',standalone:true,imports:[RouterOutlet,RouterLink,RouterLinkActive,Ic],template:`
@if(show()&&!adm()){<div class="ld" [class.out]="out()"><img [src]="i.S.logo" alt="Makhlouf Rent a Car"></div>}
@if(!adm()){<nav [class.tr]="home()&&!sc()&&!open()" [class.open]="open()"><div class="w"><a routerLink="/" class="sp"><img [src]="i.S.logo" alt="Makhlouf Rent a Car"></a>
<div class="lk" id="menu" (click)="open.set(false)"><a class="l" routerLink="/" routerLinkActive="on" [routerLinkActiveOptions]="{exact:true}">{{i.t('home')}}</a>
<a class="l" routerLink="/vehicules" routerLinkActive="on">{{i.t('n1')}}</a><a class="l" routerLink="/livraison" routerLinkActive="on">{{i.t('n2')}}</a>
<a class="l" routerLink="/a-propos" routerLinkActive="on">{{i.t('n3')}}</a><a class="l" routerLink="/contact" routerLinkActive="on">{{i.t('n5')}}</a><a class="btn mb" routerLink="/reservation">{{i.t('n4')}}</a></div>
<select class="lang" [value]="i.lang()" (change)="i.lang.set($any($event.target).value)"><option value="fr">FR</option><option value="en">EN</option><option value="ar">AR</option></select>
<button class="fsb" (click)="full()" aria-label="Fullscreen"><ic n="expand"/></button>
<a class="tel" [href]="'tel:'+i.S.phone"><ic n="phone"/><span>{{i.S.phoneShow}}</span></a>
<a class="btn nb" routerLink="/reservation">{{i.t('n4')}}</a>
<button class="bg2" (click)="open.set(!open())" aria-label="Menu" [attr.aria-expanded]="open()" aria-controls="menu"><ic [n]="open()?'x':'menu'"/></button></div></nav>}
<main [class.pad]="!home()&&!adm()"><router-outlet/></main>
@if(!adm()){<footer><div class="w"><div class="fg"><div><img class="logo" [src]="i.S.logo" alt="Makhlouf"><p>{{i.t('ftd')}}</p></div>
<div><h4>{{i.t('ft1')}}</h4><a routerLink="/vehicules">{{i.t('n1')}}</a><a routerLink="/livraison">{{i.t('n2')}}</a><a routerLink="/a-propos">{{i.t('n3')}}</a><a routerLink="/contact">{{i.t('n5')}}</a></div>
<div><h4>{{i.t('ft2')}}</h4>@for(l of locs.slice(0,6);track l){<p>{{l}}</p>}</div>
<div><h4>{{i.t('ft3')}}</h4><a [href]="'tel:'+i.S.phone">{{i.S.phoneFull}}</a><a target="_blank" rel="noopener" [href]="'https://wa.me/'+i.S.wa">WhatsApp</a>@if(i.S.fb){<a target="_blank" rel="noopener" [href]="i.S.fb">Facebook</a>}@if(i.S.ig){<a target="_blank" rel="noopener" [href]="i.S.ig">Instagram</a>}@if(i.S.email){<a [href]="'mailto:'+i.S.email">{{i.S.email}}</a>}<p>{{i.S.addr}}</p><p>{{i.t('hrs')}}</p></div></div>
<div class="cp">{{i.S.copy}} · <a routerLink="/admin">Admin</a></div></div></footer>}
@if(!adm()){<a class="btn g fab" target="_blank" rel="noopener" [href]="'https://wa.me/'+i.S.wa"><ic n="chat"/>WhatsApp</a>}`})
export class AppComponent{r=inject(Router);locs=LOCS;show=signal(true);out=signal(false);sc=signal(false);open=signal(false);
url=toSignal(this.r.events.pipe(filter(e=>e instanceof NavigationEnd),map(()=>this.r.url)),{initialValue:this.r.url});
adm=()=>this.url().startsWith('/admin');home=()=>this.url()=='/'||this.url()=='';
@HostListener('window:scroll')s(){this.sc.set(scrollY>40)}
full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}
@HostListener('document:keydown.escape')esc(){this.open.set(false)}
@HostListener('window:resize')rs(){if(innerWidth>900)this.open.set(false)}
constructor(public i:I18n){
setTimeout(()=>this.out.set(true),1600);setTimeout(()=>this.show.set(false),2300);
this.r.events.pipe(filter(e=>e instanceof NavigationEnd)).subscribe(()=>this.open.set(false));
effect(()=>document.body.classList.toggle('noscroll',this.open()))}}
