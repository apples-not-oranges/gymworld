import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown, ArrowUpRight, Award, Bike, CalendarDays, Check, ChevronDown, Dumbbell,
  HeartPulse, Instagram, Mail, Menu, MoveRight, Play, Quote, Sparkles, Timer,
  Trophy, Users, X, Zap
} from 'lucide-react';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const accent = '#ff4d1f';

const images = {
  hero: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2200&q=85',
  hiit: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=80',
  crossfit: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
  yoga: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80',
  bike: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80',
  trainer: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
  gallery1: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80',
  gallery2: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=1200&q=80',
  gallery3: 'https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=1200&q=80',
  gallery4: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80',
  gallery5: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=80',
  gallery6: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80'
};

function SmartImage({ src, alt, className = '', style }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={`img-fallback ${className}`} style={style} aria-label={alt} role="img">
      <span>{alt}</span>
    </div>
  ) : (
    <img src={src} alt={alt} className={className} style={style} loading="lazy" onError={() => setFailed(true)} />
  );
}

function Magnetic({ children, className = '', onClick }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 16 });
  const sy = useSpring(y, { stiffness: 180, damping: 16 });
  const move = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * 0.16);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.16);
  };
  const reset = () => { x.set(0); y.set(0); };
  return <motion.button ref={ref} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={reset} onClick={onClick} className={`magnetic ${className}`}>{children}</motion.button>;
}

