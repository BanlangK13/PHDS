/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  LayoutDashboard, 
  Users, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  Mail, 
  TrendingUp, 
  UserCheck, 
  Dumbbell, 
  CreditCard,
  ChevronRight,
  MoreVertical,
  Scale,
  Heart,
  Footprints,
  Moon,
  Sun,
  Plus,
  Edit2,
  Trash2,
  Filter,
  Grid,
  ArrowRight,
  Menu,
  X,
  ShieldCheck,
  Zap,
  Target,
  Clock,
  Calendar
} from 'lucide-react';
import { HeroAnimation } from './components/HeroAnimation';

type View = 'landing' | 'login' | 'register' | 'dashboard' | 'programs';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('landing');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleView = (view: View) => {
    setCurrentView(view);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0f0b] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      <AnimatePresence mode="wait">
        {currentView === 'landing' && (
          <LandingPage 
            key="landing" 
            onLogin={() => toggleView('login')} 
            onRegister={() => toggleView('register')} 
            onDashboard={() => toggleView('dashboard')} 
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
          />
        )}
        {currentView === 'login' && (
          <LoginPage key="login" onBack={() => toggleView('landing')} onLogin={() => toggleView('dashboard')} onRegister={() => toggleView('register')} />
        )}
        {currentView === 'register' && (
          <RegisterPage key="register" onBack={() => toggleView('landing')} onLogin={() => toggleView('login')} />
        )}
        {(currentView === 'dashboard' || currentView === 'programs') && (
          <DashboardLayout 
            key="dashboard" 
            currentView={currentView} 
            setView={toggleView} 
            onLogout={() => toggleView('landing')} 
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Landing Page ---
function LandingPage({ onLogin, onRegister, onDashboard, isDarkMode, toggleDarkMode }: { onLogin: () => void, onRegister: () => void, onDashboard: () => void, isDarkMode: boolean, toggleDarkMode: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="flex flex-col"
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 lg:px-40 sticky top-0 bg-white/90 dark:bg-[#0a0f0b]/90 backdrop-blur-md z-50 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
          <div className="bg-[#0df259] p-1.5 rounded-lg">
            <Activity className="text-slate-900 w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black tracking-tight">PHDS</h2>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm font-medium hover:text-[#0df259] transition-colors">เกี่ยวกับเรา</a>
          <a href="#features" className="text-sm font-medium hover:text-[#0df259] transition-colors">คุณสมบัติ</a>
          <a href="#how-it-works" className="text-sm font-medium hover:text-[#0df259] transition-colors">วิธีการใช้งาน</a>
        </nav>
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>
          <div className="hidden sm:flex gap-3">
            <button onClick={onLogin} className="px-4 py-2 text-sm font-bold hover:text-[#0df259] transition-colors">ลงชื่อเข้าใช้</button>
            <button onClick={onRegister} className="px-5 py-2 bg-[#0df259] text-slate-900 rounded-lg text-sm font-bold shadow-lg shadow-[#0df259]/20 hover:scale-105 transition-transform">ลงทะเบียน</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 lg:px-40 py-12 lg:py-24 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4">
              <span className="bg-[#0df259]/20 text-[#0df259] px-3 py-1 rounded-full text-xs font-bold w-fit uppercase tracking-widest">โซลูชันสุขภาพอัจฉริยะ</span>
              <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
                ระบบพัฒนาสุขภาพ <span className="text-[#0df259]">ร่างกาย</span> เฉพาะบุคคล
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-xl">
                ระบบอัจฉริยะที่ช่วยวิเคราะห์ข้อมูลสุขภาพและให้คำแนะนำการออกกำลังกายที่เหมาะสมกับคุณโดยเฉพาะ
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button onClick={onRegister} className="px-8 py-4 bg-[#0df259] text-slate-900 rounded-xl text-lg font-bold shadow-xl shadow-[#0df259]/30 hover:bg-[#0df259]/90 transition-all">ลงทะเบียนตอนนี้</button>
              <button onClick={onDashboard} className="px-8 py-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-xl text-lg font-bold hover:bg-slate-50 transition-all">ทดลองใช้งานแดชบอร์ด</button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            <HeroAnimation />
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 lg:px-40 py-24 bg-white dark:bg-[#0d140e] border-t border-slate-50 dark:border-slate-800">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-black mb-6">เกี่ยวกับระบบ</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            แพลตฟอร์มของเราผสมผสานการวิเคราะห์ข้อมูลขั้นสูงกับวิทยาศาสตร์การกีฬาเพื่อให้แนวทางการพัฒนาสุขภาพแบบองค์รวม
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Activity, title: 'วิเคราะห์สุขภาพ', desc: 'เจาะลึกข้อมูลสุขภาพที่สำคัญของคุณเพื่อภาพรวมของร่างกายที่สมบูรณ์', color: 'text-[#0df259]', bg: 'bg-[#0df259]/10' },
            { icon: Scale, title: 'คำนวณ BMI', desc: 'ผลดัชนีมวลกายแบบทันทีพร้อมการจัดหมวดหมู่ตามหลักวิทยาศาสตร์', color: 'text-blue-500', bg: 'bg-blue-500/10' },
            { icon: Dumbbell, title: 'แผนการออกกำลังกาย', desc: 'ตารางการออกกำลังกายที่ออกแบบมาเพื่อความต้องการเฉพาะของร่างกายคุณ', color: 'text-orange-500', bg: 'bg-orange-500/10' },
            { icon: Zap, title: 'ติดตามสุขภาพ', desc: 'ติดตามความคืบหน้าของคุณเมื่อเวลาผ่านไปด้วยรายงานที่เข้าใจง่าย', color: 'text-purple-500', bg: 'bg-purple-500/10' },
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-white dark:bg-[#102216] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl hover:border-[#0df259]/50 transition-all"
            >
              <div className={`${item.bg} ${item.color} p-4 rounded-xl w-fit mb-6`}>
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl mb-3">{item.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 lg:px-40 py-24">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="text-4xl font-black mb-12 leading-tight">เสริมสร้างสุขภาพของคุณด้วยฟีเจอร์อัจฉริยะ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Target, title: 'คำแนะนำเฉพาะบุคคล', desc: 'ข้อมูลเชิงลึกที่ขับเคลื่อนด้วย AI ซึ่งปรับให้เหมาะกับร่างกายและเป้าหมายของคุณ' },
                { icon: Activity, title: 'วิเคราะห์ BMI', desc: 'การประเมินน้ำหนักตามหลักวิทยาศาสตร์และการคาดการณ์อัตราการเผาผลาญ' },
                { icon: Users, title: 'โปรแกรมโดยเทรนเนอร์', desc: 'เข้าถึงชุดการออกกำลังกายที่ออกแบบโดยผู้เชี่ยวชาญการฝึกสอนร่างกาย' },
                { icon: LayoutDashboard, title: 'แดชบอร์ดสุขภาพ', desc: 'การแสดงข้อมูลภาพตามเวลาจริงของวิวัฒนาการสุขภาพและความสำเร็จของคุณ' },
              ].map((f, i) => (
                <div key={i} className="flex flex-col gap-4 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                  <f.icon className="text-[#0df259] w-8 h-8" />
                  <h4 className="font-bold text-lg">{f.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-2/5">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-900 p-3">
              <img 
                src="https://picsum.photos/seed/healthapp/800/1200" 
                alt="App Mockup" 
                className="rounded-[2rem] w-full"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 lg:px-40 py-12 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="bg-[#0df259] p-1 rounded-lg">
            <Activity className="text-slate-900 w-5 h-5" />
          </div>
          <span className="font-black text-xl">PHDS</span>
        </div>
        <p className="text-slate-500 text-sm">© 2024 ระบบพัฒนาสุขภาพร่างกายเฉพาะบุคคล สงวนลิขสิทธิ์ทุกประการ</p>
        <div className="flex gap-6">
          <Mail className="text-slate-400 hover:text-[#0df259] cursor-pointer transition-colors" />
          <Bell className="text-slate-400 hover:text-[#0df259] cursor-pointer transition-colors" />
          <Settings className="text-slate-400 hover:text-[#0df259] cursor-pointer transition-colors" />
        </div>
      </footer>
    </motion.div>
  );
}

// --- Login Page ---
function LoginPage({ onBack, onLogin, onRegister }: { onBack: () => void, onLogin: () => void, onRegister: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="min-h-screen flex items-center justify-center p-6"
    >
      <div className="w-full max-w-[1100px] grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="hidden lg:block relative bg-[#0df259]/10">
          <img 
            src="https://picsum.photos/seed/fitness/1000/1200" 
            alt="Login" 
            className="absolute inset-0 w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-12 text-white">
            <h2 className="text-4xl font-bold mb-4">นวัตกรรมเพื่อสุขภาพที่ดีกว่า</h2>
            <p className="text-lg text-slate-200">เข้าถึงการวิเคราะห์และแผนพัฒนาสุขภาพส่วนบุคคลด้วยเทคโนโลยี AI ล่าสุดเพื่อคุณโดยเฉพาะ</p>
          </div>
        </div>
        <div className="p-12 lg:p-20 flex flex-col justify-center">
          <button onClick={onBack} className="mb-12 text-slate-400 hover:text-slate-900 flex items-center gap-2 transition-colors">
            <ChevronRight className="rotate-180" /> กลับหน้าหลัก
          </button>
          <div className="mb-10">
            <h1 className="text-3xl font-bold mb-2">ยินดีต้อนรับ</h1>
            <p className="text-slate-500">ระบบพัฒนาสุขภาพร่างกายเฉพาะบุคคล (PHDS)</p>
          </div>
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">อีเมล หรือ ชื่อผู้ใช้</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-[#0df259] outline-none" placeholder="ระบุอีเมลหรือชื่อผู้ใช้ของคุณ" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">รหัสผ่าน</label>
              <div className="relative">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input type="password" className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-[#0df259] outline-none" placeholder="••••••••" />
              </div>
            </div>
            <button type="submit" className="w-full bg-[#0df259] text-slate-900 font-bold py-4 rounded-xl shadow-lg shadow-[#0df259]/20 hover:scale-[1.02] transition-transform">เข้าสู่ระบบ</button>
          </form>
          <p className="mt-8 text-center text-slate-500">
            ยังไม่มีบัญชีผู้ใช้? <button onClick={onRegister} className="text-[#0df259] font-bold hover:underline">สมัครสมาชิก</button>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// --- Register Page ---
function RegisterPage({ onBack, onLogin }: { onBack: () => void, onLogin: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="min-h-screen flex items-center justify-center p-6"
    >
      <div className="w-full max-w-[1100px] grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="hidden lg:block relative bg-[#0df259]/10">
          <img 
            src="https://picsum.photos/seed/register/1000/1200" 
            alt="Register" 
            className="absolute inset-0 w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-12 left-12 right-12 p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 text-white">
            <p className="text-xl font-semibold leading-snug">"การเริ่มต้นที่ถูกต้อง คือกุญแจสำคัญสู่สุขภาพที่ยั่งยืน"</p>
            <p className="mt-2 text-sm italic opacity-80">— ทีมผู้เชี่ยวชาญด้านสุขภาพ</p>
          </div>
        </div>
        <div className="p-12 lg:p-20 flex flex-col justify-center">
          <button onClick={onBack} className="mb-8 text-slate-400 hover:text-slate-900 flex items-center gap-2 transition-colors">
            <ChevronRight className="rotate-180" /> กลับหน้าหลัก
          </button>
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">สมัครสมาชิก</h1>
            <p className="text-slate-500">สมัครสมาชิกเพื่อเริ่มต้นการดูแลสุขภาพเฉพาะบุคคลของคุณ</p>
          </div>
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">ชื่อ-นามสกุล</label>
              <input className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-[#0df259]" placeholder="กรอกชื่อ-นามสกุลของคุณ" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">อีเมล</label>
              <input className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-[#0df259]" placeholder="example@health.com" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">รหัสผ่าน</label>
                <input type="password" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-[#0df259]" placeholder="••••••••" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">ยืนยันรหัสผ่าน</label>
                <input type="password" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-[#0df259]" placeholder="••••••••" />
              </div>
            </div>
            <button type="submit" className="w-full bg-[#0df259] text-slate-900 font-bold py-4 rounded-xl shadow-lg shadow-[#0df259]/20 hover:scale-[1.02] transition-transform">สมัครสมาชิก</button>
          </form>
          <p className="mt-8 text-center text-slate-500">
            มีบัญชีอยู่แล้ว? <button onClick={onLogin} className="text-[#0df259] font-bold hover:underline">เข้าสู่ระบบ</button>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// --- Dashboard Layout ---
function DashboardLayout({ currentView, setView, onLogout, isDarkMode, toggleDarkMode }: { currentView: View, setView: (v: View) => void, onLogout: () => void, isDarkMode: boolean, toggleDarkMode: () => void }) {
  return (
    <div className="flex h-screen overflow-hidden bg-white dark:bg-[#0a0f0b]">
      {/* Sidebar */}
      <aside className="w-72 bg-white dark:bg-[#0d140e] border-r border-slate-50 dark:border-slate-800 hidden lg:flex flex-col">
        <div className="p-8 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-12">
            <div className="bg-[#0df259] p-1.5 rounded-lg">
              <Activity className="text-slate-900 w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-sm font-bold leading-tight">ระบบพัฒนาสุขภาพ</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">System Admin</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard Overview' },
              { id: 'users', icon: Users, label: 'จัดการผู้ใช้งาน' },
              { id: 'trainers', icon: UserCheck, label: 'จัดการเทรนเนอร์' },
              { id: 'programs', icon: Dumbbell, label: 'โปรแกรมออกกำลังกาย' },
              { id: 'bmi', icon: Scale, label: 'ตั้งค่าเกณฑ์ BMI' },
              { id: 'reports', icon: Mail, label: 'รายงานระบบ' },
            ].map((item) => (
              <button 
                key={item.id}
                onClick={() => setView(item.id as View)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentView === item.id ? 'bg-[#0df259]/10 text-[#0df259] font-bold' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="pt-8 border-t border-slate-50 dark:border-slate-800">
            <div className="flex items-center gap-3 px-2">
              <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 overflow-hidden">
                <img src="https://picsum.photos/seed/admin/100/100" alt="Admin" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate">Somchai Dev</p>
                <button onClick={onLogout} className="text-[10px] text-slate-400 hover:text-red-500 transition-colors">ออกจากระบบ</button>
              </div>
              <LogOut className="w-4 h-4 text-slate-300 cursor-pointer hover:text-red-500 transition-colors" onClick={onLogout} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-y-auto bg-slate-50/50 dark:bg-[#0a0f0b]">
        <header className="h-20 bg-white/80 dark:bg-[#0d140e]/80 backdrop-blur-md border-b border-slate-50 dark:border-slate-800 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-8">
            <h2 className="text-xl font-bold tracking-tight">{currentView === 'dashboard' ? 'ภาพรวมระบบ' : 'จัดการโปรแกรม'}</h2>
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
              <input className="bg-slate-50 dark:bg-slate-800 border-none rounded-xl pl-10 pr-4 py-2.5 text-sm w-80 focus:ring-2 focus:ring-[#0df259]/50" placeholder="ค้นหาข้อมูล..." />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-[#0df259] transition-colors"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#0df259] rounded-full ring-2 ring-white dark:ring-slate-900"></span>
            </button>
            <div className="h-8 w-px bg-slate-100 dark:bg-slate-800 mx-2"></div>
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold">Admin Panel v2.4</p>
              <p className="text-[10px] text-slate-400">Updated 2 mins ago</p>
            </div>
          </div>
        </header>

        <div className="p-8">
          {currentView === 'dashboard' ? <DashboardView /> : <ProgramsView />}
        </div>
      </main>
    </div>
  );
}

function DashboardView() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: '12,840', trend: '+12.4%', icon: Users, color: 'text-[#0df259]', bg: 'bg-[#0df259]/10' },
          { label: 'Active Members', value: '8,420', trend: '+5.2%', icon: UserCheck, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Program Usage', value: '156.2k', trend: '+18.1%', icon: Dumbbell, color: 'text-orange-500', bg: 'bg-orange-500/10' },
          { label: 'Revenue (MTD)', value: '฿1,245k', trend: '-2.4%', icon: CreditCard, color: 'text-emerald-500', bg: 'bg-emerald-500/10', negative: true },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-[1.5rem] border border-slate-50 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.bg} ${stat.color} p-2.5 rounded-xl`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${stat.negative ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>{stat.trend}</span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black">{stat.value}</h3>
            <div className="mt-4 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className={`h-full ${stat.color.replace('text', 'bg')} rounded-full`} style={{ width: '70%' }}></div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold">การลงทะเบียนสมาชิกใหม่</h3>
              <button className="text-[#0df259] text-sm font-bold flex items-center gap-1 hover:underline">View All <ChevronRight className="w-4 h-4" /></button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4">สมาชิก</th>
                    <th className="px-6 py-4">สถานะ</th>
                    <th className="px-6 py-4">โปรแกรม</th>
                    <th className="px-6 py-4">วันที่เข้าร่วม</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {[
                    { name: 'Kanda R.', id: '#M-8829', status: 'Active', program: 'Weight Loss Adv.', date: '22 Oct 2023', seed: 'user1' },
                    { name: 'Arthit S.', id: '#M-7721', status: 'Pending', program: 'Muscle Gain', date: '21 Oct 2023', seed: 'user2' },
                    { name: 'Wichai L.', id: '#M-9012', status: 'Active', program: 'Cardio Focus', date: '20 Oct 2023', seed: 'user3' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={`https://picsum.photos/seed/${row.seed}/100/100`} className="w-9 h-9 rounded-full" alt={row.name} referrerPolicy="no-referrer" />
                          <div>
                            <p className="text-sm font-bold">{row.name}</p>
                            <p className="text-[10px] text-slate-400">{row.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${row.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${row.status === 'Active' ? 'bg-green-600' : 'bg-amber-600'}`}></span> {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-600 dark:text-slate-400">{row.program}</td>
                      <td className="px-6 py-4 text-xs text-slate-400">{row.date}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-[#0df259]"><MoreVertical className="w-5 h-5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="font-bold mb-6 flex items-center gap-2">
              <Scale className="text-[#0df259] w-5 h-5" /> BMI Criteria Settings
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <div className="flex justify-between mb-2">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">ช่วงปกติ</p>
                  <span className="text-[10px] text-[#0df259] font-bold">Editing...</span>
                </div>
                <div className="flex items-center gap-2">
                  <input className="w-full bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm" defaultValue="18.5" />
                  <span className="text-slate-400 text-xs">to</span>
                  <input className="w-full bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm" defaultValue="24.9" />
                </div>
              </div>
              <button className="w-full py-3 bg-[#0df259] text-slate-900 font-bold rounded-xl shadow-lg shadow-[#0df259]/20 hover:scale-[1.02] transition-transform">อัปเดตเกณฑ์ BMI</button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="font-bold mb-6">เทรนเนอร์ยอดนิยม</h3>
            <div className="space-y-5">
              {[
                { name: 'Coach Tanawat', role: 'HIIT Specialist', rating: '4.9/5', sessions: '120 Sessions', seed: 't1' },
                { name: 'Coach Nattaya', role: 'Yoga & Flexibility', rating: '5.0/5', sessions: '85 Sessions', seed: 't2' },
                { name: 'Coach Somrak', role: 'Powerlifting', rating: '4.8/5', sessions: '210 Sessions', seed: 't3' },
              ].map((t, i) => (
                <div key={i} className="flex items-center gap-4">
                  <img src={`https://picsum.photos/seed/${t.seed}/100/100`} className="w-10 h-10 rounded-xl object-cover" alt={t.name} referrerPolicy="no-referrer" />
                  <div className="flex-1">
                    <p className="text-sm font-bold">{t.name}</p>
                    <p className="text-[10px] text-slate-500">{t.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-[#0df259]">{t.rating}</p>
                    <p className="text-[9px] text-slate-400">{t.sessions}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgramsView() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">จัดการโปรแกรม</h1>
          <p className="text-slate-500">สร้างและจัดการตารางการออกกำลังกายสำหรับนักเรียนของคุณ</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-[#0df259] text-slate-900 rounded-xl font-bold hover:scale-[1.02] transition-transform shadow-lg shadow-[#0df259]/20">
          <Plus className="w-5 h-5" /> เพิ่มโปรแกรมใหม่
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { label: 'โปรแกรมทั้งหมด', value: '24', trend: '+2 ในเดือนนี้', badge: 'ถ่ายทอดสด' },
          { label: 'นักเรียนที่ดูแล', value: '156', trend: 'Active Users', avatars: true },
          { label: 'อัตราการจบโปรแกรม', value: '88%', trend: 'Progress', bar: true },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 text-sm font-medium">{stat.label}</span>
              {stat.badge && <span className="bg-[#0df259]/10 text-[#0df259] text-[10px] font-bold px-2 py-1 rounded">{stat.badge}</span>}
            </div>
            <h3 className="text-3xl font-black mb-2">{stat.value}</h3>
            {stat.avatars && (
              <div className="flex -space-x-2">
                {[1,2,3].map(n => <img key={n} src={`https://picsum.photos/seed/s${n}/100/100`} className="w-6 h-6 rounded-full border-2 border-white dark:border-slate-900" alt="student" referrerPolicy="no-referrer" />)}
                <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[8px] font-bold text-slate-500">+153</div>
              </div>
            )}
            {stat.bar && (
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-4 overflow-hidden">
                <div className="bg-[#0df259] h-full" style={{ width: '88%' }}></div>
              </div>
            )}
            {!stat.avatars && !stat.bar && <p className="text-xs text-[#0df259] font-bold">{stat.trend}</p>}
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight">โปรแกรมการออกกำลังกายที่เปิดอยู่</h2>
          <div className="flex gap-2">
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg"><Filter className="w-5 h-5" /></button>
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg"><Grid className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'Lean & Toned Core', bmi: 'BMI 18.5 - 24.9 (ปกติ)', desc: 'Focuses on high-intensity abdominal strengthening and full-body stability exercises.', time: '45 นาที / ครั้ง', freq: '3 วัน / สัปดาห์', color: 'bg-blue-100 text-blue-600' },
            { title: 'Metabolic Burn Advanced', bmi: 'BMI 25.0 - 29.9 (น้ำหนักเกิน)', desc: 'Designed for effective calorie burning through compound movements and short rest intervals.', time: '60 นาที / ครั้ง', freq: '5 วัน / สัปดาห์', color: 'bg-orange-100 text-orange-600' },
            { title: 'Strength & Mass Foundation', bmi: 'BMI < 18.5 (น้ำหนักน้อยกว่าเกณฑ์)', desc: 'Slow tempo lifting focusing on hypertrophy and increased caloric intake recommendations.', time: '50 นาที / ครั้ง', freq: '4 วัน / สัปดาห์', color: 'bg-green-100 text-green-600' },
          ].map((p, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-900 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden group hover:border-[#0df259]/50 transition-all"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${p.color}`}>{p.bmi}</span>
                    <h3 className="text-xl font-bold mt-3">{p.title}</h3>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-2 text-slate-300 hover:text-[#0df259] transition-colors"><Edit2 className="w-4 h-4" /></button>
                    <button className="p-2 text-slate-300 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-6">{p.desc}</p>
                <div className="grid grid-cols-2 gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs font-bold">{p.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500">
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs font-bold">{p.freq}</span>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 px-8 py-4 flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Updated 2 days ago</span>
                <button className="text-[#0df259] text-xs font-bold flex items-center gap-1 hover:underline">ดูรายละเอียด <ArrowRight className="w-3 h-3" /></button>
              </div>
            </motion.div>
          ))}
          <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[1.5rem] flex flex-col items-center justify-center p-12 gap-4 group cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all">
            <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-[#0df259] group-hover:bg-[#0df259]/10 transition-all">
              <Plus className="w-8 h-8" />
            </div>
            <div className="text-center">
              <p className="font-bold">สร้างโปรแกรมใหม่</p>
              <p className="text-xs text-slate-400">เริ่มร่างแผนการออกกำลังกายใหม่</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
