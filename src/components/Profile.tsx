import { company } from '../data/company';
import SectionHeading from './SectionHeading';
const rows = [
  ['Tên doanh nghiệp', company.name], ['Mã số doanh nghiệp', company.businessId],
  ['Đăng ký lần đầu', company.registeredAt], ['Vốn điều lệ', company.charterCapital],
  ['Đại diện pháp luật', `${company.legalRepresentative} — ${company.representativeTitle}`],
  ['Cơ quan thuế quản lý', company.taxAuthority],
];
export default function Profile() {
  return <section id="profile" className="section-shell profile-section"><div className="container split-layout">
    <div><SectionHeading index="03" label="Hồ sơ doanh nghiệp" title="THÔNG TIN" accent="PHÁP LÝ." /><p className="section-intro">Thông tin đăng ký doanh nghiệp của Công ty TNHH DV&XD Kiến Hoa.</p></div>
    <dl className="profile-table">{rows.map(([label, value]) => <div className="profile-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </div></section>;
}
