import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { company } from '../data/company';
export default function Hero() {
  return <section id="home" className="hero">
    <div className="container cover-content"><p className="cover-kicker">COMPANY PROFILE</p>
      <h1>HỒ SƠ<br />NĂNG LỰC</h1><div className="gold-rule" />
      <p className="cover-company">{company.name}</p>
      <div className="cover-fields">{['Quy hoạch', 'Cảnh quan', 'Kiến trúc', 'Giao thông', 'Hạ tầng kỹ thuật'].map(label => <a href="#activities" key={label}>{label}</a>)}</div>
      <div className="hero-actions"><a href="#gallery" className="btn-primary">Dự án tiêu biểu <ArrowUpRight size={17} /></a><a href="#about" className="btn-secondary">Giới thiệu công ty <ArrowDown size={17} /></a></div>
    </div>
    <div className="cover-bottom"><div className="container"><div><a href={`tel:${company.phone}`}>Hotline: {company.phoneDisplay}</a><p><a href="mailto:Kienhoacons@gmail.com">Kienhoacons@gmail.com</a> · kienhoacons.com.vn</p></div><span>2026</span></div></div>
  </section>;
}
