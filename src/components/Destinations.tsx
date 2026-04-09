import { useState } from 'react';
import { Destination } from '../types';

const DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Paris',
    country: 'France',
    description: 'La ville lumière, célèbre pour la Tour Eiffel, le Louvre et sa gastronomie.',
    tags: ['Culture', 'Romantique', 'Gastronomie', 'Art'],
    rating: 4.8,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    emoji: '🗼',
  },
  {
    id: '2',
    name: 'Tokyo',
    country: 'Japon',
    description: 'Mégalopole fascinante alliant tradition et ultra-modernité.',
    tags: ['Culture', 'Gastronomie', 'Technologie', 'Temples'],
    rating: 4.9,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    emoji: '🗾',
  },
  {
    id: '3',
    name: 'Bali',
    country: 'Indonésie',
    description: "L'île des dieux avec ses rizières, temples et plages paradisiaques.",
    tags: ['Plage', 'Nature', 'Spiritualité', 'Détente'],
    rating: 4.7,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    emoji: '🌴',
  },
  {
    id: '4',
    name: 'New York',
    country: 'États-Unis',
    description: "La ville qui ne dort jamais, avec ses gratte-ciels et Broadway.",
    tags: ['Ville', 'Culture', 'Shopping', 'Gastronomie'],
    rating: 4.6,
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    emoji: '🗽',
  },
  {
    id: '5',
    name: 'Marrakech',
    country: 'Maroc',
    description: 'La ville rose aux souks colorés, riads et palais somptueux.',
    tags: ['Culture', 'Artisanat', 'Gastronomie', 'Architecture'],
    rating: 4.5,
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    emoji: '🕌',
  },
  {
    id: '6',
    name: 'Sydney',
    country: 'Australie',
    description: 'Ville cosmopolite avec son opéra iconique et ses magnifiques plages.',
    tags: ['Plage', 'Nature', 'Culture', 'Ville'],
    rating: 4.7,
    gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    emoji: '🦘',
  },
  {
    id: '7',
    name: 'Santorini',
    country: 'Grèce',
    description: 'L\'île aux maisons blanches et bleues surplombant la mer Égée.',
    tags: ['Romantique', 'Plage', 'Architecture', 'Gastronomie'],
    rating: 4.8,
    gradient: 'linear-gradient(135deg, #0093E9 0%, #80D0C7 100%)',
    emoji: '⛵',
  },
  {
    id: '8',
    name: 'Machu Picchu',
    country: 'Pérou',
    description: 'La cité perdue des Incas nichée dans les Andes péruviennes.',
    tags: ['Histoire', 'Nature', 'Randonnée', 'Culture'],
    rating: 4.9,
    gradient: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)',
    emoji: '🏔️',
  },
  {
    id: '9',
    name: 'Dubaï',
    country: 'Émirats Arabes Unis',
    description: 'Ville futuriste de luxe avec ses gratte-ciels vertigineux.',
    tags: ['Luxe', 'Shopping', 'Ville', 'Architecture'],
    rating: 4.6,
    gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    emoji: '🏙️',
  },
  {
    id: '10',
    name: 'Amsterdam',
    country: 'Pays-Bas',
    description: 'Ville des canaux, des vélos et des musées de renommée mondiale.',
    tags: ['Culture', 'Art', 'Histoire', 'Romantique'],
    rating: 4.6,
    gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
    emoji: '🚲',
  },
  {
    id: '11',
    name: 'Safari Kenya',
    country: 'Kenya',
    description: 'Aventure sauvage au cœur de la savane africaine.',
    tags: ['Nature', 'Aventure', 'Faune', 'Safari'],
    rating: 4.9,
    gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    emoji: '🦁',
  },
  {
    id: '12',
    name: 'Prague',
    country: 'République Tchèque',
    description: 'La ville aux cent clochers, bijou architectural de l\'Europe centrale.',
    tags: ['Histoire', 'Architecture', 'Culture', 'Romantique'],
    rating: 4.7,
    gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    emoji: '🏰',
  },
];

const ALL_TAGS = Array.from(new Set(DESTINATIONS.flatMap(d => d.tags))).sort();

export default function Destinations() {
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filtered = DESTINATIONS.filter(d => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.country.toLowerCase().includes(search.toLowerCase()) ||
      d.description.toLowerCase().includes(search.toLowerCase());
    const matchesTag = !selectedTag || d.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="page destinations-page">
      <div className="page-header">
        <h1>Destinations</h1>
        <p>Découvrez les plus belles destinations du monde</p>
      </div>

      <div className="filters-bar">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Rechercher une destination..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="tag-filters">
          <button
            className={`tag-btn ${!selectedTag ? 'active' : ''}`}
            onClick={() => setSelectedTag(null)}
          >
            Tous
          </button>
          {ALL_TAGS.map(tag => (
            <button
              key={tag}
              className={`tag-btn ${selectedTag === tag ? 'active' : ''}`}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="destinations-grid">
        {filtered.map(dest => (
          <div key={dest.id} className="destination-card">
            <div className="destination-cover" style={{ background: dest.gradient }}>
              <span className="destination-emoji">{dest.emoji}</span>
              <div className="destination-rating">
                ⭐ {dest.rating}
              </div>
            </div>
            <div className="destination-body">
              <div className="destination-header">
                <div>
                  <h3 className="destination-name">{dest.name}</h3>
                  <p className="destination-country">📍 {dest.country}</p>
                </div>
              </div>
              <p className="destination-desc">{dest.description}</p>
              <div className="destination-tags">
                {dest.tags.map(tag => (
                  <span key={tag} className="destination-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>Aucune destination trouvée</h3>
          <p>Essayez avec d'autres mots-clés ou filtres.</p>
          <button className="btn btn-secondary" onClick={() => { setSearch(''); setSelectedTag(null); }}>
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
}
