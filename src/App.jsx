import React, { useState } from 'react';

export default function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  // State to control Resume Modal open/close status
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const pipelineProjects = [
    {
      id: "01",
      title: "Tech Zone",
      type: "Tech Blog / Knowledge Platform",
      desc: "A platform to share latest tech news, tutorials, and programming tips.",
      status: "Active",
      icon: (
        <svg className="w-5 h-5 text-[#FF6A00]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253" />
        </svg>
      )
    },
    {
      id: "02",
      title: "MockMate",
      type: "Interview Practice Platform",
      desc: "A mock interview system to help students practice HR + technical interviews with Q&A format.",
      status: "Resolved",
      icon: (
        <span className="text-sm font-extrabold text-[#FF6A00] font-mono tracking-tighter">A</span>
      )
    },
    {
      id: "03",
      title: "UI Path Automation Clone (Basic)",
      type: "Automation Tool UI Concept",
      desc: "A simple interface inspired by UiPath for showing workflow automation ideas (drag & drop logic concept).",
      status: "Resolved",
      icon: (
        <span className="text-[9px] font-extrabold text-[#FF6A00] font-mono leading-none tracking-tighter">CNAME</span>
      )
    },
    {
      id: "04",
      title: "Metaverse Explorer UI",
      type: "Virtual Experience UI",
      desc: "A futuristic landing page showing 3D/VR-style metaverse concept interface.",
      status: "Active",
      icon: (
        <svg className="w-5 h-5 text-[#FF6A00]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
        </svg>
      )
    },
    {
      id: "05",
      title: "Portfolio Website (Personal Brand)",
      type: "Developer Portfolio",
      desc: "Showcases your skills, projects, GitHub, and contact information.",
      status: "Live",
      icon: (
        <svg className="w-5 h-5 text-[#FF6A00]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
        </svg>
      )
    }
  ];

  const skills = {
    frontend: [
      { name: "React", level: "70%" },
      { name: "HTML", level: "85%" },
      { name: "Tailwind / CSS", level: "70%" },
      { name: "JavaScript", level: "80%" }
    ],
    programming: [
      { name: "Python", level: "80%" },
      { name: "RDBMS", level: "85%" },
      { name: "C++", level: "75%" },
      { name: "Scripting Languages", level: "85%" }
    ],
    tools: [
      { name: "Git / GitHub", level: "95%" },
      { name: "Figma", level: "88%" },
      { name: "Canva", level: "95%" },
      { name: "VS Code", level: "85%" }
    ]
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-[#FF6A00] selection:text-black overflow-x-hidden relative">
      
      {/* Background Glow Orbs */}
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-[#FF6A00]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[60%] left-[-10%] w-[600px] h-[600px] bg-[#FF6A00]/5 rounded-full blur-[150px] pointer-events-none" />

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[#0A0A0A]/70 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg tracking-wide">
            <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#FF8C00] to-[#FF6A00] shadow-[0_0_10px_#FF6A00]" />
            Mufeena<span className="text-[#FF6A00]">Verse</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 bg-white/5 px-6 py-2 rounded-full border border-white/5 text-sm text-gray-400">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          <a href="#contact" className="bg-gradient-to-r from-[#FF8C00] to-[#FF6A00] text-black font-semibold text-xs px-5 py-2.5 rounded-full shadow-[0_4px_20px_rgba(255,106,0,0.3)] hover:opacity-90 transition-opacity">
            Let's talk
          </a>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="max-w-6xl mx-auto px-6 pt-40 pb-24 min-h-screen flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="flex-1 space-y-6 z-10">
          <div className="inline-block bg-gradient-to-r from-[#FF8C00]/10 to-[#FF6A00]/10 border border-[#FF6A00]/30 px-3 py-1 rounded-full text-[10px] tracking-widest text-[#FF6A00] font-bold uppercase">
            ✦ Available for select projects
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-none">
            Rasool <br />
            <span className="bg-gradient-to-r from-[#FF8C00] to-[#FF6A00] bg-clip-text text-transparent drop-shadow-[0_2px_30px_rgba(255,106,0,0.2)]">
              Mufeena J
            </span>
          </h1>
          <p className="text-gray-400 max-w-md text-sm leading-relaxed">
            I'm Currently Pursuing BCA at Jamal Mohamed College, Trichy. I Turn Ideas into Clean, Meaningful Digital Experiences While Growing As a Developer.
          </p>
          <div className="flex items-center gap-4 pt-4">
            <a href="#projects" className="bg-gradient-to-r from-[#FF8C00] to-[#FF6A00] text-black font-bold text-sm px-6 py-3 rounded-xl flex items-center gap-2 hover:gap-3 transition-all shadow-[0_4px_25px_rgba(255,106,0,0.25)]">
              View work <span>→</span>
            </a>
            <a href="#contact" className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium text-sm px-6 py-3 rounded-xl transition-colors">
              Get in touch
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-12 border-t border-white/5 max-w-sm">
            <div>
              <p className="text-2xl font-bold text-white">5</p>
              <p className="text-[11px] text-gray-500 uppercase tracking-wider">Builds</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">3</p>
              <p className="text-[11px] text-gray-500 uppercase tracking-wider">Certifications</p>
            </div>
            <div>
              <p className="text-xl font-bold text-[#FF6A00] tracking-wide">QRYPTEX&gt;</p>
              <p className="text-[11px] text-gray-500 uppercase tracking-wider">Intern</p>
            </div>
          </div>
        </div>

        {/* --- ORANGE GRADIENT ROBOT OUTLINE (BOX REMOVED) --- */}
        <div className="flex-1 w-full max-w-md relative flex items-center justify-center py-6">
          {/* Soft Deep Ambient Glow Ring behind the transparent robot */}
          <div className="absolute w-64 h-64 rounded-full bg-[#FF7A00]/10 blur-[55px] animate-pulse pointer-events-none" />
          
          <div className="relative w-full max-w-[280px] h-auto flex items-center justify-center select-none pointer-events-none">
            {/* SVG Vector Graphic with Text Gradient Match */}
            <svg 
              className="w-full h-auto animate-[bounce_4s_ease-in-out_infinite]"
              viewBox="0 0 200 360" 
              fill="none" 
              stroke="url(#textGlowGradient)" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              {/* Core Text Color Matching Gradient Definition */}
              <defs>
                <linearGradient id="textGlowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF8C00" />
                  <stop offset="50%" stopColor="#FF7A00" />
                  <stop offset="100%" stopColor="#FF6A00" />
                </linearGradient>
              </defs>

              {/* Antenna */}
              <circle cx="100" cy="40" r="6" />
              <line x1="100" y1="46" x2="100" y2="58" />
              <path d="M85 58 h30 v6 h-30 z" />

              {/* Head */}
              <rect x="44" y="64" width="112" height="84" rx="14" />
              <rect x="50" y="70" width="100" height="72" rx="10" strokeWidth="1.5" strokeDasharray="2,2" />
              
              {/* Ears / Side Bolts */}
              <rect x="34" y="90" width="10" height="32" rx="4" />
              <rect x="156" y="90" width="10" height="32" rx="4" />
              
              {/* Head Corner Screws */}
              <circle cx="54" cy="74" r="2.5" strokeWidth="1.5" />
              <circle cx="146" cy="74" r="2.5" strokeWidth="1.5" />
              <circle cx="54" cy="138" r="2.5" strokeWidth="1.5" />
              <circle cx="146" cy="138" r="2.5" strokeWidth="1.5" />

              {/* Eyes */}
              <circle cx="76" cy="104" r="16" />
              <circle cx="76" cy="104" r="6" fill="url(#textGlowGradient)" />
              <circle cx="124" cy="104" r="16" />
              <circle cx="124" cy="104" r="6" fill="url(#textGlowGradient)" />
              
              {/* Smile */}
              <path d="M84 124 q16 12 32 0" />

              {/* Neck */}
              <path d="M88 148 h24 v14 h-24 z" />
              <line x1="92" y1="155" x2="108" y2="155" strokeWidth="1.5" />

              {/* Body / Torso */}
              <rect x="54" y="162" width="92" height="92" rx="12" />
              <rect x="62" y="170" width="76" height="76" rx="6" strokeWidth="1.5" />
              
              {/* Internal Gears Panel */}
              <circle cx="92" cy="202" r="16" strokeDasharray="4,3" />
              <circle cx="92" cy="202" r="6" />
              <circle cx="120" cy="192" r="10" strokeDasharray="3,2" />
              <circle cx="122" cy="222" r="12" strokeDasharray="3,2" />
              <circle cx="74" cy="228" r="8" strokeDasharray="2,2" />

              {/* Left Arm & Claw */}
              <path d="M54 194 c-15 0 -24 15 -24 35" />
              <path d="M54 204 c-8 0 -14 8 -14 25" />
              <line x1="34" y1="202" x2="42" y2="207" strokeWidth="1.5" />
              <line x1="31" y1="214" x2="40" y2="218" strokeWidth="1.5" />
              <line x1="30" y1="226" x2="39" y2="228" strokeWidth="1.5" />
              <circle cx="30" cy="229" r="4" />
              <path d="M34 233 c-8 4 -10 16 0 20 c-4 -8 -2 -16 0 -20" fill="url(#textGlowGradient)" />
              <path d="M26 233 c-8 4 -10 16 0 20 c-4 -8 -2 -16 0 -20" fill="url(#textGlowGradient)" />

              {/* Right Arm & Claw */}
              <path d="M146 194 c15 0 24 15 24 35" />
              <path d="M146 204 c8 0 14 8 14 25" />
              <line x1="166" y1="202" x2="158" y2="207" strokeWidth="1.5" />
              <line x1="169" y1="214" x2="160" y2="218" strokeWidth="1.5" />
              <line x1="170" y1="226" x2="161" y2="228" strokeWidth="1.5" />
              <circle cx="170" cy="229" r="4" />
              <path d="M166 233 c8 4 10 16 0 20 c4 -8 2 -16 0 -20" fill="url(#textGlowGradient)" />
              <path d="M174 233 c8 4 10 16 0 20 c4 -8 2 -16 0 -20" fill="url(#textGlowGradient)" />

              {/* Left Leg */}
              <path d="M74 254 v34 h18 v-34" />
              <line x1="74" y1="262" x2="92" y2="262" strokeWidth="1.5" />
              <line x1="74" y1="270" x2="92" y2="270" strokeWidth="1.5" />
              <line x1="74" y1="278" x2="92" y2="278" strokeWidth="1.5" />
              <path d="M62 288 h36 v14 h-36 z" rx="4" />

              {/* Right Leg */}
              <path d="M108 254 v34 h18 v-34" />
              <line x1="108" y1="262" x2="126" y2="262" strokeWidth="1.5" />
              <line x1="108" y1="270" x2="126" y2="270" strokeWidth="1.5" />
              <line x1="108" y1="278" x2="126" y2="278" strokeWidth="1.5" />
              <path d="M98 288 h36 v14 h-36 z" rx="4" />
            </svg>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-24 space-y-16">
        <div className="space-y-4 max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-[#FF6A00] uppercase">#1 ✦ About</p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            A Passionate Tech Learner <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              Building My Path in AI
            </span>
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Hey, It's Rasool Mufeena — A curious mind stepping into the tech world with big dreams and a passion for learning. I enjoy turning ideas into real projects, exploring new technologies, and challenging myself to grow every day. As a fresher, I'm excited to start my journey, build meaningful work, and move closer to becoming an AI developer.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { id: "01", title: "Learning Mindset", desc: "Continuous Learning I believe in improving every day through practice." },
            { id: "02", title: "Building Projects", desc: "Learning by Building I focus on creating real applications to strengthen my skills." },
            { id: "03", title: "Career Goal", desc: "Future in AI My goal is to become an AI developer and build impactful systems." }
          ].map((item, index) => (
            <div key={index} className="bg-[#111111]/60 border border-white/5 p-8 rounded-2xl group hover:border-[#FF6A00]/30 transition-all duration-300">
              <p className="text-xl font-bold text-[#FF6A00] mb-4">{item.id}</p>
              <h4 className="text-lg font-bold mb-2 group-hover:text-[#FF6A00] transition-colors">{item.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section className="max-w-6xl mx-auto px-6 py-24 space-y-12">
        <div className="text-center space-y-2">
          <p className="text-xs font-bold tracking-widest text-[#FF6A00] uppercase">#02 ✦ Capabilities</p>
          <h2 className="text-3xl md:text-4xl font-extrabold">Skills Forged in Production</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, skillList], idx) => (
            <div key={idx} className="bg-[#111111]/80 border border-white/5 p-6 rounded-2xl space-y-6">
              <h3 className="text-sm font-bold text-[#FF6A00] uppercase tracking-wider border-b border-white/5 pb-3 capitalize">
                {category}
              </h3>
              <div className="space-y-4">
                {skillList.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-gray-500">{skill.level}</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-[#FF8C00] to-[#FF6A00] h-full rounded-full"
                        style={{ width: skill.level }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* --- RESUME BANNER TRIGGER --- */}
        <div className="pt-12">
          <div className="bg-gradient-to-r from-[#111111]/90 to-[#161616]/90 border border-white/5 p-8 md:p-12 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden group hover:border-[#FF6A00]/20 transition-all duration-300">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF6A00]/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="space-y-2">
              <p className="text-[10px] font-bold tracking-widest text-[#FF6A00] uppercase font-mono">#03 ✦ Resume</p>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">The Full Story, On One Page.</h3>
              <p className="text-gray-400 text-xs max-w-md leading-relaxed">
                A Quick Breakdown of My Skills, Technical Experience, and Academic Highlights.
              </p>
            </div>
            <button 
              onClick={() => setIsResumeOpen(true)}
              className="bg-gradient-to-r from-[#FF8C00] to-[#FF6A00] text-black font-bold text-xs px-6 py-3.5 rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap shadow-[0_4px_20px_rgba(255,106,0,0.2)] shrink-0"
            >
              ✦ View Resume
            </button>
          </div>
        </div>
      </section>

      {/* --- STRUCTURAL ARCHITECTURAL SYSTEM PIPELINE --- */}
      <section id="projects" className="max-w-3xl mx-auto px-6 py-24 space-y-16">
        <div className="text-center space-y-2">
          <p className="text-xs font-bold tracking-widest text-[#FF6A00] uppercase font-mono">✦ Structural Overview</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Project Architectural Path</h2>
        </div>

        {/* The Pipeline Interface */}
        <div className="relative flex flex-col items-center">
          {pipelineProjects.map((proj, idx) => {
            const isLast = idx === pipelineProjects.length - 1;
            return (
              <div key={idx} className="w-full max-w-2xl relative flex flex-col items-center">
                
                {/* Main Core Blueprint Block Card Layout */}
                <div className="w-full bg-[#111111]/90 border border-white/10 p-5 rounded-2xl flex items-center justify-between gap-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative group hover:border-[#FF6A00]/30 transition-all duration-300">
                  
                  {/* Left Side: Circular Badge Interface */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-14 h-14 rounded-full bg-[#0A0A0A] border border-white/10 flex items-center justify-center relative shadow-[inset_0_2px_8px_rgba(255,255,255,0.05)] shrink-0">
                      {proj.icon}
                    </div>
                    
                    {/* Project Data String Stack */}
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-white tracking-wide">{proj.title}</h3>
                      <p className="text-xs text-gray-500 font-mono tracking-wide">{proj.type}</p>
                      
                      {/* Active green sub-status dot array */}
                      <div className="flex items-center gap-1.5 pt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
                        <span className="text-[10px] font-mono text-gray-400 capitalize">{proj.status}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Side Stack: Micro-Blueprint Information Notes */}
                  <div className="hidden sm:block w-52 border-l border-white/5 pl-4 text-left">
                    <p className="text-[10px] font-mono text-[#FF6A00] font-bold uppercase tracking-widest mb-1">
                      System Module {proj.id}
                    </p>
                    <p className="text-[11px] text-gray-400 leading-normal line-clamp-2 font-sans">
                      {proj.desc}
                    </p>
                  </div>
                </div>

                {/* Direct Interconnecting Neon Winding Routing Path Element */}
                {!isLast && (
                  <div className="h-16 w-full relative flex justify-center">
                    <svg className="absolute top-0 h-16 w-full text-[#FF6A00] drop-shadow-[0_0_6px_rgba(255,106,0,0.6)]" fill="none" preserveAspectRatio="none" viewBox="0 0 100 100">
                      <path 
                        d="M 50 0 L 50 35 L 82 35 L 82 65 L 50 65 L 50 100" 
                        stroke="currentColor" 
                        strokeWidth="1.7" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                      />
                      <circle cx="82" cy="50" r="2.5" fill="#0A0A0A" stroke="currentColor" strokeWidth="1.5" />
                    </svg>

                    <div className="absolute top-1/2 -translate-y-1/2 right-[2%] md:right-[6%] text-[10px] font-mono text-gray-500 flex items-center gap-1">
                      <span className="text-[#FF6A00] font-bold">{pipelineProjects[idx+1].id}•</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Base Anchor Terminal Output Circle Component */}
          <div className="w-full max-w-2xl relative flex flex-col items-center pt-10">
            <div className="absolute top-0 bottom-16 w-[1.7px] bg-[#FF6A00] shadow-[0_0_6px_#FF6A00]" />
            
            <div className="w-14 h-14 rounded-full bg-[#0A0A0A] border-2 border-[#FF6A00] shadow-[0_0_20px_rgba(255,106,0,0.4)] flex items-center justify-center mt-6 z-10 animate-pulse">
              <svg className="w-6 h-6 text-[#FF6A00]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
              </svg>
            </div>
            
            <div className="text-center mt-3 space-y-0.5">
              <h4 className="text-xs font-bold font-mono tracking-wider text-white uppercase">Your Website</h4>
              <p className="text-[10px] text-gray-500 font-mono">Delivered Securely</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-12 bg-[#111111]/40 border border-white/5 p-8 md:p-12 rounded-3xl relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#FF6A00]/5 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="text-xs font-bold tracking-widest text-[#FF6A00] uppercase font-mono">Let's Talk</p>
              <h2 className="text-4xl font-extrabold tracking-tight">Contact <span className="text-[#FF6A00]">Me</span></h2>
              <p className="text-gray-400 text-xs max-w-sm leading-relaxed">
                Seeking opportunities to start my career and build real-world experience. Let's connect and create something meaningful together.
              </p>
            </div>

            <div className="space-y-3 max-w-xs text-xs font-mono">
              <div className="flex justify-between py-2.5 border-b border-white/5">
                <span className="text-gray-500 uppercase">Email</span>
                <span className="text-gray-300">mufeena0820@gmail.com</span>
              </div>
              <div className="flex justify-between py-2.5 border-b border-white/5">
              <span className="text-gray-500 uppercase">PLACE</span>
                <span className="text-gray-300">Cuddalore · India</span>
              </div>
              <div className="flex justify-between py-2.5 border-b border-white/5">
                <span className="text-gray-500 uppercase">Response Time</span>
                <span className="text-[#FF6A00] font-bold">&lt; 48 hours</span>
              </div>
            </div>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="bg-[#161616]/80 border border-white/5 p-6 md:p-8 rounded-2xl space-y-4 shadow-xl">
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold font-mono">Name</label>
              <input 
                type="text" 
                placeholder="Your Name"
                className="w-full bg-[#0A0A0A] border border-white/5 focus:border-[#FF6A00]/50 rounded-xl px-4 py-3 text-xs outline-none text-gray-200 transition-colors"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold font-mono">Email</label>
              <input 
                type="email" 
                placeholder="Mail Id"
                className="w-full bg-[#0A0A0A] border border-white/5 focus:border-[#FF6A00]/50 rounded-xl px-4 py-3 text-xs outline-none text-gray-200 transition-colors"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold font-mono">Message</label>
              <textarea 
                rows="4"
                placeholder="Tell me about your project..."
                className="w-full bg-[#0A0A0A] border border-white/5 focus:border-[#FF6A00]/50 rounded-xl px-4 py-3 text-xs outline-none text-gray-200 resize-none transition-colors"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-[#FF8C00] to-[#FF6A00] text-black font-bold text-xs py-3.5 rounded-xl mt-2 shadow-[0_4px_20px_rgba(255,106,0,0.2)] hover:opacity-95 transition-opacity">
              Send message →
            </button>
          </form>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/5 py-8 text-center text-[11px] text-gray-600 font-mono">
        © {new Date().getFullYear()} MufeenaVerse. All rights reserved.
      </footer>

      {/* --- INTERACTIVE RESUME OVERLAY MODAL --- */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-xl bg-black/80 animate-fade-in">
          <div className="bg-[#111111] border border-white/10 rounded-2xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
            <div className="px-6 py-4 border-b border-white/5 bg-[#161616] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6A00]" />
                <span className="text-xs font-bold font-mono uppercase tracking-wider text-gray-300">
                  Rasool_Mufeena_Resume.pdf
                </span>
              </div>
              <div className="flex items-center gap-3">
                <a 
                  href="/Rasool_Mufeena_Resume.pdf" 
                  download
                  className="bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-[11px] font-mono px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Download
                </a>
                <button 
                  onClick={() => setIsResumeOpen(false)}
                  className="text-gray-500 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex-1 bg-[#1A1A1A] relative p-2">
              <iframe 
                src="/Rasool_Mufeena_Resume.pdf" 
                title="Rasool Mufeena Resume" 
                className="w-full h-full rounded-lg border-0"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}