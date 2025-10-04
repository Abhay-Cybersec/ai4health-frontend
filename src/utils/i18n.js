import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        chatbot: 'Chatbot',
        history: 'History',
        settings: 'Settings'
      },
      home: {
        title: 'AI-Powered Health Assistance',
        subtitle: 'Get instant medical insights and guidance, especially for remote areas with limited healthcare access',
        about: {
          title: 'About AI4Health',
          description: 'AI4Health provides preliminary health assessments using advanced machine learning. Our platform analyzes your symptoms through text, images, or voice to suggest possible conditions and recommend appropriate actions. Designed for communities with limited healthcare access, we bridge the gap between you and medical care.'
        },
        disclaimer: 'Disclaimer: AI4Health is not a replacement for professional medical advice. Always consult qualified healthcare providers for diagnosis and treatment.',
        conditions: {
          title: 'Common Conditions & Treatments'
        }
      },
      conditions: {
        fever: {
          title: 'Fever',
          treatment: 'Rest, hydration, and over-the-counter fever reducers. Seek medical care if fever exceeds 103°F or persists beyond 3 days.'
        },
        cold: {
          title: 'Common Cold',
          treatment: 'Rest, fluids, vitamin C. Symptoms typically resolve within 7-10 days. See a doctor if symptoms worsen.'
        },
        headache: {
          title: 'Headache',
          treatment: 'Rest in a dark room, hydration, pain relievers. Consult a doctor for severe or recurring headaches.'
        },
        stomachache: {
          title: 'Stomach Pain',
          treatment: 'Light diet, hydration, avoid spicy foods. Seek immediate care for severe abdominal pain.'
        },
        chestpain: {
          title: 'Chest Pain',
          treatment: 'Seek immediate medical attention. Chest pain can indicate serious conditions requiring urgent care.'
        }
      },
      chatbot: {
        severity: 'Severity Level',
        duration: 'Duration',
        durations: {
          '1-2days': '1-2 days',
          '3-5days': '3-5 days',
          '1-2weeks': '1-2 weeks',
          '1month+': '1+ month',
          'chronic': 'Chronic'
        },
        emptyState: 'Describe your symptoms or upload an image to get started',
        placeholder: 'Type your symptoms here...'
      },
      diagnosis: {
        title: 'Diagnosis Results',
        risk: 'Risk Score',
        recommendation: 'Recommendation'
      },
      map: {
        title: 'Nearby Hospitals',
        navigate: 'Navigate'
      },
      history: {
        title: 'Consultation History',
        clearAll: 'Clear All',
        empty: 'No previous consultations'
      },
      settings: {
        title: 'Settings',
        login: 'Login',
        email: 'Email',
        emailPlaceholder: 'Enter your email',
        password: 'Password',
        passwordPlaceholder: 'Enter your password',
        loginButton: 'Login',
        accountActive: 'Account Active',
        logout: 'Logout',
        language: 'Language',
        notifications: 'Notifications'
      }
    }
  },
  hi: {
    translation: {
      nav: {
        home: 'होम',
        chatbot: 'चैटबॉट',
        history: 'इतिहास',
        settings: 'सेटिंग्स'
      },
      home: {
        title: 'AI-संचालित स्वास्थ्य सहायता',
        subtitle: 'सीमित स्वास्थ्य सेवा पहुंच वाले दूरदराज के क्षेत्रों के लिए तत्काल चिकित्सा सुझाव और मार्गदर्शन प्राप्त करें',
        about: {
          title: 'AI4Health के बारे में',
          description: 'AI4Health उन्नत मशीन लर्निंग का उपयोग करके प्रारंभिक स्वास्थ्य मूल्यांकन प्रदान करता है। हमारा प्लेटफॉर्म टेक्स्ट, छवियों या आवाज़ के माध्यम से आपके लक्षणों का विश्लेषण करता है।'
        },
        disclaimer: 'अस्वीकरण: AI4Health पेशेवर चिकित्सा सलाह का प्रतिस्थापन नहीं है। निदान और उपचार के लिए हमेशा योग्य स्वास्थ्य सेवा प्रदाताओं से परामर्श करें।',
        conditions: {
          title: 'सामान्य स्थितियाँ और उपचार'
        }
      },
      conditions: {
        fever: {
          title: 'बुखार',
          treatment: 'आराम, जलयोजन और बुखार कम करने वाली दवाएं। यदि बुखार 103°F से अधिक हो या 3 दिनों से अधिक समय तक बना रहे तो चिकित्सा सहायता लें।'
        },
        cold: {
          title: 'सामान्य सर्दी',
          treatment: 'आराम, तरल पदार्थ, विटामिन सी। लक्षण आमतौर पर 7-10 दिनों में ठीक हो जाते हैं।'
        },
        headache: {
          title: 'सिरदर्द',
          treatment: 'अंधेरे कमरे में आराम, जलयोजन, दर्द निवारक। गंभीर या आवर्ती सिरदर्द के लिए डॉक्टर से परामर्श लें।'
        },
        stomachache: {
          title: 'पेट दर्द',
          treatment: 'हल्का आहार, जलयोजन, मसालेदार भोजन से बचें। गंभीर पेट दर्द के लिए तुरंत चिकित्सा सहायता लें।'
        },
        chestpain: {
          title: 'सीने में दर्द',
          treatment: 'तुरंत चिकित्सा सहायता लें। सीने में दर्द गंभीर स्थितियों का संकेत हो सकता है।'
        }
      },
      chatbot: {
        severity: 'गंभीरता स्तर',
        duration: 'अवधि',
        durations: {
          '1-2days': '1-2 दिन',
          '3-5days': '3-5 दिन',
          '1-2weeks': '1-2 सप्ताह',
          '1month+': '1+ महीना',
          'chronic': 'दीर्घकालिक'
        },
        emptyState: 'शुरू करने के लिए अपने लक्षणों का वर्णन करें या छवि अपलोड करें',
        placeholder: 'यहाँ अपने लक्षण टाइप करें...'
      },
      diagnosis: {
        title: 'निदान परिणाम',
        risk: 'जोखिम स्कोर',
        recommendation: 'सिफारिश'
      },
      map: {
        title: 'नज़दीकी अस्पताल',
        navigate: 'नेविगेट करें'
      },
      history: {
        title: 'परामर्श इतिहास',
        clearAll: 'सभी साफ़ करें',
        empty: 'कोई पिछला परामर्श नहीं'
      },
      settings: {
        title: 'सेटिंग्स',
        login: 'लॉगिन',
        email: 'ईमेल',
        emailPlaceholder: 'अपना ईमेल दर्ज करें',
        password: 'पासवर्ड',
        passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
        loginButton: 'लॉगिन करें',
        accountActive: 'खाता सक्रिय',
        logout: 'लॉगआउट',
        language: 'भाषा',
        notifications: 'सूचनाएं'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
