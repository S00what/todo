import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ru from "./translations/ru.json";
import eng from "./translations/en.json";

const saveLang = localStorage.getItem('lang')

i18n
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: eng },
            ru: { translation: ru },
        },
        lng: saveLang,
        fallbackLng: 'ru'
    })


export default i18n



