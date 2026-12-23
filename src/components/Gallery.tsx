import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { company } from '../data/company';
import SectionHeading from './SectionHeading';
export default function Gallery() {
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const images = company.gallery.filter(image => category === 'all' || image.category === category);
  const current = images[selected];
  useEffect(() => {
    const modal = dialog.current;
    if (!modal) return;
    const unlock = () => { document.body.style.overflow = ''; };
    modal.addEventListener('close', unlock);
    return () => { modal.removeEventListener('close', unlock); unlock(); };
  }, []);
  const open = (index: number) => { setSelected(index); dialog.current?.showModal(); document.body.style.overflow = 'hidden'; };
  const move = (direction: number) => setSelected(index => (index + direction + images.length) % images.length);
  return <section id="gallery" className="section-shell container">
    <div className="section-top"><SectionHeading index="03" label="Dự án" title="Dự án tiêu biểu" /><p className="section-intro">Một số công trình điển hình trong các lĩnh vực công nghiệp, dân dụng, nội thất, giao thông, hạ tầng kỹ thuật và cảnh quan.</p></div>
    <div className="project-filters" role="group" aria-label="Lọc lĩnh vực thiết kế">
      {[{ id: 'all', title: 'Tất cả' }, ...company.projectCategories].map(item => <button key={item.id} aria-pressed={category === item.id} onClick={() => { setCategory(item.id); setSelected(0); }}>{item.title}<span>{item.id === 'all' ? company.gallery.length : company.gallery.filter(image => image.category === item.id).length}</span></button>)}
    </div>
    <div className="project-grid">{images.map((image, index) => <figure className="project-item" key={image.src}>
      <button className="project-image" onClick={() => open(index)} aria-label={`Xem hồ sơ dự án: ${image.alt}`}><img src={image.src} alt={image.alt} loading="lazy" width={image.width} height={image.height} /><span className="project-expand"><ArrowUpRight size={21} /></span></button>
      <figcaption><div><span className="project-type">{image.categoryLabel}</span><h3>{image.label}</h3></div><span className="project-number">{String(index + 1).padStart(2, '0')}</span></figcaption>
    </figure>)}</div>
    <dialog ref={dialog} className="project-dialog" aria-label="Xem ảnh thiết kế" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={event => { if (event.key === 'ArrowLeft') move(-1); if (event.key === 'ArrowRight') move(1); }}>
      <button className="dialog-close" onClick={() => dialog.current?.close()} aria-label="Đóng ảnh"><X /></button>
      {current && <><img src={current.detail} alt={current.alt} /><div className="dialog-controls"><button onClick={() => move(-1)} aria-label="Ảnh trước"><ChevronLeft /></button><p aria-live="polite">{current.label} · {selected + 1}/{images.length}</p><button onClick={() => move(1)} aria-label="Ảnh tiếp theo"><ChevronRight /></button></div></>}
    </dialog>
  </section>;
}
