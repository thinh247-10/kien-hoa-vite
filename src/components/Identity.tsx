import { company } from '../data/company';
export default function Identity() {
  return <section className="identity-section"><div className="container identity-inner">
    {company.logoImage && <img className="identity-logo" src={company.logoImage} alt="Logo Kiến Hoa" loading="lazy" />}
    <div><p className="section-kicker">05 / Tinh thần Kiến Hoa</p><h2 className="identity-heading">KIẾN TẠO KHÔNG GIAN.<br />KẾT NỐI CON NGƯỜI.</h2></div>
    <p className="identity-detail">Mỗi không gian bắt đầu từ một ý tưởng. Hãy chia sẻ ý tưởng và nhu cầu của bạn với Kiến Hoa.</p>
  </div></section>;
}
