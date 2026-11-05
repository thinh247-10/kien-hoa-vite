import { ArrowUpRight, Menu, X } from 'lucide-react';
import { company } from '../data/company';
import { useEffect, useRef, useState } from 'react';
const links = [['about', 'Giới thiệu'], ['services', 'Lĩnh vực'], ['profile', 'Hồ sơ'], ['gallery', 'Hình ảnh'], ['contact', 'Liên hệ']] as const;
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = ['home', ...links.map(([id]) => id)].map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-20% 0px -60%' });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); } };
    const resize = () => { if (window.innerWidth >= 768) setOpen(false); };
    document.addEventListener('keydown', escape);
    window.addEventListener('resize', resize);
    return () => { document.removeEventListener('keydown', escape); window.removeEventListener('resize', resize); };
  }, [open]);
  return <header className="site-header">
    <nav className="container nav-inner" aria-label="Điều hướng chính">
      <a href="#home" className="brand" onClick={() => setOpen(false)} aria-label="Kiến Hoa — Trang chủ">
        <img className="brand-logo" src={company.logoImage} alt="" width="48" height="48" />
        <span><span className="brand-name">KIẾN HOA</span><span className="brand-subtitle">DỊCH VỤ & XÂY DỰNG</span></span>
      </a>
      <button ref={toggle} className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Đóng menu' : 'Mở menu'} aria-expanded={open} aria-controls="main-navigation">{open ? <X /> : <Menu />}</button>
      <div id="main-navigation" className={`nav-links ${open ? 'is-open' : ''}`}>
        {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined} className={`nav-link ${active === id ? 'active' : ''}`}>{label}</a>)}
      </div>
      <a href="#contact" className="nav-contact">Kết nối với chúng tôi <ArrowUpRight size={15} /></a>
    </nav>
  </header>;
}
