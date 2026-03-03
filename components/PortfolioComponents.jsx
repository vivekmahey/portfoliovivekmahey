import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Layers, 
  Cpu, 
  Globe,
  Briefcase,
  GraduationCap,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      });
      gsap.to(followerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-emerald-600 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-8 h-8 border border-emerald-600 rounded-full pointer-events-none z-[9998] mix-blend-difference"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
    </>
  );
};

export const Navbar = () => {
  const navRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(navRef.current, 
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }
      );
    }
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav ref={navRef} className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-stone-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="text-2xl font-bold tracking-tighter  transition-transform">
            VM<span className="text-emerald-600">.</span>
          </a>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            {navLinks.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                className="hover:text-emerald-600 transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <a href="/Vivek Mahey Resume(Updated) (1).pdf" download className="bg-stone-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-stone-800 hover:shadow-lg hover:shadow-stone-200 transition-all active:scale-95 inline-block">
              Resume
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-stone-600 hover:bg-stone-100 rounded-xl transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold text-stone-900 hover:text-emerald-600 transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <a href="/Vivek Mahey Resume(Updated) (1).pdf" download className="mt-4 bg-stone-900 text-white px-8 py-4 rounded-2xl font-bold text-lg inline-block">
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (textRef.current) {
        gsap.fromTo(textRef.current.children, 
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power4.out' }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.4 }
        );

        // Floating animation for the image
        gsap.to(imageRef.current, {
          y: 15,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="pt-40 pb-20 px-6 overflow-hidden min-h-[80vh] flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div ref={textRef}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold tracking-widest uppercase mb-6">
            Available for Freelance
          </span>
          <h1 className="text-6xl md:text-7xl xl:text-8xl font-bold tracking-tight text-stone-900 mb-8 leading-[0.9]">
            Building digital <br />
            <span className="text-stone-400 italic font-serif font-normal">experiences</span> that matter.
          </h1>
          <p className="max-w-xl text-xl text-stone-600 mb-10 leading-relaxed">
            I'm Vivek Mahey, a Full Stack Developer dedicated to crafting high-performance web applications with a focus on user experience and scalable architecture.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="bg-stone-900 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-stone-800 transition-all flex items-center gap-2 shadow-lg shadow-stone-200">
              View My Work <ChevronRight size={20} />
            </a>
            <div className="flex items-center gap-4 px-4">
              <a href="https://github.com/vivekmahey" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl hover:bg-stone-100 transition-colors text-stone-600">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com/in/vivek-mahey-dev" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl hover:bg-stone-100 transition-colors text-stone-600">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div ref={imageRef} className="relative w-full max-w-md aspect-[4/5] group">
            {/* Advanced Decorative Frame */}
            <div className="absolute -inset-4 border-2 border-emerald-500/20 rounded-[2rem] scale-95 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute -inset-2 border border-emerald-500/10 rounded-[2rem] scale-90 group-hover:scale-100 transition-transform duration-1000 delay-75" />
            
            {/* Background Offset Shape */}
            <div className="absolute top-8 -right-8 w-full h-full bg-emerald-50 rounded-[2rem] -z-10 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-700" />
            
            {/* Main Image Container with Mask/Clip Path */}
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white z-10">
              <img 
                src="/Vivek2.jpeg" 
                alt="Vivek Mahey"
                className="w-full h-full object-cover   transition-all duration-700 scale-110 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-emerald-900/10 group-hover:bg-transparent transition-colors duration-700" />
              
              {/* Inner Glow/Overlay */}
              <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.2)] pointer-events-none" />
            </div>

            {/* Floating Badge - Enhanced */}
            <div className="absolute -bottom-6 -left-10 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-emerald-50 z-20 animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                  <Code2 size={28} />
                </div>
                <div>
                  <div className="text-base font-bold text-stone-900 leading-tight">Full Stack</div>
                  <div className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Developer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ProjectCard = ({ title, description, tags, image, link }) => {
  return (
    <motion.div 
      whileHover={{ y: -15 }}
      className="group bg-white rounded-[2.5rem] border border-stone-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700"
    >
      <div className="aspect-[16/10] bg-stone-100 relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        
        {/* Advanced Hover Overlay */}
        <div className="absolute inset-0 bg-emerald-900/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-8 text-center backdrop-blur-[2px]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500"
          >
            <h4 className="text-white text-2xl font-bold mb-4">{title}</h4>
            <p className="text-emerald-50 text-sm mb-8 line-clamp-3">{description}</p>
            <a 
              href={link} 
              className="inline-flex items-center gap-2 bg-white text-emerald-900 px-6 py-3 rounded-full font-bold hover:bg-emerald-50 transition-colors shadow-xl"
            >
              View Project <ExternalLink size={18} />
            </a>
          </motion.div>
        </div>

        {/* Floating Tag */}
        <div className="absolute top-6 left-6 z-10">
          <span className="bg-white/90 backdrop-blur-md text-stone-900 px-4 py-1.5 rounded-full text-xs font-bold shadow-lg border border-white/20">
            Case Study
          </span>
        </div>
      </div>
      <div className="p-10">
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-bold text-stone-900 mb-4 group-hover:text-emerald-600 transition-colors">{title}</h3>
        <p className="text-stone-500 leading-relaxed line-clamp-2">{description}</p>
      </div>
    </motion.div>
  );
};

export const ExperienceItem = ({ role, company, companyLink, period, description, type }) => {
  return (
    <div className="relative pl-8 pb-12 border-l border-stone-200 last:pb-0">
      <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-emerald-500 ring-4 ring-emerald-50" />
      <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 block">
        {period} • {type}
      </span>
      <h3 className="text-xl font-bold text-stone-900 mb-1">{role}</h3>
      <p className="text-stone-500 font-medium mb-4">
        {companyLink ? (
          <a
            href={companyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group inline-block"
          >
            {company}
            <span className="pointer-events-none absolute left-1/2 transform -translate-x-1/2 top-full mt-1 w-max bg-stone-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Visit site
            </span>
          </a>
        ) : (
          company
        )}
      </p>
      <p className="text-stone-600 leading-relaxed max-w-2xl">{description}</p>
    </div>
  );
};

export const SkillBadge = ({ name, icon: Icon }) => {
  return (
    <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md hover:border-emerald-100 transition-all group">
      <div className="p-2 rounded-lg bg-stone-50 group-hover:bg-emerald-50 text-stone-600 group-hover:text-emerald-600 transition-colors">
        <Icon size={20} />
      </div>
      <span className="font-semibold text-stone-700">{name}</span>
    </div>
  );
};
