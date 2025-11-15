import { useEffect, useState } from 'react';
import getProducts from '../services/product.service';

const useProducts = () => {
  const [preferences, setPreferences] = useState([]);
  const [features, setFeatures] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const products = await getProducts();
        setProducts(products);

        const allPreferences = [];
        const allFeatures = [];

        products.forEach((product) => {
          if (Array.isArray(product.preferences)) {
            allPreferences.push(...product.preferences);
          }

          if (Array.isArray(product.features)) {
            allFeatures.push(...product.features);
          }
        });

        const uniquePreferences = Array.from(new Set(allPreferences)).sort();
        const uniqueFeatures = Array.from(new Set(allFeatures)).sort();

        setPreferences(uniquePreferences);
        setFeatures(uniqueFeatures);
      } catch (error) {
        console.error('Erro ao obter os produtos:', error);
      }
    };

    fetchData();
  }, []);

  return { preferences, features, products };
};

export default useProducts;
