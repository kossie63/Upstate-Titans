
import React, { useState, useEffect } from 'react';
import { searchRecyclingLocations } from '../services/geminiService';

const LocationFinder: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{ text: string; sources: any[] } | null>(null);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
      () => console.warn("Location permission denied. Search will be global.")
    );
  }, []);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const data = await searchRecyclingLocations(query, userLocation || undefined);
      setResults(data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch locations. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-xl border border-emerald-50">
        <h2 className="text-2xl font-bold font-outfit text-emerald-900 mb-2">Find a Recycling Location</h2>
        <p className="text-emerald-700 mb-6 text-sm">Search for specialized recycling centers near you.</p>
        
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., vape recycling near Seattle"
            className="flex-1 bg-emerald-50/50 border border-emerald-100 rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-emerald-900 placeholder-emerald-400"
          />
          <button
            disabled={loading}
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-2xl transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Search</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </>
            )}
          </button>
        </form>
      </div>

      {results && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-emerald-900 text-emerald-50 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-xl font-bold font-outfit mb-4 flex items-center gap-2">
              <span className="text-2xl">🌍</span> Recommendations
            </h3>
            <div className="prose prose-invert max-w-none text-emerald-100/90 leading-relaxed whitespace-pre-wrap">
              {results.text}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.sources?.map((chunk: any, i: number) => {
              const place = chunk.maps || chunk.web;
              if (!place) return null;
              return (
                <a
                  key={i}
                  href={place.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-100 hover:shadow-md hover:border-emerald-300 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-2 py-1 rounded">Verified Center</span>
                      <svg className="w-5 h-5 text-emerald-300 group-hover:text-emerald-500 transition-colors" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                        <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                      </svg>
                    </div>
                    <h4 className="font-bold text-emerald-900 text-lg mb-1">{place.title}</h4>
                    {place.snippet && <p className="text-sm text-emerald-600 line-clamp-2">{place.snippet}</p>}
                  </div>
                  <div className="mt-4 flex items-center text-sm font-semibold text-emerald-700">
                    Get Directions
                    <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationFinder;
