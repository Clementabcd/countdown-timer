import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Gift, Plane, Sparkles, Plus } from 'lucide-react';

const CountdownTimer = () => {
  const [targetDate, setTargetDate] = useState('');
  const [eventName, setEventName] = useState('');
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isActive, setIsActive] = useState(false);
  const [eventReached, setEventReached] = useState(false);

  // Événements prédéfinis
  const presetEvents = [
    {
      name: "Nouvelle Année 2026",
      date: "2026-01-01T00:00:00",
      icon: <Sparkles className="w-4 h-4" />
    },
    {
      name: "Vacances d'Été",
      date: "2025-07-01T00:00:00",
      icon: <Plane className="w-4 h-4" />
    },
    {
      name: "Noël 2025",
      date: "2025-12-25T00:00:00",
      icon: <Gift className="w-4 h-4" />
    }
  ];

  const calculateTimeLeft = (targetDateTime) => {
    const now = new Date().getTime();
    const target = new Date(targetDateTime).getTime();
    const difference = target - now;

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      return { days, hours, minutes, seconds };
    } else {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
  };

  useEffect(() => {
    let interval = null;

    if (isActive && targetDate) {
      interval = setInterval(() => {
        const newTimeLeft = calculateTimeLeft(targetDate);
        setTimeLeft(newTimeLeft);

        // Vérifier si l'événement est atteint
        if (newTimeLeft.days === 0 && newTimeLeft.hours === 0 && 
            newTimeLeft.minutes === 0 && newTimeLeft.seconds === 0) {
          setEventReached(true);
          setIsActive(false);
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, targetDate]);

  const handleStart = () => {
    if (targetDate && eventName) {
      setIsActive(true);
      setEventReached(false);
      const initialTime = calculateTimeLeft(targetDate);
      setTimeLeft(initialTime);
    }
  };

  const handleReset = () => {
    setIsActive(false);
    setEventReached(false);
    setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  };

  const selectPresetEvent = (preset) => {
    setEventName(preset.name);
    setTargetDate(preset.date);
    setIsActive(false);
    setEventReached(false);
  };

  const formatDateTime = () => {
    if (!targetDate) return '';
    const date = new Date(targetDate);
    return date.toLocaleString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-blue-400">
            Compteur Inversé
          </h1>
          <p className="text-xl text-gray-300">
            Comptez les jours jusqu'à vos événements spéciaux
          </p>
        </div>

        {/* Événements prédéfinis */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Événements suggérés
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {presetEvents.map((preset, index) => (
              <button
                key={index}
                onClick={() => selectPresetEvent(preset)}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-white hover:bg-white/20 transition-all duration-300 flex items-center gap-3 group"
              >
                <div className="text-blue-300 group-hover:text-blue-200 transition-colors">
                  {preset.icon}
                </div>
                <span className="font-medium">{preset.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Configuration personnalisée */}
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Créer un événement personnalisé
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Nom de l'événement
              </label>
              <input
                type="text"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                placeholder="Exemple: Mon anniversaire"
                className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Date et heure cible
              </label>
              <input
                type="datetime-local"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              onClick={handleStart}
              disabled={!targetDate || !eventName}
              className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-green-600 hover:to-blue-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Clock className="w-4 h-4" />
              Démarrer le compteur
            </button>
            
            <button
              onClick={handleReset}
              className="bg-white/10 border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/20 transition-all duration-300"
            >
              Réinitialiser
            </button>
          </div>
        </div>

        {/* Affichage du compteur */}
        {(isActive || eventReached) && eventName && (
          <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              {eventName}
            </h2>
            
            {targetDate && (
              <p className="text-gray-300 mb-8 text-lg">
                {formatDateTime()}
              </p>
            )}

            {eventReached ? (
              <div className="text-center">
                <div className="text-6xl md:text-8xl mb-4">🎉</div>
                <h3 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400 mb-4">
                  C'est le moment !
                </h3>
                <p className="text-xl text-gray-300">
                  Votre événement a commencé !
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                {[
                  { label: 'Jours', value: timeLeft.days, color: 'from-red-500 to-pink-500' },
                  { label: 'Heures', value: timeLeft.hours, color: 'from-blue-500 to-cyan-500' },
                  { label: 'Minutes', value: timeLeft.minutes, color: 'from-green-500 to-emerald-500' },
                  { label: 'Secondes', value: timeLeft.seconds, color: 'from-yellow-500 to-orange-500' }
                ].map((unit, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <div className={`text-4xl md:text-6xl font-bold bg-gradient-to-br ${unit.color} bg-clip-text text-transparent mb-2`}>
                      {unit.value.toString().padStart(2, '0')}
                    </div>
                    <div className="text-sm md:text-base text-gray-300 uppercase tracking-wide font-medium">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {isActive && !eventReached && (
              <div className="mt-8">
                <div className="bg-white/10 rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out"
                    style={{
                      width: `${Math.min(100, ((new Date().getTime() - new Date().getTime()) / (new Date(targetDate).getTime() - new Date().getTime())) * 100)}%`
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {!isActive && !eventReached && targetDate && eventName && (
          <div className="text-center text-gray-300">
            <p className="text-lg">
              Cliquez sur "Démarrer le compteur" pour commencer !
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CountdownTimer;