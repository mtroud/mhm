/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Equipment } from "../types";
import { equipmentCategoryTranslations, statusTranslations } from "../data";
import { Cpu, Terminal, RefreshCw, Layers, CheckCircle2, AlertCircle, Wrench, Search, MapPin, Radio, Key, Play } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface EquipmentStatusProps {
  equipment: Equipment[];
}

export const EquipmentStatus: React.FC<EquipmentStatusProps> = ({ equipment }) => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedDevice, setSelectedDevice] = useState<Equipment | null>(null);
  
  // Console state
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [isPinging, setIsPinging] = useState(false);

  const categories = [
    { key: "all", label: "كافة الأجهزة" },
    { key: "network", label: "أجهزة شبكات" },
    { key: "server", label: "سيرفرات وخوادم" },
    { key: "radio", label: "راديو ولاسلكي" },
    { key: "cctv", label: "كاميرات ومراقبة" },
  ];

  const filtered = equipment.filter((eq) => {
    const matchSearch = eq.name.toLowerCase().includes(search.toLowerCase()) || 
                        eq.brand.toLowerCase().includes(search.toLowerCase()) || 
                        (eq.ipAddress && eq.ipAddress.includes(search));
    const matchCategory = activeCategory === "all" || eq.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const getStatusColor = (status: Equipment["status"]) => {
    switch (status) {
      case "active":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30";
      case "maintenance":
        return "bg-amber-500/10 text-amber-400 border border-amber-500/30";
      case "backup":
        return "bg-indigo-500/10 text-indigo-450 border border-indigo-500/30";
    }
  };

  const getStatusDot = (status: Equipment["status"]) => {
    switch (status) {
      case "active":
        return "bg-emerald-500";
      case "maintenance":
        return "bg-amber-500 animate-pulse";
      case "backup":
        return "bg-indigo-500";
    }
  };

  const runDeviceDiagnostics = async (dev: Equipment) => {
    setSelectedDevice(dev);
    setIsPinging(true);
    setConsoleLogs([
      `[CRON_JOBS]: Starting diagnostic telemetry for Node: ${dev.name}`,
      `[RESOLVER]: Mapping Address -> ${dev.ipAddress || "LAN_BROADCAST_IP"}`,
      `[SOCKET]: Initiating handshake pipeline (MTU 1500, TTL 64)...`,
    ]);

    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    await sleep(600);
    setConsoleLogs((prev) => [...prev, `[ARP]: Broadcast response resolved from Mac Address: ${Math.random().toString(16).substr(2, 12).toUpperCase().replace(/(.{2})/g, '$1:').slice(0, -1)}`]);
    
    await sleep(700);
    if (dev.status === "maintenance") {
      setConsoleLogs((prev) => [
        ...prev,
        `PING ${dev.ipAddress}: Request Timeout. packet loss 50%`,
        `[WARNING]: Packet degradation detected due to pending maintenance lifecycle.`,
        `[DIAGNOSTICS]: SUCCESS - Node is reachable but degraded.`,
      ]);
    } else {
      setConsoleLogs((prev) => [
        ...prev,
        `64 bytes from ${dev.ipAddress}: icmp_seq=1 ttl=64 time=4.12 ms`,
        `64 bytes from ${dev.ipAddress}: icmp_seq=2 ttl=64 time=3.85 ms`,
        `64 bytes from ${dev.ipAddress}: icmp_seq=3 ttl=64 time=4.01 ms`,
        `--- ${dev.ipAddress} ping statistics ---`,
        `3 packets transmitted, 3 received, 0% packet loss, time 2004ms`,
        `rtt min/avg/max/mdev = 3.85/3.99/4.12/0.11 ms`,
        `[DIAGNOSTICS]: SUCCESS - System status is stable and optimized.`,
      ]);
    }
    setIsPinging(false);
  };

  return (
    <section className="py-16 px-4 bg-slate-900 border-b border-indigo-950" id="equipment">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-indigo-950/60 border border-indigo-500/30 px-3 py-1.5 rounded-full text-indigo-400 text-sm mb-4">
            <Cpu className="w-4 h-4" />
            <span>البنية التحتية والأنظمة الفعالة</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            تكامل الأجهزة والأنظمة المدارة
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            متابعة دقيقة للأجهزة والمنظومات النشطة تحت إشرافي الشخصي، مع إمكانية التحقق الإجرائي الفوري واختبار جودة الربط (Ping).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main List Column */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Search & Filter bar combined */}
            <div className="flex flex-col md:flex-row gap-3 bg-slate-950/50 p-4 rounded-2xl border border-slate-800">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-3 text-slate-500 w-4 h-4" />
                <input
                  type="text"
                  placeholder="ابحث عن جهاز، براند، أو عنوان IP..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-900 pl-4 pr-9 py-2 rounded-xl text-slate-200 placeholder-slate-550 border border-slate-800 text-xs focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setActiveCategory(cat.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 cursor-pointer ${
                      activeCategory === cat.key
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Devices Grid List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((dev) => (
                <div
                  key={dev.id}
                  id={`device-card-${dev.id}`}
                  className="bg-slate-950/40 hover:bg-slate-950 border border-slate-850 hover:border-slate-800 p-4 rounded-2xl flex items-start gap-4 transition-all duration-200 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-800 shrink-0 select-none">
                    <Radio className="w-5 h-5 text-indigo-400 group-hover:text-cyan-400 transition-colors" />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] text-slate-400 font-mono">
                        {dev.brand} · {dev.model}
                      </span>
                      <span className={`flex items-center gap-1.5 text-[9px] font-semibold px-2 py-0.5 rounded-full ${getStatusColor(dev.status)}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${getStatusDot(dev.status)}`}></span>
                        <span>{statusTranslations[dev.status]}</span>
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white tracking-tight">{dev.name}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      {dev.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-2 text-[10px] text-slate-400">
                      {dev.ipAddress && (
                        <span className="bg-slate-900 px-2 py-0.5 rounded font-mono text-cyan-400 border border-slate-850">
                          IP: {dev.ipAddress}
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-[10px]">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        {dev.location}
                      </span>
                    </div>

                    <button
                      onClick={() => runDeviceDiagnostics(dev)}
                      className="mt-3 w-full flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-850 text-indigo-400 hover:text-cyan-400 border border-slate-850 py-1.5 rounded-lg text-[11px] font-mono cursor-pointer transition-all"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Ping Diagnostics_</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-12 text-slate-500 bg-slate-950/20 rounded-2xl border border-slate-850">
                لم يتم العثور على أجهزة تطابق الفرز.
              </div>
            )}
          </div>

          {/* Diagnostics Terminal Card */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl h-[420px] flex flex-col justify-between" id="diagnostics-terminal">
            {/* Terminal Header */}
            <div className="bg-slate-900/60 p-3 border-b border-slate-800 flex items-center justify-between select-none shrink-0">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5 pr-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500 inline-block"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500 inline-block"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 inline-block"></span>
                </div>
                <span className="text-[10px] md:text-xs font-mono text-slate-400">root@rifai-network: ~</span>
              </div>
              <span className="text-[9px] font-mono bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-800/40">
                PROMPT_MODE
              </span>
            </div>

            {/* Terminal Screen Body */}
            <div className="p-4 bg-slate-950 font-mono text-[11px] md:text-xs text-emerald-450 space-y-2.5 overflow-y-auto flex-1 select-text">
              {selectedDevice ? (
                <div className="space-y-2">
                  <div className="text-slate-400">
                    $ ping -c 3 {selectedDevice.ipAddress || selectedDevice.name}
                  </div>
                  {consoleLogs.map((log, idx) => (
                    <div
                      key={idx}
                      className={
                        log.startsWith("[WARNING]")
                          ? "text-rose-400"
                          : log.startsWith("[DIAGNOSTICS] SUCCESS")
                          ? "text-cyan-400 font-bold"
                          : log.startsWith("[CRON_JOBS]")
                          ? "text-indigo-400"
                          : "text-slate-350"
                      }
                    >
                      {log}
                    </div>
                  ))}
                  {isPinging && (
                    <div className="flex items-center gap-2 text-cyan-400">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending ICMP ping requests to router switches...</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-10 space-y-3">
                  <Terminal className="w-10 h-10 text-slate-700 stroke-[1.5]" />
                  <p className="max-w-[200px] text-[11px] leading-relaxed">
                    من فضلك اختر أحد الأجهزة الفعالة واضغط على زر <span className="text-indigo-400">Diagnostics</span> لإرسال نبض فحص الشبكة وعرض النتيجة بشكل فوري.
                  </p>
                </div>
              )}
            </div>

            {/* Terminal Footer */}
            <div className="bg-slate-900 border-t border-slate-800 p-3 text-[10px] text-slate-400 flex items-center justify-between shrink-0 select-none">
              <span className="font-mono text-cyan-400 text-[9px]">CONNECTION: SLA 99.98%</span>
              <span className="text-[9px]">المنفذ الافتراضي للشبكة: 3000</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
