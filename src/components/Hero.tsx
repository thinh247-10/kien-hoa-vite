import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { company } from '../data/company';
export default function Hero() {
  return <section id="home" className="hero container">
    <div className="hero-topline"><p className="eyebrow">Kiến trúc · Nội thất · Cảnh quan</p><span className="location-label"><span className="status-dot" /> Tây Ninh, Việt Nam</span></div>
    <div className="hero-layout"><div>
      <p className="section-kicker">Công ty TNHH DV&XD Kiến Hoa</p>
      <h1 className="hero-title">KIẾN TẠO<br /><span>GIÁ TRỊ.</span></h1>
      <p className="hero-tagline">Từ ý tưởng đến không gian sống.</p>
      <p className="hero-description">Thiết kế công trình dân dụng, nội thất và cảnh quan. Khám phá những không gian được Kiến Hoa gửi gắm tâm huyết trong từng đường nét.</p>
      <div className="hero-actions"><a href="#gallery" className="btn-primary">Khám phá dự án <ArrowUpRight size={17} /></a><a href="#profile" className="btn-secondary"><FileText size={17} /> Hồ sơ năng lực</a></div>
    </div><div className="hero-visual"><img className="hero-photo" src={company.heroImage} alt="Phối cảnh thiết kế công trình dân dụng Kiến Hoa" fetchPriority="high" /><div className="hero-photo-caption"><span>KIẾN HOA / THIẾT KẾ CÔNG TRÌNH</span><ArrowUpRight size={22} /></div><div className="hero-vertical-label">ARCHITECTURE & CONSTRUCTION</div></div></div>
    <div className="hero-bottom"><span>Kiến trúc hài hòa · Không gian kết nối</span><a href="#about">Tìm hiểu Kiến Hoa <ArrowDown size={14} /></a></div>
  </section>;
}
