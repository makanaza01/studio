import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center group" aria-label="Roflix Home">
      <div className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center bg-black rounded-md transition-colors">
        <span className="text-2xl md:text-3xl font-headline font-bold text-primary">
          R
        </span>
      </div>
      <span className="ml-2 text-2xl md:text-3xl font-headline font-bold text-primary group-hover:text-primary/90 transition-colors">
        oflix
      </span>
    </Link>
  );
}
