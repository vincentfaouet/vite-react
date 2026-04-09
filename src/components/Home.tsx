import { Trip, PageView } from '../types';

interface HomeProps {
  trips: Trip[];
  onNavigate: (page: PageView) => void;
  onSelectTrip: (trip: Trip) => void;
}

function getDaysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function Home({ trips, onNavigate, onSelectTrip }: HomeProps) {
  const upcomingTrips = trips
    .filter(t => getDaysUntil(t.startDate) >= 0)
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  const pastTrips = trips.filter(t => getDaysUntil(t.startDate) < 0);
  const nextTrip = upcomingTrips[0];
  const daysUntilNext = nextTrip ? getDaysUntil(nextTrip.startDate) : null;

  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Explorez le monde</h1>
          <p className="hero-subtitle">Planifiez, organisez et vivez vos aventures</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => onNavigate('trips')}>
              + Nouveau voyage
            </button>
            <button className="btn btn-outline" onClick={() => onNavigate('destinations')}>
              Découvrir des destinations
            </button>
          </div>
        </div>
        <div className="hero-decoration">🌏</div>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <div className="stat-number">{trips.length}</div>
          <div className="stat-label">Voyages planifiés</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{upcomingTrips.length}</div>
          <div className="stat-label">À venir</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{pastTrips.length}</div>
          <div className="stat-label">Réalisés</div>
        </div>
        {daysUntilNext !== null && (
          <div className="stat-card highlight">
            <div className="stat-number">{daysUntilNext}</div>
            <div className="stat-label">Jours avant le prochain voyage</div>
          </div>
        )}
      </section>

      {nextTrip && (
        <section className="section">
          <h2 className="section-title">Prochain voyage</h2>
          <div
            className="featured-trip-card"
            onClick={() => onSelectTrip(nextTrip)}
          >
            <div className="featured-trip-emoji">{nextTrip.coverEmoji}</div>
            <div className="featured-trip-info">
              <h3>{nextTrip.name}</h3>
              <p className="trip-destination">📍 {nextTrip.destination}</p>
              <p className="trip-dates">
                {formatDate(nextTrip.startDate)} → {formatDate(nextTrip.endDate)}
              </p>
              {daysUntilNext === 0 && <span className="badge badge-today">Aujourd'hui !</span>}
              {daysUntilNext === 1 && <span className="badge badge-soon">Demain !</span>}
              {daysUntilNext !== null && daysUntilNext > 1 && (
                <span className="badge badge-upcoming">Dans {daysUntilNext} jours</span>
              )}
            </div>
            <div className="featured-trip-budget">
              <span className="budget-label">Budget</span>
              <span className="budget-amount">{nextTrip.budget.toLocaleString('fr-FR')} €</span>
              <span className="budget-spent">
                Dépensé: {nextTrip.expenses.reduce((s, e) => s + e.amount, 0).toLocaleString('fr-FR')} €
              </span>
            </div>
          </div>
        </section>
      )}

      {upcomingTrips.length > 1 && (
        <section className="section">
          <h2 className="section-title">Voyages à venir</h2>
          <div className="trips-grid">
            {upcomingTrips.slice(1).map(trip => (
              <div key={trip.id} className="trip-card" onClick={() => onSelectTrip(trip)}>
                <div className="trip-card-emoji">{trip.coverEmoji}</div>
                <div className="trip-card-body">
                  <h4>{trip.name}</h4>
                  <p>📍 {trip.destination}</p>
                  <p className="trip-dates-small">
                    {formatDate(trip.startDate)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {trips.length === 0 && (
        <section className="empty-state">
          <div className="empty-icon">🗺️</div>
          <h3>Aucun voyage planifié</h3>
          <p>Commencez par créer votre premier voyage ou explorez nos destinations.</p>
          <div className="empty-actions">
            <button className="btn btn-primary" onClick={() => onNavigate('trips')}>
              Créer un voyage
            </button>
            <button className="btn btn-secondary" onClick={() => onNavigate('destinations')}>
              Voir les destinations
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
