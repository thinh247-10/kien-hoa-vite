import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Profile from './components/Profile';
import Gallery from './components/Gallery';
import Identity from './components/Identity';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return <div className="site-shell"><Navbar /><main><Hero /><About /><Services /><Profile /><Gallery /><Identity /><Contact /></main><Footer /></div>;
}
