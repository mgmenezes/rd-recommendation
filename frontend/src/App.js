import React, { useCallback, useState } from 'react';
import Form from './components/Form/Form';
import RecommendationList from './components/RecommendationList/RecommendationList';

function App() {
  const [recommendations, setRecommendations] = useState([]);

  const handleRecommendationsChange = useCallback(
    (newRecommendations) => {
      setRecommendations(newRecommendations);
    },
    [setRecommendations]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl bg-white/95 text-slate-900 rounded-2xl shadow-2xl border border-slate-100/80 backdrop-blur-sm opacity-0 animate-fade-in-up">
        <header className="px-6 pt-6 pb-4 sm:px-10 sm:pt-8 sm:pb-6 border-b border-slate-100">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-center sm:text-left">
            Recomendador de Produtos RD Station
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-3xl">
            Bem-vindo ao Recomendador de Produtos RD Station. Use o formulário
            ao lado para selecionar suas preferências e funcionalidades
            desejadas e receba recomendações personalizadas dos produtos que
            melhor atendem às necessidades do seu negócio.
          </p>
        </header>

        <main className="px-6 py-6 sm:px-10 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-8 lg:gap-10">
            <section
              aria-label="Formulário de preferências"
              className="opacity-0 animate-fade-in-up"
              style={{ animationDelay: '80ms' }}
            >
              <Form onRecommendationsChange={handleRecommendationsChange} />
            </section>

            <section
              aria-label="Lista de recomendações"
              className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 lg:p-6 shadow-sm opacity-0 animate-fade-in-up"
              style={{ animationDelay: '160ms' }}
            >
              <RecommendationList recommendations={recommendations} />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
