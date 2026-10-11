import { Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';
type Props = { src?: string; alt: string; label: string; className?: string };
export default function ImageFrame({ src, alt, label, className = '' }: Props) {
  const [failedSrc, setFailedSrc] = useState<string>();
  return <div className={`image-frame ${className}`}>
    {src && failedSrc !== src ? <img src={src} alt={alt} loading="lazy" onError={() => setFailedSrc(src)} /> :
      <div className="image-placeholder" role="img" aria-label={`${label} — hình minh họa, ảnh thực tế đang cập nhật`}>
        <div className="placeholder-building" aria-hidden="true" /><span className="placeholder-label"><ImageIcon size={14} /> Hình minh họa</span>
      </div>}
  </div>;
}
