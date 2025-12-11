import React, { useState } from 'react';
import { Grid3X3, ChevronLeft, ChevronRight } from 'lucide-react';
import './Interface.css';

const Interface = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  // Load optimized PNG images from public folder
  const images = [
    { src: '/images/interface/Amal - 1.png', title: 'ہوم اسکرین' },
    { src: '/images/interface/Amal - 2.png', title: 'روزانہ کا پیغام' },
    { src: '/images/interface/Amal - 3.png', title: 'قرآن پاک' },
    { src: '/images/interface/Amal - 4.png', title: 'سنت نبوی' },
    { src: '/images/interface/Amal - 5.png', title: 'احادیث مبارکہ' },
    { src: '/images/interface/Amal - 6.png', title: '7 منٹ عبادت' },
    { src: '/images/interface/Amal - 7.png', title: 'ایک رکوع' },
    { src: '/images/interface/Amal - 8.png', title: 'گروپ' },
    { src: '/images/interface/Amal - 9.png', title: 'پروفائل' },
    { src: '/images/interface/Amal - 10.png', title: 'ترتیبات' },
    { src: '/images/interface/Amal - 11.png', title: 'مزید' },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="interface section" id="interface">
      <div className="container">
        <div className="section-title">
          <h2>ایپ کا انٹرفیس</h2>
          <p>دیکھیں کہ عمل ایپ کیسے کام کرتی ہے</p>
        </div>

        {/* Toggle Button */}
        <div className="gallery-toggle">
          <button 
            className={`toggle-btn ${!showAll ? 'active' : ''}`}
            onClick={() => setShowAll(false)}
          >
            گیلری ویو
          </button>
          <button 
            className={`toggle-btn ${showAll ? 'active' : ''}`}
            onClick={() => setShowAll(true)}
          >
            <Grid3X3 size={18} />
            سب دیکھیں
          </button>
        </div>

        {!showAll ? (
          <>
            {/* Carousel View */}
            <div className="gallery-carousel-wrapper">
              <button className="nav-btn nav-prev" onClick={prevSlide}>
                <ChevronRight size={28} />
              </button>

              <div className="gallery-carousel">
                <div className="gallery-card-single">
                  <img src={images[activeIndex].src} alt={images[activeIndex].title} loading="lazy" />
                </div>
              </div>

              <button className="nav-btn nav-next" onClick={nextSlide}>
                <ChevronLeft size={28} />
              </button>
            </div>

            {/* Dots */}
            <div className="gallery-dots">
              {images.map((_, index) => (
                <button
                  key={index}
                  className={`gallery-dot ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
          </>
        ) : (
          /* Grid View - Show All */
          <div className="gallery-grid-view">
            {images.map((image, index) => (
              <div 
                key={index} 
                className="grid-item"
                onClick={() => {
                  setActiveIndex(index);
                  setShowAll(false);
                }}
              >
                <img src={image.src} alt={image.title} loading="lazy" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Interface;
