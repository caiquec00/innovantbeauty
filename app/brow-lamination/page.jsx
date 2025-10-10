export const metadata = {
  title: "Brow Lamination in Atlanta | Innovant Beauty by Dani",
  description:
    "Polished, fuller brows with symmetry and natural lift – the perfect non-invasive brow makeover.",
};

export default function BrowLaminationPage() {
  const PHONE = "+19547163043";

  const menu = [
    { name: "Brow Lamination + Tint", note: "Lamination plus custom brow tint", price: "Starting at $$" },
    { name: "Brow Lamination Only", note: "Lift and shape for fuller effect", price: "Starting at $$" },
    { name: "Brow Cleanup (Add-on)", note: "Shaping and waxing add-on", price: "Starting at $$" },
  ];

  return (
    <>
      <div className="pt-16 bg-white" />
      <nav className="max-w-6xl mx-auto px-4 py-3 text-sm text-gray-500">
        <a href="/" className="hover:text-gray-800">Home</a>
        <span className="mx-2">/</span>
        <span className="text-gray-800 font-medium">Brow Lamination</span>
      </nav>

      <section
        className="relative h-[60vh] md:h-[70vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/browlamination.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center">
          <h1 className="text-white font-serif text-5xl md:text-6xl">Brow Lamination in Atlanta</h1>
          <p className="mt-4 text-white/90">Fuller, polished brows with natural lift and symmetry.</p>
        </div>
      </section>

      <section className="py-16 bg-rose-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-serif text-center mb-10">Brow Lamination Menu</h2>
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
    </>
  );
}