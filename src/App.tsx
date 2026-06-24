import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import { Menu, Bell, Sun, Moon, Zap, Sparkles } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("Logic Animasi");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Synchronize HTML element class with dark mode state
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.style.backgroundColor = "#07080e";
    } else {
      root.classList.remove("dark");
      root.style.backgroundColor = "#F8FAFC";
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const notifications = [
    { id: 1, text: "🔥 Animasi 2.0 kini rilis dengan rendering prompt 5x lebih realistis!", time: "5 menit lalu" },
    { id: 2, text: "🎁 Klaim kupon diskon Pro Plan 20% kamu hari ini.", time: "1 jam lalu" },
    { id: 3, text: "💡 Naskah 'Hewan & Alam' kamu berhasil mencapai 2M views!", time: "1 hari lalu" },
  ];

  return (
    <div className={`min-h-screen font-sans flex transition-colors duration-300 ${
      theme === "dark" ? "bg-[#07080e] text-gray-100" : "bg-[#F8FAFC] text-gray-800"
    }`}>
      
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen}
        theme={theme}
      />

      {/* Main Panel Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        
        {/* Dynamic Navigation Topbar Header */}
        <header className={`sticky top-0 z-30 px-6 py-4 flex items-center justify-between border-b backdrop-blur-md transition-colors duration-300 ${
          theme === "dark" 
            ? "bg-[#07080e]/80 border-gray-900/60" 
            : "bg-[#F8FAFC]/80 border-gray-200/60"
        }`}>
          {/* Mobile hamburger menu & Page Name */}
          <div className="flex items-center gap-3">
            <button
              id="menu-toggle-btn"
              onClick={() => setSidebarOpen(true)}
              className={`lg:hidden p-2 rounded-xl border cursor-pointer transition-colors ${
                theme === "dark" 
                  ? "border-gray-800 text-white hover:bg-gray-800" 
                  : "border-gray-200 text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className={`font-extrabold text-lg tracking-tight ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
              {activeTab}
            </h2>
          </div>

          {/* Actions & Settings Controls */}
          <div className="flex items-center gap-3 relative">
            
            {/* Upgrade Plan button */}
            <button
              id="upgrade-plan-btn"
              onClick={() => setShowUpgradeModal(true)}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600 hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md shadow-orange-500/10 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 fill-white" />
              Upgrade Plan
            </button>

            {/* Dark / Light Toggle Switch button */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                theme === "dark" 
                  ? "border-gray-800 bg-[#0f1017] text-yellow-400 hover:bg-gray-800" 
                  : "border-gray-200 bg-white text-purple-600 hover:bg-gray-100 shadow-sm"
              }`}
              title={theme === "dark" ? "Mode Siang" : "Mode Malam"}
            >
              {theme === "dark" ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Notifications Button with Red Badge */}
            <div className="relative">
              <button
                id="notifications-btn"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className={`p-2.5 rounded-xl border transition-all relative cursor-pointer ${
                  theme === "dark" 
                    ? "border-gray-800 bg-[#0f1017] text-white hover:bg-gray-800" 
                    : "border-gray-200 bg-white text-gray-700 hover:bg-gray-100 shadow-sm"
                }`}
              >
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-[#07080e] animate-ping" />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-[#07080e]" />
              </button>

              {/* Notification Popover Dropdown */}
              {notificationsOpen && (
                <div className={`absolute right-0 mt-3 w-72 rounded-2xl p-4 shadow-2xl border z-50 animate-in fade-in slide-in-from-top-3 ${
                  theme === "dark" ? "bg-[#11121a] border-gray-800 text-white" : "bg-white border-gray-100 text-gray-800"
                }`}>
                  <div className="flex items-center justify-between pb-3 border-b border-gray-800/10 dark:border-gray-900/40 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-500">Pemberitahuan</span>
                    <span className="text-[10px] text-gray-400 font-semibold">3 Baru</span>
                  </div>
                  <div className="space-y-3">
                    {notifications.map((n) => (
                      <div key={n.id} className="text-xs space-y-1">
                        <p className={theme === "dark" ? "text-gray-200" : "text-gray-700"}>{n.text}</p>
                        <p className="text-[10px] text-gray-500">{n.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Initials Avatar icon */}
            <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-sm text-white shadow-md cursor-pointer border border-indigo-400/20">
              LA
            </div>
          </div>
        </header>

        {/* Primary Page Canvas Content */}
        <main className="flex-1 pb-16">
          <MainContent activeTab={activeTab} setActiveTab={setActiveTab} theme={theme} />
        </main>

        {/* Global Footer */}
        <footer className={`py-6 text-center text-[11px] border-t transition-colors duration-300 ${
          theme === "dark" ? "border-gray-900/60 text-gray-600" : "border-gray-200 text-gray-400"
        }`}>
          © {new Date().getFullYear()} Logic Studio by Logic AI • Hak Cipta Dilindungi.
        </footer>
      </div>

      {/* Upgrade Plan Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className={`max-w-md w-full rounded-3xl p-6 border text-center space-y-6 ${
            theme === "dark" ? "bg-[#11121a] border-gray-800" : "bg-white border-gray-100 shadow-2xl"
          }`}>
            <div className="w-16 h-16 rounded-full bg-yellow-500/10 flex items-center justify-center mx-auto text-yellow-500">
              <Zap className="w-8 h-8 fill-yellow-500" />
            </div>
            <div className="space-y-2">
              <h3 className={`text-xl font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                Tingkatkan Akun ke Pro Plan
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Dapatkan akses tanpa batas ke semua generator AI cerdas, unduhan video resolusi tinggi tanpa tanda air, serta kuota pembuatan cerita unlimited setiap bulannya!
              </p>
            </div>
            
            {/* Features list */}
            <div className="text-left text-xs space-y-2 bg-purple-500/5 p-4 rounded-2xl border border-purple-500/10">
              <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-purple-400" /> <span>Tanpa Batas Penggunaan Model Gemini 3.5</span></div>
              <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-purple-400" /> <span>Ekspor PDF Storyboard Berwarna Premium</span></div>
              <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-purple-400" /> <span>Akses Instan ke Template Viral Eksklusif</span></div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowUpgradeModal(false)}
                className={`flex-1 py-3 rounded-xl text-xs font-bold uppercase ${
                  theme === "dark" ? "bg-gray-800 text-gray-300 hover:bg-gray-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Mungkin Nanti
              </button>
              <button
                onClick={() => {
                  alert("Pembayaran berhasil disimulasikan! Anda sekarang terdaftar dalam Pro Plan.");
                  setShowUpgradeModal(false);
                }}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600 text-white text-xs font-bold uppercase shadow-lg shadow-orange-500/20"
              >
                Langganan Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
