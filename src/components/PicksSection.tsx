import { useState, useCallback } from "react";
import ScrollToNext from "./ScrollToNext";
import { RefreshCw, Film, Music, BookOpen } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

const GLITCH_CHARS = "▓▒░█▄▀╗╔╝╚╬═║┼┤├┴┬";
const ASCII_ART: Record<string, string[]> = {
  Movie: [
    "┌──────────┐",
    "│ ▓▒░ ◉◉ ░▒▓│",
    "│  ╔══╗    │",
    "│  ║▶ ║    │",
    "│  ╚══╝    │",
    "│ SIGNAL   │",
    "│  LOST    │",
    "└──────────┘",
  ],
  Music: [
    "┌──────────┐",
    "│  ♪ ♫ ♬   │",
    "│ ▓▒░░░▒▓  │",
    "│  ┃┃┃┃┃   │",
    "│  ╠═╬═╣   │",
    "│ FREQ     │",
    "│  NULL    │",
    "└──────────┘",
  ],
  Book: [
    "┌──────────┐",
    "│ ╔══════╗ │",
    "│ ║ ░▒▓▓ ║ │",
    "│ ║ ▓▒░░ ║ │",
    "│ ║ ░░▒▓ ║ │",
    "│ ╚══════╝ │",
    "│ 404.txt  │",
    "└──────────┘",
  ],
};

function BrokenSignal({ type }: { type: string }) {
  const art = ASCII_ART[type] || ASCII_ART.Movie;
  const glitchLine = (line: string) =>
    line.split("").map((c) =>
      c === " " || c === "\n" ? c
        : Math.random() > 0.85 ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)] : c
    ).join("");

  const [lines, setLines] = useState(art);

  useState(() => {
    const iv = setInterval(() => {
      setLines(art.map((l) => (Math.random() > 0.6 ? glitchLine(l) : l)));
      setTimeout(() => setLines(art), 150);
    }, 3000);
    return () => clearInterval(iv);
  });

  return (
    <div className="w-full h-28 sm:h-32 rounded-lg bg-muted/10 border border-primary/10 flex flex-col items-center justify-center mb-2 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]" style={{
        background: "repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--primary) / 0.1) 2px, hsl(var(--primary) / 0.1) 4px)",
      }} />
      <pre className="text-[9px] sm:text-[10px] font-mono text-primary/40 leading-tight text-center select-none relative z-10">
        {lines.join("\n")}
      </pre>
    </div>
  );
}

function RecImage({ src, alt, type, contain }: { src: string; alt: string; type: string; contain?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <BrokenSignal type={type} />;
  return (
    <img
      src={src} alt={alt}
      className="w-full h-32 sm:h-36 rounded-lg mb-2 object-contain bg-muted/10"
      loading="lazy" onError={() => setFailed(true)}
    />
  );
}

const pickRandom = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

interface MovieRec { title: string; year: string; poster: string; genre: string; }
interface MusicRec { song: string; artist: string; cover: string; genre: string; }
interface BookRec { title: string; author: string; cover: string; genre: string; }

const TMDB_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NmM2ODg0NDhiN2Y5MjY3Njc0NmJmMjA0ODZhMjc5YSIsIm5iZiI6MTc3Mjk2MDgxNC4zNzc5OTk4LCJzdWIiOiI2OWFkM2MyZTYwYjc3N2VhNDZmY2I4ODgiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.gKZ-51tOOpRkYuGtP2qo1T9EzRTrXKgCefk1d7rrqKE";

const TMDB_GENRES: { id: number; label: string }[] = [
  { id: 878, label: "Sci-Fi" },
  { id: 12, label: "Adventure" },
  { id: 53, label: "Thriller" },
  { id: 14, label: "Fantasy" },
  { id: 16, label: "Animation" },
  { id: 9648, label: "Mystery" },
];

const MUSIC_GENRES = ["pop", "indie", "hindi pop", "punjabi pop", "bollywood", "lofi", "rock"];

const BOOK_SUBJECTS = [
  "novel", "fiction", "fantasy", "self help", "psychology",
  "philosophy", "business", "bestsellers", "science fiction", "mystery",
];

async function fetchMovie(): Promise<MovieRec> {
  try {
    const genre = pickRandom(TMDB_GENRES);
    const page = Math.floor(Math.random() * 5) + 1;
    const res = await fetch(
      `https://api.themoviedb.org/3/discover/movie?with_genres=${genre.id}&sort_by=popularity.desc&page=${page}&vote_count.gte=100`,
      { headers: { Authorization: `Bearer ${TMDB_TOKEN}`, "Content-Type": "application/json" } }
    );
    const data = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const movies = (data.results as any[])?.filter((m) => m.poster_path && m.title);
    if (!movies?.length) throw new Error("no results");
    const pick = pickRandom(movies);
    return {
      title: pick.title,
      year: pick.release_date ? pick.release_date.slice(0, 4) : "",
      poster: `https://image.tmdb.org/t/p/w400${pick.poster_path}`,
      genre: genre.label,
    };
  } catch {
    return { title: "Inception", year: "2010", poster: "", genre: "Sci-Fi" };
  }
}

async function fetchMusic(): Promise<MusicRec> {
  try {
    const genre = pickRandom(MUSIC_GENRES);
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(genre)}&media=music&limit=25`);
    const data = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const results = (data.results as any[])?.filter((r) => r.artworkUrl100 && r.trackName);
    if (!results?.length) throw new Error("no results");
    const pick = pickRandom(results);
    return {
      song: pick.trackName,
      artist: pick.artistName,
      cover: pick.artworkUrl100.replace("100x100", "400x400"),
      genre,
    };
  } catch {
    return { song: "Bohemian Rhapsody", artist: "Queen", cover: "", genre: "rock" };
  }
}

async function fetchBook(): Promise<BookRec> {
  try {
    const subject = pickRandom(BOOK_SUBJECTS);
    const startIndex = Math.floor(Math.random() * 10);
    const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=subject:${encodeURIComponent(subject)}&maxResults=10&startIndex=${startIndex}&orderBy=relevance`);
    const data = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const items = (data.items as any[])?.filter((i) => i.volumeInfo?.imageLinks?.thumbnail && i.volumeInfo?.title);
    if (!items?.length) throw new Error("no results");
    const pick = pickRandom(items);
    return {
      title: pick.volumeInfo.title,
      author: pick.volumeInfo.authors?.[0] ?? "Unknown",
      cover: pick.volumeInfo.imageLinks.thumbnail.replace("http:", "https:"),
      genre: subject,
    };
  } catch {
    return { title: "Sapiens", author: "Yuval Noah Harari", cover: "", genre: "philosophy" };
  }
}

