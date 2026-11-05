import { ArrowUpRight, Download, FileText } from 'lucide-react';
import { company } from '../data/company';
import SectionHeading from './SectionHeading';
export default function Profile() {
  return <section id="profile" className="section-shell profile-section"><div className="container profile-layout">
    <a className="profile-cover" href={company.profilePdf} target="_blank" rel="noopener noreferrer" aria-label="Mở hồ sơ năng lực Kiến Hoa PDF trong tab mới"><img src="/images/brand/ho-so-nang-luc-cover.webp" alt="Bìa hồ sơ năng lực Công ty Kiến Hoa" loading="lazy" /><span><FileText size={16} /> Hồ sơ năng lực <ArrowUpRight size={18} /></span></a>
    <div><SectionHeading index="03" label="Hồ sơ năng lực" title="HIỂU VỀ KIẾN HOA." accent="TIN TƯỞNG ĐỒNG HÀNH." /><p className="section-intro">Tìm hiểu doanh nghiệp, lĩnh vực hoạt động và năng lực của Kiến Hoa qua hồ sơ giới thiệu đầy đủ.</p>
      <div className="profile-actions"><a className="btn-primary" href={company.profilePdf} target="_blank" rel="noopener noreferrer">Xem hồ sơ PDF <ArrowUpRight size={17} /></a><a className="btn-secondary" href={company.profilePdf} download="Ho-so-nang-luc-Kien-Hoa.pdf">Tải hồ sơ <Download size={17} /></a></div>
      <dl className="profile-table">{[['Doanh nghiệp', company.name], ['Mã số doanh nghiệp', company.businessId], ['Đại diện pháp luật', company.legalRepresentative], ['Vốn điều lệ', company.charterCapital]].map(([label, value]) => <div className="profile-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  </div></section>;
}
