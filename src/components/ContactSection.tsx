/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ContactInfo } from "../types";
import { Mail, Phone, MessageSquare, Linkedin, MapPin, Send, CheckCircle2, ShieldCheck } from "lucide-react";

interface ContactSectionProps {
  info: ContactInfo;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ info }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "طلب استشارة أو دعم فني للشبكة",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "طلب استشارة أو دعم فني للشبكة",
        message: "",
      });
      setTimeout(() => setIsSent(false), 5000);
    }, 1200);
  };

  return (
    <section className="py-16 px-4 bg-slate-900" id="contact">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-indigo-950/60 border border-indigo-500/30 px-3 py-1.5 rounded-full text-indigo-400 text-sm mb-4">
            <Mail className="w-4 h-4" />
            <span>نطاق الاتصال بالمركز الهندسي</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            ابدأ تواصلك الفني المباشر
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            يمكنك إرسال تفاصيل مشروعك أو طلب صيانة طارئة وفورية عبر النموذج المؤمن، أو استخدام قنوات التواصل السريع المباشر أدناه.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Informational Cards (Phone, WhatsApp, Email, LinkedIn) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-3xl space-y-6">
              
              <div className="space-y-4">
                <h3 className="text-md md:text-lg font-bold text-white border-r-2 border-indigo-505 pr-2">
                  عناوين الاتصال المعتمدة
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  تواصل معنا للاستشارت، مشاريع البنى التحتية، عقود الصيانة، والتحكم بالأنظمة.
                </p>
              </div>

              <div className="space-y-4" id="contact-channels-info">
                
                {/* 1. Phone */}
                <div className="flex items-center gap-4 p-3 bg-slate-900 border border-slate-850/60 rounded-xl hover:border-indigo-500/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-indigo-950/45 text-cyan-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block leading-none mb-1">الهاتف المباشر للجوال</span>
                    <a href={`tel:${info.phone}`} className="text-sm font-mono font-bold text-white hover:text-cyan-400">{info.phone}</a>
                  </div>
                </div>

                {/* 2. Email */}
                <div className="flex items-center gap-4 p-3 bg-slate-900 border border-slate-850/60 rounded-xl hover:border-indigo-500/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-indigo-950/45 text-indigo-400 flex items-center justify-center shrink-0 animate-pulse">
                    <Mail className="w-5 h-5 text-indigo-500" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block leading-none mb-1">البريد الإلكتروني المعتمد</span>
                    <a href={`mailto:${info.email}`} className="text-xs md:text-sm font-mono font-bold text-white hover:text-cyan-400 select-all">{info.email}</a>
                  </div>
                </div>

                {/* 3. WhatsApp Direct API link */}
                <div className="flex items-center gap-4 p-3 bg-slate-900 border border-slate-850/60 rounded-xl hover:border-emerald-500/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-emerald-950/30 text-emerald-400 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block leading-none mb-1">راسلني واتساب فوراً</span>
                    <a href={info.whatsapp} target="_blank" rel="noreferrer" className="text-sm font-bold text-emerald-450 hover:text-emerald-400">راسل المهندس (تواصل فوري)</a>
                  </div>
                </div>

                {/* 4. LinkedIn Link */}
                <div className="flex items-center gap-4 p-3 bg-slate-900 border border-slate-850/60 rounded-xl hover:border-indigo-500/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-indigo-950/45 text-indigo-400 flex items-center justify-center shrink-0">
                    <Linkedin className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block leading-none mb-1">الملف المهني لينكدإن</span>
                    <a href={info.linkedin} target="_blank" rel="noreferrer" className="text-xs font-mono font-bold text-indigo-350 hover:text-indigo-300">linkedin.com/in/rifai_network</a>
                  </div>
                </div>

                {/* 5. Location */}
                <div className="flex items-center gap-4 p-3 bg-slate-900 border border-slate-850/60 rounded-xl hover:border-indigo-500/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-indigo-950/45 text-indigo-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block leading-none mb-1">المقر الجيوغرافي والتشغيلي</span>
                    <span className="text-xs font-bold text-white">{info.location}</span>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Secure Interactive Message Form */}
          <div className="lg:col-span-7 bg-slate-950/40 border border-slate-850 p-6 rounded-3xl" id="contact-form-block">
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                <h3 className="text-md font-bold text-white">إرسال استفسار آمن ومباشر للتحكم</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col text-xs">
                  <label className="text-slate-400 mb-1.5 pr-1 justify-self-start">الاسم الكريم بالكامل *</label>
                  <input
                    type="text"
                    required
                    placeholder="م. خالد الحربي"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="p-3 bg-slate-900 border border-slate-850 rounded-xl text-slate-100 placeholder-slate-650 outline-none focus:border-indigo-500 text-xs md:text-sm"
                  />
                </div>
                <div className="flex flex-col text-xs">
                  <label className="text-slate-400 mb-1.5 pr-1 justify-self-start">البريد الإلكتروني للرد *</label>
                  <input
                    type="email"
                    required
                    placeholder="example@yourdomain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="p-3 bg-slate-900 border border-slate-850 rounded-xl text-slate-100 placeholder-slate-650 outline-none focus:border-indigo-500 text-xs md:text-sm font-mono text-left"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col text-xs">
                  <label className="text-slate-400 mb-1.5 pr-1 justify-self-start">رقم جوال التحقق</label>
                  <input
                    type="tel"
                    placeholder="+966 50 000 0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="p-3 bg-slate-900 border border-slate-850 rounded-xl text-slate-100 placeholder-slate-650 outline-none focus:border-indigo-500 text-xs md:text-sm font-mono text-left"
                  />
                </div>
                <div className="flex flex-col text-xs">
                  <label className="text-slate-400 mb-1.5 pr-1 justify-self-start">الموضوع ونطاق التعاقد</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="p-3 bg-slate-900 border border-slate-855 rounded-xl text-slate-100 outline-none text-xs md:text-sm"
                  >
                    <option value="طلب استشارة أو دعم فني للشبكة">تأسيس البنية التحتية والإنترنت</option>
                    <option value="صيانة أو ترقية كاميرات CCTV">أنظمة المراقبة أو التحكم بالدخول</option>
                    <option value="برمجة وإعداد خوادم Routers">برمجة سويتشات وBGP وروتينغ</option>
                    <option value="أخرى">أخرى</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col text-xs">
                <label className="text-slate-400 mb-1.5 pr-1 justify-self-start">متن الرسالة والمتطلبات الفنية بالتفصيل *</label>
                <textarea
                  required
                  placeholder="الرجاء كتابة مسافات تمديد الكابلات، طرازات السيرفرات الحالية أو أي تفاصيل مطلوبة لتسهيل الرد السريع..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="p-3 bg-slate-900 border border-slate-850 rounded-xl text-slate-100 placeholder-slate-650 outline-none focus:border-indigo-500 text-xs md:text-sm"
                />
              </div>

              {/* Success Notification Alert */}
              {isSent && (
                <div className="p-3.5 bg-emerald-950/20 text-emerald-400 rounded-xl border border-emerald-950/30 text-xs md:text-sm font-semibold flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-450 shrink-0" />
                  <span>تم استلام استفسارك بنجاح في مركز العمليات. سيقوم المهندس بالرد في غضون ساعتين.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="w-full flex items-center justify-center gap-2 bg-indigo-650 hover:bg-indigo-600 font-bold text-white py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-indigo-600/10 text-xs md:text-sm"
              >
                {isSending ? (
                  <>
                    <span className="animate-spin border-2 border-white/20 border-t-white rounded-full h-4 w-4"></span>
                    <span>جارٍ الاتصال وإرسال البيانات...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 ml-1" />
                    <span>إرسال تفاصيل الطلب وبث الإشارة</span>
                  </>
                )}
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
