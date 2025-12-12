import { useEffect, useState } from 'react';
import CardType from '@/data/card-type.enum';

const useImageSearch = (type: CardType) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    switch (type) {
      case CardType.AIRPORT:
        setImageUrl(
          'https://plus.unsplash.com/premium_vector-1683133212439-d842c96fe332?q=80&w=3484&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        );
        break;
      case CardType.FREQUENCIES:
        setImageUrl(
          'https://images.unsplash.com/photo-1522798120812-304f8819f4be?q=80&w=3268&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        );
        break;
      case CardType.NAVAIDS:
        setImageUrl(
          'https://images.unsplash.com/photo-1517190525944-4edce215bc4a?q=80&w=3267&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        );
        break;
      case CardType.RUNWAYS:
        setImageUrl(
          'https://images.unsplash.com/photo-1589470306223-3ea35cb25106?q=80&w=3174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        );
        break;
      default:
        setImageUrl(
          'https://plus.unsplash.com/premium_vector-1683133212439-d842c96fe332?q=80&w=3484&auto=format&fit=crop&ixlib=rb-4.1.0'
        );
    }
  }, [type]);
  return imageUrl;
};

export default useImageSearch;
