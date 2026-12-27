import { ImageResponse } from 'next/og';
import { site } from '@/data/site';

export const alt = `${site.name}, full-stack developer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const rows = ['function story() {', `  const me = "${site.name}"`, '  goodminton.start()', '  join("1337")', '  build(webserv)', '  build(ft_transcendence)'];

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#141517', color: '#e9e9e6', fontSize: 46 }}>
        {rows.map((r, i) => (
          <div key={r} style={{ display: 'flex', padding: '10px 60px', whiteSpace: 'pre', ...(i === 1 && { background: '#ffe88a', color: '#17181a' }) }}>
            <span style={{ width: 80, opacity: 0.6 }}>{i + 1}</span>
            {r}
          </div>
        ))}
        <div style={{ display: 'flex', padding: '40px 60px 0', fontSize: 34, opacity: 0.8 }}>Full-stack developer, ilorez.dev</div>
      </div>
    ),
    size
  );
}
