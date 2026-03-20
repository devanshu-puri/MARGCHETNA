import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import HeroSection from '../components/landing/HeroSection';
import ProblemCards from '../components/landing/ProblemCards';
import SolutionPipeline from '../components/landing/SolutionPipeline';
import FeaturesSection from '../components/landing/FeaturesSection';

export default function LandingPage() {
  return (
    <div style={{ position: 'relative' }}>
      <HeroSection />
      <PageWrapper>
        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '100px' }}>
          <ProblemCards />
          <SolutionPipeline />
          <FeaturesSection />
        </div>
      </PageWrapper>
    </div>
  );
}
