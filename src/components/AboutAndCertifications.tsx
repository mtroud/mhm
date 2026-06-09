/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Certificate, UserProfile } from "../types";
import { Award, Briefcase, GraduationCap, Server, ShieldCheck, Heart, Layout, CheckCircle, ExternalLink, Calendar, Key } from "lucide-react";

interface AboutAndCertificationsProps {
  profile: UserProfile;
  certificates: Certificate[];
}

export const AboutAndCertifications: React.FC<AboutAndCertificationsProps> = ({
  profile,
  certificates,
}) => {
  const experiences = [
    {
      role: "كبير مهندسي الشبكات والتحكم المركزي",
      company: "الشركة الوطنية للبنى التحتية المتطورة",
      period: "2021 - الآن",
      details: [
        "إدارة وتصميم شبكات سيسكو وميكروتك للتحكم المركزي في أنطمة الإنترنت والربط.",
        "الإشراف الكامل على عقود تمديد الألياف الضوئية (FTTH) ومشاريع الربط الميكروي للمسافات البعيدة.",
        "تكامل وصيانة شبكات مراقبة CCTV وبوابات التحكم البيومترية لأكثر من 12 فرعاً صناعياً.",
      ],
    },
    {
      role: "مهندس نظم الاتصالات والدعم الفني",
      company: "وزارة المرافق والمشاريع التقنية",
      period: "2018 - 2021",
      details: [
        "تهيئة وتشغيل غرف السيرفرات المركزية وخوادم Dell ومصفوفات التخزين SAN.",
        "بناء ومراقبة مسارات vLANs وصيانة جدار الحماية للحد من الاختراقات الأمنية للشبكات المفتوحة.",
        "متابعة وتنفيذ إجراءات الصيانة الدورية للأبراج وأنظمة الراديو والربط اللاسلكي.",
      ],
    },
    {
      role: "أخصائي شبكات ودعم ميداني",
      company: "مجموعة الحلول الرقمية الشاملة",
      period: "2016 - 2018",
      details: [
        "تركيب وبرمجة أجهزة التوجيه والمفاتيح (Switches) وصحون الاستقبال اللاسلكي للعملاء.",
        "استكشاف مشكلات اتصال وحزم البيانات وضبط قنوات البث وتقليل الفاقد dBs.",
      ],
    },
  ];

  const education = [
    {
      degree: "بكالوريوس هندسة الاتصالات والإلكترونيات",
      school: "جامعة الملك سعود - كلية الهندسة",
      year: "2012 - 2016",
      details: "تخصص دقيق في معالجة الإشارات، أنظمة الربط العريض، بروتوكولات حزم البيانات اللاسلكية والشبكات الصناعية المتكاملة.",
    }
  ];

  const skillGroups = [
    {
      title: "شبكات الحاسب والتوجيه (Routing & Switching)",
      icon: Server,
      skills: ["Cisco IOS / Catalyst", "MikroTik RouterOS", "OSPF / BGP / RIP Protocols", "vLAN Segmenting & Routing", "IP SLA & QoS Allocation"],
    },
    {
      title: "أمن الشبكات وحماية البيانات (Security & Controls)",
      icon: ShieldCheck,
      skills: ["Next-Generation Firewall (NGFW)", "VPN (IPsec, OpenVPN, WireGuard)", "RADIUS & Active Directory Auth", "CCTV Security Systems (NVR/IP)", "Suprema Biometric Access Controllers"],
    },
    {
      title: "الخوادم والبنى التحتية (Servers & Infrastructure)",
      icon: Layout,
      skills: ["Dell PowerEdge / Blade Servers", "VMware ESXi & vSphere Virtualization", "Fiber Optic Splicing & OTDR Testing", "SAN/NAS Storage Arrays", "Ubiquiti airFiber Long-range Links"],
    }
  ];

  return (
    <section className="py-16 px-4 bg-slate-950/40 border-b border-indigo-950" id="about">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Intro bio bento block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group p-1 shrink-0 rounded-3xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden bg-slate-950 border border-slate-900">
                <img
                  src={profile.photo}
                  alt={profile.fullName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-slate-900 border border-indigo-505/20 px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-xl">
                <Award className="w-5 h-5 text-indigo-400" />
                <div>
                  <div className="font-bold text-white leading-none">خبرة هندسية</div>
                  <span className="text-[10px] text-slate-400 mt-1 inline-block">تزيد عن 8 سنوات</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs text-indigo-400 font-bold bg-indigo-950/40 px-3 py-1 rounded-full border border-indigo-500/20">
              <GraduationCap className="w-4 h-4" />
              <span>مستشار البنى التحتية للمعلومات</span>
            </div>
            
            <h2 className="text-3xl font-extrabold text-white">
              المهندس محمد حسن مطرود
            </h2>
            <p className="text-cyan-400 text-sm font-mono tracking-wide leading-none">
              TELECOM & SYSTEMS NETWORK SECURITY ENGINEER
            </p>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              {profile.bio}
            </p>

            {/* Quick stats items */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-850 text-center">
                <span className="text-2xl font-extrabold text-white font-mono">{profile.stats.projectsCount}+</span>
                <p className="text-[10px] md:text-xs text-slate-450 mt-1">مشروع منجز</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-850 text-center">
                <span className="text-2xl font-extrabold text-cyan-405 font-mono text-cyan-400">{profile.stats.uptimeMetric}</span>
                <p className="text-[10px] md:text-xs text-slate-450 mt-1">معدل استقرار Uptime</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-850 text-center">
                <span className="text-2xl font-extrabold text-white font-mono">{profile.stats.managedDevices}</span>
                <p className="text-[10px] md:text-xs text-slate-450 mt-1">جهاز وموجّه مدار</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-850 text-center">
                <span className="text-2xl font-extrabold text-white font-mono">{profile.stats.activeSites}+</span>
                <p className="text-[10px] md:text-xs text-slate-450 mt-1">مستودع وموقع مربوط</p>
              </div>
            </div>
          </div>

        </div>

        {/* Skills Bento Block */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white border-r-4 border-indigo-500 pr-3">مصفوفة التميز الفني والمهارات</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillGroups.map((group, idx) => {
              const Icon = group.icon;
              return (
                <div key={idx} className="p-5 bg-slate-950/30 border border-slate-850 hover:border-slate-800 rounded-2xl space-y-4 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-950/80 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-white">{group.title}</h4>
                  </div>
                  
                  <div className="space-y-2.5">
                    {group.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle className="w-4 h-4 text-cyan-500 shrink-0" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6">
          
          {/* Work Exp timeline column */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold text-white border-r-4 border-indigo-500 pr-3">المسيرة المهنية وتراكم الخبرات</h3>
            
            <div className="space-y-6 border-r-2 border-slate-800 pr-4">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative">
                  {/* node pointer */}
                  <span className="absolute -right-6 top-1.5 h-3 w-3 rounded-full bg-indigo-500 border-2 border-slate-900 inline-block"></span>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] md:text-xs bg-slate-900 px-2 py-0.5 rounded text-cyan-400 font-mono">{exp.period}</span>
                      <h4 className="text-sm md:text-md font-bold text-white">{exp.role}</h4>
                    </div>
                    <p className="text-xs text-slate-400 font-medium">{exp.company}</p>
                    <ul className="space-y-1.5 text-xs text-slate-350 pr-2">
                      {exp.details.map((detail, dIdx) => (
                        <li key={dIdx} className="list-disc list-inside">{detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education column */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white border-r-4 border-indigo-500 pr-3">التعليم الأكاديمي</h3>
            
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div key={idx} className="p-5 bg-indigo-950/10 border border-indigo-500/10 rounded-2xl space-y-3">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="w-5 h-5 text-indigo-400" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{edu.degree}</h4>
                      <span className="text-[10px] text-slate-400 mt-1 inline-block">{edu.school}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-350 leading-relaxed">{edu.details}</p>
                  <span className="block text-[10px] font-mono text-cyan-450 text-cyan-400 bg-slate-950/60 px-2 py-0.5 rounded border border-slate-850/60 self-start w-fit">{edu.year}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Certifications and Training courses */}
        <div className="space-y-6 pt-6" id="certificates">
          <h3 className="text-xl font-bold text-white border-r-4 border-indigo-500 pr-3">الشهادات الدولية والاعتمادات والتدريب</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                id={`cert-card-${cert.id}`}
                className="bg-slate-950/40 hover:bg-slate-950 border border-slate-850 p-5 rounded-2xl flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-950/45 text-indigo-400 border border-indigo-500/10 flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white line-clamp-1 truncate select-all">{cert.title}</h4>
                      <span className="text-[10px] text-slate-450">{cert.organization}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>تاريخ المُنح: {cert.date}</span>
                    {cert.credentialId && (
                      <span className="bg-slate-900 px-1.5 py-0.5 rounded border border-slate-850">
                        ID: {cert.credentialId}
                      </span>
                    )}
                  </div>

                  {/* Skills tags covered inside certificate */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {cert.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="text-[9px] bg-slate-900 text-indigo-300 px-2 py-0.5 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => alert(`محاكاة عرض الصورة الموثقة للمستند بـ ${cert.organization}`)}
                  className="w-full bg-slate-900 hover:bg-slate-850 text-indigo-400 hover:text-indigo-300 border border-slate-850 py-1.5 rounded-lg text-[10px] cursor-pointer transition-colors"
                >
                  معاينة وثيقة الاعتماد
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
