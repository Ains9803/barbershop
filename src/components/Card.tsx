import { cn } from '@/lib/utils';

interface CardProps {
  image?: string;
  title: string;
  price?: string;
  description?: string;
  onClick?: () => void;
  className?: string;
}

export function Card({ image, title, price, description, onClick, className }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative overflow-hidden rounded-2xl bg-zinc-900/80 border border-zinc-800/60 backdrop-blur-sm',
        'transition-all duration-300 ease-out hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/10',
        'cursor-pointer hover:scale-[1.02]',
        className
      )}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-900/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

      {/* Image or placeholder */}
      <div className="aspect-[4/5] w-full overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
            <div className="text-6xl opacity-20">✂</div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
        {description && (
          <p className="text-sm text-zinc-400 mb-2 line-clamp-1">{description}</p>
        )}
        {price && (
          <span className="inline-block text-amber-400 font-bold text-lg">
            ${price}
          </span>
        )}
      </div>

      {/* Gold accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </div>
  );
}