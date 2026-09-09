import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import { useParams } from 'react-router';
import NotFound from '../NotFound';

/**
 * Each case study is its own chunk, loaded only when visited.
 *
 * scripts/prerender.mjs checks this map against the published projects at
 * build time, so a project cannot ship a card that resolves to the 404 page.
 */
const ARTICLES: Record<string, LazyExoticComponent<ComponentType>> = {
  'real-estate-liquidity-scenario-analysis': lazy(() => import('./RealEstateLiquidity')),
  'medical-cost-prediction': lazy(() => import('./MedicalCost')),
  'optimizing-donor-outreach': lazy(() => import('./DonorOutreach')),
  'income-inflation-purchasing-power': lazy(() => import('./IncomeInflation')),
  'playstation-disc-sentiment': lazy(() => import('./PsDiscSentiment')),
  'boolean-search-engine': lazy(() => import('./BooleanSearch')),
  'commercial-flights-delays': lazy(() => import('./FlightDelays')),
  'melbourne-housing-segmentation': lazy(() => import('./MelbourneSegmentation')),
  'sms-spam-model-comparison': lazy(() => import('./SmsSpam')),
  'handwritten-digit-recognition': lazy(() => import('./DigitRecognition')),
  'eventia': lazy(() => import('./Eventia')),
  'interactive-saudi-arabia-discovery': lazy(() => import('./KsaDiscovery')),
  'arabic-numeral-ocr-speech': lazy(() => import('./ArabicOcrSpeech')),
};

export default function Article() {
  const { slug } = useParams();
  const Body = slug ? ARTICLES[slug] : undefined;
  if (!Body) return <NotFound />;
  return (
    <Suspense fallback={<div className="wrap" style={{ minHeight: '60vh' }} />}>
      <Body />
    </Suspense>
  );
}