function GenreTag({ genre }: { genre: string }) {
  return (
    <Badge variant="outline" className="mt-2 text-[10px] px-2 py-0.5 border-primary/20 text-primary/60 capitalize">
      {genre}
    </Badge>
  );
}

const PicksSection = () => {
  const [movie, setMovie] = useState<MovieRec | null>(null);
  const [music, setMusic] = useState<MusicRec | null>(null);
  const [book, setBook] = useState<BookRec | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  const generate = useCallback(async () => {
    setLoading(true);
    const [m, s, b] = await Promise.all([fetchMovie(), fetchMusic(), fetchBook()]);
    setMovie(m);
    setMusic(s);
    setBook(b);
    setLoading(false);
    setHasLoaded(true);
  }, []);

  useState(() => { generate(); });

  return (
    <section id="picks" className="py-10 px-4 cursor-sparkle scroll-mt-16">
      <h2 className="text-xl md:text-2xl font-bold text-center text-primary neon-glow mb-3 uppercase tracking-[0.2em] chromatic-glitch-hover">
        Recs
      </h2>
      <p className="text-center text-muted-foreground text-xs mb-6">
        API-powered discovery
      </p>

      <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
        <RecCard icon={Film} label="Movie" loading={loading && !hasLoaded} flipping={loading && hasLoaded}>
          {movie && (
            <>
              <RecImage src={movie.poster} alt={movie.title} type="Movie" />
              <span className="text-foreground text-sm font-semibold text-center leading-tight block">{movie.title}</span>
              {movie.year && <span className="text-muted-foreground text-xs mt-1 block text-center">{movie.year}</span>}
              <GenreTag genre={movie.genre} />
            </>
          )}
        </RecCard>

        <RecCard icon={Music} label="Music" loading={loading && !hasLoaded} flipping={loading && hasLoaded}>
          {music && (
            <>
              <RecImage src={music.cover} alt={music.song} type="Music" />
              <span className="text-foreground text-sm font-semibold text-center leading-tight block">{music.song}</span>
              <span className="text-muted-foreground text-xs mt-1 block text-center">{music.artist}</span>
              <GenreTag genre={music.genre} />
            </>
          )}
        </RecCard>

        <RecCard icon={BookOpen} label="Book" loading={loading && !hasLoaded} flipping={loading && hasLoaded}>
          {book && (
            <>
              <RecImage src={book.cover} alt={book.title} type="Book" contain />
              <span className="text-foreground text-sm font-semibold text-center leading-tight block">{book.title}</span>
              <span className="text-muted-foreground text-xs mt-1 block text-center">{book.author}</span>
              <GenreTag genre={book.genre} />
            </>
          )}
        </RecCard>
      </div>

      <div className="text-center">
        <button
          onClick={() => generate()}
          disabled={loading}
          className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-primary/30 text-primary text-sm font-medium hover:bg-primary/10 hover:border-primary/50 hover:shadow-[0_0_25px_hsl(var(--primary)/0.15)] transition-all duration-300 disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh Recs
        </button>
      </div>
      <ScrollToNext targetId="contact" />
    </section>
  );
};

function RecCard({ icon: Icon, label, loading, flipping, children }: {
  icon: React.ElementType; label: string; loading: boolean; flipping: boolean; children: React.ReactNode;
}) {
  return (
    <div className="group relative tilt-card" style={{ perspective: "800px" }}>
      <div
        className={`glass-card rounded-xl p-3 sm:p-4 flex flex-col items-center gap-2 transition-all duration-500 min-h-[220px] sm:min-h-[260px] ${
          flipping ? "scale-y-0 opacity-0" : "scale-y-100 opacity-100"
        }`}
        style={{ transformOrigin: "center" }}
      >
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon size={14} className="text-primary" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-primary/60">{label}</span>
        </div>
        {loading ? (
          <div className="w-full flex flex-col items-center gap-3">
            <Skeleton className="w-full h-28 sm:h-32 rounded-lg" />
            <Skeleton className="w-3/4 h-4 rounded" />
            <Skeleton className="w-1/2 h-3 rounded" />
          </div>
        ) : children}
      </div>
    </div>
  );
}

export default PicksSection;
