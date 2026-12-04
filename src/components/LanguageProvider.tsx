"use client";
import {createContext,useContext,useEffect,useState} from "react";
import {Lang,isRtl} from "@/lib/i18n";
const C=createContext<{lang:Lang,setLang:(l:Lang)=>void}>({lang:"en",setLang:()=>{}});
export function LanguageProvider({children}:{children:React.ReactNode}){
 const [lang,setLang]=useState<Lang>("en");
 useEffect(()=>{const v=localStorage.getItem("nexa-lang") as Lang|null;if(v==="en"||v==="ha"||v==="ar")setLang(v)},[]);
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=isRtl(lang)?"rtl":"ltr";localStorage.setItem("nexa-lang",lang)},[lang]);
 return <C.Provider value={{lang,setLang}}>{children}</C.Provider>
}
export const useLanguage=()=>useContext(C);
