import { renderHook, waitFor } from '@testing-library/react';
import useProducts from '../useProducts';
import getProducts from '../../services/product.service';

jest.mock('../../services/product.service', () => ({
  __esModule: true,
  default: jest.fn(),
}));

describe('useProducts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('carrega produtos e gera listas únicas e ordenadas de preferences e features', async () => {
    const mockData = [
      {
        id: 1,
        preferences: ['B', 'A'],
        features: ['Z', 'Y'],
      },
      {
        id: 2,
        preferences: ['A', 'C'],
        features: ['Y', 'X'],
      },
    ];

    getProducts.mockResolvedValueOnce(mockData);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.products).toHaveLength(2);
    });

    expect(result.current.products).toEqual(mockData);
    expect(result.current.preferences).toEqual(['A', 'B', 'C']);
    expect(result.current.features).toEqual(['X', 'Y', 'Z']);
  });

  test('mantém estados vazios quando getProducts lança erro', async () => {
    getProducts.mockRejectedValueOnce(new Error('Network error'));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(getProducts).toHaveBeenCalled();
    });

    expect(result.current.products).toEqual([]);
    expect(result.current.preferences).toEqual([]);
    expect(result.current.features).toEqual([]);
  });
});
