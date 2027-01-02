'use client';

import { useEffect, useState } from 'react';

const DUREE = 4600; // durée de la cinématique en millisecondes

const CSS = `
.intro{ position:fixed; inset:0; z-index:100; background:#0b2540; display:flex; align-items:center; justify-content:center; cursor:pointer;
  animation:intro-fin .4s ease-in ${DUREE - 400}ms forwards; }
.intro svg{ width:100%; height:100%; max-width:480px; }
.intro g, .intro rect, .intro circle{ transform-box:fill-box; }
.truck{ animation:camion 2.9s linear both; }
.wheel{ transform-origin:center; animation:roue .5s linear 6; }
.parcel{ transform-box:view-box !important; animation:colis 3.1s ease-in-out both; }
.flap-l{ transform-origin:left bottom; animation:volet-g .45s ease-out 3.1s both; }
.flap-r{ transform-origin:right bottom; animation:volet-d .45s ease-out 3.1s both; }
.burst{ transform-origin:center; animation:eclat .9s ease-out 3.25s both; }
.mini{ transform-box:view-box !important; animation:fiche .8s cubic-bezier(.2,.9,.3,1.2) 3.35s both; }
.suite{ background:#0b2540; min-height:100vh; }
/* la page reste cachée pendant la cinématique, pour n'apparaître qu'une fois */
.attente{ animation:montre 1ms linear ${DUREE}ms both; }
@keyframes montre{ from{visibility:hidden} to{visibility:visible} }
.skip{ position:absolute; bottom:24px; right:20px; color:#fff; opacity:.7; font-size:14px; background:none; border:none; cursor:pointer; }
@keyframes camion{ 0%{transform:translateX(-260px)} 40%{transform:translateX(132px); animation-timing-function:ease-out} 66%{transform:translateX(132px); animation-timing-function:ease-in} 100%{transform:translateX(420px)} }
@keyframes colis{ 0%,42%{opacity:0; transform:translate(170px,372px) scale(.7)} 44%{opacity:1; transform:translate(150px,372px) scale(.8)}
  60%{transform:translate(76px,430px) scale(1)} 64%{transform:translate(76px,416px)} 70%{transform:translate(76px,430px)} 100%{opacity:1; transform:translate(180px,470px) scale(1.7)} }
@keyframes roue{ to{transform:rotate(360deg)} }
@keyframes volet-g{ to{transform:rotate(-125deg)} }
@keyframes volet-d{ to{transform:rotate(125deg)} }
@keyframes eclat{ 0%{opacity:0; transform:scale(.2)} 40%{opacity:1} 100%{opacity:0; transform:scale(1.5)} }
@keyframes fiche{ 0%{opacity:0; transform:translate(180px,440px) scale(.2)} 30%{opacity:1} 100%{opacity:1; transform:translate(180px,215px) scale(1)} }
@keyframes intro-fin{ to{opacity:0; visibility:hidden} }
@media (prefers-reduced-motion: reduce){ .intro{ display:none; } .attente{ animation:none; } }
`;

export default function CarteIntro({ children }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setDone(true), calme ? 0 : DUREE);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {!done && (
        <div className="intro" onClick={() => setDone(true)}>
          <svg viewBox="0 0 360 640" aria-hidden="true">
            <rect x="0" y="462" width="360" height="4" fill="#27527f" />

            {/* colis */}
            <g className="parcel">
              <circle className="burst" cx="0" cy="-34" r="80" fill="#ffc72c" opacity="0" />
              <rect x="-38" y="-30" width="76" height="60" rx="3" fill="#c8904f" />
              <rect x="-7" y="-30" width="14" height="60" fill="#f2760c" />
              <rect className="flap-l" x="-38" y="-40" width="38" height="10" fill="#e0ac6c" />
              <rect className="flap-r" x="0" y="-40" width="38" height="10" fill="#e0ac6c" />
            </g>

            {/* camion */}
            <g className="truck">
              <rect x="0" y="330" width="150" height="100" rx="6" fill="#fff" />
              <text x="75" y="378" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0b2540">LB SERVICES</text>
              <rect x="20" y="392" width="110" height="7" rx="3" fill="#f2760c" />
              <path d="M154 360 h38 l24 32 v38 h-62 z" fill="#f2760c" />
              <path d="M164 368 h24 l17 23 h-41 z" fill="#cfe3f7" />
              <rect x="0" y="428" width="216" height="10" rx="3" fill="#123257" />
              {[36, 180].map((x) => (
                <g className="wheel" key={x}>
                  <circle cx={x} cy="442" r="20" fill="#111" />
                  <circle cx={x} cy="442" r="9" fill="#d9dee5" />
                  <rect x={x - 2} y="433" width="4" height="18" fill="#111" />
                </g>
              ))}
            </g>

            {/* la fiche sort du colis */}
            <g className="mini" opacity="0">
              <rect x="-110" y="-125" width="220" height="250" rx="16" fill="#fff" />
              <image href="/logo.png" x="-45" y="-105" width="90" height="90" />
              <text y="22" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0b2540">Nicolas Fidalgo</text>
              <text y="48" textAnchor="middle" fontSize="15" fontWeight="700" fill="#f2760c">LB SERVICES</text>
              <rect x="-80" y="70" width="160" height="28" rx="8" fill="#f2760c" />
              <text y="89" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">Votre contact</text>
            </g>
          </svg>
          <button type="button" className="skip">Passer ›</button>
        </div>
      )}
      {/* la clé relance l'animation de la fiche quand la cinématique est finie */}
      <div className="suite">
        <div key={done ? 'fiche' : 'intro'} className={done ? '' : 'attente'}>{children}</div>
      </div>
    </>
  );
}
