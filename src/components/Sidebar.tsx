import React from "react";
import { 
  Home, 
  Lightbulb, 
  BookOpen, 
  GraduationCap, 
  Video, 
  Tv2, 
  UserSquare, 
  Mic, 
  Music, 
  Columns, 
  Flame, 
  FolderHeart, 
  LogOut, 
  X,
  Sparkles,
  Zap
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  theme: "dark" | "light";
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  sidebarOpen, 
  setSidebarOpen,
  theme 
}: SidebarProps) {

  const menuSections = [
    {
      title: "DASHBOARD",
      items: [
        { id: "Beranda", label: "Beranda", icon: Home },
      ]
    },
    {
      title: "MENU UTAMA",
      items: [
        { id: "Logic Ide", label: "Logic Ide", icon: Lightbulb },
        { id: "Logic Cerita", label: "Logic Cerita", icon: BookOpen },
        { id: "Logic Modul Ajar", label: "Logic Modul Ajar", icon: GraduationCap },
        { id: "Logic Animasi", label: "Logic Animasi", icon: Video, activeGlow: true },
      ]
    },
    {
      title: "MODE PRODUKSI",
      items: [
        { id: "Logic I2V", label: "Logic I2V", icon: Tv2, badge: "Baru", isHot: true },
        { id: "Logic VTO", label: "Logic VTO", icon: UserSquare, badge: "Baru", isHot: true },
        { id: "Voice Over AI", label: "Voice Over AI", icon: Mic },
        { id: "AI Soundtrack", label: "AI Soundtrack", icon: Music },
      ]
    },
    {
      title: "EKOSISTEM",
      items: [
        { id: "Storyboard Affiliate", label: "Storyboard Affiliate", icon: Columns },
        { id: "Template Viral", label: "Template Viral", icon: Flame },
        { id: "Prompt Library", label: "Prompt Library", icon: FolderHeart },
      ]
    }
  ];

  const sidebarBg = theme === "dark" ? "bg-[#0c0d14] border-r border-gray-900" : "bg-white border-r border-gray-200";
  const sectionTitleColor = theme === "dark" ? "text-gray-500" : "text-gray-400";
  const itemDefaultColor = theme === "dark" ? "text-gray-400 hover:text-white hover:bg-gray-800/50" : "text-gray-600 hover:text-purple-600 hover:bg-purple-50";

  return (
    <>
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="sidebar"
        className={`fixed inset-y-0 left-0 z-40 w-64 flex flex-col justify-between transition-transform duration-300 transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } ${sidebarBg}`}
      >
        <div className="flex flex-col flex-1 overflow-y-auto">
          {/* Header & Logo */}
          <div className="p-6 flex items-center justify-between border-b border-gray-800/10 dark:border-gray-900/40">
            <div className="flex items-center gap-3">
              {/* Futuristic Neon Logo Icon */}
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 glow-purple overflow-hidden">
                <div className="absolute inset-0.5 bg-[#0d0e15] rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
                </div>
              </div>
              <div>
                <h1 className={`font-extrabold text-lg tracking-tight ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                  Logic Studio
                </h1>
                <p className="text-[10px] text-purple-500 font-bold uppercase tracking-wider flex items-center gap-1">
                  Content Generator <span className="text-[8px] text-gray-400 font-normal">by Logic AI</span>
                </p>
              </div>
            </div>
            {/* Close Mobile Sidebar button */}
            <button 
              id="close-sidebar-btn"
              className="lg:hidden p-1 rounded-md text-gray-400 hover:text-white hover:bg-gray-800"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 px-4 py-6 space-y-7">
            {menuSections.map((section) => (
              <div key={section.title} className="space-y-1.5">
                <p className={`px-3 text-[11px] font-bold tracking-widest ${sectionTitleColor}`}>
                  {section.title}
                </p>
                <div className="space-y-0.5">
                  {section.items.map((item) => {
                    const isActive = activeTab === item.id;
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.id}
                        id={`menu-item-${item.id.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => {
                          setActiveTab(item.id);
                          setSidebarOpen(false); // Close on mobile click
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                          isActive
                            ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/20"
                            : itemDefaultColor
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4.5 h-4.5 ${isActive ? "text-white" : "text-gray-400 group-hover:text-white"}`} />
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[9px] font-bold rounded-full uppercase tracking-wider ${
                            item.isHot 
                              ? "bg-red-500/20 text-red-400 border border-red-500/30" 
                              : "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                          }`}>
                            {item.badge}
                            {item.isHot && <Flame className="w-2.5 h-2.5 fill-red-400 animate-bounce" />}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Footer / Account Profile */}
        <div className="p-4 border-t border-gray-800/10 dark:border-gray-900/40">
          <div className={`p-3 rounded-2xl flex items-center justify-between ${
            theme === "dark" ? "bg-gray-900/40" : "bg-gray-50"
          }`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white shadow-inner shadow-black/40">
                M
              </div>
              <div className="overflow-hidden">
                <p className={`text-xs font-bold truncate ${theme === "dark" ? "text-white" : "text-gray-800"}`}>
                  Member Logic AI
                </p>
                <p className="text-[10px] text-yellow-500 font-semibold flex items-center gap-0.5">
                  <Zap className="w-3 h-3 fill-yellow-500 text-yellow-500" /> Pro Plan
                </p>
              </div>
            </div>
          </div>
          <button
            id="logout-btn"
            onClick={() => alert("Sampai jumpa kembali! Sesi Anda akan berakhir.")}
            className={`mt-3 w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors ${
              theme === "dark"
                ? "border-red-500/20 text-red-400 hover:bg-red-500/10 bg-red-500/5"
                : "border-red-200 text-red-600 hover:bg-red-50 bg-red-50/30"
            }`}
          >
            <LogOut className="w-3.5 h-3.5" />
            Keluar Akun
          </button>
        </div>
      </aside>
    </>
  );
}
