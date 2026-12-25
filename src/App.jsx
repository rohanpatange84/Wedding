import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Heart,
  Calendar,
  Clock,
  MapPin,
  Music,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Share2,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  Sun,
  Flower2,
  Crown,
  Navigation,
  Phone,
  CalendarPlus,
  MessageCircle,
  ChevronDown,
  Wine,
  BarChart3,
  RefreshCw,
  RotateCcw,
  Lock,
} from 'lucide-react';

/**
 * ============================================================================
 * मध्यवर्ती विवाह माहिती (CENTRAL WEDDING CONFIGURATION)
 * नावे, तारखा, स्थळ, संगीत, कार्यक्रम आणि फोटो येथून सहज बदलता येतात.
 * ============================================================================
 */
const WEDDING_CONFIG = {
  // सुरुवातीच्या पानावरील श्री गणेशाचा फोटो (public/ganesh.png येथे सेव्ह करा किंवा थेट लिंक टाका)
  ganeshImage: './ganesh.png',
  couple: {
    bride: {
      title: 'वधू',
      prefix: 'चि.सौ.कां.',
      firstName: 'आरती',
      lastName: 'देशमुख',
      parents: 'सौ. ज्योति व श्री. हुंडेराव नानाराव देशमुख यांची सुकन्या, पुणे',
      bio: 'कलाप्रेमी, हसतमुख आणि सर्वांच्या लाडक्या आरतीच्या आयुष्यातील एका सुंदर पर्वाची सुरुवात.',
      photo:
        './bride.jpeg',
    },
    groom: {
      title: 'वर',
      prefix: 'चि.',
      firstName: 'सचिन',
      lastName: 'जाधव',
      parents: 'सौ. उषा व श्री. बळीराम माधवराव जाधव यांचे सुपुत्र, कोंढुर',
      bio: 'संगीतप्रेमी, सुसंस्कृत आणि आरतीच्या आयुष्याचा कायमचा सोबती.',
      photo:
        './groom.jpeg',
    },
    quote:
      '“दोन हृदयांचे मिलन, सात जन्मांची साथ, प्रेमाच्या या बंधनात, सुरुवात एका नव्या प्रवासाची.”',
  },
  wedding: {
    dateISO: '2027-02-15T12:35:00+05:30',
    displayDate: 'सोमवार, १५ फेब्रुवारी २०२७',
    shortDate: '१५ फेब्रुवारी २०२७',
    dayOfWeek: 'सोमवार',
    muhurat: 'दुपारी १२:३५ वाजता',
    muhuratNote: 'अभिजित मुहूर्त',
    venueName: 'रॉयल हेरिटेज पॅलेस लॉन्स',
    venueShort: 'कोरेगाव पार्क, पुणे, महाराष्ट्र',
    venueAddress: 'रॉयल हेरिटेज पॅलेस लॉन्स, लेन क्र. ७, कोरेगाव पार्क, पुणे, महाराष्ट्र ४११००१',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15130.695395354328!2d73.88425525!3d18.53620755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c10655555555%3A0x6d3b6f6a6c6d6e6f!2sKoregaon%20Park%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
    mapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Koregaon+Park+Pune+Maharashtra',
    invitationMessage:
      'सस्नेह नमस्कार, श्री कृपेकरून आमच्या येथील चि. सचिन आणि चि.सौ.कां. आरती यांचा शुभविवाह सोहळा आयोजित केला आहे. या मंगल प्रसंगी आपण सहकुटुंब सहपरिवार उपस्थित राहून वधू-वरास शुभ आशीर्वाद द्यावेत, हीच नम्र विनंती.',
  },
  // येथे तुमच्या आवडीच्या ३ मराठी/शहनाई लग्नसंगीताच्या MP3 फाईल्स किंवा लिंक्स देऊ शकता.
  // निमंत्रण उघडताना या यादीतून कोणतेही १ गाणे आपोआप (Random) वाजेल.
  musicPlaylist: [
    './music.mp3',
    './music2.mp3',
    './music3.mp3',
  ],
  events: [
    {
      id: 'mehendi',
      title: 'मेहंदी समारंभ',
      date: 'रविवार, १४ फेब्रुवारी २०२७',
      time: 'दुपारी ४:०० वा.',
      location: 'गुलाब मंडप लॉन, कोरेगाव पार्क',
      dressCode: 'हिरवा व पेस्टल फ्लोरल पोशाख',
      description:
        'नक्षीदार मेहंदी, सुमधुर लोकगीते, पारंपरिक खाद्यपदार्थ आणि आप्तेष्टांच्या गप्पागोष्टींची सुरेल मैफल.',
      icon: 'flower',
      accentBg: 'bg-emerald-50',
      accentBorder: 'border-emerald-300',
      accentText: 'text-emerald-800',
    },
    {
      id: 'haldi',
      title: 'हळद समारंभ',
      date: 'रविवार, १४ फेब्रुवारी २०२७',
      time: 'सायंकाळी ०६:०० वा.',
      location: 'सूर्य अंगण, रॉयल हेरिटेज पॅलेस',
      dressCode: 'पिवळा व केशरी पारंपरिक पोशाख',
      description:
        'हळदीच्या पिवळ्या रंगात, फुलांच्या वर्षावात आणि पारंपरिक गाण्यांच्या सुरात रंगणारा आनंददायी सोहळा.',
      icon: 'sun',
      accentBg: 'bg-amber-50',
      accentBorder: 'border-amber-300',
      accentText: 'text-amber-800',
    },
    {
      id: 'wedding',
      title: 'शुभविवाह सोहळा',
      date: 'सोमवार, १५ फेब्रुवारी २०२७',
      time: 'दुपारी १२:३५ वा.',
      location: 'मुख्य विवाह मंडप, रॉयल हेरिटेज पॅलेस लॉन्स',
      dressCode: 'पारंपरिक मराठी वेशभूषा (पैठणी / धोतर-कुर्ता)',
      description:
        'मंगलाष्टकांच्या पवित्र सुरात, सप्तपदी आणि ज्येष्ठांच्या आशीर्वादाने पार पडणारा मंगलमय विवाह सोहळा.',
      icon: 'crown',
      accentBg: 'bg-[#FCE8EE]/70',
      accentBorder: 'border-[#D4AF37]',
      accentText: 'text-[#5C0A1B]',
    },
  ],
  gallery: [
    {
      id: 1,
      url: './gallery-1.jpg',
      caption: 'सौभाग्याचे अलंकार — मंगळसूत्र व हिरवा चुडा',
    },
    {
      id: 2,
      url: './gallery-2.jpg',
      caption: 'हळदीचा मंगल रंग',
    },
    {
      id: 3,
      url: './gallery-3.jpg',
      caption: 'मेहंदीची नक्षी',
    },
    {
      id: 4,
      url: './gallery-4.jpg',
      caption: 'वरमाला व मंगल कलश',
    },
    {
      id: 5,
      url: './gallery-5.jpg',
      caption: 'सप्तपदी — सात जन्मांची साथ',
    },
    {
      id: 6,
      url: './gallery-6.jpg',
      caption: 'मंगलमय विवाह मंडप सजावट',
    },
  ],
  whatsappMessage:
    '✨ *|| श्री गणेशाय नमः ||* ✨\n\n*सस्नेह निमंत्रण!*\n*चि. सचिन जाधव आणि चि.सौ.कां. आरती देशमुख यांच्या शुभविवाह सोहळ्यास आपली सहकुटुंब उपस्थिती प्रार्थनीय आहे.*\n\n📅 *तारीख: सोमवार, १५ फेब्रुवारी २०२७*\n⏰ *शुभमुहूर्त: दुपारी १२:३५ वाजता*\n📍 *स्थळ: रॉयल हेरिटेज पॅलेस लॉन्स, कोरेगाव पार्क, पुणे*\n\n*आमची डिजिटल मराठी लग्नपत्रिका पाहण्यासाठी येथे क्लिक करा:*',
  hosts: {
    subtext: 'जाधव व देशमुख परिवार तसेच समस्त आप्तेष्ट व मित्रमंडळी',
    families: [
      {
        familyName: 'जाधव परिवार (वर पक्ष)',
        names: 'सौ. उषा व श्री. बळीराम माधवराव जाधव',
        place: 'कोंढुर',
        phone: '', // कॉल/व्हॉट्सॲप बटणसाठी मोबाईल नंबर टाका, उदा. '+9198XXXXXXXX'
      },
      {
        familyName: 'देशमुख परिवार (वधू पक्ष)',
        names: 'सौ. ज्योति व श्री. हुंडेराव नानाराव देशमुख',
        place: 'पुणे',
        phone: '', // कॉल/व्हॉट्सॲप बटणसाठी मोबाईल नंबर टाका, उदा. '+9198XXXXXXXX'
      },
    ],
    kidsNote: '“आमच्या सचिन दादाच्या व आरती वहिनीच्या लग्नाला नक्की यायचं हं!” — समस्त बालगोपाळ',
    lunchNote: 'स्नेहभोजन: सोमवार, १५ फेब्रुवारी २०२७, दुपारी १:०० वा. पासून',
  },
};

