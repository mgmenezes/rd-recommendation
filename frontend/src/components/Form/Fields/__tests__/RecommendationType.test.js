import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import RecommendationType from '../RecommendationType';

describe('RecommendationType', () => {
  test('renderiza as opções de tipo de recomendação', () => {
    const onRecommendationTypeChange = jest.fn();

    render(
      <RecommendationType
        selectedType=""
        onRecommendationTypeChange={onRecommendationTypeChange}
      />
    );

    expect(screen.getByText('Produto Único')).toBeInTheDocument();
    expect(screen.getByText('Múltiplos Produtos')).toBeInTheDocument();
  });

  test('chama onRecommendationTypeChange ao selecionar SingleProduct', () => {
    const onRecommendationTypeChange = jest.fn();

    render(
      <RecommendationType
        selectedType=""
        onRecommendationTypeChange={onRecommendationTypeChange}
      />
    );

    fireEvent.click(screen.getByText('Produto Único'));
    expect(onRecommendationTypeChange).toHaveBeenCalledWith('SingleProduct');
  });

  test('chama onRecommendationTypeChange ao selecionar MultipleProducts', () => {
    const onRecommendationTypeChange = jest.fn();

    render(
      <RecommendationType
        selectedType=""
        onRecommendationTypeChange={onRecommendationTypeChange}
      />
    );

    fireEvent.click(screen.getByText('Múltiplos Produtos'));
    expect(onRecommendationTypeChange).toHaveBeenCalledWith('MultipleProducts');
  });
});
