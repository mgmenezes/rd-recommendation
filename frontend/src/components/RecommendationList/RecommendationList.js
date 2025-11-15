import React from 'react';

function RecommendationList({ recommendations }) {
  const hasRecommendations = recommendations.length > 0;

  return (
    <div className="h-full flex flex-col">
      <header className="mb-3">
        <h2 className="text-base sm:text-lg font-semibold text-slate-900">
          Lista de Recomendações
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          {hasRecommendations
            ? `${recommendations.length} recomendação(ões) encontrada(s).`
            : 'Nenhuma recomendação encontrada. Ajuste suas preferências e tente novamente.'}
        </p>
      </header>

      <ul className="recommendations-list mt-3 space-y-2 max-h-full pr-1">
        {recommendations.map((recommendation, index) => (
          <li
            key={index}
            className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm shadow-sm opacity-0 animate-fade-in-up"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <span className="font-medium text-slate-900">
              {recommendation.name}
            </span>
            <span className="text-[11px] uppercase tracking-wide text-indigo-500">
              Recomenda&ccedil;&atilde;o #{index + 1}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecommendationList;