/**
 * ============================================================================
 * मराठी कॅलिग्राफी फॉन्ट्स आणि स्टाईल्स (MARATHI FONTS & ANIMATIONS)
 * ============================================================================
 */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Rozha+One&family=Tiro+Devanagari+Marathi:ital@0;1&family=Yatra+One&display=swap');

    :root {
      --cream: #FDF8F2;
      --cream-warm: #FAF0E6;
      --gold: #D4AF37;
      --gold-antique: #C5A059;
      --maroon: #5C0A1B;
      --maroon-rich: #7A0E24;
      --blush: #FCE8EE;
      --pink-pastel: #F7D6E0;
    }

    html {
      scroll-behavior: smooth;
      background-color: #FDF8F2;
      color: #3A151D;
    }

    body {
      font-family: 'Noto Sans Devanagari', 'Tiro Devanagari Marathi', sans-serif;
      overflow-x: hidden;
      background-color: #FDF8F2;
    }

    .font-marathi-calligraphy {
      font-family: 'Rozha One', 'Yatra One', serif;
      letter-spacing: 0.01em;
    }

    .font-marathi-display {
      font-family: 'Yatra One', 'Rozha One', serif;
    }

    .font-marathi-cursive {
      font-family: 'Kalam', cursive;
    }

    .font-marathi-serif {
      font-family: 'Tiro Devanagari Marathi', serif;
    }

    .font-marathi-body {
      font-family: 'Noto Sans Devanagari', sans-serif;
    }

    @keyframes slowSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes floatPetal {
      0% {
        transform: translateY(-10vh) translateX(0) rotate(0deg);
        opacity: 0;
      }
      15% {
        opacity: 0.55;
      }
      85% {
        opacity: 0.45;
      }
      100% {
        transform: translateY(105vh) translateX(40px) rotate(360deg);
        opacity: 0;
      }
    }

    @keyframes pulseGentle {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.14); }
    }

    @keyframes shimmerGold {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }

    @keyframes audioBar {
      0%, 100% { height: 4px; }
      50% { height: 14px; }
    }

    @keyframes akshataFall {
      0% {
        transform: translateY(-8vh) translateX(0) rotate(0deg) scale(0.6);
        opacity: 0;
      }
      12% {
        opacity: 1;
      }
      75% {
        opacity: 0.95;
      }
      100% {
        transform: translateY(105vh) translateX(var(--drift, 40px)) rotate(540deg) scale(1.15);
        opacity: 0;
      }
    }

    @keyframes akshataCardGlow {
      0% {
        box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.75);
        transform: scale(0.97);
      }
      50% {
        box-shadow: 0 0 36px 8px rgba(212, 175, 55, 0.45);
        transform: scale(1.02);
      }
      100% {
        box-shadow: 0 10px 25px rgba(92, 10, 27, 0.12);
        transform: scale(1);
      }
    }

    @keyframes openButtonInvite {
      0%, 100% {
        transform: scale(1);
        box-shadow: 0 10px 28px rgba(92, 10, 27, 0.45), 0 0 0 0 rgba(212, 175, 55, 0.65);
      }
      50% {
        transform: scale(1.06);
        box-shadow: 0 14px 34px rgba(212, 175, 55, 0.55), 0 0 0 14px rgba(212, 175, 55, 0);
      }
    }

    @keyframes openButtonSweep {
      0% {
        transform: translateX(-140%) skewX(-20deg);
      }
      45%, 100% {
        transform: translateX(260%) skewX(-20deg);
      }
    }

    .animate-open-invite {
      animation: openButtonInvite 2.2s ease-in-out infinite;
    }

    .animate-open-sweep {
      animation: openButtonSweep 2.6s ease-in-out infinite;
    }

    .animate-slow-spin {
      animation: slowSpin 48s linear infinite;
    }

    .animate-pulse-gentle {
      animation: pulseGentle 2.3s ease-in-out infinite;
    }

    .gold-shimmer-text {
      background: linear-gradient(90deg, #5C0A1B 0%, #9E6B16 32%, #7A0E24 55%, #B07D1E 78%, #5C0A1B 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shimmerGold 6s linear infinite;
    }

    .jharokha-arch {
      border-radius: 50% 50% 14px 14px / 20% 20% 14px 14px;
    }

    .audio-bar-1 { animation: audioBar 0.8s ease-in-out infinite; }
    .audio-bar-2 { animation: audioBar 0.6s ease-in-out 0.2s infinite; }
    .audio-bar-3 { animation: audioBar 0.9s ease-in-out 0.4s infinite; }
  `}</style>
);

/**
 * ============================================================================
 * पारंपरिक भारतीय नक्षीकाम (DECORATIVE SVG MOTIFS)
 * ============================================================================
 */
const MandalaSVG = ({ className = '', opacity = 0.14 }) => (
  <svg
    viewBox="0 0 200 200"
    className={className}
    style={{ opacity }}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g stroke="currentColor" strokeWidth="0.9">
      <circle cx="100" cy="100" r="92" strokeDasharray="3 3" />
      <circle cx="100" cy="100" r="82" />
      <circle cx="100" cy="100" r="64" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="44" />
      <circle cx="100" cy="100" r="20" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={i} transform={`rotate(${angle} 100 100)`}>
            <path d="M100 18 C108 34, 108 50, 100 58 C92 50, 92 34, 100 18 Z" />
            <path d="M100 56 C105 68, 105 78, 100 82 C95 78, 95 68, 100 56 Z" />
            <circle cx="100" cy="11" r="2.2" fill="currentColor" />
          </g>
        );
      })}
    </g>
  </svg>
);

const FloralCornerSVG = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 120"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M6 114 C6 60, 26 24, 114 6"
      stroke="#C5A059"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M14 106 C18 66, 40 34, 104 16"
      stroke="#D4AF37"
      strokeWidth="0.9"
      strokeDasharray="3 3"
    />
    <circle cx="26" cy="26" r="8" fill="#FCE8EE" stroke="#C5A059" strokeWidth="1.2" />
    <circle cx="26" cy="26" r="3" fill="#D4AF37" />
    <path d="M26 12 C30 16, 30 20, 26 22 C22 20, 22 16, 26 12Z" fill="#C5A059" opacity="0.85" />
    <path d="M12 26 C16 30, 20 30, 22 26 C20 22, 16 22, 12 26Z" fill="#C5A059" opacity="0.85" />
    <circle cx="52" cy="18" r="4" fill="#FCE8EE" stroke="#C5A059" strokeWidth="1" />
    <circle cx="18" cy="52" r="4" fill="#FCE8EE" stroke="#C5A059" strokeWidth="1" />
    <circle cx="78" cy="12" r="2.5" fill="#D4AF37" />
    <circle cx="12" cy="78" r="2.5" fill="#D4AF37" />
  </svg>
);

const GoldFiligreeDivider = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 my-5 ${className}`} aria-hidden="true">
    <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-[#D4AF37]" />
    <svg width="28" height="18" viewBox="0 0 28 18" fill="none">
      <path
        d="M14 1 L18 9 L14 17 L10 9 Z"
        fill="#D4AF37"
        stroke="#5C0A1B"
        strokeWidth="0.8"
      />
      <circle cx="4" cy="9" r="2" fill="#C5A059" />
      <circle cx="24" cy="9" r="2" fill="#C5A059" />
    </svg>
    <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent via-[#D4AF37] to-[#D4AF37]" />
  </div>
);

const AuspiciousKalashSVG = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="32" cy="32" r="30" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
    <path d="M22 26 C18 19, 23 14, 28 21" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M42 26 C46 19, 41 14, 36 21" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
    <ellipse cx="32" cy="21" rx="6" ry="7" fill="#D4AF37" opacity="0.9" />
    <path
      d="M23 28 H41 L38 33 C44 37, 45 47, 38 51 H26 C19 47, 20 37, 26 33 L23 28 Z"
      fill="#C5A059"
      stroke="#FDF8F2"
      strokeWidth="1.2"
    />
    <path d="M27 42 H37 M32 37 V47" stroke="#5C0A1B" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const GaneshEmblem = ({ src, className = 'w-24 h-24 sm:w-28 sm:h-28 mb-2' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!src || imgFailed) {
    return <AuspiciousKalashSVG className="w-12 h-12 mb-2" />;
  }

  return (
    <img
      src={src}
      alt="श्री गणेश"
      onError={() => setImgFailed(true)}
      className={`${className} object-contain drop-shadow-[0_4px_12px_rgba(92,10,27,0.22)] select-none`}
    />
  );
};

const FloatingPetals = () => {
  const petals = [
    { left: '8%', delay: '0s', duration: '14s', size: 12 },
    { left: '24%', delay: '4s', duration: '17s', size: 10 },
    { left: '48%', delay: '2s', duration: '15s', size: 13 },
    { left: '72%', delay: '6s', duration: '18s', size: 11 },
    { left: '89%', delay: '1s', duration: '16s', size: 12 },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {petals.map((p, idx) => (
        <div
          key={idx}
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.3}px`,
            animation: `floatPetal ${p.duration} linear ${p.delay} infinite`,
          }}
          className="absolute -top-8 rounded-full bg-gradient-to-br from-[#FCE8EE] via-[#F7D6E0] to-[#D4AF37]/40 opacity-50 blur-[0.3px]"
        />
      ))}
    </div>
  );
};

/**
 * ============================================================================
 * स्क्रोल अ‍ॅनिमेशन रॅपर (SCROLL REVEAL WRAPPER)
 * ============================================================================
 */
const RevealSection = ({ children, className = '', id }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`transition-all duration-[1600ms] ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        } ${className}`}
    >
      {children}
    </section>
  );
};

/**
 * ============================================================================
 * पार्श्वसंगीत इंजिन (WEB AUDIO AMBIENT INDIAN CHIME FALLBACK)
 * ============================================================================
 */
function useWeddingAudio(musicUrl) {
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const chimeTimerRef = useRef(null);
  const usingFallbackRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const startWebAudioFallback = useCallback(() => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtxRef.current) {
        const ctx = new AudioContextClass();
        const master = ctx.createGain();
        master.gain.value = 0.16;
        master.connect(ctx.destination);

        // सौम्य तानपुरा स्वर (सा आणि प)
        const droneFreqs = [130.81, 196.0];
        droneFreqs.forEach((freq) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          oscGain.gain.value = 0.14;
          osc.connect(oscGain);
          oscGain.connect(master);
          osc.start();
        });

        audioCtxRef.current = ctx;
        masterGainRef.current = master;
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      usingFallbackRef.current = true;

      // राग भूपालीवर आधारित मधुर स्वर
      const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63];
      let step = 0;

      if (chimeTimerRef.current) clearInterval(chimeTimerRef.current);
      chimeTimerRef.current = setInterval(() => {
        if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
        const ctx = audioCtxRef.current;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(notes[step % notes.length], now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.18, now + 0.18);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.6);

        osc.connect(gain);
        gain.connect(masterGainRef.current);
        osc.start(now);
        osc.stop(now + 2.7);
        step += 1;
      }, 2100);

      setIsPlaying(true);
    } catch {
      // Web Audio उपलब्ध नसल्यास शांतपणे पुढे जा
    }
  }, []);

  const play = useCallback(async () => {
    if (musicUrl && audioRef.current && !usingFallbackRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fallback सुरू करा
      }
    }
    startWebAudioFallback();
  }, [musicUrl, startWebAudioFallback]);

  const pause = useCallback(() => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend();
    }
    if (chimeTimerRef.current) {
      clearInterval(chimeTimerRef.current);
      chimeTimerRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      if (masterGainRef.current) {
        masterGainRef.current.gain.value = next ? 0 : 0.16;
      }
      return next;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (chimeTimerRef.current) clearInterval(chimeTimerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => { });
      }
    };
  }, []);

  return { audioRef, isPlaying, isMuted, play, togglePlay, toggleMute };
}

/**
 * ============================================================================
 * १. निमंत्रण मुखपृष्ठ (OPENING ENVELOPE / CURTAIN SCREEN)
 * ============================================================================
 */
const OpeningCover = ({ isOpening, onOpen, guestName }) => {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-[2000ms] ${isOpening ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
    >
      {/* डावा आणि उजवा पडदा अ‍ॅनिमेशन */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#450613] via-[#5C0A1B] to-[#7A0E24] transition-transform duration-[2000ms] ease-in-out ${isOpening ? '-translate-x-full' : 'translate-x-0'
          }`}
      />
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#450613] via-[#5C0A1B] to-[#7A0E24] transition-transform duration-[2000ms] ease-in-out ${isOpening ? 'translate-x-full' : 'translate-x-0'
          }`}
      />

      {/* फिरणारे मंडला नक्षीकाम */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <MandalaSVG
          className="w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] text-[#D4AF37] animate-slow-spin"
          opacity={0.14}
        />
      </div>

      {/* मुख्य निमंत्रण कार्ड */}
      <div
        className={`relative z-10 mx-4 max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border-2 border-[#D4AF37]/85 bg-[#FDF8F2]/95 px-6 py-8 sm:py-9 text-center shadow-[0_25px_70px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-all duration-[1500ms] ${isOpening ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
          }`}
      >
        <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C5A059]/45" />

        <FloralCornerSVG className="pointer-events-none absolute top-2 left-2 w-14 h-14" />
        <FloralCornerSVG className="pointer-events-none absolute top-2 right-2 w-14 h-14 -scale-x-100" />
        <FloralCornerSVG className="pointer-events-none absolute bottom-2 left-2 w-14 h-14 -scale-y-100" />
        <FloralCornerSVG className="pointer-events-none absolute bottom-2 right-2 w-14 h-14 -scale-x-100 -scale-y-100" />

        <div className="relative z-10 flex flex-col items-center">
          <GaneshEmblem
            src={WEDDING_CONFIG.ganeshImage}
            className="w-24 h-24 sm:w-28 sm:h-28 mb-2"
          />

          <p className="font-marathi-serif text-sm sm:text-base font-semibold text-[#7A0E24]">
            || श्री गणेशाय नमः ||
          </p>

          <p className="mt-2 font-marathi-display text-lg text-[#C5A059]">
            सस्नेह निमंत्रण
          </p>

          {guestName && (
            <p className="mt-1.5 rounded-full border border-[#D4AF37]/55 bg-[#FCE8EE]/80 px-4 py-1 font-marathi-serif text-sm sm:text-base font-bold text-[#5C0A1B] shadow-sm">
              सप्रेम निमंत्रण — {guestName}
            </p>
          )}

          <p className="mt-1 font-marathi-serif text-sm text-[#6B424A]">
            आमच्या परिवारासमवेत
          </p>

          <h1 className="mt-3 font-marathi-calligraphy text-4xl sm:text-5xl leading-snug gold-shimmer-text drop-shadow-sm">
            {WEDDING_CONFIG.couple.groom.firstName}
            <span className="block text-2xl sm:text-3xl my-1 text-[#5C0A1B] font-marathi-cursive">
              आणि
            </span>
            {WEDDING_CONFIG.couple.bride.firstName}
          </h1>

          <GoldFiligreeDivider className="my-3.5" />

          <p className="font-marathi-serif text-lg sm:text-xl font-bold text-[#5C0A1B]">
            {WEDDING_CONFIG.wedding.displayDate}
          </p>
          <p className="text-xs sm:text-sm text-[#7A5259] mt-1">
            {WEDDING_CONFIG.wedding.venueShort}
          </p>

          {/* निमंत्रण उघडा बटण */}
          <button
            type="button"
            onClick={onOpen}
            className="animate-open-invite group relative mt-6 inline-flex items-center gap-2.5 overflow-hidden rounded-full border-2 border-[#EBD083] bg-gradient-to-r from-[#5C0A1B] via-[#7A0E24] to-[#5C0A1B] px-8 py-3.5 text-base font-semibold text-[#FDF8F2] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="animate-open-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F4DB8D]/45 to-transparent"
            />
            <Sparkles className="relative z-10 w-4 h-4 text-[#F4DB8D] animate-pulse transition-transform duration-300 group-hover:rotate-12" />
            <span className="relative z-10">निमंत्रण उघडा</span>
          </button>

          <p className="mt-3 text-[11px] text-[#8C646B]">
            पत्रिका पाहण्यासाठी आणि संगीत सुरू करण्यासाठी क्लिक करा
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * २. फ्लोटिंग म्युझिक प्लेयर (FLOATING MUSIC PLAYER)
 * ============================================================================
 */
const FloatingMusicPlayer = ({ isPlaying, isMuted, onTogglePlay, onToggleMute }) => (
  <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-[#D4AF37]/65 bg-[#5C0A1B]/[0.92] px-3 py-2 text-[#FDF8F2] shadow-[0_8px_28px_rgba(69,6,19,0.45)] backdrop-blur-md">
    <div className="flex items-end gap-[2.5px] h-4 px-1" aria-hidden="true">
      <span
        className={`w-[2.5px] rounded-full bg-[#F4DB8D] ${isPlaying && !isMuted ? 'audio-bar-1' : 'h-1.5 opacity-50'
          }`}
      />
      <span
        className={`w-[2.5px] rounded-full bg-[#F4DB8D] ${isPlaying && !isMuted ? 'audio-bar-2' : 'h-2.5 opacity-50'
          }`}
      />
      <span
        className={`w-[2.5px] rounded-full bg-[#F4DB8D] ${isPlaying && !isMuted ? 'audio-bar-3' : 'h-1.5 opacity-50'
          }`}
      />
    </div>

    <button
      type="button"
      onClick={onTogglePlay}
      aria-label={isPlaying ? 'संगीत थांबवा' : 'संगीत सुरू करा'}
      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37]/20 hover:bg-[#D4AF37]/35 transition-colors cursor-pointer"
    >
      {isPlaying ? (
        <Pause className="w-4 h-4 text-[#F4DB8D]" />
      ) : (
        <Play className="w-4 h-4 text-[#F4DB8D] ml-0.5" />
      )}
    </button>

    <button
      type="button"
      onClick={onToggleMute}
      aria-label={isMuted ? 'आवाज सुरू करा' : 'आवाज बंद करा'}
      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37]/20 hover:bg-[#D4AF37]/35 transition-colors cursor-pointer"
    >
      {isMuted ? (
        <VolumeX className="w-4 h-4 text-[#FCE8EE]" />
      ) : (
        <Volume2 className="w-4 h-4 text-[#F4DB8D]" />
      )}
    </button>
  </div>
);

/**
 * ============================================================================
 * ३. मुख्य हिरो व वर-वधू परिचय (HERO & BRIDE AND GROOM SECTION)
 * ============================================================================
 */
const HeroAndCoupleSection = ({ onWhatsAppShare, hasOpened, guestName }) => {
  const { bride, groom, quote } = WEDDING_CONFIG.couple;
  const groomRef = useRef(null);
  const brideRef = useRef(null);
  const [groomVisible, setGroomVisible] = useState(false);
  const [brideVisible, setBrideVisible] = useState(false);

  useEffect(() => {
    const setupObserver = (el, setter) => {
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setter(true);
            observer.unobserve(el);
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
      return observer;
    };

    const obs1 = setupObserver(groomRef.current, setGroomVisible);
    const obs2 = setupObserver(brideRef.current, setBrideVisible);
    return () => {
      obs1?.disconnect();
      obs2?.disconnect();
    };
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* शाही झरोका हिरो बॅनर */}
      <header className="relative flex min-h-[88vh] flex-col items-center justify-center bg-gradient-to-b from-[#5C0A1B] via-[#7A0E24] to-[#FDF8F2] px-4 pt-14 pb-20 text-center">
        <div className="pointer-events-none absolute top-6 inset-x-0 flex justify-center">
          <MandalaSVG
            className="w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] text-[#D4AF37] animate-slow-spin"
            opacity={0.14}
          />
        </div>

        <div className="relative z-10 w-full max-w-lg jharokha-arch border-2 border-[#D4AF37]/85 bg-[#FDF8F2]/95 px-6 pt-12 pb-10 shadow-[0_20px_60px_rgba(69,6,19,0.3)]">
          <div className="pointer-events-none absolute inset-2.5 jharokha-arch border border-[#C5A059]/45" />

          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE8EE] px-4 py-1 text-xs font-semibold text-[#5C0A1B] border border-[#D4AF37]/40">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              || श्री गणेशाय नमः ||
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            </span>

            {guestName && (
              <p className="mt-3 rounded-full border border-[#D4AF37]/50 bg-[#FAF0E6] px-4 py-1 font-marathi-serif text-xs sm:text-sm font-semibold text-[#5C0A1B]">
                सप्रेम निमंत्रण — {guestName}
              </p>
            )}

            <p className="mt-4 font-marathi-display text-lg sm:text-xl text-[#7A0E24]">
              शुभविवाह सोहळा
            </p>

            <h1 className="mt-3 font-marathi-calligraphy text-4xl sm:text-6xl leading-tight flex flex-col sm:flex-row sm:flex-wrap items-center sm:items-baseline justify-center gap-y-1.5 sm:gap-x-3">
              <span className="inline-flex items-baseline justify-center gap-x-2.5">
                <span
                  className={`inline-flex items-baseline gap-1.5 transition-all duration-[1600ms] ease-out delay-[400ms] ${hasOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                    }`}
                >
                  <span className="font-marathi-serif text-base sm:text-xl font-semibold text-[#7A0E24]">
                    {groom.prefix}
                  </span>
                  <span className="gold-shimmer-text">{groom.firstName}</span>
                </span>
                <span
                  className={`inline-block text-2xl sm:text-3xl gold-shimmer-text transition-all duration-[1200ms] ease-out delay-[1300ms] ${hasOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                    }`}
                >
                  आणि
                </span>
              </span>
              <span
                className={`inline-flex items-baseline gap-1.5 transition-all duration-[1600ms] ease-out delay-[2000ms] ${hasOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
              >
                <span className="font-marathi-serif text-base sm:text-xl font-semibold text-[#7A0E24]">
                  {bride.prefix}
                </span>
                <span className="gold-shimmer-text">{bride.firstName}</span>
              </span>
            </h1>

            <GoldFiligreeDivider className="my-4" />

            <p
              className={`font-marathi-serif text-xl sm:text-2xl font-bold text-[#5C0A1B] transition-all duration-[1500ms] ease-out delay-[3000ms] ${hasOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
            >
              {WEDDING_CONFIG.wedding.displayDate}
            </p>
            <p
              className={`mt-1 text-xs sm:text-sm font-medium text-[#7A5259] transition-all duration-[1500ms] ease-out delay-[3900ms] ${hasOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
            >
              {WEDDING_CONFIG.wedding.venueName}, पुणे
            </p>

            <div
              className={`mt-7 flex flex-wrap items-center justify-center gap-3 transition-all duration-[1500ms] ease-out delay-[4800ms] ${hasOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
            >
              <a
                href="#blessings"
                className="inline-flex items-center gap-2 rounded-full bg-[#5C0A1B] px-6 py-2.5 text-sm font-semibold text-[#FDF8F2] shadow-md transition hover:bg-[#7A0E24]"
              >
                <Sparkles className="w-4 h-4 text-[#F4DB8D]" />
                निमंत्रक व शुभ अक्षता
              </a>
              <button
                type="button"
                onClick={onWhatsAppShare}
                className="inline-flex items-center gap-2 rounded-full border border-[#C5A059] bg-[#FDF8F2] px-5 py-2.5 text-sm font-semibold text-[#5C0A1B] shadow-sm transition hover:bg-[#FCE8EE]/70 cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-[#C5A059]" />
                व्हॉट्सॲपवर शेअर करा
              </button>
            </div>
          </div>
        </div>

        <a
          href="#couple"
          aria-label="वर-वधू परिचय पहा"
          className={`relative z-10 mt-8 inline-flex flex-col items-center text-xs sm:text-sm font-medium text-[#5C0A1B]/90 hover:text-[#5C0A1B] transition-all duration-[1200ms] ease-out delay-[5800ms] ${hasOpened
            ? 'opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 translate-y-4'
            }`}
        >
          <span className="animate-bounce">खाली स्क्रोल करा</span>
          <ChevronDown className="w-5 h-5 mt-1 animate-bounce text-[#D4AF37]" />
        </a>
      </header>

      {/* वर-वधू परिचय */}
      <RevealSection id="couple" className="mx-auto max-w-4xl px-4 py-14 sm:py-20 text-center">
        <p className="font-marathi-serif text-sm font-semibold text-[#C5A059]">
          सुखद मिलन
        </p>
        <h2 className="mt-1 font-marathi-calligraphy text-3xl sm:text-4xl text-[#5C0A1B]">
          वर-वधू परिचय
        </h2>
        <GoldFiligreeDivider />

        <div className="mt-10 grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
          {/* वर कार्ड */}
          <div ref={groomRef} className="flex flex-col items-center">
            <div
              className={`relative p-2 rounded-full bg-gradient-to-tr from-[#5C0A1B] via-[#F4DB8D] to-[#D4AF37] shadow-xl transition-all duration-[1400ms] ease-out delay-[200ms] ${groomVisible
                ? 'opacity-100 scale-100 translate-y-0'
                : 'opacity-0 scale-90 translate-y-6'
                }`}
            >
              <div className="h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-full border-4 border-[#FDF8F2] bg-[#FCE8EE]">
                <img
                  src={groom.photo}
                  alt={`${groom.prefix} ${groom.firstName} ${groom.lastName}`}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
            <div
              className={`flex flex-col items-center transition-all duration-[1400ms] ease-out delay-[900ms] ${groomVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
            >
              <span className="mt-4 rounded-full bg-[#FCE8EE] px-3 py-0.5 text-xs font-semibold text-[#7A0E24] border border-[#D4AF37]/40">
                {groom.title}
              </span>
              <h3 className="mt-2 font-marathi-calligraphy text-3xl sm:text-4xl text-[#5C0A1B]">
                {groom.prefix} {groom.firstName} {groom.lastName}
              </h3>
              <p className="mt-2 font-marathi-serif text-sm sm:text-base font-medium text-[#7A4A53]">
                {groom.parents}
              </p>
              <p className="mt-2 max-w-xs text-xs sm:text-sm leading-relaxed text-[#5C3A40]">
                {groom.bio}
              </p>
            </div>
          </div>

          {/* हृदयाचे अ‍ॅनिमेशन */}
          <div className="flex flex-col items-center justify-center py-2">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#FCE8EE]/90 shadow-inner">
              <Heart className="w-7 h-7 fill-[#7A0E24] text-[#7A0E24] animate-pulse-gentle" />
            </div>
            <span className="mt-2 font-marathi-cursive text-base text-[#C5A059]">
              शुभमंगल
            </span>
          </div>

          {/* वधू कार्ड */}
          <div ref={brideRef} className="flex flex-col items-center">
            <div
              className={`relative p-2 rounded-full bg-gradient-to-tr from-[#D4AF37] via-[#F4DB8D] to-[#5C0A1B] shadow-xl transition-all duration-[1400ms] ease-out delay-[300ms] ${brideVisible
                ? 'opacity-100 scale-100 translate-y-0'
                : 'opacity-0 scale-90 translate-y-6'
                }`}
            >
              <div className="h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-full border-4 border-[#FDF8F2] bg-[#FCE8EE]">
                <img
                  src={bride.photo}
                  alt={`${bride.prefix} ${bride.firstName} ${bride.lastName}`}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
            <div
              className={`flex flex-col items-center transition-all duration-[1400ms] ease-out delay-[1000ms] ${brideVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
            >
              <span className="mt-4 rounded-full bg-[#FCE8EE] px-3 py-0.5 text-xs font-semibold text-[#7A0E24] border border-[#D4AF37]/40">
                {bride.title}
              </span>
              <h3 className="mt-2 font-marathi-calligraphy text-3xl sm:text-4xl text-[#5C0A1B]">
                {bride.prefix} {bride.firstName} {bride.lastName}
              </h3>
              <p className="mt-2 font-marathi-serif text-sm sm:text-base font-medium text-[#7A4A53]">
                {bride.parents}
              </p>
              <p className="mt-2 max-w-xs text-xs sm:text-sm leading-relaxed text-[#5C3A40]">
                {bride.bio}
              </p>
            </div>
          </div>
        </div>

        {/* मराठी प्रेमळ सुविचार (Kalam फॉन्ट) */}
        <blockquote className="mx-auto mt-12 max-w-2xl rounded-2xl border border-[#D4AF37]/50 bg-gradient-to-r from-[#FDF8F2] via-[#FCE8EE]/60 to-[#FDF8F2] px-6 py-6 font-marathi-cursive text-xl sm:text-2xl leading-relaxed text-[#5C0A1B] shadow-sm">
          {quote}
        </blockquote>
      </RevealSection>
    </div>
  );
};

/**
 * ============================================================================
 * ४. शुभमंगल सोहळा पत्रिका कार्ड (WEDDING INVITATION DETAILS CARD)
 * ============================================================================
 */
const InvitationDetailsSection = () => {
  const { shortDate, dayOfWeek, muhurat, muhuratNote, venueName, venueAddress, invitationMessage } =
    WEDDING_CONFIG.wedding;
  const gridRef = useRef(null);
  const [cardsVisible, setCardsVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCardsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <RevealSection id="details" className="mx-auto max-w-3xl px-4 py-12">
      <div className="relative rounded-2xl border-2 border-[#D4AF37] bg-[#FAF0E6]/70 p-6 sm:p-10 text-center shadow-[0_14px_45px_rgba(92,10,27,0.12)]">
        <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C5A059]/55" />
        <FloralCornerSVG className="pointer-events-none absolute top-2 left-2 w-12 h-12" />
        <FloralCornerSVG className="pointer-events-none absolute top-2 right-2 w-12 h-12 -scale-x-100" />
        <FloralCornerSVG className="pointer-events-none absolute bottom-2 left-2 w-12 h-12 -scale-y-100" />
        <FloralCornerSVG className="pointer-events-none absolute bottom-2 right-2 w-12 h-12 -scale-x-100 -scale-y-100" />

        <div className="relative z-10">
          <GaneshEmblem
            src={WEDDING_CONFIG.ganeshImage}
            className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-2"
          />
          <p className="font-marathi-serif text-sm font-semibold text-[#C5A059]">
            || श्री गणेशाय नमः ||
          </p>
          <h2 className="mt-1 font-marathi-calligraphy text-3xl sm:text-4xl text-[#5C0A1B]">
            शुभमंगल सोहळा
          </h2>
          <GoldFiligreeDivider />

          <p className="mx-auto max-w-xl font-marathi-serif text-base sm:text-lg leading-relaxed text-[#4D262E]">
            {invitationMessage}
          </p>

          <div ref={gridRef} className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div
              className={`rounded-xl border border-[#D4AF37]/45 bg-[#FDF8F2] p-4 shadow-sm transition-all duration-[1500ms] ease-out delay-300 ${cardsVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'
                }`}
            >
              <Calendar className="w-6 h-6 mx-auto text-[#7A0E24]" />
              <p className="mt-2 text-xs font-semibold text-[#9C6F3B]">तारीख व वार</p>
              <p className="mt-1 font-marathi-serif text-lg font-bold text-[#5C0A1B]">{shortDate}</p>
              <p className="text-xs font-medium text-[#7A5259]">{dayOfWeek}</p>
            </div>

            <div
              className={`rounded-xl border border-[#D4AF37]/45 bg-[#FDF8F2] p-4 shadow-sm transition-all duration-[1500ms] ease-out delay-[1200ms] ${cardsVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'
                }`}
            >
              <Clock className="w-6 h-6 mx-auto text-[#7A0E24]" />
              <p className="mt-2 text-xs font-semibold text-[#9C6F3B]">शुभमुहूर्त</p>
              <p className="mt-1 font-marathi-serif text-lg font-bold text-[#5C0A1B]">{muhurat}</p>
              <p className="text-xs font-medium text-[#7A5259]">{muhuratNote}</p>
            </div>

            <div
              className={`rounded-xl border border-[#D4AF37]/45 bg-[#FDF8F2] p-4 shadow-sm transition-all duration-[1500ms] ease-out delay-[2100ms] ${cardsVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'
                }`}
            >
              <MapPin className="w-6 h-6 mx-auto text-[#7A0E24]" />
              <p className="mt-2 text-xs font-semibold text-[#9C6F3B]">विवाह स्थळ</p>
              <p className="mt-1 font-marathi-serif text-base font-bold text-[#5C0A1B] leading-snug">
                {venueName}
              </p>
            </div>
          </div>

          <div
            className={`mt-5 rounded-xl border border-[#D4AF37]/35 bg-white/80 px-4 py-3 text-xs sm:text-sm text-[#5C3A40] transition-all duration-[1500ms] ease-out delay-[3000ms] ${cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
          >
            <span className="font-bold text-[#5C0A1B]">पूर्ण पत्ता: </span>
            {venueAddress}
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

/**
 * ============================================================================
 * ५. शुभविवाहास उरलेला वेळ (LIVE COUNTDOWN TIMER)
 * ============================================================================
 */
const CountdownSection = () => {
  const calculateTimeLeft = useCallback(() => {
    const target = new Date(WEDDING_CONFIG.wedding.dateISO).getTime();
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      finished: false,
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }, []);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  const boxes = [
    { label: 'दिवस', value: timeLeft.days },
    { label: 'तास', value: timeLeft.hours },
    { label: 'मिनिटे', value: timeLeft.minutes },
    { label: 'सेकंद', value: timeLeft.seconds },
  ];

  return (
    <RevealSection className="relative my-10 bg-gradient-to-r from-[#4A0716] via-[#5C0A1B] to-[#7A0E24] py-14 px-4 text-center text-[#FDF8F2] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <MandalaSVG className="w-[380px] h-[380px] text-[#D4AF37] animate-slow-spin" opacity={0.1} />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="font-marathi-serif text-sm text-[#F4DB8D]">
          आतुरता मंगल क्षणाची
        </p>
        <h2 className="mt-1 font-marathi-calligraphy text-3xl sm:text-4xl text-[#FDF8F2]">
          शुभविवाहास उरलेला वेळ
        </h2>

        {timeLeft.finished ? (
          <div className="mt-8 rounded-2xl border border-[#D4AF37]/60 bg-[#FDF8F2]/10 px-6 py-6 backdrop-blur-sm">
            <p className="font-marathi-calligraphy text-3xl text-[#F4DB8D]">
              शुभविवाह सोहळा सुरू झाला आहे!
            </p>
            <p className="mt-2 text-sm text-[#FCE8EE]">
              {WEDDING_CONFIG.couple.groom.firstName} आणि {WEDDING_CONFIG.couple.bride.firstName} यांना सुखी वैवाहिक जीवनासाठी मनःपूर्वक शुभेच्छा!
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-4 gap-2.5 sm:gap-5 max-w-xl mx-auto">
            {boxes.map((item) => (
              <div
                key={item.label}
                className="jharokha-arch border border-[#D4AF37]/80 bg-[#450613]/80 px-2 py-4 sm:py-6 shadow-lg backdrop-blur-sm"
              >
                <div className="font-marathi-display text-3xl sm:text-5xl text-[#F4DB8D] tabular-nums">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="mt-1 text-xs sm:text-sm font-medium text-[#FCE8EE]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </RevealSection>
  );
};

/**
 * ============================================================================
 * ६. विवाह सोहळ्याची रूपरेषा (WEDDING EVENTS TIMELINE)
 * ============================================================================
 */
const EventIcon = ({ type, className }) => {
  switch (type) {
    case 'sun':
      return <Sun className={className} />;
    case 'flower':
      return <Flower2 className={className} />;
    case 'music':
      return <Music className={className} />;
    case 'crown':
      return <Crown className={className} />;
    case 'wine':
      return <Wine className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};

const EventsTimelineSection = () => (
  <RevealSection id="events" className="mx-auto max-w-4xl px-4 py-14">
    <div className="text-center">
      <p className="font-marathi-serif text-sm font-semibold text-[#C5A059]">
        मंगल कार्यक्रम
      </p>
      <h2 className="mt-1 font-marathi-calligraphy text-3xl sm:text-4xl text-[#5C0A1B]">
        विवाह सोहळ्याची रूपरेषा
      </h2>
      <GoldFiligreeDivider />
    </div>

    <div className="relative mt-10">
      <div
        className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#D4AF37]/20 via-[#D4AF37] to-[#D4AF37]/20"
        aria-hidden="true"
      />

      <div className="space-y-8">
        {WEDDING_CONFIG.events.map((event, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={event.id}
              className={`relative flex flex-col sm:flex-row items-start sm:items-center ${isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
            >
              {/* टाइमलाईन आयकॉन */}
              <div className="absolute left-5 sm:left-1/2 -translate-x-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#FDF8F2] shadow-md">
                <EventIcon type={event.icon} className="w-5 h-5 text-[#7A0E24]" />
              </div>

              {/* कार्यक्रम कार्ड */}
              <div
                className={`ml-14 sm:ml-0 w-[calc(100%-3.5rem)] sm:w-[46%] rounded-2xl border ${event.accentBorder} ${event.accentBg} p-5 shadow-sm transition-all duration-300 hover:shadow-md`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className={`font-marathi-calligraphy text-2xl ${event.accentText}`}>
                    {event.title}
                  </h3>
                  <span className="rounded-full bg-white/85 px-3 py-0.5 text-[11px] font-semibold text-[#5C0A1B] border border-[#D4AF37]/40">
                    {event.date}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#4D262E]">
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 shrink-0 text-[#C5A059]" />
                    <span>{event.time}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 shrink-0 text-[#C5A059]" />
                    <span>{event.location}</span>
                  </p>
                </div>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5C3A40]">
                  {event.description}
                </p>

                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-[#5C0A1B]">
                  <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                  <span>पोशाख: {event.dressCode}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </RevealSection>
);

/**
 * ============================================================================
 * लाईव्ह भेटी व आकडेवारी काउंटर (LIVE VISITOR COUNTER)
 * ============================================================================
 */
const COUNTER_NAMESPACE = 'rohanpatange84-wedding-sachin-aarti';
const STATS_RESET_PASSWORD = '2110';
let cachedEpochPromise = null;

const getCurrentEpoch = (forceRefresh = false) => {
  if (typeof window === 'undefined') return Promise.resolve(0);
  if (!cachedEpochPromise || forceRefresh) {
    cachedEpochPromise = fetch(`https://abacus.jasoncameron.dev/get/${COUNTER_NAMESPACE}/epoch`)
      .then(async (res) => {
        if (!res.ok) return 0;
        const data = await res.json();
        return typeof data?.value === 'number' && data.value >= 0 ? data.value : 0;
      })
      .catch(() => 0);
  }
  return cachedEpochPromise;
};

const getCounterKey = (key, epoch) => (epoch > 0 ? `${key}-r${epoch}` : key);

const hitGlobalCounter = async (key) => {
  if (typeof window === 'undefined') return;
  try {
    const epoch = await getCurrentEpoch();
    await fetch(`https://abacus.jasoncameron.dev/hit/${COUNTER_NAMESPACE}/${getCounterKey(key, epoch)}`);
  } catch {
    // शांतपणे पुढे जा
  }
};

const fetchGlobalStats = async () => {
  const keys = ['visits', 'opens', 'scrolled_end', 'akshata', 'shares', 'maps'];
  const epoch = await getCurrentEpoch(true);
  const entries = await Promise.all(
    keys.map(async (key) => {
      try {
        const res = await fetch(
          `https://abacus.jasoncameron.dev/get/${COUNTER_NAMESPACE}/${getCounterKey(key, epoch)}`
        );
        if (!res.ok) return [key, 0];
        const data = await res.json();
        return [key, typeof data?.value === 'number' && data.value >= 0 ? data.value : 0];
      } catch {
        return [key, 0];
      }
    })
  );
  return Object.fromEntries(entries);
};

const resetGlobalStats = async () => {
  const res = await fetch(`https://abacus.jasoncameron.dev/hit/${COUNTER_NAMESPACE}/epoch`);
  if (!res.ok) throw new Error('Reset failed');
  const data = await res.json();
  const nextEpoch = typeof data?.value === 'number' && data.value > 0 ? data.value : 1;
  cachedEpochPromise = Promise.resolve(nextEpoch);
  try {
    sessionStorage.removeItem('wedding_visit_counted');
    sessionStorage.removeItem('wedding_scroll_end_counted');
  } catch {
    // ignore storage errors
  }
  return { visits: 0, opens: 0, scrolled_end: 0, akshata: 0, shares: 0, maps: 0 };
};

/**
 * ============================================================================
 * ७. विवाह स्थळ आणि मार्ग (LOCATION & NAVIGATION)
 * ============================================================================
 */
const LocationSection = () => (
  <RevealSection id="location" className="mx-auto max-w-4xl px-4 py-14 text-center">
    <p className="font-marathi-serif text-sm font-semibold text-[#C5A059]">
      स्थळ माहिती
    </p>
    <h2 className="mt-1 font-marathi-calligraphy text-3xl sm:text-4xl text-[#5C0A1B]">
      विवाह स्थळ आणि मार्ग
    </h2>
    <GoldFiligreeDivider />

    <p className="font-marathi-serif text-xl font-bold text-[#5C0A1B]">
      {WEDDING_CONFIG.wedding.venueName}
    </p>
    <p className="mt-1 text-xs sm:text-sm text-[#6E4950] max-w-lg mx-auto">
      {WEDDING_CONFIG.wedding.venueAddress}
    </p>

    <div className="mt-7 overflow-hidden rounded-2xl border-2 border-[#D4AF37] bg-white p-1.5 shadow-lg">
      <div className="overflow-hidden rounded-xl">
        <iframe
          title="विवाह स्थळ नकाशा"
          src={WEDDING_CONFIG.wedding.mapsEmbedUrl}
          className="h-64 sm:h-80 w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>

    <div className="mt-6">
      <a
        href={WEDDING_CONFIG.wedding.mapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => hitGlobalCounter('maps')}
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5C0A1B] to-[#7A0E24] px-7 py-3 text-sm font-semibold text-[#FDF8F2] shadow-md transition hover:scale-105 hover:shadow-lg"
      >
        <Navigation className="w-4 h-4 text-[#F4DB8D]" />
        गुगल मॅपवर मार्ग पहा
      </a>
    </div>
  </RevealSection>
);

/**
 * ============================================================================
 * ८. सुंदर क्षणचित्रे (PHOTO GALLERY WITH LIGHTBOX)
 * ============================================================================
 */
const GallerySection = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const photos = WEDDING_CONFIG.gallery;

  const openLightbox = (idx) => setActiveIndex(idx);
  const closeLightbox = () => setActiveIndex(null);

  const showPrev = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      setActiveIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
    },
    [photos.length]
  );

  const showNext = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      setActiveIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
    },
    [photos.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, showPrev, showNext]);

  return (
    <RevealSection id="gallery" className="mx-auto max-w-5xl px-4 py-14 text-center">
      <p className="font-marathi-serif text-sm font-semibold text-[#C5A059]">
        आठवणींचा अल्बम
      </p>
      <h2 className="mt-1 font-marathi-calligraphy text-3xl sm:text-4xl text-[#5C0A1B]">
        सुंदर क्षणचित्रे
      </h2>
      <GoldFiligreeDivider />

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => openLightbox(idx)}
            className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-[#D4AF37]/55 bg-[#FCE8EE] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37] cursor-pointer"
          >
            <img
              src={photo.url}
              alt={photo.caption}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#450613]/85 via-[#450613]/35 to-transparent p-3 text-left">
              <p className="font-marathi-serif text-sm sm:text-base text-[#FDF8F2]">
                {photo.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* लाईटबॉक्स मोडल */}
      {activeIndex !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="फोटो गॅलरी"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="बंद करा"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="मागील फोटो"
            className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-3xl overflow-hidden rounded-2xl border border-[#D4AF37]/60 bg-[#26060D] shadow-2xl"
          >
            <img
              src={photos[activeIndex].url}
              alt={photos[activeIndex].caption}
              className="max-h-[72vh] w-full object-contain"
            />
            <div className="px-5 py-3 text-center">
              <p className="font-marathi-serif text-lg text-[#F4DB8D]">
                {photos[activeIndex].caption}
              </p>
              <p className="text-xs text-[#FCE8EE]/70">
                {activeIndex + 1} / {photos.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="पुढील फोटो"
            className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </RevealSection>
  );
};

/**
 * ============================================================================
 * ९. निमंत्रक व शुभ अक्षता वर्षाव (HOSTS & DIGITAL AKSHATA BLESSINGS)
 * ============================================================================
 */
const AKSHATA_COLORS = ['#D4AF37', '#F4DB8D', '#E11D48', '#F59E0B', '#FB7185', '#B45309'];
const AKSHATA_PARTICLES = Array.from({ length: 64 }, (_, idx) => ({
  id: idx,
  left: `${2 + ((idx * 17) % 96)}%`,
  delay: `${(idx % 8) * 0.09}s`,
  duration: `${2.1 + (idx % 5) * 0.32}s`,
  drift: `${(idx % 2 === 0 ? 1 : -1) * (25 + (idx % 6) * 14)}px`,
  color: AKSHATA_COLORS[idx % AKSHATA_COLORS.length],
  isPetal: idx % 3 !== 0,
  sizeClass:
    idx % 4 === 0
      ? 'w-3.5 h-4'
      : idx % 4 === 1
        ? 'w-3 h-3'
        : idx % 4 === 2
          ? 'w-2.5 h-4'
          : 'w-3 h-3.5',
}));

const BlessingsAndHostsSection = () => {
  const [akshataCount, setAkshataCount] = useState(0);
  const [showerKey, setShowerKey] = useState(0);
  const [showShower, setShowShower] = useState(false);

  const { bride, groom } = WEDDING_CONFIG.couple;
  const { venueName, venueAddress } = WEDDING_CONFIG.wedding;
  const { subtext, families, kidsNote, lunchNote } = WEDDING_CONFIG.hosts;

  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `शुभविवाह सोहळा: ${groom.firstName} आणि ${bride.firstName}`
  )}&dates=20270215T070500Z/20270215T103000Z&details=${encodeURIComponent(
    `${groom.prefix} ${groom.firstName} ${groom.lastName} आणि ${bride.prefix} ${bride.firstName} ${bride.lastName} यांचा शुभविवाह सोहळा.`
  )}&location=${encodeURIComponent(`${venueName}, ${venueAddress}`)}`;

  useEffect(() => {
    if (!showShower) return;
    const timer = setTimeout(() => setShowShower(false), 3800);
    return () => clearTimeout(timer);
  }, [showerKey, showShower]);

  const handleAkshataShower = () => {
    const nextCount = akshataCount + 1;
    setAkshataCount(nextCount);
    setShowerKey((prev) => prev + 1);
    setShowShower(true);
    hitGlobalCounter('akshata');
  };

  return (
    <RevealSection id="blessings" className="mx-auto max-w-3xl px-4 py-14">
      {/* पूर्ण स्क्रीनवर भव्य शुभ अक्षता व पुष्पवृष्टी अ‍ॅनिमेशन */}
      {showShower && (
        <div
          key={showerKey}
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          aria-hidden="true"
        >
          {AKSHATA_PARTICLES.map((p) => (
            <span
              key={p.id}
              style={{
                left: p.left,
                backgroundColor: p.color,
                '--drift': p.drift,
                animation: `akshataFall ${p.duration} cubic-bezier(0.25, 0.46, 0.45, 0.94) ${p.delay} forwards`,
                boxShadow: `0 0 10px ${p.color}88`,
              }}
              className={`absolute top-0 ${p.sizeClass} ${p.isPetal ? 'rounded-tl-full rounded-br-full' : 'rounded-full'
                }`}
            />
          ))}
        </div>
      )}

      <div
        className="relative overflow-hidden rounded-2xl border-2 border-[#D4AF37] bg-gradient-to-b from-[#FDF8F2] to-[#FCE8EE]/50 p-6 sm:p-10 shadow-lg"
        style={
          showShower
            ? { animation: 'akshataCardGlow 1.1s ease-out forwards' }
            : undefined
        }
      >
        <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C5A059]/45" />

        {/* भाग १: निमंत्रक व बालगोपाळ (प्रथम) */}
        <div className="relative z-10 text-center">
          <p className="font-marathi-serif text-sm font-semibold text-[#C5A059]">
            आपले नम्र
          </p>
          <h2 className="mt-1 font-marathi-calligraphy text-3xl sm:text-4xl text-[#5C0A1B]">
            निमंत्रक परिवार
          </h2>
          <GoldFiligreeDivider />
          <p className="text-xs sm:text-sm text-[#6E4950]">{subtext}</p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {families.map((fam) => {
              const cleanPhone = fam.phone.replace(/\D/g, '');
              return (
                <div
                  key={fam.familyName}
                  className="rounded-xl border border-[#D4AF37]/50 bg-white/90 p-4 shadow-sm"
                >
                  <p className="text-xs font-semibold text-[#9C6F3B]">{fam.familyName}</p>
                  <p className="mt-1.5 font-marathi-serif text-base font-bold text-[#5C0A1B]">
                    {fam.names}
                  </p>
                  <p className="mt-0.5 text-xs text-[#7A5259]">{fam.place}</p>

                  {cleanPhone && (
                    <div className="mt-3 flex items-center justify-center gap-2">
                      <a
                        href={`tel:${fam.phone}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#5C0A1B] px-3.5 py-1.5 text-xs font-semibold text-[#FDF8F2] hover:bg-[#7A0E24]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#F4DB8D]" />
                        कॉल करा
                      </a>
                      <a
                        href={`https://wa.me/${cleanPhone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37] bg-[#FDF8F2] px-3.5 py-1.5 text-xs font-semibold text-[#5C0A1B] hover:bg-[#FCE8EE]"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#C5A059]" />
                        WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-[#D4AF37]/45 bg-[#FDF8F2] px-4 py-3 font-marathi-cursive text-base sm:text-lg text-[#5C0A1B]">
            {kidsNote}
          </div>

          <p className="mt-3 text-xs sm:text-sm font-semibold text-[#7A0E24]">
            {lunchNote}
          </p>
        </div>

        <GoldFiligreeDivider className="my-8" />

        {/* भाग २: डिजिटल शुभ अक्षता व कॅलेंडर (नंतर) */}
        <div className="relative z-10 text-center">
          <p className="font-marathi-serif text-sm font-semibold text-[#C5A059]">
            मंगलमय आशीर्वाद
          </p>
          <h3 className="mt-1 font-marathi-calligraphy text-2xl sm:text-3xl text-[#5C0A1B]">
            शुभ अक्षता वर्षाव
          </h3>

          <p className="mx-auto mt-2 max-w-lg font-marathi-serif text-sm sm:text-base text-[#5C3A40]">
            सस्नेह उपस्थित राहून {groom.firstName} आणि {bride.firstName} यांना आपल्या मंगल आशीर्वादांच्या शुभ अक्षता अर्पण कराव्यात.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleAkshataShower}
              className="animate-open-invite relative inline-flex items-center gap-2 overflow-hidden rounded-full border-2 border-[#EBD083] bg-gradient-to-r from-[#5C0A1B] via-[#7A0E24] to-[#5C0A1B] px-6 py-3 text-sm sm:text-base font-semibold text-[#FDF8F2] transition hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="animate-open-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F4DB8D]/45 to-transparent"
              />
              <Flower2 className="relative z-10 w-4 h-4 text-[#F4DB8D] animate-pulse" />
              <span className="relative z-10">वर-वधूस शुभ अक्षता अर्पण करा</span>
            </button>

            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-white px-5 py-3 text-sm font-semibold text-[#5C0A1B] shadow-sm transition hover:bg-[#FCE8EE]/60"
            >
              <CalendarPlus className="w-4 h-4 text-[#C5A059]" />
              कॅलेंडरमध्ये तारीख सेव्ह करा
            </a>
          </div>

          {akshataCount > 0 && (
            <div className="mx-auto mt-4 max-w-md rounded-xl border border-[#D4AF37] bg-white/95 px-4 py-3 text-xs sm:text-sm font-semibold text-[#5C0A1B] shadow-md">
              ✨ मंगलमय शुभ अक्षता व आशीर्वाद {groom.firstName} आणि {bride.firstName} पर्यंत पोहोचल्या! (अर्पण: {akshataCount})
            </div>
          )}
        </div>
      </div>
    </RevealSection>
  );
};

/**
 * ============================================================================
 * १०. व्हॉट्सॲप शेअर आणि फूटर (WHATSAPP SHARE & FOOTER)
 * ============================================================================
 */
const FooterSection = ({ onWhatsAppShare, hasOpened }) => {
  const [statsOpen, setStatsOpen] = useState(false);
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [showResetPrompt, setShowResetPrompt] = useState(false);
  const [resetPassword, setResetPassword] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);
  const [resetting, setResetting] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    if (!hasOpened) return;
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.unobserve(el);
          try {
            if (!sessionStorage.getItem('wedding_scroll_end_counted')) {
              sessionStorage.setItem('wedding_scroll_end_counted', '1');
              hitGlobalCounter('scrolled_end');
            }
          } catch {
            hitGlobalCounter('scrolled_end');
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasOpened]);

  const loadStats = async () => {
    setLoadingStats(true);
    const data = await fetchGlobalStats();
    setStats(data);
    setLoadingStats(false);
  };

  const handleOpenStats = () => {
    setStatsOpen(true);
    setShowResetPrompt(false);
    setResetPassword('');
    setResetError('');
    setResetSuccess(false);
    loadStats();
  };

  const handleConfirmReset = async (e) => {
    e.preventDefault();
    if (resetPassword.trim() !== STATS_RESET_PASSWORD) {
      setResetError('चुकीचा पासवर्ड! कृपया योग्य पासवर्ड टाका.');
      return;
    }
    setResetting(true);
    setResetError('');
    try {
      const freshZeroStats = await resetGlobalStats();
      setStats(freshZeroStats);
      setShowResetPrompt(false);
      setResetPassword('');
      setResetSuccess(true);
    } catch {
      setResetError('रीसेट करताना अडचण आली. पुन्हा प्रयत्न करा.');
    } finally {
      setResetting(false);
    }
  };

  const statItems = [
    { key: 'visits', label: 'एकूण भेटी (Visitors)' },
    { key: 'opens', label: 'निमंत्रण उघडले (Opened)' },
    { key: 'scrolled_end', label: 'शेवटपर्यंत पाहिले (Scrolled End)' },
    { key: 'akshata', label: 'शुभ अक्षता अर्पण' },
    { key: 'shares', label: 'व्हॉट्सॲप शेअर' },
    { key: 'maps', label: 'गुगल मॅप पाहिले' },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative mt-10 bg-gradient-to-b from-[#5C0A1B] to-[#3E0511] px-4 pt-14 pb-24 text-center text-[#FDF8F2] overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <MandalaSVG className="w-[340px] h-[340px] text-[#D4AF37]" opacity={0.08} />
      </div>

      <div className="relative z-10 mx-auto max-w-xl">
        <button
          type="button"
          onClick={onWhatsAppShare}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/80 bg-[#FDF8F2]/10 px-6 py-3 text-sm font-semibold text-[#FDF8F2] backdrop-blur-sm transition hover:bg-[#D4AF37]/25 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 text-[#F4DB8D]" />
          व्हॉट्सॲपवर निमंत्रण शेअर करा
        </button>

        <h3 className="mt-8 font-marathi-calligraphy text-4xl sm:text-5xl text-[#F4DB8D]">
          {WEDDING_CONFIG.couple.groom.firstName}{' '}
          <span className="text-2xl sm:text-3xl font-marathi-cursive">आणि</span>{' '}
          {WEDDING_CONFIG.couple.bride.firstName}
        </h3>

        <p className="mt-2 font-marathi-serif text-lg text-[#FCE8EE]">
          {WEDDING_CONFIG.wedding.shortDate}
        </p>

        <GoldFiligreeDivider className="my-5 opacity-80" />

        <p className="font-marathi-serif text-sm sm:text-base leading-relaxed text-[#FCE8EE]/90">
          आपल्या स्नेहपूर्ण उपस्थितीची आम्ही आतुरतेने वाट पाहत आहोत. धन्यवाद!
        </p>

        <div className="mt-6 flex flex-col items-center gap-3">
          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#D4AF37]">
            प्रेमाने बनवलेले <Heart className="w-3.5 h-3.5 fill-[#F4DB8D] text-[#F4DB8D]" />
          </p>

          <button
            type="button"
            onClick={handleOpenStats}
            aria-label="भेटींची आकडेवारी पहा"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#FDF8F2]/5 px-3 py-1 text-[11px] text-[#FCE8EE]/70 transition hover:border-[#D4AF37]/70 hover:text-[#F4DB8D] cursor-pointer"
          >
            <BarChart3 className="w-3.5 h-3.5 text-[#D4AF37]" />
            आकडेवारी पहा
          </button>
        </div>
      </div>

      {statsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setStatsOpen(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-2xl border-2 border-[#D4AF37] bg-[#FDF8F2] p-6 text-[#3A151D] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setStatsOpen(false)}
              aria-label="बंद करा"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FCE8EE] text-[#5C0A1B] hover:bg-[#D4AF37]/30 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="font-marathi-serif text-xs font-semibold text-[#C5A059]">
              लाईव्ह वेबसाईट स्टेटस
            </p>
            <h4 className="mt-1 font-marathi-calligraphy text-2xl text-[#5C0A1B]">
              निमंत्रण आकडेवारी
            </h4>
            <GoldFiligreeDivider className="my-3" />

            <div className="mt-3 space-y-2.5 text-left">
              {statItems.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between rounded-xl border border-[#D4AF37]/40 bg-white px-4 py-2.5 shadow-sm"
                >
                  <span className="text-xs sm:text-sm font-medium text-[#5C3A40]">
                    {item.label}
                  </span>
                  <span className="font-marathi-serif text-base font-bold text-[#5C0A1B]">
                    {loadingStats && !stats ? '...' : (stats?.[item.key] ?? 0)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setResetSuccess(false);
                  loadStats();
                }}
                disabled={loadingStats || resetting}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#5C0A1B] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FDF8F2] transition hover:bg-[#7A0E24] disabled:opacity-60 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-[#F4DB8D] ${loadingStats ? 'animate-spin' : ''}`} />
                {loadingStats ? 'लोड होत आहे...' : 'Refresh'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowResetPrompt((prev) => !prev);
                  setResetError('');
                  setResetSuccess(false);
                }}
                disabled={resetting}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D4AF37] bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#5C0A1B] transition hover:bg-[#FCE8EE] disabled:opacity-60 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#7A0E24]" />
                Reset
              </button>
            </div>

            {resetSuccess && (
              <p className="mt-3 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                ✓ सर्व आकडेवारी शून्यावरून (0) पुन्हा सुरू झाली आहे!
              </p>
            )}

            {showResetPrompt && (
              <form
                onSubmit={handleConfirmReset}
                className="mt-3 rounded-xl border border-[#D4AF37]/60 bg-white p-3 text-left shadow-sm"
              >
                <label
                  htmlFor="stats-reset-password"
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#5C0A1B]"
                >
                  <Lock className="w-3.5 h-3.5 text-[#C5A059]" />
                  रीसेट करण्यासाठी पासवर्ड टाका
                </label>
                <input
                  id="stats-reset-password"
                  type="password"
                  inputMode="numeric"
                  value={resetPassword}
                  onChange={(e) => {
                    setResetPassword(e.target.value);
                    if (resetError) setResetError('');
                  }}
                  placeholder="पासवर्ड टाका..."
                  className="mt-2 w-full rounded-lg border border-[#D4AF37]/65 bg-[#FDF8F2] px-3 py-2 text-sm text-[#3A151D] focus:border-[#5C0A1B] focus:outline-none"
                  autoFocus
                />
                {resetError && (
                  <p className="mt-1.5 text-[11px] font-semibold text-rose-700">{resetError}</p>
                )}
                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={resetting}
                    className="flex-1 rounded-full bg-[#5C0A1B] py-1.5 text-xs font-semibold text-[#FDF8F2] hover:bg-[#7A0E24] disabled:opacity-60 cursor-pointer"
                  >
                    {resetting ? 'रीसेट होत आहे...' : 'खात्री करा (Reset)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowResetPrompt(false);
                      setResetPassword('');
                      setResetError('');
                    }}
                    className="rounded-full border border-[#D4AF37]/60 px-3 py-1.5 text-xs font-semibold text-[#5C0A1B] hover:bg-[#FCE8EE] cursor-pointer"
                  >
                    रद्द करा
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};

/**
 * ============================================================================
 * मुख्य अ‍ॅप (MAIN APPLICATION COMPONENT)
 * ============================================================================
 */
export default function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const [selectedMusicUrl, setSelectedMusicUrl] = useState(() => {
    const songs = (WEDDING_CONFIG.musicPlaylist || []).filter(Boolean);
    if (songs.length === 0) return '';
    return songs[Math.floor(Math.random() * songs.length)];
  });

  const invitedGuest = (() => {
    if (typeof window === 'undefined') return '';
    const params = new URLSearchParams(window.location.search);
    return (params.get('to') || params.get('guest') || '').trim();
  })();

  const { audioRef, isPlaying, isMuted, play, togglePlay, toggleMute } = useWeddingAudio(
    selectedMusicUrl
  );

  useEffect(() => {
    try {
      if (!sessionStorage.getItem('wedding_visit_counted')) {
        sessionStorage.setItem('wedding_visit_counted', '1');
        hitGlobalCounter('visits');
      }
    } catch {
      hitGlobalCounter('visits');
    }
  }, []);

  const handleAudioError = () => {
    const defaultSong = (WEDDING_CONFIG.musicPlaylist || []).find(Boolean) || '';
    if (defaultSong && selectedMusicUrl !== defaultSong) {
      setSelectedMusicUrl(defaultSong);
    }
  };

  const handleOpenInvitation = () => {
    setIsOpening(true);
    play();
    hitGlobalCounter('opens');
    setTimeout(() => {
      setHasOpened(true);
    }, 1900);
  };

  const handleWhatsAppShare = () => {
    hitGlobalCounter('shares');
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : '';
    const fullText = `${WEDDING_CONFIG.whatsappMessage} ${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(fullText)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#FDF8F2] text-[#3A151D] selection:bg-[#5C0A1B] selection:text-[#FDF8F2]">
      <GlobalStyles />

      {selectedMusicUrl && (
        <audio
          ref={audioRef}
          src={selectedMusicUrl}
          loop
          preload="auto"
          onError={handleAudioError}
        />
      )}

      {!hasOpened && (
        <OpeningCover isOpening={isOpening} onOpen={handleOpenInvitation} guestName={invitedGuest} />
      )}

      {hasOpened && <FloatingPetals />}

      <main
        className={
          hasOpened
            ? 'opacity-100 transition-opacity duration-[1800ms]'
            : 'opacity-0 h-screen overflow-hidden'
        }
      >
        <HeroAndCoupleSection
          onWhatsAppShare={handleWhatsAppShare}
          hasOpened={hasOpened}
          guestName={invitedGuest}
        />
        <InvitationDetailsSection />
        <CountdownSection />
        <EventsTimelineSection />
        <LocationSection />
        <GallerySection />
        <BlessingsAndHostsSection />
        <FooterSection onWhatsAppShare={handleWhatsAppShare} hasOpened={hasOpened} />
      </main>

      {hasOpened && (
        <FloatingMusicPlayer
          isPlaying={isPlaying}
          isMuted={isMuted}
          onTogglePlay={togglePlay}
          onToggleMute={toggleMute}
        />
      )}
    </div>
  );
}
