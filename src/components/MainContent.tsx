import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  HelpCircle, 
  Plus, 
  Minus, 
  Video, 
  FileDown, 
  Compass, 
  Copy, 
  Check, 
  ChevronDown, 
  Trash2, 
  FolderHeart,
  Volume2,
  Tv,
  ArrowRight,
  Eye,
  Edit2,
  Save,
  Clock,
  Play,
  Pause,
  RefreshCw,
  VolumeX
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { StoryData, InspirationItem, ViralIdea } from "../types";
import { exportStoryToPDF } from "../utils/pdfGenerator";

interface MainContentProps {
  activeTab: string;
  setActiveTab?: (tab: string) => void;
  theme: "dark" | "light";
}

const INSPIRATIONS: InspirationItem[] = [
  {
    id: "insp-1",
    title: "Fakta Unik Dunia",
    views: "4.8M views",
    image: "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=400&auto=format&fit=crop",
    topic: "Kebenaran mencengangkan tentang makhluk laut dalam yang memancarkan cahaya sendiri",
    theme: "Fakta unik",
    visualStyle: "Gaya Visual 3D Realistis / Sinematik"
  },
  {
    id: "insp-2",
    title: "Sejarah Kuno",
    views: "3.5M views",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=400&auto=format&fit=crop",
    topic: "Detik-detik keruntuhan kota legendaris Pompeii akibat letusan dahsyat gunung Vesuvius",
    theme: "Sejarah",
    visualStyle: "Gaya Disney (Dongeng / Halus)"
  },
  {
    id: "insp-3",
    title: "Edukasi & Sains",
    views: "2.9M views",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400&auto=format&fit=crop",
    topic: "Bagaimana teori relativitas Einstein menjelaskan perjalanan waktu melintasi galaksi",
    theme: "Edukasi",
    visualStyle: "Gaya Visual 3D Realistis / Sinematik"
  },
  {
    id: "insp-4",
    title: "Motivasi Hidup",
    views: "5.1M views",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=400&auto=format&fit=crop",
    topic: "Rahasia ketangguhan mental tokoh dunia yang bangkit dari kegagalan terdalam mereka",
    theme: "Motivasi",
    visualStyle: "Gaya 3D / Gaya Permainan yang Distilisasi"
  },
  {
    id: "insp-5",
    title: "Cerita Menarik",
    views: "1.2M views",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=400&auto=format&fit=crop",
    topic: "Kisah rahasia seorang penjaga mercusuar tua yang menemukan pesan misterius dalam botol",
    theme: "Cerita",
    visualStyle: "Kartun 2D / Animasi Datar"
  },
  {
    id: "insp-6",
    title: "Cerita Legenda",
    views: "2.2M views",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&auto=format&fit=crop",
    topic: "Legenda pedang Excalibur dan takdir agung Raja Arthur yang tersembunyi",
    theme: "Cerita legenda",
    visualStyle: "Gaya Visual 3D Realistis / Sinematik"
  },
  {
    id: "insp-7",
    title: "Cerita Anak",
    views: "4.0M views",
    image: "https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?q=80&w=400&auto=format&fit=crop",
    topic: "Petualangan Kiko si kelinci pemberani mencari wortel emas di hutan ajaib",
    theme: "Cerita anak",
    visualStyle: "Gaya Anime"
  },
  {
    id: "insp-8",
    title: "Cerita Rakyat",
    views: "2.7M views",
    image: "https://images.unsplash.com/photo-1543728069-a3f9e65741e4?q=80&w=400&auto=format&fit=crop",
    topic: "Kisah ketulusan Danau Toba dan rahasia kuno yang melahirkan keindahan abadi",
    theme: "Cerita rakyat",
    visualStyle: "Gaya Disney (Dongeng / Halus)"
  },
  {
    id: "insp-9",
    title: "Cerita Horor",
    views: "6.3M views",
    image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=400&auto=format&fit=crop",
    topic: "Kejadian aneh di dalam rumah tua tak berpenghuni di lereng gunung berkabut",
    theme: "Horor",
    visualStyle: "Gaya 3D Lembut / Kenyal"
  },
  {
    id: "insp-10",
    title: "Promosi Sekolah",
    views: "950K views",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=400&auto=format&fit=crop",
    topic: "Kenapa sekolah kami menjadi tempat terbaik untuk mengasah bakat dan kreativitasmu",
    theme: "Promosi sekolah",
    visualStyle: "Animasi Grafis Gerak / Infografis"
  },
  {
    id: "insp-11",
    title: "Berita Trending",
    views: "3.8M views",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=400&auto=format&fit=crop",
    topic: "Heboh penemuan energi alternatif baru ramah lingkungan yang mengejutkan dunia",
    theme: "Berita trending",
    visualStyle: "Gaya Visual 3D Realistis / Sinematik"
  }
];

const RANDOM_TOPICS_BY_THEME: Record<string, string[]> = {
  "Fakta unik": [
    "3 Hewan transparan di dasar samudra yang memiliki kemampuan regenerasi organ ekstrem",
    "Kenapa manusia tidak bisa berjalan lurus jika mata mereka ditutup rapat",
    "Rahasia dibalik hujan berlian yang terjadi secara nyata di planet Neptunus",
    "Fakta mencengangkan tentang semut pemotong daun yang bertani jamur sebelum manusia ada",
    "Sejarah tersembunyi rasa manis madu murni yang tidak pernah bisa membusuk selama ribuan tahun",
    "5 Tempat paling terlarang di dunia yang dijaga ketat oleh militer bersenjata",
    "Alasan ilmiah kenapa kucing selalu mendarat menggunakan kakinya",
    "Misteri suara dengungan 'The Hum' yang terdengar di berbagai belahan dunia",
    "Fakta mengejutkan tentang otak kita saat mengalami mimpi buruk",
    "Benda paling mematikan di alam semesta yang bisa melenyapkan Bumi seketika"
  ],
  "Sejarah": [
    "Misteri hilangnya suku Maya kuno di puncak kejayaan peradaban mereka",
    "Kisah taktik perang jenius kapal kura-kura Laksamana Yi Sun-shin",
    "Rahasia konstruksi Borobudur: Cara nenek moyang menyusun batu tanpa semen setetes pun",
    "Detik-detik kegagalan invasi Mongol ke tanah Jawa akibat kecerdikan Raden Wijaya",
    "Kehidupan sehari-hari ksatria Samurai pada masa feodal Jepang abad ke-16",
    "Kisah hidup samurai terakhir Jepang yang berjuang mempertahankan tradisinya",
    "Bagaimana Kekaisaran Romawi hancur hanya dalam waktu satu malam saja"
  ],
  "Edukasi": [
    "Bagaimana komputer kuantum akan memecahkan enkripsi terkuat dunia dalam hitungan detik",
    "Cara kerja otak menyimpan memori jangka panjang saat kita tertidur lelap",
    "Mengapa air laut asin sedangkan air hujan tawar? Penjelasan sains sederhana",
    "Teori Efek Kupu-kupu (Butterfly Effect): Bagaimana keputusan kecil mengubah sejarah",
    "Fisika dibalik pembentukan aurora indah di belahan bumi utara dan selatan"
  ],
  "Motivasi": [
    "Aturan 5 Detik untuk melawan rasa malas menunda pekerjaan penting",
    "Bagaimana J.K. Rowling bangkit dari kemiskinan setelah ditolak 12 penerbit buku",
    "Seni Stoikisme: Cara tetap tenang menghadapi hinaan dan tekanan hidup",
    "Mengapa kegagalan adalah bahan bakar utama kesuksesan jangka panjang",
    "Filosofi Kaizen Jepang: Rahasia sukses lewat perbaikan kecil 1% setiap hari"
  ],
  "Cerita": [
    "Kisah sebuah jam saku antik yang bisa menghentikan waktu selama satu menit setiap hari",
    "Petualangan astronot terakhir yang tertinggal sendirian di stasiun luar angkasa",
    "Misteri perpustakaan bawah tanah yang menyimpan buku takdir setiap manusia",
    "Pertemuan tak terduga antara pelukis jalanan buta dengan malaikat tanpa sayap",
    "Kisah persahabatan hangat antara robot pembersih sampah dengan seekor kucing liar"
  ],
  "Cerita legenda": [
    "Legenda asal-usul Burung Cenderawasih yang dikenal sebagai burung surga",
    "Kisah misterius dibalik terbentuknya kawah Gunung Tangkuban Perahu",
    "Legenda putri naga dan asal mula terbentuknya Pulau Komodo yang mistis",
    "Misteri Nyi Roro Kidul dan legenda istana megah di dasar Pantai Selatan Jawa",
    "Kisah kesaktian Patih Gajah Mada dan sumpah palapa yang menyatukan Nusantara"
  ],
  "Cerita anak": [
    "Petualangan Milo si anak kucing penakut yang ingin menangkap bintang jatuh",
    "Kisah kura-kura kecil bernama Toti yang bisa berenang secepat lumba-lumba",
    "Persahabatan rahasia antara peri bunga dengan lebah madu yang usil",
    "Petualangan seru ke pulau permen bersama kelinci ajaib penyuka cokelat",
    "Rahasia pohon apel emas yang bisa mengabulkan permintaan anak yang jujur"
  ],
  "Cerita rakyat": [
    "Kisah kecerdikan Si Kancil mengelabui buaya-buaya lapar di sungai",
    "Legenda kesetiaan Malin Kundang yang durhaka dan kutukan batu abadi",
    "Kisah perjuangan Timun Mas melarikan diri dari kejaran raksasa jahat",
    "Legenda cinta tragis Roro Jonggrang dan pembangunan seribu candi Prambanan",
    "Kisah kepahlawanan Lutung Kasarung menyelamatkan Putri Purbasari dari pengasingan"
  ],
  "Horor": [
    "Misteri siulan di malam hari yang terdengar dari dalam hutan bambu keramat",
    "Kisah nyata dibalik desas-desus rumah tua berhantu peninggalan zaman kolonial",
    "Teror lukisan kuno bermata merah yang selalu menatap siapa saja di ruang tamu",
    "Misteri ketukan pintu misterius di sepertiga malam saat hujan badai melanda",
    "Kisah pendakian mistis gunung berkabut yang jalurnya terus berputar tanpa ujung"
  ],
  "Promosi sekolah": [
    "Fasilitas laboratorium AI canggih di sekolah kami untuk mencetak talenta masa depan",
    "Kisah sukses alumni sekolah kami yang kini kuliah di kampus impian luar negeri",
    "Kenapa ekstrakurikuler robotik sekolah kami selalu memenangkan kompetisi nasional",
    "Gaya belajar seru di sekolah kami: Tanpa stres, fokus kreativitas & inovasi nyata",
    "Kunjungan virtual ke perpustakaan digital modern terlengkap milik sekolah kami"
  ],
  "Berita trending": [
    "Terobosan teknologi panel surya transparan yang bisa dipasang di kaca jendela rumah",
    "Heboh penemuan spesies dinosaurus bersayap baru di pedalaman hutan tropis",
    "Bagaimana kecerdasan buatan (AI) kini bisa menerjemahkan bahasa lumba-lumba",
    "Fenomena alam langka: Gerhana matahari cincin ganda yang diprediksi terjadi tahun ini",
    "Heboh tren gaya hidup minimalis generasi muda yang memilih tinggal di rumah kontainer"
  ]
};

