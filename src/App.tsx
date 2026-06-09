/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  Activity as ActivityIcon,
  Award,
  ChevronRight,
  Cpu,
  FileText,
  FolderKanban,
  Heart,
  HelpCircle,
  Network,
  Phone,
  Radio,
  Server,
  Settings,
  Shield,
  ShieldAlert,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { dbService } from "./db/dbService";
import { Navbar } from "./components/Navbar";
import { AboutAndCertifications } from "./components/AboutAndCertifications";
import { ProjectSection } from "./components/ProjectSection";
import { ActivityTimeline } from "./components/ActivityTimeline";
import { TechnicalReports } from "./components/TechnicalReports";
import { EquipmentStatus } from "./components/EquipmentStatus";
import { PhotoGallery } from "./components/PhotoGallery";
import { ContactSection } from "./components/ContactSection";
import { AdminPanel } from "./components/AdminPanel";

import { Project, Activity, Report, Equipment, GalleryItem, ContactInfo, UserProfile } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  
  // App state loaded from custom Client-Side DB Service
  const [projects, setProjects] = useState<Project[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  // Authentication states
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [gatePassword, setGatePassword] = useState("");
  const [gateError, setGateError] = useState("");

  // System general diagnostic states
  const [pingTimer, setPingTimer] = useState("0.0 ms");

  useEffect(() => {
    // Load initial data
    setProjects(dbService.getProjects());
    setActivities(dbService.getActivities());
    setReports(dbService.getReports());
    setEquipment(dbService.getEquipment());
    setGallery(dbService.getGallery());
    setContact(dbService.getContactInfo());
    setProfile(dbService.getUserProfile());

    // Check if previously logged in as admin
    const authStatus = localStorage.getItem("telecom_portfolio_isAdmin") === "true";
    setIsAdmin(authStatus);

    // Keep dynamic simulated ping metrics updating
    const interval = setInterval(() => {
      const ms = (Math.random() * 3 + 2).toFixed(1);
      setPingTimer(`${ms} ms`);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleAdminLogin = (pass: string): boolean => {
    const creds = dbService.getAdminCredentials();
    if (pass === creds.password) {
      setIsAdmin(true);
      localStorage.setItem("telecom_portfolio_isAdmin", "true");
      return true;
    }
    return false;
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem("telecom_portfolio_isAdmin");
    setIsAdminOpen(false);
  };

  if (!profile || !contact) {
    return (
      <div className="h-screen bg-slate-900 flex flex-col items-center justify-center font-mono text-cyan-400 gap-2">
        <Server className="w-8 h-8 animate-spin" />
        <span>BOOTING_UP_NOC_TERMINAL_NODE...</span>
      </div>
    );
  }

  if (!isAdmin) {
    const handleGateSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const success = handleAdminLogin(gatePassword);
      if (success) {
        setGateError("");
        setGatePassword("");
      } else {
        setGateError("رمز المصادقة غير صحيح. اتصال مرفوض.");
      }
    };

    const handleAutoLogin = () => {
      handleAdminLogin("admin");
    };

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 selection:bg-indigo-600 selection:text-white relative overflow-hidden" id="secure-gate-container">
        {/* Glowing cyber vectors */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08),transparent_70%)]" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
        
        <div className="w-full max-w-lg bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-3xl p-8 shadow-2xl relative z-10 space-y-6 text-center">
          <div className="space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-520 to-cyan-400 flex items-center justify-center text-white mx-auto shadow-xl shadow-indigo-500/10 border border-indigo-500/20">
              <Shield className="w-8 h-8 text-cyan-400 animate-pulse" />
            </div>
            
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 bg-indigo-950/40 border border-indigo-500/10 px-3 py-1 rounded-full text-[10px] text-indigo-400 font-bold select-none font-mono">
                SECURE GATEWAY v2.80
              </div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight">
                بوابة الولوج الآمن للحاسب والتحكم
              </h1>
              <p className="text-sm font-semibold text-cyan-400">
                المهندس محمد حسن مطرود
              </p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                هذا المورد مخصص لمدير الأنظمة المركزية ومصرح له فقط. جميع العمليات والولوج واللحامات مسجلة عبر عنوان الـ IP والاتصال الفيدرالي.
              </p>
            </div>
          </div>

          <form onSubmit={handleGateSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-400 text-right pr-1">
                رمز مصادقة السيرفر (كلمة المرور)
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={gatePassword}
                onChange={(e) => setGatePassword(e.target.value)}
                className="w-full bg-slate-950/90 border border-slate-800 px-4 py-3 rounded-xl text-center font-mono tracking-widest text-white focus:border-indigo-500 focus:outline-none placeholder-slate-750 transition-colors"
              />
            </div>

            {gateError && (
              <div className="text-rose-400 bg-rose-950/25 text-xs p-3.5 rounded-xl border border-rose-950/30 font-semibold leading-relaxed flex items-center gap-2 justify-center">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{gateError}</span>
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              <button
                type="submit"
                className="w-full bg-indigo-650 hover:bg-indigo-600 text-white font-bold text-sm py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/10 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>مصادقة العبور والدخول</span>
              </button>
              
              <button
                type="button"
                onClick={handleAutoLogin}
                className="w-full bg-slate-950/60 hover:bg-slate-950 text-indigo-400 hover:text-indigo-300 font-bold text-xs py-2.5 rounded-xl transition-all border border-slate-850 cursor-pointer"
              >
                الدخول السريع التلقائي (admin)
              </button>
            </div>
          </form>

          <div className="border-t border-slate-850/60 pt-4 flex justify-between items-center text-[10px] text-slate-500 font-mono select-none">
            <span>NODE_IDENT: {contact.email}</span>
            <span>PING: {pingTimer}</span>
          </div>
        </div>
      </div>
    );
  }

  const latestActivities = activities.slice(0, 2);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col antialiased selection:bg-indigo-600 selection:text-white pb-10" id="main-portfolio-root">
      
      {/* Top Banner indicating SLA metrics */}
      <div className="bg-slate-950 px-4 py-1.5 text-center text-[10px] md:text-xs text-slate-300 flex justify-between items-center select-none border-b border-slate-850" id="sla-top-bar">
        <div className="flex items-center gap-1.5 font-mono">
          <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
          <span>SLA: 99.98% 안정적</span>
          <span className="hidden sm:inline-block">· Gateway Ping: <span className="text-cyan-400">{pingTimer}</span></span>
        </div>
        <div>
          <span className="text-[10px] text-indigo-400">المركز التقني لإدارة ومراقبة الإنترنت والأمن السيبراني</span>
        </div>
        <div className="hidden sm:block font-mono">
          <span>PORT_STATE: SECURE_STATIC</span>
        </div>
      </div>

      {/* Responsive Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAdmin={isAdmin}
        setIsAdminOpen={setIsAdminOpen}
        onLogout={handleAdminLogout}
      />

      {/* Main Sections flow on single page with scrolling support */}
      <main className="flex-1">
        
        {/* SECTION 1: HERO & CORE STATS AREA */}
        <section className="relative overflow-hidden pt-12 pb-20 px-4 border-b border-slate-950" id="home">
          
          {/* Animated Background Networks lines pattern */}
          <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.18),rgba(255,255,255,0))]" />
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-505/10 rounded-full blur-3xl animate-pulse-slow" />
          
          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Engineer display typography */}
            <div className="lg:col-span-7 space-y-6 text-right">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500/10 to-transparent border border-indigo-500/20 px-3 py-1.5 rounded-full text-indigo-400 text-xs font-semibold w-fit">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>المنصة الرقمية المتكاملة لمهندس الشبكات والتحكم</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
                {profile.fullName}
              </h1>
              
              <h2 className="text-lg md:text-xl lg:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-l from-indigo-400 via-cyan-405 to-cyan-400">
                {profile.title}
              </h2>

              <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">
                أهلاً بكم في سجلي الرقمي. هنا نقوم ببناء، وربط، وتأمين البنية التحتية لتقنية المعلومات والإنترنت وأنظمة المراقبة. نقف كدرع تقني لتأمين تواصل ثابت دون انقطاع، ونوفر لوحة تحكم فورية لمتابعة المشاريع والأنشطة اليومية الهندسية.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2 select-none">
                <button
                  onClick={() => {
                    const el = document.getElementById("projects");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                    setActiveTab("projects");
                  }}
                  className="bg-indigo-650 hover:bg-indigo-600 text-white font-semibold text-xs md:text-sm px-6 py-3 rounded-xl cursor-pointer shadow-lg shadow-indigo-600/20 flex items-center gap-2"
                >
                  <FolderKanban className="w-4 h-4" />
                  <span>تصفح المشاريع الهندسية</span>
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                    setActiveTab("contact");
                  }}
                  className="bg-slate-800 hover:bg-slate-750 hover:text-white text-slate-300 transition-colors font-semibold text-xs md:text-sm px-6 py-3 rounded-xl border border-slate-700/60 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>اطلب استشارة فورية</span>
                </button>
              </div>
            </div>

            {/* Live Activities Summary Panel Widget */}
            <div className="lg:col-span-5">
              
              <div className="bg-slate-950/50 border border-slate-850 p-6 rounded-3xl space-y-4">
                <div className="flex items-center justify-between border-b border-indigo-950 pb-3 select-none">
                  <div className="flex items-center gap-2">
                    <ActivityIcon className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span className="text-xs font-bold text-white">آخر الأنشطة واللحامات الميدانية</span>
                  </div>
                  <button
                    onClick={() => {
                      const el = document.getElementById("activities");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                      setActiveTab("activities");
                    }}
                    className="text-[10px] text-indigo-400 hover:text-indigo-300 font-medium"
                  >
                    عرض الكل
                  </button>
                </div>

                <div className="space-y-3" id="hero-activities-feed">
                  {latestActivities.map((act) => (
                    <div key={act.id} className="p-3 bg-slate-900/60 hover:bg-slate-900 border border-slate-850/60 rounded-xl space-y-1 transition-all">
                      <div className="flex items-center justify-between gap-2 text-[10px]">
                        <span className="text-cyan-400 font-mono">{act.date}</span>
                        <span className="text-indigo-300 font-bold">{act.department}</span>
                      </div>
                      <h4 className="text-xs font-bold text-white line-clamp-1 truncate">{act.title}</h4>
                      <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                        {act.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Blinking Live System Metrics Footer */}
                <div className="pt-3 border-t border-slate-850 flex justify-between items-center text-[10px] text-slate-500 font-mono select-none">
                  <span>LAST_POST_CHECK: OK</span>
                  <span className="text-indigo-455 text-indigo-400">PORT: 3000 (SECURED)</span>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* SECTION 2: ABOUT ME & BIO */}
        <AboutAndCertifications profile={profile} certificates={dbService.getCertificates()} />

        {/* SECTION 3: TECHNICAL PROJECTS FILTERABLE GRID */}
        <ProjectSection projects={projects} />

        {/* SECTION 4: DAILY ACTIVITIES FEED */}
        <ActivityTimeline activities={activities} />

        {/* SECTION 5: TECHNICAL REPORTS & DOWNLOADS */}
        <TechnicalReports reports={reports} />

        {/* SECTION 6: EQUIPMENT STATUS MONITOR & PING TELEMTRY */}
        <EquipmentStatus equipment={equipment} />

        {/* SECTION 7: PHOTO GALLERY LIGHTBOX FILTERABLE */}
        <PhotoGallery gallery={gallery} />

        {/* SECTION 8: CONTACT FORM AND SOCIALS */}
        <ContactSection info={contact} />

      </main>

      {/* Footer copyright segment */}
      <footer className="mt-12 pt-8 border-t border-slate-850 text-center select-none" id="portfolio-footer">
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-500" />
            <span className="font-mono text-xs font-bold text-white tracking-widest">NOC_CONTROL_SERVER_OK</span>
          </div>
          
          <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
            جميع الحقوق محفوظة للمهندس محمد حسن مطرود © {new Date().getFullYear()}. تم التشييد بحرفية متطورة ومطابق لشروط الأمان الفني.
          </p>

          <p className="text-[10px] text-indigo-400/50 font-mono">
            IP: 192.168.1.1 · GATEWAY_SERVER: VERN_RUN_S1 · HOSTED: PORT 3000
          </p>
        </div>
      </footer>

      {/* Core Admin Management Panel (Rendered as expandable sheet overlay) */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        isAdmin={isAdmin}
        onLogin={handleAdminLogin}
        onLogout={handleAdminLogout}
        projects={projects}
        setProjects={setProjects}
        activities={activities}
        setActivities={setActivities}
        reports={reports}
        setReports={setReports}
        equipment={equipment}
        setEquipment={setEquipment}
        gallery={gallery}
        setGallery={setGallery}
      />

    </div>
  );
}

