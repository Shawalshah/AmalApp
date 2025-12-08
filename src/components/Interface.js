import React from 'react';
import { Sparkles, BookOpen, Sun, Heart, BookMarked, Clock, Users, MessageCircle } from 'lucide-react';
import HomeImage from '../assets/images/Home.png';
import AjKiQimtiBath from '../assets/images/Aj ki Qimti bath.png';
import QuranKiTafseel from '../assets/images/Quran ki Tafseel.png';
import SunatiRasool from '../assets/images/Sunati Rasool.png';
import AhadeesNabwi from '../assets/images/Ahadees Nabwi.png';
import QimtiMinuts from '../assets/images/7 Qimiti Minuts.png';
import EkRuku from '../assets/images/Ek Rukuu.png';
import GroupImage from '../assets/images/Group.png';
import './Interface.css';

const Interface = () => {
  const sections = [
    {
      id: 1,
      title: 'گھر یلو اور دفاتر کی مصروفیات زندگی سے ٹائم نکالیں ۔',
      description: 'عمل ایپ کا سادہ اور خوبصورت ڈیزائن آپ کو آسانی سے ہر چیز تک رسائی دیتا ہے۔ تمام خصوصیات ایک ہی جگہ پر موجود ہیں۔ کوئی پیچیدگی نہیں، صرف عبادت پر توجہ۔ ہر عمر کے صارفین کے لیے آسان استعمال۔',
      icon: <Sparkles size={32} />,
      color: '#1A9286',
      imagePosition: 'right',
      features: ['آسان استعمال', 'تمام عمر کے لیے', 'خوبصورت ڈیزائن', 'فوری رسائی']
    },
    {
      id: 2,
      title: 'اپنے فارغ اوقات کو اللہ کی یاد سے قیمتی بنائیں۔',
      description: 'ہر روز ایک نیا حکمت بھرا پیغام جو آپ کے دل کو سکون دے۔ قرآن و حدیث سے ماخوذ اقوال زریں جو زندگی کو بہتر بنائیں۔ اسے اپنے پیاروں کے ساتھ شیئر کریں۔ روزانہ نیا پیغام آپ کا منتظر ہے۔',
      icon: <Sun size={32} />,
      color: '#FAAA17',
      imagePosition: 'left',
      features: ['روزانہ نیا پیغام', 'شیئر کریں', 'دل کو سکون', 'حکمت بھرا']
    },
    {
      id: 3,
      title: 'اپنے موبائل کے استعمال کو قیمتی بنائیں۔',
      description: 'قرآن پاک کی آیات کا اردو ترجمہ اور آسان تفسیر۔ روزانہ کچھ آیات پڑھیں اور ان کا مفہوم سمجھیں۔ تلاوت کے ساتھ سمجھ بھی بڑھائیں۔ اپنی رفتار سے پڑھیں، کوئی جلدی نہیں۔',
      icon: <BookOpen size={32} />,
      color: '#E74C3C',
      imagePosition: 'right',
      features: ['اردو ترجمہ', 'آسان تفسیر', 'اپنی رفتار سے', 'روزانہ پڑھیں']
    },
    {
      id: 4,
      title: 'ایک دن میں کسی ایک سنت پر عمل کو اپنی زندگی کا حصہ بنائیں۔',
      description: 'رسول اللہ ﷺ کی سنتوں کو اپنی زندگی میں شامل کریں۔ روزمرہ زندگی کی سنتیں آسان انداز میں سیکھیں۔ سونے، جاگنے، کھانے پینے کی سنتیں۔ اپنی زندگی کو سنت کے مطابق ڈھالیں۔',
      icon: <Heart size={32} />,
      color: '#9B59B6',
      imagePosition: 'left',
      features: ['روزمرہ سنتیں', 'آسان انداز', 'عملی رہنمائی', 'زندگی بدلیں']
    },
    {
      id: 5,
      title: 'ایک دن میں ایک حدیث یاد کریں۔',
      description: 'رسول اللہ ﷺ کی احادیث مبارکہ کا خوبصورت مجموعہ۔ ہر حدیث کا اردو ترجمہ اور مختصر تشریح۔ موضوع کے لحاظ سے ترتیب دی گئی احادیث۔ روزانہ ایک حدیث پڑھیں اور عمل کریں۔',
      icon: <BookMarked size={32} />,
      color: '#3498DB',
      imagePosition: 'right',
      features: ['اردو ترجمہ', 'موضوع وار', 'مختصر تشریح', 'روزانہ پڑھیں']
    },
    {
      id: 6,
      title: 'اپنے فارغ اوقات کو اللہ کی یاد سے قیمتی بنائیں۔',
      description: 'صرف 7 منٹ میں اپنا روحانی سفر مکمل کریں۔ ایک مختصر مگر مؤثر عبادتی معمول جو آپ کے دن کو بابرکت بنائے۔ نماز کے بعد یا کسی بھی وقت کریں۔ عادت بنائیں، فوائد سمیٹیں۔',
      icon: <Clock size={32} />,
      color: '#1ABC9C',
      imagePosition: 'left',
      features: ['صرف 7 منٹ', 'مؤثر معمول', 'کسی بھی وقت', 'عادت بنائیں']
    },
    {
      id: 7,
      title: 'روز قرآن پاک کے ایک رکوع کو سمجھیں اور اپنا جائزہ لیں۔',
      description: 'روزانہ قرآن پاک کا ایک رکوع پڑھنے کی عادت ڈالیں۔ ترجمے کے ساتھ پڑھیں اور سمجھیں۔ آہستہ آہستہ قرآن مکمل کریں۔ اپنی پیش رفت دیکھیں اور حوصلہ پائیں۔',
      icon: <BookOpen size={32} />,
      color: '#F39C12',
      imagePosition: 'right',
      features: ['روزانہ ایک رکوع', 'ترجمے کے ساتھ', 'پیش رفت دیکھیں', 'قرآن مکمل کریں']
    },
    {
      id: 8,
      title: 'گھر کے افراد اور دوستوں کا گروپ بنائیں۔',
      description: 'اپنے خاندان اور دوستوں کے ساتھ مل کر عبادت کریں۔ گروپ بنائیں اور سب کی پیش رفت دیکھیں۔ ایک دوسرے کی حوصلہ افزائی کریں۔ مل کر عبادت کی عادت ڈالیں۔',
      icon: <Users size={32} />,
      color: '#E91E63',
      imagePosition: 'left',
      features: ['خاندان کے ساتھ', 'گروپ بنائیں', 'حوصلہ افزائی', 'مل کر عمل']
    }
  ];

  const getImage = (id) => {
    switch(id) {
      case 2: return AjKiQimtiBath;
      case 3: return QuranKiTafseel;
      case 4: return SunatiRasool;
      case 5: return AhadeesNabwi;
      case 6: return QimtiMinuts;
      case 7: return EkRuku;
      case 8: return GroupImage;
      default: return HomeImage;
    }
  };

  return (
    <section className="interface section" id="interface">
      <div className="container">
        <div className="section-title">
          <h2>ایپ کا انٹرفیس</h2>
          <p>دیکھیں کہ عمل ایپ کیسے کام کرتی ہے</p>
        </div>

        <div className="interface-sections">
          {sections.map((section, index) => (
            <div 
              className={`interface-item ${section.imagePosition === 'left' ? 'reverse' : ''}`}
              key={section.id}
            >
              {/* Phone Image */}
              <div className="interface-image">
                <img 
                  src={getImage(section.id)} 
                  alt={section.title} 
                  className={`interface-phone-img ${section.id === 3 ? 'quran-img' : ''} ${section.id === 4 ? 'sunnah-img' : ''} ${section.id === 5 ? 'ahadees-img' : ''} ${section.id === 7 ? 'ekruku-img' : ''} ${section.id === 8 ? 'group-img' : ''}`}
                />
              </div>

              {/* Text Content */}
              <div className="interface-content">
                <div className="content-icon" style={{ background: `${section.color}15`, color: section.color }}>
                  {section.icon}
                </div>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
                <div className="feature-tags">
                  {section.features.map((feat, i) => (
                    <span 
                      key={i} 
                      className="feature-tag"
                      style={{ background: `${section.color}10`, color: section.color }}
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interface;
