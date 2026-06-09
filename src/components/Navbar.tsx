/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import {
  Activity,
  Award,
  BookOpen,
  Camera,
  Cpu,
  FileText,
  FolderKanban,
  Home,
  Info,
  Menu,
  Phone,
  Settings,
  X,
} from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdmin: boolean;
  setIsAdminOpen: (open: boolean) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isAdmin,
  setIsAdminOpen,
  onLogout,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const menuItems = [
    { id: "home", label: "الرئيسية", icon: Home },
    { id: "about", label: "عن المهندس", icon: Info },
    { id: "projects", label: "المشاريع الفنية", icon: FolderKanban },
    { id: "activities", label: "النشاط اليومي", icon: Activity },
    { id: "reports", label: "التقارير الهندسية", icon: FileText },
    { id: "equipment", label: "الأجهزة والأنظمة", icon: Cpu },
    { id: "certificates", label: "الشهادات والاعتمادات", icon: Award },
    { id: "gallery", label: "معرض الأعمال", icon: Camera },
    { id: "contact", label: "اتصل بي", icon: Phone },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-indigo-950 px-4 py-3" id="main-nav">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo / Identity */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/20" id="nav-logo-box">
            <Cpu className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div className="text-md font-bold tracking-tight text-white flex items-center gap-1.5 leading-none">
              محمد حسن مطرود
            </div>
            <div className="text-[10px] text-cyan-400 font-mono mt-1" id="nav-status-msg">
              SYSTEM_SECURE_NODE: ACTIVE
            </div>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  const el = document.getElementById(item.id);
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-150 cursor-pointer ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-medium"
                    : "text-slate-300 hover:text-white hover:bg-slate-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dashboard Access Control */}
        <div className="hidden sm:flex items-center gap-3" id="nav-admin-area">
          {isAdmin ? (
            <div className="flex items-center gap-2 bg-indigo-950/40 border border-indigo-500/30 px-3 py-1.5 rounded-full" id="admin-logged-badge">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs text-indigo-200">التحكم نشط</span>
              <button
                onClick={() => setIsAdminOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3 py-1 rounded-full cursor-pointer transition-colors"
                id="btn-admin-panel-open"
              >
                لوحة الإدارة
              </button>
              <button
                onClick={onLogout}
                className="text-slate-400 hover:text-rose-400 text-xs px-2 cursor-pointer"
                id="btn-admin-logout"
              >
                خروج
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAdminOpen(true)}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 hover:text-cyan-300 transition-colors duration-150 text-slate-300 border border-slate-700/60 text-xs px-3 py-1.5 rounded-full cursor-pointer"
              id="btn-nav-login"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>دخول المشرف</span>
            </button>
          )}
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setIsAdminOpen(true)}
            className="flex items-center justify-center p-2 rounded-lg text-slate-300 bg-slate-800 hover:bg-slate-700 sm:hidden"
            title="بوابة المشرف"
            id="btn-mob-admin"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-center p-2 rounded-lg text-slate-300 bg-slate-800 hover:bg-slate-700 cursor-pointer"
            id="btn-mobile-menu-toggle"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-slate-800" id="mobile-menu-drawer">
          <div className="grid grid-cols-2 gap-2 pb-3">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-mob-tab-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                    const el = document.getElementById(item.id);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs transition-all duration-150 text-right ${
                    isActive
                      ? "bg-indigo-600 text-white font-medium"
                      : "text-slate-300 hover:text-white hover:bg-slate-800 bg-slate-800/40"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between" id="mobile-nav-footer">
            <div className="text-[11px] text-slate-400">
              المتحكم: <span className="text-cyan-400">محمد حسن مطرود</span>
            </div>
            {isAdmin ? (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsAdminOpen(true);
                  }}
                  className="bg-indigo-600 text-white text-xs px-3 py-1.5 rounded-lg"
                  id="btn-mob-drawer-panel"
                >
                  لوحة التحكم
                </button>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onLogout();
                  }}
                  className="bg-rose-950 text-rose-300 text-xs px-2 py-1.5 rounded-lg border border-rose-500/20"
                  id="btn-mob-drawer-logout"
                >
                  خروج
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsAdminOpen(true);
                }}
                className="bg-slate-800 text-slate-300 text-xs px-3 py-1.5 rounded-lg border border-slate-700"
                id="btn-mob-drawer-login"
              >
                تسجيل الدخول
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
