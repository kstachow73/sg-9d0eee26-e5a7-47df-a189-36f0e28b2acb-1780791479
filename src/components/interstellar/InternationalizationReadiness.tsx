
// START: Internationalization (i18n) Readiness
import { useState, useEffect, useCallback, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface Translation {
  [key: string]: string | Translation;
}

interface LanguageConfig {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  rtl: boolean;
  translations: Translation;
}

interface I18nState {
  currentLanguage: string;
  availableLanguages: string[];
  isLoading: boolean;
  fallbackLanguage: string;
}

export default function InternationalizationReadiness({ children }: { children: React.ReactNode }) {
  const [i18nState, setI18nState] = useState<I18nState>({
    currentLanguage: "en",
    availableLanguages: ["en", "es", "fr", "de", "zh", "ar"],
    isLoading: false,
    fallbackLanguage: "en"
  });

  const [currentLanguage, setCurrentLanguage] = useLocalStorage<string>("preferred_language", "en");
  const [translations, setTranslations] = useState<Record<string, Translation>>({});

  const languageConfigs: Record<string, LanguageConfig> = useMemo(() => ({
    en: {
      code: "en",
      name: "English",
      nativeName: "English",
      flag: "🇺🇸",
      rtl: false,
      translations: {
        common: {
          welcome: "Welcome",
          home: "Home",
          about: "About",
          services: "Services",
          contact: "Contact",
          resources: "Resources",
          blog: "Blog",
          appointment: "Book Appointment",
          phone: "Phone",
          email: "Email",
          address: "Address",
          loading: "Loading...",
          error: "Error",
          success: "Success",
          cancel: "Cancel",
          save: "Save",
          close: "Close",
          next: "Next",
          previous: "Previous",
          search: "Search",
          menu: "Menu"
        },
        therapy: {
          title: "Mental Health Therapy",
          subtitle: "Professional support for your mental health journey",
          depression: "Depression Therapy",
          anxiety: "Anxiety Treatment",
          lgbtq: "LGBTQ+ Affirming Care",
          telehealth: "Telehealth Sessions",
          assessment: "Mental Health Assessment",
          crisis: "Crisis Support",
          emergency: "Emergency Resources"
        },
        forms: {
          name: "Full Name",
          email: "Email Address",
          phone: "Phone Number",
          message: "Message",
          submit: "Submit",
          required: "Required field",
          invalid: "Invalid format",
          success: "Form submitted successfully"
        },
        accessibility: {
          skipToContent: "Skip to content",
          mainNavigation: "Main navigation",
          searchSite: "Search site",
          increaseTextSize: "Increase text size",
          decreaseTextSize: "Decrease text size",
          highContrast: "Toggle high contrast",
          screenReader: "Screen reader content"
        }
      }
    },
    es: {
      code: "es",
      name: "Spanish",
      nativeName: "Español",
      flag: "🇪🇸",
      rtl: false,
      translations: {
        common: {
          welcome: "Bienvenido",
          home: "Inicio",
          about: "Acerca de",
          services: "Servicios",
          contact: "Contacto",
          resources: "Recursos",
          blog: "Blog",
          appointment: "Reservar Cita",
          phone: "Teléfono",
          email: "Correo",
          address: "Dirección",
          loading: "Cargando...",
          error: "Error",
          success: "Éxito",
          cancel: "Cancelar",
          save: "Guardar",
          close: "Cerrar",
          next: "Siguiente",
          previous: "Anterior",
          search: "Buscar",
          menu: "Menú"
        },
        therapy: {
          title: "Terapia de Salud Mental",
          subtitle: "Apoyo profesional para tu viaje de salud mental",
          depression: "Terapia para la Depresión",
          anxiety: "Tratamiento de Ansiedad",
          lgbtq: "Atención Afirmativa LGBTQ+",
          telehealth: "Sesiones de Telesalud",
          assessment: "Evaluación de Salud Mental",
          crisis: "Apoyo en Crisis",
          emergency: "Recursos de Emergencia"
        },
        forms: {
          name: "Nombre Completo",
          email: "Correo Electrónico",
          phone: "Número de Teléfono",
          message: "Mensaje",
          submit: "Enviar",
          required: "Campo requerido",
          invalid: "Formato inválido",
          success: "Formulario enviado exitosamente"
        },
        accessibility: {
          skipToContent: "Saltar al contenido",
          mainNavigation: "Navegación principal",
          searchSite: "Buscar en el sitio",
          increaseTextSize: "Aumentar tamaño de texto",
          decreaseTextSize: "Disminuir tamaño de texto",
          highContrast: "Alternar alto contraste",
          screenReader: "Contenido para lector de pantalla"
        }
      }
    },
    fr: {
      code: "fr",
      name: "French",
      nativeName: "Français",
      flag: "🇫🇷",
      rtl: false,
      translations: {
        common: {
          welcome: "Bienvenue",
          home: "Accueil",
          about: "À propos",
          services: "Services",
          contact: "Contact",
          resources: "Ressources",
          blog: "Blog",
          appointment: "Prendre Rendez-vous",
          phone: "Téléphone",
          email: "Email",
          address: "Adresse",
          loading: "Chargement...",
          error: "Erreur",
          success: "Succès",
          cancel: "Annuler",
          save: "Sauvegarder",
          close: "Fermer",
          next: "Suivant",
          previous: "Précédent",
          search: "Rechercher",
          menu: "Menu"
        },
        therapy: {
          title: "Thérapie de Santé Mentale",
          subtitle: "Soutien professionnel pour votre parcours de santé mentale",
          depression: "Thérapie de la Dépression",
          anxiety: "Traitement de l'Anxiété",
          lgbtq: "Soins Affirmatifs LGBTQ+",
          telehealth: "Séances de Télésanté",
          assessment: "Évaluation de Santé Mentale",
          crisis: "Soutien de Crise",
          emergency: "Ressources d'Urgence"
        },
        forms: {
          name: "Nom Complet",
          email: "Adresse Email",
          phone: "Numéro de Téléphone",
          message: "Message",
          submit: "Soumettre",
          required: "Champ requis",
          invalid: "Format invalide",
          success: "Formulaire soumis avec succès"
        },
        accessibility: {
          skipToContent: "Aller au contenu",
          mainNavigation: "Navigation principale",
          searchSite: "Rechercher sur le site",
          increaseTextSize: "Augmenter la taille du texte",
          decreaseTextSize: "Diminuer la taille du texte",
          highContrast: "Basculer le contraste élevé",
          screenReader: "Contenu pour lecteur d'écran"
        }
      }
    },
    de: {
      code: "de",
      name: "German",
      nativeName: "Deutsch",
      flag: "🇩🇪",
      rtl: false,
      translations: {
        common: {
          welcome: "Willkommen",
          home: "Startseite",
          about: "Über uns",
          services: "Dienstleistungen",
          contact: "Kontakt",
          resources: "Ressourcen",
          blog: "Blog",
          appointment: "Termin buchen",
          phone: "Telefon",
          email: "E-Mail",
          address: "Adresse",
          loading: "Laden...",
          error: "Fehler",
          success: "Erfolg",
          cancel: "Abbrechen",
          save: "Speichern",
          close: "Schließen",
          next: "Weiter",
          previous: "Zurück",
          search: "Suchen",
          menu: "Menü"
        },
        therapy: {
          title: "Psychische Gesundheitstherapie",
          subtitle: "Professionelle Unterstützung für Ihre psychische Gesundheit",
          depression: "Depressionstherapie",
          anxiety: "Angstbehandlung",
          lgbtq: "LGBTQ+ Bejahende Betreuung",
          telehealth: "Telemedizin-Sitzungen",
          assessment: "Psychische Gesundheitsbewertung",
          crisis: "Krisenunterstützung",
          emergency: "Notfallressourcen"
        },
        forms: {
          name: "Vollständiger Name",
          email: "E-Mail-Adresse",
          phone: "Telefonnummer",
          message: "Nachricht",
          submit: "Absenden",
          required: "Pflichtfeld",
          invalid: "Ungültiges Format",
          success: "Formular erfolgreich übermittelt"
        },
        accessibility: {
          skipToContent: "Zum Inhalt springen",
          mainNavigation: "Hauptnavigation",
          searchSite: "Website durchsuchen",
          increaseTextSize: "Textgröße erhöhen",
          decreaseTextSize: "Textgröße verringern",
          highContrast: "Hohen Kontrast umschalten",
          screenReader: "Bildschirmleser-Inhalt"
        }
      }
    },
    zh: {
      code: "zh",
      name: "Chinese",
      nativeName: "中文",
      flag: "🇨🇳",
      rtl: false,
      translations: {
        common: {
          welcome: "欢迎",
          home: "首页",
          about: "关于我们",
          services: "服务",
          contact: "联系我们",
          resources: "资源",
          blog: "博客",
          appointment: "预约",
          phone: "电话",
          email: "邮箱",
          address: "地址",
          loading: "加载中...",
          error: "错误",
          success: "成功",
          cancel: "取消",
          save: "保存",
          close: "关闭",
          next: "下一步",
          previous: "上一步",
          search: "搜索",
          menu: "菜单"
        },
        therapy: {
          title: "心理健康治疗",
          subtitle: "为您的心理健康之旅提供专业支持",
          depression: "抑郁症治疗",
          anxiety: "焦虑症治疗",
          lgbtq: "LGBTQ+肯定性护理",
          telehealth: "远程医疗会话",
          assessment: "心理健康评估",
          crisis: "危机支持",
          emergency: "紧急资源"
        },
        forms: {
          name: "全名",
          email: "电子邮箱",
          phone: "电话号码",
          message: "消息",
          submit: "提交",
          required: "必填字段",
          invalid: "格式无效",
          success: "表单提交成功"
        },
        accessibility: {
          skipToContent: "跳转到内容",
          mainNavigation: "主导航",
          searchSite: "搜索网站",
          increaseTextSize: "增大文字",
          decreaseTextSize: "减小文字",
          highContrast: "切换高对比度",
          screenReader: "屏幕阅读器内容"
        }
      }
    },
    ar: {
      code: "ar",
      name: "Arabic",
      nativeName: "العربية",
      flag: "🇸🇦",
      rtl: true,
      translations: {
        common: {
          welcome: "مرحباً",
          home: "الرئيسية",
          about: "حول",
          services: "الخدمات",
          contact: "اتصل بنا",
          resources: "الموارد",
          blog: "المدونة",
          appointment: "حجز موعد",
          phone: "الهاتف",
          email: "البريد الإلكتروني",
          address: "العنوان",
          loading: "جاري التحميل...",
          error: "خطأ",
          success: "نجح",
          cancel: "إلغاء",
          save: "حفظ",
          close: "إغلاق",
          next: "التالي",
          previous: "السابق",
          search: "بحث",
          menu: "القائمة"
        },
        therapy: {
          title: "علاج الصحة النفسية",
          subtitle: "دعم مهني لرحلة صحتك النفسية",
          depression: "علاج الاكتئاب",
          anxiety: "علاج القلق",
          lgbtq: "رعاية مؤكدة لمجتمع الميم",
          telehealth: "جلسات الصحة عن بُعد",
          assessment: "تقييم الصحة النفسية",
          crisis: "دعم الأزمات",
          emergency: "موارد الطوارئ"
        },
        forms: {
          name: "الاسم الكامل",
          email: "عنوان البريد الإلكتروني",
          phone: "رقم الهاتف",
          message: "الرسالة",
          submit: "إرسال",
          required: "حقل مطلوب",
          invalid: "تنسيق غير صحيح",
          success: "تم إرسال النموذج بنجاح"
        },
        accessibility: {
          skipToContent: "انتقل إلى المحتوى",
          mainNavigation: "التنقل الرئيسي",
          searchSite: "البحث في الموقع",
          increaseTextSize: "زيادة حجم النص",
          decreaseTextSize: "تقليل حجم النص",
          highContrast: "تبديل التباين العالي",
          screenReader: "محتوى قارئ الشاشة"
        }
      }
    }
  }), []);

  const t = useCallback((key: string, fallback?: string): string => {
    const keys = key.split('.');
    let value: any = translations[currentLanguage];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    if (typeof value === 'string') {
      return value;
    }
    
    // Fallback to English if translation not found
    if (currentLanguage !== i18nState.fallbackLanguage) {
      value = translations[i18nState.fallbackLanguage];
      for (const k of keys) {
        value = value?.[k];
      }
      if (typeof value === 'string') {
        return value;
      }
    }
    
    return fallback || key;
  }, [translations, currentLanguage, i18nState.fallbackLanguage]);

  const updatePageMeta = useCallback((languageCode: string) => {
    const config = languageConfigs[languageCode];
    if (!config) return;
    
    // Update HTML lang attribute
    document.documentElement.lang = config.code;
    
    // Update meta tags
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      const translatedDescription = t('therapy.subtitle', 'Professional support for your mental health journey');
      metaDescription.setAttribute('content', translatedDescription);
    }
    
    // Update page title
    const titleElement = document.querySelector('title');
    if (titleElement) {
      const translatedTitle = t('therapy.title', 'Mental Health Therapy');
      titleElement.textContent = `${translatedTitle} | A Healthier You Counseling Center`;
    }
  }, [languageConfigs, t]);

  const applyTranslations = useCallback(() => {
    // Apply translations to elements with data-i18n attributes
    const translatableElements = document.querySelectorAll('[data-i18n]');
    
    translatableElements.forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (key) {
        const translation = t(key);
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
          (element as HTMLInputElement).placeholder = translation;
        } else {
          element.textContent = translation;
        }
      }
    });
    
    // Apply translations to aria-labels
    const ariaElements = document.querySelectorAll('[data-i18n-aria]');
    ariaElements.forEach(element => {
      const key = element.getAttribute('data-i18n-aria');
      if (key) {
        element.setAttribute('aria-label', t(key));
      }
    });
  }, [t]);

  const changeLanguage = useCallback(async (languageCode: string) => {
    if (!languageConfigs[languageCode]) return;
    
    setI18nState(prev => ({ ...prev, isLoading: true }));
    
    try {
      // Simulate loading time for dynamic translations
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setCurrentLanguage(languageCode);
      setI18nState(prev => ({
        ...prev,
        currentLanguage: languageCode,
        isLoading: false
      }));
      
      // Apply RTL/LTR direction
      const config = languageConfigs[languageCode];
      document.documentElement.dir = config.rtl ? 'rtl' : 'ltr';
      document.documentElement.lang = config.code;
      
      // Update page title and meta tags
      updatePageMeta(languageCode);
      
      // Apply translations to existing elements
      applyTranslations();
      
    } catch (error) {
      console.error('Error changing language:', error);
      setI18nState(prev => ({ ...prev, isLoading: false }));
    }
  }, [languageConfigs, setCurrentLanguage, updatePageMeta, applyTranslations]);

  const createLanguageSelector = useCallback(() => {
    const selector = document.createElement('div');
    selector.id = 'language-selector';
    selector.className = 'fixed top-4 right-4 z-50';
    
    const currentConfig = languageConfigs[currentLanguage];
    
    selector.innerHTML = `
      <div class="relative">
        <button 
          onclick="document.getElementById('language-dropdown').classList.toggle('hidden')"
          class="flex items-center space-x-2 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg hover:bg-white transition-colors"
          aria-label="Select language"
        >
          <span class="text-lg">${currentConfig.flag}</span>
          <span class="text-sm font-medium">${currentConfig.code.toUpperCase()}</span>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/>
          </svg>
        </button>
        
        <div id="language-dropdown" class="hidden absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg border min-w-48 z-10">
          ${Object.entries(languageConfigs).map(([code, config]) => `
            <button
              onclick="window.changeLanguage('${code}'); document.getElementById('language-dropdown').classList.add('hidden');"
              class="w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-gray-50 transition-colors ${code === currentLanguage ? 'bg-sage-50 text-sage-700' : ''}"
            >
              <span class="text-lg">${config.flag}</span>
              <div>
                <div class="font-medium">${config.name}</div>
                <div class="text-sm text-gray-500">${config.nativeName}</div>
              </div>
              ${code === currentLanguage ? '<svg class="w-4 h-4 ml-auto text-sage-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>' : ''}
            </button>
          `).join('')}
        </div>
      </div>
    `;
    
    // Remove existing selector
    const existing = document.getElementById('language-selector');
    if (existing) {
      existing.remove();
    }
    
    document.body.appendChild(selector);
    
    // Close dropdown when clicking outside
    const handleClickOutside = (e: MouseEvent) => {
      const dropdown = document.getElementById('language-dropdown');
      const selector = document.getElementById('language-selector');
      if (dropdown && selector && !selector.contains(e.target as Node)) {
        dropdown.classList.add('hidden');
      }
    };
    
    document.addEventListener('click', handleClickOutside);
  }, [currentLanguage, languageConfigs]);

  useEffect(() => {
    // Load translations for all languages
    const loadedTranslations: Record<string, Translation> = {};
    Object.entries(languageConfigs).forEach(([code, config]) => {
      loadedTranslations[code] = config.translations;
    });
    setTranslations(loadedTranslations);
    
    // Set initial language state
    setI18nState(prev => ({
      ...prev,
      currentLanguage: currentLanguage
    }));
    
    // Apply initial language settings
    const config = languageConfigs[currentLanguage];
    if (config) {
      document.documentElement.dir = config.rtl ? 'rtl' : 'ltr';
      document.documentElement.lang = config.code;
    }
    
    // Create language selector
    createLanguageSelector();
    
    // Global function for language change
    (window as any).changeLanguage = changeLanguage;
    
    // Apply translations on load
    setTimeout(applyTranslations, 100);
    
  }, [currentLanguage, languageConfigs, createLanguageSelector, changeLanguage, applyTranslations]);

  useEffect(() => {
    // Update language selector when current language changes
    createLanguageSelector();
  }, [currentLanguage, createLanguageSelector]);

  return (
    <div data-i18n-state={JSON.stringify(i18nState)} data-current-language={currentLanguage}>
      {children}
      
      {/* Loading overlay */}
      {i18nState.isLoading && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 shadow-lg flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-sage-600"></div>
            <span className="font-medium">{t('common.loading', 'Loading...')}</span>
          </div>
        </div>
      )}
      
      {/* RTL/LTR CSS adjustments */}
      <style jsx global>{`
        [dir="rtl"] {
          text-align: right;
        }
        
        [dir="rtl"] .flex {
          flex-direction: row-reverse;
        }
        
        [dir="rtl"] .space-x-2 > * + * {
          margin-left: 0;
          margin-right: 0.5rem;
        }
        
        [dir="rtl"] .space-x-3 > * + * {
          margin-left: 0;
          margin-right: 0.75rem;
        }
        
        [dir="rtl"] .space-x-4 > * + * {
          margin-left: 0;
          margin-right: 1rem;
        }
        
        [dir="rtl"] .ml-auto {
          margin-left: 0;
          margin-right: auto;
        }
        
        [dir="rtl"] .mr-auto {
          margin-right: 0;
          margin-left: auto;
        }
        
        [dir="rtl"] .text-left {
          text-align: right;
        }
        
        [dir="rtl"] .text-right {
          text-align: left;
        }
      `}</style>
      
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.i18n = {
              currentLanguage: "${currentLanguage}",
              availableLanguages: ${JSON.stringify(i18nState.availableLanguages)},
              translations: ${JSON.stringify(translations)},
              t: function(key, fallback) {
                const keys = key.split('.');
                let value = window.i18n.translations["${currentLanguage}"];
                
                for (const k of keys) {
                  value = value?.[k];
                }
                
                if (typeof value === 'string') {
                  return value;
                }
                
                // Fallback to English
                value = window.i18n.translations["en"];
                for (const k of keys) {
                  value = value?.[k];
                }
                
                return typeof value === 'string' ? value : (fallback || key);
              }
            };
            
            // Global translation function
            window.t = window.i18n.t;
            
            // Auto-detect browser language on first visit
            if (!localStorage.getItem('preferred_language')) {
              const browserLang = navigator.language.split('-')[0];
              if (window.i18n.availableLanguages.includes(browserLang)) {
                window.changeLanguage(browserLang);
              }
            }
          `
        }}
      />
    </div>
  );
}
// END: Internationalization (i18n) Readiness
