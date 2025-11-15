import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Preferences from '../Preferences';

describe('Preferences', () => {
  const basePreferences = ['Preferência A', 'Preferência B'];

  test('renderiza a lista de preferências', () => {
    const onPreferenceChange = jest.fn();

    render(
      <Preferences
        preferences={basePreferences}
        selectedPreferences={[]}
        onPreferenceChange={onPreferenceChange}
      />
    );

    expect(
      screen.getByText('O que é mais importante para o seu time?')
    ).toBeInTheDocument();

    basePreferences.forEach((pref) => {
      expect(screen.getByText(pref)).toBeInTheDocument();
    });
  });

  test('chama onPreferenceChange ao selecionar e desmarcar uma preferência', () => {
    const onPreferenceChange = jest.fn();

    render(
      <Preferences
        preferences={basePreferences}
        selectedPreferences={[]}
        onPreferenceChange={onPreferenceChange}
      />
    );

    const firstPreference = screen.getByText('Preferência A');

    fireEvent.click(firstPreference);
    expect(onPreferenceChange).toHaveBeenLastCalledWith(['Preferência A']);

    fireEvent.click(firstPreference);
    expect(onPreferenceChange).toHaveBeenLastCalledWith([]);
  });
});
