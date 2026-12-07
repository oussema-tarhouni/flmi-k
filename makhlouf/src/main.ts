import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter,withHashLocation,withComponentInputBinding,withInMemoryScrolling} from '@angular/router';
import {AppComponent} from './app/app.component';
import {routes} from './app/app.routes';
import {boot} from './app/cms';
boot().then(()=>bootstrapApplication(AppComponent,{providers:[provideRouter(routes,withHashLocation(),withComponentInputBinding(),withInMemoryScrolling({scrollPositionRestoration:'top'}))]}))