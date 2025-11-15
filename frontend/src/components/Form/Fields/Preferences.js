import React, { useState } from 'react';
import Checkbox from '../../shared/Checkbox';

function Preferences({
  preferences,
  selectedPreferences = [],
  onPreferenceChange,
}) {
  const [currentPreferences, setCurrentPreferences] =
    useState(selectedPreferences);

  const handlePreferenceChange = (preference) => {
    const updatedPreferences = currentPreferences.includes(preference)
      ? currentPreferences.filter((pref) => pref !== preference)
      : [...currentPreferences, preference];

    setCurrentPreferences(updatedPreferences);
    onPreferenceChange(updatedPreferences);
  };

  return (
    <div className="space-y-3">
      <div>
        <p className="text-xs font-semibold tracking-wide uppercase text-indigo-600">
          Preferências
        </p>
        <h2 className="text-base sm:text-lg font-semibold text-slate-900">
          O que é mais importante para o seu time?
        </h2>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
        {preferences.map((preference, index) => (
          <li
            key={index}
            className="card-item flex-shrink-0 flex items-center gap-2 bg-white rounded-lg border border-slate-200 px-3 py-2.5 shadow-xs hover:border-indigo-400 transition-colors opacity-0 animate-fade-in-up min-h-[72px]"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <Checkbox
              value={preference}
              checked={currentPreferences.includes(preference)}
              onChange={() => handlePreferenceChange(preference)}
            >
              {preference}
            </Checkbox>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Preferences;
