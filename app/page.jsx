// app/page.jsx
'use client';

import React from 'react';
import Navbar from './components/Navbar'; // ajuste o caminho conforme seu projeto

export default function Home() {
  const PHONE_NUMBER = "+19547163043";
  const PHONE_NUMBER_DISPLAY = "(954) 716-3043";
  const CLEAN_NUMBER = PHONE_NUMBER.replace(/\D/g, ''); // 19547163043
  const INSTAGRAM = "https://www.instagram.com/innovantbeauty/";
  const INSTAGRAM_APP = "instagram://user?username=innovantbeauty";

  const services = [
    {
      title: "Lip Tint",
      desc: "Soft, natural-looking lip tint with lasting results and elegant finish.",
      img: "/images/liptint.jpg",
      link: "/lip-tint",
    },
    {
      title: "Brow Lamination",
      desc: "Fuller, polished brows with symmetry and natural style.",
      img: "/images/browlamination.jpg",
      link: "/brow-lamination",
    },
    {
      title: "Lash Extensions",
      desc: "Elegant, voluminous lash extensions for a striking, long-lasting look.",
      img: "/images/lashes.jpg",
      link: "/lash-extensions",
    },
    {
      title: "Microblading",
      desc: "Natural, precise strokes that replicate real hair for balanced brows.",
      img: "/images/microblading.jpg",
      link: "/microblading",
    },
    {
      title: "Waxing",
      desc: "Professional hair removal with maximum comfort and hygiene standards.",
      img: "/images/waxing.jpg",
      link: "/brazilian-wax",
    },
  ];

  const gallery = [
    "/images/result1.jpg",
    "/images/result2.jpg",
    "/images/result3.jpg",
    "/images/result4.jpg",
    "/images/result5.jpg",
    "/images/result6.jpg",
  ];

  // Handlers com fallback seguro
  const handleCall = (e) => {
    e.preventDefault();
    try {
      window.location.href = `tel:${PHONE_NUMBER}`;
    } catch (err) {
      alert(`Erro ao ligar: ${err.message}`);
    }
  };

  const handleSms = (e) => {
    e.preventDefault();
    try {
      window.location.href = `sms:${CLEAN_NUMBER}`;
    } catch (err) {
      alert(`Erro ao enviar SMS: ${err.message}`);
    }
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    try {
      window.open(`https://wa.me/${CLEAN_NUMBER}?text=Olá%20Dani`, '_blank', 'noopener,noreferrer');
    } catch (err) {
      alert(`Erro ao abrir WhatsApp: ${err.message}`);
    }
  };

  const handleMailto = (e, address) => {
    e.preventDefault();
    try {
      window.location.href = `mailto:${address}`;
    } catch (err) {
      alert(`Erro ao abrir email: ${err.message}`);
    }
  };

  return (
    <>
      <Navbar />

      <main className="pt-20">{/* pt-20 corresponde ao h-20 do header */}
        {/* Hero */}
        <section
          className="relative z-0 flex items-center justify-center text-center bg-cover bg-center min-h-[calc(100vh-80px)]"
          style={{ backgroundImage: "url('/images/hero.jpg')" }}
        >
          {/* Overlay escuro para garantir contraste */}
          <div className="absolute inset-0 bg-black/50 pointer-events-none"></div>

          <div className="relative z-30 max-w-3xl px-4">
            <p className="font-serif italic text-pink-300 text-4xl md:text-5xl mb-6 drop-shadow-[0_6px_18px_rgba(0,0,0,0.6)]">
              Natural Beauty, Essential Care
            </p>

            <h1 className="text-4xl md:text-6xl font-serif text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.75)] leading-tight">
              Lash Extensions & Brow Perfection
            </h1>

            <p className="mt-4 md:mt-6 text-lg md:text-xl text-white drop-shadow-[0_6px_16px_rgba(0,0,0,0.7)]">
              Enhance your natural beauty with comfort, safety and precision.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              {/* Keep hrefs for fallback/SEO and add onClick to force navigation on client */}
              <a
                href={`tel:${PHONE_NUMBER}`}
                onClick={handleCall}
                className="px-6 py-3 rounded-lg bg-pink-500 text-white text-lg shadow-lg hover:bg-pink-600 transition inline-block"
                role="button"
                aria-label="Call Now"
              >
                Call Now
              </a>

              <a
                href={`sms:${CLEAN_NUMBER}`}
                onClick={handleSms}
                className="px-6 py-3 rounded-lg border-2 border-white text-white hover:bg-white hover:text-pink-600 transition inline-block"
                role="button"
                aria-label="Text Us"
              >
                Text Us
              </a>

              <a
                href={`https://wa.me/${CLEAN_NUMBER}?text=Olá%20Dani`}
                onClick={handleWhatsApp}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-lg bg-white text-pink-600 font-medium hover:bg-gray-100 transition inline-block"
                role="button"
                aria-label="WhatsApp"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-serif text-center text-gray-900 mb-12">
              Our Services
            </h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {services.map((s, i) => (
                <div
                  key={i}
                  className="group bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition"
                >
                  <img
                    src={s.img}
                    alt={s.title}
                    className="h-48 w-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{s.desc}</p>
                    <a href={s.link} className="text-pink-500 hover:text-pink-600 text-sm font-medium">
                      Learn More →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="results" className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">Results</h2>
            <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">Real before & after transformations.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {gallery.map((g, i) => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden border shadow-sm hover:shadow-md">
                  <img src={g} alt={`Result ${i + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">About Dani</h2>
              <p className="text-gray-600 text-lg mb-6">
                Dani is a beauty specialist bringing Brazilian techniques to Atlanta with a focus on natural results and comfort.
                Each treatment is personalized to your style, facial features and needs.
              </p>

              <div className="flex gap-4 mb-6">
                <a href={`tel:${PHONE_NUMBER}`} onClick={handleCall} className="px-6 py-3 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-600 transition">
                  Call Dani
                </a>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="px-6 py-3 border rounded-lg text-gray-700 hover:bg-gray-50">
                  Instagram DM
                </a>
              </div>

              {/* Instagram profile card */}
              <div className="mt-6 p-4 bg-white border rounded-lg shadow-sm">
                <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center">
                    <img src="/images/dani.jpg" alt="Dani" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">@innovantbeauty</div>
                    <div className="text-sm text-gray-600">Innovant Beauty by Dani</div>
                    <div className="text-xs text-gray-500">Entrepreneur • Daniellen Mendonca</div>
                  </div>
                </a>

                <div className="mt-3 text-sm text-gray-700">
                  <span className="font-medium">260</span> posts • <span className="font-medium">644</span> followers • <span className="font-medium">88</span> following
                </div>

                <div className="mt-2 text-sm text-gray-700 whitespace-pre-line">
                  {`All the BEAUTY you need✨
•Lashes • Microblading
• Brow Lamination • Lip Tint
🗓 Appointment only`}
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <a
                    href="https://www.zagobeautyconcept.com/?fbclid=PAZXh0bgNhZW0CMTEAAaY7y1Ryi6cpuNGqYy5p95xMdoQHQfVWWMTZzph-2R1gT0n2yJG_lks94Vo_aem_0-r9IGrJWb9jRrooP6zezw"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-pink-600 hover:underline"
                  >
                    www.zagobeautyconcept.com
                  </a>

                  <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="ml-auto inline-block px-3 py-1 rounded-md bg-pink-500 text-white text-sm hover:bg-pink-600">
                    Ver Instagram
                  </a>
                </div>

                <div className="mt-2 text-xs text-gray-500">
                  Followed by ivana.figueroa.estetica, ivanafigueroaestetica + 2 more
                </div>

                <div className="mt-3">
                  <a href={INSTAGRAM_APP} className="text-xs text-gray-600 hover:underline">Abrir no app Instagram</a>
                </div>
              </div>

              <div className="mt-8 flex justify-center md:justify-start">
                <img src="/logo-face.png" alt="Innovant Beauty Face Logo" className="h-28 w-auto opacity-90" />
              </div>
            </div>

            <div>
              <img src="/images/dani.jpg" alt="Dani" className="rounded-2xl w-full max-h-[600px] object-contain shadow-lg mx-auto" />
            </div>
          </div>
        </section>

        {/* Contact & Location Section */}
        <section id="contact" className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">Contact & Location</h2>
              <p className="text-gray-600 mb-6">
                Book your appointment or learn more about our services. We'd love to welcome you to our Alpharetta location.
              </p>

              <ul className="space-y-4 text-gray-700 text-lg">
                <li>
                  <strong>Phone:</strong>{' '}
                  <a href={`tel:${PHONE_NUMBER}`} onClick={handleCall} className="text-pink-600 hover:underline">
                    {PHONE_NUMBER_DISPLAY}
                  </a>{' '}
                  •{' '}
                  <a
                    href={`https://wa.me/${CLEAN_NUMBER}?text=Olá%20Dani`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={handleWhatsApp}
                    className="text-pink-600 hover:underline"
                  >
                    WhatsApp
                  </a>
                </li>

                <li>
                  <strong>Text:</strong>{' '}
                  <a href={`sms:${CLEAN_NUMBER}`} onClick={handleSms} className="text-pink-600 hover:underline">
                    Send a Message
                  </a>
                </li>

                <li>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:dani@innovantbeauty.com" onClick={(e) => handleMailto(e, 'dani@innovantbeauty.com')} className="text-pink-600 hover:underline">
                    dani@innovantbeauty.com
                  </a>{' '}
                  |{' '}
                  <a href="mailto:contact@innovantbeauty.com" onClick={(e) => handleMailto(e, 'contact@innovantbeauty.com')} className="text-pink-600 hover:underline">
                    contact@innovantbeauty.com
                  </a>{' '}
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=dani@innovantbeauty.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-gray-500 hover:underline ml-2"
                  >
                    (Abrir no Gmail)
                  </a>
                </li>

                <li>
                  <strong>Instagram:</strong>{' '}
                  <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:underline">
                    @innovantbeauty
                  </a>
                </li>

                <li>
                  <strong>Address:</strong>
                  <br />
                  <span className="block text-gray-600 mt-1">
                    11539 Park Woods Circle, Building 202
                    <br />
                    Alpharetta, GA 30004
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps?q=11539+Park+Woods+Circle,+Building+202,+Alpharetta,+GA+30004&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}