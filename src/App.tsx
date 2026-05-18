/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { Services } from './pages/Services';
import { Science } from './pages/Science';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';
import { Blog } from './pages/Blog';
import { RoofRejuvenation } from './pages/RoofRejuvenation';
import { ResidentialRoofing } from './pages/ResidentialRoofing';
import { FlatRoofing } from './pages/FlatRoofing';
import { ConcreteSealing } from './pages/ConcreteSealing';
import { WoodSealing } from './pages/WoodSealing';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/roof-rejuvenation" element={<RoofRejuvenation />} />
        <Route path="/services/residential" element={<ResidentialRoofing />} />
        <Route path="/services/flat" element={<FlatRoofing />} />
        <Route path="/services/concrete" element={<ConcreteSealing />} />
        <Route path="/services/wood" element={<WoodSealing />} />
        <Route path="/science" element={<Science />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Layout>
  );
}

