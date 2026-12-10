
// Classic / Liquid design switch (shown on every page, bottom left).
// A server component on purpose: it ships no React code of its own. Its behaviour is one small
// plain script after the markup (switch clicks, the pointer light, the Chromium flag), which also
// keeps Classic's mobile performance where it was.
// The choice lives on <html data-design="liquid"> (absent = Classic, the default) and in
// localStorage ('design'). The inline script in RootShell applies it before first paint, so a
// returning visitor never sees Classic flash first. ?design=liquid or ?design=classic also works.
//
// The "light that follows you": in Liquid, on devices with a mouse or trackpad, the glass panel
// under the pointer catches a highlight where the pointer is (--mx/--my). Moving away lets the
// light ease back to its resting glint on the top rim. Off for reduced motion.

// Plain script, no dependencies. Mirrors the old client component.
const SWITCH_SCRIPT = [
"(function(){",
"var root=document.documentElement,KEY='design',box=document.querySelector('.ds');",
"if(!box)return;",
"if('userAgentData' in navigator)root.dataset.refract='';",
"function isLiquid(){return root.dataset.design==='liquid'}",
"function mark(){var l=isLiquid();box.querySelector('.ds-classic').setAttribute('aria-pressed',String(!l));box.querySelector('.ds-liquid').setAttribute('aria-pressed',String(l))}",
"mark();",
"function loadLiquid(done){var h='/liquid/liquid.css',link=document.querySelector('link[data-lq]');",
"if(link&&link.sheet)return done();",
"if(!link){link=document.createElement('link');link.rel='stylesheet';link.href=h;link.setAttribute('data-lq','');document.head.appendChild(link)}",
"link.addEventListener('load',done,{once:true});link.addEventListener('error',done,{once:true})}",
"box.addEventListener('click',function(e){var b=e.target.closest('button[data-design-choice]');if(!b)return;",
"var next=b.getAttribute('data-design-choice');",
"try{localStorage.setItem(KEY,next)}catch(x){}",
"if(next==='liquid'){loadLiquid(function(){root.dataset.design='liquid';mark()})}",
"else{delete root.dataset.design;mark()}});",
"if(!window.matchMedia('(pointer: fine)').matches||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;",
"var seen=new WeakMap(),lit=null,frame=0,px=0,py=0,target=null;",
"function findGlass(from){for(var el=from;el&&el!==document.body;el=el.parentElement){var g=seen.get(el);",
"if(g===undefined){g=getComputedStyle(el).backgroundImage.indexOf('radial-gradient')===0;seen.set(el,g)}",
"if(g)return el}return null}",
"function paint(){frame=0;if(!isLiquid()){target=null}",
"var p=findGlass(target);",
"if(lit&&lit!==p){lit.style.removeProperty('--mx');lit.style.removeProperty('--my')}",
"lit=p;if(!p)return;var r=p.getBoundingClientRect();if(!r.width||!r.height)return;",
"p.style.setProperty('--mx',(((px-r.left)/r.width)*100).toFixed(1)+'%');",
"p.style.setProperty('--my',(((py-r.top)/r.height)*100).toFixed(1)+'%')}",
"window.addEventListener('pointermove',function(e){if(!isLiquid())return;px=e.clientX;py=e.clientY;target=e.target;if(!frame)frame=requestAnimationFrame(paint)},{passive:true});",
"root.addEventListener('pointerleave',function(){target=null;if(!frame)frame=requestAnimationFrame(paint)});",
"})();",
].join("");

export default function DesignSwitch() {
  return (
    <>
      <div className="ds" role="group" aria-label="Site design" lang="en">
        <span className="ds-label" aria-hidden="true">{'Design'}</span>
        <span className="ds-track">
          <span className="ds-drop" aria-hidden="true" />
          <button type="button" className="ds-btn ds-classic" data-design-choice="classic" aria-pressed="true">
            {'Classic'}
          </button>
          <button type="button" className="ds-btn ds-liquid" data-design-choice="liquid" aria-pressed="false">
            {'Liquid'}
          </button>
        </span>
        {/* the gentle ripple seen through the glass header and this switch (Chromium only, see public/liquid/liquid.css) */}
        <svg className="ds-refract" aria-hidden="true" focusable="false" width="0" height="0" style={{ position: 'absolute' }}>
          <filter id="lq-refract" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves={1} seed={7} result="ripple" />
            <feDisplacementMap in="SourceGraphic" in2="ripple" scale={10} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      </div>
      <script dangerouslySetInnerHTML={{ __html: SWITCH_SCRIPT }} />
    </>
  );
}
