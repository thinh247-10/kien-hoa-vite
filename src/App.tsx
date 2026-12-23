import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Profile from './components/Profile';
import Gallery from './components/Gallery';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return <div className="site-shell"><Navbar /><main><Hero /><About /><Team /><Gallery /><Services /><Profile /><Contact /></main><Footer /></div>;
}
