import React, { useEffect, useState } from 'react';
import { Navbar, Hero, ProjectCard, ExperienceItem, SkillBadge, CustomCursor } from './components/PortfolioComponents';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code2, 
  Layers, 
  Cpu, 
  Globe, 
  Database, 
  Smartphone, 
  Layout, 
  Terminal,
  Mail,
  Github,
  Linkedin,
  X
} from 'lucide-react';
import Notification from './components/Notification';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [notification, setNotification] = useState('');

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Handle form submission (send to email service, etc.)
    console.log('Form submitted:', formData);
    setIsModalOpen(false);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    // show success notification
    setNotification('Thank you! 🎉 Your message has been sent.');
    // You can integrate with email service here (EmailJS, Nodemailer, etc.)
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll animations for sections
      const sections = ['#about', '#projects', '#experience', '#skills', '#contact'];
      
      sections.forEach((section) => {
        const el = document.querySelector(section);
        if (el) {
          gsap.fromTo(el, 
            { y: 30, opacity: 0 },
            {
              scrollTrigger: {
                trigger: el,
                start: 'top 95%',
                toggleActions: 'play none none reverse',
              },
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power2.out'
            }
          );
        }
      });
    });

    // Refresh ScrollTrigger after a short delay to ensure layout is stable
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  const projects = [
    {
      title: "Lens Fillers",
      description: "Freelance-developed responsive photography portfolio website featuring galleries and contact forms.",
      tags: ["React", "Tailwind", "Vercel"],
      image: "Screenshot (546).png",
      link: "https://lensfillers.ca/"
    },
    {
      title: "Indy Repairs",
      description: "Custom repair service platform built with modern UI and real-time status updates.",
      tags: ["Next.js", "Vercel", "Node.js"],
      image: "Screenshot (547).png",
      link: "https://indy-repairs.vercel.app/"
    }
    // {
    //   title: "E-Commerce Platform",
    //   description: "A full-featured online store with real-time inventory, secure payments, and an intuitive admin dashboard.",
    //   tags: ["React", "Node.js", "MongoDB", "Stripe"],
    //   image: "https://picsum.photos/seed/shop/800/600",
    //   link: "#"
    // },
    // {
    //   title: "Task Management SaaS",
    //   description: "Collaborative workspace for teams with real-time updates, file sharing, and performance analytics.",
    //   tags: ["Next.js", "TypeScript", "PostgreSQL", "Socket.io"],
    //   image: "https://picsum.photos/seed/task/800/600",
    //   link: "#"
    // }
  ];

  const experiences = [
    {
      role: "Full Stack Developer Intern",
      company: "Excellence Technology, Mohali, Punjab",
      companyLink: "https://excellencetechnology.com",
      period: "May 2024 - July 2024",
      type: "Internship",
      description: "Worked on responsive front-end development using React.js, HTML, CSS, and JavaScript. Collaborated on building user-friendly interfaces and used GitHub for version control. Assisted in debugging and improving cross-browser compatibility."
    },
    {
      role: "Software Developer Intern",
      company: "A2IT Soft Pvt Limited, Mohali, Punjab",
      companyLink: "https://a2itsoft.com",
      period: "June 2025 - August 2025",
      type: "Internship",
      description: "Worked on full-stack development using the MERN stack, focusing on building responsive applications with React.js and RESTful APIs using Node.js and Express.js. Managed databases with MongoDB, collaborated on secure authentication, and used Git/GitHub for version control. Developed a job portal website while debugging real-time issues."
    }
  ];

  const skills = [
    { name: "React", icon: Code2 },
    { name: "JavaScript", icon: Code2 },
    { name: "EJS", icon: Code2 },
    { name: "Node.js", icon: Terminal },
    { name: "Express.js", icon: Terminal },
    { name: "MongoDB", icon: Database },
    { name: "SQL", icon: Database },
    { name: "HTML", icon: Layout },
    { name: "CSS", icon: Layout },
    { name: "RESTful APIs", icon: Globe },
    { name: "Git", icon: Github },
    { name: "GitHub", icon: Github },
    { name: "UI/UX Design", icon: Layers },
    { name: "Bootstrap", icon: Layout },
    { name: "Tailwind CSS", icon: Layout },
    { name: "Version Control", icon: Github },
    { name: "API Integration", icon: Globe },
    { name: "Postman", icon: Terminal },
    { name: "Python", icon: Cpu },
    { name: "Java", icon: Cpu },
    { name: "C++", icon: Cpu }
  ];

  const softSkills = [
    "Problem-Solving",
    "Communication",
    "Team Collaboration",
    "Adaptability",
    "Time Management",
    "Critical Thinking",
    "Attention to Detail",
    "Fast Learner",
    "Creativity",
    "Leadership"
  ];

  // duplicate for seamless flow
  const repeatSkills = [...skills, ...skills];
  const repeatSoft = [...softSkills, ...softSkills];

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-stone-900 selection:bg-emerald-100 selection:text-emerald-900 cursor-none">
      <CustomCursor />
      <Navbar />
      <Notification message={notification} onClose={() => setNotification('')} />
      
      <main>
        <Hero />

        {/* About Section */}
        <section id="about" className="py-24 px-6 bg-stone-50">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-bold tracking-tight mb-8">
                Passionate about building <br />
                <span className="text-emerald-600">impactful solutions.</span>
              </h2>
              <div className="space-y-6 text-lg text-stone-600 leading-relaxed">
                <p>
                  As a Full Stack Developer and Freelancer, I bridge the gap between complex backend logic and intuitive frontend experiences. My journey started with a curiosity for how things work on the web, which evolved into a career of building robust digital products.
                </p>
                <p>
                  I thrive in fast-paced environments and love tackling challenging problems. Whether it's a small business website or a complex enterprise application, I bring the same level of dedication and craftsmanship to every project.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-8 bg-white rounded-3xl border border-stone-100 shadow-sm">
                <div className="text-4xl font-bold text-stone-900 mb-2">2+</div>
                <div className="text-sm font-bold text-stone-400 uppercase tracking-widest">Live Projects</div>
              </div>
              <div className="p-8 bg-white rounded-3xl border border-stone-100 shadow-sm">
                <div className="text-4xl font-bold text-stone-900 mb-2">2</div>
                <div className="text-sm font-bold text-stone-400 uppercase tracking-widest">Internships</div>
              </div>
              <div className="p-8 bg-white rounded-3xl border border-stone-100 shadow-sm col-span-2">
                <div className="text-4xl font-bold text-stone-900 mb-2">100%</div>
                <div className="text-sm font-bold text-stone-400 uppercase tracking-widest">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-[0.2em] mb-4 block">Portfolio</span>
                <h2 className="text-5xl font-bold tracking-tight">Featured Projects</h2>
              </div>
              <p className="max-w-md text-stone-500 text-lg">
                A selection of my recent work, ranging from e-commerce platforms to collaborative SaaS tools.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {projects.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 px-6 bg-[#F5F5F5] text-black overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-20">
            <div className="md:col-span-4">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-[0.2em] mb-4 block">Journey</span>
              <h2 className="text-5xl font-bold tracking-tight mb-8">Experience & <br />Internships</h2>
              <p className="text-stone-500 text-lg leading-relaxed">
                My professional growth through internships and real-world projects has shaped my approach to software development.
              </p>
            </div>
            <div className="md:col-span-8">
              <div className="space-y-4">
                {experiences.map((exp, index) => (
                  <ExperienceItem key={index} {...exp} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto text-center mb-20">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-[0.2em] mb-4 block">Expertise</span>
            <h2 className="text-5xl font-bold tracking-tight">Technical & Soft Skills</h2>
          </div>

          {/* Technical skills marquee */}
          <div className="overflow-hidden whitespace-nowrap py-8 mb-12">
            <div className="inline-flex items-center gap-6 animate-marquee" style={{ width: 'max-content' }}>
              {repeatSkills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-50 to-emerald-100 px-8 py-4 rounded-full shadow-sm hover:shadow-md transition-shadow text-base font-semibold flex-none border border-emerald-200"
                >
                  {skill.icon && <skill.icon size={22} className="text-emerald-600" />}
                  <span className="text-stone-900">{skill.name}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Soft skills marquee (reverse) */}
          <div className="overflow-hidden whitespace-nowrap py-8">
            <div className="inline-flex items-center gap-6 animate-marquee-reverse" style={{ width: 'max-content' }}>
              {repeatSoft.map((s, i) => (
                <span
                  key={i}
                  className="inline-block bg-gradient-to-r from-stone-100 to-stone-200 px-8 py-4 rounded-full text-stone-700 text-base font-semibold flex-none border border-stone-300 hover:shadow-md transition-shadow"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 bg-emerald-600 text-white rounded-[4rem] mx-6 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-10">Let's build something <br />amazing together.</h2>
            <p className="text-xl text-emerald-50 mb-12 opacity-90">
              I'm always open to new opportunities and collaborations. Feel free to reach out!
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button onClick={() => setIsModalOpen(true)} className="bg-white text-emerald-600 px-10 py-5 rounded-3xl font-bold text-lg hover:bg-emerald-50 transition-all flex items-center gap-3">
                <Mail size={24} /> Get in Touch
              </button>
              <div className="flex items-center gap-4">
                <a href="#" className="p-5 rounded-3xl bg-emerald-700/50 hover:bg-emerald-700 transition-colors">
                  <Github size={28} />
                </a>
                <a href="#" className="p-5 rounded-3xl bg-emerald-700/50 hover:bg-emerald-700 transition-colors">
                  <Linkedin size={28} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-modal-fade">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl animate-modal-slide">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-stone-100">
                <h3 className="text-2xl font-bold text-stone-900">Get in Touch</h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-stone-100 rounded-full transition-colors"
                >
                  <X size={24} className="text-stone-600" />
                </button>
              </div>

              {/* Modal Body */}
              <form onSubmit={handleFormSubmit} className="p-8 space-y-6">
                {/* Name and Email Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-stone-900 mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Your name"
                      required
                      className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-900 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="your@email.com"
                      required
                      className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Phone and Subject Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-stone-900 mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleFormChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-900 mb-2">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleFormChange}
                      placeholder="Project inquiry"
                      required
                      className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Message Full Width */}
                <div>
                  <label className="block text-sm font-semibold text-stone-900 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    placeholder="Tell me about your project..."
                    rows="3"
                    required
                    className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-6 py-3 text-stone-900 bg-stone-100 rounded-xl font-semibold hover:bg-stone-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 text-white bg-emerald-600 rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <footer className="py-12 px-6 border-t border-stone-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-bold tracking-tighter">
            VM<span className="text-emerald-600">.</span>
          </div>
          <div className="text-stone-400 text-sm font-medium">
            © {new Date().getFullYear()} Vivek Mahey. All rights reserved.
          </div>
          <div className="flex gap-8 text-sm font-medium text-stone-500">
            <a href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
