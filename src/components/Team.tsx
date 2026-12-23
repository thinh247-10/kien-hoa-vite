import SectionHeading from './SectionHeading';
const people = [
  { name: 'Nguyễn Cẩm Hồng', role: 'Kiến trúc sư (Kiến trúc cảnh quan)', image: 13, director: true, skills: ['Thiết kế quy hoạch xây dựng', 'Hành nghề kiến trúc (công trình, quy hoạch, cảnh quan, nội thất)', 'Chứng chỉ đấu thầu – Lựa chọn nhà thầu'] },
  { name: 'Trần Anh Tuấn', role: 'Kỹ sư Xây dựng dân dụng & công nghiệp', image: 12, skills: ['Thiết kế kết cấu công trình DD&CN', 'Giám sát công trình DD&CN', 'Định giá xây dựng'] },
  { name: 'Nguyễn Trường Sơn', role: 'Kỹ sư Xây dựng cầu đường', image: 9, skills: ['Thiết kế xây dựng công trình giao thông đường bộ', 'Giám sát thi công công trình giao thông cầu, đường bộ'] },
  { name: 'Trần Quốc Nghiệp', role: 'Kỹ sư Công nghệ kỹ thuật xây dựng', image: 10, skills: ['Thiết kế xây dựng công trình – kết cấu công trình'] },
  { name: 'Nguyễn Huy Thanh', role: 'Kỹ sư Công nghệ kỹ thuật điện, điện tử', image: 11, skills: ['Thiết kế cơ – điện công trình dân dụng, công nghiệp'] },
];
export default function Team() {
  return <section id="team" className="section-shell soft-section"><div className="container"><div className="section-top"><SectionHeading index="02" label="Nhân sự" title="Nhân sự chủ chốt" /><p className="section-intro">Chứng chỉ hành nghề hoạt động xây dựng</p></div><div className="team-list">{people.map(person => <article className="team-card" key={person.name}><img src={`/images/reference/image${person.image}.webp`} alt={person.name} width="90" height="112" loading="lazy" /><div><h3>{person.name}</h3><p>{person.role}</p>{person.director && <span className="role-badge">Giám đốc</span>}</div><ul>{person.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}</div></div></section>;
}
