"use client";

import Image from "next/image";
import { Brain, Activity, Bone, Stethoscope, Clock, MapPin, Phone, MessageCircle, Calendar, ArrowLeft } from "lucide-react";
import NeuralNetwork3D from "@/components/NeuralNetwork3D";
import { motion } from "framer-motion";

export default function Home() {
  const fadeUp = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Header */}
      <header className="bg-navy text-white sticky top-0 z-50 shadow-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold flex items-center gap-2">
            <Brain className="text-teal" size={32} />
            <span>د. فادي إبراهيم</span>
          </div>
          <nav className="hidden md:flex gap-6 items-center">
            <a href="#about" className="hover:text-teal transition">عن الطبيب</a>
            <a href="#services" className="hover:text-teal transition">الخدمات</a>
            <a href="#locations" className="hover:text-teal transition">العيادات</a>
            <a href="#booking" className="bg-teal hover:bg-teal/90 text-white px-5 py-2 rounded-lg transition font-medium">احجز الآن</a>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-slate-50 dark:bg-slate-900 py-24 lg:py-40 overflow-hidden flex items-center justify-center min-h-[85vh]">
          <NeuralNetwork3D />
          <div className="container mx-auto px-6 text-center">
            <motion.div 
              className="space-y-8 relative z-10 max-w-4xl mx-auto"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-block px-4 py-2 bg-soft-teal text-teal rounded-full font-medium text-sm">
                رعاية طبية متميزة
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-navy dark:text-white leading-tight">
                استشاري جراحة المخ والأعصاب والعمود الفقري
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300">
                تشخيص وعلاج أحدث ما توصل إليه الطب في أمراض وجراحات المخ والأعصاب، نقدم رعاية متكاملة مبنية على خبرة طويلة لضمان صحتك وعافيتك.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                <a href="#booking" className="flex items-center justify-center gap-2 bg-teal hover:bg-teal/90 text-white px-8 py-4 rounded-xl text-lg font-bold transition shadow-lg shadow-teal/30">
                  <Calendar size={24} />
                  احجز كشفك الآن
                </a>
                <a href="https://wa.me/201234567890" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20b858] text-white px-8 py-4 rounded-xl text-lg font-bold transition shadow-lg shadow-[#25D366]/30">
                  <MessageCircle size={24} />
                  تواصل عبر واتساب
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 overflow-hidden relative scroll-mt-24">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div 
                className="relative z-10 order-2 md:order-1 mt-12 md:mt-0"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                {/* Doctor Image */}
                <div className="aspect-[4/5] max-w-md mx-auto md:mx-0 bg-gradient-to-tr from-teal/20 to-navy/5 rounded-3xl overflow-hidden relative shadow-2xl">
                  <Image 
                    src="/doctor.png" 
                    alt="د. فادي إبراهيم" 
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 -right-6 md:-right-10 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl flex items-center gap-4 z-20">
                  <div className="bg-soft-teal text-teal p-3 rounded-full">
                    <Activity size={32} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-navy dark:text-white">+15</div>
                    <div className="text-slate-600 dark:text-slate-400 text-sm font-medium">سنة خبرة</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="space-y-8 order-1 md:order-2 text-center md:text-right"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-5xl font-bold text-navy dark:text-white">عن د. فادي إبراهيم</h2>
                <div className="w-24 h-1 bg-teal mx-auto md:mx-0 rounded-full"></div>
                <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
                  د. فادي إبراهيم هو استشاري جراحة المخ والأعصاب والعمود الفقري، يمتلك خبرة واسعة في تشخيص وعلاج الأمراض العصبية المعقدة. حاصل على البورد في جراحة الأعصاب وزميل العديد من الجمعيات الطبية العالمية. يسعى دائماً لتقديم أحدث التقنيات العلاجية والجراحية لضمان أفضل النتائج للمرضى في بيئة آمنة ومريحة.
                </p>
                <ul className="space-y-4 text-slate-700 dark:text-slate-300 pt-4 text-lg">
                  <li className="flex items-center gap-3 justify-center md:justify-start">
                    <div className="w-2 h-2 rounded-full bg-teal shrink-0"></div>
                    حاصل على البورد في جراحة الأعصاب
                  </li>
                  <li className="flex items-center gap-3 justify-center md:justify-start">
                    <div className="w-2 h-2 rounded-full bg-teal shrink-0"></div>
                    زميل الجمعيات الطبية العالمية المرموقة
                  </li>
                  <li className="flex items-center gap-3 justify-center md:justify-start">
                    <div className="w-2 h-2 rounded-full bg-teal shrink-0"></div>
                    رائد في استخدام التدخل الجراحي المحدود
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden scroll-mt-24">
          <div className="container mx-auto px-6">
            <motion.div className="text-center space-y-4 mb-16" {...fadeUp}>
              <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white">الحالات التي نعالجها</h2>
              <div className="w-24 h-1 bg-teal mx-auto rounded-full"></div>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Brain, title: "الصداع والصداع النصفي", desc: "تشخيص دقيق وعلاج فعال لمختلف أنواع الصداع والآلام العصبية المرافقة." },
                { icon: Bone, title: "مشاكل العمود الفقري", desc: "علاج الانزلاق الغضروفي، تضيق القناة الشوكية، وآلام الرقبة والظهر." },
                { icon: Activity, title: "اضطرابات الأعصاب الطرفية", desc: "علاج التهابات الأعصاب، متلازمة النفق الرسغي، وضعف العضلات." },
                { icon: Stethoscope, title: "أورام المخ والحبل الشوكي", desc: "التشخيص المبكر والتخطيط الجراحي الدقيق للتعامل مع الأورام الحميدة والخبيثة." },
                { icon: Brain, title: "الصرع والتشنجات", desc: "بروتوكولات علاجية حديثة للسيطرة على نوبات الصرع واضطرابات الشحنات الكهربائية." },
                { icon: Activity, title: "الجلطات الدماغية", desc: "الرعاية العاجلة والمتابعة الدقيقة لحالات السكتة الدماغية ونزيف المخ." },
              ].map((service, index) => (
                <motion.div 
                  key={index} 
                  className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm hover:shadow-xl transition duration-300 border border-slate-100 dark:border-slate-700 group"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="w-16 h-16 bg-soft-teal text-teal rounded-xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition duration-300">
                    <service.icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-navy dark:text-white mb-4">{service.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Locations Section */}
        <section id="locations" className="py-24 overflow-hidden scroll-mt-24">
          <div className="container mx-auto px-6">
             <motion.div className="text-center space-y-4 mb-16" {...fadeUp}>
              <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white">عياداتنا وأوقات العمل</h2>
              <div className="w-24 h-1 bg-teal mx-auto rounded-full"></div>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div 
                className="bg-navy text-white rounded-3xl p-8 md:p-10 relative overflow-hidden shadow-2xl shadow-navy/20"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-teal/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                  <MapPin className="text-teal" /> عيادة المهندسين
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-teal shrink-0 mt-1" size={24} />
                    <p className="text-lg opacity-90">شارع البطل أحمد عبد العزيز، مبنى رقم 45، الدور الثالث، المهندسين، الجيزة</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock className="text-teal shrink-0" size={24} />
                    <p className="text-lg opacity-90">السبت، الإثنين، الأربعاء (6 م - 10 م)</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="text-teal shrink-0" size={24} />
                    <p className="text-lg font-bold" dir="ltr">+20 123 456 7890</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-10 border border-slate-200 dark:border-slate-700 shadow-xl"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-navy dark:text-white">
                  <MapPin className="text-teal" /> عيادة مصر الجديدة
                </h3>
                <div className="space-y-6 text-slate-700 dark:text-slate-300">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-teal shrink-0 mt-1" size={24} />
                    <p className="text-lg">شارع الثورة، بجوار مستشفى كليوباترا، مبنى الطبي، الدور الأول</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock className="text-teal shrink-0" size={24} />
                    <p className="text-lg">الأحد، الثلاثاء (5 م - 9 م)</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="text-teal shrink-0" size={24} />
                    <p className="text-lg font-bold text-navy dark:text-white" dir="ltr">+20 109 876 5432</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact & Booking Section */}
        <section id="booking" className="py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden scroll-mt-24">
          <div className="container mx-auto px-6 max-w-5xl">
            <motion.div 
              className="bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-teal p-10 md:p-12 md:w-2/5 text-white flex flex-col justify-center relative overflow-hidden">
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
                <h3 className="text-3xl font-bold mb-4 relative z-10">احجز موعدك</h3>
                <p className="mb-10 opacity-90 text-lg relative z-10">املأ النموذج وسنقوم بالتواصل معك لتأكيد الموعد في أقرب وقت ممكن.</p>
                <div className="space-y-8 relative z-10">
                  <div className="flex items-center gap-5">
                    <div className="bg-white/20 p-4 rounded-2xl">
                      <Phone size={28} />
                    </div>
                    <div>
                      <div className="text-sm opacity-80 mb-1">للحجز هاتفياً</div>
                      <div className="text-xl font-bold" dir="ltr">+20 123 456 7890</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="bg-white/20 p-4 rounded-2xl">
                      <MessageCircle size={28} />
                    </div>
                    <div>
                      <div className="text-sm opacity-80 mb-1">واتساب المباشر</div>
                      <div className="text-xl font-bold" dir="ltr">+20 109 876 5432</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-10 md:p-12 md:w-3/5">
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">الاسم الثلاثي</label>
                    <input type="text" className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition" placeholder="أدخل اسمك الكريم" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">رقم الهاتف</label>
                    <input type="tel" className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition" placeholder="أدخل رقم هاتفك للتواصل" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">العيادة المفضلة</label>
                      <select className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition appearance-none">
                        <option>المهندسين</option>
                        <option>مصر الجديدة</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">الموعد المفضل</label>
                      <input type="date" className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition" required />
                    </div>
                  </div>
                  <button type="button" className="w-full bg-navy hover:bg-navy/90 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2 mt-4 shadow-lg shadow-navy/20">
                    تأكيد طلب الحجز
                    <ArrowLeft size={20} />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white py-8 border-t border-white/10">
        <div className="container mx-auto px-6 text-center text-slate-400">
          <p>جميع الحقوق محفوظة &copy; {new Date().getFullYear()} د. فادي إبراهيم.</p>
        </div>
      </footer>
    </div>
  );
}
