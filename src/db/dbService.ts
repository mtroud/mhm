/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Project,
  Activity,
  Report,
  Equipment,
  Certificate,
  GalleryItem,
  ContactInfo,
  UserProfile,
} from "../types";
import {
  initialProjects,
  initialActivities,
  initialReports,
  initialEquipment,
  initialCertificates,
  initialGallery,
  contactInfo as initialContactInfo,
  userProfile as initialUserProfile,
} from "../data";

// مفاتيح التخزين المحلي لضمان دوام البيانات
const KEYS = {
  PROJECTS: "telecom_portfolio_projects",
  ACTIVITIES: "telecom_portfolio_activities",
  REPORTS: "telecom_portfolio_reports",
  EQUIPMENT: "telecom_portfolio_equipment",
  CERTIFICATES: "telecom_portfolio_certificates",
  GALLERY: "telecom_portfolio_gallery",
  CONTACT: "telecom_portfolio_contact",
  USER: "telecom_portfolio_user",
};

// تهيئة البيانات الافتراضية إذا لم تكن موجودة بالتخزين
const initializeStorage = () => {
  if (typeof window !== "undefined") {
    // التحقق مما إذا كان المخزن يحتوي على الاسم القديم للقيام بترقية البيانات تلقائياً للمهندس محمد حسن مطرود
    const storedUser = localStorage.getItem(KEYS.USER);
    if (storedUser && storedUser.includes("أحمد الرفاعي")) {
      localStorage.removeItem(KEYS.USER);
      localStorage.removeItem(KEYS.CONTACT);
      localStorage.removeItem(KEYS.REPORTS);
      localStorage.removeItem(KEYS.PROJECTS);
      localStorage.removeItem(KEYS.ACTIVITIES);
      localStorage.removeItem(KEYS.GALLERY);
    }
  }

  if (!localStorage.getItem(KEYS.PROJECTS)) {
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(initialProjects));
  }
  if (!localStorage.getItem(KEYS.ACTIVITIES)) {
    localStorage.setItem(KEYS.ACTIVITIES, JSON.stringify(initialActivities));
  }
  if (!localStorage.getItem(KEYS.REPORTS)) {
    localStorage.setItem(KEYS.REPORTS, JSON.stringify(initialReports));
  }
  if (!localStorage.getItem(KEYS.EQUIPMENT)) {
    localStorage.setItem(KEYS.EQUIPMENT, JSON.stringify(initialEquipment));
  }
  if (!localStorage.getItem(KEYS.CERTIFICATES)) {
    localStorage.setItem(KEYS.CERTIFICATES, JSON.stringify(initialCertificates));
  }
  if (!localStorage.getItem(KEYS.GALLERY)) {
    localStorage.setItem(KEYS.GALLERY, JSON.stringify(initialGallery));
  }
  if (!localStorage.getItem(KEYS.CONTACT)) {
    localStorage.setItem(KEYS.CONTACT, JSON.stringify(initialContactInfo));
  }
  if (!localStorage.getItem(KEYS.USER)) {
    localStorage.setItem(KEYS.USER, JSON.stringify(initialUserProfile));
  }
};

// تشغيل التهيئة فورياً
if (typeof window !== "undefined") {
  initializeStorage();
}

