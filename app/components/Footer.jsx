// app/components/Footer.jsx
import Link from 'next/link';

export default function Footer() {
  const PHONE = '+19547163043';

  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {/* Logo & name */}
        <div>
          <Link href="/" className="flex items-center gap-3 mb-2">
            <img
              src="/logo-face.png"
              alt="Innovant Beauty"
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="text-sm">
            Innovant Beauty by Dani <br />
            Beleza natural, cuidado essencial.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-2">Contact</h4>
          <p className="text-sm">📍 11539 Park Woods Circle, Building 202<br/>Alpharetta, GA 30004</p>
          <p className="text-sm">
            📞{' '}
            <a href={`tel:${PHONE}`} className="hover:text-pink-400">
              (954) 716-3043
            </a>
          </p>
          <p className="text-sm">
            ✉️{' '}
            <a
              href="mailto:dani@innovantbeauty.com"
              className="hover:text-pink-400"
            >
              dani@innovantbeauty.com
            </a>
            {' '}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=dani@innovantbeauty.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gray-500 hover:text-pink-400 ml-2"
            >
              (Abrir no Gmail)
            </a>
          </p>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-white font-semibold mb-2">Follow us</h4>
          <a
            href="https://www.instagram.com/innovantbeauty/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400"
          >
            Instagram
          </a>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 mt-8">
        © {new Date().getFullYear()} Innovant Beauty by Dani. All rights reserved.
      </div>
    </footer>
  );
}