export const metadata = {
  title: "Microblading in Atlanta | Innovant Beauty by Dani",
  description:
    "Perfectly defined brows with natural hair-like strokes, tailored to your face shape.",
};

export default function MicrobladingPage() {
  const PHONE = "+19547163043";
  const INSTAGRAM = "https://instagram.com/SEU_INSTAGRAM";
  const EMAILS = ["dani@innovantbeauty.com", "contact@innovantbeauty.com"];

  const menu = [
    { name: "Microblading (Initial)", note: "Full brow design with natural strokes", price: "Starting at $$" },
    { name: "Touch-Up (4–6 weeks)", note: "Adjustment session for lasting results", price: "Starting at $$" },
    { name: "Annual Touch-Up", note: "Color refresh for existing clients", price: "Starting at $$" },
  ];

  const faqs = [
    { q: "How long does microblading last?", a: "Typically 1–2 years depending on skin type and lifestyle." },
    { q: "Is it painful?", a: "We use numbing cream to minimize discomfort. Most clients rate it as mild." },
    { q: "What’s the healing process like?", a: "Mild redness/peeling for 1 week. Final color appears after 4–6 weeks." },
    { q: "Can I wear makeup after?", a: "Not on your brows until healing completes (usually 10 days)." },
  ];

  return (
    <>
      <div className="pt-16 bg-white" />
      <nav className="max-w-6xl mx-auto px-4 py-3 text-sm text-gray-500">
        <a href="/" className="hover:text-gray-800">Home</a>
        <span className="mx-2">/</span>
        <span className="text-gray-800 font-medium">Microblading</span>
      </nav>

      {/* Hero */}
      <section
        className="relative h-[60vh] md:h-[70vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/microblading.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-4">
          <p className="font-serif italic text-pink-300 text-2xl md:text-3xl mb-3">
            Brows that frame your beauty.
          </p>
          <h1 className="text-white font-serif text-4xl md:text-6xl leading-tight drop-shadow">
            Microblading in Atlanta
          </h1>
          <p className="mt-5 text-white/90 max-w-2xl mx-auto text-lg">
            Natural, hair-like strokes designed for your face shape and desired look.
          </p>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-4">
          <div>
            <h2 className="text-3xl font-serif mb-6">Why Choose Dani for Microblading</h2>
            <ul className="space-y-4 text-gray-700">
              <li>• Personalized brow mapping with symmetry balance</li>
              <li>• Natural stroke artistry, not “blocky” tattoos</li>
              <li>• Use of premium pigments for long-lasting color</li>
              <li>• Hygiene-focused, safe and precise</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="/images/microblading1.jpg" className="rounded-lg shadow" alt="Microblading result" />
            <img src="/images/microblading2.jpg" className="rounded-lg shadow" alt="Microblading tools" />
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="py-16 bg-rose-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-serif text-center mb-10">Microblading Services</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {menu.map((item, i) => (
              <div key={i} className="bg-white p-5 rounded-xl shadow flex justify-between">
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.note}</p>
                </div>
                <span className="text-pink-600">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-serif text-center mb-8">FAQs</h2>
          {faqs.map((f, i) => (
            <details key={i} className="bg-white border rounded-lg p-4 mb-3">
              <summary className="cursor-pointer font-medium">{f.q}</summary>
              <p className="mt-2 text-gray-700">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-pink-500 to-rose-500 text-center text-white">
        <h3 className="text-3xl font-serif mb-4">Define your brows with confidence</h3>
        <p className="mb-6">Book your Microblading session with Dani today.</p>
        <div className="flex justify-center gap-4">
          <a href={`tel:${PHONE}`} className="bg-white text-pink-600 px-6 py-3 rounded-lg">Call</a>
          <a href={`sms:${PHONE}`} className="border-2 border-white px-6 py-3 rounded-lg">Text</a>
          <a href={`mailto:${EMAILS[0]}`} className="border-2 border-white px-6 py-3 rounded-lg">Email</a>
        </div>
      </section>
    </>
  );
}