export default function MainContent({ activeTab, setActiveTab, theme }: MainContentProps) {
  // Form State
  const [tema, setTema] = useState("Fakta unik");
  const [topik, setTopik] = useState("");
  const [gayaVisual, setGayaVisual] = useState("Gaya Visual 3D Realistis / Sinematik");
  const [customGayaVisual, setCustomGayaVisual] = useState("");
  const [jumlahScene, setJumlahScene] = useState(5);
  const [karakterKonsisten, setKarakterKonsisten] = useState("Tidak");
  const [charNama, setCharNama] = useState("");
  const [charGenderUsia, setCharGenderUsia] = useState("");
  const [charRambutWajah, setCharRambutWajah] = useState("");
  const [charPakaianAksesoris, setCharPakaianAksesoris] = useState("");
  const [durasiScene, setDurasiScene] = useState("5s");
  const [rasioVideo, setRasioVideo] = useState("9:16");

  // Logic Ide States
  const [niche, setNiche] = useState("Teknologi & Gadget");
  const [customNiche, setCustomNiche] = useState("");
  const [audience, setAudience] = useState("Gen Z / Anak Muda");
  const [tone, setTone] = useState("Dramatis & Penasaran");
  const [loadingIde, setLoadingIde] = useState(false);
  const [generatedIdeas, setGeneratedIdeas] = useState<any[] | null>(null);

  // App logical state
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [generatedStory, setGeneratedStory] = useState<StoryData | null>(null);
  const [history, setHistory] = useState<StoryData[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingSceneIdx, setEditingSceneIdx] = useState<number | null>(null);
  const [editVoiceover, setEditVoiceover] = useState("");
  const [editPrompt, setEditPrompt] = useState("");

  // Visual Animation Preview States
  const [isPlayingPreview, setIsPlayingPreview] = useState<Record<number, boolean>>({});
  const [sceneSeeds, setSceneSeeds] = useState<Record<number, number>>({});
  const [isMuted, setIsMuted] = useState(true);
  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});

  // Safely speak the Indonesian text using SpeechSynthesis
  const handleSpeakVoiceover = (text: string, force = false) => {
    if (isMuted && !force) return;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "id-ID";
        
        // Try to find Indonesian voice
        const voices = window.speechSynthesis.getVoices();
        const idVoice = voices.find((v) => v.lang.startsWith("id") || v.lang === "id-ID");
        if (idVoice) {
          utterance.voice = idVoice;
        }
        utterance.rate = 0.95; // Slower for clear narration
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.warn("Speech synthesis error:", e);
      }
    }
  };

  const handleStopSpeaking = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      handleStopSpeaking();
    };
  }, []);

  // Handle setting a random creative inspiration topic based on current selected theme
  const handleRandomInspiration = () => {
    const list = RANDOM_TOPICS_BY_THEME[tema] || RANDOM_TOPICS_BY_THEME["Fakta unik"];
    let randomIndex = Math.floor(Math.random() * list.length);
    let selected = list[randomIndex];
    
    // Attempt to pick a different one if it's the same as the current topic
    if (selected === topik && list.length > 1) {
      randomIndex = (randomIndex + 1) % list.length;
      selected = list[randomIndex];
    }
    setTopik(selected);
  };

  // Load history on mount
  useEffect(() => {
    const saved = localStorage.getItem("logic_studio_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Cycle loading messages
  useEffect(() => {
    let interval: any;
    if (loading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev < 3 ? prev + 1 : 0));
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const loadingMessages = [
    "Menganalisis topik dan merancang plot cerita...",
    "Menyusun naskah suara yang dramatis & retensi tinggi...",
    "Menulis prompt visual 3D/Cinematic yang konsisten...",
    "Menyelaraskan efek suara dan rekomendasi pergerakan kamera..."
  ];

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!topik.trim()) {
      alert("Silakan masukkan topik utama konten Anda terlebih dahulu!");
      return;
    }

    setLoading(true);
    setGeneratedStory(null);

    try {
      const finalVisualStyle = gayaVisual === "Isi Sendiri (Ketik)" ? (customGayaVisual.trim() || "Kustom") : gayaVisual;
      const finalConsistentCharacter = karakterKonsisten === "Ya"
        ? `Ya (Nama: ${charNama.trim() || "Karakter Utama"}, Gender/Usia: ${charGenderUsia.trim() || "Sesuai cerita"}, Gaya Rambut & Wajah: ${charRambutWajah.trim() || "Sesuai cerita"}, Pakaian/Aksesoris: ${charPakaianAksesoris.trim() || "Sesuai cerita"})`
        : "Tidak";

      const response = await fetch("/api/generate-story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          theme: tema,
          topic: topik,
          visualStyle: finalVisualStyle,
          sceneCount: jumlahScene,
          consistentCharacter: finalConsistentCharacter,
          sceneDuration: durasiScene,
          videoRatio: rasioVideo,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal menghubungi server AI. Silakan coba lagi.");
      }

      const data = await response.json();
      const newStory: StoryData = {
        ...data,
        id: "story-" + Date.now(),
        theme: tema,
        topic: topik,
        visualStyle: finalVisualStyle,
        consistentCharacter: finalConsistentCharacter,
        sceneDuration: durasiScene,
        videoRatio: rasioVideo,
        createdAt: new Date().toISOString(),
      };

      setGeneratedStory(newStory);
      
      // Update local storage history
      const updatedHistory = [newStory, ...history].slice(0, 10);
      setHistory(updatedHistory);
      localStorage.setItem("logic_studio_history", JSON.stringify(updatedHistory));

    } catch (err: any) {
      alert(err.message || "Terjadi kesalahan. Silakan coba beberapa saat lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateIde = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingIde(true);
    setGeneratedIdeas(null);

    const targetNiche = customNiche.trim() ? customNiche : niche;

    try {
      const response = await fetch("/api/generate-idea", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          niche: targetNiche,
          audience: audience,
          tone: tone,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal menghubungi server AI. Silakan coba lagi.");
      }

      const data = await response.json();
      if (data && data.ideas) {
        setGeneratedIdeas(data.ideas);
      } else {
        throw new Error("Format respons tidak valid.");
      }
    } catch (err: any) {
      alert(err.message || "Terjadi kesalahan saat memformulasikan ide.");
    } finally {
      setLoadingIde(false);
    }
  };

  const handleRandomInspirasi = () => {
    const themes = [
      "Fakta unik",
      "Sejarah",
      "Edukasi",
      "Motivasi",
      "Cerita",
      "Cerita legenda",
      "Cerita anak",
      "Cerita rakyat",
      "Horor",
      "Promosi sekolah",
      "Berita trending",
      "Lain lain"
    ];
    const randomTheme = themes[Math.floor(Math.random() * themes.length)];
    setTema(randomTheme);

    const list = RANDOM_TOPICS_BY_THEME[randomTheme] || RANDOM_TOPICS_BY_THEME["Fakta unik"];
    const randomIndex = Math.floor(Math.random() * list.length);
    setTopik(list[randomIndex]);
  };

  const handleSelectInspiration = (item: InspirationItem) => {
    setTopik(item.topic);
    setTema(item.theme);
    setGayaVisual(item.visualStyle);
    // Smooth scroll to form
    const formElement = document.getElementById("creation-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleEditScene = (index: number) => {
    if (!generatedStory) return;
    setEditingSceneIdx(index);
    setEditVoiceover(generatedStory.scenes[index].voiceoverText);
    setEditPrompt(generatedStory.scenes[index].visualPrompt);
  };

  const handleSaveScene = (index: number) => {
    if (!generatedStory) return;
    const updatedScenes = [...generatedStory.scenes];
    updatedScenes[index] = {
      ...updatedScenes[index],
      voiceoverText: editVoiceover,
      visualPrompt: editPrompt
    };

    const updatedStory = {
      ...generatedStory,
      scenes: updatedScenes
    };
    setGeneratedStory(updatedStory);
    setEditingSceneIdx(null);

    // Update in history as well
    const updatedHistory = history.map((h) => h.id === generatedStory.id ? updatedStory : h);
    setHistory(updatedHistory);
    localStorage.setItem("logic_studio_history", JSON.stringify(updatedHistory));
  };

  const handleDeleteHistory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    localStorage.setItem("logic_studio_history", JSON.stringify(updated));
    if (generatedStory?.id === id) {
      setGeneratedStory(null);
    }
  };

  // Rendering Logic Ide beautifully
  if (activeTab === "Logic Ide") {
    return (
      <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
        {/* HERO BANNER SECTION */}
        <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#121835] to-[#0a0d20] border border-blue-900/30 dark:border-blue-500/20 p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          {/* Abstract Background Glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-10 w-60 h-60 bg-purple-600/10 rounded-full blur-[60px]" />

          <div className="flex-1 space-y-4 z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-blue-600/20 text-blue-300 border border-blue-500/30 uppercase tracking-wider">
              <span>💡</span> Brainstorming Pintar
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight">
              Logic Ide <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 text-glow">
                Formula Rahasia Konten FYP
              </span>
            </h1>
            <p className="text-sm text-gray-300 max-w-lg leading-relaxed">
              Tentukan topik umum, target penonton, dan tone penyampaian. AI kami akan merumuskan 3 pemicu viral instan lengkap dengan trik retensi video.
            </p>
          </div>

          <div className="relative z-10 w-44 h-44 flex items-center justify-center">
            <div className="absolute inset-0 bg-purple-500/10 rounded-full blur-2xl animate-pulse" />
            <motion.div 
              animate={{ 
                y: [0, -6, 0],
                rotate: [0, -1, 0]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-36 h-36 rounded-2xl border border-blue-500/40 bg-gradient-to-tr from-blue-950/40 to-indigo-900/40 backdrop-blur-sm flex items-center justify-center shadow-lg"
            >
              <div className="w-24 h-24 rounded-full border border-blue-500/20 flex items-center justify-center relative">
                <Compass className="w-10 h-10 text-blue-400 animate-spin" style={{ animationDuration: "20s" }} />
              </div>
            </motion.div>
          </div>
        </section>

        {/* INPUT FORM FOR BRAINSTORM */}
        <section className={`rounded-3xl p-6 md:p-8 transition-all ${
          theme === "dark" 
            ? "bg-[#11121a] border border-gray-900/80 shadow-2xl" 
            : "bg-white border border-gray-100 shadow-xl shadow-gray-200/50"
        }`}>
          <form onSubmit={handleGenerateIde} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Niche select */}
              <div className="space-y-2 relative">
                <label className={`text-xs font-bold uppercase tracking-wider ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                  Niche / Bidang Utama
                </label>
                <div className="relative">
                  <select
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className={`w-full appearance-none rounded-xl px-4 py-3.5 pr-10 text-sm font-medium transition-all focus:ring-2 focus:ring-blue-500 cursor-pointer ${
                      theme === "dark" 
                        ? "bg-[#171822] border border-gray-800 text-white" 
                        : "bg-gray-50 border border-gray-200 text-gray-800"
                    }`}
                  >
                    <option value="Teknologi & Gadget">Teknologi & Gadget</option>
                    <option value="Kuliner & Resep Makanan">Kuliner & Resep Makanan</option>
                    <option value="Sejarah & Misteri Dunia">Sejarah & Misteri Dunia</option>
                    <option value="Bisnis & Keuangan Kreatif">Bisnis & Keuangan Kreatif</option>
                    <option value="Kesehatan, Diet & Kebugaran">Kesehatan, Diet & Kebugaran</option>
                    <option value="Motivasi, Karir & Self-Improvement">Motivasi, Karir & Self-Improvement</option>
                    <option value="Komedi & Parodi Lucu">Komedi & Parodi Lucu</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>

              {/* Target Audience */}
              <div className="space-y-2 relative">
                <label className={`text-xs font-bold uppercase tracking-wider ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                  Target Audiens
                </label>
                <div className="relative">
                  <select
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                    className={`w-full appearance-none rounded-xl px-4 py-3.5 pr-10 text-sm font-medium transition-all focus:ring-2 focus:ring-blue-500 cursor-pointer ${
                      theme === "dark" 
                        ? "bg-[#171822] border border-gray-800 text-white" 
                        : "bg-gray-50 border border-gray-200 text-gray-800"
                    }`}
                  >
                    <option value="Gen Z / Anak Muda">Gen Z / Anak Muda</option>
                    <option value="Pekerja Kantoran / Profesional">Pekerja Kantoran / Profesional</option>
                    <option value="Ibu Rumah Tangga & Orang Tua">Ibu Rumah Tangga & Orang Tua</option>
                    <option value="Mahasiswa / Pelajar">Mahasiswa / Pelajar</option>
                    <option value="Semua Kalangan / Publik">Semua Kalangan / Publik</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>

              {/* Nada / Tone */}
              <div className="space-y-2 relative">
                <label className={`text-xs font-bold uppercase tracking-wider ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                  Nada / Tone Pembawaan
                </label>
                <div className="relative">
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className={`w-full appearance-none rounded-xl px-4 py-3.5 pr-10 text-sm font-medium transition-all focus:ring-2 focus:ring-blue-500 cursor-pointer ${
                      theme === "dark" 
                        ? "bg-[#171822] border border-gray-800 text-white" 
                        : "bg-gray-50 border border-gray-200 text-gray-800"
                    }`}
                  >
                    <option value="Dramatis & Penasaran">Dramatis & Penasaran (Suspense)</option>
                    <option value="Humor & Santai">Humor & Santai (Casual)</option>
                    <option value="Inspiratif & Emosional">Inspiratif & Emosional</option>
                    <option value="Edukasi & Informatif">Edukasi & Informatif</option>
                    <option value="Kontroversial & Serius">Kontroversial & Serius</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>

              {/* Custom Niche input */}
              <div className="md:col-span-3 space-y-2">
                <label className={`text-xs font-bold uppercase tracking-wider ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                  Atau Ketik Niche/Topik Lebih Spesifik (Opsional)
                </label>
                <input
                  type="text"
                  value={customNiche}
                  onChange={(e) => setCustomNiche(e.target.value)}
                  placeholder="Contoh: Resep masakan anak kos murah, atau review gadget di bawah 2 juta..."
                  className={`w-full rounded-xl px-4 py-3.5 text-sm transition-all focus:ring-2 focus:ring-blue-500 ${
                    theme === "dark" 
                      ? "bg-[#171822] border border-gray-800 text-white placeholder-gray-600" 
                      : "bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400"
                  }`}
                />
              </div>

            </div>

            {/* Action Buttons */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={loadingIde}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white font-extrabold text-sm py-3.5 px-8 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-yellow-300" />
                Dapatkan 3 Formula Ide Viral
              </button>
            </div>
          </form>
        </section>

        {/* LOADING STATE IDE */}
        <AnimatePresence>
          {loadingIde && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`rounded-3xl p-8 text-center flex flex-col items-center justify-center space-y-6 ${
                theme === "dark" ? "bg-[#11121a]/90 border border-blue-500/10" : "bg-white shadow-xl shadow-blue-500/5"
              }`}
            >
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 rounded-full border-4 border-blue-500/10" />
                <div className="absolute inset-0 rounded-full border-4 border-t-blue-500 border-r-indigo-500 animate-spin" />
                <div className="absolute inset-4 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <Compass className="w-6 h-6 text-blue-400 animate-pulse" />
                </div>
              </div>
              <div className="space-y-2 max-w-md">
                <h3 className={`text-lg font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                  Memformulasikan Ide FYP
                </h3>
                <p className="text-sm text-blue-400 font-medium animate-pulse">
                  Menganalisis retensi psikologis audiens dan menyusun hook terbaik...
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* RESULTS FOR IDE */}
        <AnimatePresence>
          {generatedIdeas && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className={`text-lg font-extrabold flex items-center gap-2 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                  🚀 3 Formula Ide Viral Berhasil Dirumuskan
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {generatedIdeas.map((idea, index) => (
                  <div
                    key={index}
                    className={`rounded-3xl p-6 border transition-all flex flex-col justify-between relative ${
                      theme === "dark"
                        ? "bg-[#11121a] border-gray-900 hover:border-blue-500/30"
                        : "bg-white border-gray-100 shadow-xl shadow-gray-100/40 hover:shadow-2xl"
                    }`}
                  >
                    <div className="space-y-4">
                      {/* Badge and Title */}
                      <div className="flex items-start justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 px-2.5 py-1 rounded-full border border-blue-500/20">
                          Ide #{index + 1}
                        </span>
                      </div>

                      <h4 className={`text-base font-extrabold leading-snug ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                        {idea.title}
                      </h4>

                      <hr className="border-gray-800/10 dark:border-gray-900/40" />

                      {/* Hooks details */}
                      <div className="space-y-4 text-xs">
                        <div>
                          <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">⏱️ Detik 0-3 Visual Hook</p>
                          <p className={`mt-0.5 font-medium leading-relaxed ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}>
                            {idea.visualHookDesc}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">🗣️ Naskah Hook Kalimat</p>
                          <p className={`mt-0.5 font-bold italic leading-relaxed ${theme === "dark" ? "text-gray-100" : "text-gray-800"}`}>
                            &quot;{idea.hookScript}&quot;
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">📖 Konsep Storytelling</p>
                          <p className="text-gray-400 dark:text-gray-500 leading-relaxed">
                            {idea.storyConcept}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold text-green-400 uppercase tracking-wider">💡 Trik Retensi Penonton</p>
                          <p className="text-gray-400 dark:text-gray-500 leading-relaxed font-semibold">
                            {idea.keyRetentionTrick}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-800/10 dark:border-gray-900/40 space-y-4">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {idea.tags && idea.tags.map((tag: string, i: number) => (
                          <span key={i} className="text-[10px] font-semibold text-gray-500 bg-gray-500/5 px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Convert to Script CTA */}
                      <button
                        onClick={() => {
                          setTopik(idea.title);
                          setTema("Edukasi");
                          if (setActiveTab) {
                            setActiveTab("Logic Animasi");
                          }
                          // Smooth scroll to form
                          setTimeout(() => {
                            const formElement = document.getElementById("creation-form");
                            if (formElement) {
                              formElement.scrollIntoView({ behavior: "smooth" });
                            }
                          }, 150);
                        }}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        <Video className="w-3.5 h-3.5" />
                        Gunakan Ide & Buat Naskah
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Rendering non-animation tabs beautifully
  if (activeTab !== "Logic Animasi") {
    return (
      <div className="p-6 md:p-10 flex flex-col items-center justify-center min-h-[70vh] text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md p-8 rounded-3xl border border-purple-500/10 dark:bg-[#13141c]/90 bg-white shadow-xl flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6">
            <Compass className="w-8 h-8 text-purple-500 animate-spin" />
          </div>
          <h2 className={`text-xl font-bold mb-2 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
            {activeTab} Sedang Dikembangkan
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
            Fitur ekosistem pintar ini sedang dipersiapkan oleh tim pengembang Logic AI untuk membantumu membuat konten yang lebih viral.
          </p>
          <button 
            onClick={() => {
              if (setActiveTab) {
                setActiveTab("Logic Animasi");
              }
            }}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium text-sm flex items-center gap-2 hover:opacity-95 transition-opacity cursor-pointer"
          >
            Kembali ke Logic Animasi <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
      {/* HERO BANNER SECTION */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#181236] to-[#0d0a21] border border-purple-900/30 dark:border-purple-500/20 p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
        {/* Abstract Background Glows */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-10 w-60 h-60 bg-blue-600/10 rounded-full blur-[60px]" />

        <div className="flex-1 space-y-4 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-purple-600/20 text-purple-300 border border-purple-500/30 uppercase tracking-wider">
            <span className="animate-bounce">🔥</span> New! Logic Animasi 2.0
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight">
            Buat Animasi Story <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 text-glow">
              Viral dalam Hitungan Menit
            </span>
          </h1>
          <p className="text-sm text-gray-300 max-w-lg leading-relaxed">
            Ubah ide, fakta, dan cerita kamu jadi animasi cinematic yang memukau siap upload dan menarik jutaan views di TikTok, Reels, dan YouTube Shorts.
          </p>
          
          {/* Creator Avatars stack */}
          <div className="flex items-center gap-3 pt-2">
            <div className="flex -space-x-2">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80" className="w-7 h-7 rounded-full border border-purple-950 object-cover" alt="User 1" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&fit=crop&q=80" className="w-7 h-7 rounded-full border border-purple-950 object-cover" alt="User 2" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=80" className="w-7 h-7 rounded-full border border-purple-950 object-cover" alt="User 3" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&fit=crop&q=80" className="w-7 h-7 rounded-full border border-purple-950 object-cover" alt="User 4" />
            </div>
            <p className="text-xs font-medium text-gray-300">
              <span className="text-purple-400 font-bold">10K+ Kreator</span> sudah membuat konten viral 🚀
            </p>
          </div>
        </div>

        {/* Floating Purple Neon 3D Player Decorative Illustration */}
        <div className="relative z-10 w-44 h-44 flex items-center justify-center">
          <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-2xl animate-pulse" />
          <motion.div 
            animate={{ 
              y: [0, -8, 0],
              rotate: [0, 2, 0]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-36 h-36 rounded-2xl border-2 border-purple-500/40 bg-gradient-to-tr from-purple-950/40 to-indigo-900/40 backdrop-blur-sm flex items-center justify-center glow-purple"
          >
            {/* Styled inner floating vector play icon with nested rings */}
            <div className="w-24 h-24 rounded-full border border-purple-500/20 flex items-center justify-center relative">
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 animate-spin duration-1000" />
              <Play className="w-10 h-10 text-purple-400 fill-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)] ml-1" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CREATION FORM INPUTS */}
      <section 
        id="creation-form" 
        className={`rounded-3xl p-6 md:p-8 transition-all ${
          theme === "dark" 
            ? "bg-[#11121a] border border-gray-900/80 shadow-2xl" 
            : "bg-white border border-gray-100 shadow-xl shadow-gray-200/50"
        }`}
      >
        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Tema input */}
            <div className="space-y-2">
              <label className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                <span>🎭 Tema</span>
                <HelpCircle className="w-3 h-3 text-gray-500 cursor-pointer" title="Tema mendikte nuansa dramatis cerita" />
              </label>
              <div className="relative">
                <select
                  value={tema}
                  onChange={(e) => setTema(e.target.value)}
                  className={`w-full appearance-none rounded-xl px-4 py-3.5 pr-10 text-sm font-medium transition-all focus:ring-2 focus:ring-purple-500 cursor-pointer ${
                    theme === "dark" 
                      ? "bg-[#171822] border border-gray-800 text-white" 
                      : "bg-gray-50 border border-gray-200 text-gray-800"
                  }`}
                >
                  <option value="Fakta unik">Fakta unik</option>
                  <option value="Sejarah">Sejarah</option>
                  <option value="Edukasi">Edukasi</option>
                  <option value="Motivasi">Motivasi</option>
                  <option value="Cerita">Cerita</option>
                  <option value="Cerita legenda">Cerita legenda</option>
                  <option value="Cerita anak">Cerita anak</option>
                  <option value="Cerita rakyat">Cerita rakyat</option>
                  <option value="Horor">Horor</option>
                  <option value="Promosi sekolah">Promosi sekolah</option>
                  <option value="Berita trending">Berita trending</option>
                  <option value="Lain lain">Lain lain</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            {/* Topik Utama Konten */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                  <span>🎯 Topik Utama Konten</span>
                </label>
                <button
                  type="button"
                  onClick={handleRandomInspiration}
                  className="text-[11px] font-bold text-purple-500 hover:text-purple-400 flex items-center gap-1 bg-purple-500/5 hover:bg-purple-500/10 px-2.5 py-1 rounded-lg transition-all border border-purple-500/10 cursor-pointer select-none"
                  title="Klik untuk memasukkan ide topik acak berdasarkan Tema yang dipilih"
                >
                  <Sparkles className="w-3 h-3 text-purple-400 animate-pulse" />
                  <span>Inspirasi Acak</span>
                </button>
              </div>
              <input
                type="text"
                value={topik}
                onChange={(e) => setTopik(e.target.value)}
                placeholder="Contoh: 3 fakta unik tentang luar angkasa..."
                className={`w-full rounded-xl px-4 py-3.5 text-sm transition-all focus:ring-2 focus:ring-purple-500 ${
                  theme === "dark" 
                    ? "bg-[#171822] border border-gray-800 text-white placeholder-gray-600" 
                    : "bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400"
                }`}
              />
            </div>

            {/* Gaya Visual */}
            <div className="space-y-2">
              <label className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                <span>🎨 Gaya Visual</span>
              </label>
              <div className="relative">
                <select
                  value={gayaVisual}
                  onChange={(e) => setGayaVisual(e.target.value)}
                  className={`w-full appearance-none rounded-xl px-4 py-3.5 pr-10 text-sm font-medium transition-all focus:ring-2 focus:ring-purple-500 cursor-pointer ${
                    theme === "dark" 
                      ? "bg-[#171822] border border-gray-800 text-white" 
                      : "bg-gray-50 border border-gray-200 text-gray-800"
                  }`}
                >
                  <option value="Gaya Visual 3D Realistis / Sinematik">Gaya Visual 3D Realistis / Sinematik</option>
                  <option value="Tanah Liat (Gaya Claymation)">Tanah Liat (Gaya Claymation)</option>
                  <option value="Kartun 2D / Animasi Datar">Kartun 2D / Animasi Datar</option>
                  <option value="Gaya Anime">Gaya Anime</option>
                  <option value="Gaya 3D / Gaya Permainan yang Distilisasi">Gaya 3D / Gaya Permainan yang Distilisasi</option>
                  <option value="Gaya 3D Lembut / Kenyal">Gaya 3D Lembut / Kenyal</option>
                  <option value="Hentikan Gaya Gerakan">Hentikan Gaya Gerakan</option>
                  <option value="Animasi Grafis Gerak / Infografis">Animasi Grafis Gerak / Infografis</option>
                  <option value="Animasi Tipografi (Tipe Kinetik)">Animasi Tipografi (Tipe Kinetik)</option>
                  <option value="Gaya Pixar (Realisme yang Digayakan)">Gaya Pixar (Realisme yang Digayakan)</option>
                  <option value="Gaya Disney (Dongeng / Halus)">Gaya Disney (Dongeng / Halus)</option>
                  <option value="DreamWorks Style (Lebih Ekspresif & Kocak)">DreamWorks Style (Lebih Ekspresif & Kocak)</option>
                  <option value="Gaya Pencahayaan (Sederhana & Imut)">Gaya Pencahayaan (Sederhana & Imut)</option>
                  <option value="Gaya Lembut dan Bergaya (Modern dan Kenyal ala Pixar)">Gaya Lembut dan Bergaya (Modern dan Kenyal ala Pixar)</option>
                  <option value="Isi Sendiri (Ketik)">Isi Sendiri (Ketik)</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            {/* Custom Gaya Visual Input if "Isi Sendiri (Ketik)" is selected */}
            {gayaVisual === "Isi Sendiri (Ketik)" && (
              <div className="space-y-2 md:col-span-2 animate-fadeIn">
                <label className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                  <span>✍️ Ketik Gaya Visual Kustom Anda</span>
                </label>
                <input
                  type="text"
                  value={customGayaVisual}
                  onChange={(e) => setCustomGayaVisual(e.target.value)}
                  placeholder="Contoh: Digital painting bergaya Cyberpunk neon biru gelap, cat minyak tekstur tebal..."
                  className={`w-full rounded-xl px-4 py-3.5 text-sm transition-all focus:ring-2 focus:ring-purple-500 ${
                    theme === "dark" 
                      ? "bg-[#171822] border border-gray-800 text-white placeholder-gray-600" 
                      : "bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400"
                  }`}
                />
              </div>
            )}

            {/* Jumlah Scene Counter */}
            <div className="space-y-2">
              <label className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                <span>🎞️ Jumlah Scene</span>
              </label>
              <div className={`flex items-center justify-between rounded-xl p-1.5 border ${
                theme === "dark" ? "bg-[#171822] border-gray-800" : "bg-gray-50 border-gray-200"
              }`}>
                <button
                  type="button"
                  id="minus-scene-btn"
                  onClick={() => setJumlahScene(Math.max(1, jumlahScene - 1))}
                  className={`p-2.5 rounded-lg transition-colors cursor-pointer ${
                    theme === "dark" ? "hover:bg-gray-800 text-white" : "hover:bg-gray-200 text-gray-700"
                  }`}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className={`text-sm font-extrabold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                  {jumlahScene} Scene
                </span>
                <button
                  type="button"
                  id="plus-scene-btn"
                  onClick={() => setJumlahScene(Math.min(10, jumlahScene + 1))}
                  className={`p-2.5 rounded-lg transition-colors cursor-pointer ${
                    theme === "dark" ? "hover:bg-gray-800 text-white" : "hover:bg-gray-200 text-gray-700"
                  }`}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Karakter Utama Konsisten */}
            <div className="space-y-2">
              <label className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                <span>👤 Karakter Utama Konsisten</span>
              </label>
              <div className="relative">
                <select
                  value={karakterKonsisten === "Tidak" ? "Tidak" : "Ya"}
                  onChange={(e) => {
                    setKarakterKonsisten(e.target.value);
                    if (e.target.value === "Ya" && !charNama) {
                      // Prepopulate default or leave blank for user
                      setCharNama("Budi");
                      setCharGenderUsia("Pria, 25 Tahun");
                      setCharRambutWajah("Rambut hitam rapi, senyum ramah");
                      setCharPakaianAksesoris("Jaket kulit cokelat, celana jeans");
                    }
                  }}
                  className={`w-full appearance-none rounded-xl px-4 py-3.5 pr-10 text-sm font-medium transition-all focus:ring-2 focus:ring-purple-500 cursor-pointer ${
                    theme === "dark" 
                      ? "bg-[#171822] border border-gray-800 text-white" 
                      : "bg-gray-50 border border-gray-200 text-gray-800"
                  }`}
                >
                  <option value="Tidak">Tidak (Acak sesuai naskah)</option>
                  <option value="Ya">Ya (Isi Profil Karakter)</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            {/* Custom Profil Karakter Table Form if "Ya" is selected */}
            {karakterKonsisten === "Ya" && (
              <div className="md:col-span-2 space-y-3 mt-1 p-5 rounded-2xl border border-dashed border-purple-500/20 bg-purple-500/5 animate-fadeIn">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                    <span>👤 Profil Karakter Konsisten</span>
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      const presets = [
                        { nama: "Budi", genderUsia: "Pria, 25 Tahun", rambutWajah: "Rambut hitam cepak, senyum ramah", pakaian: "Jaket kulit cokelat, celana jeans hitam" },
                        { nama: "Luna", genderUsia: "Wanita, 21 Tahun", rambutWajah: "Rambut perak panjang dikuncir dua, mata biru besar", pakaian: "Jubah putih futuristik, kalung kristal biru" },
                        { nama: "Zaxx", genderUsia: "Robot Android, 5 Tahun aktif", rambutWajah: "Kepala baja mengkilap, visor lampu LED neon biru", pakaian: "Pelindung dada titanium abu-abu dengan logo bintang" },
                        { nama: "Reno", genderUsia: "Pria, 35 Tahun", rambutWajah: "Rambut cokelat belah samping, berkacamata kotak", pakaian: "Setelan jas formal hitam, jam tangan emas" }
                      ];
                      const preset = presets[Math.floor(Math.random() * presets.length)];
                      setCharNama(preset.nama);
                      setCharGenderUsia(preset.genderUsia);
                      setCharRambutWajah(preset.rambutWajah);
                      setCharPakaianAksesoris(preset.pakaian);
                    }}
                    className="text-[10px] bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 px-2.5 py-1.5 rounded-lg border border-purple-500/20 transition-all font-bold cursor-pointer flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3 text-purple-400" />
                    <span>Contoh Karakter</span>
                  </button>
                </div>

                <div className={`overflow-hidden rounded-xl border ${theme === "dark" ? "border-gray-800" : "border-gray-200"}`}>
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className={theme === "dark" ? "bg-[#11121a] border-b border-gray-800" : "bg-gray-100 border-b border-gray-200"}>
                        <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-400 w-1/3">Kategori</th>
                        <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-400 w-2/3">Isi Spesifikasi Karakter</th>
                      </tr>
                    </thead>
                    <tbody className={theme === "dark" ? "divide-y divide-gray-800" : "divide-y divide-gray-200"}>
                      <tr className={theme === "dark" ? "bg-[#171822]/20" : "bg-white"}>
                        <td className="px-4 py-3 text-xs font-semibold text-gray-400">🏷️ Nama Karakter</td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={charNama}
                            onChange={(e) => setCharNama(e.target.value)}
                            placeholder="Contoh: Budi, Luna, Zaxx, dll."
                            className={`w-full rounded-lg px-3 py-2 text-xs font-medium transition-all focus:ring-1 focus:ring-purple-500 ${
                              theme === "dark" 
                                ? "bg-[#11121a] border border-gray-800 text-white placeholder-gray-600" 
                                : "bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400"
                            }`}
                          />
                        </td>
                      </tr>
                      <tr className={theme === "dark" ? "bg-[#171822]/20" : "bg-white"}>
                        <td className="px-4 py-3 text-xs font-semibold text-gray-400">🚻 Gender & Usia</td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={charGenderUsia}
                            onChange={(e) => setCharGenderUsia(e.target.value)}
                            placeholder="Contoh: Pria, 25 Tahun / Wanita, 18 Tahun"
                            className={`w-full rounded-lg px-3 py-2 text-xs font-medium transition-all focus:ring-1 focus:ring-purple-500 ${
                              theme === "dark" 
                                ? "bg-[#11121a] border border-gray-800 text-white placeholder-gray-600" 
                                : "bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400"
                            }`}
                          />
                        </td>
                      </tr>
                      <tr className={theme === "dark" ? "bg-[#171822]/20" : "bg-white"}>
                        <td className="px-4 py-3 text-xs font-semibold text-gray-400">💇 Gaya Rambut & Wajah</td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={charRambutWajah}
                            onChange={(e) => setCharRambutWajah(e.target.value)}
                            placeholder="Contoh: Rambut hitam rapi belah samping, senyum ramah"
                            className={`w-full rounded-lg px-3 py-2 text-xs font-medium transition-all focus:ring-1 focus:ring-purple-500 ${
                              theme === "dark" 
                                ? "bg-[#11121a] border border-gray-800 text-white placeholder-gray-600" 
                                : "bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400"
                            }`}
                          />
                        </td>
                      </tr>
                      <tr className={theme === "dark" ? "bg-[#171822]/20" : "bg-white"}>
                        <td className="px-4 py-3 text-xs font-semibold text-gray-400">🧥 Pakaian & Aksesoris</td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={charPakaianAksesoris}
                            onChange={(e) => setCharPakaianAksesoris(e.target.value)}
                            placeholder="Contoh: Jaket kulit cokelat denim, kacamata hitam"
                            className={`w-full rounded-lg px-3 py-2 text-xs font-medium transition-all focus:ring-1 focus:ring-purple-500 ${
                              theme === "dark" 
                                ? "bg-[#11121a] border border-gray-800 text-white placeholder-gray-600" 
                                : "bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400"
                            }`}
                          />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Durasi Setiap Scene */}
            <div className="space-y-2">
              <label className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                <span>⏱️ Durasi Setiap Scene</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {["3s", "5s", "7s", "10s"].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDurasiScene(d)}
                    className={`py-3 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                      durasiScene === d
                        ? "bg-purple-600 text-white glow-purple"
                        : theme === "dark"
                          ? "bg-[#171822] text-gray-400 border border-gray-800 hover:bg-gray-800/40"
                          : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Rasio Video */}
            <div className="md:col-span-2 space-y-2">
              <label className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                <span>📱 Rasio Video</span>
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { ratio: "9:16", desc: "Shorts/TikTok" },
                  { ratio: "16:9", desc: "YouTube / TV" },
                  { ratio: "1:1", desc: "Instagram Post" }
                ].map((item) => (
                  <button
                    key={item.ratio}
                    type="button"
                    onClick={() => setRasioVideo(item.ratio)}
                    className={`py-3.5 px-4 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                      rasioVideo === item.ratio
                        ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/10"
                        : theme === "dark"
                          ? "bg-[#171822] text-gray-400 border border-gray-800 hover:bg-gray-800/40"
                          : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    <span className="text-sm font-extrabold">{item.ratio}</span>
                    <span className="text-[10px] opacity-75">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Core Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              id="generate-prompts-btn"
              className="flex-1 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:opacity-95 text-white font-extrabold text-sm py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-600/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" />
              Generate Story Prompts
            </button>
            <button
              type="button"
              id="random-inspiration-btn"
              onClick={handleRandomInspirasi}
              className={`px-6 py-4 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                theme === "dark"
                  ? "bg-[#171822] border-gray-800 text-gray-300 hover:bg-gray-800"
                  : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
              }`}
            >
              🎲 Random Inspirasi
            </button>
          </div>
        </form>
      </section>

      {/* LOADING STATE VIEW */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`rounded-3xl p-8 text-center flex flex-col items-center justify-center space-y-6 ${
              theme === "dark" ? "bg-[#11121a]/90 border border-purple-500/10" : "bg-white shadow-xl shadow-purple-500/5"
            }`}
          >
            {/* Pulsing loading animation circle */}
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 rounded-full border-4 border-purple-500/10" />
              <div className="absolute inset-0 rounded-full border-4 border-t-purple-500 border-r-indigo-500 animate-spin" />
              <div className="absolute inset-4 rounded-full bg-purple-500/10 flex items-center justify-center">
                <Video className="w-6 h-6 text-purple-400 animate-pulse" />
              </div>
            </div>
            <div className="space-y-2 max-w-md">
              <h3 className={`text-lg font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                Meracik Naskah Viral Kreatif
              </h3>
              <p className="text-sm text-purple-400 font-medium animate-pulse">
                {loadingMessages[loadingStep]}
              </p>
              <p className="text-xs text-gray-500 leading-relaxed pt-3 border-t border-gray-800/20 dark:border-gray-900/40">
                Ini mungkin memerlukan waktu sekitar 10-15 detik karena model kami sedang memikirkan narasi dengan keterikatan emosi penonton yang optimal.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GENERATED STORYBOARD RESULT AND EDITOR */}
      <AnimatePresence>
        {generatedStory && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className={`rounded-3xl p-6 md:p-8 space-y-6 ${
              theme === "dark" 
                ? "bg-[#11121a] border border-gray-900" 
                : "bg-white border border-gray-100 shadow-2xl"
            }`}
          >
            {/* Header Result */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800/15 dark:border-gray-900/40 pb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-500/10 text-purple-400 px-2.5 py-1 rounded-full border border-purple-500/20">
                  Naskah Berhasil Dibuat ✨
                </span>
                <h2 className={`text-2xl font-extrabold mt-2 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                  {generatedStory.title}
                </h2>
                <p className={`text-sm mt-1 max-w-2xl ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
                  <span className="font-bold text-purple-400">Ringkasan:</span> {generatedStory.storyline}
                </p>
              </div>

              {/* PDF & Export Actions */}
              <div className="flex flex-wrap gap-2.5">
                <button
                  id="export-pdf-btn"
                  onClick={() => exportStoryToPDF(generatedStory)}
                  className="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  Ekspor Laporan PDF
                </button>
              </div>
            </div>

            {/* List of scenes */}
            <div className="space-y-4">
              <h3 className={`text-sm font-bold uppercase tracking-wider ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                🎬 Scene-by-Scene Storyboard Breakdown
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {generatedStory.scenes.map((scene, idx) => {
                  const isEditing = editingSceneIdx === idx;
                  const sceneId = `scene-${idx}`;

                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl p-5 border transition-all relative ${
                        theme === "dark"
                          ? "bg-[#171822] border-gray-800/80 hover:border-purple-500/30"
                          : "bg-gray-50/60 border-gray-100 hover:border-purple-500/20 shadow-sm"
                      }`}
                    >
                      {/* Badge and action row */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center font-extrabold text-xs">
                            {scene.sceneNumber}
                          </span>
                          <span className={`text-xs font-bold uppercase tracking-wider ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                            Scene {scene.sceneNumber} ({scene.duration || durasiScene})
                          </span>
                        </div>

                        {/* Edit Action */}
                        <div className="flex gap-2">
                          {isEditing ? (
                            <button
                              onClick={() => handleSaveScene(idx)}
                              className="px-3 py-1.5 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 text-xs font-bold uppercase flex items-center gap-1 cursor-pointer"
                            >
                              <Save className="w-3.5 h-3.5" /> Simpan
                            </button>
                          ) : (
                            <button
                              onClick={() => handleEditScene(idx)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase flex items-center gap-1 cursor-pointer ${
                                theme === "dark" 
                                  ? "bg-gray-800 hover:bg-gray-700 text-gray-300" 
                                  : "bg-white border border-gray-200 hover:bg-gray-50 text-gray-600"
                              }`}
                            >
                              <Edit2 className="w-3.5 h-3.5" /> Edit
                            </button>
                          )}
                          <button
                            onClick={() => copyToClipboard(`Voiceover: ${scene.voiceoverText}\nVisual Prompt: ${scene.visualPrompt}`, sceneId)}
                            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                              theme === "dark" ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-200 text-gray-600"
                            }`}
                            title="Salin Naskah & Prompt"
                          >
                            {copiedId === sceneId ? (
                              <Check className="w-4 h-4 text-green-400" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Content Fields */}
                      {isEditing ? (
                        <div className="space-y-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase text-purple-400">Naskah Suara (Voiceover)</label>
                            <textarea
                              value={editVoiceover}
                              onChange={(e) => setEditVoiceover(e.target.value)}
                              rows={2}
                              className={`w-full rounded-xl px-3 py-2 text-sm ${
                                theme === "dark" ? "bg-gray-900 text-white border-gray-800" : "bg-white border-gray-200 text-gray-800"
                              }`}
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase text-purple-400">Prompt Visual (AI Image Generator)</label>
                            <textarea
                              value={editPrompt}
                              onChange={(e) => setEditPrompt(e.target.value)}
                              rows={2}
                              className={`w-full rounded-xl px-3 py-2 text-sm ${
                                theme === "dark" ? "bg-gray-900 text-white border-gray-800" : "bg-white border-gray-200 text-gray-800"
                              }`}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                          {/* Left Columns (8/12 on md): Voiceover & Prompt details */}
                          <div className="md:col-span-7 space-y-5 flex flex-col justify-between">
                            <div className="space-y-4">
                              <div className="space-y-1.5">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                                  <span>🔊 Naskah Suara (Voiceover)</span>
                                </p>
                                <p className={`text-sm leading-relaxed font-semibold ${theme === "dark" ? "text-gray-200" : "text-gray-800"}`}>
                                  {scene.voiceoverText}
                                </p>
                              </div>

                              <div className="space-y-1.5">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                                  <span>🖼️ Prompt Visual (Generasi Gambar)</span>
                                </p>
                                <p className={`text-xs leading-relaxed italic ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                                  {scene.visualPrompt}
                                </p>
                              </div>
                            </div>

                            {/* Sound effects / camera motions tag footer inside left panel */}
                            <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase pt-3">
                              <span className="px-2.5 py-1 rounded-md bg-purple-500/5 text-purple-400 border border-purple-500/10 flex items-center gap-1">
                                🎵 SFX: &quot;{scene.soundEffectText || "Neutral Cinematic"}&quot;
                              </span>
                              <span className="px-2.5 py-1 rounded-md bg-blue-500/5 text-blue-400 border border-blue-500/10 flex items-center gap-1">
                                📹 Kamera: {scene.cameraMovement || "Slow Panning"}
                              </span>
                            </div>
                          </div>

                          {/* Right Columns (5/12 on md): Beautiful Interactive Video/Animation Player */}
                          <div className="md:col-span-5 flex flex-col items-center justify-center bg-gray-500/5 rounded-2xl p-4 border border-purple-500/5 relative overflow-hidden">
                            <span className="absolute top-2 left-3 text-[9px] font-bold text-gray-500 uppercase tracking-wider">
                              🎬 Pratinjau Animasi {rasioVideo}
                            </span>
                            
                            {/* Player Wrapper */}
                            <div 
                              onClick={() => {
                                const isCurrentlyPlaying = !!isPlayingPreview[idx];
                                setIsPlayingPreview({
                                  ...isPlayingPreview,
                                  [idx]: !isCurrentlyPlaying
                                });
                                if (!isCurrentlyPlaying) {
                                  handleSpeakVoiceover(scene.voiceoverText);
                                } else {
                                  handleStopSpeaking();
                                }
                              }}
                              className={`relative rounded-xl overflow-hidden bg-black border border-purple-950/20 cursor-pointer shadow-md group/player select-none flex items-center justify-center ${
                                rasioVideo === "9:16" 
                                  ? "aspect-[9/16] w-full max-w-[180px] h-[320px]" 
                                  : rasioVideo === "16:9" 
                                    ? "aspect-[16/9] w-full max-w-[300px] h-[169px]" 
                                    : "aspect-square w-full max-w-[200px] h-[200px]"
                              }`}
                            >
                              {/* Background loading fallback spinner */}
                              {!loadedImages[idx] && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0d0a21]/90 z-10 gap-2">
                                  <div className="w-8 h-8 rounded-full border-2 border-purple-500/10 border-t-purple-500 animate-spin" />
                                  <span className="text-[9px] font-bold text-purple-400 animate-pulse">MEMBUAT ANIMASI...</span>
                                </div>
                              )}

                              {/* Simulated Ken Burns motion graphic camera animation */}
                              <motion.img
                                key={`${idx}-${sceneSeeds[idx] || 1}`}
                                src={`https://image.pollinations.ai/prompt/${encodeURIComponent(
                                  ((generatedStory?.visualStyle || gayaVisual) === "Isi Sendiri (Ketik)" ? (customGayaVisual.trim() || "Kustom") : (generatedStory?.visualStyle || gayaVisual)) + " digital art style, " + scene.visualPrompt + ", cinematic lighting, detailed, high resolution"
                                )}?width=512&height=512&nologo=true&seed=${sceneSeeds[idx] || (idx + 1) * 11}`}
                                alt={`Scene ${idx + 1}`}
                                onLoad={() => {
                                  setLoadedImages((prev) => ({ ...prev, [idx]: true }));
                                }}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover origin-center"
                                animate={isPlayingPreview[idx] ? (
                                  (scene.cameraMovement || "").toLowerCase().includes("zoom in") 
                                    ? { scale: [1, 1.16] }
                                    : (scene.cameraMovement || "").toLowerCase().includes("zoom out")
                                      ? { scale: [1.16, 1] }
                                      : (scene.cameraMovement || "").toLowerCase().includes("pan left")
                                        ? { x: ["-5%", "5%"], scale: 1.12 }
                                        : (scene.cameraMovement || "").toLowerCase().includes("pan right")
                                          ? { x: ["5%", "-5%"], scale: 1.12 }
                                          : (scene.cameraMovement || "").toLowerCase().includes("tilt")
                                            ? { y: ["-5%", "5%"], scale: 1.12 }
                                            : { scale: [1, 1.08, 1] }
                                ) : { scale: 1, x: 0, y: 0 }}
                                transition={isPlayingPreview[idx] ? {
                                  duration: 6,
                                  repeat: Infinity,
                                  repeatType: "reverse",
                                  ease: "easeInOut"
                                } : { duration: 0.3 }}
                              />

                              {/* Ambient Video Overlay Gradient */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none" />

                              {/* Dynamic popping kinetic subtitle caption */}
                              {isPlayingPreview[idx] && (
                                <motion.div 
                                  initial={{ scale: 0.9, opacity: 0 }}
                                  animate={{ scale: [1, 1.03, 1], opacity: 1 }}
                                  transition={{ repeat: Infinity, duration: 1.5 }}
                                  className="absolute bottom-5 left-1.5 right-1.5 flex justify-center text-center pointer-events-none"
                                >
                                  <span className="bg-yellow-400 text-black px-2 py-0.5 rounded text-[10px] font-black tracking-wide uppercase shadow-lg border border-black/30 text-center select-none leading-tight max-w-[90%]">
                                    {scene.voiceoverText}
                                  </span>
                                </motion.div>
                              )}

                              {/* Hover Play/Pause glass button */}
                              <div className={`absolute inset-0 flex items-center justify-center bg-black/40 transition-all ${
                                isPlayingPreview[idx] ? "opacity-0 hover:opacity-100" : "opacity-100 bg-black/50"
                              }`}>
                                <div className="w-11 h-11 rounded-full bg-purple-600/95 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-110 duration-200">
                                  {isPlayingPreview[idx] ? (
                                    <Pause className="w-5 h-5 fill-white" />
                                  ) : (
                                    <Play className="w-5 h-5 fill-white ml-0.5" />
                                  )}
                                </div>
                              </div>

                              {/* Pulsing visualizer bars overlay if playing */}
                              {isPlayingPreview[idx] && (
                                <div className="absolute bottom-2 left-2 flex items-end gap-0.5 pointer-events-none h-4">
                                  <div className="w-0.5 bg-purple-400 animate-[pulse_0.6s_infinite_alternate]" style={{ height: '60%' }} />
                                  <div className="w-0.5 bg-indigo-400 animate-[pulse_0.4s_infinite_alternate]" style={{ height: '100%' }} />
                                  <div className="w-0.5 bg-blue-400 animate-[pulse_0.8s_infinite_alternate]" style={{ height: '40%' }} />
                                </div>
                              )}
                            </div>

                            {/* Player control panel bar */}
                            <div className="flex items-center justify-between w-full mt-3 px-1">
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const currentSeed = sceneSeeds[idx] || (idx + 1) * 11;
                                    setLoadedImages((prev) => ({ ...prev, [idx]: false }));
                                    setSceneSeeds((prev) => ({
                                      ...prev,
                                      [idx]: currentSeed + Math.floor(Math.random() * 100) + 1
                                    }));
                                  }}
                                  className="p-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                                  title="Ganti Gambar / Variasi Baru"
                                >
                                  <RefreshCw className="w-3.5 h-3.5" />
                                  <span>Ganti Variasi</span>
                                </button>
                              </div>

                              {/* Indonesian Sound voice indicator toggle */}
                              <button
                                type="button"
                                onClick={() => {
                                  const nextMute = !isMuted;
                                  setIsMuted(nextMute);
                                  if (!nextMute && isPlayingPreview[idx]) {
                                    handleSpeakVoiceover(scene.voiceoverText, true);
                                  } else {
                                    handleStopSpeaking();
                                  }
                                }}
                                className={`p-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                                  !isMuted 
                                    ? "bg-green-500/10 text-green-400" 
                                    : "bg-gray-500/10 text-gray-400"
                                }`}
                                title={isMuted ? "Aktifkan suara Voiceover AI" : "Matikan suara Voiceover AI"}
                              >
                                {isMuted ? (
                                  <>
                                    <VolumeX className="w-3.5 h-3.5" />
                                    <span>Mute</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="w-3.5 h-3.5" />
                                    <span>Suara Aktif</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Sound effects / camera motions tag footer */}
                      <div className="mt-4 pt-3 border-t border-gray-800/10 dark:border-gray-900/40 flex flex-wrap gap-2 text-[10px] font-bold uppercase">
                        <span className="px-2.5 py-1 rounded-md bg-purple-500/5 text-purple-400 border border-purple-500/10">
                          SFX: &quot;{scene.soundEffectText || "Neutral Cinematic"}&quot;
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-blue-500/5 text-blue-400 border border-blue-500/10">
                          Kamera: {scene.cameraMovement || "Slow Panning"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* CORE BENEFITS SECTIONS / BENTO INFORMATIONAL GRID */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Sparkles, color: "text-purple-400 bg-purple-500/10", title: "Super Cepat", desc: "AI generasi terbaru, hasil dalam hitungan detik" },
          { icon: Compass, color: "text-blue-400 bg-blue-500/10", title: "Viral Optimized", desc: "Dirancang untuk algoritma media sosial terbaru" },
          { icon: Tv, color: "text-pink-400 bg-pink-500/10", title: "Visual Premium", desc: "Kualitas cinematic siap bersaing di fyp" },
          { icon: FolderHeart, color: "text-green-400 bg-green-500/10", title: "Ide Tak Terbatas", desc: "Fakta, cerita, edukasi, misteri, & banyak lagi" }
        ].map((item, index) => (
          <div
            key={index}
            className={`p-5 rounded-2xl border transition-all ${
              theme === "dark"
                ? "bg-[#11121a] border-gray-900 hover:border-gray-800"
                : "bg-white border-gray-100 shadow-md shadow-gray-200/30 hover:shadow-lg"
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${item.color}`}>
              <item.icon className="w-5 h-5" />
            </div>
            <h4 className={`text-sm font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* POPULAR INSPIRATIONS SECTION */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className={`text-base font-extrabold flex items-center gap-2 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
            <Compass className="w-5 h-5 text-purple-400" />
            Inspirasi Populer
          </h3>
          <button 
            onClick={handleRandomInspirasi}
            className="text-xs font-bold text-purple-500 hover:text-purple-400 flex items-center gap-1 cursor-pointer"
          >
            Lihat Semua <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {INSPIRATIONS.map((item) => (
            <div
              key={item.id}
              onClick={() => handleSelectInspiration(item)}
              className={`rounded-2xl overflow-hidden border cursor-pointer transition-all hover:-translate-y-1 relative group ${
                theme === "dark"
                  ? "bg-[#11121a] border-gray-900 hover:border-purple-500/30"
                  : "bg-white border-gray-100 shadow-md hover:shadow-lg hover:border-purple-500/20"
              }`}
            >
              {/* Card Image Cover with Gradient */}
              <div className="h-32 w-full relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Views Badge */}
                <span className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-[9px] font-bold text-white px-2 py-0.5 rounded-full">
                  {item.views}
                </span>

                {/* Floating mini play icon on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-9 h-9 rounded-full bg-purple-600/90 text-white flex items-center justify-center glow-purple">
                    <Play className="w-4 h-4 fill-white ml-0.5" />
                  </div>
                </div>
              </div>

              {/* Card Content Footer */}
              <div className="p-3">
                <h5 className={`text-xs font-extrabold line-clamp-1 ${theme === "dark" ? "text-white" : "text-gray-800"}`}>
                  {item.title}
                </h5>
                <p className="text-[10px] text-gray-500 mt-0.5 line-clamp-2">
                  {item.topic}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* USER PRODUCTION SCRIPT HISTORY LIST */}
      {history.length > 0 && (
        <section className={`rounded-3xl p-6 transition-all ${
          theme === "dark" 
            ? "bg-[#11121a] border border-gray-900" 
            : "bg-white border border-gray-100 shadow-xl"
        }`}>
          <h3 className={`text-sm font-extrabold mb-4 uppercase tracking-wider flex items-center gap-2 ${
            theme === "dark" ? "text-gray-300" : "text-gray-800"
          }`}>
            <Clock className="w-4.5 h-4.5 text-purple-400" />
            Riwayat Naskah Sebelumnya
          </h3>
          <div className="divide-y divide-gray-800/10 dark:divide-gray-900/40">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => setGeneratedStory(item)}
                className="py-3.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-purple-500/5 px-2.5 rounded-xl transition-all"
              >
                <div className="min-w-0">
                  <h4 className={`text-xs font-bold truncate ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                    {item.title}
                  </h4>
                  <p className="text-[10px] text-gray-500 mt-0.5 truncate max-w-xl">
                    {item.topic} • {item.theme} • {item.scenes.length} Scenes
                  </p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      exportStoryToPDF(item);
                    }}
                    className={`p-2 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer ${
                      theme === "dark" ? "hover:bg-gray-800 text-purple-400" : "hover:bg-gray-100 text-purple-600"
                    }`}
                    title="Ekspor PDF"
                  >
                    <FileDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => handleDeleteHistory(item.id, e)}
                    className="p-2 rounded-lg hover:bg-red-500/10 text-red-400 transition-colors cursor-pointer"
                    title="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
