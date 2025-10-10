import WaxCard from '../components/WaxCard';

export const metadata = {
  title: "Brazilian Wax in Atlanta | Innovant Beauty by Dani",
  description:
    "Professional Brazilian waxing and hair removal in Atlanta. Comfort-first techniques, hygiene, and long-lasting smooth results.",
};

export default function BrazilianWaxPage() {
  const PHONE = "+19547163043";
  const INSTAGRAM = "https://instagram.com/SEU_INSTAGRAM";
  const EMAILS = ["dani@innovantbeauty.com", "contact@innovantbeauty.com"];

  const menu = [
    { name: "Brazilian Wax", note: "Full front + back (as desired)", price: "Starting at $$" },
    { name: "Bikini Full", note: "More than the line, less than Brazilian", price: "Starting at $$" },
    { name: "Bikini Line", note: "Outside the swimsuit line", price: "Starting at $$" },
    { name: "Underarms", note: "Fast and precise", price: "Starting at $$" },
    { name: "Half Leg", note: "Upper or lower leg", price: "Starting at $$" },
    { name: "Full Leg", note: "Complete hair removal", price: "Starting at $$" },
    { name: "Full Face", note: "Cheeks, chin, upper lip", price: "Starting at $$" },
    { name: "Brows Cleanup", note: "Wax shaping & cleanup", price: "Starting at $$" },
    { name: "Upper Lip", note: "Quick touch-up", price: "Starting at $$" },
  ];

  const faqs = [
    {
      q: "How long should my hair be for waxing?",
      a: "About 1/4 inch (roughly the size of a grain of rice). This helps the wax grip properly and prevents breakage.",
    },
    {
      q: "Does it hurt?",
      a: "You may feel quick discomfort, but it’s brief. We use technique, pressure, and breathable steps to make it as comfortable as possible.",
    },
    {
      q: "How long do results last?",
      a: "Typically 3–4 weeks, depending on hair growth. Consistent appointments can reduce growth over time.",
    },
    {
      q: "Can I wax if I’m using retinoids or taking acne medication?",
      a: "Please avoid facial waxing while using retinoids or certain acne medications. Ask us for safe alternatives.",
    },
  ];

  return (
    <>
      {/* Top bar / breadcrumb */}
      <div className="pt-16 bg-white" />
      <nav className="max-w-6xl mx-auto px-4 py-3 text-sm text-gray-500">
        <a href="/" className="hover:text-gray-800">Home</a>
        <span className="mx-2">/</span>
        <span className="text-gray-800 font-medium">Brazilian Wax</span>
      </nav>

      {/* Hero */}
      <section
        className="relative h-[60vh] md:h-[70vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/wax-hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-4">
          <p className="font-serif italic text-pink-300 text-2xl md:text-3xl mb-3">
            Smooth. Confident. Careful.
          </p>
          <h1 className="text-white font-serif text-4xl md:text-6xl leading-tight drop-shadow">
            Brazilian Wax in Atlanta
          </h1>
          <p className="mt-5 text-white/90 max-w-2xl mx-auto text-lg">
            Comfort-first techniques, strict hygiene, and beautiful, long-lasting results.
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <a href={`tel:${PHONE}`} className="px-6 py-3 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-600">
              Call Now
            </a>
            <a href={`sms:${PHONE}`} className="px-6 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-pink-600">
              Text Us
            </a>
          </div>
        </div>
      </section>

      {/* Why section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">
              Why Choose Dani for Waxing
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li>• Comfort-focused approach to minimize discomfort</li>
              <li>• Premium wax and skin-friendly protocols</li>
              <li>• Strict hygiene and professional technique</li>
              <li>• Quick, efficient sessions with natural results</li>
              <li>• Aftercare guidance to keep your skin calm</li>
            </ul>
            <div className="mt-8 flex gap-4">
              <a href={`tel:${PHONE}`} className="px-6 py-3 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-600">
                Book by Phone
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="px-6 py-3 border rounded-lg text-gray-700 hover:bg-gray-50">
                Instagram DM
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <WaxCard
                src="/images/wax-room.jpg"
                alt="Sala de atendimento para depilação com maca e iluminação suave"
                compact={true}
              />
            </div>
            <div>
              <WaxCard
                src="/images/wax-tools.jpg"
                alt="Ferramentas e materiais de depilação organizados"
                compact={true}
              />
            </div>
            <div className="col-span-2">
              <WaxCard
                src="/images/wax-result.jpg"
                alt="Resultado de depilação: pele lisa e hidratada"
                compact={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu / Pricing */}
      <section className="py-16 bg-rose-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 text-center mb-10">
            Waxing Menu
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {menu.map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border p-5 flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{item.name}</h3>
                  {item.note && <p className="text-sm text-gray-600 mt-1">{item.note}</p>}
                </div>
                <span className="text-pink-600 font-medium text-sm">{item.price}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">
            Prices may vary by hair growth and service customization. Ask us for the best option for you.
          </p>
        </div>
      </section>

      {/* Prep & Aftercare */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-2xl font-serif text-gray-900 mb-4">Before Your Appointment</h3>
            <ul className="space-y-3 text-gray-700">
              <li>• Let hair grow at least 1/4 inch (about 2–3 weeks for most).</li>
              <li>• Gently exfoliate 24–48h prior; avoid heavy lotions on the day.</li>
              <li>• Avoid tanning or intense sun exposure on the area within 24h.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-serif text-gray-900 mb-4">Aftercare</h3>
            <ul className="space-y-3 text-gray-700">
              <li>• Avoid hot baths, saunas, and heavy workouts for 24h.</li>
              <li>• Wear loose clothing; avoid friction on freshly waxed skin.</li>
              <li>• Start gentle exfoliation after 48–72h to prevent ingrowns.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 text-center mb-8">FAQs</h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white border rounded-lg p-4">
                <summary className="cursor-pointer font-medium text-gray-900">{f.q}</summary>
                <p className="mt-2 text-gray-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-pink-500 to-rose-500">
        <div className="max-w-6xl mx-auto px-4 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-serif mb-3">Ready for smooth, confident skin?</h3>
          <p className="text-white/90 mb-8">Book your Brazilian Wax with Dani today.</p>
          <div className="flex gap-4 justify-center">
            <a href={`tel:${PHONE}`} className="px-6 py-3 bg-white text-pink-600 rounded-lg shadow hover:bg-gray-100">
              Call (954) 716-3043
            </a>
            <a href={`sms:${PHONE}`} className="px-6 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-pink-600">
              Text Us
            </a>
            <a href={`mailto:${EMAILS[0]}`} className="px-6 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-pink-600">
              Email Dani
            </a>
          </div>
        </div>
      </section>
    </>
  );
}