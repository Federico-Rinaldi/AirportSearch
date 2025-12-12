'use client';

import Details from '@/components/Details/Details';
import Informative from '@/components/Informative/Informative';
import { Welcome } from '@/components/Welcome/Welcome';

export default function HomePage() {
  return (
    <>
      <Welcome />
      <Details />

      <Informative />
    </>
  );
}
