export type StudyType = 'reading' | 'memorization' | 'writing' | 'calculation';

export interface Track {
  id: string;
  title: string;
  composer: string;
  url: string;
  duration: number;
}

export interface Playlist {
  id: StudyType;
  title: string;
  description: string;
  tracks: Track[];
  color: string;
  icon: string;
  intention: string;
}

export const PLAYLISTS: Playlist[] = [
  {
    id: 'reading',
    title: 'Leitura & Foco',
    description: 'Música barroca para foco profundo.',
    intention: 'Estabiliza o ritmo cardíaco e sincroniza as ondas cerebrais para absorção de conteúdo.',
    color: 'bg-amber-50',
    icon: 'BookOpen',
    tracks: [
      { id: '1', title: 'Goldberg Variations, BWV 988', composer: 'J.S. Bach', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 180 },
      { id: '2', title: 'Air on the G String', composer: 'J.S. Bach', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 300 },
    ]
  },
  {
    id: 'memorization',
    title: 'Memorização',
    description: 'Música clássica para clareza mental.',
    intention: 'O "Efeito Mozart" ajuda na organização espacial e retenção de informações.',
    color: 'bg-blue-50',
    icon: 'Brain',
    tracks: [
      { id: '3', title: 'Sonata for Two Pianos in D Major', composer: 'W.A. Mozart', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 240 },
      { id: '4', title: 'Clarinet Concerto in A Major', composer: 'W.A. Mozart', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 360 },
    ]
  },
  {
    id: 'writing',
    title: 'Escrita Criativa',
    description: 'Música romântica para fluidez.',
    intention: 'Estimula o hemisfério direito para conexões linguísticas e criatividade.',
    color: 'bg-rose-50',
    icon: 'PenTool',
    tracks: [
      { id: '5', title: 'Nocturne Op. 9 No. 2', composer: 'Frédéric Chopin', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 270 },
      { id: '6', title: 'Raindrop Prelude', composer: 'Frédéric Chopin', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 320 },
    ]
  },
  {
    id: 'calculation',
    title: 'Lógica & Cálculo',
    description: 'Estruturas matemáticas sonoras.',
    intention: 'Ritmos precisos que auxiliam no raciocínio lógico e resolução de problemas.',
    color: 'bg-emerald-50',
    icon: 'Calculator',
    tracks: [
      { id: '7', title: 'The Well-Tempered Clavier', composer: 'J.S. Bach', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', duration: 150 },
      { id: '8', title: 'Brandenburg Concerto No. 3', composer: 'J.S. Bach', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: 420 },
    ]
  }
];
