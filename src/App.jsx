import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, Menu, X, ArrowRight, Sparkles, Quote, Ticket } from 'lucide-react';

// ==========================================
// 全局配置与常量
// ==========================================
const CREATOR_NAME = "一名 GTARP 内容创作者";

// ==========================================
// 动效预设与复用组件
// ==========================================
const FadeIn = ({ children, delay = 0, y = 20, className = '', duration = 1.2 }) => (
  <motion.div
    initial={{ opacity: 0, y: y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration, ease: [0.16, 1, 0.3, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
);

// 电影胶片颗粒遮罩
const FilmGrain = () => (
  <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.02] mix-blend-overlay" 
       style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}>
  </div>
);

// 顶部滚动进度条
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-800 via-purple-400 to-white origin-left z-[60]" style={{ scaleX }} />;
};

// ==========================================
// 页面区块组件
// ==========================================

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: '首页', href: '#hero', id: 'hero' },
    { name: '世界介绍', href: '#features', id: 'features' },
    { name: '价值宣言', href: '#values', id: 'values' },
    { name: '入场券', href: '#entry', id: 'entry' },
    { name: '常见问题', href: '#faq', id: 'faq' },
    { name: '服主宣言', href: '#about', id: 'about' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPos = window.scrollY + window.innerHeight / 3;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'bg-[#05010a]/80 backdrop-blur-xl border-b border-white/[0.05] py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#hero" className="text-xl font-bold tracking-[0.2em] text-white flex items-center gap-3 group">
          <div className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_15px_rgba(168,85,247,1)] group-hover:scale-150 transition-transform duration-500"></div>
          UNICORN<span className="text-purple-300 opacity-90">RP</span>
        </a>
        
        <div className="hidden md:flex gap-10 text-[13px] tracking-widest text-gray-300 font-medium">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className={`relative hover:text-white transition-colors duration-300 py-2 ${activeSection === link.id ? 'text-white' : ''}`}>
              {link.name}
              {activeSection === link.id && (
                <motion.div layoutId="navIndicator" className="absolute bottom-0 left-0 right-0 h-[1px] bg-purple-300 shadow-[0_0_10px_rgba(168,85,247,1)]" />
              )}
            </a>
          ))}
        </div>

        <button className="md:hidden text-white/80 hover:text-white transition" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-[#05010a]/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="flex flex-col px-6 py-6 gap-6 text-sm tracking-widest text-gray-300">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className={`hover:text-white ${activeSection === link.id ? 'text-purple-300' : ''}`}>
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HeroSection = () => (
  <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(107,33,168,0.25),transparent_60%)]"></div>
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[800px] bg-[radial-gradient(circle,rgba(168,85,247,0.15),transparent_70%)] blur-[100px] pointer-events-none"></div>
    <div className="absolute bottom-0 w-full h-[40vh] bg-gradient-to-t from-[#05010a] to-transparent z-10 pointer-events-none"></div>

    <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
      <FadeIn delay={0.1}>
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-400/30 bg-purple-900/20 text-purple-200 text-xs tracking-[0.2em] mb-10 backdrop-blur-md uppercase shadow-[0_0_20px_rgba(168,85,247,0.15)]">
          <Sparkles size={14} className="text-purple-300" />
          <span>沉浸式 RP 世界入口</span>
        </div>
      </FadeIn>
      
      <FadeIn delay={0.3}>
        <h1 className="text-4xl md:text-6xl lg:text-[5rem] font-bold text-white tracking-tighter leading-[1.1] mb-8 text-center">
          
          {/* 第一行 */}
          <span className="block whitespace-nowrap">
            这里发生的故事，不是脚本
          </span>

          {/* 第二行 */}
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-purple-400 mt-4">
            是你参与的结果。
          </span>

        </h1>
      </FadeIn>

      <FadeIn delay={0.5}>
        <p className="text-lg md:text-xl text-gray-300 mb-3 font-light tracking-wide">
          UnicornRP 不是一个普通服务器
        </p>
        <p className="text-xl md:text-2xl text-gray-200 mb-12 font-light tracking-wide">
          它是一座<span className="text-white font-medium drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">持续被记录、被拍摄、被构建</span>的沉浸世界
        </p>
      </FadeIn>

      <FadeIn delay={0.7} className="flex flex-col items-center">
        <p className="text-sm md:text-base text-purple-300/80 mb-5 tracking-[0.15em] font-light">
          从这一刻开始，你将真正进入这个世界。
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a href="#entry" className="group relative px-12 py-5 rounded-sm bg-white text-black font-bold text-lg tracking-widest overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_50px_rgba(168,85,247,0.6)] active:scale-95">
            <span className="relative z-10 flex items-center gap-3">
              进入这个世界 <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-purple-300 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
          </a>
          
          <a href="#about" className="px-10 py-5 border border-white/20 text-gray-200 font-medium text-lg tracking-widest hover:bg-white/5 hover:text-white hover:border-white/50 transition-all duration-300 backdrop-blur-sm">
            了解它的诞生
          </a>
        </div>
      </FadeIn>
    </div>
  </section>
);

