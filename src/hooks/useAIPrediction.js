import { useState, useEffect } from 'react';

export const useAIPrediction = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrediction = async () => {
      try {
        // Mock data fetch
        const response = await fetch('/api/predictions'); 
        const result = await response.json();
        setData(result);
      } catch (err) {
        setData({ message: "Mock Prediction AI Status Online." });
        setError(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPrediction();
  }, []);

  return { data, loading, error };
};