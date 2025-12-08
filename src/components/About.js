import React from 'react';
import { Heart, Users, Clock, Star } from 'lucide-react';
import './About.css';

const About = () => {
  const highlights = [
    {
      icon: <Heart size={28} />,
      title: 'روزانہ کی رہنمائی',
      desc: 'زندگی سنوارنے کے لیے بہترین معمول'
    },
    {
      icon: <Users size={28} />,
      title: 'خاندانی تربیت',
      desc: 'اپنے پیاروں کے ساتھ نیکی کا سفر'
    },
    {
      icon: <Clock size={28} />,
      title: '7 قیمتی منٹ',
      desc: 'مختصر مگر مؤثر عبادتی معمول'
    },
    {
      icon: <Star size={28} />,
      title: 'آسان رسائی',
      desc: 'سادہ اور صارف دوست ڈیزائن'
    }
  ];

  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-title">
          <h2>عمل ایپ کے بارے میں</h2>
          <p>عبادت کی عادت ڈالنے کا آسان ترین ذریعہ</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <div className="about-main-text">
              <h3>اپنے موبائل کے استعمال کو قیمتی بنائیں</h3>
              <p>
                عمل ایپ ایک مکمل اسلامی ساتھی ہے جو آپ کو اور آپ کے خاندان کو بہترین دینی رہنمائی فراہم کرتی ہے۔ یہ ایپ خاص طور پر ان لوگوں کے لیے بنائی گئی ہے جو اپنی مصروف زندگی میں روحانیت اور سکون شامل کرنا چاہتے ہیں۔
              </p>
              <p>
                صرف 7 منٹ روزانہ دے کر آپ قرآن پاک کی تلاوت، احادیث مبارکہ کا مطالعہ، دعائیں اور اذکار پڑھ سکتے ہیں۔ عمل ایپ کے ساتھ نیکی اور بہتری کو اپنی روزمرہ زندگی کا حصہ بنائیں۔
              </p>
              <p>
                خود بھی فائدہ اٹھائیں اور اپنے خاندان کو بھی اس نیک سفر میں شامل کریں۔ عمل ایپ آپ کے پورے خاندان کے لیے دینی تربیت اور سیکھنے کا ایک مشترکہ پلیٹ فارم فراہم کرتی ہے۔
              </p>
            </div>

            <div className="about-quote">
              <div className="quote-icon">❝</div>
              <blockquote>
                افضل عبادت وہ ہے جو مسلسل کی جائے، چاہے وہ کم ہی کیوں نہ ہو۔
              </blockquote>
              <cite>— حدیث نبوی ﷺ</cite>
            </div>
          </div>

          <div className="about-highlights">
            {highlights.map((item, index) => (
              <div className="highlight-card" key={index}>
                <div className="highlight-icon">
                  {item.icon}
                </div>
                <div className="highlight-content">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="about-decoration">
          <div className="deco-circle deco-1"></div>
          <div className="deco-circle deco-2"></div>
        </div>
      </div>
    </section>
  );
};

export default About;