const FeatureSection = () => {
  const features = [
    { title: "沉浸式世界", desc: "没有乱演、没有摆拍。这里的一切，都由玩家行为自然推动。" },
    { title: "内容正在发生", desc: "服务器中的故事，将被记录、被剪辑、被呈现为真正的视频作品。" },
    { title: "持续进化", desc: "世界不会停在某一天。角色、势力、关系、剧情都会不断变化。" },
    { title: "AI驱动运转", desc: "AI不只是噱头。它正在处理客服、问题整理、运营分析，让世界持续运行。" }
  ];

  return (
    <section id="features" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <FadeIn>
          <div className="flex flex-col items-center mb-24 text-center">
            <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-purple-400 to-transparent mb-8"></div>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight drop-shadow-md">
              这不是你熟悉的<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-purple-500 italic font-serif">“国服RP”</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="h-full relative group bg-white/[0.03] border border-white/[0.05] p-8 transition-all duration-500 hover:bg-white/[0.06] hover:border-purple-500/30 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                <div className="w-12 h-12 border border-purple-400/30 bg-purple-900/20 flex items-center justify-center mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500">
                  <div className="w-1.5 h-1.5 bg-purple-300 shadow-[0_0_10px_rgba(216,180,254,1)]"></div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 tracking-wide relative z-10">{feat.title}</h3>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base font-light relative z-10">
                  {feat.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const ValueSection = () => {
  const values = [
    { num: "01", title: "更干净的环境", desc: "没有无脑乱搞，每一个人都在认真扮演自己的角色。" },
    { num: "02", title: "真实发展的世界", desc: "剧情不是设计好的，而是由玩家一步步推动出来的。" },
    { num: "03", title: "被看见的可能", desc: "你的故事，有机会被记录，甚至成为视频的一部分。" },
    { num: "04", title: "成为世界的一部分", desc: "你不再是游客，你会对这个世界产生真正的影响。" }
  ];

  return (
    <section id="values" className="py-40 relative border-y border-white/[0.02] bg-[radial-gradient(ellipse_at_left,rgba(88,28,135,0.08),transparent_50%)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <FadeIn>
              <p className="text-purple-400 text-sm tracking-[0.3em] font-medium mb-6 uppercase drop-shadow-sm">User Value</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-8">
                进入 UnicornRP，<br />
                你得到的不是<br />
                <span className="text-purple-300 font-serif italic">“一个服”</span>。
              </h2>
              <p className="text-gray-300 text-lg font-light leading-relaxed">
                这是一个高度自治、高度筛选的内容实验场。我们拒绝快餐式的游戏体验，只为真正热爱扮演的玩家提供舞台。
              </p>
            </FadeIn>
          </div>
          
          <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-10 mt-12 lg:mt-0">
            {values.map((val, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} className="flex gap-8 group cursor-default">
                <div className="text-3xl font-serif text-purple-900 group-hover:text-purple-400 transition-colors duration-500 pt-1 drop-shadow-md">
                  {val.num}
                </div>
                <div className="flex-1 border-b border-white/[0.08] pb-10 group-hover:border-purple-400/50 transition-colors duration-500">
                  <h3 className="text-2xl font-semibold text-white mb-3 tracking-wide">{val.title}</h3>
                  <p className="text-gray-400 font-light text-lg leading-relaxed">{val.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const EmotionSection = () => (
  <section className="relative py-64 flex justify-center items-center overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(126,34,206,0.15),transparent_60%)]"></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-gradient-to-b from-transparent via-purple-900/20 to-transparent blur-3xl pointer-events-none"></div>
    
    <div className="max-w-5xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
      <FadeIn>
        <h2 className="text-sm tracking-[0.4em] text-purple-400/80 mb-32 uppercase drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">The Narrative</h2>
      </FadeIn>
      
      <div className="space-y-24 text-2xl md:text-4xl text-gray-400 font-light tracking-widest mb-40 w-full">
        <FadeIn delay={0.1} y={30}><p className="hover:text-white transition-colors duration-500">有人从底层打拼</p></FadeIn>
        <FadeIn delay={0.2} y={30}><p className="text-gray-300 hover:text-white transition-colors duration-500">有人卷入冲突</p></FadeIn>
        <FadeIn delay={0.3} y={30}><p className="hover:text-white transition-colors duration-500">有人建立势力</p></FadeIn>
        <FadeIn delay={0.4} y={30}><p className="text-gray-200 hover:text-white transition-colors duration-500">有人一夜之间，改变命运</p></FadeIn>
      </div>

      <FadeIn delay={0.5} duration={1.5} className="mt-16 relative w-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-purple-600/20 blur-[80px] rounded-full z-0 pointer-events-none"></div>
        
        <div className="relative z-10">
          <p className="text-xl md:text-3xl font-light text-gray-300 mb-8">而这些，都不是脚本</p>
          
          <div className="mb-24 relative inline-block">
            <h3 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-white tracking-tight drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              是你参与之后，才发生的结果
            </h3>
            <div className="absolute -inset-2 bg-white/5 blur-xl -z-10 rounded-full"></div>
          </div>
          
          <a href="#entry" className="inline-flex items-center gap-3 px-14 py-6 border border-purple-400/60 text-white hover:bg-purple-500/20 hover:border-purple-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)] transition-all duration-500 text-xl tracking-widest backdrop-blur-sm active:scale-95 rounded-sm">
            进入这个世界
          </a>
        </div>
      </FadeIn>
    </div>
  </section>
);

const EntrySection = () => {
  return (
    <section id="entry" className="py-40 relative overflow-hidden bg-[radial-gradient(circle_at_center,rgba(88,28,135,0.05),transparent_70%)]">
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <FadeIn className="text-center mb-20">
          <p className="text-purple-400 text-sm tracking-[0.4em] font-medium mb-4 uppercase drop-shadow-sm">Portal</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight drop-shadow-md">世界入口</h2>
          <p className="text-gray-400 text-lg font-light tracking-widest">它更像是一张进入这个世界的门票。</p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="relative group mx-auto w-full max-w-xl">
            {/* 视觉升级核心：渐变 + 微玻璃感 + 紫色边框互动 */}
            <div className="relative bg-gradient-to-br from-[#070214] via-[#0a0318] to-[#05010a] bg-white/[0.02] backdrop-blur-xl border border-purple-500/20 hover:border-purple-400/40 p-12 md:p-16 transition-all duration-500 rounded-sm">
              
              {/* 内发光层：让卡片活起来 */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.15),transparent_60%)] opacity-60 pointer-events-none"></div>

              {/* 电影票据感暗纹 */}
              <div className="absolute top-8 right-8 text-white/5 group-hover:text-purple-500/20 transition-colors duration-500 pointer-events-none">
                <Ticket size={80} strokeWidth={1} />
              </div>

              <div className="flex flex-col items-center text-center relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-[0.2em]">入场券 / Entry Pass</h3>
                <p className="text-purple-300/60 text-sm font-light tracking-[0.1em] mb-10 italic">进入这个故事世界的起点</p>

                <div className="flex items-baseline gap-1 mb-12">
                  <span className="text-xl text-purple-400/50 font-light">¥</span>
                  <span className="text-7xl font-extrabold text-white tracking-tighter">15</span>
                </div>

                <ul className="space-y-6 text-left w-full mb-14 border-y border-white/[0.05] py-10">
                  {[
                    "踏入深度沉浸的 RP 世界",
                    "进入申请与人工筛选流程",
                    "有机会参与动态剧情发展",
                    "有机会进入视频拍摄视野",
                    "成为这个生命力世界的一部分"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-gray-300 font-light tracking-wide">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50 shrink-0"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* 优化的 CTA 按钮 */}
                <button className="w-full py-5 bg-white text-black font-bold text-lg md:text-xl tracking-[0.1em] transition-all duration-500 hover:bg-purple-100 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)] active:scale-95 rounded-sm flex flex-col items-center justify-center gap-1">
                  <span>购买</span>
                </button>

                <p className="mt-6 text-gray-500 text-xs tracking-widest font-light">
                  即代表你已准备好开始这段旅程
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const ExpectationSection = () => (
  <section className="py-24 border-y border-white/[0.05] bg-gradient-to-b from-[#030106] to-[#05010a]">
    <div className="max-w-6xl mx-auto px-6">
      <FadeIn className="text-center mb-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-widest drop-shadow-sm">加入前须知</h2>
      </FadeIn>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.08]">
        {[
          { title: "理性准入", desc: "入场券代表申请资格，所有申请仍然会经过人工筛选。我们更在乎你的扮演态度而非点击量。" },
          { title: "沉浸法则", desc: "在这里，角色的生命高于一切。任何破坏氛围的行为都将被请离这个世界。" },
          { title: "叙事共建", desc: "这不是服主的个人秀，而是所有入场者共同完成的社会实验。" }
        ].map((item, idx) => (
          <FadeIn key={idx} delay={idx * 0.1} className="h-full">
            <div className="bg-[#05010a] p-10 h-full hover:bg-[#070212] transition-colors duration-500">
              <h3 className="text-lg font-bold text-white mb-4 tracking-wide">{item.title}</h3>
              <p className="text-gray-400 text-sm font-light leading-relaxed">{item.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection = () => {
  const faqs = [
    { 
      q: "为什么要付费才能进入？", 
      a: "这更像是一张进入 UnicornRP 世界的入场券。它一方面帮助我们维持筛选门槛与整体环境，另一方面也用于支撑服务器的持续运转、内容建设与后续维护。我们希望进入这里的每个人，都是真正愿意认真参与这个世界的人。" 
    },
    { 
      q: "这个服和普通国服有什么区别？", 
      a: "这里不是一个随进随出的公共服务器，而是一个持续运转的内容世界。我们通过人工筛选、付费入场与系统化管理，尽可能过滤掉破坏沉浸体验的行为。同时，AI会参与日常管理与问题处理，保证整体环境长期稳定。" 
    },
    { q: "我付费后一定能进入服务器吗？", a: "不一定。我们极其看重申请者是否契合沉浸式 RP 的环境与规则。" },
    { q: "可以保证我的角色上视频吗？", a: "不能保证。但只要你认真扮演，必然有机会参与主线剧情并被选入拍摄素材。" },
    { q: "完全没有 RP 经验的新人可以玩吗？", a: "可以。我们非常欢迎新人，前提是你愿意学习规则。" }
  ];

  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="faq" className="py-32 relative">
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn className="mb-20 text-center">
          <p className="text-purple-400 text-sm tracking-[0.3em] font-medium mb-4 uppercase drop-shadow-sm">FAQ</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight drop-shadow-md">常见问题</h2>
        </FadeIn>
        
        <div className="space-y-0 border-t border-white/[0.1]">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-white/[0.08]">
              <button 
                className="w-full py-8 flex justify-between items-center text-left group"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className={`text-lg md:text-xl font-medium tracking-wide transition-colors duration-300 ${openIdx === idx ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                  {faq.q}
                </span>
                <ChevronDown className={`text-gray-500 transition-transform duration-500 ${openIdx === idx ? 'rotate-180 text-purple-400' : ''}`} />
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 text-gray-400 font-light text-base md:text-lg leading-relaxed pl-6 border-l-2 border-purple-500/50 ml-2">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => (
  <section id="about" className="py-40 relative border-t border-white/[0.05] overflow-hidden">
    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(107,33,168,0.1),transparent_60%)] pointer-events-none"></div>
    
    <div className="max-w-6xl mx-auto px-6 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        <div className="flex flex-col justify-center">
          <FadeIn>
            <Quote size={48} className="text-purple-500/30 mb-8" />
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-10 leading-tight tracking-wide drop-shadow-md">
              这不是“又一个国服”。<br/>
              这是一个<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-purple-500">活体世界</span>。
            </h3>
            <div className="space-y-6 text-gray-300 font-light leading-relaxed text-lg">
              <p>我是 <span className="font-medium text-white">{CREATOR_NAME}</span>。</p>
              <p>过去，我只能在外服漫长地等待那些“随机碰撞的剧情”。因为大部分环境只提供工具，不提供灵魂。</p>
              <p className="text-xl text-gray-200 mt-6 border-l-2 border-purple-500 pl-6 py-2">
                “现在，我希望亲手构建一个，能自己诞生故事的生态体系。”
              </p>
              <p className="pt-6">你在这里看到的每一个故事，不是编剧写好的剧本，而是玩家真实互动产生的结果。如果你愿意，你可以成为这个世界的一部分。</p>
            </div>
          </FadeIn>
        </div>

        <div className="flex flex-col justify-center lg:pl-12">
          <FadeIn delay={0.2} className="bg-white/[0.02] border border-white/[0.08] p-12 backdrop-blur-md rounded-sm relative group hover:border-purple-500/30 transition-colors duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <p className="text-purple-400 text-sm tracking-[0.3em] font-medium mb-6 uppercase">The Vision</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">UnicornRP</h2>
            <div className="space-y-4 text-gray-400 font-light leading-relaxed">
              <p>Unicorn，意为独角兽。</p>
              <p>一个人，一台服务器，一个 AI 协同团队。</p>
              <p>为了打造一个<span className="text-white font-medium px-1 border-b border-purple-500/50">被严谨运营、持续记录、并持续成长</span>的内容实验场。</p>
            </div>
          </FadeIn>
        </div>

      </div>
    </div>
  </section>
);

const FinalCTASection = () => (
  <section className="relative py-48 flex items-center justify-center text-center overflow-hidden border-t border-white/[0.02]">
    <div className="absolute inset-0 z-0">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[800px] bg-[radial-gradient(circle,rgba(147,51,234,0.1),transparent_70%)] pointer-events-none"></div>
    </div>
    
    <div className="relative z-10 max-w-4xl mx-auto px-6">
      <FadeIn>
        <p className="text-lg md:text-2xl text-gray-400 font-light tracking-widest mb-4">在这里</p>
        <p className="text-xl md:text-3xl text-gray-300 font-medium tracking-widest mb-4 drop-shadow-sm">你不是 NPC</p>
        <p className="text-xl md:text-3xl text-gray-300 font-medium tracking-widest mb-12 drop-shadow-sm">也不是旁观者</p>
        {/* 降亮度的标题，更沉浸克制 */}
        <h2 className="text-5xl md:text-7xl lg:text-[6.5rem] font-bold text-gray-200 mb-20 tracking-tighter drop-shadow-sm opacity-90">
          你就是故事本身
        </h2>
      </FadeIn>
      
      <FadeIn delay={0.2} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
        <a href="#entry" className="px-14 py-6 bg-white/90 text-black font-bold text-xl tracking-widest hover:bg-white active:scale-95 transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(168,85,247,0.4)] rounded-sm">
          进入这个世界
        </a>
      </FadeIn>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#020104] py-12 border-t border-white/[0.05] text-center">
    <p className="text-gray-500 text-xs tracking-widest uppercase font-light">
      © {new Date().getFullYear()} UNICORN RP. ALL RIGHTS RESERVED.
    </p>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#05010a] via-[#070214] to-[#020104] text-white font-sans selection:bg-purple-500/40 selection:text-white relative">
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.12),transparent_80%)]" />
      
      <FilmGrain />
      <ScrollProgress />
      
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <FeatureSection />
        <ValueSection />
        <EmotionSection />
        <EntrySection />
        <ExpectationSection />
        <FAQSection />
        <AboutSection />
        <FinalCTASection />
        <Footer />
      </div>
    </div>
  );
}