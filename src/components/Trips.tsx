import { useState } from 'react';
import { Trip } from '../types';

const COVER_EMOJIS = ['✈️', '🌍', '🏖️', '🏔️', '🗺️', '🌄', '🏝️', '🌅', '🎒', '🚢'];

interface TripsProps {
  trips: Trip[];
  onAddTrip: (trip: Trip) => void;
  onDeleteTrip: (id: string) => void;
  onSelectTrip: (trip: Trip) => void;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function tripDuration(start: string, end: string): number {
  const a = new Date(start);
  const b = new Date(end);
  return Math.max(1, Math.ceil((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24)) + 1);
}

const EMPTY_FORM = {
  name: '',
  destination: '',
  startDate: '',
  endDate: '',
  budget: '',
  notes: '',
  coverEmoji: '✈️',
};

export default function Trips({ trips, onAddTrip, onDeleteTrip, onSelectTrip }: TripsProps) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.destination || !form.startDate || !form.endDate) {
      setError('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    if (new Date(form.endDate) < new Date(form.startDate)) {
      setError('La date de fin doit être après la date de début.');
      return;
    }
    const days = tripDuration(form.startDate, form.endDate);
    const itinerary = Array.from({ length: days }, (_, i) => {
      const date = new Date(form.startDate);
      date.setDate(date.getDate() + i);
      return {
        id: crypto.randomUUID(),
        date: date.toISOString().split('T')[0],
        activities: [],
      };
    });
    onAddTrip({
      id: crypto.randomUUID(),
      name: form.name,
      destination: form.destination,
      startDate: form.startDate,
      endDate: form.endDate,
      budget: parseFloat(form.budget) || 0,
      notes: form.notes,
      coverEmoji: form.coverEmoji,
      itinerary,
      expenses: [],
      packingItems: [],
    });
    setForm(EMPTY_FORM);
    setError('');
    setShowForm(false);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = trips.filter(t => new Date(t.endDate) >= today);
  const past = trips.filter(t => new Date(t.endDate) < today);

  return (
    <div className="page trips-page">
      <div className="page-header">
        <div>
          <h1>Mes Voyages</h1>
          <p>{trips.length} voyage{trips.length !== 1 ? 's' : ''} planifié{trips.length !== 1 ? 's' : ''}</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          + Nouveau voyage
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Créer un voyage</h2>
              <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit} className="trip-form">
              <div className="form-group">
                <label>Icône du voyage</label>
                <div className="emoji-picker">
                  {COVER_EMOJIS.map(emoji => (
                    <button
                      key={emoji}
                      type="button"
                      className={`emoji-option ${form.coverEmoji === emoji ? 'selected' : ''}`}
                      onClick={() => setForm(f => ({ ...f, coverEmoji: emoji }))}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Nom du voyage *</label>
                  <input
                    type="text"
                    placeholder="Ex: Vacances d'été..."
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Destination *</label>
                  <input
                    type="text"
                    placeholder="Ex: Tokyo, Japon"
                    value={form.destination}
                    onChange={e => setForm(f => ({ ...f, destination: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date de départ *</label>
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Date de retour *</label>
                  <input
                    type="date"
                    value={form.endDate}
                    onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Budget total (€)</label>
                <input
                  type="number"
                  placeholder="Ex: 2000"
                  min="0"
                  step="0.01"
                  value={form.budget}
                  onChange={e => setForm(f => ({ ...f, budget: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Notes</label>
                <textarea
                  placeholder="Notes, idées, informations utiles..."
                  value={form.notes}
                  onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  rows={3}
                />
              </div>
              {error && <p className="form-error">{error}</p>}
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
                  Annuler
                </button>
                <button type="submit" className="btn btn-primary">
                  Créer le voyage
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {trips.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">✈️</div>
          <h3>Aucun voyage planifié</h3>
          <p>Créez votre premier voyage pour commencer l'aventure !</p>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            Créer un voyage
          </button>
        </div>
      ) : (
        <>
          {upcoming.length > 0 && (
            <section className="section">
              <h2 className="section-title">Voyages à venir</h2>
              <div className="trips-list">
                {upcoming.map(trip => (
                  <TripRow
                    key={trip.id}
                    trip={trip}
                    onSelect={() => onSelectTrip(trip)}
                    onDelete={() => onDeleteTrip(trip.id)}
                  />
                ))}
              </div>
            </section>
          )}
          {past.length > 0 && (
            <section className="section">
              <h2 className="section-title">Voyages passés</h2>
              <div className="trips-list past">
                {past.map(trip => (
                  <TripRow
                    key={trip.id}
                    trip={trip}
                    onSelect={() => onSelectTrip(trip)}
                    onDelete={() => onDeleteTrip(trip.id)}
                    isPast
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

function TripRow({
  trip,
  onSelect,
  onDelete,
  isPast = false,
}: {
  trip: Trip;
  onSelect: () => void;
  onDelete: () => void;
  isPast?: boolean;
}) {
  const spent = trip.expenses.reduce((s, e) => s + e.amount, 0);
  const progress = trip.budget > 0 ? Math.min(100, (spent / trip.budget) * 100) : 0;
  const days = tripDuration(trip.startDate, trip.endDate);

  return (
    <div className={`trip-row ${isPast ? 'past' : ''}`}>
      <div className="trip-row-emoji" onClick={onSelect}>{trip.coverEmoji}</div>
      <div className="trip-row-main" onClick={onSelect}>
        <h3 className="trip-row-name">{trip.name}</h3>
        <p className="trip-row-dest">📍 {trip.destination}</p>
        <p className="trip-row-dates">
          {formatDate(trip.startDate)} → {formatDate(trip.endDate)} · {days} jour{days > 1 ? 's' : ''}
        </p>
        {trip.budget > 0 && (
          <div className="trip-budget-bar">
            <div className="budget-bar-track">
              <div
                className={`budget-bar-fill ${progress > 90 ? 'danger' : progress > 70 ? 'warning' : ''}`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="budget-bar-label">
              {spent.toLocaleString('fr-FR')} € / {trip.budget.toLocaleString('fr-FR')} €
            </span>
          </div>
        )}
      </div>
      <div className="trip-row-actions">
        <button className="btn btn-sm btn-primary" onClick={onSelect}>
          Voir →
        </button>
        <button
          className="btn btn-sm btn-danger"
          onClick={e => {
            e.stopPropagation();
            if (confirm(`Supprimer "${trip.name}" ?`)) onDelete();
          }}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
