// Hình minh họa SVG. Màu lấy từ cơ sở dữ liệu nên luôn qua hex() trước khi ghép vào SVG.
const svg = (s: string, box = '0 0 300 300') => `<svg viewBox="${box}" aria-hidden="true">${s}</svg>`;
const shuttle = (a = '#fff', b = '#2c9a57') => {
  let f=''; for(let i=-3;i<=3;i++) f+=`<path d="M150 205L${150+i*26-15} 84Q${150+i*26} 58 ${150+i*26+15} 84Z" fill="${i%2?'#e6ebee':a}" stroke="#b9c3c9" stroke-width="1.5"/><path d="M150 205L${150+i*26} 74" stroke="#c3ccd1" stroke-width="2"/>`;
  return svg(`<g transform="rotate(28 150 150)">${f}<path d="M104 128Q150 142 196 128M120 160Q150 170 180 160" fill="none" stroke="#8b979e" stroke-width="3"/><path d="M122 200h56v12a28 30 0 0 1-56 0z" fill="#f6ead6"/><path d="M158 200h20v12a28 30 0 0 1-24 29q10-16 4-41z" fill="#d9c6a5"/><path d="M121 194h58v13h-58z" fill="${b}"/></g>`);
};
const ART: Record<string, (a: string, b: string) => string> = {
  shuttle,
  racket(a,b){
    let s=''; const rx=50,ry=66;
    for(let x=-44;x<=44;x+=8){const h=ry*Math.sqrt(1-(x/rx)**2);s+=`M${x} ${-h}V${h}`}
    for(let y=-60;y<=60;y+=8){const w=rx*Math.sqrt(1-(y/ry)**2);s+=`M${-w} ${y}H${w}`}
    return svg(`<g transform="translate(205 90) rotate(38)"><ellipse rx="${rx}" ry="${ry}" fill="#ffffff40"/><path d="${s}" stroke="#fff" stroke-width="1.6"/><path d="${s}" stroke="#7d736d" stroke-width=".6"/>
<ellipse rx="54" ry="70" fill="none" stroke="${a}" stroke-width="9"/><path d="M-54 0A54 70 0 0 1 0-70" fill="none" stroke="${b}" stroke-width="9"/><path d="M-51-3A51 67 0 0 1 0-67" fill="none" stroke="#ffffff80" stroke-width="2"/>
<path d="M-15 65Q0 76 15 65L4 90h-8z" fill="${a}"/><path d="M-3.500 86h7v72h-7z" fill="${a}"/><path d="M-3.500 86h2.500v72h-2.500z" fill="#ffffff70"/><path d="M-3.500 104h7v22h-7z" fill="${b}"/>
<path d="M-4 156h8l5 14H-9z" fill="#25211f"/><rect x="-9" y="168" width="18" height="66" rx="4" fill="${b}"/><path d="M-9 180l18-8M-9 194l18-8M-9 208l18-8M-9 222l18-8" stroke="#0004" stroke-width="2"/><rect x="-10" y="229" width="20" height="8" rx="3" fill="#25211f"/></g>`);
  },
  shoe(a,b){
    return svg(`<ellipse cx="154" cy="238" rx="118" ry="9" fill="#0002"/><path d="M134 120L150 96q12-4 18 6l42 58z" fill="${b}"/><path d="M50 118Q92 92 138 118Q120 142 92 134Z" fill="#2a2422"/>
<path d="M50 118C62 126 74 140 98 138C116 137 128 130 138 116L202 158C228 168 262 170 266 204H46C38 172 56 150 50 118Z" fill="${a}" stroke="#0002" stroke-width="1.500"/>
<path d="M50 118C62 126 70 134 80 137C94 160 92 184 88 204H46C38 172 56 150 50 118Z" fill="${b}"/><path d="M222 165C246 170 264 176 266 204H208Q206 180 222 165Z" fill="#0000001c"/>
<path d="M112 204L142 134L158 144L138 204ZM150 204L170 152L184 160L174 204Z" fill="${b}"/>
<path d="M142 124l20-13M156 133l20-13M170 142l20-13M184 151l18-11" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M142 124l20-13M156 133l20-13M170 142l20-13M184 151l18-11" stroke="#0003" stroke-width="1"/>
<path d="M42 200Q150 212 268 200Q274 224 252 224H60Q38 224 42 200Z" fill="#fff" stroke="#0002" stroke-width="1.500"/><path d="M60 213h60" stroke="${b}" stroke-width="5" stroke-linecap="round"/><path d="M50 222H262Q256 235 238 235H72Q54 235 50 222Z" fill="#b8733a"/>`);
  },
  bag(a,b){
    return svg(`<ellipse cx="150" cy="262" rx="88" ry="9" fill="#0002"/><path d="M196 34l14 4-22 70-14-4z" fill="#25211f"/><path d="M203 34l7 4-22 70-7-2z" fill="#0005"/><path d="M126 62V46q0-14 24-14t24 14v16" fill="none" stroke="#25211f" stroke-width="9"/>
<path d="M66 170h22v76H76q-16 0-16-20zM234 170h-22v76h12q16 0 16-20z" fill="${b}" stroke="#0002"/><path d="M78 116q0-62 72-62t72 62v118q0 26-26 26h-92q-26 0-26-26z" fill="${a}" stroke="#0002" stroke-width="1.500"/><path d="M186 63q36 12 36 53v118q0 26-26 26h-22q18-90 12-197z" fill="#0000001f"/>
<path d="M94 128q0-54 56-54t56 54" fill="none" stroke="#0005" stroke-width="3"/><rect x="94" y="158" width="112" height="84" rx="16" fill="${b}"/><path d="M106 176h88" stroke="#0005" stroke-width="3"/><path d="M190 176v16" stroke="#f2c94c" stroke-width="5" stroke-linecap="round"/><path d="M132 112h36l-9 26h-18z" fill="${b}"/>`);
  },
  shirt(a,b){
    return svg(`<path d="M112 56L58 82L36 142L76 156L84 134V250H216V134L224 156L264 142L242 82L188 56Q150 84 112 56Z" fill="${a}" stroke="#0002" stroke-width="1.500"/><path d="M190 58L242 82L264 142L224 156L216 134V250H176Q206 160 190 58Z" fill="#0000001c"/><path d="M112 56Q150 84 188 56L180 50Q150 70 120 50Z" fill="${b}" stroke="#0003"/><path d="M84 150L216 196V218L84 172ZM42 126L82 140L79 149L38 136ZM258 126L218 140L221 149L262 136Z" fill="${b}"/>`);
  },
  grip(a,b){
    return svg(`<ellipse cx="146" cy="236" rx="90" ry="9" fill="#0002"/><path d="M146 226H262v-24H190z" fill="${b}"/><circle cx="146" cy="148" r="80" fill="${a}" stroke="#0002"/><path d="M146 68a80 80 0 0 1 0 160q50-70 0-160z" fill="#0000001a"/>${[66,54,42].map(r=>`<circle cx="146" cy="148" r="${r}" fill="none" stroke="${b}" stroke-width="2.500"/>`).join('')}<circle cx="146" cy="148" r="30" fill="#fff" stroke="${b}" stroke-width="4"/>`);
  }
};

