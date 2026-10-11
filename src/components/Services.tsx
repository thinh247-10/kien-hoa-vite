import { ArrowUpRight, Blocks, Building2, Ruler } from 'lucide-react';
import { company } from '../data/company';
import SectionHeading from './SectionHeading';
const icons = [Building2, Ruler, Blocks];
export default function Services() {
  return <section id="services" className="section-shell container">
    <div className="section-top"><SectionHeading index="02" label="Lĩnh vực hoạt động" title="DỊCH VỤ &" accent="XÂY DỰNG" /><p className="section-intro">Danh mục dịch vụ chi tiết đang được cập nhật. Liên hệ Kiến Hoa để trao đổi về nhu cầu và phạm vi công việc.</p></div>
    <div className="services-grid">{company.services.map((service, index) => { const Icon = icons[index % icons.length]; return <article className="service-card" key={service.title}>
      <div className="service-card-top"><span>0{index + 1} / KIẾN HOA</span><Icon size={28} strokeWidth={1.2} /></div>
      <h3 className="service-title">{service.title}</h3><p>{service.description}</p><a href="#contact" className="service-link">Trao đổi với chúng tôi <ArrowUpRight size={15} /></a>
    </article>; })}</div>
  </section>;
}
