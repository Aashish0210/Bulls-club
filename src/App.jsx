import React, { useState, useEffect } from 'react';
import {
  Dumbbell,
  MapPin,
  Phone,
  Trophy,
  Target,
  Waves,
  Music,
  Shield,
  Activity,
  Flame,
  ArrowRight,
  TrendingUp,
  Award,
  Users,
  ChevronRight,
  X
} from 'lucide-react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import './App.css';

// Assets
import heroBg from './assets/hero_final.jpg';
import gymReal from './assets/gym_real.jpg';
import badmintonReal from './assets/badminton_real.png';
import basketballReal from './assets/basketball_real.png';
import poolReal from './assets/pool_real.jpg';
import saunaReal from './assets/sauna_real.png';
import cricketReal from './assets/cricket_real.png';
import zumbaReal from './assets/zumba_real.png';
import futsalReal from './assets/futsal_real.png';

function App() {
  const [activeUsers, setActiveUsers] = useState(42);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveUsers(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const facilities = [
    {
      title: "Strength & Hypertrophy",
      icon: <Dumbbell size={40} />,
      desc: "Scientific strength protocols and elite resistance equipment for maximum metabolic conditioning.",
      img: gymReal,
      pricing: { daily: "Rs. 500", monthly: "Rs. 16,000" },
      extraContent: (
        <div className="modal-content-inner">
          <p>Our dedicated Strength & Hypertrophy zone is engineered for serious athletes. Featuring a competition-grade inventory of free weights, specialized resistance machines, and dedicated power racks, we provide the platform for progressive overload and neuromuscular adaptation.</p>
          <div className="pricing-grid-mini">
            <div className="price-tag">Daily Drop-in: <span>Rs. 500</span></div>
            <div className="price-tag">Standard Monthly: <span>Rs. 16,000</span></div>
          </div>
          <p>Whether you're training for explosive power, muscle hypertrophy, or functional endurance, our facility is maintained to international standards. Our certified strength coaches are on hand to refine your biomechanics and ensure peak performance.</p>
        </div>
      )
    },
    {
      title: "Elite Badminton",
      icon: <Trophy size={40} />,
      desc: "Olympic-grade wooden-finish courts optimized for rapid lateral movement and maximum traction.",
      img: badmintonReal,
      pricing: { session: "Rs. 300" },
      extraContent: (
        <div className="modal-content-inner">
          <p>Bulls Club houses the region's finest indoor badminton facility. Our courts feature a specialized wooden sub-floor system designed to minimize joint impact while providing consistent response for professional-grade shuttle velocity.</p>
          <div className="pricing-grid-mini">
            <div className="price-tag">Per Session (6-10 AM): <span>Rs. 300</span></div>
            <div className="price-tag">Member's Guest: <span>Rs. 200</span></div>
          </div>
          <p>Equipped with flicker-free shadowless lighting and climate-controlled ventilation, the arena is the choice of national-level athletes. From recursive drills to high-stakes tournaments, we provide an environment that demands excellence.</p>
        </div>
      )
    },
    {
      title: "Tactical Basketball",
      icon: <Target size={40} />,
      desc: "Competition-grade courts designed for tactical shooting, explosive agility, and high-intensity team drills.",
      img: basketballReal,
      extraContent: (
        <div className="modal-content-inner">
          <p>The Bulls basketball arena is engineered for supreme gameplay. Our high-grip surface ensures maximum traction for rapid crossovers and explosive verticality, while our professional-grade backboards provide the consistent response required for tactical shooting precision.</p>
          <p>Used by local elite teams for offensive strategy drills and metabolic conditioning, our court is the definitive home for those looking to dominate the hardwood through discipline and superior biomechanical execution.</p>
        </div>
      )
    },
    {
      title: "Aquatic Performance",
      icon: <Waves size={40} />,
      desc: "Semi-olympic temperature-controlled facility for low-impact conditioning and active recovery.",
      img: poolReal,
      pricing: { daily: "Rs. 500", monthly: "Rs. 9,000" },
      extraContent: (
        <div className="modal-content-inner">
          <p>Our aquatic center is a sanctuary for high-performance low-impact training. Utilizing advanced filtration and a precision temperature-control system, the pool provides the ideal medium for metabolic conditioning and hydro-recovery.</p>
          <div className="pricing-grid-mini">
            <div className="price-tag">Daily (Adult): <span>Rs. 500</span></div>
            <div className="price-tag">Monthly (Adult): <span>Rs. 9,000</span></div>
          </div>
          <p>With dedicated lanes for swimming drills and guided water-based resistance training, athletes can maintain cardiovascular output while minimizing mechanical stress on joints and connective tissues.</p>
        </div>
      )
    },
    {
      title: "Thermotherapy Sauna",
      icon: <Flame size={40} />,
      desc: "Precision heat therapy for enhanced circulation, detoxification, and accelerated muscle repair.",
      img: saunaReal,
      pricing: { daily: "Rs. 700" },
      extraContent: (
        <div className="modal-content-inner">
          <p>Post-training recovery is where champions are made. Our state-of-the-art Finnish style sauna utilizes dry heat thermotherapy to increase blood flow, reduce muscular inflammation, and accelerate the removal of metabolic waste.</p>
          <div className="pricing-grid-mini">
            <div className="price-tag">Daily (6-10 AM): <span>Rs. 700</span></div>
            <div className="price-tag">Member's Guest: <span>Rs. 600</span></div>
          </div>
          <p>Regular thermic exposure at Bulls Club assists in improving cardiovascular health and respiratory function, ensuring you're ready for the next high-intensity session in the arena.</p>
        </div>
      )
    },
    {
      title: "Precision Cricket",
      icon: <Target size={40} />,
      desc: "Premier indoor recursive nets designed for professional stroke-play and high-velocity bowling practice.",
      img: cricketReal,
      extraContent: (
        <div className="modal-content-inner">
          <p>Our Precision Cricket nets provide an all-weather environment for recursive skill development. Designed for both batsmen and bowlers, the high-performance turf mimics natural pitch behavior, allowing for professional-grade ball tracking and biomechanical refinement.</p>
          <p>Equipped with high-velocity bowling machines and flicker-free lighting, Bulls Club is the choice for athletes focused on technical mastery and consistent performance under pressure.</p>
        </div>
      )
    },
    {
      title: "Zumba Party",
      icon: <Music size={40} />,
      desc: "High-energy dance sessions burning 600-700 calories per hour.",
      img: zumbaReal,
      extraContent: (
        <div className="modal-content-inner">
          <p>At Bulls club, Lalitpur, Kathmandu we provide professional Zumba classes for both males and females of all ages, shapes and sizes. Our zumba classes is one hour class based on a interval training principle prepared with combining both slower dance to upbeat fast dance moves, relating both higher and lower intensity exercises. Discarding the negative effects, our Zumba classes are focus on sliming and toning your body which works for beginners and also advanced exercisers.</p>
          <p>Generally, our Zumba classes start with warm up and then are followed by general routines of performing the Zumba art which burns down 600-700 calories at one day. And finally after completing one hour class session we finished off with stretch to relax the muscles and to bring heart rate down.</p>
          <p>Our Zumba classes are strictly performed by our professional and certified well experienced Zumba instructor. Moreover, our Zumba class teacher here in Bulls club Lalitpur, Kathmandu are always ready to help you with your fitness and healthy diet inquiries. While you join our Zumba classes, we highly encourage you to wear comfy aerobic outfits so you can exercise freely and comfortably. Come on join us in our Zumba party every day, burn more calories and lead towards healthy life style.</p>
        </div>
      )
    },
    {
      title: "Pro Futsal",
      icon: <Trophy size={40} />,
      desc: "High-quality indoor turf for fast-paced professional gameplay and drills.",
      img: futsalReal,
      extraContent: (
        <div className="modal-content-inner">
          <p>Bulls Club features a premier indoor Futsal court designed for both professional training and competitive amateur tournaments. Our high-grade artificial turf provides the perfect balance of ball speed and joint protection.</p>
          <p>Whether you're looking to host a corporate match, improve your tactical footwork, or join our community leagues, our facility is equipped with professional lighting and spectator seating for an elite experience.</p>
        </div>
      )
    }
  ];

  const revealVariant = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <div className="app">

      {/* Immersive Navigation */}
      <nav className="navbar">
        <div className="logo">
          BULLS<span>CLUB</span>
        </div>
        <div className="nav-links">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#facility" className="nav-link">Facility</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
        <div className="nav-actions">
          <div className="live-badge">
            <div className="pulse-dot"></div> {activeUsers} Members Live
          </div>
          <button className="nav-btn" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>JOIN THE ARENA</button>
        </div>
      </nav>

      {/* Hero (Retained for Stability) */}
      <section className="hero" id="home">
        <motion.div initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.5, delay: 0.5 }} className="hero-deco-text">BULLS CLUB</motion.div>
        <motion.div initial={{ height: 0 }} animate={{ height: '30vh' }} transition={{ duration: 1.5, delay: 1 }} className="hero-vertical-line" />
        <div className="hero-bg-container">
          <img src={heroBg} alt="Bulls Club" />
          <div className="hero-overlay"></div>
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 100 }}>
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }} className="hero-content">
            <div className="hero-pre-title-container">
              <span className="hero-pre-title">EVOLVE BEYOND</span>
            </div>
            <h1 className="hero-title">
              MASTER YOUR <br />
              <span className="font-sport outline-text" style={{ fontSize: '1.2em', WebkitTextStroke: '2px #fff', color: 'transparent' }}>CRAFT</span>
            </h1>
            <p className="hero-subtitle">Nakkhu's definitive sanctuary for peak performance. We forge champions through biomechanical precision, scientific conditioning, and an unrivaled high-performance culture.</p>
            <div className="hero-btns">
              <button
                className="btn-primary-large"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                GET MEMBERSHIP
              </button>
              <button
                className="btn-outline-large"
                onClick={() => document.getElementById('facility').scrollIntoView({ behavior: 'smooth' })}
              >
                OUR FACILITY
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* One Stop Section - Highly Optimized */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariant}
            className="arena-card"
          >
            <div className="experience-content">
              <span className="section-tag" style={{ color: 'var(--primary)', letterSpacing: '8px', fontSize: '0.7rem' }}>DISCOVER THE SANCTUARY</span>
              <h2 className="section-title" style={{ marginBottom: '2rem', fontSize: 'clamp(3rem, 7vw, 5rem)', color: '#000', lineHeight: '0.85' }}>THE "ONE STOP"<br /><span className="font-sport" style={{ color: 'var(--primary)', fontSize: '1.25em' }}>PRESTIGE ARENA</span></h2>
              <p style={{ color: 'rgba(0,0,0,0.6)', fontSize: '1.1rem', lineHeight: '1.8', maxWidth: '90%' }}>
                Bulls Club Nakkhu is the definitive destination for athletes who demand unrivaled infrastructure.
                From our low-impact semi-olympic pool to tournament-grade athletic arenas—we provide
                the ecosystem designed for elite-level success.
              </p>
              <motion.button
                whileHover={{ gap: '1.5rem' }}
                className="btn-primary-large"
                onClick={() => document.getElementById('facility').scrollIntoView({ behavior: 'smooth' })}
              >
                DISCOVER MORE <ArrowRight size={20} />
              </motion.button>
            </div>
            <div className="arena-visual">
              <img src={poolReal} alt="Elite Sanctuary" loading="lazy" />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, #fff 0%, #fff 10%, rgba(255,255,255,0.8) 25%, transparent 70%)'
              }}></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section" id="facility" style={{ background: '#000' }}>
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariant}
            style={{ marginBottom: '4rem', textAlign: 'center' }}
          >
            <span style={{ color: 'var(--primary)', fontWeight: 800, letterSpacing: '8px', textTransform: 'uppercase', fontSize: '0.7rem' }}>ELITE DISCIPLINES</span>
            <h2 className="section-title" style={{ marginTop: '1.5rem', color: '#fff', fontSize: 'clamp(3.5rem, 8vw, 6.5rem)' }}>MASTER YOUR <span className="font-sport outline-text" style={{ fontSize: '1.1em', WebkitTextStroke: '1.5px #fff', color: 'transparent' }}>CRAFT</span></h2>
          </motion.div>

          <div className="facility-grid">
            {facilities.map((fac, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="facility-card"
                onClick={() => setSelectedFacility(fac)}
                style={{ cursor: 'pointer' }}
              >
                <div className="fac-icon-wrapper">
                  {fac.icon}
                </div>
                <div className="fac-header">
                  <h3>{fac.title}</h3>
                  <p className="fac-desc">{fac.desc}</p>
                </div>
                {fac.img && (
                  <img src={fac.img} alt={fac.title} className="fac-img-preview" loading="lazy" />
                )}
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--primary)', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '2px' }}>
                  LEARN MORE <ChevronRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>

          <AnimatePresence>
            {selectedFacility && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="facility-modal-overlay"
                onClick={() => setSelectedFacility(null)}
              >
                <motion.div
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 100, opacity: 0 }}
                  className="facility-modal"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button className="close-modal" onClick={() => setSelectedFacility(null)}>
                    <X size={32} />
                  </button>
                  <div className="modal-grid">
                    <div className="modal-visual">
                      <img src={selectedFacility.img} alt={selectedFacility.title} loading="lazy" />
                      <div className="modal-visual-overlay"></div>
                    </div>
                    <div className="modal-content">
                      <span className="section-tag">Elite Discipline</span>
                      <h2 className="modal-title">{selectedFacility.title}</h2>
                      <div className="modal-body">
                        {selectedFacility.extraContent ? selectedFacility.extraContent : (
                          <div className="modal-content-placeholder">
                            <p>{selectedFacility.desc}</p>
                            <p>Our {selectedFacility.title} facility is equipped with state-of-the-art equipment and monitored by professional trainers to ensure the best possible experience for our members.</p>
                          </div>
                        )}
                      </div>
                      <button
                        className="btn-primary-large"
                        style={{ marginTop: '3rem', width: '100%' }}
                        onClick={() => {
                          setSelectedFacility(null);
                          document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        BOOK A SESSION
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* About Section - Heritage & Mission */}
      <section className="section" id="about" style={{ background: '#fff' }}>
        <div className="container">
          <div className="about-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="about-image-container"
            >
              <img src={gymReal} alt="Bulls Club Heritage" loading="lazy" />
              <div className="hero-overlay" style={{ background: 'linear-gradient(45deg, rgba(204,0,0,0.1), transparent)' }}></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="about-content"
            >
              <span className="section-tag">ELITE HERITAGE</span>
              <h2 className="section-title">ENGINEERED FOR <br /><span className="font-sport" style={{ color: 'var(--primary)' }}>SUPREMACY</span></h2>
              <p>Since its inception, Bulls Club has been the architectural lighthouse for athletic achievement. We don't just provide equipment; we curate a high-performance ecosystem where scientific protocols meet world-class infrastructure. Our mission is to forge champions through metabolic conditioning, relentless biomechanical refinement, and an unbreakable community bond built on discipline.</p>

              <div className="about-stats">
                <div className="about-stat-item">
                  <h3>12+</h3>
                  <p>YEARS OF EXCELLENCE</p>
                </div>
                <div className="about-stat-item">
                  <h3>5000+</h3>
                  <p>SUCCESS STORIES</p>
                </div>
                <div className="about-stat-item">
                  <h3>Elite</h3>
                  <p>ATHLETE STATUS</p>
                </div>
              </div>

              <button
                className="btn-primary-large"
                style={{ marginTop: '3rem' }}
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                JOIN THE LEGACY
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Arena section - Surprise Visual */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="arena-card" style={{ direction: 'rtl' }}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariant}
              className="experience-content"
              style={{ direction: 'ltr' }}
            >
              <span className="section-tag" style={{ color: 'var(--primary)', letterSpacing: '8px', fontSize: '0.7rem' }}>GLOBAL REACH</span>
              <h2 className="section-title" style={{ marginBottom: '2.5rem', fontSize: 'clamp(3rem, 7vw, 5rem)', color: '#000', lineHeight: '0.85' }}>THE BULLS <br /><span className="font-sport outline-text" style={{ fontSize: '1.2em', WebkitTextStroke: '1.5px #000', color: 'transparent' }}>DOMINION</span></h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '1rem' }}>
                <div className="stat-box">
                  <h3>1200+</h3>
                  <p>ELITE ATHLETES</p>
                </div>
                <div className="stat-box">
                  <h3>15+</h3>
                  <p>COACHES</p>
                </div>
                <div className="stat-box">
                  <h3>24/7</h3>
                  <p>VIGILANCE</p>
                </div>
                <div className="stat-box">
                  <h3>100%</h3>
                  <p>FORTITUDE</p>
                </div>
              </div>
            </motion.div>
            <div className="arena-visual">
              <img src={heroBg} alt="The Arena" loading="lazy" />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to left, #fff 0%, #fff 10%, rgba(255,255,255,0.8) 25%, transparent 70%)'
              }}></div>

              <div style={{ position: 'absolute', bottom: '3rem', right: '3rem', display: 'flex', gap: '1rem', zIndex: 10 }}>
                <div className="pulse-dot"></div>
                <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#fff', letterSpacing: '1px' }}>LIVE SESSION</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - Optimized Layout */}
      <section className="section" id="contact">
        <div className="container">
          <div className="contact-wrapper">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariant}
            >
              <span className="section-tag" style={{ letterSpacing: '8px' }}>CONTACT THE ARENA</span>
              <h2 className="section-title">CLAIM YOUR<br /><span className="font-sport" style={{ color: 'var(--primary)' }}>ELITE PASS</span></h2>

              <div className="contact-form">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" className="form-input" placeholder="Name" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" className="form-input" placeholder="Email" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Service Area</label>
                  <select className="form-input">
                    <option>Weight Training</option>
                    <option>Swimming</option>
                    <option>Badminton</option>
                    <option>Basketball</option>
                    <option>Zumba Party</option>
                    <option>Futsal</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea className="form-input" rows="3" placeholder="How can we help?"></textarea>
                </div>
                <button className="submit-btn">SEND INQUIRY</button>
              </div>

              <div className="contact-info-grid">
                <a
                  href="https://www.google.com/maps/search/Bulls+Club+Nakkhu/@27.6621996,85.3023249,17z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-card"
                >
                  <div className="icon-sphere"><MapPin size={14} /></div>
                  <div>
                    <h4 className="info-label">LOCATION</h4>
                    <p className="info-text">Nakkhu, Lalitpur</p>
                  </div>
                </a>

                <a
                  href="tel:+977015592599"
                  className="contact-info-card"
                >
                  <div className="icon-sphere"><Phone size={14} /></div>
                  <div>
                    <h4 className="info-label">HOTLINE</h4>
                    <p className="info-text">+977-01-5592599</p>
                  </div>
                </a>

                <div className="contact-info-card">
                  <div className="icon-sphere"><TrendingUp size={14} /></div>
                  <div>
                    <h4 className="info-label">OPERATIONS</h4>
                    <p className="info-text">05:00 - 22:00</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              style={{ height: '100%' }}
            >
              <span className="section-tag" style={{ letterSpacing: '8px' }}>THE BULLS DOMINION</span>
              <div className="contact-visual">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1766.864704604908!2d85.3023249!3d27.6621996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb182e00000001%3A0x7d00000000000000!2sBulls%20Club!5e0!3m2!1sen!2snp!4v1620000000000!5m2!1sen!2snp"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(100%) contrast(1.1) brightness(0.95)' }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Optimized Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">BULLS<span>CLUB</span></div>
              <p>Nakkhu's premier sanctuary for elite performance and world-class athletic disciplines. Engineered for supremacy since 2012.</p>
              <div className="footer-social-grid">
                <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
                <a href="#" className="social-icon"><i className="fab fa-youtube"></i></a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <div className="footer-links">
                <a href="#home" className="footer-link">The Arena</a>
                <a href="#facility" className="footer-link">Disciplines</a>
                <a href="#contact" className="footer-link">Elite Pass</a>
                <a href="#home" className="footer-link">Community</a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Elite Support</h4>
              <div className="footer-links">
                <a href="#" className="footer-link">Athlete Center</a>
                <a href="#" className="footer-link">Recovery Protocols</a>
                <a href="#" className="footer-link">Member Policy</a>
                <a href="#" className="footer-link">Academy Entry</a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Academy Intel</h4>
              <p style={{ marginBottom: '1.5rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>The Bulls List: Receive scientific training updates and exclusive academy event invites.</p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input type="email" placeholder="Athlete Email" style={{ background: '#111', border: '1px solid #222', padding: '0.8rem', color: '#fff', width: '100%' }} />
                <button style={{ background: 'var(--primary)', border: 'none', padding: '0.8rem 1.5rem', color: '#fff', cursor: 'pointer', fontWeight: 900 }}>ENTER</button>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="copyright">© 2026 BULLS CLUB ARENA LALITPUR. ALL RIGHTS RESERVED.</p>
            <div style={{ display: 'flex', gap: '2rem' }}>
              <motion.div whileHover={{ color: 'var(--primary)' }} style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.2)' }}><Award size={20} /></motion.div>
              <motion.div whileHover={{ color: 'var(--primary)' }} style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.2)' }}><Activity size={20} /></motion.div>
              <motion.div whileHover={{ color: 'var(--primary)' }} style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.2)' }}><Users size={20} /></motion.div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
