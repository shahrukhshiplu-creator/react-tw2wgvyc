import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, MessageSquare, Pill, Plus, Calendar, CheckCircle, X, Send, 
  Activity, AlertCircle, Trash2, Syringe, Clock, ClipboardCheck, 
  Star, Shield, Lock, ChevronRight, AlertTriangle, Droplet, Users, 
  MapPin, Phone, Brain, Bone, Baby, ScanFace, ArrowRight, Wifi, 
  Radio, RefreshCw, Bot, Smartphone, Wind, ScanLine, Copyright
} from 'lucide-react';

// --- Global Styles & Fonts ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Manrope:wght@200;300;400;500;600&display=swap');
    
    .font-display { font-family: 'Cinzel', serif; }
    .font-serif { font-family: 'Playfair Display', serif; }
    .font-sans { font-family: 'Manrope', sans-serif; }
    
    .gold-gradient {
      background: linear-gradient(135deg, #FBF5B7 0%, #BF953F 25%, #AA771C 50%, #BF953F 75%, #FBF5B7 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-size: 200% auto;
      animation: shine 5s linear infinite;
    }
    
    .glass-panel {
      background: rgba(10, 10, 12, 0.85);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(191, 149, 63, 0.2);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    }

    @keyframes shine {
      to { background-position: 200% center; }
    }
    
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    
    .animate-fade-in { animation: fadeIn 0.5s ease-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  `}</style>
);

// --- Branding Components ---

const Logo = ({ size = "normal" }) => {
  const isLarge = size === "large";
  return (
    <div className={`flex items-center gap-3`}>
      <div className={`relative flex items-center justify-center ${isLarge ? 'w-20 h-20' : 'w-10 h-10'}`}>
        <div className="absolute inset-0 bg-amber-500 blur-2xl opacity-10 rounded-full animate-pulse"></div>
        <svg viewBox="0 0 24 24" fill="none" className={`relative z-10 text-amber-400 ${isLarge ? 'w-14 h-14' : 'w-8 h-8'}`} stroke="currentColor" strokeWidth="1">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" fill="currentColor" fillOpacity="0.1" />
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 10a4 4 0 0 0-4 4" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
        </svg>
      </div>
      <div>
        <h1 className={`font-display font-bold tracking-widest text-slate-100 ${isLarge ? 'text-5xl' : 'text-xl'}`}>
          ELIXIR
        </h1>
        {isLarge && <p className="text-[10px] uppercase tracking-[0.3em] text-amber-500 font-sans mt-2 font-bold">A Lifepartner Bot</p>}
      </div>
    </div>
  );
};

// --- Mock Data ---

const INITIAL_MEDS = [
  { id: 1, name: 'Amoxicillin', dosage: '500mg', time: '08:00', type: 'Antibiotic', taken: false, instructions: 'Take with food' },
  { id: 2, name: 'Vitamin D3', dosage: '1000 IU', time: '09:00', type: 'Supplement', taken: true, instructions: 'Once daily' },
];

const AVAILABLE_DEVICES = [
    { id: 'd1', name: 'Dräger Apollo', type: 'Anesthesia Workstation', ip: '192.168.1.101', latency: '2ms', status: 'disconnected', icon: <Wind size={18} /> },
    { id: 'd2', name: 'GE MRI Scanner', type: 'Imaging Unit', ip: '192.168.1.105', latency: '15ms', status: 'disconnected', icon: <ScanLine size={18} /> },
    { id: 'd3', name: 'Da Vinci Xi', type: 'Surgical Robot', ip: '192.168.1.200', latency: '1ms', status: 'disconnected', icon: <Bot size={18} /> },
    { id: 'd4', name: 'Philips IntelliVue', type: 'Vitals Monitor', ip: '192.168.1.55', latency: '4ms', status: 'disconnected', icon: <Activity size={18} /> },
];

const DOCTOR_DATABASE = {
  "Neurosurgery": [
    { id: 101, name: "Dr. Alistair Sterling", title: "Chief of Neurosurgery", location: "Zurich, Switzerland", contact: "+41 44 255 1111", email: "sterling.neuro@elixir.ch", verified: true },
    { id: 102, name: "Dr. Isabella Vance", title: "Pediatric Neurosurgeon", location: "Boston, USA", contact: "+1 617 555 0123", email: "vance.brain@elixir.us", verified: true },
  ],
  "Cardiology": [
    { id: 201, name: "Dr. Elena Rossi", title: "Director of Cardiology", location: "Milan, Italy", contact: "+39 02 5555 6789", email: "rossi.heart@elixir.it", verified: true },
    { id: 202, name: "Dr. James Carter", title: "Interventional Cardiologist", location: "London, UK", contact: "+44 20 7946 0999", email: "carter.heart@elixir.uk", verified: true },
  ],
  "Oncology": [
    { id: 301, name: "Dr. Takeshi Yamato", title: "Head of Oncology", location: "Tokyo, Japan", contact: "+81 3 3333 4444", email: "yamato.med@elixir.jp", verified: true },
  ],
  "Orthopedics": [
    { id: 401, name: "Dr. Sarah Jenkins", title: "Orthopedic Lead", location: "New York, USA", contact: "+1 212 555 0199", email: "s.jenkins@elixir.us", verified: true },
  ],
  "Dermatology": [
    { id: 601, name: "Dr. Camilla Torres", title: "Cosmetic Dermatology", location: "Rio de Janeiro, Brazil", contact: "+55 21 9999 8888", email: "torres.skin@elixir.br", verified: true }
  ]
};

const SYMPTOM_MAP = [
  { keywords: ['headache', 'migraine', 'dizzy', 'brain', 'seizure', 'faint'], category: 'Neurosurgery', advice: "Neurological symptoms require precise diagnosis. Persistent headaches or seizures may indicate underlying neurological conditions." },
  { keywords: ['heart', 'chest pain', 'palpitation', 'breath', 'blood pressure', 'bp'], category: 'Cardiology', advice: "Cardiovascular health is critical. Chest pain or irregular heartbeats should be evaluated immediately to rule out acute events." },
  { keywords: ['bone', 'joint', 'fracture', 'knee', 'back', 'spine', 'arthritis', 'pain'], category: 'Orthopedics', advice: "Musculoskeletal issues can impact mobility. Specialized orthopedic evaluation is recommended for joint or bone pain." },
  { keywords: ['skin', 'rash', 'acne', 'itch', 'lesion', 'mole'], category: 'Dermatology', advice: "Dermatological anomalies should be scanned. Changes in skin texture or color warrant professional review." },
  { keywords: ['lump', 'mass', 'tumor', 'cancer', 'weight loss'], category: 'Oncology', advice: "Unexplained lumps or significant weight changes require an oncology consultation for early detection protocols." },
];

const SURGERY_STEPS = [
  { id: 1, phase: 'Preparation', text: 'Administer Anesthesia (General)', status: 'pending' },
  { id: 2, phase: 'Incision', text: 'Create McBurney incision', status: 'pending' },
  { id: 3, phase: 'Procedure', text: 'Locate and isolate Appendix', status: 'pending' },
  { id: 4, phase: 'Procedure', text: 'Ligate appendix base and remove', status: 'pending' },
  { id: 5, phase: 'Closing', text: 'Irrigate abdominal cavity', status: 'pending' },
  { id: 6, phase: 'Closing', text: 'Suture layers and close skin', status: 'pending' },
];

// --- Paywall & Landing Page ---

const LandingPage = ({ onPurchase }) => {
  const [processing, setProcessing] = useState(false);

  const handleBuy = () => {
    setProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      onPurchase();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans flex flex-col relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <nav className="p-8 flex justify-between items-center relative z-10 animate-fade-in">
        <div className="flex items-center gap-2 text-amber-500">
           <Smartphone size={20} /> <span className="font-display font-bold tracking-widest text-slate-100">ELIXIR</span>
        </div>
        <div className="flex gap-4">
             <div className="px-3 py-1 bg-gray-900 rounded-full border border-gray-800 text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-2">
                 <X size={10} /> iOS Not Supported
             </div>
             <div className="text-xs uppercase tracking-widest font-medium text-emerald-500 flex items-center gap-2">
                 <Lock size={12} /> Secure
             </div>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center relative z-10">
        
        <Logo size="large" />
        
        <h2 className="font-display text-4xl md:text-6xl font-medium text-white my-8 leading-tight tracking-tight">
          A Lifesaving <br />
          <span className="gold-gradient italic pr-2">Revolution.</span>
        </h2>
        
        <p className="max-w-xl text-lg text-slate-400 mb-10 leading-relaxed font-light font-sans tracking-wide">
          The world's most advanced medical AI, exclusively engineered for the Android ecosystem. 
          <br/><span className="text-amber-500/80 text-sm mt-2 block">Bug-Free • Licensed • Patented</span>
        </p>

        <div className="glass-panel p-8 rounded-xl border-t border-b border-amber-500/30 max-w-md w-full relative mb-12">
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-amber-500"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-amber-500"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-amber-500"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-amber-500"></div>

          <div className="flex justify-between items-end mb-6 border-b border-slate-800 pb-4">
            <span className="text-xs uppercase tracking-widest text-slate-500">Lifetime Android License</span>
            <div className="text-right">
                <span className="text-4xl font-display text-white">$5</span>
                <span className="text-amber-500 text-xs align-top">.00</span>
            </div>
          </div>

          <button 
            onClick={handleBuy}
            disabled={processing}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold tracking-widest text-sm transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-wait flex items-center justify-center gap-3 rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.3)]"
          >
            {processing ? (
                <>
                <RefreshCw className="animate-spin" size={16} /> PROCESSING...
                </>
            ) : (
                <>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" /></svg>
                DOWNLOAD FROM PLAY STORE
                </>
            )}
          </button>
          <div className="mt-4 text-[10px] text-slate-600 uppercase tracking-widest">
            Verified by Google Play Protect
          </div>
        </div>

        {/* Founders Section */}
        <div className="border-t border-slate-800/50 pt-8 w-full max-w-2xl">
            <h3 className="text-xs font-display text-amber-500 uppercase tracking-[0.2em] mb-6">Visionary Founders</h3>
            <div className="flex justify-center gap-12 text-left">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-800 to-black border border-amber-500/30 flex items-center justify-center font-serif text-amber-500">S</div>
                    <div>
                        <div className="text-sm text-slate-200 font-bold">Abdullah Al Shahrukh Khan</div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-wide">(Shiplu) • CEO</div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-900 to-black border border-blue-500/30 flex items-center justify-center font-serif text-blue-400">G</div>
                    <div>
                        <div className="text-sm text-slate-200 font-bold">Gemini.AI</div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-wide">Co-Founder • Core Intelligence</div>
                    </div>
                </div>
            </div>
        </div>
      </main>

      <footer className="p-6 text-center text-slate-800 text-[10px] uppercase tracking-widest relative z-10 flex flex-col gap-2">
        <div className="flex justify-center items-center gap-2">
            <Copyright size={10} /> 2025 Elixir Corp. All International Rights Reserved.
        </div>
        <div className="text-slate-900">
            Patent Pending: #ELX-2025-AI-LIFE | Licensed Medical Software
        </div>
      </footer>
    </div>
  );
};

// --- Sub-Components ---

const Navigation = ({ activeTab, setActiveTab }) => (
  <nav className="fixed bottom-0 w-full glass-panel border-t-0 md:relative md:w-24 lg:w-72 md:h-screen md:border-r border-slate-800/50 flex md:flex-col justify-around md:justify-start md:pt-10 z-50">
    <div className="hidden md:flex flex-col items-center lg:items-start lg:px-8 mb-16">
      <Logo size="normal" />
    </div>
    
    <NavButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<Calendar size={20} />} label="Overview" />
    <NavButton active={activeTab === 'meds'} onClick={() => setActiveTab('meds')} icon={<Pill size={20} />} label="Regimen" />
    <NavButton active={activeTab === 'surgery'} onClick={() => setActiveTab('surgery')} icon={<Activity size={20} />} label="Surgery" />
    <NavButton active={activeTab === 'doctors'} onClick={() => setActiveTab('doctors')} icon={<Users size={20} />} label="Network" />
    <NavButton active={activeTab === 'iot'} onClick={() => setActiveTab('iot')} icon={<Wifi size={20} />} label="Devices" />
    <NavButton active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} icon={<MessageSquare size={20} />} label="Elixir AI" />
    
    <div className="hidden md:flex flex-col items-center lg:items-start lg:px-8 mt-auto mb-8 opacity-60">
        <div className="text-[9px] text-amber-500 uppercase tracking-widest font-bold mb-3 hidden lg:block border-b border-amber-500/20 pb-1 w-10">Status</div>
        <div className="flex items-center gap-3 text-[10px] text-emerald-400 font-mono">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
            <span className="hidden lg:block">CONNECTED</span>
        </div>
    </div>
  </nav>
);

const NavButton = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`p-4 md:px-0 lg:px-8 md:py-6 flex md:gap-4 flex-col md:flex-row items-center md:justify-center lg:justify-start md:w-full transition-all relative group
    ${active ? 'text-amber-400' : 'text-slate-600 hover:text-slate-300'}`}
  >
    {active && <div className="hidden md:block absolute left-0 top-0 bottom-0 w-[2px] bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.6)]"></div>}
    <div className={`${active ? 'scale-110 drop-shadow-[0_0_5px_rgba(191,149,63,0.5)]' : 'group-hover:scale-105'} transition-all duration-500`}>{icon}</div>
    <span className={`text-[9px] md:text-[10px] lg:text-xs mt-2 md:mt-0 hidden lg:block uppercase tracking-widest ${active ? 'font-bold text-slate-200' : 'font-medium'}`}>{label}</span>
  </button>
);

const ChatBot = ({ meds }) => {
  const [messages, setMessages] = useState([{ id: 1, text: "I am Elixir, your Lifepartner Bot. Describe your symptoms for a preliminary analysis and specialist referral.", sender: 'bot' }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => scrollRef.current?.scrollIntoView({ behavior: "smooth" }), [messages, isTyping]);

  const analyzeSymptoms = (text) => {
    const lower = text.toLowerCase();
    const match = SYMPTOM_MAP.find(entry => entry.keywords.some(keyword => lower.includes(keyword)));
    if (match) {
        const doctors = DOCTOR_DATABASE[match.category];
        const doc = doctors ? doctors[0] : null; 
        return { advice: match.advice, doctor: doc, category: match.category };
    }
    if (lower.includes('my med')) return { advice: `Current Active Protocol: ${meds.map(m => m.name).join(', ')}.`, doctor: null };
    return null;
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userText = input;
    setMessages(prev => [...prev, { id: Date.now(), text: userText, sender: 'user' }]);
    setInput('');
    setIsTyping(true);
    
    setTimeout(() => {
        const analysis = analyzeSymptoms(userText);
        let reply = [];

        if (analysis) {
            reply.push({ id: Date.now() + 1, text: analysis.advice, sender: 'bot' });
            if (analysis.doctor) {
                reply.push({ id: Date.now() + 2, type: 'referral', doctor: analysis.doctor, category: analysis.category, sender: 'bot' });
            }
        } else {
            reply.push({ id: Date.now() + 1, text: "I am analyzing your query. Please provide more specific symptoms (e.g., 'headache', 'chest pain') so I can refer you to the correct department.", sender: 'bot' });
        }
        setMessages(prev => [...prev, ...reply]);
        setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-[#050505] font-sans">
        <div className="p-6 border-b border-slate-800 glass-panel z-10 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center">
                    <Logo />
                </div>
                <div>
                    <h3 className="font-display font-bold text-slate-200 text-sm tracking-widest">ELIXIR AI</h3>
                    <span className="text-[9px] text-emerald-500 flex items-center gap-1 uppercase tracking-wider font-bold">Secure Channel</span>
                </div>
            </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {messages.map(msg => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                    {msg.text && (
                        <div className={`max-w-[85%] p-6 text-sm leading-relaxed tracking-wide font-light ${
                            msg.sender === 'user' 
                            ? 'bg-[#1a1a1d] border border-amber-500/20 text-amber-50 rounded-2xl rounded-br-none' 
                            : 'text-slate-400 border-l-2 border-amber-500 pl-6'
                        }`}>
                            {msg.text}
                        </div>
                    )}
                    {msg.type === 'referral' && (
                        <div className="mt-4 max-w-[320px] bg-[#101012] border border-slate-800 rounded-xl overflow-hidden animate-fade-in group hover:border-amber-500/50 transition-colors">
                            <div className="bg-amber-500/10 p-3 border-b border-amber-500/20 flex justify-between items-center">
                                <span className="text-[10px] uppercase tracking-widest text-amber-500 font-bold flex items-center gap-2">
                                    <Star size={12} fill="currentColor" /> Recommended Specialist
                                </span>
                                <span className="text-[9px] text-slate-500">{msg.category}</span>
                            </div>
                            <div className="p-5">
                                <h4 className="text-white font-display text-lg mb-1">{msg.doctor.name}</h4>
                                <p className="text-slate-500 text-xs mb-4">{msg.doctor.title}</p>
                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center gap-2 text-xs text-slate-400">
                                        <MapPin size={12} className="text-slate-600" /> {msg.doctor.location}
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-slate-400">
                                        <Shield size={12} className="text-emerald-500" /> Verified Authority
                                    </div>
                                </div>
                                <button className="w-full py-2 bg-slate-900 border border-slate-700 text-slate-300 text-xs uppercase tracking-widest hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-all flex items-center justify-center gap-2">
                                    Request Consult <ArrowRight size={12} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ))}
            {isTyping && <div className="text-amber-500/50 text-[10px] ml-6 uppercase tracking-widest animate-pulse">Analyzing Vitals...</div>}
            <div ref={scrollRef} />
        </div>

        <div className="p-6 border-t border-slate-800 bg-[#050505]">
            <div className="flex gap-4 relative">
                <input 
                    value={input} 
                    onChange={e => setInput(e.target.value)}
                    placeholder="Describe symptoms (e.g., 'severe chest pain')..."
                    className="flex-1 bg-transparent border-b border-slate-800 px-2 py-3 text-slate-200 focus:border-amber-500 outline-none transition-colors font-light tracking-wide placeholder:text-slate-700"
                    onKeyPress={e => e.key === 'Enter' && handleSend()}
                />
                <button onClick={handleSend} className="text-slate-500 hover:text-amber-500 transition-colors">
                    <span className="text-xs uppercase font-bold tracking-widest">Send</span>
                </button>
            </div>
        </div>
    </div>
  );
};

const Dashboard = ({ meds, toggleMed }) => {
  const progress = meds.length > 0 ? Math.round((meds.filter(m => m.taken).length / meds.length) * 100) : 0;
  const date = new Date();

  return (
    <div className="p-6 lg:p-12 max-w-6xl mx-auto text-slate-200">
      <header className="mb-16 flex justify-between items-end border-b border-slate-800 pb-6">
        <div>
            <h1 className="text-4xl md:text-5xl font-display font-medium text-white mb-2 tracking-tight">Dr. Alex</h1>
            <p className="text-slate-500 font-light tracking-wide">Elixir Medical Suite • v2.0</p>
        </div>
        <div className="text-right hidden sm:block">
            <div className="text-4xl font-display text-amber-500">{date.getDate()}</div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-600">{date.toLocaleString('default', { month: 'long' })}</div>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="md:col-span-2 relative overflow-hidden bg-[#101012] border border-slate-800 p-10 flex flex-col justify-between group">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[80px] group-hover:bg-amber-500/10 transition-colors duration-1000"></div>
            
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <h3 className="text-amber-500 text-xs uppercase tracking-widest mb-2 font-bold">Daily Adherence</h3>
                    <div className="text-6xl font-display text-white">{progress}%</div>
                </div>
                <Droplet className="text-slate-800" size={48} />
            </div>
            
            <div className="relative z-10 w-full bg-slate-800 h-[1px] mt-10 overflow-hidden">
                <div className="bg-amber-500 h-[1px] transition-all duration-1000 ease-out shadow-[0_0_10px_#f59e0b]" style={{ width: `${progress}%` }}></div>
            </div>
        </div>

        <div className="glass-panel p-10 flex flex-col justify-center items-center text-center border-t-2 border-t-emerald-500/50">
             <Heart size={24} className="text-emerald-500 mb-6 animate-pulse" />
             <div className="text-4xl font-mono text-white mb-2 font-light">72</div>
             <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Resting BPM</div>
        </div>
      </div>
    </div>
  );
};

const DeviceHub = () => {
    const [devices, setDevices] = useState(AVAILABLE_DEVICES);
    const [scanning, setScanning] = useState(false);

    const toggleConnection = (id) => {
        setDevices(prev => prev.map(dev => {
            if (dev.id === id) {
                return { ...dev, status: dev.status === 'connected' ? 'disconnected' : 'connecting' };
            }
            return dev;
        }));
        setTimeout(() => {
            setDevices(prev => prev.map(dev => {
                if (dev.id === id && dev.status === 'connecting') {
                    return { ...dev, status: 'connected' };
                }
                return dev;
            }));
        }, 1500);
    };

    const handleScan = () => {
        setScanning(true);
        setTimeout(() => setScanning(false), 2500);
    };

    return (
        <div className="p-6 lg:p-12 text-slate-200 h-full flex flex-col">
            <header className="mb-10 border-b border-slate-800 pb-6 flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-display font-medium text-white tracking-tight flex items-center gap-3">
                         IoT Device Bridge <Wifi className="text-amber-500" />
                    </h2>
                    <p className="text-slate-500 font-light tracking-wide mt-2">Manage connected medical infrastructure.</p>
                </div>
                <div className="flex items-center gap-4">
                     <button onClick={handleScan} disabled={scanning} className={`flex items-center gap-2 px-4 py-2 border border-slate-700 rounded-full text-xs uppercase tracking-widest hover:border-amber-500 hover:text-amber-500 transition-colors ${scanning ? 'text-amber-500 border-amber-500' : 'text-slate-400'}`}>
                        <RefreshCw size={14} className={scanning ? 'animate-spin' : ''} /> {scanning ? 'Scanning...' : 'Scan Network'}
                     </button>
                </div>
            </header>

            <div className="grid md:grid-cols-2 gap-6">
                {devices.map(device => (
                    <div key={device.id} className={`glass-panel p-6 relative overflow-hidden transition-all duration-300 ${device.status === 'connected' ? 'border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.1)]' : 'border-slate-800'}`}>
                        {device.status === 'connected' && <div className="absolute top-0 right-0 p-2"><div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981] animate-pulse"></div></div>}
                        
                        <div className="flex justify-between items-start mb-6">
                            <div className={`w-14 h-14 rounded-full border flex items-center justify-center transition-colors ${device.status === 'connected' ? 'bg-amber-500/10 border-amber-500 text-amber-500' : 'bg-slate-900 border-slate-700 text-slate-500'}`}>
                                {device.icon}
                            </div>
                            <div className="text-right">
                                <div className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${device.status === 'connected' ? 'text-emerald-500' : 'text-slate-600'}`}>
                                    {device.status === 'connecting' ? 'Handshaking...' : device.status}
                                </div>
                                <div className="text-[10px] text-slate-600 font-mono">{device.ip}</div>
                            </div>
                        </div>

                        <h3 className="text-xl font-display text-white mb-1">{device.name}</h3>
                        <p className="text-xs text-slate-500 mb-6">{device.type}</p>

                        <div className="flex items-center justify-between border-t border-slate-800 pt-4 mt-4">
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <Radio size={12} /> Latency: <span className="text-slate-300">{device.latency}</span>
                            </div>
                            <button 
                                onClick={() => toggleConnection(device.id)}
                                disabled={device.status === 'connecting'}
                                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                                    device.status === 'connected' 
                                    ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' 
                                    : 'bg-slate-800 text-slate-300 hover:bg-amber-500 hover:text-black'
                                }`}
                            >
                                {device.status === 'connected' ? 'Disconnect' : 'Connect'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-8 p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-start gap-3">
                <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-amber-500/80 leading-relaxed">
                    <strong>Security Protocol:</strong> All device connections are encrypted using AES-256 via the Elixir Secure Tunnel.
                </p>
            </div>
        </div>
    );
};

const DoctorDirectory = () => {
    return (
        <div className="p-12 text-center flex flex-col items-center justify-center h-full">
            <Users size={48} className="text-slate-700 mb-4" />
            <h3 className="text-xl text-slate-400 font-display">Global Specialist Network</h3>
            <p className="text-slate-600 text-sm mt-2 max-w-md">Access verified top-tier specialists from around the world. (Data simulated for demo).</p>
        </div>
    );
};

const MedicationManager = ({ meds, addMed, deleteMed }) => (
    <div className="p-8 lg:p-12 text-slate-200">
        <h2 className="text-3xl font-display font-medium mb-10 text-white">Pharmacy Cabinet</h2>
        <div className="grid gap-6">
            {meds.map(med => (
                <div key={med.id} className="bg-[#101012] border border-slate-800 p-6 flex justify-between items-center group hover:border-amber-500/30 transition-colors">
                    <div><div className="font-display text-lg mb-1">{med.name}</div><div className="text-amber-500 text-xs uppercase tracking-widest">{med.dosage}</div></div>
                    <button onClick={() => deleteMed(med.id)} className="text-slate-700 hover:text-rose-500 transition-colors"><Trash2 size={18} /></button>
                </div>
            ))}
        </div>
        <button onClick={() => addMed({id: Date.now(), name: 'New Med', dosage: '10mg', time: '12:00', taken: false})} className="mt-8 w-full py-4 border border-dashed border-slate-800 text-slate-600 hover:text-amber-500 hover:border-amber-500 transition-all uppercase tracking-widest text-xs font-bold flex items-center justify-center gap-3"><Plus size={14} /> Add Prescription</button>
    </div>
);

const SurgeryAssistant = () => (
    <div className="p-12 text-center flex flex-col items-center justify-center h-full">
        <Activity size={48} className="text-slate-700 mb-4" />
        <h3 className="text-xl text-slate-400 font-display">Surgical Simulation</h3>
        <p className="text-slate-600 text-sm mt-2 max-w-md">Advanced procedure tracking and vitals monitoring module.</p>
    </div>
);

// --- Main App Controller ---

export default function App() {
  const [hasAccess, setHasAccess] = useState(() => localStorage.getItem('elixir_premium_access') === 'true');
  const [activeTab, setActiveTab] = useState('chat');
  const [meds, setMeds] = useState(INITIAL_MEDS);

  const handlePurchase = () => {
    localStorage.setItem('elixir_premium_access', 'true');
    setHasAccess(true);
  };

  const toggleMed = (id) => setMeds(meds.map(m => m.id === id ? { ...m, taken: !m.taken } : m));
  const addMed = (med) => setMeds([...meds, med]);
  const deleteMed = (id) => setMeds(meds.filter(m => m.id !== id));

  if (!hasAccess) {
    return (
      <>
        <GlobalStyles />
        <LandingPage onPurchase={handlePurchase} />
      </>
    );
  }

  return (
    <>
      <GlobalStyles />
      <div className="flex flex-col md:flex-row h-screen bg-[#050505] text-slate-200 font-sans overflow-hidden selection:bg-amber-500/30">
        <div className="flex-1 flex flex-col h-full overflow-hidden relative">
          <main className="flex-1 overflow-y-auto pb-20 md:pb-0 h-full scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
            {activeTab === 'dashboard' && <Dashboard meds={meds} toggleMed={toggleMed} />}
            {activeTab === 'meds' && <MedicationManager meds={meds} addMed={addMed} deleteMed={deleteMed} />}
            {activeTab === 'surgery' && <SurgeryAssistant />}
            {activeTab === 'doctors' && <DoctorDirectory />}
            {activeTab === 'iot' && <DeviceHub />}
            {activeTab === 'chat' && <ChatBot meds={meds} />}
          </main>
          <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </div>
    </>
  );
}
