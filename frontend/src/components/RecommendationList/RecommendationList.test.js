import React from 'react';
import { render, screen } from '@testing-library/react';
import RecommendationList from './RecommendationList';

describe('RecommendationList', () => {
  test('exibe mensagem de vazio quando não há recomendações', () => {
    render(<RecommendationList recommendations={[]} />);

    expect(
      screen.getByText(
        'Nenhuma recomendação encontrada. Ajuste suas preferências e tente novamente.'
      )
    ).toBeInTheDocument();
  });

  test('renderiza a lista de recomendações quando houver itens', () => {
    const recommendations = [
      { name: 'Produto 1' },
      { name: 'Produto 2' },
    ];

    render(<RecommendationList recommendations={recommendations} />);

    expect(
      screen.getByText('2 recomendação(ões) encontrada(s).')
    ).toBeInTheDocument();

    recommendations.forEach(({ name }) => {
      expect(screen.getByText(name)).toBeInTheDocument();
    });
  });
});



