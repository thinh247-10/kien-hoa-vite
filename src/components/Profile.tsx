import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, FileText, Minus, Plus } from 'lucide-react';
import { company } from '../data/company';
import pages from '../data/profilePages.json';
import SectionHeading from './SectionHeading';
export default function Profile() {
  const [opened, setOpened] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(100);
  const viewer = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const page = pages[pageIndex];
  const open = () => { setOpened(true); requestAnimationFrame(() => { viewer.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); viewer.current?.focus({ preventScroll: true }); }); };
  const changePage = (index: number) => { setPageIndex(Math.max(0, Math.min(pages.length - 1, index))); viewport.current?.scrollTo(0, 0); };
  return <section id="profile" className="section-shell profile-section">
    <div className="container profile-layout">
      <button type="button" className="profile-cover" onClick={open} aria-label="Xem hồ sơ năng lực trên trang" aria-controls="profile-reader" aria-expanded={opened}><img src="/images/brand/ho-so-nang-luc-cover.webp" alt="Bìa hồ sơ năng lực Công ty Kiến Hoa" loading="lazy" /><span><FileText size={16} /> Hồ sơ năng lực <ArrowUpRight size={18} /></span></button>
      <div><SectionHeading index="03" label="Hồ sơ năng lực" title="HIỂU VỀ KIẾN HOA." accent="TIN TƯỞNG ĐỒNG HÀNH." /><p className="section-intro">Tìm hiểu doanh nghiệp, lĩnh vực hoạt động và năng lực của Kiến Hoa qua hồ sơ giới thiệu đầy đủ.</p>
        <div className="profile-actions"><button type="button" className="btn-primary" onClick={open} aria-controls="profile-reader" aria-expanded={opened}>Xem hồ sơ trực tuyến <ArrowUpRight size={17} /></button></div>
        <dl className="profile-table">{[['Doanh nghiệp', company.name], ['Mã số doanh nghiệp', company.businessId], ['Đại diện pháp luật', company.legalRepresentative], ['Vốn điều lệ', company.charterCapital]].map(([label, value]) => <div className="profile-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </div>
    <div id="profile-reader" ref={viewer} className="container profile-reader" hidden={!opened} tabIndex={-1} role="region" aria-label="Trình xem hồ sơ năng lực">
      {opened && <><div className="reader-toolbar">
        <div className="reader-pagination"><button onClick={() => changePage(pageIndex - 1)} disabled={pageIndex === 0} aria-label="Trang trước"><ChevronLeft size={20} /></button><label>Trang <select value={pageIndex} onChange={event => changePage(Number(event.target.value))} aria-label="Chọn trang hồ sơ">{pages.map((_, index) => <option key={index} value={index}>{index + 1}</option>)}</select> / {pages.length}</label><button onClick={() => changePage(pageIndex + 1)} disabled={pageIndex === pages.length - 1} aria-label="Trang tiếp theo"><ChevronRight size={20} /></button></div>
        <div className="reader-zoom"><button onClick={() => setZoom(value => Math.max(100, value - 25))} disabled={zoom === 100} aria-label="Thu nhỏ"><Minus size={18} /></button><span aria-live="polite">{zoom}%</span><button onClick={() => setZoom(value => Math.min(250, value + 25))} disabled={zoom === 250} aria-label="Phóng to"><Plus size={18} /></button></div>
      </div><p className="reader-status" aria-live="polite">Hồ sơ năng lực Kiến Hoa · Trang {pageIndex + 1} / {pages.length}</p><div ref={viewport} className="reader-viewport" tabIndex={0} aria-label="Nội dung trang hồ sơ, có thể cuộn khi phóng to"><img key={page.src} src={page.src} alt={`Hồ sơ năng lực Kiến Hoa — trang ${pageIndex + 1}`} width={page.width} height={page.height} style={{ width: `${zoom}%` }} draggable={false} /></div></>}
    </div>
  </section>;
}
