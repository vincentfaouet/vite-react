import { useState, useEffect } from 'react';
import { Trip, PageView } from './types';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Destinations from './components/Destinations';
import Trips from './components/Trips';
import TripDetail from './components/TripDetail';
import './App.css';

const STORAGE_KEY = 'voyageapp-trips';

function loadTrips(): Trip[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTrips(trips: Trip[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
}

export default function App() {
  const [page, setPage] = useState<PageView>('home');
  const [trips, setTrips] = useState<Trip[]>(loadTrips);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  useEffect(() => {
    saveTrips(trips);
  }, [trips]);

  function addTrip(trip: Trip) {
    setTrips(prev => [...prev, trip]);
  }

  function deleteTrip(id: string) {
    setTrips(prev => prev.filter(t => t.id !== id));
    if (selectedTrip?.id === id) {
      setSelectedTrip(null);
      setPage('trips');
    }
  }

  function updateTrip(updated: Trip) {
    setTrips(prev => prev.map(t => t.id === updated.id ? updated : t));
    setSelectedTrip(updated);
  }

  function selectTrip(trip: Trip) {
    setSelectedTrip(trip);
    setPage('trip-detail');
  }

  function navigate(target: PageView) {
    if (target !== 'trip-detail') setSelectedTrip(null);
    setPage(target);
  }

  return (
    <div className="app">
      <Navbar currentPage={page} onNavigate={navigate} />
      <main className="main-content">
        {page === 'home' && (
          <Home trips={trips} onNavigate={navigate} onSelectTrip={selectTrip} />
        )}
        {page === 'destinations' && <Destinations />}
        {page === 'trips' && (
          <Trips
            trips={trips}
            onAddTrip={addTrip}
            onDeleteTrip={deleteTrip}
            onSelectTrip={selectTrip}
          />
        )}
        {page === 'trip-detail' && selectedTrip && (
          <TripDetail
            trip={selectedTrip}
            onUpdate={updateTrip}
            onBack={() => { setPage('trips'); setSelectedTrip(null); }}
          />
        )}
      </main>
    </div>
  );
}
