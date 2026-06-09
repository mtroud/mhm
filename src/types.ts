/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  date: string;
  status: "completed" | "ongoing" | "planned";
  category: ProjectCategory;
  image?: string;
  details?: string;
  client?: string;
}

export type ProjectCategory =
  | "Computer Networks" // شبكات الحاسب
  | "Internet Infrastructure" // البنية التحتية للإنترنت
  | "CCTV Systems" // أنظمة المراقبة الأمنية CCTV
  | "Wireless Communications" // الاتصالات اللاسلكية
  | "Servers and Data Centers" // الخوادم ومراكز البيانات
  | "Access Control Systems" // أنظمة التحكم بالدخول
  | "Web Systems Development" // تطوير ويب وأنظمة
  | "Technical Support"; // الدعم الفني والتقني

export interface Activity {
  id: string;
  title: string;
  date: string;
  department: string;
  description: string;
  images: string[];
  attachments: Attachment[];
}

export interface Attachment {
  name: string;
  size: string;
  url: string;
}

export interface Report {
  id: string;
  title: string;
  type: "monthly" | "project" | "maintenance";
  date: string;
  author: string;
  summary: string;
  metrics?: { label: string; value: string }[];
  fileUrl: string;
  fileSize: string;
}

export interface Equipment {
  id: string;
  name: string;
  category: "network" | "server" | "radio" | "cctv" | "comm" | "infra";
  model: string;
  brand: string;
  status: "active" | "maintenance" | "backup";
  description: string;
  ipAddress?: string;
  location: string;
  image?: string;
}

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  date: string;
  credentialId?: string;
  image?: string;
  skills: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "projects" | "maintenance" | "installations" | "events";
  date: string;
  image: string;
  description?: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  whatsapp: string;
  linkedin: string;
  location: string;
}

export interface UserProfile {
  fullName: string;
  title: string;
  bio: string;
  photo: string;
  joinedDate: string;
  stats: {
    projectsCount: number;
    uptimeMetric: string;
    managedDevices: number;
    activeSites: number;
  };
}
