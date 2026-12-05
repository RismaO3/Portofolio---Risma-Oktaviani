import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone, Instagram, ExternalLink, Award, MapPin, Play, Layers, Palette, Camera, Eye, Linkedin, Search, ArrowUp, MessageCircle, Briefcase, GraduationCap, Wrench, Calendar } from 'lucide-react';

const PrimaryButton = ({ children, onClick, className = '' }) => (
  <button
    onClick={onClick}
    className={`btn-gradient text-white px-10 py-4 rounded-full font-semibold shadow-lg inline-flex items-center justify-center gap-3 w-full sm:w-auto ${className}`}
  >
    {children}
  </button>
);

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [pendingAnchor, setPendingAnchor] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllDesigns, setShowAllDesigns] = useState(false);
  const [showAllVideos, setShowAllVideos] = useState(false);
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const [projectSearch, setProjectSearch] = useState('');
  const [selectedDesignIndex, setSelectedDesignIndex] = useState(null);
  const [aboutTab, setAboutTab] = useState('experience');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const revealVisible = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 600);

      document.querySelectorAll('.fade-in-on-scroll').forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          element.style.opacity = '1';
          element.style.transform = 'translateY(0)';
        }
      });
    };

    window.addEventListener('scroll', revealVisible);
    revealVisible();
    return () => window.removeEventListener('scroll', revealVisible);
    // Re-runs on every page switch so the newly mounted page's content (which starts
    // hidden via the .fade-in-on-scroll CSS class) gets revealed even without a scroll event.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  // Switches between standalone "pages" (Home / About / Projects / Services) instead of
  // anchor-scrolling within one long page. An optional anchor scrolls to a section id
  // once that page has mounted.
  const goToPage = (page, anchor = null) => {
    setCurrentPage(page);
    setPendingAnchor(anchor);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (pendingAnchor) {
      const element = document.getElementById(pendingAnchor);
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 50);
      }
      setPendingAnchor(null);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' in window.scrollTo ? 'instant' : 'auto' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const showcaseCards = [
    { image: 'sosmed/flyer2.png', x: '-180px', rot: '-10deg', z: 10 },
    { image: 'sosmed/poster2.png', x: '-90px', rot: '-5deg', z: 11 },
    { image: 'sosmed/postermetaschool.png', x: '0px', rot: '0deg', z: 14 },
    { image: 'sosmed/poster3.png', x: '90px', rot: '5deg', z: 12 },
    { image: 'sosmed/saveearth.png', x: '180px', rot: '10deg', z: 10 },
  ];

  const projects = [
    {
      title: "Roblox Rumah Adat Lampung",
      image: "projects/adatlampung.png",
      category: "Virtual Heritage",
      type: "Roblox",
      description: "Pengalaman virtual Rumah Adat Lampung di Roblox yang menghadirkan arsitektur tradisional, budaya lokal, serta eksplorasi interaktif untuk mendukung edukasi dan pelestarian warisan budaya.",
      tools: ["Blender", "Roblox Studio"],
      year: "2026",
      demoLink: "https://www.roblox.com/share?code=1796e64918790b4bb2e48bc90f92a872&type=ExperienceDetails&stamp=1786724179596",
    },
    {
      title: "MetaSchool SMP ISLAM AZZAHRA",
      image: "projects/Azzahra.png",
      category: "MetaSchool",
      type: "Metaverse",
      description: "Virtual school environment dengan interactive classroom dan library 3D yang memungkinkan pembelajaran immersive dengan detail arsitektur yang realistis",
      tools: ["Blender", "Unity"],
      year: "2024",
      demoLink: "https://www.spatial.io/s/SMP-Azzahra-66e5273fd9a79a340962518a?share=8831437309303499832",
    },
    {
      title: "Ido & Adi Pesisir Barat",
      image: "projects/PTBA.png",
      category: "Game Education",
      type: "Game Education",
      description: "Ido & Adi Pesisir Barat is an educational adventure game where players explore mangrove forests and learn their vital role in protecting coastal ecosystems",
      tools: ["Blender", "Unity"],
      year: "2025",
      demoLink: "..",
    },
    {
      title: "Metaverse Universitas Islam Makassar",
      image: "projects/UMI.png",
      category: "MetaSchool",
      type: "Metaverse",
      description: "Campus virtual environment yang memberikan pengalaman eksplorasi kampus yang immersive",
      tools: ["Blender", "Unity"],
      year: "2025",
      demoLink: "https://www.spatial.io/s/Universitas-Muslim-Indonesia-682b0a457096556e2726a6ee?share=346264815127952182",
    },
    {
      title: "Metaverse Universitas Teknokrat Indonesia",
      image: "projects/RobloxTeknokratWorld.png",
      category: "Roblox World",
      type: "Metaverse",
      description: "Interactive campus di Roblox dengan virtual exhibition halls spaces yang mendukung pembelajaran kolaboratif di era digital.",
      tools: ["Blender", "Roblox Studio", "Roblox Player", "Canva", "CorellDraw"],
      year: "2025",
      demoLink: "https://www.roblox.com/games/78630757535727/Teknokrat-World-Alpha-UTI",
    },
    {
      title: "Metaverse Candi Borobudur dan UMKM",
      image: "projects/candi-borobudur.png",
      category: "Cultural Heritage",
      type: "Metaverse",
      description: "Cultural heritage preservation dengan UMKM showcase untuk promosi produk lokal, menggabungkan pelestarian budaya dengan ekonomi digital",
      tools: ["Blender", "Unity"],
      year: "2025",
      demoLink: "https://www.spatial.io/s/Candi-Borobudur-68a5caacb1b68e1cddc84681?share=6592398909935388262",
    },
    {
      title: "Metaverse SMA Al-Kautsar",
      image: "projects/alkautsar.png",
      category: "MetaSchool",
      type: "Metaverse",
      description: "High school metaverse dengan virtual laboratories dan interactive learning modules yang mendukung eksperimen virtual dan pembelajaran STEM",
      tools: ["Blender", "Unity"],
      year: "2025",
      demoLink: "https://www.spatial.io/s/SEKOLAH-SMA-AL-KAUTSAR-664496de680289231ac6ada2?share=2143212505836071532",
    },
    {
      title: "Metaverse SMA 2 Metro",
      image: "projects/sma2metro.png",
      category: "MetaSchool",
      type: "Metaverse",
      description: "Educational platform dengan interactive learning spaces dan student engagement tools yang meningkatkan partisipasi siswa dalam pembelajaran digital",
      tools: ["Blender", "Unity"],
      year: "2024",
      demoLink: "https://www.spatial.io/s/SMAN-2-Metro-6757f3c424d89ee715720d89?share=4150804468430241838",
    },
    {
      title: "Metaverse Pasar Seni dan Kreatif",
      image: "projects/Pasar-SeniKreatif.png",
      category: "Art Gallery",
      type: "Metaverse",
      description: "Virtual art marketplace dengan 3D gallery exhibitions dan artist collaboration features yang memfasilitasi pameran seni digital dan kolaborasi kreatif",
      tools: ["Blender", "Unity", "Canva", "CorelDraw"],
      year: "2024",
      demoLink: "https://www.spatial.io/s/Pasar-Kreatif-dan-Seni-67569629bce99bc7f7b9241a?share=1789966570546314383",
    },
  ];

  const designs2D = [
    { title: "Save the Earth", image: "sosmed/saveearth.png", category: "Poster", ratio: "a4" },
    { title: "MetaSchool", image: "sosmed/postermetaschool.png", category: "Poster", ratio: "a4" },
    { title: "Nurturing wellnes for a better Tomorrow", image: "sosmed/poster3.png", category: "Poster", ratio: "a4" },
    { title: "harmony in the ecosystem", image: "sosmed/poster2.png", category: "Poster", ratio: "a4" },
    { title: "LGBT", image: "sosmed/poster.png", category: "Poster", ratio: "a4" },
    { title: "flyer roblox", image: "sosmed/flyer2.png", category: "flyer", ratio: "square" },
    { title: "flyer", image: "sosmed/flyer3.png", category: "flyer", ratio: "square" },
  ];

  const youtubeVideos = [
    { title: "Video Laporan Akhir Hibah Penelitian V - Commerce 2024", videoId: "N7ceB3Er8Sg", category: "Metaverse" },
    { title: "Video Profil Juarameta", videoId: "UhwPuRRLMbM", category: "Video Profil" },
    { title: "Video Laporan Akhir Hibah Penelitian V - Commerce 2024", videoId: "FNY4INQ8trg", category: "Metaverse" },
  ];

  const experiences = [
    { role: "Tim Multimedia", org: "Universitas Teknokrat Indonesia", period: "November 2026 - Sekarang", type: "Work" },
    { role: "Graphic Designer", org: "PT Arga Bumi Indonesia", period: "Februari 2026 - Mei 2026", type: "Internship" },
    { role: "UX Research", org: "Telkom Digital Amoeba", period: "", type: "Virtual Internship" },
  ];

  const organizations = [
    { role: "Ketua JUARAMETA", org: "Center of Excellence Metaverse UTI", period: "Mei 2025 - Maret 2026", type: "Leadership" },
    { role: "Sekretaris Umum", org: "Himpunan Mahasiswa Informatika", period: "Februari 2025 - Januari 2026", type: "Administrative" },
    { role: "Koordinator Divisi Humas dan Media Sosial", org: "Center of Excellence Metaverse UTI", period: "Agustus 2024 - April 2025", type: "Social Media" },
    { role: "Ketua Divisi - KOMINFO", org: "Ikatan Beasiswa Teknokrat", period: "Maret 2024 - Januari 2025", type: "Communications" },
    { role: "Sekretaris Divisi - KOMINFO", org: "Himpunan Mahasiswa Informatika", period: "Februari 2023 - Februari 2024", type: "Communications" },
    { role: "Staf Divisi Pendidikan", org: "Himpunan Mahasiswa Informatika", period: "Juli 2022 - Februari 2023", type: "Education" }
  ];

  const education = {
    school: "Universitas Teknokrat Indonesia",
    degree: "S1 Informatika",
    period: "Sep 2022 - Jul 2026",
    gpa: "GPA 3.86 / 4.00",
    activities: [
      "Tim Akreditasi Program Studi Informatika Universitas Teknokrat Indonesia (2025)",
      "Mawapres Teknokrat 2024",
    ],
    highlights: [
      "Wisudawan Teladan 1 FTIK Universitas Teknokrat Indonesia",
      "Membawakan Orasi Ilmiah dalam Bahasa Lampung pada acara Wisuda Sarjana dan Pascasarjana Periode I Tahun 2026",
      "Wisudawan Terbaik 1 Program Studi Informatika Universitas Teknokrat Indonesia",
    ],
  };

  const tools = [
    { name: "Blender", description: "3D Modeling & Animation", category: "3D Software", icon: "icons/blender.png" },
    { name: "Canva Pro", description: "Graphic Design & Visual Content", category: "Design Tools", icon: "icons/canva.png" },
    { name: "CapCut & Premiere", description: "Video Production & Motion Graphics", category: "Video Editing", icon: "icons/capcut.png" },
    { name: "CorelDraw", description: "Vector Graphics & Illustration", category: "Design Software", icon: "icons/coreldraw.png" },
    { name: "Google Workspace", description: "Email & Collaboration", category: "Collaboration Tools", icon: "icons/googleworkspace.png" },
    { name: "Figma", description: "UI/UX Design & Prototyping", category: "Design Tools", icon: "icons/figma.svg" },
    { name: "Adobe Photoshop", description: "Graphic Design & Visual Content", category: "Design Tools", icon: "icons/ps.jpg" }
  ];

  const specialties = [
    {
      icon: Layers,
      title: "3D Modeling & Animation",
      description: "Creating immersive 3D environments, architectural visualizations, and interactive metaverse experiences using Blender and Unity.",
      skills: ["Architectural Modeling", "Environment Design", "Character Modeling", "Animation Rigging"]
    },
    {
      icon: Palette,
      title: "Graphic Design",
      description: "Comprehensive visual design solutions from brand identity to digital marketing materials with focus on modern aesthetics.",
      skills: ["Brand Identity", "Print Design", "Digital Graphics", "UI/UX Elements"]
    },
    {
      icon: Camera,
      title: "Content Creation",
      description: "Strategic social media content development, video production, and digital storytelling for educational and promotional purposes.",
      skills: ["Social Media Strategy", "Video Production", "Content Planning", "Visual Storytelling"]
    }
  ];

  const certificates = [
    {
      id: 12,
      image: "certificates/JGD.jpg",
      title: "Junior Graphic Designer Competency Certificate",
      category: "Professional Certification",
      year: "2024",
      description: "Certified as Junior Graphic Designer in IT Multimedia by BNSP (valid three years from July 8, 2024)",
      issuer: "BNSP & BPPTIK Professional Certification Body",
      featured: true
    },
    {
      id: 1,
      image: "certificates/contributionmetaverse.png",
      title: "CONTRIBUTTION CREATION METAVERSE SCHOOL",
      category: "Metaverse",
      year: "2024",
      description: "Awarded for the contribution in creating and developing the Metaverse of SMA Al Kautsar.",
      issuer: "SMA Al Kautsar"
    },
    {
      id: 2,
      image: "certificates/juara1.png",
      title: "1st National Poster Design Chemistry Digital Competition",
      category: "Poster Design",
      year: "2023",
      description: "First place in the Digital Chemistry Competition",
      issuer: "Himpunan Mahasiswa Kimia, Universitas Sriwijaya"
    },
    {
      id: 3,
      image: "certificates/Juara2desainposter.jpg",
      title: "2nd National Poster Design Sosek English Competition (SEC)",
      category: "Poster Design",
      year: "2023",
      description: "2nd Winner of Poster Design in National Sosek English Competition with theme 'Discover Your Cupidity Through The Cleft of The World'",
      issuer: "Himaseperta, Faculty of Agriculture, Universitas Lampung"
    },
    {
      id: 4,
      image: "certificates/Ruanglombajuara2.png",
      title: "2nd National Student Poster Design Competition",
      category: "Poster Design",
      year: "2023",
      description: "2nd Winner of National Student Poster Design Competition organized by Ruang Lomba Nasional with the theme 'Indonesia Berkarya', held in Jakarta on July 20, 2023",
      issuer: "Ruang Lomba Nasional"
    },
    {
      id: 5,
      image: "certificates/Internationaldesignposter.png",
      title: "International Poster Design Competition",
      category: "Poster Design",
      year: "2024",
      description: "Participation in the International Poster Design Competition with the theme '2024 To Be Health The Rising Generation', organized by BEM IIKNU Tuban in the context of the 3rd anniversary of IIKNU.",
      issuer: "BEM IIKNU Tuban"
    },
    {
      id: 6,
      image: "certificates/puisirusani.png",
      title: "National Poetry Writing Competition",
      category: "Literature",
      year: "2023",
      description: "Talented Work Award in the National Online Poetry Writing Competition organized by Rumah Sastra Seni (RUSANI) with the theme 'Freedom', held on June 10-19, 2023",
      issuer: "Rumah Sastra Seni (RUSANI)"
    },
    {
      id: 7,
      image: "certificates/posterrusani.png",
      title: "National Poster Design Competition",
      category: "Poster Design",
      year: "2023",
      description: "2nd Winner of National Student Poster Design Competition organized by Ruang Lomba Nasional with the theme 'Indonesia Berkarya', held in Jakarta on July 20, 2023",
      issuer: "Ruang Lomba Nasional"
    },
    {
      id: 8,
      image: "certificates/Salinan Risma Oktaviani.png",
      title: "Flarity Scientific Poster Energy Contest",
      category: "Poster Design",
      year: "2023",
      description: "Participant in the Flarity Scientific Poster Energy Contest as part of Flarity Science Competition 2023, organized by LNG Academy, Bontang, East Kalimantan",
      issuer: "LNG Academy & Flarity Committee"
    },
    {
      id: 9,
      image: "certificates/olimpiade sastra.png",
      title: "National Literature Olympiad",
      category: "Literature",
      year: "2023",
      description: "Nominee for Best Participant in the National Literature Olympiad with the theme 'Love', organized by Pelita Aksara Indonesia & Sinar Jaya Publisher",
      issuer: "Pelita Aksara Indonesia & Sinar Jaya Publisher"
    },
    {
      id: 10,
      image: "certificates/peserta-design-poster.png",
      title: "Digital Poster Design Competition",
      category: "Poster Design",
      year: "2023",
      description: "Participant in the Digital Poster Design Competition with the theme 'Tune In to Rights: The Voice of Law in the Digital Wave', organized by UKM Fiat Justicia, Universitas Negeri Semarang",
      issuer: "UKM Fiat Justicia, Universitas Negeri Semarang"
    },
    {
      id: 11,
      image: "certificates/Sertifikat Lomba Cerpen Coconut Books 211 (1).png",
      title: "National Short Story Writing Competition",
      category: "Literature",
      year: "2023",
      description: "Participant in the National Short Story Writing Competition organized by Coconut Books on August 17, 2023",
      issuer: "Coconut Books"
    },
    {
      id: 13,
      image: "certificates/infografisggprize.png",
      title: "National Infographic Competition",
      category: "Design",
      year: "2023",
      description: "Participant in the National Infographic Competition organized by GG Prize and Javawebster Teknologi Pintar",
      issuer: "GG Prize & Javawebster Teknologi Pintar"
    }
  ];

  const filteredProjects = projects.filter((p) => {
    const q = projectSearch.trim().toLowerCase();
    if (!q) return true;
    return p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.type.toLowerCase().includes(q);
  });
  const visibleProjects = showAllProjects ? filteredProjects : filteredProjects.slice(0, 3);
  const visibleDesigns = showAllDesigns ? designs2D : designs2D.slice(0, 10);
  const visibleVideos = showAllVideos ? youtubeVideos : youtubeVideos.slice(0, 6);
  const visibleCerts = showAllCerts ? certificates : certificates.slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700;1,800&display=swap');
        * { font-family: 'Inter', sans-serif; }
        html { scroll-behavior: smooth; }
        .showcase { --spread: .6; }
        @media (min-width: 640px) { .showcase { --spread: 1; } }

        @keyframes fadeInUp { from {opacity:0;transform:translateY(40px);} to {opacity:1;transform:translateY(0);} }
        @keyframes slideInLeft { from {opacity:0;transform:translateX(-40px);} to {opacity:1;transform:translateX(0);} }
        @keyframes slideInRight { from {opacity:0;transform:translateX(40px);} to {opacity:1;transform:translateX(0);} }
        @keyframes float { 0%,100% {transform:translateY(0)} 50% {transform:translateY(-10px)} }
        @keyframes pulse { 0%,100% {transform:scale(1)} 50% {transform:scale(1.05)} }
        @keyframes shimmer { 0% {background-position:-1000px 0} 100% {background-position:1000px 0} }

        .animate-fadeInUp { animation: fadeInUp .8s ease-out forwards; }
        .animate-slideInLeft { animation: slideInLeft .8s ease-out forwards; }
        .animate-slideInRight { animation: slideInRight .8s ease-out forwards; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-custom { animation: pulse 2s ease-in-out infinite; }

        .fade-in-on-scroll { opacity:0; transform:translateY(30px); transition:all .8s cubic-bezier(.4,0,.2,1); }

        .glass { background:rgba(255,255,255,.95); backdrop-filter:blur(20px); border:1px solid rgba(0,0,0,.06); }
        .glass-dark { background:linear-gradient(135deg, #1F3FAE 0%, #142c80 100%); backdrop-filter:blur(20px); border:1px solid rgba(255,255,255,.15); }
        .shadow-elegant { box-shadow:0 20px 60px rgba(31,63,174,.12); }
        .shadow-deep { box-shadow:0 25px 80px rgba(31,63,174,.16); }
        .shadow-gold { box-shadow:0 20px 60px rgba(150,230,0,.35), 0 0 40px rgba(31,63,174,.15); }
        .hover-lift { transition:all .4s cubic-bezier(.4,0,.2,1); }
        .hover-lift:hover { transform:translateY(-12px); box-shadow:0 30px 80px rgba(31,63,174,.2); }
        .hover-scale:hover { transform:scale(1.05); }
        .hover-glow:hover { box-shadow:0 0 30px rgba(59,130,246,.35); }

        .text-gradient { background:linear-gradient(135deg,#1F3FAE 0%,#3B82F6 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
        .bg-gradient-custom { background:linear-gradient(135deg,#ffffff 0%,#f5f5f5 55%,#eef4ff 100%); }
        .grid-pattern { background-image:linear-gradient(rgba(0,0,0,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.045) 1px,transparent 1px); background-size:50px 50px; }
        .project-overlay { background:linear-gradient(135deg,rgba(31,63,174,.92) 0%,rgba(59,130,246,.88) 100%); }

        .certificate-hover { position:relative; overflow:hidden; }
        .certificate-hover::before { content:''; position:absolute; top:0; left:-100%; width:100%; height:100%; background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent); transition:left .5s; }
        .certificate-hover:hover::before { left:100%; }

        .featured-cert {
          background: linear-gradient(135deg, rgba(150,230,0,.10) 0%, rgba(150,230,0,.04) 100%);
          border: 3px solid #96E600;
          position: relative;
        }

        .featured-cert::after {
          content: '';
          position: absolute;
          top: -3px;
          left: -3px;
          right: -3px;
          bottom: -3px;
          background: linear-gradient(90deg, #96E600, #C8F25C, #96E600);
          background-size: 200% 100%;
          border-radius: 1rem;
          z-index: -1;
          animation: premiumShine 3s linear infinite;
        }

        .project-link-btn { background:rgba(255,255,255,.2); backdrop-filter:blur(10px); border:1px solid rgba(255,255,255,.3); transition:all .3s; }
        .project-link-btn:hover { background:rgba(255,255,255,.3); transform:translateY(-2px); }

        .ig-link { position:relative; display:inline-flex; align-items:center; gap:6px; transition:transform 300ms ease,color 300ms ease; }
        .ig-link:hover { transform:translateY(-2px); }
        .ig-link::after { content:""; position:absolute; left:0; bottom:-2px; width:100%; height:2px; background:linear-gradient(90deg,#3B82F6,#1F3FAE,#3B82F6); background-size:200% 100%; transform:scaleX(0); transform-origin:left; transition:transform 300ms ease; }
        .ig-link:hover::after { transform:scaleX(1); animation:igShimmer 1.2s linear infinite; }
        @keyframes igShimmer { 0% {background-position:0% 0} 100% {background-position:200% 0} }
        @keyframes premiumShine { 0% {background-position:-200% center} 100% {background-position:200% center} }

        .blob-shape { position:absolute; border-radius:9999px; filter:blur(60px); pointer-events:none; }
        .capsule-shape { position:absolute; border-radius:9999px; filter:blur(20px); pointer-events:none; }
        .rect-shape { position:absolute; border-radius:2rem; filter:blur(24px); pointer-events:none; }
        .dot-accent { position:absolute; border-radius:9999px; pointer-events:none; }
        .pill-hover { transition: background .3s ease, box-shadow .3s ease, color .3s ease; }
        .pill-hover:hover { box-shadow: 0 16px 34px rgba(26,47,181,.22); background: linear-gradient(135deg, #1A2FB5, #2D8BFF); color: #fff; }
        @keyframes pillFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pillFloat {
          0%, 100% { transform: translateY(0) rotate(var(--rot,0deg)); }
          50% { transform: translateY(-9px) rotate(var(--rot,0deg)); }
        }
        .pill-pop.pill-float { animation: pillFadeIn .6s ease-out both, pillFloat 4.5s ease-in-out infinite; }
        .brand-gradient-text { background: linear-gradient(90deg, #1A2FB5 0%, #2D8BFF 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .btn-gradient { background: linear-gradient(135deg, #0B1F5C 0%, #1F3FAE 45%, #3B9BFF 100%); transition: all .35s cubic-bezier(.4,0,.2,1); }
        .btn-gradient:hover { transform: scale(1.05); background: linear-gradient(135deg, #1F3FAE 0%, #3B9BFF 55%, #7CC4FF 100%); box-shadow: 0 20px 45px rgba(59,155,255,.45); }

        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 22s linear infinite; }
        .marquee-track:hover .animate-marquee { animation-play-state: paused; }
        .marquee-fade { -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b ${scrolled ? 'bg-white/90 backdrop-blur-xl border-gray-100 shadow-md' : 'bg-white/40 backdrop-blur-md border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2.5 hover-scale transition-transform duration-300 cursor-pointer" onClick={() => goToPage('home')}>
              <div className="w-9 h-9 rounded-xl btn-gradient flex items-center justify-center text-white font-black text-sm shrink-0">RO</div>
              <div className="leading-none">
                <p className="brand-gradient-text text-sm font-black tracking-wide">RISMA</p>
                <p className="text-[10px] font-bold text-gray-400 tracking-[0.2em]">PORTFOLIO</p>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-8">
              {[
                { label: 'Home', page: 'home' },
                { label: 'About', page: 'about' },
                { label: 'Projects', page: 'projects' },
                { label: 'Services', page: 'services' },
              ].map((item) => (
                <button
                  key={item.page}
                  onClick={() => goToPage(item.page)}
                  className={`relative pb-1 text-sm font-semibold transition-colors duration-300 ${
                    currentPage === item.page ? 'text-[#1A2FB5]' : 'text-gray-600 hover:text-[#1A2FB5]'
                  }`}
                >
                  {item.label}
                  <span
                    className="absolute left-0 -bottom-0.5 h-0.5 bg-[#96E600] rounded-full transition-all duration-300"
                    style={{ width: currentPage === item.page ? '100%' : '0%' }}
                  ></span>
                </button>
              ))}
            </div>

            <div className="hidden lg:block">
              <button
                onClick={() => goToPage('home', 'contact')}
                className="btn-gradient text-white px-6 py-2.5 rounded-full font-semibold text-sm shadow-md hover-scale transition-transform duration-300"
              >
                Contact
              </button>
            </div>

            <button
              className="lg:hidden p-2 rounded-full text-gray-700 hover:bg-[#F5F5F5] transition-all duration-300 hover-scale"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl shadow-xl border-b border-gray-100 animate-fadeInUp">
              <div className="px-4 py-4 space-y-2">
                {[
                  { label: 'Home', page: 'home' },
                  { label: 'About', page: 'about' },
                  { label: 'Services', page: 'services' },
                  { label: 'Projects', page: 'projects' },
                  { label: 'Contact', page: 'home', anchor: 'contact' },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => goToPage(item.page, item.anchor)}
                    className={`block w-full text-left px-4 py-3 rounded-xl transition-all font-medium hover-scale ${
                      currentPage === item.page && !item.anchor ? 'bg-[#F5F5F5] text-[#1A2FB5]' : 'text-gray-700 hover:bg-[#F5F5F5] hover:text-[#1A2FB5]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      {currentPage === 'home' && (
      <>
      <section id="home" className="relative bg-white overflow-hidden min-h-screen flex flex-col pt-24">
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none"></div>

        <div className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 sm:px-10 flex flex-col">
          <div className="flex justify-between items-center text-[11px] sm:text-xs text-gray-500 font-medium py-6">
            <span>Portofolio</span>
            <span>[ 2026 ]</span>
            <span>Graphic Design</span>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center py-8">
            <h1 className="text-[17vw] sm:text-[120px] lg:text-[156px] font-black leading-none tracking-tight text-[#1F3FAE] text-center">
              Porto<span className="italic font-normal text-[#1A2FB5]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>folio</span>
            </h1>

            <div className="showcase relative mt-8 w-full max-w-3xl h-[300px] sm:h-[380px] flex items-center justify-center">
              {showcaseCards.map((card, idx) => (
                <div
                  key={idx}
                  className="absolute top-[40%] sm:top-1/2 left-1/2 w-28 sm:w-48 aspect-[3/4] rounded-xl overflow-hidden shadow-2xl border-4 border-white transition-transform duration-500 hover:scale-105 hover:z-30"
                  style={{ transform: `translate(-50%, -50%) translateX(calc(${card.x} * var(--spread))) rotate(${card.rot})`, zIndex: card.z }}
                >
                  <img src={card.image} alt="" className="w-full h-full object-cover" />
                </div>
              ))}

              <p className="hidden sm:block absolute right-0 top-2 text-sm text-gray-600 italic leading-snug z-40">
                a curated collection<br />of creative showcases
              </p>

              <div className="absolute left-0 bottom-0 flex items-end gap-3 z-40">
                <span className="text-4xl sm:text-5xl font-black text-[#1F3FAE] leading-[0.9]">20<br />26</span>
                <span className="text-xs text-gray-600 leading-snug">selected<br /><b className="text-gray-900">works</b></span>
              </div>

              <div className="hidden md:block absolute right-0 bottom-0 bg-[#1F3FAE] text-white rounded-xl p-4 w-48 shadow-xl z-40">
                {['Graphic Design', 'Social Media Design', 'Presentation Design', 'UI Design'].map((item) => (
                  <p key={item} className="text-xs py-1.5 border-b border-white/20 last:border-b-0">{item}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center text-[11px] sm:text-xs text-gray-500 font-medium py-6">
            <span>Risma</span>
            <span>[ Selected ]</span>
            <span>Works</span>
          </div>
        </div>
      </section>

      <section className="relative min-h-screen bg-[#05060F] text-white overflow-hidden flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
        <img src="profile/hero-risma.png" alt="" className="absolute inset-0 w-full h-full object-cover object-[50%_30%] grayscale opacity-50" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(5,6,15,.55) 0%, rgba(5,6,15,.35) 40%, rgba(5,6,15,.85) 100%)' }}></div>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 55% 45% at 100% 0%, rgba(31,63,174,.75) 0%, transparent 70%), radial-gradient(ellipse 50% 45% at 0% 100%, rgba(31,63,174,.7) 0%, transparent 70%)' }}></div>

        <div className="relative z-10 flex justify-between items-center px-6 sm:px-10 pt-24 pb-6 text-sm sm:text-base text-white/85 font-normal">
          <span>Portofolio</span>
          <span className="hidden sm:block text-center leading-tight text-sm">Design by<br /><span className="font-semibold">Risma Oktaviani</span></span>
          <span>&copy;2026</span>
        </div>

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-16">
          <h2 className="font-light text-white max-w-[640px] text-[26px] sm:text-[36px] lg:text-[46px] leading-[1.3] sm:leading-[1.05] tracking-[-0.02em]">
            Hi, I'm <span className="italic font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Risma.</span>
            <br />
            a <span className="italic font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Graphic Designer</span> based in Indonesia. Here you can see some of my latest design &amp; projects.
          </h2>
          <div className="mt-10">
            <PrimaryButton onClick={() => goToPage('projects')}>
              <Play className="w-5 h-5" />
              View Portfolio
            </PrimaryButton>
          </div>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-4 px-6 sm:px-10 pb-10 pt-6 text-sm sm:text-base text-white/85">
          <a href="https://instagram.com/Ribloozy.ovnn" target="_blank" rel="noopener noreferrer" className="hover:text-[#96E600] transition-colors">@Ribloozy.ovnn</a>
          <a href="https://www.linkedin.com/in/risma-oktaviani-23052b30a/" target="_blank" rel="noopener noreferrer" className="hover:text-[#96E600] transition-colors">LinkedIn</a>
          <a href="tel:0896-8424-5977" className="hover:text-[#96E600] transition-colors">(+62) 896-8424-5977</a>
        </div>
      </section>
      </>
      )}

      {/* About */}
      {currentPage === 'about' && (
      <section id="about" className="pt-28 pb-14 sm:pb-16 bg-white relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-40"></div>
        <div className="hidden lg:block blob-shape bg-gradient-to-br from-blue-50 to-gray-100 opacity-70" style={{ top: '5%', right: '-120px', width: 360, height: 360 }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8 fade-in-on-scroll">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1F3FAE] mb-6">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-24 h-1.5 bg-[#96E600] mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-[34%_66%] gap-10 lg:gap-12 items-start">
            {/* Left ~34% — large photo card, caption info below */}
            <div className="fade-in-on-scroll">
              <div className="bg-white rounded-[24px] shadow-elegant p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <img
                  src="profile/RISMA OKTAVIANI.png"
                  alt="Risma Oktaviani"
                  className="w-full h-[380px] sm:h-[420px] object-contain rounded-[18px]"
                />
              </div>

              <div className="mt-5">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Risma Oktaviani</h3>
                <div className="space-y-2.5 text-sm text-gray-600 leading-relaxed">
                  <p>Bachelor's degree graduate in Informatics from Indonesian Technocrat University, with a strong focus on Creative Design, 3D Modeling, and Content Strategy.</p>
                  <p>Experienced in graphic design, creating engaging visual content, developing branding materials, and delivering creative solutions for digital and marketing needs.</p>
                  <p>Combining technical expertise with creative vision to craft impactful, user-centered, and meaningful digital experiences.</p>
                </div>

                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100 text-gray-600">
                  <MapPin className="w-4 h-4 text-[#1F3FAE]" />
                  <span className="font-medium text-sm">Lampung, Indonesia</span>
                </div>
              </div>
            </div>

            {/* Right ~66% — stats, then tabbed Experience / Education / Skills */}
            <div className="fade-in-on-scroll">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white border border-gray-100 rounded-[16px] shadow-sm p-4 sm:p-5 flex flex-col justify-center">
                  <p className="text-2xl font-black text-[#1F3FAE]">{projects.length}+</p>
                  <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">3D Projects</p>
                </div>
                <div className="bg-white border border-gray-100 rounded-[16px] shadow-sm p-4 sm:p-5 flex flex-col justify-center">
                  <p className="text-2xl font-black text-[#1F3FAE]">{certificates.length}+</p>
                  <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">Certificates</p>
                </div>
              </div>

              <div className="bg-white rounded-[24px] shadow-elegant p-6 sm:p-8">
                <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-100 pb-4">
                  {[
                    { id: 'experience', label: 'Experience', icon: Briefcase },
                    { id: 'education', label: 'Education & Activities', icon: GraduationCap },
                    { id: 'skills', label: 'Skills & Competencies', icon: Wrench },
                  ].map((tab) => {
                    const TabIcon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setAboutTab(tab.id)}
                        className={`w-full sm:w-auto justify-center inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                          aboutTab === tab.id ? 'btn-gradient text-white shadow-md' : 'bg-[#F5F5F5] text-gray-600 hover:text-[#1F3FAE]'
                        }`}
                      >
                        <TabIcon className="w-4 h-4" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {aboutTab === 'experience' && (
                  <div>
                    {experiences.map((exp, idx) => (
                      <div key={idx} className="relative pl-6 pb-4 last:pb-0 border-l border-gray-200 last:border-l-0">
                        <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-[#1F3FAE]"></div>
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="inline-block px-2 py-0.5 bg-[#96E600] text-[#1F3FAE] text-[10px] font-bold uppercase tracking-wide rounded-full">{exp.type}</span>
                          {exp.period && <span className="text-xs text-gray-400">{exp.period}</span>}
                        </div>
                        <h5 className="font-bold text-gray-900 text-[15px] leading-snug mt-1">{exp.role}</h5>
                        <p className="text-blue-600 font-medium text-sm">{exp.org}</p>
                      </div>
                    ))}
                  </div>
                )}

                {aboutTab === 'education' && (
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 mb-4">
                      <div>
                        <h5 className="font-bold text-gray-900 text-[15px] mb-0.5">{education.school}</h5>
                        <p className="text-gray-600 text-sm">{education.degree}</p>
                        <p className="text-gray-400 text-xs mt-1">{education.period}</p>
                      </div>
                      <p className="text-gray-500 text-sm font-medium shrink-0">{education.gpa}</p>
                    </div>

                    <h4 className="text-sm font-bold text-[#1F3FAE] uppercase tracking-wider mb-3">Highlights</h4>
                    <ul className="space-y-3 pb-5 mb-5 border-b border-gray-100">
                      {education.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
                          <span className="w-7 h-7 rounded-lg bg-[#96E600]/15 flex items-center justify-center shrink-0 mt-0.5">
                            <Award className="w-3.5 h-3.5 text-[#3A6B00]" />
                          </span>
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <h4 className="text-sm font-bold text-[#1F3FAE] uppercase tracking-wider mb-3">Organizational Experience</h4>
                    <ul className="space-y-3 mb-6">
                      {organizations.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1F3FAE] mt-2 shrink-0"></span>
                          <div>
                            <p className="font-bold text-gray-900">{item.role}</p>
                            <p className="text-gray-600">{item.org}</p>
                            <p className="text-gray-400 text-xs">{item.period}</p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <h4 className="text-sm font-bold text-[#1F3FAE] uppercase tracking-wider mb-3">Activities & Societies</h4>
                    <ul className="space-y-2 mb-6">
                      {education.activities.map((activity, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1F3FAE] mt-2 shrink-0"></span>
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {aboutTab === 'skills' && (
                  <div className="flex flex-wrap gap-4">
                    {tools.map((tool) => (
                      <div
                        key={tool.name}
                        title={tool.name}
                        className="w-20 h-20 sm:w-[88px] sm:h-[88px] bg-white border border-gray-100 rounded-[16px] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:scale-105 flex items-center justify-center p-3.5 shrink-0"
                      >
                        <img src={tool.icon} alt={tool.name} className="w-full h-full object-contain" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Specialties / Social Media */}
      {currentPage === 'services' && (
      <section id="social-media" className="pt-28 pb-16 sm:pb-24 bg-gradient-custom relative overflow-hidden">
        <div className="hidden lg:block blob-shape bg-gradient-to-br from-blue-100/60 to-gray-100/60" style={{ top: '-100px', left: '-100px', width: 320, height: 320 }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10 sm:mb-20 fade-in-on-scroll">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1F3FAE] mb-6">
              Creative <span className="text-gradient">Specialties</span>
            </h2>
            <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive creative solutions spanning digital design, 3D environments, and strategic content development
            </p>
            <div className="w-24 h-1.5 bg-[#96E600] mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {specialties.map((specialty, idx) => {
              const IconComponent = specialty.icon;
              return (
                <div key={idx} className="glass p-8 rounded-2xl shadow-elegant hover-lift fade-in-on-scroll hover-glow transition-all duration-500">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#1F3FAE] to-[#3B82F6] rounded-2xl flex items-center justify-center mb-6 hover-scale transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{specialty.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{specialty.description}</p>
                  <div className="space-y-2">
                    {specialty.skills.map((skill, skillIdx) => (
                      <div key={skillIdx} className="flex items-center gap-3 hover-scale transition-transform duration-200">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-gray-700 font-medium text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>
      )}

      {/* Projects (3D Environment) */}
      {currentPage === 'projects' && (
      <>
      <section id="projects" className="pt-28 pb-16 sm:pb-24 bg-white relative overflow-hidden">
        <div className="hidden lg:block rect-shape bg-gradient-to-br from-gray-100 to-blue-100 opacity-80 rotate-6" style={{ top: '8%', right: '-60px', width: 220, height: 220 }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#1F3FAE] mb-3">My Portfolio</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1F3FAE] mb-6">
              Featured <span className="text-gradient">Projects 3D </span>
            </h2>
            <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Immersive 3D environments and digital experiences that push creative boundaries
            </p>
            <div className="w-24 h-1.5 bg-[#96E600] mx-auto rounded-full mt-6"></div>
          </div>

          <div className="max-w-xl mx-auto mb-16">
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={projectSearch}
                onChange={(e) => setProjectSearch(e.target.value)}
                placeholder="Search by project title or category..."
                className="w-full pl-12 pr-5 py-4 bg-[#F5F5F5] border border-gray-200 rounded-full text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1F3FAE]/30 focus:border-[#1F3FAE] transition-all"
              />
            </div>
          </div>

          {visibleProjects.length === 0 && (
            <p className="text-center text-gray-500">No projects match your search.</p>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProjects.map((project, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-gray-200 hover:border-[#1F3FAE] transition-all duration-300 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(31,63,174,.18)] flex flex-col"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden h-56">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/800x500/F4F6FA/8A8A8A?text=No+Preview";
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Category */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#EEF5FF] text-[#1F3FAE] text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Year */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-[#96E600] text-[#163300] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {project.year}
                    </span>
                  </div>

                  {/* Hover Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                    <button className="bg-white text-[#1F3FAE] px-5 py-3 rounded-full font-semibold shadow-xl flex items-center gap-2">
                      <Eye size={18} />
                      View Project
                    </button>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Title */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-[#1F3FAE] leading-snug">
                      {project.title}
                    </h3>

                    {project.demoLink && (
                      <ExternalLink
                        size={18}
                        className="text-[#1F3FAE] flex-shrink-0"
                      />
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-7 mt-3 line-clamp-3 flex-1">
                    {project.description}
                  </p>

                  {/* TECH STACK */}
                  {project.tools && (
                    <>
                      <div className="flex items-center gap-2 mt-5 mb-3 text-sm font-semibold text-gray-700">
                        <Wrench size={16} />
                        {project.tools.length} Technologies
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.tools.slice(0, 6).map((tool, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium"
                          >
                            {tool}
                          </span>
                        ))}

                        {project.tools.length > 6 && (
                          <span className="px-3 py-1 rounded-full bg-[#EEF5FF] text-[#1F3FAE] text-xs font-semibold">
                            +{project.tools.length - 6}
                          </span>
                        )}
                      </div>
                    </>
                  )}

                  {/* FOOTER */}
                  <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-gray-500 text-xs">
                        <Layers size={14} />
                        {project.type}
                      </div>

                      <div className="flex items-center gap-2 text-gray-500 text-xs">
                        <Calendar size={14} />
                        {project.year}
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();

                        if (project.demoLink)
                          window.open(project.demoLink, "_blank");
                      }}
                      className="text-[#1F3FAE] font-semibold text-sm hover:underline flex items-center gap-2 whitespace-nowrap"
                    >
                      Live Demo
                      <ExternalLink size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Lihat selanjutnya / Lihat lebih sedikit */}
          {filteredProjects.length > 3 && (
            <div className="text-center mt-10">
              <button
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="bg-[#1F3FAE] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#16308c] transition-all hover-lift"
              >
                {showAllProjects ? 'Tampilkan lebih sedikit' : 'Lihat selanjutnya'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 2D Design Works */}
      <section id="designs" className="py-16 sm:py-24 bg-gradient-custom relative overflow-hidden">
        <div className="hidden lg:block capsule-shape bg-gradient-to-r from-blue-200/60 to-gray-200/60" style={{ bottom: '10%', left: '-60px', width: 220, height: 70 }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14 fade-in-on-scroll">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#1F3FAE] mb-3">Creative Works</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1F3FAE] mb-6">
              2D <span className="text-gradient">Design Works</span>
            </h2>
            <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Posters, flyers, and graphic design materials for campaigns, branding, and visual communication
            </p>
            <div className="w-24 h-1.5 bg-[#96E600] mx-auto rounded-full mt-6"></div>
          </div>

          {/* Grid kartu desain, konsisten dengan kartu Projects */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {visibleDesigns.map((design, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedDesignIndex(designs2D.indexOf(design))}
                className="group bg-white rounded-2xl shadow-elegant hover-lift cursor-pointer overflow-hidden hover-glow transition-all duration-500 flex flex-col"
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={design.image}
                    alt={design.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <span className="btn-gradient text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 flex items-center gap-2">
                      <Eye size={14} />
                      View Design
                    </span>
                  </div>
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <span className="self-start bg-blue-50 text-[#1F3FAE] px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide mb-2">
                    {design.category}
                  </span>
                  <h3 className="font-bold text-sm text-[#1F3FAE] leading-tight mb-3 flex-1 line-clamp-2">
                    {design.title}
                  </h3>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-[#1F3FAE] text-xs font-bold uppercase tracking-wide">View Design &rarr;</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Lihat selanjutnya / Lihat lebih sedikit */}
          {designs2D.length > 10 && (
            <div className="text-center mt-10">
              {!showAllDesigns ? (
                <button
                  onClick={() => setShowAllDesigns(true)}
                  className="bg-[#1F3FAE] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#16308c] transition-all hover-lift"
                >
                  Lihat selanjutnya
                </button>
              ) : (
                <button
                  onClick={() => { setShowAllDesigns(false); window.scrollTo({ top: document.getElementById('designs').offsetTop - 80, behavior: 'smooth' }); }}
                  className="border-2 border-[#1F3FAE] text-[#1F3FAE] px-6 py-3 rounded-xl font-semibold hover:bg-[#1F3FAE] hover:text-white transition-all hover-lift mt-4"
                >
                  Tampilkan lebih sedikit
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* YouTube Videos */}
      <section id="videos" className="py-16 sm:py-24 bg-white relative overflow-hidden">
        <div className="hidden lg:block blob-shape bg-gradient-to-br from-blue-100 to-gray-100 opacity-80" style={{ bottom: '-80px', right: '-80px', width: 280, height: 280 }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1F3FAE] mb-6">
              Video <span className="text-gradient">Showcase</span>
            </h2>
            <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Creative process documentation, tutorials, and metaverse project showcases in video format.
            </p>
            <div className="w-24 h-1.5 bg-[#96E600] mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleVideos.map((video, idx) => (
              <div key={idx} className="group bg-white rounded-2xl shadow-elegant hover-lift overflow-hidden hover-glow transition-all duration-500">
                <div className="relative aspect-video overflow-hidden bg-gray-900">
                  {activeVideo === video.videoId ? (
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <button
                      onClick={() => setActiveVideo(video.videoId)}
                      className="absolute inset-0 w-full h-full group/play"
                      aria-label={`Play ${video.title}`}
                    >
                      <img
                        src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                        alt={video.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                        <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-xl group-hover/play:scale-110 transition-transform duration-300">
                          <Play className="w-7 h-7 text-white ml-1" fill="white" />
                        </div>
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="glass text-[#1F3FAE] px-3 py-1.5 rounded-full text-sm font-bold">{video.category}</span>
                      </div>
                    </button>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">{video.title}</h3>
                </div>
              </div>
            ))}
          </div>

          {youtubeVideos.length > 6 && (
            <div className="text-center mt-10">
              {!showAllVideos ? (
                <button
                  onClick={() => setShowAllVideos(true)}
                  className="bg-[#1F3FAE] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#16308c] transition-all hover-lift"
                >
                  Lihat selanjutnya
                </button>
              ) : (
                <button
                  onClick={() => { setShowAllVideos(false); setActiveVideo(null); window.scrollTo({ top: document.getElementById('videos').offsetTop - 80, behavior: 'smooth' }); }}
                  className="border-2 border-[#1F3FAE] text-[#1F3FAE] px-6 py-3 rounded-xl font-semibold hover:bg-[#1F3FAE] hover:text-white transition-all hover-lift mt-4"
                >
                  Tampilkan lebih sedikit
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Certificates */}
      <section id="certificates" className="py-16 sm:py-24 bg-gradient-custom relative overflow-hidden">
        <div className="hidden lg:block blob-shape bg-gradient-to-br from-blue-100/60 to-gray-100/60" style={{ top: '-90px', right: '-90px', width: 300, height: 300 }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1F3FAE] mb-6">
              Certificates & <span className="text-gradient">Recognition</span>
            </h2>
            <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Continuous learning and professional development in creative and technical fields
            </p>
            <div className="w-24 h-1.5 bg-[#96E600] mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCerts.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className={`glass p-6 rounded-2xl hover-lift cursor-pointer certificate-hover transition-all duration-500 ${
                  cert.featured ? 'featured-cert shadow-gold' : 'shadow-elegant hover-glow'
                }`}
              >
                {cert.featured && (
                  <div className="flex items-center justify-center mb-3">
                    <span className="bg-[#96E600] text-[#1A1A1A] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wide shadow-lg flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      Professional Certification
                    </span>
                  </div>
                )}
                <div className="h-48 bg-gray-50 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden hover-scale transition-transform duration-300">
                  <img src={cert.image} alt={cert.title} className="w-full h-full object-contain rounded-xl transition-transform duration-500 hover:scale-110" />
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`inline-block px-2 py-1 text-xs font-bold rounded-full hover-scale transition-transform duration-200 ${
                      cert.featured ? 'bg-[#96E600]/25 text-[#3A6B00]' : 'bg-[#F5F5F5] text-[#1F3FAE]'
                    }`}>{cert.category}</span>
                    <span className="text-gray-500 text-xs font-medium">{cert.year}</span>
                  </div>
                  <p className="text-gray-900 font-bold text-sm leading-tight mb-2">{cert.title}</p>
                  <p className="text-gray-600 text-xs">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            {!showAllCerts ? (
              <button
                onClick={() => setShowAllCerts(true)}
                className="bg-[#1F3FAE] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#16308c] transition-all hover-lift"
              >
                Lihat selanjutnya
              </button>
            ) : (
              <button
                onClick={() => { setShowAllCerts(false); window.scrollTo({ top: document.getElementById('certificates').offsetTop - 80, behavior: 'smooth' }); }}
                className="border-2 border-[#1F3FAE] text-[#1F3FAE] px-6 py-3 rounded-xl font-semibold hover:bg-[#1F3FAE] hover:text-white transition-all hover-lift mt-4"
              >
                Tampilkan lebih sedikit
              </button>
            )}
          </div>
        </div>
      </section>
      </>
      )}

      {/* Design Gallery Lightbox */}
      {selectedDesignIndex !== null && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fadeInUp" onClick={() => setSelectedDesignIndex(null)}>
          <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
              <div>
                <p className="text-[#1F3FAE] text-xs font-bold uppercase tracking-wider">Creative Design Gallery &bull; {designs2D[selectedDesignIndex].category}</p>
                <h3 className="text-gray-900 text-lg sm:text-xl font-bold">{designs2D[selectedDesignIndex].title}</h3>
              </div>
              <button
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-all hover-scale shrink-0 ml-4"
                onClick={() => setSelectedDesignIndex(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative bg-gray-50 flex items-center justify-center p-6 sm:p-8" style={{ minHeight: '320px' }}>
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md border border-gray-200 hover:bg-gray-50 text-gray-600 flex items-center justify-center transition-all hover-scale z-10"
                onClick={() => setSelectedDesignIndex((selectedDesignIndex - 1 + designs2D.length) % designs2D.length)}
              >
                <ChevronDown className="w-5 h-5 rotate-90" />
              </button>
              <img
                src={designs2D[selectedDesignIndex].image}
                alt={designs2D[selectedDesignIndex].title}
                className="max-h-[55vh] w-auto object-contain rounded-xl shadow-lg"
              />
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md border border-gray-200 hover:bg-gray-50 text-gray-600 flex items-center justify-center transition-all hover-scale z-10"
                onClick={() => setSelectedDesignIndex((selectedDesignIndex + 1) % designs2D.length)}
              >
                <ChevronDown className="w-5 h-5 -rotate-90" />
              </button>
              <span className="absolute bottom-4 right-4 text-gray-500 text-xs font-semibold bg-white shadow-sm border border-gray-200 px-2.5 py-1 rounded-full">
                {selectedDesignIndex + 1} / {designs2D.length}
              </span>
            </div>

            <div className="flex gap-2 px-6 py-4 border-t border-gray-100 overflow-x-auto shrink-0">
              {designs2D.map((design, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedDesignIndex(idx)}
                  className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${idx === selectedDesignIndex ? 'border-[#1F3FAE]' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={design.image} alt={design.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Certificate Lightbox */}
      {selectedCert && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeInUp" onClick={() => setSelectedCert(null)}>
          <button className="fixed top-6 right-6 text-white hover:text-blue-400 transition-colors z-10 hover-scale" onClick={() => setSelectedCert(null)}>
            <X size={32} />
          </button>
          <div className="max-w-4xl w-full my-8 hover-scale transition-transform duration-300" onClick={(e) => e.stopPropagation()}>
            <img src={selectedCert.image} alt={selectedCert.title} className="w-full h-auto max-h-[80vh] object-contain rounded-2xl shadow-2xl hover-glow mb-6" />
            <div className="text-center bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl">
              <div className="flex items-center justify-center gap-4 mb-3">
                <span className={`inline-block px-4 py-2 text-sm font-bold rounded-full hover-scale transition-transform duration-200 ${
                  selectedCert.featured ? 'bg-[#96E600] text-[#1A1A1A]' : 'bg-[#1F3FAE] text-white'
                }`}>{selectedCert.category}</span>
                <span className="text-blue-300 font-medium">{selectedCert.year}</span>
              </div>
              <h3 className="text-white text-2xl font-bold mb-2">{selectedCert.title}</h3>
              <p className="text-blue-200 mb-2">{selectedCert.description}</p>
              <p className="text-blue-300 text-sm">Issued by {selectedCert.issuer}</p>
            </div>
          </div>
        </div>
      )}

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fadeInUp" onClick={() => setSelectedProject(null)}>
          <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
              <div>
                <p className="text-[#1F3FAE] text-xs font-bold uppercase tracking-wider">Project Gallery &bull; {selectedProject.category}</p>
                <h3 className="text-gray-900 text-lg sm:text-xl font-bold">{selectedProject.title}</h3>
              </div>
              <button
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-all hover-scale shrink-0 ml-4"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="bg-gray-50 flex items-center justify-center p-6 sm:p-8 shrink-0">
              <img src={selectedProject.image} alt={selectedProject.title} className="max-h-[40vh] w-auto object-contain rounded-xl shadow-lg" />
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-blue-50 text-[#1F3FAE] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">{selectedProject.type}</span>
                <span className="text-gray-400 text-xs font-semibold">{selectedProject.year}</span>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">{selectedProject.description}</p>

              <h4 className="text-sm font-bold text-[#1F3FAE] uppercase tracking-wider mb-3">Technologies & Tools</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tools.map((tool, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-[#F5F5F5] text-[#1F3FAE] rounded-lg text-sm font-semibold border border-gray-200">
                    {tool}
                  </span>
                ))}
              </div>

              {selectedProject.demoLink && (
                <a href={selectedProject.demoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#1F3FAE] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#16308c] transition-all hover-lift">
                  <ExternalLink size={18} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Who I Am teaser (Home) */}
      {currentPage === 'home' && (
      <section className="py-16 sm:py-24 bg-gradient-custom relative overflow-hidden">
        <div className="hidden lg:block blob-shape bg-gradient-to-br from-blue-100/60 to-gray-100/60" style={{ top: '-80px', right: '-100px', width: 300, height: 300 }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14 fade-in-on-scroll">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#1F3FAE] mb-3">Who I Am</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-2 leading-tight">
              Designer by Craft, <br className="hidden sm:block" />
              <span className="text-gradient">Storyteller by Passion</span>
            </h2>
            <div className="w-24 h-1.5 bg-[#96E600] mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-5 gap-6 mb-16">
            {/* Bio panel */}
            <div className="lg:col-span-3 fade-in-on-scroll">
              <div className="bg-white rounded-[24px] shadow-elegant p-8 sm:p-10 h-full flex flex-col justify-center">
                <p className="text-gray-600 leading-relaxed mb-4">
                  Lulusan S1 Informatika dari Universitas Teknokrat Indonesia dengan fokus pada Creative Design, 3D Modeling, dan Content Strategy.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Memadukan keahlian teknis dengan visi kreatif untuk menghasilkan karya visual yang berdampak, mudah dipahami pengguna, dan bermakna.
                </p>

                <div className="grid sm:grid-cols-2 gap-5 mb-8 pt-6 border-t border-gray-100">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#F5F5F5] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4.5 h-4.5 text-[#1F3FAE]" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400 mb-0.5">Education</p>
                      <p className="font-bold text-gray-900 text-sm leading-snug">{education.school}</p>
                      <p className="text-gray-500 text-xs">{education.degree}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#F5F5F5] flex items-center justify-center shrink-0">
                      <Briefcase className="w-4.5 h-4.5 text-[#1F3FAE]" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400 mb-0.5">Work Experience</p>
                      <p className="font-bold text-gray-900 text-sm leading-snug">{experiences[0].role}</p>
                      <p className="text-gray-500 text-xs">{experiences[0].org}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => goToPage('about')}
                  className="self-start inline-flex items-center gap-2 border-2 border-[#1F3FAE] text-[#1F3FAE] px-6 py-3 rounded-xl font-semibold hover:bg-[#1F3FAE] hover:text-white transition-all hover-lift"
                >
                  Explore My Journey
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="lg:col-span-2 fade-in-on-scroll grid grid-cols-2 lg:grid-cols-1 gap-5">
              <div className="bg-white border border-gray-100 rounded-[20px] shadow-sm p-6 flex flex-col items-center justify-center text-center hover-lift transition-all duration-300 flex-1">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1F3FAE] to-[#3B82F6] rounded-2xl flex items-center justify-center mb-3">
                  <Layers className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-black text-[#1F3FAE]">{projects.length}+</p>
                <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mt-1">3D Projects</p>
              </div>
              <div className="bg-white border border-gray-100 rounded-[20px] shadow-sm p-6 flex flex-col items-center justify-center text-center hover-lift transition-all duration-300 flex-1">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1F3FAE] to-[#3B82F6] rounded-2xl flex items-center justify-center mb-3">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-black text-[#1F3FAE]">{certificates.length}+</p>
                <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mt-1">Certificates</p>
              </div>
            </div>
          </div>

          {/* Tools & collaborations marquee */}
          <div className="fade-in-on-scroll">
            <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">Tools &amp; Collaborations</p>
            <div className="marquee-track marquee-fade overflow-hidden">
              <div className="flex items-center gap-4 w-max animate-marquee">
                {[...tools, ...tools].map((tool, idx) => (
                  <div key={idx} className="shrink-0 flex items-center gap-3 bg-white border border-gray-100 shadow-sm rounded-2xl px-5 py-3">
                    <img src={tool.icon} alt={tool.name} className="w-7 h-7 object-contain shrink-0" />
                    <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Contact */}
      {currentPage === 'home' && (
      <section id="contact" className="py-16 sm:py-24 bg-white relative overflow-hidden">
        <div className="hidden lg:block blob-shape bg-gradient-to-br from-blue-100 via-gray-100 to-white opacity-80" style={{ top: '-100px', left: '-100px', width: 320, height: 320 }}></div>
        <div className="hidden lg:block capsule-shape bg-gradient-to-r from-blue-200/50 to-gray-200/50" style={{ bottom: '5%', right: '-60px', width: 200, height: 64 }}></div>
        <div className="hidden lg:block dot-accent bg-[#96E600]" style={{ top: '20%', right: '15%', width: 14, height: 14 }}></div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left — heading, blurb, social icons */}
            <div className="fade-in-on-scroll text-center lg:text-left">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#1F3FAE] mb-3">Get In Touch</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 leading-tight">
                <span className="text-[#1F3FAE]">Let's Create</span><br />
                <span className="text-gradient">Together</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-md mx-auto lg:mx-0 leading-relaxed mb-8">
                Ready to transform your creative vision into stunning digital reality. Reach out and let's bring your ideas to life.
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <a href="tel:0896-8424-5977" aria-label="Phone" className="w-12 h-12 bg-[#F5F5F5] hover:bg-[#1F3FAE] text-[#1F3FAE] hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 hover-scale">
                  <Phone size={20} />
                </a>
                <a href="https://instagram.com/Ribloozy.ovnn" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-12 h-12 bg-[#F5F5F5] hover:bg-[#1F3FAE] text-[#1F3FAE] hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 hover-scale">
                  <Instagram size={20} />
                </a>
                <a href="https://www.linkedin.com/in/risma-oktaviani-23052b30a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-12 h-12 bg-[#F5F5F5] hover:bg-[#1F3FAE] text-[#1F3FAE] hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 hover-scale">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            {/* Right — instant collaboration channels card */}
            <div className="fade-in-on-scroll glass-dark rounded-2xl p-6 sm:p-8 shadow-deep">
              <h3 className="text-white font-bold text-lg mb-5">Instant Collaboration Channels</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <a
                  href="https://wa.me/6289684245977"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500/10 border border-green-400/30 hover:border-green-400/60 rounded-2xl p-6 text-center transition-all duration-300 hover-scale hover:bg-green-500/15"
                >
                  <MessageCircle className="w-9 h-9 mx-auto mb-3 text-green-400" />
                  <p className="text-white font-bold mb-1">Chat on WhatsApp</p>
                  <p className="text-green-300 text-xs font-semibold uppercase tracking-wide">Fast Response</p>
                </a>
                <a
                  href="https://instagram.com/Ribloozy.ovnn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-500/10 border border-blue-400/30 hover:border-blue-400/60 rounded-2xl p-6 text-center transition-all duration-300 hover-scale hover:bg-blue-500/15"
                >
                  <Instagram className="w-9 h-9 mx-auto mb-3 text-blue-300" />
                  <p className="text-white font-bold mb-1">DM on Instagram</p>
                  <p className="text-blue-300 text-xs font-semibold uppercase tracking-wide">Formal Inquiry</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Footer */}
      <footer className="bg-[#0F1C4D] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid sm:grid-cols-3 gap-10">
            <div>
              <h3 className="text-[#96E600] font-black text-lg mb-2 tracking-wide">RISMA OKTAVIANI</h3>
              <p className="text-blue-200 font-semibold text-sm mb-3">Creative Designer & 3D Specialist</p>
              <p className="text-blue-300/70 text-sm leading-relaxed">Crafting immersive digital experiences and visual solutions since 2022.</p>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Links</h4>
              <div className="flex flex-col gap-2.5">
                {[
                  { label: 'Home', page: 'home' },
                  { label: 'About', page: 'about' },
                  { label: 'Projects', page: 'projects' },
                  { label: 'Contact', page: 'home', anchor: 'contact' },
                ].map((item) => (
                  <button key={item.label} onClick={() => goToPage(item.page, item.anchor)} className="text-blue-300/80 hover:text-[#96E600] text-sm text-left transition-colors w-fit">
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact</h4>
              <div className="flex items-center gap-2 text-blue-300/80 text-sm mb-2.5">
                <MapPin className="w-4 h-4 text-[#96E600] shrink-0" />
                Lampung, Indonesia
              </div>
              <div className="flex items-center gap-2 text-blue-300/80 text-sm">
                <Phone className="w-4 h-4 text-[#96E600] shrink-0" />
                0896-8424-5977
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-12 pt-6 text-center text-blue-300/50 text-xs">
            © {new Date().getFullYear()} Risma Oktaviani. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 btn-gradient rounded-full shadow-xl flex items-center justify-center text-white hover-scale animate-fadeInUp"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
};

export default Portfolio;