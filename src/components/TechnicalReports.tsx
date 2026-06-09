/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Report } from "../types";
import { FileText, Download, Calendar, User, BarChart4, CheckCircle, Clock } from "lucide-react";

interface TechnicalReportsProps {
  reports: Report[];
}

export const TechnicalReports: React.FC<TechnicalReportsProps> = ({ reports }) => {
  const [selectedType, setSelectedType] = useState<string>("all");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const filtered = selectedType === "all"
    ? reports
    : reports.filter((r) => r.type === selectedType);

  const getReportTypeLabel = (type: Report["type"]) => {
    switch (type) {
      case "monthly":
        return "تقرير شهري دوري";
      case "project":
        return "تقرير إنجاز مشروع";
      case "maintenance":
        return "تقرير صيانة فنية";
    }
  };

  const getReportTypeColor = (type: Report["type"]) => {
    switch (type) {
      case "monthly":
        return "bg-cyan-500/10 text-cyan-400 border border-cyan-500/25";
      case "project":
        return "bg-indigo-500/10 text-indigo-400 border border-indigo-500/25";
      case "maintenance":
        return "bg-amber-500/10 text-amber-400 border border-amber-500/25";
    }
  };

  const handleSimulatedDownload = (report: Report) => {
    setDownloadingId(report.id);
    setTimeout(() => {
      setDownloadingId(null);
      
      // Create and trigger print or simple document model
      const pWindow = window.open("", "_blank");
      if (pWindow) {
        pWindow.document.write(`
          <html dir="rtl" lang="ar">
            <head>
              <title>${report.title}</title>
              <style>
                body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #333; line-height: 1.6; }
                .header { text-align: center; border-bottom: 3px double #3b82f6; padding-bottom: 20px; margin-bottom: 30px; }
                .logo { font-size: 24px; font-weight: bold; color: #1e3a8a; margin-bottom: 5px; }
                .meta { display: flex; justify-content: space-between; margin-bottom: 20px; font-size: 13px; color: #555; background: #f3f4f6; padding: 10px 15px; border-radius: 8px; }
                .content { margin-bottom: 30px; }
                .metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-top: 20px; margin-bottom: 20px; }
                .metric-card { background: #eff6ff; border: 1px solid #bfdbfe; padding: 15px; border-radius: 8px; text-align: center; }
                .metric-card h4 { margin: 0 0 5px 0; font-size: 11px; color: #1e40af; }
                .metric-card p { margin: 0; font-size: 18px; font-weight: bold; color: #1e3a8a; }
                .stamp { text-align: left; margin-top: 50px; font-size: 12px; font-style: italic; color: #666; }
                @media print { .no-print { display: none; } }
              </style>
            </head>
            <body>
              <div class="header">
                <div class="logo">الشبكة المركزية للمهندس محمد حسن مطرود</div>
                <h2>تقرير فني رسمي هندسي ومعايرة</h2>
              </div>
              <div class="meta">
                <div><strong>عنوان التقرير:</strong> ${report.title}</div>
                <div><strong>التصنيف:</strong> ${report.type.toUpperCase()}</div>
                <div><strong>تاريخ الإصدار:</strong> ${report.date}</div>
              </div>
              <div class="content">
                <h3>ملخص الأداء والملاحظات الفنية للمنشأة:</h3>
                <p>${report.summary}</p>
                
                ${report.metrics && report.metrics.length > 0 ? `
                  <h3>المؤشرات الرقمية ومقاييس الجودة المسجلة:</h3>
                  <div class="metrics">
                    ${report.metrics.map(m => `
                      <div class="metric-card">
                        <h4>${m.label}</h4>
                        <p>${m.value}</p>
                      </div>
                    `).join('')}
                  </div>
                ` : ""}
              </div>
              <div class="stamp">
                <p>مُوقع ومُعتمد إلكترونياً من مركز التحكم</p>
                <p>الرمز الفيدرالي لمهندس الاتصالات الصادر: ACTIVE_NODE_OK</p>
              </div>
              <button class="no-print" onclick="window.print()" style="margin-top: 20px; padding: 10px 20px; background: #2563eb; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 14px;">اطبع أو أحفظ كـ PDF</button>
            </body>
          </html>
        `);
        pWindow.document.close();
      } else {
        alert(`تحميل التقرير: ${report.title}\nشمل مؤشرات الأداء وحجمه: ${report.fileSize}`);
      }
    }, 850);
  };

  return (
    <section className="py-16 px-4 bg-slate-900 border-b border-indigo-950" id="reports">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-indigo-950/60 border border-indigo-500/30 px-3 py-1.5 rounded-full text-indigo-400 text-sm mb-4">
            <FileText className="w-4 h-4" />
            <span>الحوكمة والتقارير الفنية المصححة</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            التقارير الهندسية الرسمية والملخصات
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            توثيق إداري وتقني يشمل قراءات الألياف الضوئية، مؤشرات استقرار Uptime، وتحاليل الحماية لغرف الخوادم المركزية ومصفوفات التخزين.
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-8 justify-center select-none" id="reports-filters">
          <button
            onClick={() => setSelectedType("all")}
            className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold cursor-pointer ${
              selectedType === "all" ? "bg-indigo-600 text-white" : "bg-slate-800 hover:bg-slate-750 text-slate-350"
            }`}
          >
            الكل
          </button>
          <button
            onClick={() => setSelectedType("monthly")}
            className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold cursor-pointer ${
              selectedType === "monthly" ? "bg-cyan-600 text-white" : "bg-slate-800 hover:bg-slate-755 text-slate-350"
            }`}
          >
            الشهرية الدورية
          </button>
          <button
            onClick={() => setSelectedType("project")}
            className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold cursor-pointer ${
              selectedType === "project" ? "bg-purple-600 text-white" : "bg-slate-800 hover:bg-slate-755 text-slate-350"
            }`}
          >
            إنجاز المشاريع
          </button>
          <button
            onClick={() => setSelectedType("maintenance")}
            className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold cursor-pointer ${
              selectedType === "maintenance" ? "bg-amber-600 text-white" : "bg-slate-800 hover:bg-slate-755 text-slate-350"
            }`}
          >
            الصيانة الوقائية
          </button>
        </div>

        {/* Listing of Reports */}
        <div className="space-y-4" id="reports-list">
          {filtered.map((report) => (
            <div
              key={report.id}
              id={`report-card-${report.id}`}
              className="bg-slate-950/40 hover:bg-slate-950 border border-slate-850 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getReportTypeColor(report.type)}`}>
                    {getReportTypeLabel(report.type)}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-slate-500">
                    <Calendar className="w-3.5 h-3.5" />
                    {report.date}
                  </span>
                </div>

                <h3 className="text-sm md:text-md font-bold text-white leading-snug">
                  {report.title}
                </h3>
                <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
                  {report.summary}
                </p>

                {/* Metrics Badge strip inside the listing! */}
                {report.metrics && report.metrics.length > 0 && (
                  <div className="flex flex-wrap gap-3 pt-2 text-[10px] md:text-xs">
                    {report.metrics.map((m, idx) => (
                      <div key={idx} className="bg-slate-900/60 border border-slate-850 rounded-lg px-2.5 py-1 flex items-center gap-1.5 font-mono">
                        <span className="text-slate-450">{m.label}:</span>
                        <span className="text-indigo-400 font-bold">{m.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Download / Generate actions */}
              <div className="shrink-0 w-full md:w-auto self-stretch md:self-auto flex items-center select-none pt-4 md:pt-0 border-t border-slate-900 md:border-none">
                <button
                  onClick={() => handleSimulatedDownload(report)}
                  className="w-full md:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 px-5 rounded-xl transition-all cursor-pointer shadow-lg shadow-indigo-650/10"
                  id={`btn-download-${report.id}`}
                  disabled={downloadingId === report.id}
                >
                  {downloadingId === report.id ? (
                    <>
                      <Clock className="w-4 h-4 animate-spin" />
                      <span>جاري تصدير PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>تنزيل ومعاينة التقرير ({report.fileSize})</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-12 text-slate-500 bg-slate-950/20 rounded-2xl border border-slate-850">
              لا توجد تقارير مدرجة تحت هذا القسم حالياً.
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
