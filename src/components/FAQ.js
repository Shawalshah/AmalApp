import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'عمل ایپ کیا ہے اور یہ کیسے کام کرتی ہے؟',
      answer: 'عمل ایپ ایک مکمل اسلامی ایپلیکیشن ہے جو آپ کو روزانہ کی عبادات میں مدد فراہم کرتی ہے۔ اس میں قرآن پاک، احادیث، دعائیں، اذکار اور بہت کچھ شامل ہے۔ صرف 7 منٹ روزانہ دے کر آپ اپنا روحانی سفر شروع کر سکتے ہیں۔'
    },
    {
      question: 'کیا یہ ایپ مفت ہے؟',
      answer: 'جی ہاں، عمل ایپ مکمل طور پر مفت ہے۔ تمام خصوصیات بغیر کسی فیس کے دستیاب ہیں۔ ہمارا مقصد عبادت کو ہر کسی کے لیے آسان بنانا ہے اس لیے ہم نے اسے مفت رکھا ہے۔'
    },
    {
      question: 'کیا میں اس ایپ کو آف لائن استعمال کر سکتا ہوں؟',
      answer: 'جی ہاں، عمل ایپ کی بیشتر خصوصیات آف لائن استعمال کی جا سکتی ہیں۔ ایک بار ڈیٹا ڈاؤن لوڈ ہو جانے کے بعد آپ انٹرنیٹ کے بغیر بھی قرآن، احادیث اور دعائیں پڑھ سکتے ہیں۔'
    },
    {
      question: 'کیا یہ ایپ iOS اور Android دونوں پر دستیاب ہے؟',
      answer: 'جی ہاں، عمل ایپ Google Play Store اور Apple App Store دونوں پر دستیاب ہے۔ آپ اپنے Android یا iPhone پر آسانی سے ڈاؤن لوڈ کر سکتے ہیں۔'
    },
    {
      question: 'کیا میں اپنے خاندان کے ساتھ ایپ استعمال کر سکتا ہوں؟',
      answer: 'بالکل! عمل ایپ میں گروپ کی خصوصیت موجود ہے جس سے آپ اپنے خاندان کے ساتھ مل کر عبادت کر سکتے ہیں۔ سب کی پیش رفت دیکھیں اور ایک دوسرے کی حوصلہ افزائی کریں۔'
    },
    {
      question: 'عمل ایپ کا مواد کتنا معتبر ہے؟',
      answer: 'عمل ایپ کا تمام مواد علماء کرام کی نگرانی میں تیار کیا گیا ہے۔ قرآن پاک کا متن اور ترجمہ، احادیث اور دعائیں سب معتبر ذرائع سے لی گئی ہیں۔ ہم اسلامی تعلیمات کی صحت کو یقینی بناتے ہیں۔'
    }
  ];

  return (
    <section className="faq section" id="faq">
      <div className="container">
        <div className="section-title">
          <h2>اکثر پوچھے گئے سوالات</h2>
          <p>عمل ایپ کے بارے میں عام سوالات کے جوابات</p>
        </div>

        <div className="faq-container">
          <div className="faq-icon-wrapper">
            <HelpCircle size={80} />
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                className={`faq-item ${openIndex === index ? 'active' : ''}`}
                key={index}
              >
                <button 
                  className="faq-question"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                >
                  <span className="question-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="question-text">{faq.question}</span>
                  <ChevronDown size={20} className="faq-arrow" />
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