export const ART_KEYS = Object.keys(ART);
const hex = (c: string) => (/^#[0-9a-f]{3,8}$/i.test(c) ? c : '#cccccc');
export const drawArt = (key: string, a: string, b: string) => (Object.hasOwn(ART, key) ? ART[key] : ART.racket)(hex(a), hex(b));
export const COURT = `<svg viewBox="0 0 640 400"><path fill="#101a30" d="M0 0h640v400H0z"/><path d="M150 0h70l120 400H-60zM430 0h60l210 400H300z" fill="#fff" opacity=".07"/><path d="M160 150H480L620 390H20Z" fill="#48659a"/><path d="M160 150H480L620 390H20ZM186 150L68 390M454 150L572 390M320 150V200M320 290V390M128 205H512M76 294H564" fill="none" stroke="#fff" stroke-width="4"/>
<path d="M62 150h516v66H62z" fill="#fff" opacity=".16"/><path d="${Array.from({length:43},(_,i)=>`M${62+i*12} 150v66`).join('')}M62 161h516M62 172h516M62 183h516M62 194h516M62 205h516" stroke="#fff" opacity=".4"/><path d="M60 144h520v10H60z" fill="#fff"/><path d="M54 138h9v156h-9zM577 138h9v156h-9z" fill="#f7853d"/><path d="M140 330Q300-60 470 84" fill="none" stroke="#f7853d" stroke-width="4" stroke-dasharray="3 13" stroke-linecap="round"/>
<g transform="translate(425 30) scale(.4)">${shuttle('#fff','#c4122f').replace(/<\/?svg[^>]*>/g,'')}</g></svg>`;
