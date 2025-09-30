import Big from 'big.js';
import { useEffect, useState } from 'react';

export const usePromo = (total: string) => {
  const [status, setStatus] = useState<'' | 'loading' | 'error' | 'success' | 'failed'>('');
  const [promoCode, setPromoCode] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState(promoCode);
  const [discount, setDiscount] = useState<Big>(new Big(0));

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(promoCode);
    }, 500); // Delay of 500ms

    return () => {
      clearTimeout(handler); // Cleanup timeout on query change
    };
  }, [promoCode]);

  useEffect(() => {
    if (!total || total === '0') {
      setStatus('');
      return;
    }

    setStatus('loading');

    // Simulate API call to validate promo and calculate discount
    const timer = setTimeout(() => {
      // Example promo logic: 10% discount if promo code is discount10
      if (debouncedQuery.toUpperCase() === 'DISCOUNT10') {
        setStatus('success');
        setDiscount(new Big(total).mul(new Big(0.1)));
      } else {
        setStatus('failed');
        setDiscount(new Big(0));
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [total, debouncedQuery]);

  return {
    discount: discount.toFixed(2),
    status,
    setPromoCode,
    promoCode,
  };
};
