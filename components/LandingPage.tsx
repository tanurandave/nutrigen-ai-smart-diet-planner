import React, { useState, useEffect } from 'react';
import { Sparkles, ShoppingBag, Activity, Utensils, ArrowRight, CheckCircle, ChefHat, Heart, Zap, Mail, Twitter, Instagram, Linkedin, Send, Loader2, Moon, Sun, Phone, User, MessageSquare, Info, Star, Cpu, CalendarCheck, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import emailjs from '@emailjs/browser';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const { theme, toggleTheme } = useTheme();

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus('sending');
    
    try {
      await emailjs.send(
        'service_axq3rsf',
        'template_llcg321',
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message
        },
        'Wto5bYddq9YYsnQH1'
      );
      
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Failed to send email:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 overflow-hidden relative selection:bg-emerald-500 selection:text-white transition-colors duration-500">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none -z-10 transition-colors duration-500">
        <div className="absolute top-0 left-0 right-0 h-[800px] bg-gradient-to-br from-emerald-50/50 via-teal-50/30 to-white dark:from-emerald-900/20 dark:via-slate-900 dark:to-slate-950"></div>
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-emerald-300/10 dark:bg-emerald-500/10 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] bg-blue-300/10 dark:bg-blue-600/10 rounded-full blur-[100px] animate-float-delayed"></div>
      </div>

      {/* Sticky Modern Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center relative">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
             <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-2.5 rounded-xl shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
               <Utensils className="w-5 h-5 text-white" />
             </div>
             <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors"> Smart-Diet-AI</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {['How it Works', 'Testimonials', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace(/\s+/g, '-'))} 
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Actions & Mobile Toggle */}
          <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                aria-label="Toggle Theme"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
              
              <button
                onClick={onGetStarted}
                className="hidden sm:flex group relative items-center justify-center px-6 py-2.5 text-sm font-bold text-white transition-all duration-300 bg-slate-900 dark:bg-emerald-600 rounded-xl hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </button>

              {/* Mobile Hamburger */}
              <button 
                className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden absolute top-20 left-0 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl transition-all duration-300 origin-top overflow-hidden ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
           <div className="px-4 py-6 space-y-4 flex flex-col">
              {['How it Works', 'Testimonials', 'Contact'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(/\s+/g, '-'))}
                  className="text-left text-lg font-medium text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 py-2 border-b border-slate-100 dark:border-slate-800"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onGetStarted();
                }}
                className="mt-4 w-full py-3 bg-emerald-600 text-white rounded-xl font-bold shadow-lg"
              >
                Get Started
              </button>
           </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-20 lg:pt-48 lg:pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content with Staggered Animation */}
          <div className="text-center lg:text-left space-y-8">
             <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
               <div className="inline-flex items-center px-4 py-2 rounded-full bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900/50 shadow-sm shadow-emerald-100/50 dark:shadow-none text-emerald-700 dark:text-emerald-400 text-sm font-bold mb-6 hover:scale-105 transition-transform cursor-default">
                  <span className="relative flex h-2 w-2 mr-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  AI-Powered Nutrition v2.0 is Live
               </div>
             </div>
             
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Dieting, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500">Reimagined.</span>
            </h1>
            
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium animate-slide-up" style={{ animationDelay: '0.3s' }}>
              The world's first diet planner that adapts to your taste buds, metabolism, and lifestyle in real-time.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <button
                  onClick={onGetStarted}
                  className="w-full sm:w-auto h-14 px-10 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-lg shadow-xl shadow-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/40 hover:-translate-y-1 hover:scale-105 transition-all duration-300 flex items-center justify-center ring-4 ring-emerald-50 dark:ring-emerald-900/30"
                >
                  Generate My Plan
                </button>
                <div className="flex items-center gap-4 px-6 py-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/50 dark:border-slate-700/50">
                    <div className="flex -space-x-3">
                        {[1,2,3,4].map(i => (
                            <div key={i} className={`w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200 bg-[url('https://i.pravatar.cc/100?img=${i+20}')] bg-cover shadow-sm`}></div>
                        ))}
                    </div>
                    <div className="text-sm text-left">
                        <p className="font-bold text-slate-800 dark:text-white">12,000+</p>
                        <p className="text-slate-500 dark:text-slate-400 text-xs">Plans Generated</p>
                    </div>
                </div>
            </div>
          </div>
          
          {/* Floating UI Visual */}
          <div className="relative w-full max-w-[500px] mx-auto lg:max-w-none perspective-1000 animate-slide-up" style={{animationDelay: '0.5s'}}>
             {/* Main Card */}
             <div className="relative bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-white/60 dark:border-slate-700/60 p-8 transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-all duration-700 ease-out z-20 group animate-float">
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-slate-800/40 rounded-[2rem] pointer-events-none"></div>
                
                <div className="flex items-center justify-between mb-8 relative">
                    <div>
                        <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">Today's Target</div>
                        <div className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">2,450 kcal</div>
                    </div>
                    <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center border border-emerald-100 dark:border-emerald-800">
                        <Activity className="w-7 h-7 text-emerald-500" />
                    </div>
                </div>
                
                <div className="space-y-4 relative">
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-5 transition-transform hover:scale-102 hover:shadow-md cursor-default">
                        <div className="h-14 w-14 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500 border border-orange-100 dark:border-orange-900/30"><Zap size={24}/></div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                                <div className="font-bold text-slate-800 dark:text-slate-200">Breakfast</div>
                                <div className="text-xs font-bold bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300">8:00 AM</div>
                            </div>
                            <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Avocado Toast & Eggs</div>
                        </div>
                    </div>
                     <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-5 transition-transform hover:scale-102 hover:shadow-md cursor-default">
                        <div className="h-14 w-14 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500 border border-blue-100 dark:border-blue-900/30"><ChefHat size={24}/></div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                                <div className="font-bold text-slate-800 dark:text-slate-200">Lunch</div>
                                <div className="text-xs font-bold bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300">1:00 PM</div>
                            </div>
                            <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Quinoa Power Bowl</div>
                        </div>
                    </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -top-8 -right-8 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl animate-float-delayed border border-slate-50 dark:border-slate-700">
                     <div className="flex items-center gap-3">
                        <div className="bg-emerald-500 rounded-full p-1">
                            <CheckCircle size={20} className="text-white" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 font-bold uppercase">Status</p>
                            <p className="text-emerald-600 dark:text-emerald-400 font-bold">On Track</p>
                        </div>
                     </div>
                </div>
             </div>
             
             {/* Glow Behind */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-emerald-400/30 to-blue-400/30 dark:from-emerald-600/20 dark:to-blue-600/20 rounded-full blur-[80px] -z-10 opacity-60 animate-pulse-slow"></div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden transition-colors">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-3">The Process</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-6">Simple steps to a healthier you.</h3>
              <p className="text-lg text-slate-600 dark:text-slate-400">We've simplified nutrition planning so you can focus on cooking, eating, and living your best life.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
               {/* Connecting Line (Desktop) */}
               <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-emerald-200 via-blue-200 to-emerald-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 border-t border-dashed border-slate-300 dark:border-slate-600 -z-10"></div>

               {/* Step 1 */}
               <div className="relative flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-3xl bg-white dark:bg-slate-800 shadow-xl shadow-emerald-900/5 dark:shadow-black/20 border border-slate-100 dark:border-slate-700 flex items-center justify-center mb-8 relative z-10 transition-transform group-hover:-translate-y-2 duration-300">
                      <div className="bg-emerald-100 dark:bg-emerald-900/30 p-4 rounded-2xl text-emerald-600 dark:text-emerald-400">
                        <User size={32} />
                      </div>
                      <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center shadow-lg text-sm border-2 border-white dark:border-slate-800">1</div>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Tell us about you</h4>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed px-4">
                     Input your biometrics, activity level, and goals. We use this to calculate your exact caloric & macro needs.
                  </p>
               </div>

               {/* Step 2 */}
               <div className="relative flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-3xl bg-white dark:bg-slate-800 shadow-xl shadow-blue-900/5 dark:shadow-black/20 border border-slate-100 dark:border-slate-700 flex items-center justify-center mb-8 relative z-10 transition-transform group-hover:-translate-y-2 duration-300">
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-2xl text-blue-600 dark:text-blue-400">
                        <Cpu size={32} />
                      </div>
                       <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-500 text-white font-bold flex items-center justify-center shadow-lg text-sm border-2 border-white dark:border-slate-800">2</div>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">AI Engine Analysis</h4>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed px-4">
                     Our Gemini-powered engine processes your data against thousands of nutritious recipes to build a cohesive week.
                  </p>
               </div>

               {/* Step 3 */}
               <div className="relative flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-3xl bg-white dark:bg-slate-800 shadow-xl shadow-purple-900/5 dark:shadow-black/20 border border-slate-100 dark:border-slate-700 flex items-center justify-center mb-8 relative z-10 transition-transform group-hover:-translate-y-2 duration-300">
                      <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-2xl text-purple-600 dark:text-purple-400">
                        <CalendarCheck size={32} />
                      </div>
                       <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center shadow-lg text-sm border-2 border-white dark:border-slate-800">3</div>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Get Your Plan</h4>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed px-4">
                     Receive a full 7-day meal schedule with recipes, macro breakdowns, and a consolidated shopping list.
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-white dark:bg-slate-950 relative transition-colors">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-3">Community Stories</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-6">Loved by thousands of health enthusiasts.</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               {/* Card 1 */}
               <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-shadow duration-300">
                  <div className="flex gap-1 mb-6">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed mb-8 font-medium">
                     "I've tried every diet app out there. This is the only one that actually gave me recipes I want to eat. The shopping list feature saves me an hour every Sunday."
                  </p>
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-[url('https://i.pravatar.cc/150?img=32')] bg-cover"></div>
                     <div>
                        <h5 className="font-bold text-slate-900 dark:text-white">Sarah Jenkins</h5>
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wide">Lost 8kg in 2 months</p>
                     </div>
                  </div>
               </div>

               {/* Card 2 */}
               <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-shadow duration-300 relative top-0 md:-top-4 border-t-4 border-t-emerald-500">
                  <div className="flex gap-1 mb-6">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed mb-8 font-medium">
                     "As a vegan athlete, it's hard to hit protein goals. NutriGen instantly generated a high-protein plant-based plan that actually tastes amazing. Game changer."
                  </p>
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-[url('https://i.pravatar.cc/150?img=11')] bg-cover"></div>
                     <div>
                        <h5 className="font-bold text-slate-900 dark:text-white">Marcus Chen</h5>
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wide">Marathon Runner</p>
                     </div>
                  </div>
               </div>

               {/* Card 3 */}
               <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-shadow duration-300">
                  <div className="flex gap-1 mb-6">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed mb-8 font-medium">
                     "The UI is stunning and so easy to use. I love that I can exclude cilantro because I hate it, and the AI actually listens! Best investment for my health."
                  </p>
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-[url('https://i.pravatar.cc/150?img=5')] bg-cover"></div>
                     <div>
                        <h5 className="font-bold text-slate-900 dark:text-white">Emily Rodriguez</h5>
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wide">Busy Mom of 2</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Modern Contact Form Section */}
      <section className="py-24 relative overflow-hidden" id="contact">
        <div className="absolute inset-0 bg-slate-900 dark:bg-black skew-y-3 origin-bottom-right transform translate-y-20 -z-10 transition-colors"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 dark:from-emerald-700 dark:to-teal-800 rounded-[2.5rem] p-8 md:p-12 lg:p-16 shadow-2xl shadow-emerald-900/50 text-white relative overflow-hidden transition-colors">
                {/* Decorative Circles */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none"></div>

                <div className="relative z-10">
                    <div className="text-center mb-10">
                      <Mail className="w-12 h-12 mx-auto mb-6 text-white/80" />
                      <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
                      <p className="text-emerald-100 text-lg max-w-xl mx-auto">
                          Have questions about Smart-Diet-AI? Fill out the form below and we'll get back to you shortly.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          {/* Name Input */}
                          <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <User className="h-5 w-5 text-emerald-100/70" />
                            </div>
                            <input 
                                type="text"
                                name="name" 
                                placeholder="Your Name" 
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-emerald-100/60 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-all font-medium"
                                required
                            />
                          </div>

                          {/* Email Input */}
                          <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <Mail className="h-5 w-5 text-emerald-100/70" />
                            </div>
                            <input 
                                type="email" 
                                name="email"
                                placeholder="Email Address" 
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-emerald-100/60 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-all font-medium"
                                required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                           {/* Phone Input */}
                           <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <Phone className="h-5 w-5 text-emerald-100/70" />
                            </div>
                            <input 
                                type="tel" 
                                name="phone"
                                placeholder="Phone Number" 
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-emerald-100/60 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-all font-medium"
                            />
                          </div>

                          {/* Subject Input */}
                          <div className="relative group">
                             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <Info className="h-5 w-5 text-emerald-100/70" />
                            </div>
                            <input 
                                type="text" 
                                name="subject"
                                placeholder="Subject" 
                                value={formData.subject}
                                onChange={handleChange}
                                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-emerald-100/60 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-all font-medium"
                            />
                          </div>
                        </div>

                        {/* Message Input */}
                        <div className="relative group">
                            <div className="absolute top-3.5 left-4 flex items-start pointer-events-none">
                              <MessageSquare className="h-5 w-5 text-emerald-100/70" />
                            </div>
                            <textarea
                                name="message"
                                placeholder="Message" 
                                value={formData.message}
                                onChange={handleChange}
                                rows={4}
                                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-emerald-100/60 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-all font-medium resize-none"
                                required
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <button 
                            type="submit" 
                            disabled={status !== 'idle' && status !== 'error'}
                            className={`w-full py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center shadow-lg ${
                                status === 'success' 
                                ? 'bg-emerald-400 text-white cursor-default' 
                                : 'bg-white text-emerald-600 hover:bg-emerald-50 hover:shadow-xl hover:-translate-y-0.5'
                            }`}
                        >
                            {status === 'sending' ? (
                                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                            ) : status === 'success' ? (
                                <>
                                    <CheckCircle className="w-5 h-5 mr-2" /> Message Sent Successfully
                                </>
                            ) : status === 'error' ? (
                                'Failed to send. Try again.'
                            ) : (
                                <>
                                    Send Message <Send className="w-4 h-4 ml-2" />
                                </>
                            )}
                        </button>
                    </form>
                    
                    <p className="text-xs text-emerald-200 mt-6 text-center font-medium opacity-80">
                        We respect your privacy. Your information is never shared.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* Advanced Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 pt-32 pb-12 relative overflow-hidden transition-colors">
         {/* Footer Top Border Gradient */}
         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-400"></div>
         
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
                <div className="col-span-2 lg:col-span-2">
                    <div className="flex items-center space-x-2 mb-6">
                        <div className="p-2 bg-slate-900 dark:bg-slate-800 rounded-lg">
                            <Utensils className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-xl text-slate-900 dark:text-white">Smart-Diet-AI</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6 max-w-sm">
                        Empowering healthier lives through artificial intelligence. We believe personalised nutrition should be accessible to everyone, everywhere.
                    </p>
                    <div className="flex space-x-4">
                        {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                            <a key={i} href="#" className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-emerald-600 hover:border-emerald-200 transition-all duration-300">
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>
                
                <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-6">Product</h4>
                    <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400 font-medium">
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Features</a></li>
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Pricing</a></li>
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">API Access</a></li>
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Success Stories</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-6">Resources</h4>
                    <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400 font-medium">
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Blog</a></li>
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Nutrition Database</a></li>
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Help Center</a></li>
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Community</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-6">Company</h4>
                    <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400 font-medium">
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Terms of Service</a></li>
                    </ul>
                </div>
            </div>

            <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-slate-400 text-sm font-medium">&copy; {new Date().getFullYear()} Smart-Diet-AI. Made with <Heart className="w-3 h-3 inline text-red-400 mx-1" /> by Developers.</p>
                <div className="flex space-x-6 text-sm font-medium text-slate-400">
                    <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Privacy</a>
                    <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Terms</a>
                    <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Cookies</a>
                </div>
            </div>
         </div>
      </footer>
    </div>
  );
};