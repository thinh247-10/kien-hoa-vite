import { Building2, Trees, Landmark, Route, UtilityPole } from 'lucide-react';
import SectionHeading from './SectionHeading';
const fields = [
  ['Quy hoạch','Lập quy hoạch chung, quy hoạch phân khu, quy hoạch chi tiết 1/2000, 1/500; quy hoạch khu dân cư, khu đô thị, cụm công nghiệp; điều chỉnh quy hoạch.'],
  ['Cảnh quan','Thiết kế cảnh quan công viên, quảng trường, khu dân cư, khu du lịch; sân vườn biệt thự, resort; hệ thống cây xanh đô thị.'],
  ['Kiến trúc','Thiết kế kiến trúc công trình dân dụng, công cộng, nhà ở, văn phòng; hồ sơ xin phép xây dựng; thiết kế cơ sở, thiết kế bản vẽ thi công.'],
  ['Giao thông','Thiết kế đường đô thị, đường giao thông nông thôn, nút giao, bãi đỗ xe; tổ chức giao thông, hệ thống biển báo, vạch sơn.'],
  ['Hạ tầng kỹ thuật','San nền, thoát nước mưa, thoát nước thải, cấp nước, cấp điện – chiếu sáng, thông tin liên lạc; tính toán khối lượng và dự toán công trình.'],
];
const icons = [Landmark,Trees,Building2,Route,UtilityPole];
const steps = [['Tiếp nhận','Làm rõ nhu cầu, phạm vi và pháp lý dự án'],['Khảo sát','Thu thập hiện trạng, địa hình, số liệu'],['Phương án','Đề xuất, so sánh và thống nhất giải pháp'],['Hồ sơ','Hoàn thiện bản vẽ, thuyết minh, dự toán'],['Đồng hành','Hỗ trợ thẩm định, giám sát tác giả']];
export default function Services() {
  return <section id="activities" className="section-shell container"><SectionHeading index="04" label="Hoạt động" title="Lĩnh vực hoạt động" /><p className="section-intro">Kiến Hoa cung cấp dịch vụ tư vấn trọn gói từ lập quy hoạch, thiết kế đến hồ sơ kỹ thuật, theo 5 nhóm lĩnh vực chính.</p><div className="field-list">{fields.map(([title,description],i) => { const Icon=icons[i]; return <article key={title}><span className="field-icon"><Icon size={25} strokeWidth={1.4} /></span><div><h3>0{i+1} · {title}</h3><p>{description}</p></div></article>; })}</div><p className="section-kicker values-label">Quy trình làm việc</p><div className="process-grid">{steps.map(([title,description],i) => <article key={title}><span>{i+1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>;
}
