import { ArrowUp } from 'lucide-react';
export default function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><a href="#home" className="footer-brand">KIẾN HOA.</a><span className="footer-copyright">© {new Date().getFullYear()} Kiến Hoa · Dịch vụ & Xây dựng</span><a href="#home" className="footer-top">Về đầu trang <ArrowUp size={14} /></a></div></footer>;
}
