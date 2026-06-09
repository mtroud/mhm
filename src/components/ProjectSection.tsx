/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Project, ProjectCategory } from "../types";
import { categoryTranslations, statusTranslations } from "../data";
import { FolderKanban, Calendar, User, Tag, ArrowLeft, ExternalLink, CheckCircle2, Clock, AlertCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ProjectSectionProps {
  projects: Project[];
}

export const ProjectSection: React.FC<ProjectSectionProps> = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: { key: string; label: string }[] = [
    { key: "all", label: "الكل" },
    { key: "Computer Networks", label: "شبكات الحاسب" },
    { key: "Internet Infrastructure", label: "البنية التحتية للإنترنت" },
    { key: "CCTV Systems", label: "أنظمة المراقبة CCTV" },
    { key: "Wireless Communications", label: "الاتصالات اللاسلكية" },
    { key: "Servers and Data Centers", label: "الخوادم ومراكز البيانات" },
    { key: "Access Control Systems", label: "أنظمة التحكم" },
    { key: "Web Systems Development", label: "تطوير الأنظمة" },
    { key: "Technical Support", label: "الدعم التقني" },
  ];

  const filteredProjects = selectedCategory === "all"
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const getStatusIcon = (status: Project["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case "ongoing":
        return <Clock className="w-4 h-4 text-cyan-400 animate-pulse" />;
      case "planned":
        return <AlertCircle className="w-4 h-4 text-amber-400" />;
    }
  };

  const getStatusColor = (status: Project["status"]) => {
    switch (status) {
      case "completed":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      case "ongoing":
        return "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20";
      case "planned":
        return "bg-amber-500/10 text-amber-400 border border-amber-500/20";
    }
  };

  return (
    <section className="py-16 px-4 bg-slate-900 border-b border-indigo-950" id="projects">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-indigo-950/60 border border-indigo-500/30 px-3 py-1.5 rounded-full text-indigo-400 text-sm mb-4">
            <FolderKanban className="w-4 h-4" />
            <span>معرض المشاريع والتكليفات</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            المشاريع والحلول التقنية المنجزة
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            استعراض تطبيقي لحالات حقيقية وتشييد متطور للبنى التحتية، من شبكات اتصالات سلكية ولاسلكية، خوادم، أنظمة الحماية والتحكم المتطورة.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 mb-10 overflow-x-auto pb-4 no-scrollbar justify-start lg:justify-center" id="project-filters">
          {categories.map((cat) => (
            <button
              key={cat.key}
              id={`filter-btn-${cat.key.replace(/\s+/g, "-")}`}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all duration-200 shrink-0 cursor-pointer ${
                selectedCategory === cat.key
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 border border-indigo-500"
                  : "bg-slate-800/60 hover:bg-slate-800 text-slate-300 border border-slate-700/60"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          id="projects-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                key={project.id}
                id={`project-card-${project.id}`}
                className="group flex flex-col bg-slate-950/50 hover:bg-slate-950 border border-slate-800 hover:border-indigo-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5"
              >
                {/* Visual Cover */}
                <div className="h-48 overflow-hidden relative bg-slate-900">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-indigo-950/20 text-indigo-400">
                      <FolderKanban className="w-12 h-12 stroke-[1.5]" />
                    </div>
                  )}
                  {/* Category overlay */}
                  <span className="absolute top-3 right-3 text-[10px] md:text-xs bg-slate-900/80 backdrop-blur-md border border-slate-700 text-cyan-400 px-2.5 py-1 rounded-md">
                    {categoryTranslations[project.category] || project.category}
                  </span>
                </div>

                {/* Card Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
                        <Calendar className="w-3 h-3" />
                        {project.date}
                      </span>
                      <span className={`flex items-center gap-1 text-[10px] px-2.5 py-0.5 rounded-full font-medium ${getStatusColor(project.status)}`}>
                        {getStatusIcon(project.status)}
                        <span>{statusTranslations[project.status]}</span>
                      </span>
                    </div>

                    <h3 className="text-md md:text-lg font-bold text-white mb-2 leading-snug group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-xs md:text-sm line-clamp-2 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-850 text-indigo-400 hover:text-indigo-300 text-xs py-2 rounded-xl border border-slate-800 group-hover:border-indigo-500/20 cursor-pointer transition-all"
                    id={`btn-view-${project.id}`}
                  >
                    <span>عرض التفاصيل الفنية والتقرير</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-slate-500" id="no-projects-msg">
            <p className="text-sm">لم يتم نشر مشاريع في هذا القسم بعد.</p>
          </div>
        )}

        {/* Detailed Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm" id="project-detail-modal">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                id="project-modal-content"
                className="bg-slate-900 border border-slate-800 shadow-2xl rounded-2xl w-full max-w-3xl overflow-hidden max-h-[90vh] flex flex-col"
              >
                {/* Modal Header Cover */}
                <div className="h-56 relative bg-slate-950 shrink-0">
                  {selectedProject.image ? (
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-80"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-indigo-950/20 text-indigo-400">
                      <FolderKanban className="w-16 h-16" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 left-4 p-2 rounded-full bg-slate-950/60 hover:bg-rose-950/70 border border-slate-700 hover:border-rose-500/30 text-slate-300 hover:text-rose-400 cursor-pointer transition-all"
                    id="btn-close-project-modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-4 right-4">
                    <span className="text-xs bg-indigo-650/80 backdrop-blur-md text-cyan-300 px-3 py-1 rounded-md mb-2 inline-block border border-indigo-500/30">
                      {categoryTranslations[selectedProject.category] || selectedProject.category}
                    </span>
                    <h3 className="text-lg md:text-2xl font-bold text-white">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Modal Main Content Container */}
                <div className="p-6 overflow-y-auto space-y-6 flex-1">
                  
                  {/* Stats Stripe */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-950/40 border border-slate-800">
                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> تاريخ المشروع
                      </span>
                      <p className="text-sm font-bold text-white">{selectedProject.date}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <User className="w-3 h-3" /> الجهة المستفيدة / العميل
                      </span>
                      <p className="text-sm font-bold text-white">{selectedProject.client || "إدارة الأنظمة الداخلية"}</p>
                    </div>
                    <div className="space-y-1 col-span-2 md:col-span-1">
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        {getStatusIcon(selectedProject.status)} الحالة التشغيلية
                      </span>
                      <p className={`text-xs inline-block font-semibold px-2 py-0.5 mt-0.5 rounded-full ${getStatusColor(selectedProject.status)}`}>
                        {statusTranslations[selectedProject.status]}
                      </p>
                    </div>
                  </div>

                  {/* Core Description */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-indigo-400 border-r-2 border-indigo-500 pr-2">ملخص النطاق الفني</h4>
                    <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Deep Technical detail specifics */}
                  {selectedProject.details && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-indigo-400 border-r-2 border-indigo-500 pr-2">التقنيات والمعدات وتفاصيل التشييد</h4>
                      <div className="p-4 rounded-xl bg-slate-950/20 border border-slate-800 text-xs md:text-sm text-slate-300 leading-relaxed space-y-2 whitespace-pre-line">
                        {selectedProject.details}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4 pt-4 border-t border-slate-800 text-xs">
                    <div className="flex items-center gap-1 text-slate-500">
                      <span>مُصدّق من مهندس الموقع:</span>
                      <span className="text-cyan-500">نشط (Active)</span>
                    </div>
                  </div>

                </div>

                {/* Modal Footer */}
                <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end shrink-0">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs md:text-sm px-6 py-2 rounded-xl cursor-pointer transition-colors"
                  >
                    حفظ الفحص وإغلاق
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
