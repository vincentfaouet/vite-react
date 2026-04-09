import { useState } from 'react';
import { Trip, TripTab, Activity, Expense, ExpenseCategory, PackingItem } from '../types';

interface TripDetailProps {
  trip: Trip;
  onUpdate: (trip: Trip) => void;
  onBack: () => void;
}

const ACTIVITY_TYPES: { value: Activity['type']; label: string; icon: string }[] = [
  { value: 'transport', label: 'Transport', icon: '🚌' },
  { value: 'accommodation', label: 'Hébergement', icon: '🏨' },
  { value: 'sightseeing', label: 'Visite', icon: '🏛️' },
  { value: 'food', label: 'Restaurant', icon: '🍽️' },
  { value: 'activity', label: 'Activité', icon: '🎯' },
];

const EXPENSE_CATEGORIES: { value: ExpenseCategory; label: string; icon: string }[] = [
  { value: 'transport', label: 'Transport', icon: '🚌' },
  { value: 'accommodation', label: 'Hébergement', icon: '🏨' },
  { value: 'food', label: 'Repas', icon: '🍽️' },
  { value: 'activity', label: 'Activités', icon: '🎯' },
  { value: 'shopping', label: 'Shopping', icon: '🛍️' },
  { value: 'other', label: 'Autre', icon: '📦' },
];

