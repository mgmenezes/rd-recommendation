import React from 'react';
import { Preferences, Features, RecommendationType } from './Fields';
import { SubmitButton } from './SubmitButton';
import useProducts from '../../hooks/useProducts';
import useForm from '../../hooks/useForm';
import useRecommendations from '../../hooks/useRecommendations';

function Form({ onRecommendationsChange }) {
  const { preferences, features, products } = useProducts();
  const { formData, handleChange } = useForm({
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  });

  const { getRecommendations } = useRecommendations(products);

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataRecommendations = getRecommendations(formData);

    if (typeof onRecommendationsChange === 'function') {
      onRecommendationsChange(dataRecommendations);
    }

    if (
      typeof window !== 'undefined' &&
      typeof window.scrollTo === 'function'
    ) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <form className="space-y-5 sm:space-y-6" onSubmit={handleSubmit}>
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm">
        <Preferences
          preferences={preferences}
          onPreferenceChange={(selected) =>
            handleChange('selectedPreferences', selected)
          }
        />
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm">
        <Features
          features={features}
          onFeatureChange={(selected) =>
            handleChange('selectedFeatures', selected)
          }
        />
      </div>

      <div className="recommendation-section bg-slate-900 text-slate-50 rounded-xl px-4 py-4 sm:px-5 sm:py-5 flex flex-col gap-3">
        <div className="flex-1">
          <RecommendationType
            selectedType={formData.selectedRecommendationType}
            onRecommendationTypeChange={(selected) =>
              handleChange('selectedRecommendationType', selected)
            }
          />
        </div>

        {formData.selectedRecommendationType && (
          <p className="text-xs sm:text-sm text-slate-200">
            Tipo selecionado:{' '}
            <span className="font-semibold">
              {formData.selectedRecommendationType === 'SingleProduct'
                ? 'Produto Único'
                : 'Múltiplos Produtos'}
            </span>
          </p>
        )}
      </div>

      <div className="pt-1">
        <SubmitButton text="Obter recomendação" />
      </div>
    </form>
  );
}

export default Form;
