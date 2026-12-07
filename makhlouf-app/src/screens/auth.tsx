import React,{createContext,useContext,useEffect,useMemo,useState} from 'react';
import * as Crypto from 'expo-crypto';
import {load,save} from './storage';

// Comptes stockés LOCALEMENT sur le téléphone (AsyncStorage) : suffisant pour une démo,
// mais pas partagé entre appareils et pas une vraie sécurité. Pour la production, remplacez
// signUp / signIn / signOut par Supabase, Firebase Auth ou votre propre API.
export type User={id:string;name:string;email:string;tel:string};
type Rec=User&{salt:string;hash:string};
type Res={ok:true}|{ok:false;error:string};

const pub=({id,name,email,tel}:Rec):User=>({id,name,email,tel});
const norm=(e:string)=>e.trim().toLowerCase();
export const validEmail=(e:string)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
const hashPw=(salt:string,pw:string)=>Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256,salt+':'+pw);

const Ctx=createContext<any>(null);
export function AuthProvider({children}:{children:React.ReactNode}){
  const [user,setUser]=useState<User|null>(null);const [ready,setReady]=useState(false);
  useEffect(()=>{(async()=>{
    const id=await load('session.v1');const users:Rec[]=(await load('users.v1'))||[];
    const u=users.find(x=>x.id===id);if(u)setUser(pub(u));setReady(true)})()},[]);

  const v=useMemo(()=>({user,ready,
    signUp:async(name:string,email:string,tel:string,pw:string):Promise<Res>=>{
      if(!name.trim())return {ok:false,error:'e_name'};
      if(!validEmail(email))return {ok:false,error:'a_e_email'};
      if(pw.length<6)return {ok:false,error:'a_e_pw'};
      const users:Rec[]=(await load('users.v1'))||[];
      if(users.some(u=>u.email===norm(email)))return {ok:false,error:'a_e_exists'};
      const salt=Crypto.randomUUID();
      const rec:Rec={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:name.trim(),email:norm(email),tel:tel.trim(),salt,hash:await hashPw(salt,pw)};
      await save('users.v1',[...users,rec]);await save('session.v1',rec.id);setUser(pub(rec));return {ok:true}},
    signIn:async(email:string,pw:string):Promise<Res>=>{
      const users:Rec[]=(await load('users.v1'))||[];
      const u=users.find(x=>x.email===norm(email));
      if(!u||(await hashPw(u.salt,pw))!==u.hash)return {ok:false,error:'a_e_login'};
      await save('session.v1',u.id);setUser(pub(u));return {ok:true}},
    signOut:async()=>{await save('session.v1',null);setUser(null)},
  }),[user,ready]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
export const useAuth=()=>useContext(Ctx);