function Counter({ end, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1300;
    const begin = performance.now();
    const tick = (now) => {
      const p = Math.min((now - begin) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      start = Math.round(end * eased);
      setValue(start);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, end]);
  return <span ref={ref}>{value}{suffix}</span>;
}

const services = [
  ['HIIT Exercise Classes', 'Explosive intervals built for stamina, speed and serious calorie burn.', Zap, images.hiit],
  ['Aerobics', 'Fast, fun conditioning sessions that keep your heart rate high and mood higher.', HeartPulse, images.gallery4],
  ['CrossFit', 'Strength, power and conditioning with coached workouts that scale to your level.', Trophy, images.crossfit],
  ['Zumba', 'Dance-driven cardio with big energy, easy-to-follow choreography and zero boredom.', Sparkles, images.gallery3],
  ['Dance Fitness Classes', 'Rhythm meets sweat in high-energy classes designed to move the whole room.', Play, images.gallery1],
  ['Private Lessons', 'One-on-one instruction focused on technique, confidence and measurable progress.', Award, images.trainer],
  ['Personal Training', 'A personalized plan, accountability and coaching built around your exact goal.', Dumbbell, images.gallery2],
  ['Yoga Classes', 'Mobility, recovery and control to balance hard training with smarter movement.', Users, images.yoga],
  ['Adult Sports', 'Competitive and social sessions that bring people together through movement.', Users, images.gallery5],
  ['Weight Training', 'Progressive strength work using premium equipment and practical programming.', Dumbbell, images.gallery6],
  ['Nutrition Consulting', 'Simple, sustainable nutrition coaching that supports performance and body composition.', HeartPulse, images.gallery4],
  ['Cycling', 'Intervals, endurance rides and group energy that keep your legs working and your goals moving.', Bike, images.bike],
];

const schedule = {
  MON: [['06:00', 'HIIT', 'Studio 01'], ['07:30', 'Weight Training', 'Strength Floor'], ['18:00', 'Zumba', 'Studio 02'], ['19:15', 'CrossFit', 'WOD Bay']],
  TUE: [['06:30', 'Yoga', 'Studio 02'], ['08:00', 'Cycling', 'Ride Room'], ['17:30', 'Personal Training', 'PT Zone'], ['19:00', 'Aerobics', 'Studio 01']],
  WED: [['06:00', 'HIIT', 'Studio 01'], ['07:30', 'CrossFit', 'WOD Bay'], ['18:30', 'Dance Fitness', 'Studio 02'], ['20:00', 'Weight Training', 'Strength Floor']],
  THU: [['06:30', 'Yoga', 'Studio 02'], ['08:00', 'Cycling', 'Ride Room'], ['18:00', 'Zumba', 'Studio 01'], ['19:15', 'Adult Sports', 'Arena']],
  FRI: [['06:00', 'HIIT', 'Studio 01'], ['07:30', 'Weight Training', 'Strength Floor'], ['18:30', 'CrossFit', 'WOD Bay'], ['20:00', 'Dance Fitness', 'Studio 02']],
  SAT: [['08:00', 'Cycling', 'Ride Room'], ['09:30', 'Yoga', 'Studio 02'], ['11:00', 'Aerobics', 'Studio 01'], ['17:00', 'Adult Sports', 'Arena']],
};

function App() {
  const [menu, setMenu] = useState(false);
  const [day, setDay] = useState('MON');
  const hero = useRef(null);
  const marquee = useRef(null);
  const serviceRef = useRef(null);
  const heroTitle = useRef(null);
  const [activeService, setActiveService] = useState('ALL');

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const chars = heroTitle.current?.querySelectorAll('.hero-word');
      gsap.from(chars, { yPercent: 110, opacity: 0, duration: 1.1, stagger: 0.06, ease: 'power4.out', delay: 0.15 });
      gsap.to('.hero-image', { scale: 1.08, scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-grid', { y: 70, opacity: .35, scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, { y: 70, opacity: 0, duration: .85, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%' } });
      });
      gsap.utils.toArray('.service-card').forEach((el, i) => {
        gsap.from(el, { y: 60, opacity: 0, duration: .7, delay: i * .045, ease: 'power3.out', scrollTrigger: { trigger: serviceRef.current, start: 'top 72%' } });
      });
      gsap.to(marquee.current, { xPercent: -35, duration: 22, ease: 'none', repeat: -1 });
    }, hero);
    return () => ctx.revert();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenu(false);
  };

  const filters = ['ALL', 'GROUP', 'TRAINING', 'WELLNESS'];
  const category = (name) => {
    if (['Yoga Classes', 'Nutrition Consulting'].includes(name)) return 'WELLNESS';
    if (['Private Lessons', 'Personal Training', 'Weight Training'].includes(name)) return 'TRAINING';
    return 'GROUP';
  };
  const visible = services.filter(s => activeService === 'ALL' || category(s[0]) === activeService);

  return (
    <div className="site-shell">
      <header className="nav">
        <button className="brand" onClick={() => scrollTo('top')} aria-label="Gym World Fitness home"><span className="brand-mark">GW</span><span>GYM WORLD FITNESS</span></button>
        <nav className="desktop-nav">
          <button onClick={() => scrollTo('programs')}>Programs</button>
          <button onClick={() => scrollTo('schedule')}>Schedule</button>
          <button onClick={() => scrollTo('trainers')}>Trainers</button>
          <button onClick={() => scrollTo('stories')}>Stories</button>
        </nav>
        <Magnetic className="nav-cta" onClick={() => scrollTo('contact')}>JOIN NOW <ArrowUpRight size={15}/></Magnetic>
        <button className="menu-btn" onClick={() => setMenu(v => !v)} aria-label="Open menu">{menu ? <X/> : <Menu/>}</button>
      </header>

      <AnimatePresence>
        {menu && <motion.div className="mobile-menu" initial={{ y: -24, opacity: 0 }} animate={{ y:0, opacity:1 }} exit={{ y:-24, opacity:0 }}>
          {['programs','schedule','trainers','stories','contact'].map((x) => <button key={x} onClick={() => scrollTo(x)}>{x.toUpperCase()} <ArrowUpRight size={16}/></button>)}
        </motion.div>}
      </AnimatePresence>

      <main id="top">
        <section ref={hero} className="hero">
          <SmartImage src={images.hero} alt="Athletes training inside a dark modern gym" className="hero-image" />
          <div className="hero-noise" />
          <div className="hero-grid" />
          <div className="hero-content">
            <div className="eyebrow"><span className="pulse"/> GYM WORLD FITNESS / PUNE</div>
            <h1 ref={heroTitle}><span className="hero-word">TRAIN</span> <span className="hero-word accent-text">HARD.</span><br/><span className="hero-word">LIVE</span> <span className="hero-word">STRONG.</span></h1>
            <p className="hero-copy">Group classes. Personal coaching. Smarter nutrition. One place to become the strongest version of yourself.</p>
            <div className="hero-actions">
              <Magnetic className="btn btn-accent" onClick={() => scrollTo('contact')}>BOOK A FREE TRIAL <ArrowUpRight size={17}/></Magnetic>
              <button className="btn btn-ghost" onClick={() => scrollTo('programs')}>VIEW PROGRAMS <MoveRight size={17}/></button>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></div>
            <div className="hero-badge"><strong>24/7</strong><span>ACCESS<br/>AVAILABLE</span></div>
          </div>
        </section>

        <div className="marquee-wrap"><div ref={marquee} className="marquee"><span>NO EXCUSES</span><i>✦</i><span>BUILT BY REPETITION</span><i>✦</i><span>STRONGER EVERY DAY</span><i>✦</i><span>NO EXCUSES</span><i>✦</i><span>BUILT BY REPETITION</span></div></div>

        <section className="intro section-pad">
          <div className="section-kicker reveal">01 / THE GYM WORLD WAY</div>
          <div className="intro-grid">
            <div className="reveal"><h2>YOUR GOAL.<br/><span className="stroke">OUR FLOOR.</span><br/>LET'S WORK.</h2></div>
            <div className="intro-copy reveal"><p>We don't do cookie-cutter fitness. Gym World Fitness is built for people who want coaching, community and results — whether you're chasing your first 5K or your strongest year yet.</p><div className="signature">TRAIN WITH INTENT<span>GW / 01</span></div></div>
          </div>
          <div className="stats">
            <div className="stat reveal"><b><Counter end={11} suffix="+"/></b><span>PROGRAMS</span></div>
            <div className="stat reveal"><b><Counter end={42} suffix=""/></b><span>CLASSES / WEEK</span></div>
            <div className="stat reveal"><b><Counter end={1800} suffix="+"/></b><span>MEMBERS TRAINED</span></div>
            <div className="stat reveal"><b><Counter end={7} suffix=""/></b><span>DAYS OPEN</span></div>
          </div>
        </section>

        <section id="programs" ref={serviceRef} className="programs section-pad dark-section">
          <div className="section-head reveal"><div><div className="section-kicker">02 / TRAIN YOUR WAY</div><h2>EVERY PROGRAM.<br/><span className="accent-text">ONE STANDARD.</span></h2></div><p>Pick your lane, mix your methods, and keep moving. Every session is coached, challenging and built to make progress visible.</p></div>
          <div className="filters">{filters.map(f => <button key={f} className={activeService === f ? 'active' : ''} onClick={() => setActiveService(f)}>{f}</button>)}</div>
          <div className="services-grid">
            <AnimatePresence mode="popLayout">{visible.map(([title, desc, Icon, img]) => <motion.article layout key={title} className="service-card" initial={{ opacity:0, y:30 }} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}} whileHover={{ y:-8 }}>
              <div className="service-img"><SmartImage src={img} alt={title} /><div className="service-overlay"/><span className="service-index">/{String(services.findIndex(s=>s[0]===title)+1).padStart(2,'0')}</span><Icon className="service-icon" size={22}/></div>
              <div className="service-body"><h3>{title}</h3><p>{desc}</p><button onClick={() => scrollTo('contact')}>EXPLORE <ArrowUpRight size={15}/></button></div>
            </motion.article>)}</AnimatePresence>
          </div>
        </section>

        <section className="why section-pad">
          <div className="section-head reveal"><div><div className="section-kicker">03 / WHY GYM WORLD</div><h2>MORE THAN<br/><span className="stroke-dark">A MEMBERSHIP.</span></h2></div><p>Premium equipment means nothing without great coaching and a room full of people who show up. That's the culture we're building.</p></div>
          <div className="why-grid">
            {[['EXPERT COACHES','Real coaching, clear cues and programming that meets you where you are.',Award],['SMART EQUIPMENT','A serious training floor with the tools to build strength, power and endurance.',Dumbbell],['FLEXIBLE SCHEDULES','Early starts, late sessions and a weekly mix built for real-life routines.',CalendarDays],['REAL COMMUNITY','No ego circus. Just people who want to get better and make others better too.',Users]].map(([title,desc,Icon],i)=><motion.div className="why-card reveal" key={title} whileHover={{y:-6}}><div className="why-number">0{i+1}</div><Icon size={26}/><h3>{title}</h3><p>{desc}</p><ArrowUpRight className="why-arrow" size={18}/></motion.div>)}
          </div>
        </section>

        <section id="schedule" className="schedule section-pad dark-section">
          <div className="schedule-top"><div className="section-kicker reveal">04 / WEEKLY RHYTHM</div><h2 className="reveal">MAKE THE<br/><span className="accent-text">TIME. USE IT.</span></h2><div className="day-tabs reveal">{Object.keys(schedule).map(d => <button key={d} onClick={()=>setDay(d)} className={day===d?'active':''}>{d}</button>)}</div></div>
          <div className="schedule-list"><AnimatePresence mode="wait"><motion.div key={day} initial={{opacity:0,x:25}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-25}} transition={{duration:.25}}>{schedule[day].map(([time, cls, room],i)=><div className="schedule-row" key={cls+time}><span className="schedule-time">{time}</span><div><h3>{cls}</h3><span>{room}</span></div><span className="schedule-tag">{i===0?'EARLY':i===3?'EVENING':'ALL LEVELS'}</span><button onClick={()=>scrollTo('contact')}><ArrowUpRight size={18}/></button></div>)}</motion.div></AnimatePresence></div>
        </section>

        <section id="trainers" className="trainers section-pad">
          <div className="section-head reveal"><div><div className="section-kicker">05 / THE COACHES</div><h2>PEOPLE WHO<br/><span className="accent-text">PUSH BACK.</span></h2></div><p>Our coaches don't count reps from the corner. They coach, adjust, challenge and celebrate the little wins that compound.</p></div>
          <div className="trainers-grid">
            {[
              ['MAYA SHAH','Strength + Performance','8 yrs coaching',images.trainer],
              ['ARJUN KAPOOR','Conditioning + HIIT','6 yrs coaching',images.gallery6],
              ['RHEA MENON','Mobility + Yoga','9 yrs coaching',images.yoga],
            ].map(([name,role,meta,img],i)=><motion.article className="trainer-card reveal" key={name} whileHover={{y:-8}}><SmartImage src={img} alt={name}/><div className="trainer-overlay"><div><h3>{name}</h3><p>{role}</p><span>{meta}</span></div><button onClick={()=>scrollTo('contact')}><ArrowUpRight size={18}/></button></div></motion.article>)}
          </div>
        </section>

        <section id="stories" className="stories section-pad accent-section">
          <div className="quote-mark"><Quote size={46}/></div>
          <div className="testimonial-wrap"><div className="section-kicker">06 / MEMBER STORIES</div><blockquote>“The room changed my relationship with training. I stopped trying to be perfect and started showing up. Six months later, I'm stronger than I've ever been.”</blockquote><div className="testimonial-meta"><span>PRIYA S.</span><span>— 18 MONTH MEMBER</span></div></div>
          <div className="story-side"><div className="story-score">4.9<span>/5</span></div><p>average member rating</p><div className="score-line"><span/><span/><span/><span/><span/></div></div>
        </section>

        <section className="gallery section-pad dark-section">
          <div className="section-head reveal"><div><div className="section-kicker">07 / THE FLOOR</div><h2>SHOW UP.<br/><span className="accent-text">DO THE WORK.</span></h2></div><p>Training looks different on everyone. The atmosphere should make every version feel welcome.</p></div>
          <div className="gallery-grid">
            {[images.gallery1,images.gallery2,images.gallery3,images.gallery4,images.gallery5,images.gallery6].map((src,i)=><motion.div key={src} className={`gallery-item gi-${i+1} reveal`} whileHover={{scale:1.015}}><SmartImage src={src} alt={`Gym World Fitness training moment ${i+1}`}/><span>GW / {String(i+1).padStart(2,'0')}</span></motion.div>)}
          </div>
        </section>

        <section id="contact" className="contact section-pad">
          <div className="contact-panel">
            <div className="section-kicker">08 / YOUR TURN</div>
            <h2>READY TO<br/><span className="accent-text">START?</span></h2>
            <p>Book a free trial. Walk the floor. Meet a coach. Feel the difference before you commit.</p>
            <div className="contact-actions"><Magnetic className="btn btn-accent" onClick={()=>alert('Thanks — a Gym World coach will contact you shortly.')}>BOOK A FREE TRIAL <ArrowUpRight size={17}/></Magnetic><a className="contact-link" href="mailto:hello@gymworldfitness.example"><Mail size={17}/> hello@gymworldfitness.example</a></div>
          </div>
          <div className="contact-right"><div><span>HOURS</span><strong>MON–SAT / 6AM–10PM<br/>SUN / 7AM–2PM</strong></div><div><span>FOLLOW</span><strong><Instagram size={18}/> @GYMWORLDFITNESS</strong></div></div>
        </section>
      </main>

      <footer><div className="brand"><span className="brand-mark">GW</span><span>GYM WORLD FITNESS</span></div><span>TRAIN HARD. LIVE STRONG.</span><button onClick={()=>scrollTo('top')} aria-label="Back to top"><ArrowUp size={17}/></button></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
