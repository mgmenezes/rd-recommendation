import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Features from '../Features';

describe('Features', () => {
  const baseFeatures = ['Feature A', 'Feature B'];

  test('renderiza a lista de funcionalidades', () => {
    const onFeatureChange = jest.fn();

    render(
      <Features
        features={baseFeatures}
        selectedFeatures={[]}
        onFeatureChange={onFeatureChange}
      />
    );

    expect(
      screen.getByText('Que tipo de capacidades você procura?')
    ).toBeInTheDocument();

    baseFeatures.forEach((feature) => {
      expect(screen.getByText(feature)).toBeInTheDocument();
    });
  });

  test('chama onFeatureChange ao selecionar e desmarcar uma funcionalidade', () => {
    const onFeatureChange = jest.fn();

    render(
      <Features
        features={baseFeatures}
        selectedFeatures={[]}
        onFeatureChange={onFeatureChange}
      />
    );

    const firstFeature = screen.getByText('Feature A');

    fireEvent.click(firstFeature);
    expect(onFeatureChange).toHaveBeenLastCalledWith(['Feature A']);

    fireEvent.click(firstFeature);
    expect(onFeatureChange).toHaveBeenLastCalledWith([]);
  });
});
