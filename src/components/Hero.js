import React from 'react';
import { Download, Play } from 'lucide-react';
import HeroImage from '../assets/images/Amal - Hero Section.png';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      {/* Background Pattern */}
      <div className="hero-bg">
        <div className="hero-pattern"></div>
        <div className="hero-gradient"></div>
      </div>

      <div className="container">
        <div className="hero-content">
          {/* Hero Image - Left Side */}
          <div className="hero-image">
            <div className="phone-mockup">
              <img src={HeroImage} alt="عمل ایپ" className="hero-main-img" />
            </div>
          </div>

          {/* Text Content - Right Side */}
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-icon">☪</span>
              <span>اسلامی طرز زندگی کا ساتھی</span>
            </div>
            
            <h1 className="hero-title">
              آج کا دن <span className="highlight">آج کا عمل</span>
            </h1>
            
            <p className="hero-subtitle">
              قرآن پاک، احادیث مبارکہ، دعائیں اور رہنمائی عبادت سیشنز کے ساتھ ایک پرسکون اسلامی معمول۔ اپنے آپ کو اور اپنے خاندان کو عبادت کی عادت دلائیں۔
            </p>

            <div className="hero-cta">
              <a href="#download" className="btn btn-primary btn-lg">
                <Download size={20} />
                ابھی ڈاؤن لوڈ کریں
              </a>
              <a href="#features" className="btn btn-outline btn-lg">
                <Play size={20} />
                مزید جانیں
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="hero-wave">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 50L48 45.7C96 41.3 192 32.7 288 30.2C384 27.7 480 31.3 576 40.8C672 50.3 768 65.7 864 67.3C960 69 1056 57 1152 50.8C1248 44.7 1344 44.3 1392 44.2L1440 44V100H1392C1344 100 1248 100 1152 100C1056 100 960 100 864 100C768 100 672 100 576 100C480 100 384 100 288 100C192 100 96 100 48 100H0V50Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
