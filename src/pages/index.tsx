import { Header } from '@components/Header';
import { BlobPreview } from '@components/BlobPreview';
import { Controls } from '@components/Controls';
import { Info } from '@components/Info';
import { Footer } from '@components/Footer';

export const Index = () => (
  <>
    <Header />
    <main>
      <BlobPreview />
      <Controls />
      <Info />
      <Footer />
    </main>
  </>
);
