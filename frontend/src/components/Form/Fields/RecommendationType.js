import React from 'react';
import Checkbox from '../../shared/Checkbox';

function RecommendationType({ selectedType, onRecommendationTypeChange }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-wide uppercase text-slate-300">
        Tipo de Recomendação
      </p>
      <h2 className="text-base sm:text-lg font-semibold text-slate-50">
        Como você prefere ver os resultados?
      </h2>

      <div className="mt-3 flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => onRecommendationTypeChange('SingleProduct')}
          className="flex-1 inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-50 hover:bg-slate-700 hover:border-indigo-400 transition-colors"
        >
          <Checkbox
            type="radio"
            name="recommendationType"
            value="SingleProduct"
            checked={selectedType === 'SingleProduct'}
            onChange={() => onRecommendationTypeChange('SingleProduct')}
          />
          <span className="text-left">
            <span className="font-semibold block">Produto Único</span>
            <span className="text-xs text-slate-300">
              Mostra apenas o produto mais aderente.
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => onRecommendationTypeChange('MultipleProducts')}
          className=" flex flex-1 items-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-50 hover:bg-slate-700 hover:border-emerald-400 transition-colors"
        >
          <Checkbox
            type="radio"
            name="recommendationType"
            value="MultipleProducts"
            checked={selectedType === 'MultipleProducts'}
            onChange={() => onRecommendationTypeChange('MultipleProducts')}
          />
          <span className="text-left">
            <span className="font-semibold block">Múltiplos Produtos</span>
            <span className="text-xs text-slate-300">
              Lista todos os produtos relevantes.
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}

export default RecommendationType;
