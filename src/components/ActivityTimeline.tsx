/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Activity } from "../types";
import { Activity as ActivityIcon, Calendar, CheckSquare, Search, Download, Paperclip, Share2, Tag, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ActivityTimelineProps {
  activities: Activity[];
}

export const ActivityTimeline: React.FC<ActivityTimelineProps> = ({ activities }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedActivity, setExpandedActivity] = useState<string | null>(null);

  const filtered = activities.filter((act) => {
    return (
      act.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.department.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const toggleExpand = (id: string) => {
    setExpandedActivity(expandedActivity === id ? null : id);
  };

  return (
    <section className="py-16 px-4 bg-slate-950/80 border-b border-indigo-950" id="activities">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-indigo-950/60 border border-indigo-500/30 px-3 py-1.5 rounded-full text-indigo-400 text-sm mb-4">
            <ActivityIcon className="w-4 h-4 animate-pulse text-cyan-400" />
            <span>سجل العمل الميداني والنشاط اليومي</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            تحديثات العمليات والأنشطة اليومية
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            يوميات توثيقية حية للمهام التقنية المنفذة، وصيانة الأعطال الطارئة في غرف الخوادم، وشبكات الربط وعقود الصرف الفنية بانتظام.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-10" id="activity-search-box">
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="البحث في الأنشطة اليومية، الأقسام، أو تفاصيل الأعطال..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-10 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs md:text-sm focus:border-indigo-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Timeline Core */}
        {filtered.length > 0 ? (
          <div className="relative border-r-2 border-slate-800 pr-5 md:pr-8 space-y-8" id="timeline-flow">
            {filtered.map((act) => {
              const isExpanded = expandedActivity === act.id;
              return (
                <div key={act.id} className="relative" id={`timeline-item-${act.id}`}>
                  
                  {/* Timeline Node Ring */}
                  <span className="absolute -right-[27px] md:-right-[39px] top-1.5 flex h-4 w-4 bg-slate-900 border-2 border-indigo-500 rounded-full items-center justify-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                  </span>

                  <div className="bg-slate-900 border border-slate-850 hover:border-slate-800 rounded-2xl p-5 shadow-lg space-y-4 transition-all duration-200">
                    
                    {/* Activity Title, date, department */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[10px] md:text-xs bg-indigo-950/80 border border-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded-md font-medium">
                            {act.department}
                          </span>
                          <span className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
                            <Calendar className="w-3 h-3" />
                            {act.date}
                          </span>
                        </div>
                        <h3 className="text-md md:text-lg font-bold text-white uppercase tracking-tight">
                          {act.title}
                        </h3>
                      </div>

                      <button
                        onClick={() => toggleExpand(act.id)}
                        className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer self-start md:self-auto"
                        id={`btn-toggle-act-${act.id}`}
                      >
                        <span>{isExpanded ? "إخفاء التفاصيل" : "عرض التفاصيل الكاملة"}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Brief or Full Description */}
                    <p className={`text-slate-300 text-xs md:text-sm leading-relaxed transition-all ${isExpanded ? "" : "line-clamp-2"}`}>
                      {act.description}
                    </p>

                    {/* Images & Attachments (Only if Expanded or there are specific metrics) */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-4 pt-3 border-t border-slate-800"
                        id={`expandable-act-${act.id}`}
                      >
                        {/* Images attached to that activity */}
                        {act.images && act.images.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="act-img-grid">
                            {act.images.map((imgUrl, idx) => (
                              <div key={idx} className="h-40 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 relative group">
                                <img
                                  src={imgUrl}
                                  alt="إثبات النشاط العملي"
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                  <span className="text-white text-xs bg-slate-900/80 px-2.5 py-1 rounded-md">
                                    معاينة التثبيت العملي
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Attachments Section */}
                        {act.attachments && act.attachments.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-xs font-bold text-slate-400 flex items-center gap-1">
                              <Paperclip className="w-3.5 h-3.5" />
                              <span>ملفات مرفقة ومستندات الفحص للنشاط:</span>
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {act.attachments.map((file, idx) => (
                                <a
                                  key={idx}
                                  href={file.url}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    alert(`محاكاة تحميل الملف المرفق: ${file.name}`);
                                  }}
                                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-indigo-500/40 hover:bg-slate-920 transition-all text-xs"
                                >
                                  <span className="text-slate-300 font-mono truncate">{file.name}</span>
                                  <span className="text-[10px] text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded flex items-center gap-1 shrink-0 ml-2">
                                    <Download className="w-3 h-3 text-cyan-400" />
                                    {file.size}
                                  </span>
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}

                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-500 bg-slate-900/40 rounded-2xl border border-slate-800" id="no-activities-msg">
            <p className="text-sm">لم يتم العثور على أية أنشطة تطابق معايير البحث.</p>
          </div>
        )}

      </div>
    </section>
  );
};
