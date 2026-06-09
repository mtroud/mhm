/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Project,
  Activity,
  Report,
  Equipment,
  GalleryItem,
  ProjectCategory,
  UserProfile,
  ContactInfo,
} from "../types";
import { categoryTranslations, statusTranslations } from "../data";
import {
  X,
  Plus,
  Trash2,
  Edit2,
  Lock,
  Search,
  CheckCircle2,
  ListTodo,
  FileText,
  Camera,
  Cpu,
  BookOpen,
  Image as ImageIcon,
  LogOut,
  Upload,
  AlertTriangle,
  User,
  Key,
} from "lucide-react";
import { dbService } from "../db/dbService";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  isAdmin: boolean;
  onLogin: (username: string, password: string) => boolean;
  onLogout: () => void;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  activities: Activity[];
  setActivities: React.Dispatch<React.SetStateAction<Activity[]>>;
  reports: Report[];
  setReports: React.Dispatch<React.SetStateAction<Report[]>>;
  equipment: Equipment[];
  setEquipment: React.Dispatch<React.SetStateAction<Equipment[]>>;
  gallery: GalleryItem[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryItem[]>>;
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  contact: ContactInfo;
  setContact: React.Dispatch<React.SetStateAction<ContactInfo | null>>;
}

type AdminTab = "activities" | "projects" | "reports" | "equipment" | "gallery" | "profile" | "security";

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  isAdmin,
  onLogin,
  onLogout,
  projects,
  setProjects,
  activities,
  setActivities,
  reports,
  setReports,
  equipment,
  setEquipment,
  gallery,
  setGallery,
  profile,
  setProfile,
  contact,
  setContact,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>("activities");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // States to change admin credentials
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [credsSuccessMessage, setCredsSuccessMessage] = useState("");
  const [credsErrorMessage, setCredsErrorMessage] = useState("");

  // States to edit user profile
  const [profileName, setProfileName] = useState(profile.fullName);
  const [profileTitle, setProfileTitle] = useState(profile.title);
  const [profileBio, setProfileBio] = useState(profile.bio);
  const [profilePhoto, setProfilePhoto] = useState(profile.photo);

  // States to edit contacts
  const [contactPhone, setContactPhone] = useState(contact.phone);
  const [contactEmail, setContactEmail] = useState(contact.email);
  const [contactWhatsApp, setContactWhatsApp] = useState(contact.whatsapp);
  const [contactLinkedIn, setContactLinkedIn] = useState(contact.linkedin);
  const [contactLocation, setContactLocation] = useState(contact.location);

  const [profileSuccessMessage, setProfileSuccessMessage] = useState("");

  // CRUD actions state
  const [editProject, setEditProject] = useState<Partial<Project> | null>(null);
  const [editActivity, setEditActivity] = useState<Partial<Activity> | null>(null);
  const [editReport, setEditReport] = useState<Partial<Report> | null>(null);
  const [editEquipment, setEditEquipment] = useState<Partial<Equipment> | null>(null);
  const [editGallery, setEditGallery] = useState<Partial<GalleryItem> | null>(null);

  // Attachment upload helper state
  const [simulatedFileName, setSimulatedFileName] = useState("");

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onLogin(username, password);
    if (success) {
      setLoginError("");
      setUsername("");
      setPassword("");
    } else {
      setLoginError("اسم المستخدم أو كلمة المرور غير صحيحة. يرجى إدخال البيانات الصحيحة.");
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProfile: UserProfile = {
      ...profile,
      fullName: profileName,
      title: profileTitle,
      bio: profileBio,
      photo: profilePhoto,
    };
    dbService.saveUserProfile(updatedProfile);
    setProfile(updatedProfile);

    const updatedContact = {
      phone: contactPhone,
      email: contactEmail,
      whatsapp: contactWhatsApp,
      linkedin: contactLinkedIn,
      location: contactLocation,
    };
    dbService.saveContactInfo(updatedContact);
    setContact(updatedContact);

    setProfileSuccessMessage("تم حفظ وتحديث غلاف السيرة ومعلومات المهندس بنجاح ومزامنتها للزوار!");
    setTimeout(() => {
      setProfileSuccessMessage("");
    }, 5000);
  };

  const handleSaveAdminCreds = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUsername.trim() || !newPassword) {
      setCredsErrorMessage("يرجى كتابة اسم المستخدم الجديد ومفتاح المرور.");
      setCredsSuccessMessage("");
      return;
    }
    if (newPassword !== confirmPassword) {
      setCredsErrorMessage("عذراً، كلمة المرور غير متطابقة مع التأكيد.");
      setCredsSuccessMessage("");
      return;
    }

    dbService.saveAdminCredentials(newUsername.trim(), newPassword);
    setCredsSuccessMessage("تم تعديل اسم المستخدم وكلمة السر بنجاح! يرجى استخدامها في المرات القادمة.");
    setCredsErrorMessage("");
    setNewUsername("");
    setNewPassword("");
    setConfirmPassword("");

    setTimeout(() => {
      setCredsSuccessMessage("");
    }, 6000);
  };

  // --- CRUD SAVING UTILITIES ---

  const saveProjectData = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editProject || !editProject.title) return;
    const projectToSave = {
      id: editProject.id || `proj-${Date.now()}`,
      title: editProject.title,
      description: editProject.description || "",
      date: editProject.date || new Date().toISOString().split("T")[0],
      status: editProject.status || "completed",
      category: editProject.category || "Computer Networks",
      image: editProject.image || "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400",
      client: editProject.client || "",
      details: editProject.details || "",
    } as Project;

    setProjects((prev) => {
      const idx = prev.findIndex((p) => p.id === projectToSave.id);
      let updated;
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = projectToSave;
      } else {
        updated = [projectToSave, ...prev];
      }
      localStorage.setItem("telecom_portfolio_projects", JSON.stringify(updated));
      return updated;
    });
    setEditProject(null);
  };

  const deleteProjectData = (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا المشروع نهائياً؟")) return;
    setProjects((prev) => {
      const filtered = prev.filter((p) => p.id !== id);
      localStorage.setItem("telecom_portfolio_projects", JSON.stringify(filtered));
      return filtered;
    });
  };

  const saveActivityData = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editActivity || !editActivity.title) return;
    const actToSave = {
      id: editActivity.id || `act-${Date.now()}`,
      title: editActivity.title,
      date: editActivity.date || new Date().toISOString().split("T")[0],
      department: editActivity.department || "صيانة الشبكات العامة",
      description: editActivity.description || "",
      images: editActivity.images || ["https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600"],
      attachments: editActivity.attachments || [],
    } as Activity;

    setActivities((prev) => {
      const idx = prev.findIndex((a) => a.id === actToSave.id);
      let updated;
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = actToSave;
      } else {
        updated = [actToSave, ...prev];
      }
      localStorage.setItem("telecom_portfolio_activities", JSON.stringify(updated));
      return updated;
    });
    setEditActivity(null);
  };

  const deleteActivityData = (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا النشاط اليومي؟")) return;
    setActivities((prev) => {
      const filtered = prev.filter((a) => a.id !== id);
      localStorage.setItem("telecom_portfolio_activities", JSON.stringify(filtered));
      return filtered;
    });
  };

  const saveReportData = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editReport || !editReport.title) return;
    const repToSave = {
      id: editReport.id || `rep-${Date.now()}`,
      title: editReport.title,
      type: editReport.type || "monthly",
      date: editReport.date || new Date().toISOString().split("T")[0],
      author: editReport.author || "محمد حسن مطرود",
      summary: editReport.summary || "",
      metrics: editReport.metrics || [],
      fileUrl: editReport.fileUrl || "#",
      fileSize: editReport.fileSize || "1.2 MB",
    } as Report;

    setReports((prev) => {
      const idx = prev.findIndex((r) => r.id === repToSave.id);
      let updated;
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = repToSave;
      } else {
        updated = [repToSave, ...prev];
      }
      localStorage.setItem("telecom_portfolio_reports", JSON.stringify(updated));
      return updated;
    });
    setEditReport(null);
  };

  const deleteReportData = (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا التقرير؟")) return;
    setReports((prev) => {
      const filtered = prev.filter((r) => r.id !== id);
      localStorage.setItem("telecom_portfolio_reports", JSON.stringify(filtered));
      return filtered;
    });
  };

  const saveEquipmentData = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editEquipment || !editEquipment.name) return;
    const eqToSave = {
      id: editEquipment.id || `eq-${Date.now()}`,
      name: editEquipment.name,
      category: editEquipment.category || "network",
      model: editEquipment.model || "GENERIC_NET",
      brand: editEquipment.brand || "Huawei",
      status: editEquipment.status || "active",
      description: editEquipment.description || "",
      ipAddress: editEquipment.ipAddress || "10.0.10.1",
      location: editEquipment.location || "مركز التحكم والمراقبة",
    } as Equipment;

    setEquipment((prev) => {
      const idx = prev.findIndex((eq) => eq.id === eqToSave.id);
      let updated;
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = eqToSave;
      } else {
        updated = [eqToSave, ...prev];
      }
      localStorage.setItem("telecom_portfolio_equipment", JSON.stringify(updated));
      return updated;
    });
    setEditEquipment(null);
  };

  const deleteEquipmentData = (id: string) => {
    if (!confirm("هل تريد حذف هذا الجهاز من قائمة المراقبة؟")) return;
    setEquipment((prev) => {
      const filtered = prev.filter((eq) => eq.id !== id);
      localStorage.setItem("telecom_portfolio_equipment", JSON.stringify(filtered));
      return filtered;
    });
  };

  const saveGalleryData = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editGallery || !editGallery.title) return;
    const itemToSave = {
      id: editGallery.id || `g-${Date.now()}`,
      title: editGallery.title,
      category: editGallery.category || "installations",
      date: editGallery.date || new Date().toISOString().split("T")[0],
      image: editGallery.image || "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600",
      description: editGallery.description || "",
    } as GalleryItem;

    setGallery((prev) => {
      const idx = prev.findIndex((g) => g.id === itemToSave.id);
      let updated;
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = itemToSave;
      } else {
        updated = [itemToSave, ...prev];
      }
      localStorage.setItem("telecom_portfolio_gallery", JSON.stringify(updated));
      return updated;
    });
    setEditGallery(null);
  };

  const deleteGalleryData = (id: string) => {
    if (!confirm("هل تريد إزالة هذه الصورة من المعرض التقني؟")) return;
    setGallery((prev) => {
      const filtered = prev.filter((g) => g.id !== id);
      localStorage.setItem("telecom_portfolio_gallery", JSON.stringify(filtered));
      return filtered;
    });
  };

  const triggerAttachmentSimulate = () => {
    const names = ["مخطط_العنونة_IP_VLAN.xlsx", "احداثيات_الابراج_اللاسلكية.pdf", "سجل_درجات_حرارة_البطاريات.pdf", "رسم_توصيلات_الفايبر_أوبتك.dwg"];
    const randomName = names[Math.floor(Math.random() * names.length)];
    setSimulatedFileName(randomName);
    if (editActivity) {
      const currentAttach = editActivity.attachments || [];
      setEditActivity({
        ...editActivity,
        attachments: [...currentAttach, { name: randomName, size: "380 KB", url: "#" }],
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md" id="admin-panel-overlay">
      
      {/* Dynamic Content: Login or Dashboard */}
      {!isAdmin ? (
        <div id="login-form-card" className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-400 flex items-center justify-center text-white mx-auto shadow-lg shadow-indigo-500/20">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-white">بوابة المشرف البرمجي للشبكة</h2>
            <p className="text-slate-400 text-xs">
              مسؤولية تعديل المحتوى، ونشر السير اليومي للأعمال الفنية، والتقارير.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-right">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-350 pr-1">
                اسم المستخدم
              </label>
              <input
                type="text"
                placeholder="مثال: admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autofocus
                className="w-full bg-slate-950/80 border border-slate-850 px-4 py-2.5 rounded-xl text-center font-mono text-slate-100 focus:border-indigo-500 focus:outline-none placeholder-slate-700"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-350 pr-1">
                كلمة المرور
              </label>
              <input
                type="password"
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-850 px-4 py-2.5 rounded-xl text-center font-mono tracking-widest text-slate-100 focus:border-indigo-500 focus:outline-none placeholder-slate-700"
              />
            </div>

            <span className="block text-[10px] text-center text-indigo-400/80 mt-1 pb-1">
              تلميح للمعاينة السريعة: اليوزر والـ Password الافتراضي هما <span className="font-mono bg-slate-950 px-2 py-0.5 rounded text-white font-bold select-all">admin</span> / <span className="font-mono bg-slate-950 px-2 py-0.5 rounded text-white font-bold select-all">admin</span>
            </span>

            {loginError && (
              <div className="text-xs bg-rose-950/20 text-rose-400 p-3 rounded-lg border border-rose-950/30 font-semibold leading-relaxed flex items-center justify-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 bg-indigo-650 hover:bg-indigo-600 text-white font-bold text-sm py-2.5 rounded-xl transition-all cursor-pointer"
              >
                تسجيل الدخول
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-slate-800 hover:bg-slate-705 text-slate-300 font-bold text-sm py-2.5 rounded-xl transition-all cursor-pointer"
              >
                إغلاق المعاينة
              </button>
            </div>
          </form>
          <div className="text-[10px] text-center text-slate-500 font-mono">
            NODE IDENTITY: {contactEmail}
          </div>
        </div>
      ) : (
        <div id="full-dashboard-system" className="w-full max-w-6xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl h-[90vh] flex flex-col">
          
          {/* Header Panel */}
          <div className="bg-slate-950 p-4 border-b border-indigo-950/60 flex items-center justify-between shrink-0">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="h-2.5 w-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
                <h2 className="text-md md:text-lg font-extrabold text-white">لوحة تحكم مهندس الأنظمة والشبكات</h2>
              </div>
              <span className="text-[10px] text-slate-400 mt-1 inline-block">
                مرحباً بك، <span className="text-cyan-400">control.mogma@gmail.com</span> · متصل بقاعدة التخزين الـ WebStorage
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={onLogout}
                className="flex items-center gap-1 bg-rose-950 border border-rose-500/10 text-rose-300 hover:text-white px-3 py-1.5 rounded-xl text-xs cursor-pointer transition-colors"
                id="btn-dash-logout"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>خروج المشرف</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 bg-slate-800 text-slate-300 hover:bg-slate-700 rounded-full cursor-pointer"
                id="btn-dash-close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sub Navigation bar */}
          <div className="bg-slate-950/40 p-2 border-b border-slate-850 flex items-center gap-1 overflow-x-auto shrink-0 select-none no-scrollbar">
            <button
              onClick={() => { setActiveTab("activities"); setSearchQuery(""); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                activeTab === "activities" ? "bg-indigo-650 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              إدارة الأنشطة اليومية ({activities.length})
            </button>
            <button
              onClick={() => { setActiveTab("projects"); setSearchQuery(""); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                activeTab === "projects" ? "bg-indigo-650 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              مستندات المشاريع ({projects.length})
            </button>
            <button
              onClick={() => { setActiveTab("reports"); setSearchQuery(""); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                activeTab === "reports" ? "bg-indigo-650 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              التقارير السنوية والدورية ({reports.length})
            </button>
            <button
              onClick={() => { setActiveTab("equipment"); setSearchQuery(""); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                activeTab === "equipment" ? "bg-indigo-650 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              تيليمترية الأجهزة المراقبة ({equipment.length})
            </button>
            <button
              onClick={() => { setActiveTab("gallery"); setSearchQuery(""); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                activeTab === "gallery" ? "bg-indigo-650 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              معرض الصور الفني ({gallery.length})
            </button>
            <button
              onClick={() => { setActiveTab("profile"); setSearchQuery(""); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                activeTab === "profile" ? "bg-indigo-650 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              بيانات المهندس والاتصال
            </button>
            <button
              onClick={() => { setActiveTab("security"); setSearchQuery(""); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                activeTab === "security" ? "bg-indigo-650 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              إعدادات الأمان وحساب العبور
            </button>
          </div>

          {/* Core Body: Scrollable with dynamic CRUD listings */}
          <div className="flex-1 p-6 overflow-y-auto bg-slate-900/40">
            
            {/* SEARCH AND ADD ACTION HEADER */}
            {activeTab !== "profile" && activeTab !== "security" && (
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6 select-none bg-slate-950/20 p-4 rounded-xl border border-slate-850">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="absolute right-3 top-2.5 text-slate-500 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="ابحث في السجلات والتوجيهات..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 pr-9 pl-3 py-1.5 rounded-lg text-slate-300 placeholder-slate-550 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                {/* Dynamic Add Buttons according to current open tab */}
                {activeTab === "activities" && (
                  <button
                    onClick={() => setEditActivity({})}
                    className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-550 text-white text-xs px-4 py-2 rounded-xl cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>إضافة نشاط يومي جديد</span>
                  </button>
                )}
                {activeTab === "projects" && (
                  <button
                    onClick={() => setEditProject({})}
                    className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-550 text-white text-xs px-4 py-2 rounded-xl cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>إضافة مشروع تقني</span>
                  </button>
                )}
                {activeTab === "reports" && (
                  <button
                    onClick={() => setEditReport({})}
                    className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-550 text-white text-xs px-4 py-2 rounded-xl cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>إضافة تقرير فني</span>
                  </button>
                )}
                {activeTab === "equipment" && (
                  <button
                    onClick={() => setEditEquipment({})}
                    className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-550 text-white text-xs px-4 py-2 rounded-xl cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>إضافة جهاز جديد للشبكة</span>
                  </button>
                )}
                {activeTab === "gallery" && (
                  <button
                    onClick={() => setEditGallery({})}
                    className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-550 text-white text-xs px-4 py-2 rounded-xl cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>رفع صورة للمعرض</span>
                  </button>
                )}
              </div>
            )}

            {/* LISTS CONFIGURATIONS */}
            
            {/* 1. ACTIVITIES LIST */}
            {activeTab === "activities" && (
              <div className="space-y-3" id="dash-list-activities">
                {activities
                  .filter((a) => a.title.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((act) => (
                    <div key={act.id} className="flex justify-between items-center p-4 bg-slate-950/40 hover:bg-slate-950/70 border border-slate-850 rounded-xl transition-all">
                      <div>
                        <h4 className="text-sm font-bold text-white mb-1">{act.title}</h4>
                        <div className="flex gap-2 text-[10px] text-slate-400">
                          <span className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-cyan-400 font-mono">{act.date}</span>
                          <span className="text-indigo-300 font-medium">{act.department}</span>
                        </div>
                      </div>
                      <div className="flex gap-1.5 select-none">
                        <button
                          onClick={() => setEditActivity(act)}
                          className="p-1.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded hover:border-indigo-500/40 cursor-pointer"
                          title="تعديل هذا السجل"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteActivityData(act.id)}
                          className="p-1.5 bg-slate-900 border border-slate-800 text-rose-450 hover:text-rose-450 rounded hover:bg-rose-950/20 cursor-pointer"
                          title="حذف هذا السجل"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* 2. PROJECTS LIST */}
            {activeTab === "projects" && (
              <div className="space-y-3" id="dash-list-projects">
                {projects
                  .filter((p) => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((proj) => (
                    <div key={proj.id} className="flex justify-between items-center p-4 bg-slate-950/40 hover:bg-slate-950/70 border border-slate-850 rounded-xl transition-all">
                      <div>
                        <h4 className="text-sm font-bold text-white mb-1">{proj.title}</h4>
                        <div className="flex gap-2 text-[10px] text-slate-400">
                          <span className="bg-slate-800 border border-slate-700/60 px-1.5 py-0.5 rounded text-cyan-400">{categoryTranslations[proj.category] || proj.category}</span>
                          <span className="text-indigo-400 font-semibold">{proj.date}</span>
                          <span className="text-slate-400">{proj.client}</span>
                        </div>
                      </div>
                      <div className="flex gap-1.5 select-none">
                        <button
                          onClick={() => setEditProject(proj)}
                          className="p-1.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded hover:border-indigo-500/40 cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteProjectData(proj.id)}
                          className="p-1.5 bg-slate-900 border border-slate-800 text-rose-450 hover:text-rose-450 rounded hover:bg-rose-950/20 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* 3. REPORTS LIST */}
            {activeTab === "reports" && (
              <div className="space-y-3" id="dash-list-reports">
                {reports
                  .filter((r) => r.title.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((rep) => (
                    <div key={rep.id} className="flex justify-between items-center p-4 bg-slate-950/40 hover:bg-slate-950/70 border border-slate-850 rounded-xl transition-all">
                      <div>
                        <h4 className="text-sm font-bold text-white mb-1">{rep.title}</h4>
                        <div className="flex gap-2 text-[10px] text-slate-400">
                          <span className="bg-indigo-950/65 border border-indigo-550/20 px-1.5 py-0.5 rounded text-indigo-300 font-bold uppercase">{rep.type}</span>
                          <span>المؤلف: {rep.author}</span>
                          <span>الحجم: {rep.fileSize}</span>
                        </div>
                      </div>
                      <div className="flex gap-1.5 select-none">
                        <button
                          onClick={() => setEditReport(rep)}
                          className="p-1.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded hover:border-indigo-500/40 cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteReportData(rep.id)}
                          className="p-1.5 bg-slate-900 border border-slate-800 text-rose-450 hover:text-rose-450 rounded hover:bg-rose-950/20 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* 4. EQUIPMENT LIST */}
            {activeTab === "equipment" && (
              <div className="space-y-3" id="dash-list-equipment">
                {equipment
                  .filter((eq) => eq.name.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((eq) => (
                    <div key={eq.id} className="flex justify-between items-center p-4 bg-slate-950/40 hover:bg-slate-950/70 border border-slate-850 rounded-xl transition-all">
                      <div>
                        <h4 className="text-sm font-bold text-white mb-1">{eq.name}</h4>
                        <div className="flex gap-2 text-[10px] text-slate-400">
                          <span className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-cyan-400 font-mono">IP: {eq.ipAddress}</span>
                          <span>براند: {eq.brand}</span>
                          <span>طراز: {eq.model}</span>
                          <span className="text-slate-400">{eq.location}</span>
                        </div>
                      </div>
                      <div className="flex gap-1.5 select-none">
                        <button
                          onClick={() => setEditEquipment(eq)}
                          className="p-1.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded hover:border-indigo-500/40 cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteEquipmentData(eq.id)}
                          className="p-1.5 bg-slate-900 border border-slate-800 text-rose-450 hover:text-rose-450 rounded hover:bg-rose-950/20 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* 5. GALLERY LIST */}
            {activeTab === "gallery" && (
              <div className="space-y-3" id="dash-list-gallery">
                {gallery
                  .filter((g) => g.title.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((gal) => (
                    <div key={gal.id} className="flex justify-between items-center p-4 bg-slate-950/40 hover:bg-slate-950/70 border border-slate-850 rounded-xl transition-all">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded overflow-hidden shrink-0 border border-slate-800">
                          <img src={gal.image} alt={gal.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white mb-1">{gal.title}</h4>
                          <div className="flex gap-2 text-[10px] text-slate-400">
                            <span className="bg-indigo-950/65 px-1.5 py-0.5 rounded text-indigo-300 font-medium">{gal.category}</span>
                            <span>التاريخ: {gal.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1.5 select-none">
                        <button
                          onClick={() => setEditGallery(gal)}
                          className="p-1.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded hover:border-indigo-500/40 cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteGalleryData(gal.id)}
                          className="p-1.5 bg-slate-900 border border-slate-800 text-rose-450 hover:text-rose-450 rounded hover:bg-rose-950/20 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* 6. PROFILE EDIT TAB */}
            {activeTab === "profile" && (
              <div className="space-y-6 max-w-3xl mx-auto" id="dash-list-profile">
                <div className="p-5 bg-slate-950/40 border border-slate-850 rounded-2xl">
                  <div className="flex items-center gap-2 mb-4 border-b border-slate-850 pb-3 text-right">
                    <User className="w-5 h-5 text-indigo-400" />
                    <h3 className="text-base font-bold text-white">تعديل معلومات السيرة الفنية والاتصال للمهندس</h3>
                  </div>

                  <form onSubmit={handleSaveProfile} className="space-y-5 text-right">
                    {profileSuccessMessage && (
                      <div className="text-xs bg-emerald-950/30 text-emerald-400 p-3.5 rounded-xl border border-emerald-900/30 font-semibold leading-relaxed flex items-center gap-2 justify-center">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 animate-pulse" />
                        <span>{profileSuccessMessage}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-slate-350 font-semibold pr-1">اسم المهندس بالكامل</label>
                        <input
                          type="text"
                          required
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-sm focus:border-indigo-500"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-slate-350 font-semibold pr-1">المسمى الوظيفي والتقني</label>
                        <input
                          type="text"
                          required
                          value={profileTitle}
                          onChange={(e) => setProfileTitle(e.target.value)}
                          className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-sm focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-slate-350 font-semibold pr-1">رابط الصورة الشخصية (صورة المهندس)</label>
                      <input
                        type="text"
                        required
                        value={profilePhoto}
                        onChange={(e) => setProfilePhoto(e.target.value)}
                        className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-xs font-mono focus:border-indigo-500"
                      />
                      <span className="text-[10px] text-slate-500">يمكنك استخدام روابط Unsplash أو روابط صور مباشرة على الإنترنت.</span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-slate-350 font-semibold pr-1">النبذة والخبرات المهنية (Bio)</label>
                      <textarea
                        required
                        value={profileBio}
                        onChange={(e) => setProfileBio(e.target.value)}
                        rows={4}
                        className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-sm focus:border-indigo-500 leading-relaxed"
                      />
                    </div>

                    <div className="border-t border-slate-850/60 pt-4 mt-6">
                      <h4 className="text-xs font-bold text-indigo-400 mb-4">بيانات الاتصال والموقع:</h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs text-slate-350 font-semibold pr-1">رقم الهاتف / الجوال</label>
                          <input
                            type="text"
                            required
                            value={contactPhone}
                            onChange={(e) => setContactPhone(e.target.value)}
                            className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-sm font-mono text-left focus:border-indigo-500"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs text-slate-350 font-semibold pr-1">البريد الإلكتروني للعمل</label>
                          <input
                            type="email"
                            required
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-sm font-mono text-left focus:border-indigo-500"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs text-slate-350 font-semibold pr-1">رابط المحادثة واتساب (WhatsApp)</label>
                          <input
                            type="text"
                            required
                            value={contactWhatsApp}
                            onChange={(e) => setContactWhatsApp(e.target.value)}
                            className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-xs font-mono text-left focus:border-indigo-500"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs text-slate-350 font-semibold pr-1">رابط حساب لينكد إن (LinkedIn)</label>
                          <input
                            type="text"
                            required
                            value={contactLinkedIn}
                            onChange={(e) => setContactLinkedIn(e.target.value)}
                            className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-xs font-mono text-left focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 mt-4">
                        <label className="text-xs text-slate-350 font-semibold pr-1">موقع المقر / المدينة والدولة</label>
                        <input
                          type="text"
                          required
                          value={contactLocation}
                          onChange={(e) => setContactLocation(e.target.value)}
                          className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-sm focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-550 text-white font-bold text-sm px-6 py-2.5 rounded-xl cursor-pointer shadow-lg shadow-indigo-600/15"
                      >
                        حفظ بيانات ومعلومات المهندس
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* 7. SECURITY CREDENTIALS TAB */}
            {activeTab === "security" && (
              <div className="space-y-6 max-w-lg mx-auto" id="dash-list-security">
                <div className="p-5 bg-slate-950/40 border border-slate-850 rounded-2xl">
                  <div className="flex items-center gap-2 mb-4 border-b border-slate-850 pb-3 text-right">
                    <Key className="w-5 h-5 text-indigo-400" />
                    <h3 className="text-base font-bold text-white">تعديل بيانات العبور لمشرف السيرفر</h3>
                  </div>

                  <div className="mb-6 p-4 bg-slate-950 border border-slate-900 rounded-xl text-right">
                    <h4 className="text-xs font-bold text-cyan-400 mb-2">بيانات الاعتماد الحالية النشطة:</h4>
                    <p className="text-[11px] text-slate-400 font-mono mb-1">
                      اسم المستخدم الحالي: <span className="text-white font-bold">{dbService.getAdminCredentials().username}</span>
                    </p>
                    <p className="text-[11px] text-slate-400 font-mono">
                      مستوى المصادقة: <span className="text-emerald-400">ROOT_ADMIN</span>
                    </p>
                  </div>

                  <form onSubmit={handleSaveAdminCreds} className="space-y-4 text-right">
                    {credsSuccessMessage && (
                      <div className="text-xs bg-emerald-950/20 text-emerald-400 p-3 rounded-lg border border-emerald-900/40 font-semibold leading-relaxed text-center">
                        {credsSuccessMessage}
                      </div>
                    )}

                    {credsErrorMessage && (
                      <div className="text-xs bg-rose-950/20 text-rose-400 p-3 rounded-lg border border-rose-900/35 font-semibold leading-relaxed text-center">
                        {credsErrorMessage}
                      </div>
                    )}

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-slate-350 pr-1">اسم المستخدم الجديد (Username)</label>
                      <input
                        type="text"
                        required
                        placeholder="أدخل اسم المستخدم الجديد"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-sm focus:border-indigo-500 font-mono text-center"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-slate-350 pr-1">كلمة المرور الجديدة (Password)</label>
                      <input
                        type="password"
                        required
                        placeholder="أدخل الباسورد الجديد"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-sm focus:border-indigo-500 font-mono text-center tracking-widest"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-slate-350 pr-1">تأكيد كلمة المرور الجديدة</label>
                      <input
                        type="password"
                        required
                        placeholder="أعد كتابة الباسورد مجدداً"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none text-sm focus:border-indigo-500 font-mono text-center tracking-widest"
                      />
                    </div>

                    <div className="pt-3 flex justify-end">
                      <button
                        type="submit"
                        className="bg-indigo-650 hover:bg-indigo-600 text-white font-bold text-sm px-6 py-2.5 rounded-xl cursor-pointer w-full"
                      >
                        حفظ وتحديث بيانات الدخول
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

          </div>

          {/* DYNAMIC FORMS MODALS (ONLY WHEN ADD/EDIT IS CONFIGURED) */}

          {/* FORM: PROJECT */}
          {editProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm shadow-2xl">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl p-6 shadow-2xl flex flex-col max-h-[90vh]">
                <div className="flex justify-between items-center pb-4 border-b border-slate-800 shrink-0">
                  <h3 className="text-base font-bold text-white">
                    {editProject.id ? "تعديل بيانات المشروع الفني" : "إضافة مشروع تقني جديد لقاعدة البيانات"}
                  </h3>
                  <button onClick={() => setEditProject(null)} className="p-1 text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
                </div>
                
                <form onSubmit={saveProjectData} className="space-y-4 py-4 overflow-y-auto flex-1 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">العنوان الهيدرولوجي للمشروع</label>
                      <input
                        type="text"
                        required
                        value={editProject.title || ""}
                        onChange={(e) => setEditProject({ ...editProject, title: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">التصنيف العملي</label>
                      <select
                        value={editProject.category || "Computer Networks"}
                        onChange={(e) => setEditProject({ ...editProject, category: e.target.value as ProjectCategory })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none focus:border-indigo-500"
                      >
                        <option value="Computer Networks">شبكات الحاسب</option>
                        <option value="Internet Infrastructure">البنية التحتية للإنترنت</option>
                        <option value="CCTV Systems">أنظمة المراقبة CCTV</option>
                        <option value="Wireless Communications">الاتصالات اللاسلكية</option>
                        <option value="Servers and Data Centers">الخوادم ومراكز البيانات</option>
                        <option value="Access Control Systems">أنظمة التحكم بالدخول</option>
                        <option value="Web Systems Development">تطوير ويب وأنظمة</option>
                        <option value="Technical Support">الدعم الفني والتقني</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">الحالة التشغيلية</label>
                      <select
                        value={editProject.status || "completed"}
                        onChange={(e) => setEditProject({ ...editProject, status: e.target.value as Project["status"] })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      >
                        <option value="completed">مكتمل بكفاءة</option>
                        <option value="ongoing">قيد التنفيذ والبرمجة</option>
                        <option value="planned">مخطط وجدول زمني</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">التاريخ</label>
                      <input
                        type="date"
                        value={editProject.date || ""}
                        onChange={(e) => setEditProject({ ...editProject, date: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">المقر أو العميل المستفيد</label>
                      <input
                        type="text"
                        value={editProject.client || ""}
                        onChange={(e) => setEditProject({ ...editProject, client: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">رابط صورة المشروع (اختياري)</label>
                      <input
                        type="text"
                        value={editProject.image || ""}
                        onChange={(e) => setEditProject({ ...editProject, image: e.target.value })}
                        placeholder="https://images.unsplash.com/..."
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col animate-pulse-slow">
                    <div className="border border-dashed border-indigo-700/40 p-4 rounded-xl flex flex-col items-center justify-center text-center text-[10px]">
                      <Upload className="w-5 h-5 text-indigo-400 mb-1.5" />
                      <span>سحب وإفلات مخططات الأجهزة أو الصور للمشروع هنا</span>
                      <span className="text-[9px] text-slate-500 mt-0.5">يم السحب لرفع الصورة تلقائياً</span>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-slate-400 mb-1 pr-1 justify-self-start">وصف مختصر للنطاق</label>
                    <textarea
                      value={editProject.description || ""}
                      onChange={(e) => setEditProject({ ...editProject, description: e.target.value })}
                      rows={2}
                      className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-slate-400 mb-1 pr-1 justify-self-start">التفاصيل الفنية المعمقة والمعدات</label>
                    <textarea
                      value={editProject.details || ""}
                      onChange={(e) => setEditProject({ ...editProject, details: e.target.value })}
                      placeholder="الألياف الضوئية المستخدمة، أعداد الكاميرات، طرازات الميكروتك وسيسكو بالتفصيل..."
                      rows={3}
                      className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none font-mono text-[11px]"
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-850 flex justify-end gap-2 shrink-0">
                    <button type="submit" className="bg-indigo-600 hover:bg-indigo-550 text-white font-bold px-5 py-2 rounded-xl transition-all cursor-pointer">حفظ السجل الفني</button>
                    <button type="button" onClick={() => setEditProject(null)} className="bg-slate-800 hover:bg-slate-750 text-slate-300 px-4 py-2 rounded-xl transition-all cursor-pointer">إلغاء</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* FORM: ACTIVITY */}
          {editActivity && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm shadow-2xl">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl p-6 shadow-2xl flex flex-col max-h-[90vh]">
                <div className="flex justify-between items-center pb-4 border-b border-slate-800 shrink-0">
                  <h3 className="text-base font-bold text-white">
                    {editActivity.id ? "تعديل تقرير النشاط" : "إضافة منشور نشاط ميداني ويوميات العمل"}
                  </h3>
                  <button onClick={() => setEditActivity(null)} className="p-1 text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
                </div>
                
                <form onSubmit={saveActivityData} className="space-y-4 py-4 overflow-y-auto flex-1 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">عنوان النشاط / العمل المنجز</label>
                      <input
                        type="text"
                        required
                        value={editActivity.title || ""}
                        onChange={(e) => setEditActivity({ ...editActivity, title: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">القسم أو نطاق الميدان</label>
                      <input
                        type="text"
                        placeholder="الألياف الضوئية، صيانة السيرفرات، الاتصالات..."
                        required
                        value={editActivity.department || ""}
                        onChange={(e) => setEditActivity({ ...editActivity, department: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">التاريخ</label>
                      <input
                        type="date"
                        value={editActivity.date || ""}
                        onChange={(e) => setEditActivity({ ...editActivity, date: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">رابط إثبات فني لقطة وصورة (URL)</label>
                      <input
                        type="text"
                        value={editActivity.images ? editActivity.images[0] : ""}
                        onChange={(e) => setEditActivity({ ...editActivity, images: [e.target.value] })}
                        placeholder="https://images.unsplash.com/..."
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                  </div>

                  {/* Attachment uploads */}
                  <div className="flex flex-col">
                    <label className="text-slate-400 mb-1.5 pr-1 justify-self-start">الملفات المرفقة (مخططات، جداول BGP)</label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={triggerAttachmentSimulate}
                        className="bg-indigo-950/45 border border-indigo-500/25 text-indigo-300 px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 hover:bg-slate-950"
                      >
                        <Plus className="w-4 h-4 text-cyan-400" />
                        <span>محاكاة رفع ملف مستند فني</span>
                      </button>
                      {simulatedFileName && (
                        <div className="text-[10px] text-emerald-400 font-mono flex items-center bg-slate-950 px-2 rounded-lg border border-slate-850">
                          {simulatedFileName} (تم الإلحاق بكفاءة)
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-slate-400 mb-1 pr-1 justify-self-start">الوصف التفصيلي للإجراء والتشخيص</label>
                    <textarea
                      required
                      value={editActivity.description || ""}
                      onChange={(e) => setEditActivity({ ...editActivity, description: e.target.value })}
                      placeholder="وصف المشكلة وكيفية معالجتها والأدوات التقنية المستخدمة واللحام ونتائج الفحص..."
                      rows={5}
                      className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-850 flex justify-end gap-2 shrink-0">
                    <button type="submit" className="bg-indigo-600 hover:bg-indigo-550 text-white font-bold px-5 py-2 rounded-xl transition-all cursor-pointer">حفظ النشاط اليومي وعرضه</button>
                    <button type="button" onClick={() => setEditActivity(null)} className="bg-slate-800 hover:bg-slate-750 text-slate-300 px-4 py-2 rounded-xl transition-all cursor-pointer">إلغاء</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* FORM: REPORT */}
          {editReport && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm shadow-2xl">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl p-6 shadow-2xl flex flex-col max-h-[90vh]">
                <div className="flex justify-between items-center pb-4 border-b border-slate-800 shrink-0">
                  <h3 className="text-base font-bold text-white">
                    {editReport.id ? "تعديل التقرير الهندسي" : "رفع تقرير صيانة سنوي أو شهري جديد"}
                  </h3>
                  <button onClick={() => setEditReport(null)} className="p-1 text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
                </div>
                
                <form onSubmit={saveReportData} className="space-y-4 py-4 overflow-y-auto flex-1 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">عنوان التقرير</label>
                      <input
                        type="text"
                        required
                        value={editReport.title || ""}
                        onChange={(e) => setEditReport({ ...editReport, title: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">نوع التقرير</label>
                      <select
                        value={editReport.type || "monthly"}
                        onChange={(e) => setEditReport({ ...editReport, type: e.target.value as Report["type"] })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      >
                        <option value="monthly">تقرير شهري دوري</option>
                        <option value="project">تقرير إنجاز مشروع</option>
                        <option value="maintenance">تقرير صيانة وقائية وعلاجية</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">التاريخ</label>
                      <input
                        type="date"
                        value={editReport.date || ""}
                        onChange={(e) => setEditReport({ ...editReport, date: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">حجم مستند التقرير لتسهيل القياس</label>
                      <input
                        type="text"
                        value={editReport.fileSize || "1.5 MB"}
                        onChange={(e) => setEditReport({ ...editReport, fileSize: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-slate-400 mb-1 pr-1 justify-self-start">ملخص وملاحظات التقرير</label>
                    <textarea
                      required
                      value={editReport.summary || ""}
                      onChange={(e) => setEditReport({ ...editReport, summary: e.target.value })}
                      rows={3}
                      className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-850 flex justify-end gap-2 shrink-0">
                    <button type="submit" className="bg-indigo-600 hover:bg-indigo-550 text-white font-bold px-5 py-2 rounded-xl cursor-pointer">حفظ التقارير والمزامنة</button>
                    <button type="button" onClick={() => setEditReport(null)} className="bg-slate-800 hover:bg-slate-750 text-slate-300 px-4 py-2 rounded-xl transition-all cursor-pointer">إلغاء</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* FORM: EQUIPMENT */}
          {editEquipment && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm shadow-2xl">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl p-6 shadow-2xl flex flex-col max-h-[90vh]">
                <div className="flex justify-between items-center pb-4 border-b border-slate-800 shrink-0">
                  <h3 className="text-base font-bold text-white">
                    {editEquipment.id ? "تعديل تيليمترية الجهاز" : "إضافة جهاز أو عقدة شبكة جديدة"}
                  </h3>
                  <button onClick={() => setEditEquipment(null)} className="p-1 text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
                </div>
                
                <form onSubmit={saveEquipmentData} className="space-y-4 py-4 overflow-y-auto flex-1 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">اسم الجهاز</label>
                      <input
                        type="text"
                        required
                        value={editEquipment.name || ""}
                        onChange={(e) => setEditEquipment({ ...editEquipment, name: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">عنوان آي بي (IP Address)</label>
                      <input
                        type="text"
                        required
                        value={editEquipment.ipAddress || ""}
                        onChange={(e) => setEditEquipment({ ...editEquipment, ipAddress: e.target.value })}
                        placeholder="192.168.88.1"
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none font-mono text-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">النوع</label>
                      <select
                        value={editEquipment.category || "network"}
                        onChange={(e) => setEditEquipment({ ...editEquipment, category: e.target.value as Equipment["category"] })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      >
                        <option value="network">شبكات</option>
                        <option value="server">سيرفر وسيط</option>
                        <option value="radio">رادار لاسلكي</option>
                        <option value="cctv">جهاز تسجيل وكاميرا</option>
                        <option value="comm">تراسلي VoIP</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">براند / شركة</label>
                      <input
                        type="text"
                        value={editEquipment.brand || ""}
                        onChange={(e) => setEditEquipment({ ...editEquipment, brand: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">الطراز (Model)</label>
                      <input
                        type="text"
                        value={editEquipment.model || ""}
                        onChange={(e) => setEditEquipment({ ...editEquipment, model: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">المقر الدقيق والارتفاع</label>
                      <input
                        type="text"
                        value={editEquipment.location || ""}
                        onChange={(e) => setEditEquipment({ ...editEquipment, location: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">الحالة الشبكية</label>
                      <select
                        value={editEquipment.status || "active"}
                        onChange={(e) => setEditEquipment({ ...editEquipment, status: e.target.value as Equipment["status"] })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      >
                        <option value="active">متصل ويعمل بكفاءة (Active)</option>
                        <option value="maintenance">تحت مراجعة وصيانة دورية</option>
                        <option value="backup">احتياطي تجميعي غير مفعل</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-slate-400 mb-1 pr-1 justify-self-start">وصف مختصر للوظيفة والربط</label>
                    <textarea
                      value={editEquipment.description || ""}
                      onChange={(e) => setEditEquipment({ ...editEquipment, description: e.target.value })}
                      placeholder="الأفراد المخولين، نوع الكابل المغذي، منافذ السويتش..."
                      rows={3}
                      className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-850 flex justify-end gap-2 shrink-0">
                    <button type="submit" className="bg-indigo-600 hover:bg-indigo-550 text-white font-bold px-5 py-2 rounded-xl cursor-pointer">إضافة وحفظ</button>
                    <button type="button" onClick={() => setEditEquipment(null)} className="bg-slate-800 hover:bg-slate-750 text-slate-300 px-4 py-2 rounded-xl transition-all cursor-pointer">إلغاء</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* FORM: GALLERY ITEM */}
          {editGallery && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm shadow-2xl">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl p-6 shadow-2xl flex flex-col max-h-[90vh]">
                <div className="flex justify-between items-center pb-4 border-b border-slate-800 shrink-0">
                  <h3 className="text-base font-bold text-white">
                    {editGallery.id ? "تعديل صورة المعرض" : "رفع ووسم صورة جديدة بمرض التركيبات"}
                  </h3>
                  <button onClick={() => setEditGallery(null)} className="p-1 text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
                </div>
                
                <form onSubmit={saveGalleryData} className="space-y-4 py-4 overflow-y-auto flex-1 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">عنوان الصورة الملتقطة</label>
                      <input
                        type="text"
                        required
                        value={editGallery.title || ""}
                        onChange={(e) => setEditGallery({ ...editGallery, title: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">التصنيف والوسم</label>
                      <select
                        value={editGallery.category || "installations"}
                        onChange={(e) => setEditGallery({ ...editGallery, category: e.target.value as GalleryItem["category"] })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none focus:border-indigo-500"
                      >
                        <option value="projects">مشاريع هندسية</option>
                        <option value="maintenance">أعمال الصيانة الوقائية</option>
                        <option value="installations">تأسيس وتركيبات كاشفة</option>
                        <option value="events">ملتقيات ومؤتمرات تقنية</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">التاريخ</label>
                      <input
                        type="date"
                        value={editGallery.date || ""}
                        onChange={(e) => setEditGallery({ ...editGallery, date: e.target.value })}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 mb-1 pr-1 justify-self-start">رابط صورة المعرض (URL)</label>
                      <input
                        type="text"
                        value={editGallery.image || ""}
                        onChange={(e) => setEditGallery({ ...editGallery, image: e.target.value })}
                        placeholder="https://images.unsplash.com/..."
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-slate-400 mb-1 pr-1 justify-self-start">وصف ترويجي أو فني للصورة والموقع</label>
                    <textarea
                      value={editGallery.description || ""}
                      onChange={(e) => setEditGallery({ ...editGallery, description: e.target.value })}
                      placeholder="الكابل الأخضر يدل على كابل BGP واللحام تم في درجات رطوبة 40%..."
                      rows={3}
                      className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 outline-none"
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-850 flex justify-end gap-2 shrink-0">
                    <button type="submit" className="bg-indigo-600 hover:bg-indigo-550 text-white font-bold px-5 py-2 rounded-xl cursor-pointer">إضافة للمعرض العام</button>
                    <button type="button" onClick={() => setEditGallery(null)} className="bg-slate-800 hover:bg-slate-750 text-slate-300 px-4 py-2 rounded-xl transition-all cursor-pointer">إلغاء</button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
