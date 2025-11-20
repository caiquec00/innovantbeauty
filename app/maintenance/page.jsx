export const metadata = {
  title: "Maintenance - Innovant Beauty by Dani",
  description: "Site under maintenance. We'll be back soon!",
};

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto mb-6 bg-pink-100 rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-pink-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Site Under Maintenance
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            We're improving our website for you!
          </p>
          <p className="text-lg text-gray-500">
            We'll be back soon with an even better experience.
          </p>
        </div>

        <div className="bg-pink-50 border-l-4 border-pink-500 p-6 mb-8 text-left rounded">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            What are we doing?
          </h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-pink-600 mr-2">✓</span>
              <span>Implementing security and privacy improvements</span>
            </li>
            <li className="flex items-start">
              <span className="text-pink-600 mr-2">✓</span>
              <span>Updating privacy policies and terms</span>
            </li>
            <li className="flex items-start">
              <span className="text-pink-600 mr-2">✓</span>
              <span>Enhancing user experience</span>
            </li>
          </ul>
        </div>

        <div className="border-t pt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Need to contact us?
          </h3>
          <div className="space-y-3">
            <a
              href="tel:+19547163043"
              className="block w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              📞 Call: (954) 716-3043
            </a>
            <a
              href="https://wa.me/19547163043?text=Hello%20Dani"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              💬 WhatsApp
            </a>
            <a
              href="mailto:dani@innovantbeauty.com"
              className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              ✉️ Email: dani@innovantbeauty.com
            </a>
          </div>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          Thank you for your patience! 🙏
        </p>
      </div>
    </div>
  );
}

