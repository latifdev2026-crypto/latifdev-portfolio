import React,{createContext,useContext,useState,useEffect} from "react";

const LanguageContext = createContext();

export const useLanguage = ()=> useContext(LanguageContext);

export const LanguageProvider = ({children})=>{
    const [language,setLanguage] = useState(()=>{
        return localStorage.getItem('language') || 'en';
    });

    useEffect(()=>{
        localStorage.setItem('language',language);
    },[language]);

    const translations = {
    en: {
      nav: { home: 'Home', about: 'About', projects: 'Projects', experience: 'Experience', contact: 'Contact', admin: 'Admin' },
      hero: { downloadCV: 'Download CV', contactMe: 'Contact Me' },
      about: { title: 'About Me', subtitle: 'Who am I?' },
      projects: { title: 'My Projects', viewProject: 'View Project', github: 'GitHub' },
      contact: { title: 'Get In Touch', name: 'Name', email: 'Email', message: 'Message', send: 'Send Message' }
    },
    fa: {
      nav: { home: 'خانه', about: 'در مورد ما', projects: 'پروژه ها', experience: 'تجربه', contact: 'تماس با ما', admin: 'ادمین' },
      hero: { downloadCV: 'دانلود سی وی', contactMe: 'تماس با من' },
      about: { title: 'در مورد ما', subtitle: 'در مورد ما' },
      projects: { title: 'پروژه های من', viewProject: 'نمایش', github: 'گیت هاپ' },
      contact: { title: 'تماس با من', name: 'نام', email: 'ایمیل', message: 'مسج', send: 'فرستادن' }
    }
  };

  const t = (key)=>{
    const keys = key.split('.');
    let value = translations[language];
    for(let k of keys){
        value = value?.[k];
    }
    return value || key;
  }

  return (
    <LanguageContext.Provider value={{language,setLanguage,t}}>
        {children}
    </LanguageContext.Provider>
  )

}