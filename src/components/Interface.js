import React from 'react';
import { Sparkles, BookOpen, Sun, Heart, BookMarked, Clock, Users, MessageCircle } from 'lucide-react';
import HomeImage from '../assets/images/Home.png';
import Amal1Image from '../assets/AmalApp Interface/Amal - 1.png';
import Amal2Image from '../assets/AmalApp Interface/Amal - 2.png';
import Amal3Image from '../assets/AmalApp Interface/Amal - 3.png';
import Amal4Image from '../assets/AmalApp Interface/Amal - 4.png';
import Amal5Image from '../assets/AmalApp Interface/Amal - 5.png';
import Amal6Image from '../assets/AmalApp Interface/Amal - 6.png';
import Amal7Image from '../assets/AmalApp Interface/Amal - 7.png';
import Amal8Image from '../assets/AmalApp Interface/Amal - 8.png';
import Amal9Image from '../assets/AmalApp Interface/Amal - 9.png';
import Amal10Image from '../assets/AmalApp Interface/Amal - 10.png';
import Amal11Image from '../assets/AmalApp Interface/Amal - 11.png';
import './Interface.css';

const Interface = () => {
  // Sections data is no longer used for rendering, but kept for reference if needed later
  const sections = [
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
      case 1: return Amal1Image;
      case 2: return Amal2Image;
      case 3: return Amal3Image;
      case 4: return Amal4Image;
      case 5: return Amal5Image;
      case 6: return Amal6Image;
      case 7: return Amal7Image;
      case 8: return Amal8Image;
      case 9: return Amal9Image;
      case 10: return Amal10Image;
      case 11: return Amal11Image;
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
          {/* Display all banners vertically */}
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((id) => (
            <div key={id} className="interface-banner-container">
              <img 
                src={getImage(id)} 
                alt={`Feature ${id}`} 
                className="interface-banner-img" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interface;
