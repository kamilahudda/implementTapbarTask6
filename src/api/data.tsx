// src/api/data.tsx
export type Film = {
  id: string;
  title: string;
  original_title: string;
  description: string;
  director: string;
  producer: string;
  release_date: string; 
  running_time: string; 
  rt_score: string;     
  image?: string;       
  movie_banner?: string;
};

// Tambahkan tipe Song
export type Song = {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string; // Contoh: "3:45"
};

export async function getFilms(): Promise<Film[]> {
  const res = await fetch(`https://ghibliapi.vercel.app/films`);
  if (!res.ok) throw new Error('Failed to fetch films');
  return res.json();
}

export async function getFilmById(id: string): Promise<Film> {
  const res = await fetch(`https://ghibliapi.vercel.app/films/${id}`);
  if (!res.ok) throw new Error('Failed to fetch film');
  return res.json();
}

// Tambahkan fungsi fetch placeholder untuk Lagu
// GANTI ini dengan panggilan API eksternal yang sebenarnya jika Anda menemukannya
export async function getSongs(): Promise<Song[]> {
  // Karena Ghibli API tidak punya endpoint lagu, ini adalah data dummy
  // 💡 Perbaikan: Bungkus resolve() di dalam fungsi anonim () => resolve()
  await new Promise(resolve => setTimeout(() => resolve(null), 1000)); // Simulasi delay
  
  return [
    { id: '1', title: 'One Summer\'s Day', artist: 'Joe Hisaishi', album: 'Spirited Away', duration: '3:08' },
    { id: '2', title: 'A Town with an Ocean View', artist: 'Joe Hisaishi', album: 'Kiki\'s Delivery Service', duration: '4:00' },
    { id: '3', title: 'The Name of Life', artist: 'Joe Hisaishi', album: 'Spirited Away', duration: '4:07' },
  ];
}