const DEFAULT_PACKING_ITEMS: Omit<PackingItem, 'id'>[] = [
  { category: 'Documents', name: 'Passeport', packed: false, quantity: 1 },
  { category: 'Documents', name: 'Billet d\'avion', packed: false, quantity: 1 },
  { category: 'Documents', name: 'Assurance voyage', packed: false, quantity: 1 },
  { category: 'Vêtements', name: 'T-shirts', packed: false, quantity: 5 },
  { category: 'Vêtements', name: 'Pantalons', packed: false, quantity: 2 },
  { category: 'Vêtements', name: 'Sous-vêtements', packed: false, quantity: 5 },
  { category: 'Vêtements', name: 'Chaussettes', packed: false, quantity: 5 },
  { category: 'Vêtements', name: 'Veste légère', packed: false, quantity: 1 },
  { category: 'Hygiène', name: 'Brosse à dents', packed: false, quantity: 1 },
  { category: 'Hygiène', name: 'Dentifrice', packed: false, quantity: 1 },
  { category: 'Hygiène', name: 'Shampoing', packed: false, quantity: 1 },
  { category: 'Hygiène', name: 'Déodorant', packed: false, quantity: 1 },
  { category: 'Santé', name: 'Médicaments', packed: false, quantity: 1 },
  { category: 'Santé', name: 'Crème solaire', packed: false, quantity: 1 },
  { category: 'Électronique', name: 'Téléphone + chargeur', packed: false, quantity: 1 },
  { category: 'Électronique', name: 'Adaptateur universel', packed: false, quantity: 1 },
  { category: 'Électronique', name: 'Appareil photo', packed: false, quantity: 1 },
];

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export default function TripDetail({ trip, onUpdate, onBack }: TripDetailProps) {
  const [tab, setTab] = useState<TripTab>('itinerary');

  return (
    <div className="page trip-detail-page">
      <div className="trip-detail-header">
        <button className="back-btn" onClick={onBack}>
          ← Retour
        </button>
        <div className="trip-detail-title">
          <span className="trip-detail-emoji">{trip.coverEmoji}</span>
          <div>
            <h1>{trip.name}</h1>
            <p>📍 {trip.destination}</p>
          </div>
        </div>
      </div>

      <div className="trip-tabs">
        {([
          { id: 'itinerary', label: 'Itinéraire', icon: '📅' },
          { id: 'budget', label: 'Budget', icon: '💰' },
          { id: 'packing', label: 'Bagages', icon: '🧳' },
        ] as const).map(t => (
          <button
            key={t.id}
            className={`trip-tab ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      <div className="trip-tab-content">
        {tab === 'itinerary' && <Itinerary trip={trip} onUpdate={onUpdate} />}
        {tab === 'budget' && <Budget trip={trip} onUpdate={onUpdate} />}
        {tab === 'packing' && <Packing trip={trip} onUpdate={onUpdate} />}
      </div>
    </div>
  );
}

// ─── ITINERARY ────────────────────────────────────────────────────────────────

function Itinerary({ trip, onUpdate }: { trip: Trip; onUpdate: (t: Trip) => void }) {
  const [selectedDay, setSelectedDay] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    time: '',
    title: '',
    description: '',
    type: 'sightseeing' as Activity['type'],
  });

  const day = trip.itinerary[selectedDay];

  function addActivity() {
    if (!form.title) return;
    const activity: Activity = {
      id: crypto.randomUUID(),
      ...form,
    };
    const updated = trip.itinerary.map((d, i) =>
      i === selectedDay ? { ...d, activities: [...d.activities, activity] } : d
    );
    onUpdate({ ...trip, itinerary: updated });
    setForm({ time: '', title: '', description: '', type: 'sightseeing' });
    setShowForm(false);
  }

  function removeActivity(activityId: string) {
    const updated = trip.itinerary.map((d, i) =>
      i === selectedDay
        ? { ...d, activities: d.activities.filter(a => a.id !== activityId) }
        : d
    );
    onUpdate({ ...trip, itinerary: updated });
  }

  return (
    <div className="itinerary-layout">
      <div className="days-sidebar">
        {trip.itinerary.map((d, i) => (
          <button
            key={d.id}
            className={`day-btn ${selectedDay === i ? 'active' : ''}`}
            onClick={() => setSelectedDay(i)}
          >
            <span className="day-num">Jour {i + 1}</span>
            <span className="day-date">{new Date(d.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
            <span className="day-count">{d.activities.length} activité{d.activities.length !== 1 ? 's' : ''}</span>
          </button>
        ))}
      </div>

      <div className="day-detail">
        <div className="day-detail-header">
          <h3>{formatDate(day.date)}</h3>
          <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>
            + Ajouter
          </button>
        </div>

        {showForm && (
          <div className="inline-form">
            <div className="form-row">
              <div className="form-group">
                <label>Type</label>
                <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as Activity['type'] }))}>
                  {ACTIVITY_TYPES.map(t => (
                    <option key={t.value} value={t.value}>{t.icon} {t.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Heure</label>
                <input
                  type="time"
                  value={form.time}
                  onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Titre *</label>
              <input
                type="text"
                placeholder="Ex: Visite du Louvre"
                value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                placeholder="Détails..."
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              />
            </div>
            <div className="form-actions">
              <button className="btn btn-secondary btn-sm" onClick={() => setShowForm(false)}>Annuler</button>
              <button className="btn btn-primary btn-sm" onClick={addActivity}>Ajouter</button>
            </div>
          </div>
        )}

        {day.activities.length === 0 ? (
          <div className="empty-day">
            <span>📅</span>
            <p>Aucune activité pour ce jour. Ajoutez votre premier événement !</p>
          </div>
        ) : (
          <div className="activities-list">
            {[...day.activities]
              .sort((a, b) => a.time.localeCompare(b.time))
              .map(activity => {
                const typeInfo = ACTIVITY_TYPES.find(t => t.value === activity.type)!;
                return (
                  <div key={activity.id} className={`activity-item activity-${activity.type}`}>
                    <div className="activity-icon">{typeInfo.icon}</div>
                    <div className="activity-body">
                      {activity.time && <span className="activity-time">{activity.time}</span>}
                      <strong>{activity.title}</strong>
                      {activity.description && <p>{activity.description}</p>}
                      <span className="activity-type-badge">{typeInfo.label}</span>
                    </div>
                    <button className="remove-btn" onClick={() => removeActivity(activity.id)}>✕</button>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── BUDGET ───────────────────────────────────────────────────────────────────

function Budget({ trip, onUpdate }: { trip: Trip; onUpdate: (t: Trip) => void }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    category: 'food' as ExpenseCategory,
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
  });

  const spent = trip.expenses.reduce((s, e) => s + e.amount, 0);
  const remaining = trip.budget - spent;
  const progress = trip.budget > 0 ? Math.min(100, (spent / trip.budget) * 100) : 0;

  function addExpense() {
    if (!form.description || !form.amount) return;
    const expense: Expense = {
      id: crypto.randomUUID(),
      category: form.category,
      description: form.description,
      amount: parseFloat(form.amount),
      date: form.date,
    };
    onUpdate({ ...trip, expenses: [...trip.expenses, expense] });
    setForm({ category: 'food', description: '', amount: '', date: new Date().toISOString().split('T')[0] });
    setShowForm(false);
  }

  function removeExpense(id: string) {
    onUpdate({ ...trip, expenses: trip.expenses.filter(e => e.id !== id) });
  }

  const byCategory = EXPENSE_CATEGORIES.map(cat => ({
    ...cat,
    total: trip.expenses.filter(e => e.category === cat.value).reduce((s, e) => s + e.amount, 0),
  })).filter(c => c.total > 0);

  return (
    <div className="budget-section">
      <div className="budget-overview">
        <div className="budget-ring-container">
          <div className="budget-ring">
            <svg viewBox="0 0 120 120" className="ring-svg">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="12" />
              <circle
                cx="60" cy="60" r="50" fill="none"
                stroke={progress > 90 ? '#ef4444' : progress > 70 ? '#f59e0b' : '#6366f1'}
                strokeWidth="12"
                strokeDasharray={`${(progress / 100) * 314} 314`}
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div className="ring-label">
              <div className="ring-percent">{Math.round(progress)}%</div>
              <div className="ring-sub">utilisé</div>
            </div>
          </div>
        </div>
        <div className="budget-stats">
          <div className="budget-stat">
            <span className="budget-stat-label">Budget total</span>
            <span className="budget-stat-value">{trip.budget.toLocaleString('fr-FR')} €</span>
          </div>
          <div className="budget-stat">
            <span className="budget-stat-label">Dépensé</span>
            <span className="budget-stat-value spent">{spent.toLocaleString('fr-FR')} €</span>
          </div>
          <div className="budget-stat">
            <span className="budget-stat-label">Restant</span>
            <span className={`budget-stat-value ${remaining < 0 ? 'over' : 'remaining'}`}>
              {remaining.toLocaleString('fr-FR')} €
            </span>
          </div>
        </div>
      </div>

      {byCategory.length > 0 && (
        <div className="category-breakdown">
          <h3>Par catégorie</h3>
          <div className="category-bars">
            {byCategory.map(cat => (
              <div key={cat.value} className="category-bar-row">
                <span className="cat-icon">{cat.icon}</span>
                <span className="cat-label">{cat.label}</span>
                <div className="cat-bar-track">
                  <div
                    className="cat-bar-fill"
                    style={{ width: spent > 0 ? `${(cat.total / spent) * 100}%` : '0%' }}
                  />
                </div>
                <span className="cat-amount">{cat.total.toLocaleString('fr-FR')} €</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="expenses-section">
        <div className="section-header-row">
          <h3>Dépenses ({trip.expenses.length})</h3>
          <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>
            + Ajouter
          </button>
        </div>

        {showForm && (
          <div className="inline-form">
            <div className="form-row">
              <div className="form-group">
                <label>Catégorie</label>
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as ExpenseCategory }))}>
                  {EXPENSE_CATEGORIES.map(c => (
                    <option key={c.value} value={c.value}>{c.icon} {c.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Date</label>
                <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Description *</label>
                <input
                  type="text"
                  placeholder="Ex: Dîner au restaurant..."
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Montant (€) *</label>
                <input
                  type="number"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  value={form.amount}
                  onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-secondary btn-sm" onClick={() => setShowForm(false)}>Annuler</button>
              <button className="btn btn-primary btn-sm" onClick={addExpense}>Ajouter</button>
            </div>
          </div>
        )}

        {trip.expenses.length === 0 ? (
          <div className="empty-day">
            <span>💸</span>
            <p>Aucune dépense enregistrée</p>
          </div>
        ) : (
          <div className="expenses-list">
            {[...trip.expenses]
              .sort((a, b) => b.date.localeCompare(a.date))
              .map(expense => {
                const cat = EXPENSE_CATEGORIES.find(c => c.value === expense.category)!;
                return (
                  <div key={expense.id} className="expense-item">
                    <span className="expense-icon">{cat.icon}</span>
                    <div className="expense-body">
                      <strong>{expense.description}</strong>
                      <span className="expense-meta">
                        {cat.label} · {new Date(expense.date).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <span className="expense-amount">{expense.amount.toLocaleString('fr-FR')} €</span>
                    <button className="remove-btn" onClick={() => removeExpense(expense.id)}>✕</button>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PACKING ──────────────────────────────────────────────────────────────────

function Packing({ trip, onUpdate }: { trip: Trip; onUpdate: (t: Trip) => void }) {
  const [newItem, setNewItem] = useState({ name: '', category: 'Autre', quantity: '1' });
  const [showAdd, setShowAdd] = useState(false);

  const items = trip.packingItems;
  const packed = items.filter(i => i.packed).length;
  const progress = items.length > 0 ? Math.round((packed / items.length) * 100) : 0;

  function initDefaults() {
    const defaultItems: PackingItem[] = DEFAULT_PACKING_ITEMS.map(i => ({
      ...i,
      id: crypto.randomUUID(),
    }));
    onUpdate({ ...trip, packingItems: [...trip.packingItems, ...defaultItems] });
  }

  function toggleItem(id: string) {
    onUpdate({
      ...trip,
      packingItems: items.map(i => i.id === id ? { ...i, packed: !i.packed } : i),
    });
  }

  function removeItem(id: string) {
    onUpdate({ ...trip, packingItems: items.filter(i => i.id !== id) });
  }

  function addItem() {
    if (!newItem.name) return;
    const item: PackingItem = {
      id: crypto.randomUUID(),
      name: newItem.name,
      category: newItem.category || 'Autre',
      quantity: parseInt(newItem.quantity) || 1,
      packed: false,
    };
    onUpdate({ ...trip, packingItems: [...items, item] });
    setNewItem({ name: '', category: 'Autre', quantity: '1' });
    setShowAdd(false);
  }

  const categories = Array.from(new Set(items.map(i => i.category)));

  return (
    <div className="packing-section">
      <div className="packing-header">
        <div className="packing-progress-info">
          <h3>
            {packed}/{items.length} articles emballés
          </h3>
          <div className="packing-progress-bar">
            <div className="packing-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="packing-percent">{progress}%</span>
        </div>
        <div className="packing-actions">
          {items.length === 0 && (
            <button className="btn btn-secondary btn-sm" onClick={initDefaults}>
              📋 Modèle par défaut
            </button>
          )}
          <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(true)}>
            + Ajouter
          </button>
        </div>
      </div>

      {showAdd && (
        <div className="inline-form">
          <div className="form-row">
            <div className="form-group">
              <label>Article *</label>
              <input
                type="text"
                placeholder="Ex: Crème solaire"
                value={newItem.name}
                onChange={e => setNewItem(n => ({ ...n, name: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>Catégorie</label>
              <input
                type="text"
                placeholder="Ex: Hygiène"
                value={newItem.category}
                onChange={e => setNewItem(n => ({ ...n, category: e.target.value }))}
              />
            </div>
            <div className="form-group" style={{ maxWidth: 80 }}>
              <label>Qté</label>
              <input
                type="number"
                min="1"
                value={newItem.quantity}
                onChange={e => setNewItem(n => ({ ...n, quantity: e.target.value }))}
              />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-secondary btn-sm" onClick={() => setShowAdd(false)}>Annuler</button>
            <button className="btn btn-primary btn-sm" onClick={addItem}>Ajouter</button>
          </div>
        </div>
      )}

      {items.length === 0 ? (
        <div className="empty-day">
          <span>🧳</span>
          <p>Aucun article dans la liste. Utilisez le modèle par défaut ou ajoutez des articles.</p>
        </div>
      ) : (
        <div className="packing-categories">
          {categories.map(cat => {
            const catItems = items.filter(i => i.category === cat);
            const catPacked = catItems.filter(i => i.packed).length;
            return (
              <div key={cat} className="packing-category">
                <div className="packing-cat-header">
                  <h4>{cat}</h4>
                  <span className="cat-count">{catPacked}/{catItems.length}</span>
                </div>
                {catItems.map(item => (
                  <div key={item.id} className={`packing-item ${item.packed ? 'packed' : ''}`}>
                    <input
                      type="checkbox"
                      checked={item.packed}
                      onChange={() => toggleItem(item.id)}
                      className="packing-checkbox"
                    />
                    <span className="packing-name">
                      {item.name}
                      {item.quantity > 1 && <span className="packing-qty"> ×{item.quantity}</span>}
                    </span>
                    <button className="remove-btn" onClick={() => removeItem(item.id)}>✕</button>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
