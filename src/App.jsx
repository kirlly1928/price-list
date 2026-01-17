import React, { useState, useEffect, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import { getAnalytics } from "firebase/analytics"; 
import { 
  getAuth, 
  signInAnonymously, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  onSnapshot, 
  setDoc, 
  updateDoc 
} from 'firebase/firestore';
import { 
  Lock, 
  Unlock, 
  ChevronLeft, 
  ExternalLink, 
  Edit2, 
  Save, 
  Plus, 
  Trash2,
  Loader2,
  Drill,
  MessageSquare 
} from 'lucide-react';

// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: "AIzaSyBI0zs93I6K-K9eJ7aGUNWepXFWbh-cv5Y",
  authDomain: "planeta-obraz.firebaseapp.com",
  projectId: "planeta-obraz",
  storageBucket: "planeta-obraz.firebasestorage.app",
  messagingSenderId: "1016928325453",
  appId: "1:1016928325453:web:f0b1498e17ec5396a27104",
  measurementId: "G-WVHXZK2B18"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = "planeta-obraz";

// --- Constants (SVG Data) ---
const KASTAMONU_SVG_MAIN = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1735' height='1724' viewBox='0 0 1735 1724'><g fill='white'><path transform='translate(-644 -537)' d='M1114.13 678.789L1116.08 679.46C1118.16 685.073 1116.94 732.218 1117.41 743.523C1118.3 763.051 1119.92 782.545 1122.28 801.97C1148.04 1003.03 1253.68 1178.1 1430.57 1295.71C1693.1 1470.27 2049.36 1439.19 2276.18 1230.91C2279.79 1227.6 2292.33 1215.48 2296 1215.08C2303.21 1224.78 2309.47 1275.54 2311.62 1290.2C2316.86 1325.92 2322.67 1409.48 2315.92 1442.84C2312.94 1457.57 2257.76 1527.02 2245.99 1540.73C2146.8 1656.62 2009.64 1740.54 1854.52 1780.26C1817.46 1789.48 1772.33 1796.34 1734.1 1800.55C1730.16 1796.01 1731.4 1728.3 1731.37 1715.09L1731.18 1540.21C1692.48 1540.35 1653.77 1540.29 1615.07 1540.03L1614.64 1801.39C1524.74 1792.81 1455.39 1777.6 1372.79 1741.94C1373.56 1628.22 1373.59 1514.49 1372.87 1400.76C1336.19 1399.96 1293.46 1399.74 1256.88 1400.71L1256.74 1680.35C1166.72 1628.9 1069.78 1521.7 1019.53 1436.8C918.643 1269.26 884.902 1074.86 924.122 887.059C927.112 872.637 941.404 804.381 949.847 796.042C991.123 755.269 1060.84 704.693 1114.13 678.789Z'/><path transform='translate(-644 -537)' d='M1451.94 583.571C1465.42 582.867 1479.56 582.728 1493.11 582.408C1494.85 701.42 1546.98 812.934 1649.05 888.759C1765.36 976.769 1929.79 988.351 2059.51 917.672C2074.52 909.385 2088.04 900.055 2101.78 890.191C2108.13 885.636 2117.52 875.175 2125.28 874.457C2135.63 880.578 2146.95 898.2 2154.36 907.919C2196.56 963.241 2231.4 1022.49 2256.49 1086.07C2194.48 1154.92 2156.57 1185.88 2072.52 1231.34C1975.61 1279.88 1864.86 1300.43 1754.89 1290.27C1484.69 1263.59 1283.38 1056.6 1242.73 817.847C1231.14 749.758 1231.47 692.282 1239.63 623.838C1249.49 619.795 1266.9 615.198 1277.56 612.107C1337.15 594.827 1390.11 588.198 1451.94 583.571Z'/><path transform='translate(-644 -537)' d='M812.749 955.209C814.276 959.257 802.182 1048.71 801.689 1063.07C798.349 1146.05 808.044 1229.04 830.481 1309.51C892.964 1523.25 1046.32 1705.38 1256.5 1815.48C1257.27 1827.73 1256.53 1845.77 1256.51 1858.7L1256.51 1941.48L1256.75 2182.12C1234.26 2176.73 1194.1 2159.92 1172.75 2151.21C1134.38 2134.27 1097.55 2114.57 1062.6 2092.31C868.12 1968.26 737.988 1770.6 697.177 1558.23C664.329 1389.18 685.017 1215.07 756.81 1056.38C770.3 1026.49 792.247 981.828 812.749 955.209Z'/><path transform='translate(-644 -537)' d='M2272.43 1663.49C2272.61 1663.65 2272.86 1663.76 2272.96 1663.96C2276.56 1671.14 2239.37 1752.45 2233.62 1763.94C2146.45 1937.96 2007.2 2073.88 1816.78 2155.85C1789.32 2167.67 1760.99 2177.22 1732.56 2186.86C1730.57 2178.47 1731.07 2128.31 1731.01 2115.11C1730.62 2049.34 1730.84 1983.57 1731.67 1917.81C1732.94 1917.74 1734.22 1917.67 1735.49 1917.58C1944.27 1903.72 2136.56 1806.43 2272.43 1663.49Z'/><path transform='translate(-644 -537)' d='M1373.2 1867.99C1462.08 1899.55 1519.86 1909.96 1614.57 1918.78C1614.46 1946.05 1615.7 2207.14 1613.91 2210.8L1609.66 2212.03C1535.36 2223.06 1446.91 2219.72 1372.8 2209.11L1373.2 1867.99Z'/><path transform='translate(-644 -537)' d='M1609.76 588.683C1789.6 614.384 1911.47 678.687 2045.01 787.414C2030.97 798.749 2020.44 805.831 2004.43 814.699C1816.83 912.962 1613.71 773.608 1609.76 588.683Z'/></g></svg>`;
const EGGER_SVG_MAIN = `data:image/svg+xml;utf8,<svg version="1.1" width="612" height="792" viewBox="0 0 612 792" xmlns="http://www.w3.org/2000/svg"><g><polygon points="18.00000000,224.63858962 594.00000000,224.63858962 594.00000000,287.25954946 282.58765916,287.25954946 282.58765916,363.98432909 592.58961802,363.98432909 592.58961802,429.42605289 283.99804114,429.42605289 283.99804114,504.74045054 592.58961802,504.74045054 592.58961802,567.36141038 18.00000000,567.36141038" fill="white" stroke="none" /></g></svg>`;
const ULTRADECOR_SVG_MAIN = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='203' height='206' viewBox='0 0 203 206'><g fill='white'><path transform='translate(-45 -252)' d='M151.372 253.962L244.028 253.952L244.028 454.87L151.377 454.87L151.372 253.962Z'/><path transform='translate(-45 -252)' d='M47.9841 253.952L141.014 253.952L141.014 454.87C94.9177 455.116 49.7701 460.081 48.0563 398.572C47.6399 383.626 47.916 368.512 47.9172 353.571L47.9841 253.952Z'/></g></svg>`;
const GENERIC_SVG_SPINNER = `data:image/svg+xml;utf8,<svg version="1.1" width="612" height="792" viewBox="0 0 612 792" xmlns="http://www.w3.org/2000/svg"><g><polygon points="104.04515740,597.95484260 507.95484260,597.95484260 507.95484260,194.04515740 104.04515740,194.04515740" stroke="white" stroke-width="5" fill="none" /><polygon points="107.97513566,197.97513566 107.97513566,594.02486434 504.02486434,594.02486434 504.02486434,197.97513566" stroke="white" stroke-width="5" fill="none" /><polygon points="18.00000000,597.95484260 49.70944643,597.95484260 49.70944643,194.04515740 18.00000000,194.04515740" stroke="white" stroke-width="5" fill="none" /><polygon points="594.00000000,597.95484260 562.29055357,597.95484260 562.29055357,194.04515740 594.00000000,194.04515740" stroke="white" stroke-width="5" fill="none" /><polygon points="104.04515740,108.00000000 104.04515740,139.70944643 507.95484260,139.70944643 507.95484260,108.00000000" stroke="white" stroke-width="5" fill="none" /><polygon points="104.04515740,684.00000000 104.04515740,652.29055357 507.95484260,652.29055357 507.95484260,684.00000000" stroke="white" stroke-width="5" fill="none" /></g></svg>`;
const GENERIC_SVG_RIGHT = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" style="shape-rendering:geometricPrecision; text-rendering:geometricPrecision; image-rendering:optimizeQuality; fill-rule:evenodd; clip-rule:evenodd" width="236.787789649305mm" height="311.623659257019mm" viewBox="185.513428703258 -352.640594489471 236.787789649305 311.623659257019"><path fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M300.627407821312,-238.999974489471L335.487487008813,-203.02191713144L335.487487008813,-278.492688239471L409.610243258812,-350.640594489471L409.610243258812,-177.017082194949A39.4597383795273,39.4597383795273 0 0,1 399.196458365062,-150.307467089471L420.301218352562,-125.840886926971L358.246710921312,-64.0085858394704A80.8120225577177,80.8120225577177 0 0,1 244.833813619349,-68.6911064453262L187.513428703258,-127.84978147883L300.627407821313,-238.999974489471zM271.599239295002,-93.4511681962176A44.3560225577178,44.3560225577178 0 0,0 333.849197554234,-90.8810309437812L392.241856520789,-149.064596005833A38.9591400813083,38.9591400813083 0 0,0 402.812814306359,-175.746531876735L402.812814306359,-331.750957448644L344.381461668258,-274.87638929341L344.381461668258,-120.847320611227A21,21 0 0,1 341.746618625587,-110.662969383355A44.8462955264799,44.8462955264799 0 0,1 312.392708588478,-88.6643448844239A40.99121842561,40.99121842561 0 0,0 333.67706536451,-109.582202777131A21,21 0 0,0 335.515153014714,-118.17412427926L335.515153014714,-148.5034692457L299.222984309576,-185.959543866121L239.15574556693,-126.935139129424L271.599239295002,-93.4511681962176z"/></svg>`;

// --- Initial Data Seeding ---
const INITIAL_DATA = [
  {
    id: 'kastamonu',
    name: 'KASTAMONU',
    website: 'https://kastamonu.ru',
    image: KASTAMONU_SVG_MAIN,
    comment: 'Срок поставки 2 недели. Акция до конца месяца!', 
    collections: [
      { id: 'k1', name: 'Евролайн', priceEVA: '2500', pricePUR: '3200', priceDrilling: '500', decors: 'Дуб Сонома, Белый, Венге', comment: '' },
      { id: 'k2', name: 'Акрил', priceEVA: '3800', pricePUR: '4500', priceDrilling: '600', decors: 'Белый глянец, Черный глянец', comment: '' },
    ]
  },
  {
    id: 'egger',
    name: 'EGGER',
    website: 'https://www.egger.com',
    image: EGGER_SVG_MAIN,
    comment: 'Обратите внимание на текстуру дерева.',
    collections: [
      { id: 'e1', name: 'PerfectSense', priceEVA: '4200', pricePUR: '4900', priceDrilling: '550', decors: 'Альпийское озеро, Кашемир', comment: '' },
      { id: 'e2', name: 'Feelwood', priceEVA: '3100', pricePUR: '3800', priceDrilling: '550', decors: 'Дуб Галифакс, Дуб Небраска', comment: '' },
    ]
  },
  {
    id: 'ultradecor',
    name: 'ULTRADECOR',
    website: 'https://ultradecor.ru',
    image: ULTRADECOR_SVG_MAIN,
    comment: '',
    collections: [
      { id: 'u1', name: 'Standard', priceEVA: '2100', pricePUR: '2800', priceDrilling: '450', decors: 'Орех, Бук, Вишня', comment: '' },
    ]
  }
];

// --- GALAXY BACKGROUND COMPONENT ---
const GalaxyBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width, height;
    let rows = [];
    const speed = 0.2; // Slow expansion speed
    let lastSpawnTime = 0; 

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    class ParticleRow {
      constructor() {
        this.radius = 0; 
        this.angleOffset = Math.random() * Math.PI * 2;
        this.opacity = 0;
        this.particles = [];
        const count = 20; 
        for(let i=0; i<count; i++) {
          this.particles.push({
            angle: (i / count) * Math.PI * 2,
            phase: Math.random() * Math.PI * 2
          });
        }
        // Random Pastel Hue
        const hues = [20, 30, 200, 260, 280]; 
        this.hue = hues[Math.floor(Math.random() * hues.length)];
      }

      update() {
        this.radius += speed;
        if (this.radius < 100) this.opacity = Math.min(1, this.radius / 100);
        else if (this.radius > Math.min(width, height) * 0.5) this.opacity = Math.max(0, 1 - (this.radius - Math.min(width, height) * 0.5) / 200);
        
        return this.opacity > 0;
      }

      draw(ctx, time) {
        if (this.opacity <= 0.01) return;
        ctx.globalAlpha = this.opacity * 0.5;
        
        this.particles.forEach(p => {
          const globalRotation = time * 0.0001;
          const x = width/2 + Math.cos(p.angle + this.angleOffset + globalRotation) * this.radius;
          const y = height/2 + Math.sin(p.angle + this.angleOffset + globalRotation) * this.radius;
          
          const pulse = Math.sin(time * 0.002 + p.phase);
          const r = 2 + (this.radius * 0.02) + pulse; 
          
          // Pastel Gradient (High Lightness)
          const l = 75 + pulse * 10; 
          
          ctx.fillStyle = `hsl(${this.hue}, 60%, ${l}%)`;
          ctx.beginPath();
          ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const time = Date.now();

      if (time - lastSpawnTime >= 4000) {
        rows.push(new ParticleRow());
        lastSpawnTime = time;
      }

      rows = rows.filter(row => {
        const alive = row.update();
        row.draw(ctx, time);
        return alive;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    // Pre-warm
    for(let i=0; i<4; i++) {
        const r = new ParticleRow();
        r.radius = i * (speed * 60 * 4); // rough spacing
        rows.push(r);
    }
    lastSpawnTime = Date.now();

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-60" />;
};

export default function FacadePriceList() {
  const [user, setUser] = useState(null);
  const [manufacturers, setManufacturers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedManId, setSelectedManId] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // 1. Authentication Listener (UPDATED)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Если почта совпадает с админской - включаем режим админа
        if (currentUser.email === 'kirl777@yandex.ru') {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } else {
        // Если пользователя нет вообще - входим анонимно (как гость)
        signInAnonymously(auth).catch(console.error);
      }
    });
    return () => unsubscribe();
  }, []);

  // 2. Data Fetching & Seeding
  useEffect(() => {
    if (!user) return;
    const collectionRef = collection(db, 'artifacts', appId, 'public', 'data', 'manufacturers');
    const unsubscribe = onSnapshot(collectionRef, (snapshot) => {
      if (snapshot.empty && !snapshot.metadata.hasPendingWrites) {
        // Если данных нет - создаем начальные (но только если правила разрешают!)
        INITIAL_DATA.forEach(async (man) => {
          try { await setDoc(doc(collectionRef, man.id), man); } catch (err) { console.error("Error seeding data:", err); }
        });
      } else {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        const filteredData = data.filter(d => d.id !== 'agt');
        filteredData.sort((a, b) => INITIAL_DATA.findIndex(x => x.id === a.id) - INITIAL_DATA.findIndex(x => x.id === b.id));
        setManufacturers(filteredData);
      }
      setLoading(false);
    }, (error) => { console.error("Snapshot Error:", error); setLoading(false); });
    return () => unsubscribe();
  }, [user]);

  // Actions
  const handleLogin = async () => {
    try {
      // Пытаемся войти как Админ с введенным паролем
      await signInWithEmailAndPassword(auth, 'kirl777@yandex.ru', pinInput);
      setShowAuthModal(false);
      setPinInput('');
    } catch (error) {
      console.error(error);
      alert('Ошибка входа: Неверный пароль или пользователь не создан');
    }
  };

  const handleLogout = async () => {
    await signOut(auth); // Разлогиниваем админа
    setIsAdmin(false);
    // onAuthStateChanged сам сработает и запустит signInAnonymously
  };

  const updateManufacturer = async (manId, newData) => {
    if (!user || !isAdmin) return;
    try {
      const docRef = doc(db, 'artifacts', appId, 'public', 'data', 'manufacturers', manId);
      await updateDoc(docRef, newData);
    } catch (e) { console.error(e); }
  };

  const handleCollectionChange = (manId, collectionId, field, value) => {
    const man = manufacturers.find(m => m.id === manId);
    if (!man) return;
    const updatedCollections = man.collections.map(c => {
      if (c.id === collectionId) return { ...c, [field]: value };
      return c;
    });
    updateManufacturer(manId, { collections: updatedCollections });
  };

  const handleManufacturerCommentChange = (manId, newComment) => {
    updateManufacturer(manId, { comment: newComment });
  };

  const addCollection = async (manId) => {
    const man = manufacturers.find(m => m.id === manId);
    if (!man) return;
    const newColl = {
      id: Date.now().toString(),
      name: 'Новая Коллекция',
      priceEVA: '0',
      pricePUR: '0',
      priceDrilling: '0',
      decors: 'Описание декоров',
      comment: ''
    };
    await updateManufacturer(manId, { collections: [...man.collections, newColl] });
  };

  const removeCollection = async (manId, colId) => {
    if(!confirm("Удалить эту коллекцию?")) return;
    const man = manufacturers.find(m => m.id === manId);
    if (!man) return;
    const updatedCollections = man.collections.filter(c => c.id !== colId);
    await updateManufacturer(manId, { collections: updatedCollections });
  };

  const updateWebsite = async (manId, newUrl) => {
    await updateManufacturer(manId, { website: newUrl });
  };

  // Render Helpers
  const selectedManufacturer = manufacturers.find(m => m.id === selectedManId);

  // Helper to determine which logo to use for the main left image
  const getMainLogo = (manId) => {
    if (manId === 'kastamonu') return KASTAMONU_SVG_MAIN;
    if (manId === 'egger') return EGGER_SVG_MAIN;
    if (manId === 'ultradecor') return ULTRADECOR_SVG_MAIN;
    return null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <Loader2 className="animate-spin w-10 h-10 text-orange-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-orange-500 selection:text-white pb-10 relative overflow-x-hidden">
      
      {/* Background Galaxy (Only on start page) */}
      {!selectedManId && <GalaxyBackground />}

      {/* Global CSS for Animations */}
      <style>{`
        @keyframes orangeLine {
          0% { width: 0%; left: 0; opacity: 0; }
          10% { width: 0%; left: 0; opacity: 1; }
          40% { width: 100%; left: 0; opacity: 1; }
          
          /* Pause at full width */
          50% { width: 100%; left: 0; opacity: 1; }
          
          /* Shrink Right -> Left */
          90% { width: 0%; left: 0; opacity: 1; }
          100% { width: 0%; left: 0; opacity: 0; }
        }
        .animate-orange-line {
          animation: orangeLine 6s ease-in-out infinite;
          position: absolute;
          bottom: -4px;
          height: 4px;
          background-color: #f97316; /* orange-500 */
          border-radius: 9999px;
        }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-900/80 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
             {selectedManId && (
               <button 
                onClick={() => setSelectedManId(null)}
                className="p-2 -ml-2 hover:bg-slate-800 rounded-full transition-colors"
               >
                 <ChevronLeft className="w-6 h-6 text-orange-500" />
               </button>
             )}
             <div className="relative">
               <h1 className="text-xl md:text-2xl font-bold tracking-tight">
                 ПЛАНЕТА.<span className="text-orange-500">ОБРАЗ</span>
               </h1>
               <div className="animate-orange-line"></div>
             </div>
          </div>
          
          <button 
            onClick={isAdmin ? handleLogout : () => setShowAuthModal(true)}
            className={`p-2 rounded-full transition-all ${isAdmin ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
          >
            {isAdmin ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 relative z-10">
        
        {/* VIEW: HOME PAGE */}
        {!selectedManId && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-center text-slate-400 mb-8 uppercase tracking-widest text-sm font-semibold relative z-20 bg-slate-900/50 inline-block px-4 py-1 rounded-full mx-auto backdrop-blur-sm">Выберите производителя</h2>
            
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {manufacturers.map((man) => {
                // Хук для состояния "активности" на мобильном (чтобы имитировать hover)
                // ВАЖНО: Так как мы внутри map, мы не можем использовать useState напрямую здесь.
                // Поэтому мы используем простое решение с проверкой класса.
                
                return (
                <div 
                  key={man.id}
                  onClick={(e) => {
                    // Проверяем, мобильное ли это устройство (по ширине экрана)
                    const isMobile = window.innerWidth < 768;
                    
                    if (isMobile) {
                       // Логика для мобильных
                       const card = e.currentTarget;
                       // Если анимация уже была запущена (класс group-active добавлен нами ранее) - переходим
                       if (card.classList.contains('mobile-active')) {
                          setSelectedManId(man.id);
                       } else {
                          // Если это первый клик - запускаем анимацию
                          // Сначала сбрасываем активность у всех других
                          document.querySelectorAll('.mobile-active').forEach(el => el.classList.remove('mobile-active'));
                          
                          // Добавляем класс активности текущей
                          card.classList.add('mobile-active');
                          
                          // Через 1.5 секунды (время анимации) делаем переход автоматически?
                          // Или ждем второго клика? По вашему ТЗ вы просили "не открывалась бы, пока не проиграется".
                          // Сделаем авто-переход через задержку для удобства:
                          setTimeout(() => {
                             setSelectedManId(man.id);
                          }, 1700); // 1.7 секунды на анимацию
                       }
                    } else {
                       // Логика для ПК (сразу переход)
                       setSelectedManId(man.id);
                    }
                  }}
                  className={`group relative h-64 bg-slate-800 rounded-3xl overflow-hidden cursor-pointer 
                    transition-all duration-300 border border-slate-700 
                    /* Стили ховера для ПК */
                    hover:shadow-2xl hover:shadow-orange-500/10 hover:border-orange-500/50 
                    /* Стили для "активного" состояния на мобильном (дублируют hover) */
                    [&.mobile-active]:shadow-2xl [&.mobile-active]:shadow-orange-500/10 [&.mobile-active]:border-orange-500/50
                    ${man.id === 'ultradecor' ? 'md:col-span-2 md:w-[calc(50%-8px)] md:justify-self-center' : ''}
                  `}
                >
                  <div className="absolute inset-0 overflow-hidden">
                    {/* --- ANIMATION LOGIC --- */}
                    {(man.id === 'kastamonu' || man.id === 'egger' || man.id === 'ultradecor') ? (
                      <>
                        {/* 1. Main Logo */}
                        <img 
                          src={getMainLogo(man.id)} 
                          alt="Main" 
                          className={`transition-all duration-700 ease-in-out absolute w-auto max-w-none bottom-0 left-1/2 opacity-20 
                            /* Анимация при наведении (ПК) */
                            group-hover:left-8 group-hover:translate-x-0 group-hover:bottom-auto group-hover:top-1/2 group-hover:-translate-y-1/2 group-hover:opacity-80
                            ${man.id === 'egger' 
                              ? 'h-[200%] group-hover:h-[65%] -translate-x-1/2 translate-y-[26%]' 
                              : 'h-[150%] group-hover:h-[50%] -translate-x-1/2'
                            }
                            
                            /* Анимация при клике (Мобилки) - Дублируем те же свойства */
                            group-[.mobile-active]:left-8 group-[.mobile-active]:translate-x-0 group-[.mobile-active]:bottom-auto group-[.mobile-active]:top-1/2 group-[.mobile-active]:-translate-y-1/2 group-[.mobile-active]:opacity-80
                            ${man.id === 'egger' 
                              ? 'group-[.mobile-active]:h-[65%]' 
                              : 'group-[.mobile-active]:h-[50%]'
                            }
                          `}
                        />
                        
                        {/* 2. Spinner */}
                        <img 
                           src={GENERIC_SVG_SPINNER}
                           alt="Spinner"
                           className={`absolute w-24 h-24 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-out delay-300
     
     /* --- ВОТ ЗДЕСЬ ИЗМЕНЕНИЯ --- */
     scale-0 
     /* На мобильных (по умолчанию) делаем его 75% от размера */
     group-[.mobile-active]:scale-75 
     group-[.mobile-active]:opacity-100
     
     /* На ПК (md и выше) возвращаем 100% */
     md:group-hover:scale-100 
     group-hover:opacity-100
     /* --------------------------- */
   `}
/>

                        {/* 3. Wireframe */}
                        <img 
                           src={GENERIC_SVG_RIGHT}
                           alt="Right"
                           className={`absolute w-32 h-auto top-1/2 right-8 -translate-y-1/2 translate-x-12 transition-all duration-700 ease-out delay-500
                             opacity-0 scale-50 
                             group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100
                             group-[.mobile-active]:translate-x-0 group-[.mobile-active]:scale-100 group-[.mobile-active]:opacity-100
                           `}
                        />
                      </>
                    ) : (
                      <img 
                        src={man.image} 
                        alt={man.name} 
                        className={`w-full h-full inset-0 object-cover transition-all duration-700
                          opacity-60 group-hover:opacity-40 group-hover:scale-105
                          group-[.mobile-active]:opacity-40 group-[.mobile-active]:scale-105
                        `}
                      />
                    )}
                    
                    <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent ${(man.id === 'kastamonu' || man.id === 'egger' || man.id === 'ultradecor') ? 'opacity-50' : ''}`} />
                  </div>
                  
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <div className="flex items-center justify-between">
                      <h3 className={`text-3xl font-bold text-white transition-colors
                        group-hover:text-orange-400
                        group-[.mobile-active]:text-orange-400
                      `}>
                        {man.name}
                      </h3>
                      <div className={`w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center transition-colors
                        group-hover:bg-orange-500
                        group-[.mobile-active]:bg-orange-500
                      `}>
                        <ChevronLeft className="w-5 h-5 rotate-180" />
                      </div>
                    </div>
                  </div>
                </div>
              )})}
            </div>
          </div>
        )}

        {/* VIEW: MANUFACTURER DETAILS */}
        {selectedManufacturer && (
          <div className="animate-in zoom-in-95 duration-300">
            
            {/* Manufacturer Website Link */}
            <div className="mb-4 p-6 bg-slate-800 rounded-3xl border border-slate-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-wider font-bold">Производитель</span>
                <h2 className="text-3xl font-bold text-white mt-1">{selectedManufacturer.name}</h2>
              </div>
              
              <div className="w-full md:w-auto">
                 {isAdmin ? (
                   <div className="flex gap-2 w-full">
                     <input 
                       type="text" 
                       defaultValue={selectedManufacturer.website}
                       onBlur={(e) => updateWebsite(selectedManufacturer.id, e.target.value)}
                       className="bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm w-full md:w-64 text-slate-300 focus:outline-none focus:border-orange-500"
                       placeholder="https://..."
                     />
                     <div className="flex items-center justify-center p-2 bg-slate-700 rounded-lg">
                        <Edit2 className="w-4 h-4 text-slate-400" />
                     </div>
                   </div>
                 ) : (
                    <a 
                      href={selectedManufacturer.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors w-full md:w-auto justify-center"
                    >
                      Перейти на сайт
                      <ExternalLink className="w-4 h-4" />
                    </a>
                 )}
              </div>
            </div>

            {/* Manufacturer Comment Box (New) */}
            <div className="mb-8 p-6 bg-slate-800 rounded-3xl border border-slate-700 flex flex-col gap-2">
                <span className="text-slate-400 text-xs uppercase tracking-wider font-bold">Комментарий</span>
                {isAdmin ? (
                  <textarea 
                    className="text-2xl font-bold text-white w-full bg-transparent border-b border-dashed border-slate-500 focus:border-orange-500 focus:outline-none resize-none"
                    value={selectedManufacturer.comment || ''}
                    rows={2}
                    placeholder="Добавить общий комментарий..."
                    onChange={(e) => handleManufacturerCommentChange(selectedManufacturer.id, e.target.value)}
                  />
                ) : (
                  <p className="text-2xl font-bold text-white leading-relaxed">
                    {selectedManufacturer.comment || 'Нет комментариев.'}
                  </p>
                )}
            </div>

            {/* Collections Grid */}
            <div className="grid grid-cols-1 gap-6">
              {selectedManufacturer.collections?.map((coll) => (
                <div key={coll.id} className="flex flex-col md:flex-row gap-4">
                  {/* Left Block: Collection Name & Decors */}
                  <div className="flex-1 bg-white rounded-3xl p-6 relative overflow-hidden shadow-lg group flex flex-col">
                    <div className="absolute top-0 left-0 w-2 h-full bg-orange-500" />
                    <div className="pl-4 flex-1">
                        <div className="mb-4">
                          <span className="text-xs font-bold text-orange-500 uppercase tracking-wider mb-1 block">Коллекция</span>
                          {isAdmin ? (
                            <input 
                              className="text-2xl font-bold text-slate-900 border-b border-dashed border-slate-300 focus:border-orange-500 focus:outline-none w-full bg-transparent"
                              value={coll.name}
                              onChange={(e) => handleCollectionChange(selectedManufacturer.id, coll.id, 'name', e.target.value)}
                            />
                          ) : (
                            <h3 className="text-2xl font-bold text-slate-900">{coll.name}</h3>
                          )}
                        </div>
                        <div className="mt-2">
                          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Декоры</span>
                          {isAdmin ? (
                            <textarea 
                              className="text-sm text-slate-600 w-full border border-slate-200 rounded p-2 bg-slate-50 focus:outline-none focus:border-orange-500"
                              value={coll.decors}
                              rows={2}
                              onChange={(e) => handleCollectionChange(selectedManufacturer.id, coll.id, 'decors', e.target.value)}
                            />
                          ) : (
                            <p className="text-sm text-slate-600 leading-relaxed font-medium">{coll.decors}</p>
                          )}
                        </div>

                        {isAdmin && (
                          <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
                             <button 
                              onClick={() => removeCollection(selectedManufacturer.id, coll.id)}
                              className="text-xs text-red-400 hover:text-red-600 flex items-center gap-1 py-1 px-2 hover:bg-red-50 rounded"
                            >
                              <Trash2 className="w-3 h-3" /> Удалить коллекцию
                            </button>
                          </div>
                        )}
                    </div>
                  </div>

                  {/* Right Block: Price Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full md:w-auto min-w-[300px]">
                    
                    {/* EVA Price Block */}
                    <div className="bg-slate-800 rounded-2xl p-4 flex flex-col justify-center items-center text-center shadow-lg border border-slate-700">
                      <span className="text-xs font-bold text-slate-400 uppercase mb-1">EVA - облицовка</span>
                      {isAdmin ? (
                          <div className="flex items-center justify-center">
                            <input 
                              type="number"
                              className="text-xl font-black text-white w-20 text-center bg-transparent border-b border-orange-500 focus:outline-none"
                              value={coll.priceEVA || ''}
                              placeholder="0"
                              onChange={(e) => handleCollectionChange(selectedManufacturer.id, coll.id, 'priceEVA', e.target.value)}
                           />
                          </div>
                       ) : (
                          <span className="text-2xl font-black text-white">{coll.priceEVA || '0'} <span className="text-sm font-normal text-slate-500">₽</span></span>
                       )}
                      <span className="text-[10px] text-slate-500 mt-1">за м²</span>
                    </div>

                    {/* PUR Price Block */}
                    <div className="bg-orange-600 rounded-2xl p-4 flex flex-col justify-center items-center text-center shadow-lg shadow-orange-500/20">
                      <span className="text-xs font-bold text-orange-200 uppercase mb-1">PUR - облицовка</span>
                      {isAdmin ? (
                          <div className="flex items-center justify-center">
                            <input 
                              type="number"
                              className="text-xl font-black text-white w-20 text-center bg-transparent border-b border-white focus:outline-none placeholder-orange-300"
                              value={coll.pricePUR || ''}
                              placeholder="0"
                              onChange={(e) => handleCollectionChange(selectedManufacturer.id, coll.id, 'pricePUR', e.target.value)}
                           />
                          </div>
                       ) : (
                          <span className="text-2xl font-black text-white">{coll.pricePUR || '0'} <span className="text-sm font-normal text-orange-200">₽</span></span>
                       )}
                      <span className="text-[10px] text-orange-200 mt-1">за м²</span>
                    </div>

                    {/* Drilling Price Block */}
                    <div className="bg-white rounded-2xl p-4 flex flex-col justify-center items-center text-center shadow-lg relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-orange-500" />
                      <div className="flex items-center gap-1 mb-1">
                        <Drill className="w-3 h-3 text-orange-500" />
                        <span className="text-xs font-bold text-slate-500 uppercase">Присадка</span>
                      </div>
                      
                      {isAdmin ? (
                          <div className="flex items-center justify-center">
                            <span className="text-lg font-black text-slate-400 mr-1">+</span>
                            <input 
                              type="number"
                              className="text-xl font-black text-slate-900 w-16 text-center bg-transparent border-b border-orange-500 focus:outline-none"
                              value={coll.priceDrilling || ''}
                              placeholder="0"
                              onChange={(e) => handleCollectionChange(selectedManufacturer.id, coll.id, 'priceDrilling', e.target.value)}
                           />
                          </div>
                       ) : (
                          <span className="text-2xl font-black text-slate-900">
                            <span className="text-lg text-slate-400 font-normal mr-0.5">+</span>
                            {coll.priceDrilling || '0'} 
                            <span className="text-sm font-normal text-slate-400 ml-1">₽</span>
                          </span>
                       )}
                      <span className="text-[10px] text-slate-400 mt-1">за м²</span>
                    </div>

                  </div>
                </div>
              ))}

              {isAdmin && (
                <button 
                  onClick={() => addCollection(selectedManufacturer.id)}
                  className="w-full py-6 border-2 border-dashed border-slate-700 rounded-3xl text-slate-500 hover:text-orange-500 hover:border-orange-500 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-6 h-6" />
                  <span className="font-semibold">Добавить коллекцию</span>
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Admin Login Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-3xl p-8 max-w-sm w-full border border-slate-700 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-4 text-center">Вход для администратора</h3>
            <p className="text-slate-400 text-sm mb-6 text-center">Введите пароль для редактирования цен.</p>
            
            <input 
              type="password" 
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Пароль"
              className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-center text-white text-lg tracking-widest focus:outline-none focus:border-orange-500 mb-6"
            />
            
            <div className="flex gap-3">
              <button 
                onClick={() => setShowAuthModal(false)}
                className="flex-1 py-3 rounded-xl font-semibold text-slate-400 hover:bg-slate-700 transition-colors"
              >
                Отмена
              </button>
              <button 
                onClick={handleLogin}
                className="flex-1 py-3 rounded-xl font-semibold bg-orange-500 text-white hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
              >
                Войти
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
