/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Ancestors from './pages/Ancestors';
import Descendants from './pages/Descendants';
import Extras from './pages/Extras';
import Guide from './pages/Guide';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ancestors" element={<Ancestors />} />
          <Route path="descendants" element={<Descendants />} />
          <Route path="extras" element={<Extras />} />
          <Route path="guide" element={<Guide />} />
        </Route>
      </Routes>
    </Router>
  );
}
