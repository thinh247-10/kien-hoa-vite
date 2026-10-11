import { company } from '../data/company';
import SectionHeading from './SectionHeading';
export default function About() {
  return <section id="about" className="section-shell about-section"><div className="container split-layout">
    <SectionHeading index="01" label="Về chúng tôi" title="MỘT KHỞI ĐẦU." accent="NHIỀU DẤU ẤN." />
    <div><p className="about-copy">{company.name} được đăng ký doanh nghiệp lần đầu ngày <strong>{company.registeredAt}</strong>, đặt trụ sở tại Tây Ninh.</p>
      <p className="about-detail">Trụ sở chính tại {company.address}. Vốn điều lệ theo giấy chứng nhận đăng ký doanh nghiệp là 5 tỷ đồng.</p>
      <div className="stats">{[['2025', 'Năm đăng ký'], ['5 TỶ', 'Vốn điều lệ'], ['2 TV', 'Thành viên góp vốn']].map(([value, label]) => <div className="stat" key={label}><b>{value}</b><span>{label}</span></div>)}</div>
    </div>
  </div></section>;
}
