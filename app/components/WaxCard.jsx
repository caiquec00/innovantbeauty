// components/WaxCard.jsx
import Image from 'next/image';

export default function WaxCard({ src, alt, title, description, compact = false }) {
  return (
    <article className={`wax-card ${compact ? 'wax-card-compact' : ''}`}>
      <div className="relative w-full">
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={false}
          quality={80}
          style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
          className="rounded-xl"
        />
      </div>

      {!compact && (
        <div className="mt-4">
          {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
          {description && <p className="text-sm text-gray-600 mt-1">{description}</p>}
        </div>
      )}
    </article>
  );
}