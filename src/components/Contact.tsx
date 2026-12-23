import { ArrowUpRight } from 'lucide-react';
import { company } from '../data/company';
export default function Contact() {
  return <section id="contact" className="section-shell contact-section"><div className="container split-layout">
    <div><p className="section-kicker">05 / Liên hệ</p><h2 className="contact-heading">Cảm ơn Quý khách hàng<br />và Đối tác!</h2></div>
    <div><p className="contact-note">Kết nối trực tiếp với Kiến Hoa</p><a className="contact-phone" href={`tel:${company.phone}`}>{company.phoneDisplay}<ArrowUpRight size={34} strokeWidth={1.4} /></a>
      <dl><div className="contact-detail"><dt>Email</dt><dd><a href="mailto:Kienhoacons@gmail.com">Kienhoacons@gmail.com</a></dd></div><div className="contact-detail"><dt>Địa chỉ</dt><dd>{company.address}</dd></div><div className="contact-detail"><dt>Doanh nghiệp</dt><dd>{company.name}<br />Mã số: {company.businessId}</dd></div></dl>
    </div>
  </div></section>;
}
