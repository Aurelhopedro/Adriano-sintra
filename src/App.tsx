import { Routes, Route } from 'react-router';
import Home from './pages/Home';
import OfflineBanner from './components/OfflineBanner';

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <OfflineBanner />
    </>
  );
}
