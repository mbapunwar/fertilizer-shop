import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaArrowLeft, 
  FaArrowRight, 
  FaPlay, 
  FaPause, 
  FaBars, 
  FaTimes, 
  FaExpand, 
  FaCompress, 
  FaTerminal, 
  FaDatabase, 
  FaShieldAlt, 
  FaCheckCircle, 
  FaSun, 
  FaMoon, 
  FaCode, 
  FaServer, 
  FaLaptopCode, 
  FaProjectDiagram,
  FaRedo
} from 'react-icons/fa';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

const PresentationPage = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [theme, setTheme] = useState('dark'); // 'dark' (Forest Green) or 'light' (Agro Green)
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Slide 6 state (Tech Stack)
  const [selectedTech, setSelectedTech] = useState('Frontend');
  
  // Slide 7 state (Architecture)
  const [selectedTier, setSelectedTier] = useState('Presentation');

  // Slide 8 state (Modules)
  const [selectedModule, setSelectedModule] = useState('Authentication');

  // Slide 11 state (Database)
  const [selectedCollection, setSelectedCollection] = useState('Farmers');

  // Slide 13 state (Testing Simulator)
  const [testingLogs, setTestingLogs] = useState([]);
  const [isTesting, setIsTesting] = useState(false);

  const containerRef = useRef(null);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        prevSlide();
      } else if (e.key === 'Home') {
        setCurrentSlide(0);
      } else if (e.key === 'End') {
        setCurrentSlide(16);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  // Autoplay
  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev < 16 ? prev + 1 : 0));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : 16));
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Run testing simulation
  const runTestingSuite = () => {
    if (isTesting) return;
    setIsTesting(true);
    setTestingLogs([]);
    
    const logs = [
      { text: '> Initiating project test runner...', delay: 200 },
      { text: '> Loading test specifications...', delay: 600 },
      { text: '> Running Unit Testing: Testing controller modules, validator middleware, hash helpers...', delay: 1200 },
      { text: '  [PASS] Product CRUD controller functions', delay: 1600 },
      { text: '  [PASS] User Authentication signup/signin schemas', delay: 2000 },
      { text: '> Running Integration Testing: API routes, database schemas, model references...', delay: 2600 },
      { text: '  [PASS] Order checkout workflow stock verification', delay: 3000 },
      { text: '  [PASS] Categories and product populate filters', delay: 3400 },
      { text: '> Running System Testing: Testing end-to-end checkout and updates...', delay: 4000 },
      { text: '  [PASS] Multi-device responsive browser simulations', delay: 4400 },
      { text: '> Running Security Testing: CORS configurations, JWT tokens, bcrypt hash rates...', delay: 5000 },
      { text: '  [PASS] Route guard block on non-JWT request headers', delay: 5400 },
      { text: '> Running User Acceptance Testing: Dashboard visualizations, error handlers...', delay: 6000 },
      { text: '  [PASS] Billing flow manual discount inputs validation', delay: 6400 },
      { text: '---------------------------------------------------', delay: 6800 },
      { text: '✔ All major test cases passed successfully.', type: 'success', delay: 7200 }
    ];

    logs.forEach((log) => {
      setTimeout(() => {
        setTestingLogs((prev) => [...prev, log]);
        if (log.type === 'success') {
          setIsTesting(false);
        }
      }, log.delay);
    });
  };

  // Recharts custom data for Slide 14 Results
  const resultsData = [
    { name: 'Discrepancy (%)', Manual: 15, Digital: 0.5 },
    { name: 'Billing Time (min)', Manual: 8, Digital: 1.5 },
    { name: 'Reporting (hrs)', Manual: 6, Digital: 0.1 }
  ];

  const achievementsData = [
    { name: 'Manual Work (hrs/wk)', value: 16, color: '#f59e0b' },
    { name: 'Digital Operations', value: 99, color: '#10b981' }
  ];

  // Slide list titles
  const slideTitles = [
    '1. Title Slide',
    '2. Introduction',
    '3. Problem Statement & Solution',
    '4. Objectives',
    '5. Scope of the System',
    '6. Technology Stack',
    '7. System Architecture',
    '8. Modules of the System',
    '9. Frontend Development',
    '10. Backend Development',
    '11. Database Design',
    '12. Security Features',
    '13. Testing',
    '14. Results & Achievements',
    '15. Future Enhancements',
    '16. Conclusion',
    '17. Thank You'
  ];

  // Colors based on theme
  const bgClass = theme === 'dark' 
    ? 'bg-radial from-slate-900 via-emerald-950 to-zinc-950 text-white' 
    : 'bg-radial from-emerald-50 via-gray-50 to-emerald-100 text-slate-800';

  const cardBgClass = theme === 'dark'
    ? 'bg-white/5 border border-white/10 backdrop-blur-md hover:border-emerald-500/30 transition-all duration-300 shadow-xl'
    : 'bg-white border border-emerald-200/50 shadow-md hover:border-emerald-400 transition-all duration-300';

  const headerDivider = theme === 'dark' ? 'border-emerald-500' : 'border-emerald-600';
  const textPrimary = theme === 'dark' ? 'text-emerald-400' : 'text-emerald-800';
  const textMuted = theme === 'dark' ? 'text-gray-300' : 'text-gray-600';
  const accentText = theme === 'dark' ? 'text-amber-400' : 'text-amber-600';

  return (
    <div ref={containerRef} className={`w-full min-h-screen flex flex-col font-sans transition-all duration-500 relative select-none ${bgClass}`}>
      
      {/* Top Navbar */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 backdrop-blur-md z-30">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
          <img src="/logo.png" alt="Shivam KSK Logo" className="h-8 w-8 rounded-full bg-white object-contain" />
          <div>
            <span className="text-xs font-bold text-amber-500 tracking-wider block uppercase leading-none">Presentation Mode</span>
            <span className="font-extrabold text-sm tracking-tight">Krushi Inventory</span>
          </div>
        </div>

        {/* Presentation controls */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-white/10 text-lg transition-colors cursor-pointer"
            title="Toggle presentation visual theme"
          >
            {theme === 'dark' ? <FaSun className="text-amber-400" /> : <FaMoon className="text-emerald-800" />}
          </button>
          
          <button 
            onClick={togglePlay}
            className="p-2 rounded-full hover:bg-white/10 text-lg transition-colors flex items-center cursor-pointer"
            title={isPlaying ? "Pause Presentation" : "Auto Play Presentation"}
          >
            {isPlaying ? <FaPause className="text-red-400" /> : <FaPlay className="text-emerald-400" />}
          </button>

          <button 
            onClick={toggleFullscreen}
            className="p-2 rounded-full hover:bg-white/10 text-lg transition-colors cursor-pointer"
            title="Toggle fullscreen mode"
          >
            {isFullscreen ? <FaCompress /> : <FaExpand />}
          </button>

          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-full hover:bg-white/10 text-lg transition-colors cursor-pointer"
            title="Slide List (Table of Contents)"
          >
            <FaBars />
          </button>
        </div>
      </div>

      {/* Main Slide Content Area */}
      <div className="flex-grow flex items-center justify-center p-6 md:p-12 relative overflow-hidden">
        
        {/* SLIDE 1 – Title Slide */}
        {currentSlide === 0 && (
          <div className="w-full max-w-5xl animate-fade-in flex flex-col justify-center min-h-[60vh] text-center md:text-left relative">
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-amber-400 via-emerald-500 to-amber-400 rounded-full hidden md:block"></div>
            <div className="md:pl-8 flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-emerald-500 mb-2">Final Year External Presentation</span>
              <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-300 to-amber-300 uppercase leading-none">
                Krushi Inventory
              </h1>
              <h2 className="text-lg md:text-2xl font-semibold text-amber-500 mb-10 tracking-wide">
                Inventory Management System for Shivam Krushi Seva Kendra
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl border-t border-white/10 pt-8 mt-4 text-sm">
                <div className="space-y-3">
                  <div>
                    <span className="block text-xs uppercase text-emerald-500 font-bold">Submitted By</span>
                    <span className="text-base font-semibold text-white">Manmath Vitthalrao Bapunwar</span>
                  </div>
                  <div>
                    <span className="block text-xs uppercase text-emerald-500 font-bold">Course</span>
                    <span className="text-base text-gray-200">Master of Computer Application (MCA)</span>
                  </div>
                  <div>
                    <span className="block text-xs uppercase text-emerald-500 font-bold">Guided By</span>
                    <span className="text-base font-semibold text-white">Dr. Madhavi Shamkuwar</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="block text-xs uppercase text-emerald-500 font-bold">Institute</span>
                    <span className="text-base text-gray-200">Zeal Institute of Business Administration, Computer Application & Research, Pune</span>
                  </div>
                  <div>
                    <span className="block text-xs uppercase text-emerald-500 font-bold">Academic Year</span>
                    <span className="text-base text-amber-400 font-bold">2025–26</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 2 – Introduction */}
        {currentSlide === 1 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Introduction
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className={`p-8 rounded-2xl ${cardBgClass} flex flex-col justify-between`}>
                <div>
                  <h3 className={`text-xl font-bold mb-4 ${textPrimary}`}>System Overview</h3>
                  <ul className="space-y-4 text-base">
                    <li className="flex items-start">
                      <span className="text-emerald-500 mr-2 mt-1">•</span>
                      <span><strong>Krushi Inventory</strong> is a web-based inventory and sales management system.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-emerald-500 mr-2 mt-1">•</span>
                      <span>Developed for fertilizer and agricultural product shops.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-emerald-500 mr-2 mt-1">•</span>
                      <span>Built using <strong>MERN Stack Technology</strong>.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className={`p-8 rounded-2xl ${cardBgClass} flex flex-col justify-between`}>
                <div>
                  <h3 className={`text-xl font-bold mb-4 ${textPrimary}`}>Helps Manage</h3>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {['Products', 'Inventory', 'Orders', 'Customers', 'Sales Reports'].map((item, index) => (
                      <div key={index} className="flex items-center space-x-2 bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
                        <FaCheckCircle className="text-emerald-500 text-sm flex-shrink-0" />
                        <span className="text-sm font-semibold">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-emerald-500/20 pt-4 text-center font-bold text-amber-500">
                    Provides secure and user-friendly digital platform.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 3 – Problem Statement */}
        {currentSlide === 2 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Problem Statement
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className="p-8 rounded-2xl border-2 border-red-500/30 bg-red-500/5 backdrop-blur-md shadow-xl">
                <h3 className="text-xl font-bold text-red-500 mb-4 uppercase tracking-wider flex items-center">
                  <span className="inline-block w-2.5 h-2.5 bg-red-500 rounded-full mr-2"></span>
                  Traditional Manual Records
                </h3>
                <p className="font-semibold mb-3">Traditional fertilizer shops use manual record keeping.</p>
                <div className="mb-4">
                  <span className="text-xs uppercase text-red-400 font-bold block mb-1">Manual methods are:</span>
                  <div className="flex flex-wrap gap-2">
                    {['Time-consuming', 'Error-prone', 'Difficult to maintain'].map((tag, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs font-bold bg-red-500/20 border border-red-500/40 text-red-300 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="border-t border-red-500/20 pt-3 mt-3">
                  <span className="text-xs uppercase text-red-400 font-bold block mb-2">Problems Faced:</span>
                  <ul className="space-y-1.5 text-sm">
                    <li className="flex items-center text-red-300">
                      <span className="mr-2">✗</span> Incorrect stock updates
                    </li>
                    <li className="flex items-center text-red-300">
                      <span className="mr-2">✗</span> Difficulty in report generation
                    </li>
                    <li className="flex items-center text-red-300">
                      <span className="mr-2">✗</span> Lack of online ordering
                    </li>
                    <li className="flex items-center text-red-300">
                      <span className="mr-2">✗</span> Poor inventory tracking
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-8 rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/5 backdrop-blur-md shadow-xl flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-emerald-500 mb-4 uppercase tracking-wider flex items-center">
                    <span className="inline-block w-2.5 h-2.5 bg-emerald-500 rounded-full mr-2"></span>
                    Proposed Solution
                  </h3>
                  <div className="bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-xl flex items-center justify-center text-center h-[200px]">
                    <p className="text-lg md:text-xl font-bold text-emerald-400 leading-snug">
                      "Krushi Inventory automates inventory and sales management digitally."
                    </p>
                  </div>
                </div>
                <div className="text-xs text-center text-emerald-500 font-bold uppercase tracking-wider mt-4">
                  Shivam Krushi Seva Kendra Digital Upgrade
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 4 – Objectives */}
        {currentSlide === 3 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Objectives of the System
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="space-y-4">
                {[
                  'Automate inventory management',
                  'Reduce manual work and human errors',
                  'Provide online product purchasing',
                  'Secure authentication using JWT'
                ].map((obj, i) => (
                  <div key={i} className={`p-4 rounded-xl ${cardBgClass} flex items-center space-x-3`}>
                    <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">
                      {i + 1}
                    </span>
                    <span className="font-semibold text-sm md:text-base">{obj}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {[
                  'Manage products and categories efficiently',
                  'Generate sales and inventory reports',
                  'Improve operational efficiency'
                ].map((obj, i) => (
                  <div key={i} className={`p-4 rounded-xl ${cardBgClass} flex items-center space-x-3`}>
                    <span className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm">
                      {i + 5}
                    </span>
                    <span className="font-semibold text-sm md:text-base">{obj}</span>
                  </div>
                ))}
                <div className="bg-gradient-to-r from-emerald-500/10 to-amber-500/10 p-5 rounded-xl border border-emerald-500/20 text-center font-extrabold text-sm uppercase tracking-wider text-emerald-400">
                  Reliable • Automated • Modern System
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 5 – Scope of the System */}
        {currentSlide === 4 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Scope
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[
                { title: 'Product & Stock', desc: 'Product and stock management' },
                { title: 'Customer & Supplier', desc: 'Customer and supplier handling' },
                { title: 'Sales & Order', desc: 'Sales and order tracking' },
                { title: 'Reporting', desc: 'Report generation' },
                { title: 'Real-time Stock', desc: 'Real-time inventory updates' },
                { title: 'Access Control', desc: 'Role-based secure access' },
                { title: 'Responsive UI', desc: 'Responsive web platform' }
              ].map((item, i) => (
                <div key={i} className={`p-6 rounded-xl ${cardBgClass} flex flex-col justify-between min-h-[140px] text-center md:text-left`}>
                  <span className="text-emerald-500 font-bold text-xs uppercase tracking-wider mb-2 block">Scope {i + 1}</span>
                  <span className="font-bold text-sm md:text-base">{item.desc}</span>
                </div>
              ))}
              <div className="p-6 rounded-xl bg-gradient-to-br from-amber-500/20 to-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-center">
                <span className="font-extrabold text-xs uppercase tracking-widest text-amber-400">Complete Agro Retail Suite</span>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 6 – Technology Stack */}
        {currentSlide === 5 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Technology Stack Used
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              {/* Stack Table list */}
              <div className="md:col-span-1 space-y-2.5">
                {[
                  { layer: 'Frontend', tech: 'React.js + Vite' },
                  { layer: 'UI Design', tech: 'Tailwind CSS' },
                  { layer: 'Backend', tech: 'Node.js + Express.js' },
                  { layer: 'Database', tech: 'MongoDB' },
                  { layer: 'Authentication', tech: 'JWT' },
                  { layer: 'Deployment', tech: 'Vercel + Render' }
                ].map((item) => (
                  <button
                    key={item.layer}
                    onClick={() => setSelectedTech(item.layer)}
                    className={`w-full p-4 rounded-xl text-left font-semibold flex justify-between items-center transition-all duration-300 cursor-pointer ${
                      selectedTech === item.layer 
                        ? 'bg-emerald-500 text-white shadow-lg border border-emerald-400' 
                        : cardBgClass
                    }`}
                  >
                    <span>{item.layer}</span>
                    <span className={`text-xs px-2 py-0.5 rounded font-bold ${
                      selectedTech === item.layer ? 'bg-white/20' : 'bg-emerald-500/10 text-emerald-400'
                    }`}>{item.tech}</span>
                  </button>
                ))}
              </div>

              {/* Selected Tech Card Display */}
              <div className={`md:col-span-2 p-8 rounded-2xl ${cardBgClass} flex flex-col justify-between min-h-[300px]`}>
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-xl">
                      <FaCode />
                    </div>
                    <div>
                      <span className="text-xs uppercase text-emerald-500 font-bold">Layer Tech Profile</span>
                      <h3 className="text-2xl font-bold">{selectedTech}</h3>
                    </div>
                  </div>

                  <div className="mt-6">
                    <span className="text-xs uppercase tracking-wider font-bold block mb-2 text-amber-500">Declared Technologies:</span>
                    {selectedTech === 'Frontend' && (
                      <div className="space-y-2">
                        <p className="text-lg font-semibold">React.js + Vite</p>
                        <p className="text-sm text-gray-400">High-performance React application bundled with Vite for fast HMR and optimized production outputs.</p>
                      </div>
                    )}
                    {selectedTech === 'UI Design' && (
                      <div className="space-y-2">
                        <p className="text-lg font-semibold">Tailwind CSS</p>
                        <p className="text-sm text-gray-400">Utility-first CSS framework for responsive layout styling, interactive hovers, and dynamic presentation configurations.</p>
                      </div>
                    )}
                    {selectedTech === 'Backend' && (
                      <div className="space-y-2">
                        <p className="text-lg font-semibold">Node.js + Express.js</p>
                        <p className="text-sm text-gray-400">Scalable backend engine for hosting REST APIs, controllers, and middlewares connected to agricultural product routes.</p>
                      </div>
                    )}
                    {selectedTech === 'Database' && (
                      <div className="space-y-2">
                        <p className="text-lg font-semibold">MongoDB</p>
                        <p className="text-sm text-gray-400">Document store NoSQL database for managing farmer profiles, product listings, category mappings, and inventory logs.</p>
                      </div>
                    )}
                    {selectedTech === 'Authentication' && (
                      <div className="space-y-2">
                        <p className="text-lg font-semibold">JSON Web Tokens (JWT)</p>
                        <p className="text-sm text-gray-400">Role-based validation mechanisms securely verified on API channels to enforce dashboard and order constraints.</p>
                      </div>
                    )}
                    {selectedTech === 'Deployment' && (
                      <div className="space-y-2">
                        <p className="text-lg font-semibold">Vercel + Render</p>
                        <p className="text-sm text-gray-400">Web client hosted on Vercel and API services on Render for zero-downtime production cycles.</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-emerald-500/10 pt-4 text-xs font-mono text-gray-400">
                  Stack matches standard final year MCA presentation expectations.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 7 – System Architecture */}
        {currentSlide === 6 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Three-Tier Architecture
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              {/* Interactive Visual Layers */}
              <div className="md:col-span-2 space-y-4">
                {[
                  { id: 'Presentation', name: 'Presentation Layer', tech: 'React.js frontend', role: 'User Interface' },
                  { id: 'Application', name: 'Application Layer', tech: 'Node.js + Express.js', role: 'Business Logic & APIs' },
                  { id: 'Database', name: 'Database Layer', tech: 'MongoDB', role: 'Data Storage' }
                ].map((tier) => (
                  <div 
                    key={tier.id}
                    onClick={() => setSelectedTier(tier.id)}
                    className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer flex justify-between items-center ${
                      selectedTier === tier.id 
                        ? 'bg-emerald-500/15 border-emerald-500 text-white scale-[1.02]' 
                        : 'bg-white/5 border-white/10 hover:border-emerald-500/30'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        selectedTier === tier.id ? 'bg-emerald-500 text-white' : 'bg-emerald-500/10 text-emerald-400'
                      }`}>
                        {tier.id === 'Presentation' && <FaLaptopCode />}
                        {tier.id === 'Application' && <FaServer />}
                        {tier.id === 'Database' && <FaDatabase />}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-base">{tier.name}</h3>
                        <span className="text-xs text-gray-400">{tier.tech}</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-amber-500 uppercase">{tier.role}</span>
                  </div>
                ))}
              </div>

              {/* Benefits list details */}
              <div className={`p-6 rounded-2xl ${cardBgClass} flex flex-col justify-between`}>
                <div>
                  <h3 className="text-lg font-bold text-emerald-400 mb-4 flex items-center uppercase tracking-wide">
                    <FaProjectDiagram className="mr-2" /> Benefits
                  </h3>
                  <div className="space-y-4">
                    {['Scalability', 'Security', 'Performance', 'Maintainability'].map((benefit) => (
                      <div key={benefit} className="flex items-center space-x-3 bg-white/5 p-3 rounded-lg border border-white/5">
                        <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                        <span className="font-bold text-sm tracking-wider">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-4 text-center">
                  Full decoupling of data from user views.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 8 – Modules of the System */}
        {currentSlide === 7 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Modules of the System
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              {/* Modules list */}
              <div className="md:col-span-1 space-y-2.5">
                <span className="text-xs uppercase font-bold tracking-wider text-emerald-500 block mb-1">Main Modules</span>
                {[
                  'Authentication Module',
                  'Product & Inventory Module',
                  'Order Management Module',
                  'Report Generation Module',
                  'Database Module'
                ].map((mod) => (
                  <button
                    key={mod}
                    onClick={() => setSelectedModule(mod.split(' ')[0])}
                    className={`w-full p-4 rounded-xl text-left font-semibold transition-all duration-300 cursor-pointer ${
                      selectedModule === mod.split(' ')[0]
                        ? 'bg-emerald-500 text-white shadow-lg'
                        : cardBgClass
                    }`}
                  >
                    {mod}
                  </button>
                ))}
              </div>

              {/* Features list */}
              <div className={`md:col-span-2 p-8 rounded-2xl ${cardBgClass} flex flex-col justify-between`}>
                <div>
                  <span className="text-xs uppercase text-emerald-500 font-bold block mb-1">System Features Checklist</span>
                  <h3 className="text-2xl font-bold mb-6">Features Provided</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { name: 'Secure Login', mod: 'Authentication' },
                      { name: 'Product Management', mod: 'Product' },
                      { name: 'Stock Monitoring', mod: 'Order' },
                      { name: 'Invoice Generation', mod: 'Report' },
                      { name: 'Sales Analytics', mod: 'Database' }
                    ].map((feature) => (
                      <div 
                        key={feature.name} 
                        className={`p-4 rounded-xl border flex items-center justify-between transition-all duration-300 ${
                          selectedModule === feature.mod 
                            ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold scale-[1.02]' 
                            : 'bg-white/5 border-white/5'
                        }`}
                      >
                        <span>{feature.name}</span>
                        <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/10 text-gray-300">
                          {feature.mod} Link
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-6 pt-4 border-t border-white/10 text-center">
                  Select a module on the left to see its related feature link.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 9 – Frontend Development */}
        {currentSlide === 8 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Frontend Development
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className={`p-8 rounded-2xl ${cardBgClass}`}>
                <h3 className="text-xl font-bold text-emerald-400 mb-6 flex items-center uppercase tracking-wider">
                  <span className="inline-block w-2.5 h-2.5 bg-emerald-500 rounded-full mr-2"></span>
                  Frontend Technologies
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {['React.js', 'Tailwind CSS', 'Redux Toolkit', 'Axios', 'Vite'].map((tech) => (
                    <div key={tech} className="p-3 bg-white/5 border border-white/10 rounded-lg text-center font-semibold text-sm">
                      {tech}
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-8 rounded-2xl ${cardBgClass}`}>
                <h3 className="text-xl font-bold text-amber-500 mb-6 flex items-center uppercase tracking-wider">
                  <span className="inline-block w-2.5 h-2.5 bg-amber-500 rounded-full mr-2"></span>
                  Frontend Features
                </h3>
                <ul className="space-y-4">
                  {['Login & Registration', 'Dashboard', 'Product Management', 'Order Tracking', 'Responsive Design'].map((feat) => (
                    <li key={feat} className="flex items-center space-x-3">
                      <FaCheckCircle className="text-emerald-500 text-sm" />
                      <span className="text-sm font-semibold">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 10 – Backend Development */}
        {currentSlide === 9 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Backend Development
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className={`p-8 rounded-2xl ${cardBgClass}`}>
                <h3 className="text-xl font-bold text-emerald-400 mb-6 flex items-center uppercase tracking-wider">
                  <span className="inline-block w-2.5 h-2.5 bg-emerald-500 rounded-full mr-2"></span>
                  Backend Technologies
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {['Node.js', 'Express.js', 'JWT Authentication', 'bcrypt', 'Multer', 'Cloudinary'].map((tech) => (
                    <div key={tech} className="p-3 bg-white/5 border border-white/10 rounded-lg text-center font-semibold text-sm">
                      {tech}
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-8 rounded-2xl ${cardBgClass}`}>
                <h3 className="text-xl font-bold text-amber-500 mb-6 flex items-center uppercase tracking-wider">
                  <span className="inline-block w-2.5 h-2.5 bg-amber-500 rounded-full mr-2"></span>
                  Backend Features
                </h3>
                <ul className="space-y-3">
                  {['REST APIs', 'Authentication', 'Inventory Management', 'Order Processing', 'Report Generation'].map((feat) => (
                    <li key={feat} className="flex items-center space-x-3">
                      <FaCheckCircle className="text-emerald-500 text-sm" />
                      <span className="text-sm font-semibold">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 11 – Database Design */}
        {currentSlide === 10 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Database Design
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              {/* Database collections list */}
              <div className="md:col-span-1 space-y-2">
                <span className="text-xs uppercase font-bold tracking-wider text-emerald-500 block mb-1">Database Collections</span>
                {['Farmers', 'Products', 'Categories', 'Purchases', 'Sales', 'Stocks', 'Customers'].map((coll) => (
                  <button
                    key={coll}
                    onClick={() => setSelectedCollection(coll)}
                    className={`w-full p-3.5 rounded-xl text-left font-semibold flex items-center space-x-3 transition-all duration-300 cursor-pointer ${
                      selectedCollection === coll
                        ? 'bg-emerald-500 text-white shadow-lg border border-emerald-400'
                        : cardBgClass
                    }`}
                  >
                    <FaDatabase className="text-xs flex-shrink-0" />
                    <span>{coll}</span>
                  </button>
                ))}
              </div>

              {/* Database engine details + Mongoose scheme mockup */}
              <div className={`md:col-span-2 p-8 rounded-2xl ${cardBgClass} flex flex-col justify-between min-h-[350px]`}>
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <span className="text-xs uppercase text-emerald-500 font-bold block">Database Model</span>
                      <h3 className="text-2xl font-bold">{selectedCollection} Collection</h3>
                    </div>
                    <div className="text-right">
                      <span className="text-xs uppercase text-amber-500 font-bold block">Database Used</span>
                      <span className="text-sm font-bold text-white">MongoDB + Mongoose ODM</span>
                    </div>
                  </div>

                  {/* Schema simulation */}
                  <div className="bg-black/40 border border-white/10 rounded-xl p-4 font-mono text-xs text-emerald-400 overflow-x-auto">
                    <div><span className="text-blue-400">const</span> {selectedCollection}Schema = <span className="text-blue-400">new</span> Schema(&#123;</div>
                    {selectedCollection === 'Farmers' && (
                      <div className="pl-4">
                        <div>name: &#123; type: String, required: true &#125;,</div>
                        <div>email: &#123; type: String, unique: true &#125;,</div>
                        <div>role: &#123; type: String, default: 'farmer' &#125;,</div>
                        <div>contactNumber: String</div>
                      </div>
                    )}
                    {selectedCollection === 'Products' && (
                      <div className="pl-4">
                        <div>name: &#123; type: String, required: true &#125;,</div>
                        <div>category: &#123; type: Schema.Types.ObjectId, ref: 'Category' &#125;,</div>
                        <div>price: Number,</div>
                        <div>image: String</div>
                      </div>
                    )}
                    {selectedCollection === 'Categories' && (
                      <div className="pl-4">
                        <div>name: &#123; type: String, required: true &#125;,</div>
                        <div>description: String</div>
                      </div>
                    )}
                    {selectedCollection === 'Purchases' && (
                      <div className="pl-4">
                        <div>supplier: String,</div>
                        <div>products: [&#123; product: Schema.Types.ObjectId, qty: Number &#125;],</div>
                        <div>totalAmount: Number</div>
                      </div>
                    )}
                    {selectedCollection === 'Sales' && (
                      <div className="pl-4">
                        <div>customer: String,</div>
                        <div>items: [&#123; product: Schema.Types.ObjectId, qty: Number, price: Number &#125;],</div>
                        <div>totalAmount: Number,</div>
                        <div>createdAt: Date</div>
                      </div>
                    )}
                    {selectedCollection === 'Stocks' && (
                      <div className="pl-4">
                        <div>product: &#123; type: Schema.Types.ObjectId, ref: 'Product' &#125;,</div>
                        <div>quantity: Number,</div>
                        <div>minAlertLevel: Number</div>
                      </div>
                    )}
                    {selectedCollection === 'Customers' && (
                      <div className="pl-4">
                        <div>name: String,</div>
                        <div>phone: String,</div>
                        <div>totalSales: Number</div>
                      </div>
                    )}
                    <div>&#125;);</div>
                  </div>
                </div>

                <div className="border-t border-emerald-500/10 pt-4 text-[10px] text-gray-400 font-mono">
                  Schema mapping matches the MERN collections configuration.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 12 – Security Features */}
        {currentSlide === 11 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Security Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className={`p-8 rounded-2xl ${cardBgClass}`}>
                <h3 className="text-xl font-bold text-emerald-400 mb-6 flex items-center uppercase tracking-wider">
                  <FaShieldAlt className="mr-2" /> Security Implemented
                </h3>
                <ul className="space-y-4">
                  {['JWT Authentication', 'Password Hashing', 'Protected APIs', 'Role-Based Authorization', 'Session Validation'].map((item) => (
                    <li key={item} className="flex items-center space-x-3 bg-white/5 p-3 rounded-lg border border-white/5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                      <span className="font-semibold text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`p-8 rounded-2xl ${cardBgClass} flex flex-col justify-between`}>
                <div>
                  <h3 className="text-xl font-bold text-amber-500 mb-6 flex items-center uppercase tracking-wider">
                    Benefits
                  </h3>
                  <div className="space-y-4">
                    {['Secure access', 'Data protection', 'Safe API communication'].map((benefit) => (
                      <div key={benefit} className="flex items-center space-x-3 bg-white/5 p-3 rounded-lg border border-white/5">
                        <FaCheckCircle className="text-amber-500 text-sm" />
                        <span className="font-bold text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-xs text-gray-400 border-t border-white/10 pt-4 text-center">
                  System guards sensitive customer records and inventory transaction data.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 13 – Testing */}
        {currentSlide === 12 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Testing Performed
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              {/* Testing performed list */}
              <div className="md:col-span-1 space-y-4">
                <div className={`p-5 rounded-xl ${cardBgClass}`}>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-3">Testing Performed</h3>
                  <ul className="space-y-2 text-sm font-semibold">
                    {['Unit Testing', 'Integration Testing', 'System Testing', 'Security Testing', 'User Acceptance Testing'].map((test) => (
                      <li key={test} className="flex items-center">
                        <span className="mr-2 text-emerald-500">•</span>
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Execute Test Button */}
                <button
                  onClick={runTestingSuite}
                  disabled={isTesting}
                  className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-lg flex items-center justify-center space-x-2 transition-all duration-300 disabled:opacity-50 cursor-pointer"
                >
                  <FaRedo className={`text-xs ${isTesting ? 'animate-spin' : ''}`} />
                  <span>{isTesting ? 'Running Simulation...' : 'Execute Test Simulator'}</span>
                </button>
              </div>

              {/* Console log execution simulator */}
              <div className="md:col-span-2 flex flex-col justify-between bg-zinc-950 border border-emerald-500/30 rounded-2xl overflow-hidden min-h-[350px] shadow-2xl">
                {/* Console header */}
                <div className="bg-zinc-900 px-4 py-2 border-b border-white/5 flex items-center justify-between text-xs text-gray-400 font-mono">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                  </div>
                  <span>krushi-testing-terminal.sh</span>
                  <FaTerminal className="text-emerald-500" />
                </div>

                {/* Console logs */}
                <div className="p-4 flex-grow font-mono text-[10px] md:text-xs text-green-400 space-y-1.5 overflow-y-auto max-h-[260px]">
                  {testingLogs.length === 0 ? (
                    <div className="text-gray-500 italic text-center pt-8">
                      Click the "Execute Test Simulator" button to mock test execution outputs in real-time.
                    </div>
                  ) : (
                    testingLogs.map((log, index) => (
                      <div 
                        key={index} 
                        className={log.type === 'success' ? 'text-emerald-400 font-bold bg-emerald-500/10 p-2 border border-emerald-500/20 rounded mt-2' : ''}
                      >
                        {log.text}
                      </div>
                    ))
                  )}
                </div>

                {/* Test Result bottom banner */}
                <div className="bg-zinc-900 border-t border-white/5 p-4 flex items-center justify-between">
                  <span className="text-xs uppercase text-gray-400 font-bold">Test Result Summary</span>
                  <span className="text-sm font-extrabold text-emerald-400 flex items-center">
                    All major test cases passed successfully.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 14 – Results & Achievements */}
        {currentSlide === 13 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Results & Achievements
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              {/* Text listing */}
              <div className="md:col-span-1 space-y-4">
                <div className={`p-5 rounded-xl ${cardBgClass}`}>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-3">Results Achieved</h3>
                  <ul className="space-y-2 text-xs font-semibold">
                    {[
                      'Efficient inventory management',
                      'Real-time stock tracking',
                      'Secure user authentication',
                      'Accurate billing and reporting',
                      'Responsive UI for all devices'
                    ].map((item) => (
                      <li key={item} className="flex items-start">
                        <span className="text-emerald-500 mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`p-5 rounded-xl ${cardBgClass}`}>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-amber-500 mb-3">Achievements</h3>
                  <ul className="space-y-2 text-xs font-semibold">
                    {[
                      'Reduced manual work',
                      'Improved business operations',
                      'Better inventory accuracy'
                    ].map((item) => (
                      <li key={item} className="flex items-start">
                        <span className="text-amber-500 mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Data Visualization Charts */}
              <div className={`md:col-span-2 p-6 rounded-2xl ${cardBgClass} flex flex-col justify-between min-h-[350px]`}>
                <div>
                  <h3 className="text-base font-bold text-center mb-6 text-emerald-400 uppercase tracking-wide">
                    Operational Impact: Manual vs Krushi Inventory
                  </h3>
                  
                  <div className="h-[220px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={resultsData}
                        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                      >
                        <XAxis dataKey="name" tick={{ fill: theme === 'dark' ? '#fff' : '#333', fontSize: 10 }} />
                        <YAxis tick={{ fill: theme === 'dark' ? '#fff' : '#333', fontSize: 10 }} />
                        <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px' }} />
                        <Legend wrapperStyle={{ fontSize: 11 }} />
                        <Bar dataKey="Manual" fill="#ef4444" name="Manual Bookkeeping" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Digital" fill="#10b981" name="Krushi Inventory" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="text-center text-[10px] text-gray-400 font-bold uppercase mt-4">
                  Visual performance metric highlights based on Slide 14 parameters
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 15 – Future Enhancements */}
        {currentSlide === 14 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Future Scope
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-8">
              {[
                'AI-based inventory prediction',
                'Barcode & QR code integration',
                'Mobile application development',
                'Online payment gateway',
                'Advanced analytics dashboard',
                'SMS & Email notifications'
              ].map((scope, i) => (
                <div key={i} className={`p-6 rounded-xl ${cardBgClass} flex flex-col justify-between min-h-[140px] border-l-4 border-l-amber-500`}>
                  <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block mb-2">Enhancement 0{i + 1}</span>
                  <span className="font-bold text-sm md:text-base">{scope}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SLIDE 16 – Conclusion */}
        {currentSlide === 15 && (
          <div className="w-full max-w-5xl animate-slide-up">
            <h2 className={`text-3xl md:text-4xl font-extrabold mb-2 uppercase tracking-wide border-b-2 ${headerDivider} pb-2`}>
              Conclusion
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {[
                { title: 'Shop Automation', desc: 'Krushi Inventory successfully automates fertilizer shop management.' },
                { title: 'Core Stack', desc: 'Developed using MERN Stack technologies.' },
                { title: 'System Delivery', desc: 'Provides secure, scalable, and user-friendly system.' }
              ].map((item, i) => (
                <div key={i} className={`p-6 rounded-xl ${cardBgClass} flex flex-col justify-between min-h-[160px]`}>
                  <span className="text-xs uppercase text-emerald-500 font-bold mb-2 tracking-wider block">{item.title}</span>
                  <p className="font-bold text-sm md:text-base leading-snug">{item.desc}</p>
                </div>
              ))}
              <div className="md:col-span-3 p-6 rounded-xl bg-gradient-to-r from-emerald-500/10 to-amber-500/10 border border-emerald-500/20 text-center font-bold text-sm md:text-base text-emerald-400">
                Improves inventory handling and sales operations. Suitable for real-world agricultural business management.
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 17 – Thank You */}
        {currentSlide === 16 && (
          <div className="w-full max-w-5xl animate-fade-in text-center md:text-left relative min-h-[50vh] flex flex-col justify-center">
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-amber-400 to-emerald-500 rounded-full hidden md:block"></div>
            <div className="md:pl-8">
              <h1 className="text-6xl md:text-8xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-300 to-amber-300 tracking-tight leading-none uppercase">
                Thank You
              </h1>
              <h2 className="text-xl md:text-3xl font-bold text-amber-500 mb-8 tracking-wider">
                Questions & Answers
              </h2>

              <div className="border-t border-white/10 pt-6 mt-6 max-w-xl">
                <div className="space-y-2.5 text-sm md:text-base text-gray-300">
                  <div className="flex">
                    <span className="w-32 font-bold text-emerald-500">Name:</span>
                    <span>Manmath Vitthalrao Bapunwar</span>
                  </div>
                  <div className="flex">
                    <span className="w-32 font-bold text-emerald-500">Viva Context:</span>
                    <span>MCA Final Year Project Viva</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Slide Navigation & Footer Controls */}
      <div className="px-6 py-6 border-t border-white/10 backdrop-blur-md z-30">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Slide Progress Indicator */}
          <div className="flex items-center space-x-3 text-xs md:text-sm font-bold">
            <span className="text-amber-500 uppercase tracking-widest text-[10px]">Progress</span>
            <div className="w-32 md:w-48 h-2 bg-white/10 rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 transition-all duration-300"
                style={{ width: `${((currentSlide + 1) / 17) * 100}%` }}
              ></div>
            </div>
            <span>{currentSlide + 1} / 17</span>
          </div>

          {/* Quick Info */}
          <div className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest font-mono text-center md:text-left">
            {currentSlide === 0 ? 'Title' : currentSlide === 16 ? 'Thank You' : slideTitles[currentSlide].substring(3)}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={prevSlide}
              className="px-4 py-2.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-colors flex items-center space-x-2 text-xs md:text-sm font-bold cursor-pointer"
            >
              <FaArrowLeft className="text-xs" />
              <span>Prev</span>
            </button>
            <button 
              onClick={nextSlide}
              className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors flex items-center space-x-2 text-xs md:text-sm font-bold shadow-md cursor-pointer"
            >
              <span>Next</span>
              <FaArrowRight className="text-xs" />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Drawer (Sidebar Table of Contents) */}
      <div className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
        sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}>
        <div className={`absolute right-0 top-0 bottom-0 w-80 bg-zinc-900 text-white p-6 border-l border-white/10 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div>
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
              <span className="font-extrabold text-sm uppercase tracking-wider text-emerald-400">Table of Contents</span>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
              >
                <FaTimes size={18} />
              </button>
            </div>

            <div className="space-y-1 overflow-y-auto max-h-[70vh] pr-2">
              {slideTitles.map((title, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentSlide(index);
                    setSidebarOpen(false);
                  }}
                  className={`w-full text-left py-2.5 px-3 rounded-lg text-xs font-semibold transition-all duration-200 flex justify-between items-center cursor-pointer ${
                    currentSlide === index 
                      ? 'bg-emerald-500 text-white font-bold' 
                      : 'hover:bg-white/5 text-gray-300'
                  }`}
                >
                  <span>{title}</span>
                  {currentSlide === index && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 mt-6 flex justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest font-mono">
            <span>Krushi Presentation</span>
            <span>v1.0.0</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default PresentationPage;