export const dbService = {
  // --- المشاريع (Projects) ---
  getProjects(): Project[] {
    initializeStorage();
    const data = localStorage.getItem(KEYS.PROJECTS);
    return data ? JSON.parse(data) : [];
  },
  saveProject(project: Project): Project[] {
    const list = this.getProjects();
    const index = list.findIndex((p) => p.id === project.id);
    if (index >= 0) {
      list[index] = project;
    } else {
      list.unshift(project); // أحدث المشاريع توضع في البداية
    }
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(list));
    return list;
  },
  deleteProject(id: string): Project[] {
    const list = this.getProjects().filter((p) => p.id !== id);
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(list));
    return list;
  },

  // --- الأنشطة اليومية (Activities) ---
  getActivities(): Activity[] {
    initializeStorage();
    const data = localStorage.getItem(KEYS.ACTIVITIES);
    return data ? JSON.parse(data) : [];
  },
  saveActivity(activity: Activity): Activity[] {
    const list = this.getActivities();
    const index = list.findIndex((a) => a.id === activity.id);
    if (index >= 0) {
      list[index] = activity;
    } else {
      list.unshift(activity); // أحدث الأنشطة أولاً
    }
    localStorage.setItem(KEYS.ACTIVITIES, JSON.stringify(list));
    return list;
  },
  deleteActivity(id: string): Activity[] {
    const list = this.getActivities().filter((a) => a.id !== id);
    localStorage.setItem(KEYS.ACTIVITIES, JSON.stringify(list));
    return list;
  },

  // --- التقارير الفنية (Reports) ---
  getReports(): Report[] {
    initializeStorage();
    const data = localStorage.getItem(KEYS.REPORTS);
    return data ? JSON.parse(data) : [];
  },
  saveReport(report: Report): Report[] {
    const list = this.getReports();
    const index = list.findIndex((r) => r.id === report.id);
    if (index >= 0) {
      list[index] = report;
    } else {
      list.unshift(report);
    }
    localStorage.setItem(KEYS.REPORTS, JSON.stringify(list));
    return list;
  },
  deleteReport(id: string): Report[] {
    const list = this.getReports().filter((r) => r.id !== id);
    localStorage.setItem(KEYS.REPORTS, JSON.stringify(list));
    return list;
  },

  // --- الأجهزة والأنظمة (Equipment) ---
  getEquipment(): Equipment[] {
    initializeStorage();
    const data = localStorage.getItem(KEYS.EQUIPMENT);
    return data ? JSON.parse(data) : [];
  },
  saveEquipment(item: Equipment): Equipment[] {
    const list = this.getEquipment();
    const index = list.findIndex((e) => e.id === item.id);
    if (index >= 0) {
      list[index] = item;
    } else {
      list.unshift(item);
    }
    localStorage.setItem(KEYS.EQUIPMENT, JSON.stringify(list));
    return list;
  },
  deleteEquipment(id: string): Equipment[] {
    const list = this.getEquipment().filter((e) => e.id !== id);
    localStorage.setItem(KEYS.EQUIPMENT, JSON.stringify(list));
    return list;
  },

  // --- الشهادات والدورات (Certificates) ---
  getCertificates(): Certificate[] {
    initializeStorage();
    const data = localStorage.getItem(KEYS.CERTIFICATES);
    return data ? JSON.parse(data) : [];
  },
  saveCertificate(cert: Certificate): Certificate[] {
    const list = this.getCertificates();
    const index = list.findIndex((c) => c.id === cert.id);
    if (index >= 0) {
      list[index] = cert;
    } else {
      list.unshift(cert);
    }
    localStorage.setItem(KEYS.CERTIFICATES, JSON.stringify(list));
    return list;
  },
  deleteCertificate(id: string): Certificate[] {
    const list = this.getCertificates().filter((c) => c.id !== id);
    localStorage.setItem(KEYS.CERTIFICATES, JSON.stringify(list));
    return list;
  },

  // --- معرض الصور (Gallery) ---
  getGallery(): GalleryItem[] {
    initializeStorage();
    const data = localStorage.getItem(KEYS.GALLERY);
    return data ? JSON.parse(data) : [];
  },
  saveGalleryItem(item: GalleryItem): GalleryItem[] {
    const list = this.getGallery();
    const index = list.findIndex((g) => g.id === item.id);
    if (index >= 0) {
      list[index] = item;
    } else {
      list.unshift(item);
    }
    localStorage.setItem(KEYS.GALLERY, JSON.stringify(list));
    return list;
  },
  deleteGalleryItem(id: string): GalleryItem[] {
    const list = this.getGallery().filter((g) => g.id !== id);
    localStorage.setItem(KEYS.GALLERY, JSON.stringify(list));
    return list;
  },

  // --- معلومات الاتصال (Contact Info) ---
  getContactInfo(): ContactInfo {
    initializeStorage();
    const data = localStorage.getItem(KEYS.CONTACT);
    return data ? JSON.parse(data) : initialContactInfo;
  },
  saveContactInfo(info: ContactInfo): ContactInfo {
    localStorage.setItem(KEYS.CONTACT, JSON.stringify(info));
    return info;
  },

  // --- السيرة الذاتية والحساب الشخصي (UserProfile) ---
  getUserProfile(): UserProfile {
    initializeStorage();
    const data = localStorage.getItem(KEYS.USER);
    return data ? JSON.parse(data) : initialUserProfile;
  },
  saveUserProfile(profile: UserProfile): UserProfile {
    localStorage.setItem(KEYS.USER, JSON.stringify(profile));
    return profile;
  },
  
  // دالة مخصصة لمزامنة/تهيئة مستخدم المشرف وقدرة تعديلها
  getAdminCredentials() {
    initializeStorage();
    const data = localStorage.getItem("telecom_portfolio_admin_creds");
    if (!data) {
      const defaultCreds = {
        username: "admin",
        password: "admin",
      };
      localStorage.setItem("telecom_portfolio_admin_creds", JSON.stringify(defaultCreds));
      return defaultCreds;
    }
    return JSON.parse(data);
  },
  
  saveAdminCredentials(username: string, password: string) {
    const creds = { username, password };
    localStorage.setItem("telecom_portfolio_admin_creds", JSON.stringify(creds));
    return creds;
  }
};
