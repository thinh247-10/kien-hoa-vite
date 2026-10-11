import { company } from '../data/company';
import ImageFrame from './ImageFrame';
import SectionHeading from './SectionHeading';
export default function Gallery() {
  return <section id="gallery" className="section-shell container">
    <div className="section-top"><SectionHeading index="04" label="Hình ảnh" title="GÓC NHÌN" accent="KIẾN HOA." /><p className="section-intro">Không gian dành cho hình ảnh công trình và hoạt động của Kiến Hoa. Ảnh thực tế sẽ được cập nhật tại đây.</p></div>
    <div className="gallery-grid">{company.gallery.map(image => <figure className="gallery-item" key={image.label}><ImageFrame src={image.src} alt={image.alt} label={image.label} /><figcaption className="gallery-caption"><b>{image.label}</b><span>{image.src ? 'Kiến Hoa' : 'Ảnh thực tế đang cập nhật'}</span></figcaption></figure>)}</div>
  </section>;
}
