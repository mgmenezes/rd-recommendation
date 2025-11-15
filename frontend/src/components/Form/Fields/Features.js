import React, { useState } from 'react';
import Checkbox from '../../shared/Checkbox';

function Features({ features, selectedFeatures = [], onFeatureChange }) {
  const [currentFeatures, setCurrentFeatures] = useState(selectedFeatures);

  const handleFeatureChange = (feature) => {
    const updatedFeatures = currentFeatures.includes(feature)
      ? currentFeatures.filter((pref) => pref !== feature)
      : [...currentFeatures, feature];

    setCurrentFeatures(updatedFeatures);
    onFeatureChange(updatedFeatures);
  };

  return (
    <div className="space-y-3">
      <div>
        <p className="text-xs font-semibold tracking-wide uppercase text-emerald-600">
          Funcionalidades
        </p>
        <h2 className="text-base sm:text-lg font-semibold text-slate-900">
          Que tipo de capacidades você procura?
        </h2>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
        {features.map((feature, index) => (
          <li
            key={index}
            className="flex items-center bg-white rounded-lg border border-slate-200 px-3 py-2.5 shadow-sm hover:border-emerald-400 transition-colors opacity-0 animate-fade-in-up min-h-[72px]"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <Checkbox
              value={feature}
              checked={currentFeatures.includes(feature)}
              onChange={() => handleFeatureChange(feature)}
            >
              {feature}
            </Checkbox>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Features;
