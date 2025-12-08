import React from 'react';
import { Smartphone, Download } from 'lucide-react';
import './DownloadBanner.css';

const DownloadBanner = () => {
  return (
    <section className="download-banner" id="download">
      <div className="container">
        <div className="banner-card">
          <div className="banner-content">
            {/* Phone Mockup - Left Side */}
            <div className="banner-phone">
              <div className="phone-wrapper">
                <div className="phone-frame-banner">
                  <div className="phone-screen-banner">
                    <div className="screen-content-banner">
                      <div className="app-icon-large">
                        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="20" cy="20" r="18" fill="#1A9286"/>
                          <path d="M20 8L20 32M12 20H28M14 14L26 26M26 14L14 26" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                          <circle cx="20" cy="20" r="6" fill="#FAAA17"/>
                        </svg>
                      </div>
                      <div className="app-name-large">عمل ایپ</div>
                      <div className="app-tagline">7 منٹ کی عبادت</div>
                      <div className="download-btn-preview">
                        <Smartphone size={18} />
                        <span>Install</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content - Right Side */}
            <div className="banner-text">
              <div className="banner-badge">
                <Download size={18} />
                <span>ابھی ڈاؤن لوڈ کریں</span>
              </div>
              
              <h2>
                عمل ایپ ڈاؤن لوڈ کریں
                <br />
                <span className="highlight">اپنا روحانی سفر شروع کریں</span>
              </h2>
              
              <p>
                App Store یا Play Store سے مفت ڈاؤن لوڈ کریں اور آج ہی اپنی عبادت کا سفر شروع کریں۔
              </p>

              <div className="store-buttons-large">
                <a href="#" className="store-btn-large">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z"/>
                  </svg>
                  <div className="store-text">
                    <span>Download on the</span>
                    <strong>App Store</strong>
                  </div>
                </a>

                <a href="#" className="store-btn-large">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                  <div className="store-text">
                    <span>GET IT ON</span>
                    <strong>Google Play</strong>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadBanner;
