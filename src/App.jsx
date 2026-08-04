import { HashRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Category from "./pages/Category";
import Album from "./pages/Album";

import LanguageProvider from "./context/LanguageContext";

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>

        <ScrollToTop />

        <Header />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/category/:catId"
            element={<Category />}
          />

          <Route
            path="/album/:catId/:albumName"
            element={<Album />}
          />
        </Routes>

      </HashRouter>
    </LanguageProvider>
  );
}