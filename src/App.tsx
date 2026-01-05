import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Cheatsheet from './pages/Cheatsheet/Cheatsheet';
import Patterns from './pages/Patterns/Patterns';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Cheatsheet />} />
          <Route path="patterns" element={<Patterns />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
