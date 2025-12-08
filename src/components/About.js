import React from 'react';
import { Heart, Users, Clock, Star } from 'lucide-react';
import './About.css';

const About = () => {
  const highlights = [
    {
      icon: <Heart size={28} />,
      title: 'عبادت کی عادت',
      desc: 'روزانہ کی عبادات میں مستقل مزاجی'
    },
    {
      icon: <Users size={28} />,
      title: 'خاندانی عبادت',
      desc: 'پورے خاندان کو عبادت سے جوڑیں'
    },
    {
      icon: <Clock size={28} />,
      title: 'صرف 7 منٹ',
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
              <h3>عبادت کی عادت ڈالنے کا بہترین ذریعہ</h3>
              <p>
                عمل ایپ ایک مکمل اسلامی ساتھی ہے جو آپ کو اور آپ کے خاندان کو روزانہ کی عبادات میں مدد فراہم کرتی ہے۔ یہ ایپ خاص طور پر ان لوگوں کے لیے بنائی گئی ہے جو اپنی مصروف زندگی میں عبادت کا وقت نکالنا چاہتے ہیں۔
              </p>
              <p>
                صرف 7 منٹ روزانہ دے کر آپ قرآن پاک کی تلاوت، احادیث مبارکہ کا مطالعہ، دعائیں اور اذکار پڑھ سکتے ہیں۔ عمل ایپ کے ساتھ عبادت کو اپنی روزمرہ زندگی کا حصہ بنائیں۔
              </p>
              <p>
                خود بھی عبادت کریں اور اپنے خاندان کو بھی عبادت کی ترغیب دیں۔ عمل ایپ آپ کے پورے خاندان کے لیے عبادت کا ایک مشترکہ پلیٹ فارم فراہم کرتی ہے۔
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
