import { company } from '../data/company';
import SectionHeading from './SectionHeading';
export default function About() {
  const info = [['Tên công ty', company.name], ['Tên viết tắt', 'CÔNG TY TNHH DV&XD KIẾN HOA'], ['Mã số thuế', company.businessId], ['Trụ sở chính', company.address], ['Người đại diện', 'Bà Nguyễn Cẩm Hồng – Giám đốc'], ['Vốn điều lệ', '5.000.000.000 đồng'], ['Hotline', company.phoneDisplay], ['Email', 'Kienhoacons@gmail.com'], ['Website', 'kienhoacons.com.vn']];
  return <section id="about" className="section-shell container">
    <SectionHeading index="01" label="Giới thiệu" title="Giới thiệu công ty" />
    <div className="about-layout"><div className="letter"><h3>Thư ngỏ</h3><p><strong>Kính gửi: Quý Khách hàng, Quý Chủ đầu tư và Đối tác</strong></p><p>Lời đầu tiên, Công ty TNHH Dịch vụ & Xây dựng Kiến Hoa xin gửi đến Quý vị lời chào trân trọng và lời cảm ơn chân thành vì đã quan tâm đến hồ sơ năng lực của chúng tôi.</p><p>Kiến Hoa hoạt động trong lĩnh vực tư vấn, thiết kế quy hoạch, cảnh quan, kiến trúc, giao thông và hạ tầng kỹ thuật. Chúng tôi theo đuổi những giải pháp hài hòa giữa công năng, thẩm mỹ và môi trường sống, giúp mỗi công trình phát huy giá trị lâu dài cho chủ đầu tư và cộng đồng.</p><p>Với tinh thần làm việc tận tâm và tuân thủ quy chuẩn, tiêu chuẩn hiện hành, Kiến Hoa cam kết mang đến sản phẩm tư vấn đúng tiến độ, chính xác về kỹ thuật và tối ưu về chi phí.</p><p>Chúng tôi mong muốn được đồng hành cùng Quý vị trong các dự án sắp tới và rất hân hạnh được đón nhận sự hợp tác, góp ý của Quý vị.</p><p>Trân trọng!</p><p className="signature">GIÁM ĐỐC<br /><strong>NGUYỄN CẨM HỒNG</strong></p></div>
    <dl className="company-table">{info.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
    <p className="section-kicker values-label">Giá trị cốt lõi</p><div className="values-grid">{[['Chuyên nghiệp','Làm đúng quy trình, đúng quy chuẩn'],['Sáng tạo','Giải pháp riêng cho từng địa điểm'],['Trách nhiệm','Cam kết tiến độ và chất lượng'],['Bền vững','Tôn trọng môi trường và cộng đồng']].map(([title,text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
  </section>;
}
