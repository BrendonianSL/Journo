'use client';

import Page from '../components/Page';
import FiltersBar from '../components/FilterBar';
import useJournoStore from '@/state/JournoStore/journo-store';
import ContentGrid from '@/components/ContentGrid';
import Hero from '@/components/Hero';

export default function Home() {
  const { theme } = useJournoStore();
  return (
    <Page>
      <Hero />
      <section className='flex'>
        <FiltersBar />
        <ContentGrid />
      </section>
    </Page>
  );
}
