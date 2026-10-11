import { ArrowDown, ArrowUpRight, Phone } from 'lucide-react';
import { company } from '../data/company';
import ImageFrame from './ImageFrame';
function Architecture() {
  return <svg className="architecture" viewBox="0 0 560 580" role="img" aria-label="Minh họa kiến trúc bằng hình khối với bảng màu xanh, cam đất và đỏ đậm">
    <defs><pattern id="architect-lines" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M 22 0 L 0 0 0 22" fill="none" stroke="#283022" strokeOpacity=".1" strokeWidth="1" /></pattern></defs>
    <path fill="url(#architect-lines)" d="M0 0h560v580H0z" />
    <circle cx="310" cy="165" r="95" fill="#E58E61" />
    <path d="M0 475 560 320v260H0Z" fill="#BBDEA4" />
    <path d="m330 216 119 63v216l-119-62Z" fill="#A20409" />
    <path d="M152 490V264a89 89 0 0 1 178 0v226Z" fill="#E58E61" stroke="#A20409" strokeWidth="1.5" />
    <path d="M187 490V269a54 54 0 0 1 108 0v221Z" fill="#A20409" />
    <path d="M214 490V287a32 32 0 0 1 64 0v203Z" fill="#9BBA74" />
    <path d="m214 490 64-58V284a32 32 0 0 0-64 0Z" fill="#BBDEA4" />
    <path d="M91 350h78v140H91Z" fill="#9BBA74" stroke="#A20409" strokeWidth="1.5" />
    <path d="m91 350 36-25h42v25Z" fill="#BBDEA4" stroke="#A20409" strokeWidth="1.5" />
    <path d="M336 385h143v105H336Z" fill="#E58E61" stroke="#A20409" strokeWidth="1.5" />
    <path d="m336 385 36-27h143l-36 27Z" fill="#BBDEA4" stroke="#A20409" strokeWidth="1.5" />
    <path d="m479 385 36-27v104l-36 28Z" fill="#9BBA74" stroke="#A20409" strokeWidth="1.5" />
    <path d="M350 401h115M350 418h115M350 435h115M350 452h115M350 469h115M50 490h482" fill="none" stroke="#A20409" strokeWidth="1.5" />
    <path d="M241 120v-17m-9 8h18M61 257v-17m-9 8h18M480 188v-17m-9 8h18" stroke="#A20409" strokeWidth="1.5" />
    <circle cx="73" cy="430" r="19" fill="#A20409" /><path d="M73 443v47" stroke="#A20409" strokeWidth="2" />
  </svg>;
}
export default function Hero() {
  return <section id="home" className="hero container">
    <div className="hero-topline"><p className="eyebrow">Dịch vụ & xây dựng</p><span className="location-label"><span className="status-dot" /> Tây Ninh, Việt Nam</span></div>
    <div className="hero-layout">
      <div>
        <h1 className="hero-title">KIẾN<span>HOA.</span></h1>
        <p className="hero-tagline">Kiến tạo không gian.<br />Đồng hành cùng bạn.</p>
        <p className="hero-description">{company.name}<br />Kết nối với Kiến Hoa để trao đổi nhu cầu về dịch vụ và xây dựng của bạn.</p>
        <div className="hero-actions"><a href="#about" className="btn-primary">Khám phá Kiến Hoa <ArrowUpRight size={17} /></a><a href={`tel:${company.phone}`} className="btn-secondary"><Phone size={15} /> Liên hệ</a></div>
      </div>
      <div className="hero-art">
        {company.heroImage ? <ImageFrame src={company.heroImage} alt="Công trình Kiến Hoa" label="Kiến Hoa" /> : <Architecture />}
        <div className="art-seal" aria-hidden="true"><span>KIẾN HOA</span><b>KH</b><span>EST. 2025</span></div>
        <div className="art-caption"><span>{company.heroImage ? 'KIẾN HOA / CÔNG TRÌNH' : 'HÌNH KHỐI / KIẾN TRÚC'}</span><span>{company.heroImage ? '01' : 'MINH HỌA'}</span></div>
      </div>
    </div>
    <div className="hero-bottom"><span>Từ ý tưởng đến những không gian</span><a href="#about">Tìm hiểu thêm <ArrowDown size={14} /></a></div>
  </section>;
}
