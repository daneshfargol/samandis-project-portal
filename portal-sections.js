/* Unified Portal Sections:
   1. Home (#portal-home): Calm project introduction, factual specifications, geographic coordinates & mostly real site photos inside the exact same #315d7e / #eee7dc shell as HR.
   2. Technical (#technical-view), Admin (#admin-view), Project Control (#control-view): Pixel-identical visual system to HR (#hr-view).
   Leaves #hr-view (hr-v1.js) and #desk-view completely untouched. */
(() => {
  const STORE = 'samandis.portal.sections.v2';
  const fa = new Intl.NumberFormat('fa-IR');
  const esc = (v = '') => String(v).replace(/[&<>'"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
  const uid = () => `mod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;


  /* --------------------------------------------------------------------------
     1. REFINED ARCHITECTURAL HOME PAGE (Unified #315d7e / #eee7dc Shell)
  -------------------------------------------------------------------------- */
  const homeCss = `
    body.portal-body:not(:has(.section-space.is-active)){
      background:#d8d5cf!important;
      padding:0!important;
      height:auto!important;
      overflow-y:auto!important;
    }
    body.portal-body:not(:has(.section-space.is-active)) .portal{
      background:#315d7e!important;
      border-radius:28px!important;
      min-height:100vh!important;
      height:auto!important;
      overflow:hidden!important;
      box-shadow:0 36px 90px #091d3044!important;
    }
    body.portal-body:not(:has(.section-space.is-active)) #portal-home{
      height:auto!important;
      min-height:100vh!important;
    }
    body.portal-body:not(:has(.section-space.is-active)) .portal-content{
      background:#315d7e!important;
      padding:0!important;
    }
    #portal-home .portal-hero::before,
    #portal-home .portal-hero::after{
      display:none!important;
      content:none!important;
      pointer-events:none!important;
    }
    body.portal-body:not(:has(.section-space.is-active)) #portal-home .portal-hero{
      padding:0 12px 12px!important;
      min-height:calc(100vh - 88px)!important;
      background:#315d7e!important;
      display:block!important;
      overflow:visible!important;
      border-radius:0!important;
      margin-top:0!important;
    }
    body.portal-body:has(.section-space.is-active) #portal-home .portal-hero,
    body.portal-body:has(.section-space.is-active) #portal-home .portal-main,
    body.portal-body:has(.section-space.is-active) #portal-home .sh-canvas{
      display:none!important;
    }

    @keyframes shFadeUp{
      from{opacity:0;transform:translateY(22px)}
      to{opacity:1;transform:translateY(0)}
    }
    @keyframes shHeroDrift{
      0%{transform:scale(1.01)}
      50%{transform:scale(1.06)}
      100%{transform:scale(1.01)}
    }
    @keyframes shPulseRing{
      0%{transform:scale(.75);opacity:.85}
      100%{transform:scale(2.4);opacity:0}
    }
    @keyframes shDotPulse{
      0%,100%{box-shadow:0 0 0 0 rgba(223,173,25,.6)}
      50%{box-shadow:0 0 0 7px rgba(223,173,25,0)}
    }
    @keyframes shSlideBar{
      from{transform:scaleX(0)}
      to{transform:scaleX(1)}
    }

    #portal-home .sh-reveal{
      opacity:0;
      transform:translateY(26px);
      transition:opacity .72s cubic-bezier(.22,1,.36,1),transform .72s cubic-bezier(.22,1,.36,1);
    }
    #portal-home .sh-reveal.is-visible{
      opacity:1;
      transform:translateY(0);
    }

    /* Warm cream rounded canvas matching HR .module-pane (#eee7dc, 34px radius) */
    #portal-home .sh-canvas{
      background:#eee7dc;
      border-radius:34px;
      color:#16293d;
      direction:rtl;
      overflow:hidden;
      box-sizing:border-box;
    }

    /* BAND 1: Opening Hero with Seamless Site Backdrop + Official Instagram Reel Video */
    #portal-home .sh-hero{
      position:relative;
      min-height:610px;
      display:flex;
      flex-direction:column;
      justify-content:space-between;
      overflow:hidden;
      background:#eee7dc;
    }
    #portal-home .sh-hero-backdrop{
      position:absolute;
      top:0;
      bottom:0;
      left:0;
      width:58%;
      overflow:hidden;
      pointer-events:none;
    }
    #portal-home .sh-hero-backdrop img{
      width:100%;
      height:100%;
      object-fit:cover;
      object-position:center 35%;
      opacity:.32;
      animation:shHeroDrift 24s ease-in-out infinite;
      display:block;
    }
    #portal-home .sh-hero-backdrop::before{
      content:'';
      position:absolute;
      inset:0;
      z-index:2;
      background:
        linear-gradient(to left,#eee7dc 0%,rgba(238,231,220,.96) 20%,rgba(238,231,220,.58) 54%,rgba(238,231,220,.18) 100%),
        linear-gradient(to top,#eee7dc 0%,transparent 28%);
    }
    #portal-home .sh-hero-grid{
      position:relative;
      z-index:5;
      max-width:1300px;
      width:100%;
      margin:auto;
      padding:clamp(34px,4vw,52px) clamp(26px,4.5vw,56px) 34px;
      display:grid;
      grid-template-columns:minmax(0,1.18fr) auto;
      gap:clamp(28px,4.5vw,60px);
      align-items:center;
      box-sizing:border-box;
    }
    #portal-home .sh-loc-badge{
      display:inline-flex;
      align-items:center;
      gap:9px;
      color:#2c5271;
      font-size:.78rem;
      font-weight:800;
      animation:shFadeUp .65s cubic-bezier(.22,1,.36,1) both;
    }
    #portal-home .sh-loc-dot{
      width:8px;
      height:8px;
      border-radius:50%;
      background:#dfad19;
      animation:shDotPulse 2.4s ease-out infinite;
    }
    #portal-home .sh-hero-title{
      margin:14px 0 14px;
      color:#122538;
      font-size:clamp(30px,3.6vw,48px);
      font-weight:900;
      line-height:1.25;
      letter-spacing:-.5px;
      animation:shFadeUp .75s .08s cubic-bezier(.22,1,.36,1) both;
    }
    #portal-home .sh-hero-title span{
      display:block;
      margin-top:4px;
      color:#315d7e;
      font-weight:400;
      font-size:clamp(22px,2.5vw,32px);
    }
    #portal-home .sh-hero-lead{
      margin:0 0 24px;
      max-width:560px;
      color:#485e72;
      font-size:.9rem;
      line-height:2;
      animation:shFadeUp .82s .16s cubic-bezier(.22,1,.36,1) both;
    }
    #portal-home .sh-hero-facts{
      display:flex;
      flex-wrap:wrap;
      gap:10px;
      margin-bottom:26px;
      animation:shFadeUp .88s .22s cubic-bezier(.22,1,.36,1) both;
    }
    #portal-home .sh-fact-pill{
      padding:8px 14px;
      border-radius:12px;
      background:rgba(255,255,255,.76);
      border:1px solid rgba(25,50,74,.1);
      color:#1a3550;
      font-size:.78rem;
      font-weight:700;
    }
    #portal-home .sh-fact-pill b{color:#315d7e;margin-left:5px}
    #portal-home .sh-hero-cta-row{
      display:flex;
      align-items:center;
      gap:14px;
      flex-wrap:wrap;
      animation:shFadeUp .92s .28s cubic-bezier(.22,1,.36,1) both;
    }
    #portal-home .sh-btn-primary{
      border:0;
      border-radius:12px;
      padding:11px 22px;
      background:#173047;
      color:#fff;
      font:inherit;
      font-size:.82rem;
      font-weight:800;
      cursor:pointer;
      transition:transform .2s ease,background .2s ease,color .2s ease;
    }
    #portal-home .sh-btn-primary:hover{
      background:#ffe14f;
      color:#142638;
      transform:translateY(-2px);
    }
    #portal-home .sh-btn-subtle{
      border:1px solid rgba(25,50,74,.2);
      border-radius:12px;
      padding:10px 18px;
      background:rgba(255,255,255,.65);
      color:#173047;
      font:inherit;
      font-size:.81rem;
      font-weight:800;
      cursor:pointer;
      transition:background .18s ease,border-color .18s ease;
    }
    #portal-home .sh-btn-subtle:hover{background:#fff;border-color:#173047}

    /* Sleek Animated Hero Video Showcase Card (Zero cross-origin DPI glitch) */
    #portal-home .sh-reel-col{
      display:grid;
      gap:10px;
      justify-items:center;
      animation:shFadeUp .9s .18s cubic-bezier(.22,1,.36,1) both;
    }
    #portal-home .sh-reel-frame{
      position:relative;
      width:340px;
      height:476px;
      border-radius:26px;
      overflow:hidden;
      background:#132638;
      border:1px solid rgba(25,50,74,.14);
      box-shadow:0 28px 64px rgba(17,36,54,.22);
      display:block;
      text-decoration:none;
      color:#fff;
      cursor:pointer;
    }
    #portal-home .sh-reel-poster{
      position:absolute;
      inset:0;
      opacity:0;
      transition:opacity 1.1s ease;
    }
    #portal-home .sh-reel-poster.is-active{opacity:1}
    #portal-home .sh-reel-poster img{
      width:100%;
      height:100%;
      object-fit:cover;
      display:block;
      animation:shHeroDrift 14s ease-in-out infinite;
    }
    #portal-home .sh-reel-shade{
      position:absolute;
      inset:0;
      z-index:2;
      background:linear-gradient(180deg,rgba(14,27,41,.42) 0%,rgba(14,27,41,.16) 44%,rgba(14,27,41,.86) 100%);
      pointer-events:none;
    }
    #portal-home .sh-reel-top{
      position:absolute;
      top:16px;
      right:16px;
      left:16px;
      z-index:3;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
    }
    #portal-home .sh-reel-chip{
      display:inline-flex;
      align-items:center;
      gap:7px;
      padding:6px 12px;
      border-radius:999px;
      background:rgba(16,30,45,.66);
      backdrop-filter:blur(10px);
      border:1px solid rgba(255,255,255,.16);
      color:#fff;
      font-size:.71rem;
      font-weight:700;
    }
    #portal-home .sh-reel-chip i{
      width:7px;
      height:7px;
      border-radius:50%;
      background:#ffe14f;
      animation:shDotPulse 2.2s ease-out infinite;
    }
    #portal-home .sh-reel-center{
      position:absolute;
      inset:0;
      z-index:3;
      display:grid;
      place-items:center;
      pointer-events:none;
    }
    #portal-home .sh-reel-play-ico{
      position:relative;
      width:68px;
      height:68px;
      border-radius:50%;
      background:#ffe14f;
      color:#13263a;
      display:grid;
      place-items:center;
      font-size:22px;
      padding-right:3px;
      box-shadow:0 16px 36px rgba(0,0,0,.34);
      transition:transform .24s ease,background .24s ease;
    }
    #portal-home .sh-reel-play-ico::after{
      content:'';
      position:absolute;
      inset:-8px;
      border-radius:50%;
      border:1.5px solid rgba(255,225,79,.65);
      animation:shPulseRing 2.6s ease-out infinite;
    }
    #portal-home .sh-reel-frame:hover .sh-reel-play-ico{
      transform:scale(1.08);
      background:#fff;
    }
    #portal-home .sh-reel-bottom{
      position:absolute;
      right:18px;
      left:18px;
      bottom:18px;
      z-index:3;
      display:grid;
      gap:6px;
    }
    #portal-home .sh-reel-bottom b{
      font-size:.94rem;
      font-weight:800;
      color:#fff;
      line-height:1.45;
    }
    #portal-home .sh-reel-bottom span{
      font-size:.74rem;
      color:rgba(255,255,255,.8);
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
    }
    #portal-home .sh-reel-foot{
      width:100%;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:0 6px;
      font-size:.74rem;
      color:#53697d;
      font-weight:700;
    }
    #portal-home .sh-reel-foot a{
      color:#1e4566;
      text-decoration:none;
      font-weight:800;
    }
    #portal-home .sh-reel-foot a:hover{text-decoration:underline}

    /* Section Container & Natural Authentic Headers */
    #portal-home .sh-sec{
      max-width:1300px;
      margin:0 auto;
      padding:60px clamp(26px,4.5vw,56px) 0;
      box-sizing:border-box;
    }
    #portal-home .sh-sec-head{
      display:flex;
      align-items:flex-end;
      justify-content:space-between;
      gap:20px;
      flex-wrap:wrap;
      margin-bottom:24px;
    }
    #portal-home .sh-sec-head h2{
      margin:0;
      color:#13263a;
      font-size:clamp(22px,2.2vw,30px);
      font-weight:900;
      line-height:1.35;
    }
    #portal-home .sh-sec-head p{
      margin:6px 0 0;
      color:#586e82;
      font-size:.84rem;
      line-height:1.85;
      max-width:520px;
    }

    /* BAND 2: Automatic + Interactive Chamfered Site Slideshow */
    #portal-home .sh-slide-wrap{
      position:relative;
      padding-bottom:14px;
    }
    #portal-home .sh-slide-stage{
      position:relative;
      width:100%;
      aspect-ratio:21 / 10;
      min-height:330px;
      max-height:480px;
      overflow:hidden;
      background:#162a3e;
      clip-path:polygon(0 0, 100% 0, 100% 100%, 16% 100%, 0 74%);
      border-radius:18px 18px 18px 0;
      cursor:pointer;
    }
    #portal-home .sh-slide{
      position:absolute;
      inset:0;
      opacity:0;
      transition:opacity .9s ease;
      pointer-events:none;
    }
    #portal-home .sh-slide.is-active{
      opacity:1;
      pointer-events:auto;
    }
    #portal-home .sh-slide img{
      width:100%;
      height:100%;
      object-fit:cover;
      display:block;
      transform:scale(1.04);
      transition:transform 5.5s ease-out;
    }
    #portal-home .sh-slide.is-active img{transform:scale(1)}
    #portal-home .sh-slide::after{
      content:'';
      position:absolute;
      inset:0;
      background:linear-gradient(180deg,transparent 52%,rgba(14,26,39,.78) 100%);
      pointer-events:none;
    }
    #portal-home .sh-slide-meta{
      position:absolute;
      right:28px;
      bottom:24px;
      z-index:4;
      color:#fff;
      max-width:66%;
    }
    #portal-home .sh-slide-meta b{
      display:block;
      font-size:1.02rem;
      font-weight:800;
      text-shadow:0 2px 10px rgba(0,0,0,.35);
    }
    #portal-home .sh-slide-meta small{
      display:block;
      margin-top:3px;
      color:rgba(255,255,255,.82);
      font-size:.76rem;
    }
    #portal-home .sh-slide-progress{
      position:absolute;
      right:0;
      left:0;
      bottom:0;
      height:3.5px;
      background:rgba(255,255,255,.22);
      z-index:5;
    }
    #portal-home .sh-slide-progress i{
      display:block;
      height:100%;
      width:100%;
      background:#ffe14f;
      transform-origin:right center;
      animation:shSlideBar 4.8s linear infinite;
    }
    #portal-home .sh-slide-stage:hover .sh-slide-progress i{animation-play-state:paused}
    #portal-home .sh-slide-controls{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:14px;
      margin-top:14px;
      flex-wrap:wrap;
    }
    #portal-home .sh-slide-dots{
      display:flex;
      align-items:center;
      gap:7px;
    }
    #portal-home .sh-dot{
      width:9px;
      height:9px;
      border:0;
      padding:0;
      border-radius:99px;
      background:rgba(25,50,74,.22);
      cursor:pointer;
      transition:width .25s ease,background .25s ease;
    }
    #portal-home .sh-dot.is-active{
      width:28px;
      background:#315d7e;
    }
    #portal-home .sh-slide-nav{
      display:flex;
      align-items:center;
      gap:8px;
    }
    #portal-home .sh-slide-btn{
      width:36px;
      height:36px;
      border-radius:11px;
      border:1px solid rgba(25,50,74,.18);
      background:rgba(255,255,255,.72);
      color:#173047;
      font:inherit;
      font-size:.95rem;
      font-weight:800;
      cursor:pointer;
      display:grid;
      place-items:center;
      transition:background .18s ease,color .18s ease;
    }
    #portal-home .sh-slide-btn:hover{background:#173047;color:#ffe14f;border-color:#173047}
    #portal-home .sh-slide-count{
      font-size:.76rem;
      font-weight:800;
      color:#485f74;
      margin-left:6px;
    }

    /* BAND 3: Authentic Project Overview + Clean Minimal Architectural Specs (No ugly table!) */
    #portal-home .sh-overview-grid{
      display:grid;
      grid-template-columns:1.12fr .92fr;
      gap:clamp(26px,4vw,52px);
      align-items:start;
    }
    #portal-home .sh-prose{
      display:grid;
      gap:16px;
    }
    #portal-home .sh-prose h2{
      margin:0;
      color:#13263a;
      font-size:clamp(22px,2.2vw,30px);
      font-weight:900;
    }
    #portal-home .sh-prose p{
      margin:0;
      color:#3f5569;
      font-size:.9rem;
      line-height:2.1;
      text-align:justify;
    }
    #portal-home .sh-spec-card{
      background:#faf8f4;
      border:1px solid rgba(25,50,74,.1);
      border-radius:24px;
      padding:24px 28px;
      box-shadow:0 12px 30px rgba(25,50,74,.06);
    }
    #portal-home .sh-spec-card h3{
      margin:0 0 14px;
      color:#13263a;
      font-size:1rem;
      font-weight:800;
      padding-bottom:12px;
      border-bottom:1px solid rgba(25,50,74,.1);
    }
    #portal-home .sh-spec-list{
      display:grid;
      gap:0;
    }
    #portal-home .sh-spec-row{
      display:flex;
      align-items:baseline;
      justify-content:space-between;
      gap:16px;
      padding:11px 0;
      border-bottom:1px solid rgba(25,50,74,.08);
      font-size:.82rem;
    }
    #portal-home .sh-spec-row:last-child{border-bottom:0;padding-bottom:0}
    #portal-home .sh-spec-row span{color:#61768a;font-weight:600;flex:0 0 auto}
    #portal-home .sh-spec-row b{color:#152b40;font-weight:800;text-align:left;line-height:1.6}

    /* BAND 4: Dedicated Final Approved Architectural Render Showcase */
    #portal-home .sh-render-box{
      background:linear-gradient(145deg,#152a3f 0%,#224461 100%);
      border-radius:28px;
      padding:clamp(24px,3.6vw,42px);
      color:#fff;
      box-shadow:0 24px 56px rgba(17,36,54,.18);
      display:grid;
      gap:22px;
    }
    #portal-home .sh-render-head{
      display:flex;
      align-items:flex-end;
      justify-content:space-between;
      gap:18px;
      flex-wrap:wrap;
    }
    #portal-home .sh-render-head h2{
      margin:0;
      color:#fff;
      font-size:clamp(22px,2.2vw,30px);
      font-weight:900;
    }
    #portal-home .sh-render-head p{
      margin:6px 0 0;
      color:#b8cfe2;
      font-size:.84rem;
    }
    #portal-home .sh-render-tabs{
      display:inline-flex;
      flex-wrap:wrap;
      gap:6px;
      padding:4px;
      border-radius:14px;
      background:rgba(255,255,255,.09);
      border:1px solid rgba(255,255,255,.12);
    }
    #portal-home .sh-render-tab{
      border:0;
      border-radius:10px;
      padding:7px 14px;
      background:transparent;
      color:#d4e4f1;
      font:inherit;
      font-size:.76rem;
      font-weight:700;
      cursor:pointer;
      transition:background .2s ease,color .2s ease;
    }
    #portal-home .sh-render-tab.is-active{
      background:#ffe14f;
      color:#13263a;
      font-weight:800;
    }
    #portal-home .sh-render-main{
      display:grid;
      grid-template-columns:1.55fr .65fr;
      gap:18px;
      align-items:stretch;
    }
    #portal-home .sh-render-stage{
      position:relative;
      border-radius:18px;
      overflow:hidden;
      aspect-ratio:16 / 10;
      background:#0e1d2c;
      cursor:pointer;
    }
    #portal-home .sh-render-stage img{
      width:100%;
      height:100%;
      object-fit:cover;
      display:block;
      transition:opacity .35s ease,transform .6s ease;
    }
    #portal-home .sh-render-stage:hover img{transform:scale(1.03)}
    #portal-home .sh-render-cap{
      position:absolute;
      right:16px;
      bottom:14px;
      padding:7px 13px;
      border-radius:10px;
      background:rgba(13,24,36,.72);
      backdrop-filter:blur(8px);
      color:#fff;
      font-size:.76rem;
      font-weight:700;
    }
    #portal-home .sh-render-thumbs{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:10px;
    }
    #portal-home .sh-render-thumb{
      position:relative;
      border:2px solid transparent;
      padding:0;
      border-radius:14px;
      overflow:hidden;
      background:#0e1d2c;
      cursor:pointer;
      transition:border-color .2s ease,transform .2s ease;
    }
    #portal-home .sh-render-thumb img{
      width:100%;
      height:100%;
      object-fit:cover;
      display:block;
      opacity:.76;
      transition:opacity .2s ease;
    }
    #portal-home .sh-render-thumb.is-active{border-color:#ffe14f}
    #portal-home .sh-render-thumb.is-active img,
    #portal-home .sh-render-thumb:hover img{opacity:1}
    #portal-home .sh-render-thumb span{
      position:absolute;
      right:8px;
      bottom:7px;
      left:8px;
      padding:3px 7px;
      border-radius:7px;
      background:rgba(12,22,34,.74);
      color:#fff;
      font-size:.68rem;
      font-weight:700;
      text-align:right;
    }

    /* BAND 5: Curated Real Site & Factory Gallery (Clean 3x2 Grid) */
    #portal-home .sh-gal-grid{
      display:grid;
      grid-template-columns:repeat(3,minmax(0,1fr));
      gap:18px;
    }
    #portal-home .sh-gal-item{
      margin:0;
      cursor:pointer;
      display:grid;
      gap:10px;
    }
    #portal-home .sh-gal-photo{
      aspect-ratio:4 / 3;
      border-radius:14px;
      overflow:hidden;
      background:#1a3147;
      box-shadow:0 10px 24px rgba(17,36,54,.08);
    }
    #portal-home .sh-gal-photo img{
      width:100%;
      height:100%;
      object-fit:cover;
      display:block;
      transition:transform .55s cubic-bezier(.22,1,.36,1);
    }
    #portal-home .sh-gal-item:hover .sh-gal-photo img{transform:scale(1.06)}
    #portal-home .sh-gal-cap{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
      padding:0 2px;
      color:#1a3248;
      font-size:.8rem;
      font-weight:700;
    }
    #portal-home .sh-gal-cap small{
      color:#61768a;
      font-size:.71rem;
      font-weight:600;
      flex:0 0 auto;
    }

    /* BAND 6: Exact Project Geographic Location & Blueprint Map */
    #portal-home .sh-loc-card{
      background:#faf8f4;
      border:1px solid rgba(25,50,74,.1);
      border-radius:26px;
      padding:clamp(24px,3.2vw,38px);
      display:grid;
      grid-template-columns:.95fr 1.05fr;
      gap:30px;
      align-items:center;
      box-shadow:0 12px 30px rgba(25,50,74,.06);
    }
    #portal-home .sh-loc-info{display:grid;gap:14px}
    #portal-home .sh-loc-info h2{margin:0;color:#13263a;font-size:clamp(20px,2vw,26px);font-weight:900}
    #portal-home .sh-loc-address{margin:0;color:#1e4263;font-size:.94rem;font-weight:800;line-height:1.7}
    #portal-home .sh-loc-note{margin:0;color:#556b7f;font-size:.83rem;line-height:1.95}
    #portal-home .sh-loc-coords{
      display:flex;
      flex-wrap:wrap;
      gap:12px;
      padding:12px 0;
      border-top:1px solid rgba(25,50,74,.09);
      border-bottom:1px solid rgba(25,50,74,.09);
    }
    #portal-home .sh-loc-coords div{
      padding:7px 12px;
      border-radius:10px;
      background:#eee7dc;
      font-size:.76rem;
    }
    #portal-home .sh-loc-coords small{color:#5e7488;margin-left:6px}
    #portal-home .sh-loc-coords b{color:#13263a;direction:ltr;display:inline-block}
    #portal-home .sh-geo-map{
      border-radius:18px;
      overflow:hidden;
      border:1px solid rgba(25,50,74,.14);
      background:#0f2234;
      height:244px;
    }
    #portal-home .sh-geo-map svg{width:100%;height:100%;display:block}
    #portal-home .sh-radar-ring{
      transform-box:fill-box;
      transform-origin:center;
      animation:shPulseRing 2.8s cubic-bezier(.15,.7,.35,1) infinite;
    }
    #portal-home .sh-radar-ring.delay{animation-delay:1.4s}

    #portal-home .sh-footer{
      max-width:1300px;
      margin:52px auto 0;
      padding:20px clamp(26px,4.5vw,56px) 28px;
      border-top:1px solid rgba(25,50,74,.12);
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:12px;
      flex-wrap:wrap;
      color:#5e7285;
      font-size:.75rem;
    }
    #portal-home .sh-footer strong{color:#13263a}

    /* Clean Lightbox */
    .sh-lightbox{
      position:fixed;
      inset:0;
      z-index:200;
      background:rgba(14,27,41,.88);
      backdrop-filter:blur(8px);
      display:none;
      align-items:center;
      justify-content:center;
      padding:24px;
      direction:rtl;
    }
    .sh-lightbox.open{display:flex}
    .sh-lb-card{
      max-width:920px;
      width:100%;
      background:#fff;
      border-radius:20px;
      overflow:hidden;
      box-shadow:0 30px 80px rgba(6,14,24,.5);
    }
    .sh-lb-media{
      background:#101f2e;
      display:grid;
      place-items:center;
      max-height:74vh;
    }
    .sh-lb-media img{max-width:100%;max-height:74vh;object-fit:contain;display:block}
    .sh-lb-foot{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      padding:14px 20px;
      color:#16293d;
    }
    .sh-lb-foot b{font-size:.88rem}
    .sh-lb-btns{display:flex;gap:8px}
    .sh-lb-btn{
      border:1px solid #d5e2ec;
      border-radius:9px;
      background:#f2f7fa;
      color:#1d496b;
      font:inherit;
      font-size:.74rem;
      font-weight:800;
      padding:6px 12px;
      cursor:pointer;
    }
    .sh-lb-btn:hover{background:#ffe14f;border-color:#e5c326;color:#112336}

    @media(max-width:980px){
      #portal-home .sh-hero-grid,#portal-home .sh-overview-grid,#portal-home .sh-render-main,#portal-home .sh-loc-card{grid-template-columns:1fr}
      #portal-home .sh-gal-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      #portal-home .sh-reel-frame{width:min(340px,100%)}
    }
    @media(max-width:600px){
      #portal-home .sh-gal-grid{grid-template-columns:1fr}
    }
  `;

  /* --------------------------------------------------------------------------
     2. HR-IDENTICAL SHELL, 4-TILE BENTO, BUBBLY SUBPAGES & UNIFIED MODAL
        FOR TECHNICAL (#technical-view), ADMIN (#admin-view), CONTROL (#control-view)
  -------------------------------------------------------------------------- */
  const moduleChromeCss = `
    @media(min-width:821px){
      html:has(#technical-view.is-active,#admin-view.is-active,#control-view.is-active),
      body.portal-body:has(#technical-view.is-active,#admin-view.is-active,#control-view.is-active){
        height:100vh!important;overflow:hidden!important;padding:0!important;
      }
      body.portal-body:has(#technical-view.is-active,#admin-view.is-active,#control-view.is-active) .portal{
        height:100vh!important;overflow:hidden!important;
      }
      body.portal-body:has(#technical-view.is-active,#admin-view.is-active,#control-view.is-active) #portal-home{
        height:88px!important;min-height:0!important;overflow:visible!important;
      }
      body.portal-body:has(#technical-view.is-active,#admin-view.is-active,#control-view.is-active) .section-space.has-local-rail.is-active{
        display:flex!important;flex-direction:column!important;height:calc(100vh - 88px)!important;min-height:0!important;
        padding:0!important;margin:0!important;width:100%!important;background:#315d7e!important;
        border-radius:0 0 28px 28px!important;overflow:hidden!important;box-shadow:none!important;
      }
      body.portal-body:has(#technical-view.is-active,#admin-view.is-active,#control-view.is-active) .section-space.has-local-rail.is-active>.local-rail{
        position:fixed!important;right:0!important;left:auto!important;top:88px!important;bottom:0!important;width:220px!important;
        background:#315d7e!important;color:#fff!important;padding:22px 14px 22px 0!important;border-radius:0!important;
        display:flex;flex-direction:column;justify-content:space-between;z-index:5;transition:width .24s ease,padding .24s ease;
      }
      body.portal-body:has(#technical-view.is-active,#admin-view.is-active,#control-view.is-active) .section-space.has-local-rail.is-active>.module-pane{
        margin-right:220px!important;margin-left:0!important;flex:1 1 auto!important;min-height:0!important;height:100%!important;
        background:#eee7dc!important;border-radius:34px 34px 34px 0!important;overflow-y:auto!important;
        display:flex!important;flex-direction:column!important;transition:margin-right .24s ease;
      }
      body.portal-body:has(#technical-view.is-active,#admin-view.is-active,#control-view.is-active) .section-space.has-local-rail.is-active>.module-pane:has(.dm-bento){
        overflow:hidden!important;
      }
    }

    /* Exact HR Connected Rail Styling */
    .dm-view .local-rail-brand{padding:4px 10px 21px 16px;margin-bottom:17px;border-bottom:1px solid #ffffff26}
    .dm-view .local-rail-brand b{display:block;font-size:.95rem;color:#fff}
    .dm-view .local-rail-brand span{display:block;margin-top:6px;font-size:.72rem;color:#c9dbe6}
    .dm-view .local-rail-foot{margin-top:28px;padding:16px 10px 0 16px;border-top:1px solid #ffffff2d;font-size:.7rem;color:#c6d8e4}
    .dm-view .local-rail-foot::before{content:'پروژه دارایی تهران';display:block;color:#fff;font-weight:800;font-size:.73rem;margin-bottom:5px}
    .dm-view .local-rail-list{display:grid;gap:8px;margin:0;padding:0}
    .dm-view .local-rail-link{display:grid;grid-template-columns:25px minmax(0,1fr);align-items:center;gap:10px;position:relative;min-height:44px;margin:0;padding:10px 12px 10px 16px;border:0;border-radius:0 16px 16px 0;background:transparent;color:#d5e4ed;font:inherit;font-size:.79rem;font-weight:500;text-align:right;cursor:pointer;transition:background .18s,color .18s}
    .dm-view .local-rail-link:hover{background:#ffffff20;color:#fff}
    .dm-view .local-rail-link.active{font-weight:800}
    .dm-view .dm-rail-icon{display:grid;place-items:center;width:25px;height:25px;border-radius:9px;background:#ffffff0d;color:inherit;font-size:.76rem;font-style:normal}
    .dm-view .dm-rail-toggle{display:grid;place-items:center;width:30px;height:30px;margin:0 0 19px auto;border:0;border-radius:10px;background:#ffffff0d;color:#fff;font:inherit;cursor:pointer;transition:transform .24s ease}
    .dm-view .dm-rail-toggle:hover{transform:scale(1.06)}
    .dm-view.dm-rail-collapsed>.local-rail{width:76px!important;padding:22px 12px!important}
    .dm-view.dm-rail-collapsed>.module-pane{margin-right:76px!important}
    .dm-view.dm-rail-collapsed .local-rail-brand,.dm-view.dm-rail-collapsed .local-rail-foot,.dm-view.dm-rail-collapsed .dm-rail-label{display:none}
    .dm-view.dm-rail-collapsed .local-rail-link{grid-template-columns:1fr;justify-items:center;width:100%!important;margin:0!important;padding:10px 0!important;border-radius:14px!important}
    .dm-view.dm-rail-collapsed .dm-rail-toggle{margin:0 auto 19px;transform:rotate(180deg)}

    /* Workspace Container */
    .dm-view .dm-root{padding:0 26px 28px;color:#1d3858;direction:rtl}
    .dm-view .dm-root:has(.dm-bento){
      flex:1 1 auto;min-height:0;height:100%;padding:.75cm!important;margin:0;box-sizing:border-box;
      display:flex;flex-direction:column;overflow:hidden;
    }
    .dm-view .dm-root:has(.dm-bento)>.dm-top{display:none!important}
    .dm-view .module-pane>.section-hero,.dm-view .module-pane>.section-top,.dm-view .module-pane>.section-footer{display:none!important}

    /* EXACT HR 2x2 Pastel Bento Grid */
    .dm-bento{
      flex:1 1 auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));
      gap:16px;width:100%;height:100%;min-height:0;align-content:stretch;
    }
    .dm-tile{
      position:relative;display:flex;flex-direction:column;height:100%;min-height:0;padding:20px 22px;
      overflow:hidden;border:0;border-radius:22px;box-shadow:0 10px 24px rgba(33,68,96,.08);
      cursor:pointer;transition:transform .18s ease,box-shadow .18s ease;box-sizing:border-box;
    }
    .dm-tile:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(29,73,107,.12)}
    .dm-tile::before{content:'';position:absolute;left:-42px;bottom:-52px;width:160px;height:160px;border-radius:50%;background:rgba(255,255,255,.28)}
    .dm-tile>*{position:relative;z-index:1}
    .dm-tile-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;font-size:.72rem;font-weight:800;letter-spacing:.02em}
    .dm-tile-head i{display:grid;place-items:center;width:29px;height:29px;border-radius:10px;background:rgba(255,255,255,.65);color:#244b6c;font-style:normal;font-size:.85rem}
    .dm-tile h3{margin:0;color:#173b55;font-size:1.08rem}
    .dm-tile .dm-note{margin:6px 0 0;color:#486b7e;font-size:.74rem;line-height:1.6}

    /* Tile 1 (Top-Right): Exact HR Lavender Stacked Histogram (#e7ddf1) */
    .dm-tile.dm-follow{background:#dcece9;cursor:default;container-type:inline-size}
    .dm-follow:hover{transform:none}
    .dm-follow::before{display:none}
    .dm-follow .dm-tile-head{color:#37675f;margin-bottom:5px}
    .dm-follow .dm-tile-head i{color:#246d62}
    .dm-follow button{font:inherit;cursor:pointer;border:0;color:inherit;background:none}
    .dm-follow button:focus-visible{outline:2px solid #195c75;outline-offset:-2px}
    .dm-follow-filters{display:flex;gap:4px;flex-wrap:wrap;margin:10px 0 12px}
    .dm-follow-filters button{display:flex;align-items:center;gap:6px;font-size:.75rem;line-height:1.6;border-radius:10px;padding:5px 10px;background:#ffffff8a}
    .dm-follow-filters button[aria-pressed=true]{background:#235773;color:white}
    .dm-follow-filters b{font-size:.8rem}
    .dm-follow-list{display:grid;align-content:start;gap:6px;min-height:0;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#87aba8 transparent}
    .dm-follow-list button{display:flex;align-items:center;gap:10px;text-align:right;padding:9px 12px;background:#ffffffc9;border-radius:12px;min-width:0}
    .dm-follow-list button:hover{background:white}
    .dm-follow-list button::after{content:'←';color:#36665e}
    .dm-follow-copy{flex:1;min-width:0}
    .dm-follow-copy b,.dm-follow-copy small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.65}
    .dm-follow-copy b{font-size:.81rem;color:#193f55}
    .dm-follow-copy small{font-size:.71rem;color:#496374}
    .dm-follow-status{font-size:.7rem;padding:4px 9px;border-radius:8px;color:#265d83;background:#e3effa;white-space:nowrap}
    .dm-follow-status.pending{color:#903f26;background:#ffeadb}
    .dm-follow-empty{text-align:center;color:#315d59;font-size:.85rem}
    #dm-modal .dm-follow-detail{overflow-wrap:anywhere;color:#244b6c;line-height:1.9;margin-bottom:18px}
    #dm-modal .dm-follow-detail p{margin:6px 0;font-size:.85rem}
    @container (max-width:365px){
      .dm-follow-filters button{font-size:.7rem;padding:5px 6px;gap:3px}
      .dm-follow-list button{gap:6px;padding:8px}
      .dm-follow-list button::after{display:none}
      .dm-follow-status{padding:3px 6px}
    }
    @media(max-width:820px){
      #technical-view .dm-root:has(.dm-bento){height:auto;overflow:visible;padding:14px!important}
      #technical-view .dm-bento{height:auto;grid-auto-rows:auto}
      #technical-view .dm-follow{height:390px;padding:16px}
    }
    @media(min-width:821px) and (max-height:800px){
      .dm-tile.dm-follow{padding:12px 16px}
      .dm-follow .dm-tile-head{display:none}
      .dm-follow-filters{margin:6px 0}
      .dm-follow-list button{padding-block:6px}
    }
    .dm-tile-hist{background:#e7ddf1}
    .dm-tile-hist::before{background:rgba(105,65,137,.12)}
    .dm-tile-hist .dm-tile-head{color:#6c4d84}
    .dm-stacked-bars{
      display:flex;flex:1 1 auto;align-items:stretch;gap:10px;min-height:130px;margin-top:10px;padding:8px 3px 0;
      border-bottom:1px solid rgba(89,58,117,.18);
      background:repeating-linear-gradient(to top,transparent 0,transparent 33px,rgba(89,58,117,.11) 34px,rgba(89,58,117,.11) 35px);
    }
    .dm-stacked-col{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;min-width:0}
    .dm-stacked-col b,.dm-stacked-col span{color:#684f7a;font-size:.63rem;white-space:nowrap}
    .dm-stack-bar{
      display:flex;flex-direction:column-reverse;width:min(34px,84%);height:calc(var(--v) * 1.4px);
      max-height:calc(100% - 38px);flex:0 0 auto;overflow:hidden;border-radius:6px 6px 2px 2px;
      box-shadow:0 3px 8px #44315a15;
    }
    .dm-seg{display:flex;align-items:center;justify-content:center;width:100%;color:#fff;font-size:9px;font-weight:700;line-height:1}
    .dm-legend{display:flex;flex-wrap:wrap;gap:6px 12px;margin-top:10px}
    .dm-legend span{display:inline-flex;align-items:center;gap:5px;color:#624e76;font-size:.62rem}
    .dm-legend i{display:block;width:8px;height:8px;border-radius:2px}

    /* Tile 2 (Top-Left): Exact HR Soft Lilac Hierarchy Diagram (#e6ddf0) */
    .dm-tile-org{background:#e6ddf0}
    .dm-tile-org::before{background:rgba(118,72,150,.11)}
    .dm-tile-org .dm-tile-head{color:#6a4c84}
    .dm-mini-org{display:grid;justify-items:center;gap:0;margin:auto 0;text-align:center;transform:scale(.95);transform-origin:center center}
    .dm-mini-lead{position:relative;display:grid;gap:2px;min-width:168px;padding:9px 16px;border-radius:12px;background:#435f87;color:#fff;box-shadow:5px 5px 0 rgba(63,91,132,.16)}
    .dm-mini-lead small{font-size:.58rem;color:#dce8fa}
    .dm-mini-lead b{font-size:.74rem}
    .dm-mini-lead::after{content:'';position:absolute;bottom:-10px;right:50%;width:2px;height:10px;background:#9caaba}
    .dm-mini-mid{position:relative;display:grid;gap:1px;min-width:136px;margin-top:10px;padding:5px 12px;border:1px solid #dcc5c1;border-right:4px solid #c8796d;border-radius:10px;background:#fff9f8;color:#8b564e;box-shadow:3px 3px 0 rgba(199,121,109,.1)}
    .dm-mini-mid small{font-size:.54rem;color:#9e7d77}
    .dm-mini-mid b{font-size:.64rem}
    .dm-mini-mid::after{content:'';position:absolute;bottom:-14px;right:50%;width:2px;height:14px;background:#9caaba}
    .dm-mini-nodes{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%;padding-top:24px}
    .dm-mini-nodes::before{content:'';position:absolute;top:12px;right:25%;left:25%;height:2px;background:#9caaba}
    .dm-mini-node{position:relative;display:grid;gap:3px;min-height:48px;padding:7px 9px;border-radius:13px;background:#edf1f9;color:#38546e;box-shadow:4px 4px 0 rgba(81,104,128,.1);text-align:right}
    .dm-mini-node::before{content:'';position:absolute;top:-12px;right:50%;width:2px;height:12px;background:#9caaba}
    .dm-mini-node b{display:inline-flex;align-self:start;width:max-content;padding:2px 7px;border-radius:6px;background:rgba(255,255,255,.68);font-size:.6rem;color:#48618b}
    .dm-mini-node span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.63rem;color:#556f85}
    .dm-mini-node:nth-child(2){background:#f7e9e5}.dm-mini-node:nth-child(2) b{color:#a25d54}
    .dm-mini-node:nth-child(3){background:#e5f1ef}.dm-mini-node:nth-child(3) b{color:#39766f}
    .dm-mini-node:nth-child(4){background:#f7f0e1}.dm-mini-node:nth-child(4) b{color:#8c6a31}

    /* Tile 3 (Bottom-Right): Exact HR 4 Stacked Pastel Pill Bars */
    .dm-tile-stack{padding:0!important;background:transparent!important;box-shadow:none!important;cursor:default!important;overflow:visible!important}
    .dm-tile-stack:hover{transform:none!important;box-shadow:none!important}
    .dm-tile-stack::before{display:none!important}
    .dm-stack-list{display:grid;grid-template-rows:repeat(4,minmax(0,1fr));gap:10px;height:100%}
    .dm-stack-item{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;border:0;border-radius:16px;background:#edf1f9;color:#3b5d7d;font:inherit;cursor:pointer;box-shadow:0 8px 18px rgba(48,75,105,.08);transition:transform .16s ease,box-shadow .16s ease}
    .dm-stack-item:hover{transform:translateY(-2px);box-shadow:0 12px 22px rgba(48,75,105,.13)}
    .dm-stack-item:nth-child(2){background:#e5f1ef;color:#39766f}
    .dm-stack-item:nth-child(3){background:#f7e9e5;color:#a25d54}
    .dm-stack-item:nth-child(4){background:#f7f0e1;color:#8c6a31}
    .dm-stack-item b{font-size:.84rem}
    .dm-stack-item span{display:grid;place-items:center;min-width:31px;height:31px;padding:0 7px;border-radius:10px;background:rgba(255,255,255,.72);font-size:.72rem;font-weight:800}

    /* Tile 4 (Bottom-Left): Exact HR Soft Warm Peach Events/Calendar Tile (#f8d7c6) */
    .dm-tile-cal{background:#f8d7c6;color:#633c35}
    .dm-tile-cal::before{background:rgba(191,94,63,.12)}
    .dm-tile-cal .dm-tile-head{color:#965342}
    .dm-cal-list{flex:1 1 auto;display:flex;flex-direction:column;justify-content:space-evenly;margin-top:6px}
    .dm-cal-row{display:grid;grid-template-columns:64px minmax(0,1fr) 9px;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(129,72,56,.15)}
    .dm-cal-row:last-child{border-bottom:0}
    .dm-cal-date{display:grid;place-items:center;min-height:30px;padding:3px 6px;border-radius:9px;background:#fff4ec;color:#814a3e;font-size:.69rem;font-weight:800}
    .dm-cal-copy{display:grid;gap:2px;min-width:0}
    .dm-cal-copy b{color:#5e3730;font-size:.79rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .dm-cal-copy small{color:#8c645a;font-size:.67rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .dm-cal-dot{width:7px;height:7px;border-radius:50%}
    .dm-cal-foot{display:flex;align-items:center;justify-content:space-between;margin-top:6px;padding-top:6px;color:#8d5649;font-size:.7rem;font-weight:800}

    /* Exact HR Independent Subpages (Bubbly #edf1f9 cards) */
    .dm-top{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:20px 0 16px;flex-wrap:wrap}
    .dm-top h2{margin:0;color:#1d3858;font-size:1.12rem}
    .dm-top p{margin:4px 0 0;color:#6c8094;font-size:.77rem}
    .dm-breadcrumb{display:flex;align-items:center;gap:6px;margin-bottom:5px;color:#71859a;font-size:.72rem}
    .dm-breadcrumb button{border:0;padding:0;background:transparent;color:#2d5878;font:inherit;font-weight:800;cursor:pointer}
    .dm-back-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid #d5e2ec;border-radius:10px;padding:7px 12px;background:#f2f7fa;color:#1d496b;font:inherit;font-size:.75rem;font-weight:800;cursor:pointer}
    .dm-back-btn:hover{background:#e4eef5}
    .dm-toolbar-box{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:11px 14px;margin-bottom:14px;border:1px solid #e1eaf0;border-radius:16px;background:#fff;box-shadow:0 6px 16px rgba(48,75,105,.06)}
    .dm-filter{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .dm-input{border:1px solid #d8e4ec;border-radius:10px;padding:7px 10px;background:#fff;font:inherit;font-size:.78rem;min-width:170px}
    .dm-btn-primary{border:0;border-radius:10px;padding:8px 14px;background:#1d496b;color:#fff;font:inherit;font-size:.76rem;font-weight:800;cursor:pointer}
    .dm-cards-list{display:grid;gap:12px}
    .dm-bubbly-card{display:grid;grid-template-columns:minmax(220px,1.25fr) minmax(160px,.9fr) auto;align-items:center;gap:14px;padding:15px 18px;border-radius:18px;background:#edf1f9;color:#294c6c;box-shadow:0 8px 18px rgba(48,75,105,.08);transition:transform .16s ease,box-shadow .16s ease,background .16s ease}
    .dm-bubbly-card:hover{transform:translateY(-2px);background:#e6edf8;box-shadow:0 12px 22px rgba(48,75,105,.13)}
    .dm-card-title{display:flex;align-items:center;gap:11px;min-width:0}
    .dm-avatar{display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:rgba(255,255,255,.82);color:#275574;font-size:.76rem;font-weight:900;flex:0 0 auto}
    .dm-bubbly-card b{display:block;color:#1d496b;font-size:.84rem}
    .dm-bubbly-card small{display:block;margin-top:3px;color:#627c95;font-size:.71rem}
    .dm-badge{display:inline-flex;padding:3px 9px;border-radius:99px;background:#e4f3ed;color:#216d58;font-size:.69rem;font-weight:800}
    .dm-badge.warn{background:#fff3dd;color:#996619}
    .dm-badge.muted{background:#fff;color:#5a7288}
    .dm-card-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end}
    .dm-card-btn{border:0;border-radius:10px;padding:7px 11px;background:rgba(255,255,255,.82);color:#285474;font:inherit;font-size:.72rem;font-weight:800;cursor:pointer;box-shadow:0 2px 6px rgba(48,75,105,.05)}
    .dm-card-btn:hover{background:#fff}
    .dm-prog-bar{width:100%;height:7px;border-radius:99px;background:rgba(255,255,255,.78);overflow:hidden;margin-top:5px}
    .dm-prog-bar i{display:block;height:100%;background:#1d496b;border-radius:99px}
    .dm-thumb{width:54px;height:42px;border-radius:10px;object-fit:cover;flex:0 0 auto}

    /* Exact HR Unified Modal (#dhr-modal-unified geometry) */
    #dm-modal{position:fixed;inset:auto;top:88px;right:220px;bottom:0;left:0;margin:auto;width:min(840px,calc(100vw - 220px - 1.5cm));height:min(540px,calc(100vh - 88px - 1.5cm));max-width:none;max-height:none;padding:0;overflow:hidden;border:0;border-radius:18px;box-shadow:0 24px 70px #11223a4a;direction:rtl}
    body:has(.dm-view.is-active.dm-rail-collapsed) #dm-modal{right:76px;width:min(840px,calc(100vw - 76px - 1.5cm))}
    #dm-modal::backdrop{background:#162a426b;backdrop-filter:blur(4px)}
    #dm-modal>form{display:flex;flex-direction:column;width:100%;height:100%;background:#fff;font:inherit}
    #dm-modal header{display:flex;align-items:center;justify-content:space-between;padding:18px 24px;border-bottom:1px solid #e5edf2}
    #dm-modal header h3{margin:0;color:#1d496b;font-size:.98rem}
    #dm-modal .dm-modal-body{flex:1 1 auto;overflow:auto;padding:20px 24px}
    #dm-modal footer{display:flex;justify-content:flex-end;gap:8px;padding:14px 24px;border-top:1px solid #e5edf2}
    #dm-modal table{width:100%;border-collapse:collapse}
    #dm-modal th,#dm-modal td{padding:10px 12px;border-bottom:1px solid #e8eff3;text-align:right;font-size:.78rem}
    #dm-modal th{color:#6e8295;background:#f8fafc}
    .dm-form{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .dm-field{display:grid;gap:5px}
    .dm-field.full{grid-column:1 / -1}
    .dm-field label{font-size:.73rem;font-weight:800;color:#486279}
    .dm-field input,.dm-field select,.dm-field textarea{border:1px solid #d8e3eb;border-radius:10px;padding:8px 10px;font:inherit;font-size:.8rem}

    @media(max-width:820px){
      .dm-bento{grid-template-columns:1fr;grid-template-rows:none}
      .dm-bubbly-card{grid-template-columns:1fr}
      #dm-modal{top:0;right:0;width:calc(100vw - 24px);height:min(560px,calc(100vh - 24px))}
    }
  `;


  /* --------------------------------------------------------------------------
     3. RENDER HOME (#portal-home) — OPENING REEL, SLIDESHOW, FINAL RENDERS, SPECS
  -------------------------------------------------------------------------- */
  const renderHomeLanding = () => {
    const hero = document.querySelector('#portal-home .portal-hero');
    const main = document.querySelector('#portal-home .portal-main');
    if (!hero || !main || document.querySelector('#portal-home .sh-canvas')) return;
    hero.innerHTML = '';
    main.innerHTML = '';

    const slides = [
      { src: 'assets/photos/pro-1.jpg', title: 'نصب قفسه میلگرد شمع و آرایش ستون‌های اسکلت فلزی', sub: 'کارگاه ساختمان اداری دارایی · بلوار میرداماد' },
      { src: 'assets/photos/pro-2.jpg', title: 'نمای عمومی کارگاه فعال، استقرار جرثقیل و قطعات سازه', sub: 'مدیریت اجرایی و تجهیز محوطه پروژه' },
      { src: 'assets/photos/pro-3.jpg', title: 'ساخت و آماده‌سازی ستون‌های سنگین اسکلت فلزی', sub: 'سالن تولید و رنگ‌آمیزی صنعتی قطعات سازه' },
      { src: 'assets/photos/pro-4.jpg', title: 'عملیات جوشکاری و کنترل کیفیت تیرها و ستون‌ها', sub: 'انطباق اجرایی با نقشه‌های مصوب سازه' },
      { src: 'assets/photos/pro-5.jpg', title: 'جابه‌جایی و استقرار قفسه آرماتور با جرثقیل کارگاه', sub: 'عملیات پایدارسازی و اجرای شمع‌های تاپ‌دان' },
      { src: 'assets/photos/pro-6.jpg', title: 'انتقال و جای‌گذاری ستون‌های فولادی در جبهه کار', sub: 'عملیات نصب اسکلت فلزی بنا' },
      { src: 'assets/photos/pro-7.jpg', title: 'تجهیز کارگاه و استقرار دفاتر فنی و مهندسی سه‌طبقه', sub: 'بخش اداری و نظارت مقیم کارگاه' }
    ];

    const finalRenders = [
      { src: 'assets/renders/render-hero-wide.jpg', label: 'نمای روز', title: 'نمای شاخص روز ساختمان جدید اداره‌کل امور اقتصادی و دارایی' },
      { src: 'assets/renders/render-night.jpg', label: 'نمای شب', title: 'نمای شب و نورپردازی معماری پوسته و آتریوم مرکزی' },
      { src: 'assets/renders/render-nw.jpg', label: 'ویو شمال غربی', title: 'دید شمال غربی، قوس ورودی و فضای سبز آتریوم' },
      { src: 'assets/renders/render-aerial.jpg', label: 'دید پرنده', title: 'جانمایی حجمی و دید پرنده در بافت شهری بلوار میرداماد' }
    ];

    const galleryPhotos = [
      { src: 'assets/photos/pro-8.jpg', title: 'سالن کارخانه ساخت قطعات اسکلت فلزی', sub: 'تولید صنعتی سازه' },
      { src: 'assets/photos/pro-12.jpg', title: 'کنترل تراز و بازرسی ستون نصب‌شده در کارگاه', sub: 'اجرا و کنترل کیفیت' },
      { src: 'assets/photos/pro-9.jpg', title: 'محوطه حفاری و عملیات خاکی کارگاه', sub: 'آماده‌سازی و گودبرداری' },
      { src: 'assets/photos/pro-10.jpg', title: 'نشست فنی و هماهنگی مهندسی در دفتر کارگاه', sub: 'مدیریت و نظارت' },
      { src: 'assets/photos/pro-11.jpg', title: 'داربست‌بندی و ایمن‌سازی جبهه تخریب بنای پیشین', sub: 'مرحله تخریب' },
      { src: 'assets/photos/site-8.jpg', title: 'بستن اتصالات پیچ‌ومهره‌ای پرمقاومت ستون‌ها', sub: 'نصب اسکلت فلزی' }
    ];

    const reelUrl = 'https://www.instagram.com/reel/DgxlueiouIj/?lqvp=cnptcnFzZjM0Y2Fl';
    const reelEmbed = 'https://www.instagram.com/reel/DgxlueiouIj/embed/';

    const canvas = document.createElement('div');
    canvas.className = 'sh-canvas';
    canvas.innerHTML = `
      <section class="sh-hero">
        <div class="sh-hero-backdrop" aria-hidden="true">
          <img src="assets/photos/pro-1.jpg" alt="">
        </div>

        <div class="sh-hero-grid">
          <div>
            <div class="sh-loc-badge"><i class="sh-loc-dot"></i><span>تهران، منطقه ۳ · بلوار میرداماد، نبش خیابان رازان جنوبی</span></div>
            <h1 class="sh-hero-title">
              ساختمان اداری جدید
              <span>اداره‌کل امور اقتصادی و دارایی استان تهران</span>
            </h1>
            <p class="sh-hero-lead">پروژه تخریب و احداث ساختمان اداری ۱۴ طبقه در زیربنای ۷٬۴۵۳ متر مربع (۶ طبقه زیرزمین، همکف و ۷ طبقه اداری) با سازه اسکلت فلزی و گودبرداری عمیق به روش تاپ‌دان، با اجرای شرکت مهندسی سمندیس.</p>
            <div class="sh-hero-facts">
              <span class="sh-fact-pill"><b>۷٬۴۵۳ متر مربع</b>زیربنای کل</span>
              <span class="sh-fact-pill"><b>۱۴ طبقه</b>۶ زیرزمین، همکف و ۷ اداری</span>
              <span class="sh-fact-pill"><b>اسکلت فلزی</b>گودبرداری تاپ‌دان</span>
            </div>
            <div class="sh-hero-cta-row">
              <button type="button" class="sh-btn-primary" data-sh-scroll="#sh-slideshow-sec">مشاهده روند کارگاه ↓</button>
              <button type="button" class="sh-btn-subtle" data-sh-scroll="#sh-render-sec">نمای نهایی ساختمان</button>
            </div>
          </div>

          <div class="sh-reel-col">
            <a class="sh-reel-frame" id="sh-reel-card" href="${reelUrl}" target="_blank" rel="noopener" title="پخش ویدیوی معرفی پروژه در اینستاگرام">
              <div class="sh-reel-poster is-active"><img src="assets/photos/pro-1.jpg" alt="نصب قفسه میلگرد و ستون‌های فولادی"></div>
              <div class="sh-reel-poster"><img src="assets/renders/render-hero-wide.jpg" alt="نمای نهایی ساختمان اداری دارایی"></div>
              <div class="sh-reel-poster"><img src="assets/photos/pro-6.jpg" alt="اجرای اسکلت فلزی در کارگاه"></div>
              <div class="sh-reel-poster"><img src="assets/renders/render-night.jpg" alt="نورپردازی شب ساختمان دارایی"></div>
              <div class="sh-reel-shade"></div>
              <div class="sh-reel-top">
                <span class="sh-reel-chip"><i></i>ویدیوی معرفی پروژه</span>
                <span class="sh-reel-chip">Instagram Reel ↗</span>
              </div>
              <div class="sh-reel-center">
                <span class="sh-reel-play-ico" aria-hidden="true">▶</span>
              </div>
              <div class="sh-reel-bottom">
                <b>گزارش ویدیویی اجرای پروژه دارایی میرداماد</b>
                <span><span>عملیات تاپ‌دان و اسکلت فلزی</span><span>پخش ویدیو ←</span></span>
              </div>
            </a>
            <div class="sh-reel-foot">
              <span>لینک رسمی ویدیو در اینستاگرام</span>
              <a href="${reelUrl}" target="_blank" rel="noopener">باز کردن ویدیو ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section class="sh-sec sh-reveal" id="sh-slideshow-sec">
        <div class="sh-sec-head">
          <div>
            <h2>روند اجرای عملیات کارگاه</h2>
            <p>تصاویری از مراحل تجهیز کارگاه، ساخت قطعات اسکلت فلزی در کارخانه، اجرای شمع‌ها و نصب ستون‌ها</p>
          </div>
        </div>

        <div class="sh-slide-wrap">
          <div class="sh-slide-stage" id="sh-slide-stage">
            ${slides.map((s, idx) => `
              <div class="sh-slide ${idx === 0 ? 'is-active' : ''}" data-slide-idx="${idx}">
                <img src="${s.src}" alt="${esc(s.title)}">
                <div class="sh-slide-meta">
                  <b>${esc(s.title)}</b>
                  <small>${esc(s.sub)}</small>
                </div>
              </div>
            `).join('')}
            <div class="sh-slide-progress"><i id="sh-slide-bar"></i></div>
          </div>

          <div class="sh-slide-controls">
            <div class="sh-slide-dots" id="sh-slide-dots">
              ${slides.map((_, idx) => `<button type="button" class="sh-dot ${idx === 0 ? 'is-active' : ''}" data-dot-idx="${idx}" aria-label="اسلاید ${idx + 1}"></button>`).join('')}
            </div>
            <div class="sh-slide-nav">
              <span class="sh-slide-count" id="sh-slide-count">۱ از ${fa.format(slides.length)}</span>
              <button type="button" class="sh-slide-btn" id="sh-slide-prev" aria-label="تصویر قبلی">→</button>
              <button type="button" class="sh-slide-btn" id="sh-slide-next" aria-label="تصویر بعدی">←</button>
            </div>
          </div>
        </div>
      </section>

      <section class="sh-sec sh-reveal" id="sh-about-sec">
        <div class="sh-overview-grid">
          <div class="sh-prose">
            <h2>معرفی پروژه</h2>
            <p>پروژه تخریب و احداث ساختمان اداری جدید اداره‌کل امور اقتصادی و دارایی استان تهران، با کارفرمایی اداره‌کل امور اقتصادی و دارایی، طراحی معماری مهندسین مشاور پارامادان، خدمات نظارت مهندسین مشاور طرح و برنامه پارس و اجرای شرکت مهندسی سمندیس در زمینی به مساحت ۸۲۳ متر مربع در منطقه ۳ تهران (بلوار میرداماد، نبش خیابان رازان جنوبی) در دست احداث است.</p>
            <p>بنای جدید در ۱۴ طبقه شامل ۶ طبقه زیرزمین، طبقه همکف و ۷ طبقه اداری با زیربنای کل ۷٬۴۵۳ متر مربع و سازه اسکلت فلزی طراحی شده است. به‌دلیل قرارگیری ملک در بافت شهری متراکم و مجاورت با مسیر خط ۱ مترو تهران، عملیات گودبرداری و پایدارسازی طبقات زیرزمینی با بهره‌گیری از روش مهندسی تاپ‌دان (Top-Down) و پایش مستمر ژئوتکنیک انجام می‌شود.</p>
            <p>این ساختمان افزون بر فضاهای اداری استاندارد، دارای ۵۰ واحد پارکینگ در طبقات زیرزمین (از جمله پارکینگ ویژه معلولین)، آتریوم و گلخانه مرکزی، نمازخانه، فضای سبز در محوطه و بام، و سامانه‌های یکپارچه تأسیسات مکانیکی، برقی و ایمنی حریق مطابق مقررات ملی ساختمان است.</p>
          </div>

          <aside class="sh-spec-card">
            <h3>مشخصات کلی بنا</h3>
            <div class="sh-spec-list">
              <div class="sh-spec-row"><span>کارفرما</span><b>اداره‌کل امور اقتصادی و دارایی استان تهران</b></div>
              <div class="sh-spec-row"><span>پیمانکار و مجری</span><b>شرکت مهندسی سمندیس</b></div>
              <div class="sh-spec-row"><span>مشاور معماری</span><b>مهندسین مشاور پارامادان</b></div>
              <div class="sh-spec-row"><span>مشاور نظارت</span><b>مهندسین مشاور طرح و برنامه پارس</b></div>
              <div class="sh-spec-row"><span>زیربنای کل</span><b>۷٬۴۵۳ متر مربع</b></div>
              <div class="sh-spec-row"><span>مساحت زمین</span><b>۸۲۳ متر مربع</b></div>
              <div class="sh-spec-row"><span>تعداد طبقات</span><b>۱۴ طبقه (۶ زیرزمین، همکف، ۷ اداری)</b></div>
              <div class="sh-spec-row"><span>سیستم سازه و گود</span><b>اسکلت فلزی · گودبرداری تاپ‌دان</b></div>
              <div class="sh-spec-row"><span>ظرفیت پارکینگ</span><b>۵۰ واحد پارکینگ</b></div>
              <div class="sh-spec-row"><span>مدت اجرا و تضمین</span><b>۱۸ ماه اجرا · ۲۴ ماه تضمین</b></div>
            </div>
          </aside>
        </div>
      </section>

      <section class="sh-sec sh-reveal" id="sh-render-sec">
        <div class="sh-render-box">
          <div class="sh-render-head">
            <div>
              <h2>نمای نهایی ساختمان</h2>
              <p>طرح مصوب پوسته معماری، آتریوم مرکزی، نورپردازی شبانه و استقرار حجم در بلوار میرداماد</p>
            </div>
            <div class="sh-render-tabs" id="sh-render-tabs" role="tablist">
              ${finalRenders.map((r, idx) => `<button type="button" class="sh-render-tab ${idx === 0 ? 'is-active' : ''}" data-render-idx="${idx}">${esc(r.label)}</button>`).join('')}
            </div>
          </div>

          <div class="sh-render-main">
            <div class="sh-render-stage" id="sh-render-stage" title="مشاهده تصویر در اندازه کامل">
              <img id="sh-render-img" src="${finalRenders[0].src}" alt="${esc(finalRenders[0].title)}">
              <span class="sh-render-cap" id="sh-render-cap">${esc(finalRenders[0].title)}</span>
            </div>
            <div class="sh-render-thumbs" id="sh-render-thumbs">
              ${finalRenders.map((r, idx) => `
                <button type="button" class="sh-render-thumb ${idx === 0 ? 'is-active' : ''}" data-render-idx="${idx}">
                  <img src="${r.src}" alt="${esc(r.title)}">
                  <span>${esc(r.label)}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="sh-sec sh-reveal" id="sh-gallery-sec">
        <div class="sh-sec-head">
          <div>
            <h2>تصاویر منتخب کارگاه و کارخانه</h2>
            <p>مجموعه‌ای از مراحل ساخت اسکلت در کارخانه، تخریب، حفاری و عملیات اجرایی در محل پروژه</p>
          </div>
        </div>

        <div class="sh-gal-grid">
          ${galleryPhotos.map((item, idx) => `
            <figure class="sh-gal-item" data-sh-lb="gallery:${idx}">
              <div class="sh-gal-photo"><img src="${item.src}" alt="${esc(item.title)}"></div>
              <figcaption class="sh-gal-cap">
                <span>${esc(item.title)}</span>
                <small>${esc(item.sub)}</small>
              </figcaption>
            </figure>
          `).join('')}
        </div>
      </section>

      <section class="sh-sec sh-reveal" id="sh-geo-sec">
        <div class="sh-loc-card">
          <div class="sh-loc-info">
            <h2>موقعیت مکانی پروژه</h2>
            <p class="sh-loc-address">تهران، منطقه ۳، بلوار میرداماد، نبش خیابان رازان جنوبی (شهید بهزاد حصاری)</p>
            <p class="sh-loc-note">ملک پروژه در ضلع جنوبی محور بلوار میرداماد و در مجاورت مسیر خط ۱ مترو تهران قرار دارد و دارای دسترسی مستقیم از بزرگراه مدرس و خیابان شریعتی است.</p>
            <div class="sh-loc-coords">
              <div><small>عرض جغرافیایی:</small><b>35.7579° N</b></div>
              <div><small>طول جغرافیایی:</small><b>51.4397° E</b></div>
            </div>
            <div>
              <a class="sh-btn-primary" href="https://maps.google.com/?q=35.7579,51.4397" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center;gap:6px">مشاهده موقعیت روی نقشه گوگل ↗</a>
            </div>
          </div>

          <div class="sh-geo-map" aria-label="نقشه موقعیت پروژه در بلوار میرداماد نبش رازان جنوبی">
            <svg viewBox="0 0 500 245" xmlns="http://www.w3.org/2000/svg">
              <rect width="500" height="245" fill="#0f2234"/>
              <g stroke="rgba(255,255,255,.07)" stroke-width="1">
                <line x1="0" y1="45" x2="500" y2="45"/><line x1="0" y1="90" x2="500" y2="90"/>
                <line x1="0" y1="135" x2="500" y2="135"/><line x1="0" y1="180" x2="500" y2="180"/>
                <line x1="70" y1="0" x2="70" y2="245"/><line x1="140" y1="0" x2="140" y2="245"/>
                <line x1="210" y1="0" x2="210" y2="245"/><line x1="280" y1="0" x2="280" y2="245"/>
                <line x1="350" y1="0" x2="350" y2="245"/><line x1="420" y1="0" x2="420" y2="245"/>
              </g>
              <path d="M 0 118 L 500 112" stroke="rgba(255,255,255,.2)" stroke-width="15"/>
              <path d="M 0 118 L 500 112" stroke="#ffe14f" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="8 6"/>
              <path d="M 104 0 L 94 245" stroke="rgba(255,255,255,.14)" stroke-width="11"/>
              <path d="M 404 0 L 394 245" stroke="rgba(255,255,255,.14)" stroke-width="10"/>
              <path d="M 262 115 L 248 245" stroke="rgba(255,255,255,.16)" stroke-width="8"/>

              <circle class="sh-radar-ring" cx="256" cy="126" r="24" fill="none" stroke="#ffe14f" stroke-width="1.8"/>
              <circle class="sh-radar-ring delay" cx="256" cy="126" r="24" fill="none" stroke="#ffe14f" stroke-width="1.4"/>
              <circle cx="256" cy="126" r="10" fill="#ffe14f" stroke="#0f2234" stroke-width="3"/>

              <rect x="164" y="54" width="184" height="28" rx="9" fill="#ffe14f"/>
              <text x="256" y="72" text-anchor="middle" fill="#13263a" font-size="11" font-family="Ravi,Tahoma,sans-serif" font-weight="800">ساختمان اداری دارایی (نبش رازان)</text>
              <text x="444" y="102" text-anchor="middle" fill="#c3d7e8" font-size="10" font-family="Ravi,Tahoma,sans-serif">بلوار میرداماد</text>
              <text x="295" y="198" text-anchor="middle" fill="#b3cbe0" font-size="9.5" font-family="Ravi,Tahoma,sans-serif">خیابان رازان جنوبی</text>
              <text x="102" y="24" text-anchor="middle" fill="#89a8c2" font-size="9.5" font-family="Ravi,Tahoma,sans-serif">بزرگراه مدرس</text>
              <text x="398" y="24" text-anchor="middle" fill="#89a8c2" font-size="9.5" font-family="Ravi,Tahoma,sans-serif">خیابان شریعتی</text>
              <g transform="translate(32,32)">
                <circle r="15" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.28)"/>
                <text y="4" text-anchor="middle" fill="#ffe14f" font-size="10" font-weight="800" font-family="sans-serif">N</text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      <footer class="sh-footer">
        <strong>شرکت مهندسی سمندیس · ساختمان اداری جدید اداره‌کل امور اقتصادی و دارایی استان تهران</strong>
        <span>تهران، منطقه ۳، بلوار میرداماد، نبش خیابان رازان جنوبی</span>
      </footer>
    `;
    hero.append(canvas);
    main.hidden = true;
    document.querySelector('#portal-home .portal-footer')?.setAttribute('hidden', 'true');

    // Lightbox Modal
    let lb = document.querySelector('#sh-lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'sh-lightbox';
      lb.className = 'sh-lightbox';
      lb.innerHTML = `
        <div class="sh-lb-card">
          <div class="sh-lb-media"><img id="sh-lb-img" alt=""></div>
          <div class="sh-lb-foot">
            <b id="sh-lb-title"></b>
            <div class="sh-lb-btns">
              <button type="button" class="sh-lb-btn" id="sh-lb-prev">قبلی</button>
              <button type="button" class="sh-lb-btn" id="sh-lb-next">بعدی</button>
              <button type="button" class="sh-lb-btn" id="sh-lb-close">بستن ✕</button>
            </div>
          </div>
        </div>
      `;
      document.body.append(lb);
    }

    const lbCollections = { slides, renders: finalRenders, gallery: galleryPhotos };
    let lbKey = 'slides';
    let lbIdx = 0;
    const openLb = (key, idx) => {
      const list = lbCollections[key] || slides;
      lbKey = key;
      lbIdx = ((idx % list.length) + list.length) % list.length;
      const item = list[lbIdx];
      lb.querySelector('#sh-lb-img').src = item.src;
      lb.querySelector('#sh-lb-img').alt = item.title;
      lb.querySelector('#sh-lb-title').textContent = `${item.title} (${fa.format(lbIdx + 1)} از ${fa.format(list.length)})`;
      lb.classList.add('open');
    };
    lb.querySelector('#sh-lb-prev').onclick = () => openLb(lbKey, lbIdx - 1);
    lb.querySelector('#sh-lb-next').onclick = () => openLb(lbKey, lbIdx + 1);
    lb.querySelector('#sh-lb-close').onclick = () => lb.classList.remove('open');
    lb.onclick = (e) => { if (e.target === lb) lb.classList.remove('open'); };
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') lb.classList.remove('open');
      if (e.key === 'ArrowRight') openLb(lbKey, lbIdx - 1);
      if (e.key === 'ArrowLeft') openLb(lbKey, lbIdx + 1);
    });

    // Automatic + Interactive Slideshow Controller
    let slideIdx = 0;
    let slidePaused = false;
    const slideStage = canvas.querySelector('#sh-slide-stage');
    const slideEls = Array.from(canvas.querySelectorAll('.sh-slide'));
    const dotEls = Array.from(canvas.querySelectorAll('#sh-slide-dots .sh-dot'));
    const countEl = canvas.querySelector('#sh-slide-count');
    const barEl = canvas.querySelector('#sh-slide-bar');

    const restartBar = () => {
      if (!barEl) return;
      barEl.style.animation = 'none';
      void barEl.offsetWidth;
      barEl.style.animation = 'shSlideBar 4.8s linear infinite';
    };

    const goSlide = (next) => {
      slideIdx = ((next % slides.length) + slides.length) % slides.length;
      slideEls.forEach((el, i) => el.classList.toggle('is-active', i === slideIdx));
      dotEls.forEach((el, i) => el.classList.toggle('is-active', i === slideIdx));
      if (countEl) countEl.textContent = `${fa.format(slideIdx + 1)} از ${fa.format(slides.length)}`;
      restartBar();
    };

    canvas.querySelector('#sh-slide-prev')?.addEventListener('click', () => goSlide(slideIdx - 1));
    canvas.querySelector('#sh-slide-next')?.addEventListener('click', () => goSlide(slideIdx + 1));
    dotEls.forEach((d) => d.addEventListener('click', () => goSlide(Number(d.dataset.dotIdx))));
    slideStage?.addEventListener('mouseenter', () => { slidePaused = true; });
    slideStage?.addEventListener('mouseleave', () => { slidePaused = false; });
    slideStage?.addEventListener('click', () => openLb('slides', slideIdx));

    setInterval(() => {
      if (!slidePaused && !document.querySelector('.section-space.is-active') && !lb.classList.contains('open')) {
        goSlide(slideIdx + 1);
      }
    }, 4800);

    // Final Building Render Switcher
    let activeRender = 0;
    const renderImg = canvas.querySelector('#sh-render-img');
    const renderCap = canvas.querySelector('#sh-render-cap');
    const selectRender = (idx) => {
      activeRender = ((idx % finalRenders.length) + finalRenders.length) % finalRenders.length;
      const item = finalRenders[activeRender];
      if (renderImg) { renderImg.src = item.src; renderImg.alt = item.title; }
      if (renderCap) renderCap.textContent = item.title;
      canvas.querySelectorAll('[data-render-idx]').forEach((b) => b.classList.toggle('is-active', Number(b.dataset.renderIdx) === activeRender));
    };
    canvas.querySelectorAll('[data-render-idx]').forEach((btn) => {
      btn.addEventListener('click', () => selectRender(Number(btn.dataset.renderIdx)));
    });
    canvas.querySelector('#sh-render-stage')?.addEventListener('click', () => openLb('renders', activeRender));

    // Gallery Lightbox Triggers
    canvas.querySelectorAll('[data-sh-lb]').forEach((el) => {
      el.addEventListener('click', () => {
        const [k, i] = el.dataset.shLb.split(':');
        openLb(k, Number(i));
      });
    });

    // Smooth Scroll Anchors
    canvas.querySelectorAll('[data-sh-scroll]').forEach((btn) => {
      btn.addEventListener('click', () => {
        canvas.querySelector(btn.dataset.shScroll)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Hero animated reel poster cycle
    const reelPosters = Array.from(canvas.querySelectorAll('#sh-reel-card .sh-reel-poster'));
    let reelIdx = 0;
    if (reelPosters.length > 1) {
      setInterval(() => {
        if (document.querySelector('.section-space.is-active')) return;
        reelIdx = (reelIdx + 1) % reelPosters.length;
        reelPosters.forEach((p, i) => p.classList.toggle('is-active', i === reelIdx));
      }, 3600);
    }

    // Scroll Reveal Observer
    const reveals = canvas.querySelectorAll('.sh-reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.02, rootMargin: '0px 0px 80px 0px' });
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
  };

  /* --------------------------------------------------------------------------
     4. DATA STORE FOR TECHNICAL, ADMIN, PROJECT CONTROL
  -------------------------------------------------------------------------- */
  const defaultStore = () => ({
    technical: {
      drawings: [
        { id: 'd1', code: 'ST-SHP-042', title: 'نقشه‌های کارگاهی ستون‌ها و بادبند تراز ۲- تا ۲+', discipline: 'سازه فلزی', rev: 'Rev.03', status: 'approved', date: '۱۴۰۵/۰۹/۱۲' },
        { id: 'd2', code: 'AR-DET-018', title: 'جزئیات اجرایی پوسته نما و اتصال شیشه', discipline: 'معماری', rev: 'Rev.02', status: 'review', date: '۱۴۰۵/۰۹/۱۴' },
        { id: 'd3', code: 'GT-TOP-011', title: 'کنترل شمع‌ها و نشست جداره شمالی گود', discipline: 'ژئوتکنیک', rev: 'Rev.04', status: 'approved', date: '۱۴۰۵/۰۹/۰۸' },
        { id: 'd4', code: 'ME-SLB-027', title: 'مسیرگذاری داکت‌ها و اسلیو سقف طبقه سوم', discipline: 'تأسیسات', rev: 'Rev.01', status: 'pending', date: '۱۴۰۵/۰۹/۱۶' }
      ],
      statements: [
        { id: 's1', code: 'IPC-12', title: 'صورت‌وضعیت موقت شماره ۱۲ (آبان ۱۴۰۵)', period: 'آبان ۱۴۰۵', amount: '۴۸٫۶ میلیارد ریال', status: 'review' },
        { id: 's2', code: 'IPC-11', title: 'صورت‌وضعیت موقت شماره ۱۱ (مهر ۱۴۰۵)', period: 'مهر ۱۴۰۵', amount: '۴۲٫۱ میلیارد ریال', status: 'approved' },
        { id: 's3', code: 'ADJ-03', title: 'تعدیل سه‌ماهه دوم سال ۱۴۰۵', period: 'تابستان ۱۴۰۵', amount: '۹٫۸ میلیارد ریال', status: 'approved' },
        { id: 's4', code: 'MTR-09', title: 'ریزمتره و صورت‌جلسه وزن اسکلت فلزی', period: 'آذر ۱۴۰۵', amount: '۱۸۶ تن', status: 'pending' }
      ],
      rfis: [
        { id: 'r1', code: 'RFI-084', title: 'تطبیق ضخامت ورق اتصال تیرهای اصلی محور C-4', target: 'مشاور سازه', due: '۱۴۰۵/۰۹/۲۰', status: 'review' },
        { id: 'r2', code: 'RFI-083', title: 'تعیین تراز نهایی کف‌سازی لابی ورودی', target: 'مشاور معماری', due: '۱۴۰۵/۰۹/۱۸', status: 'pending' },
        { id: 'r3', code: 'RFI-081', title: 'جزئیات عبور لوله آتش‌نشانی از تیر لانه زنبوری', target: 'ناظر تأسیسات', due: '۱۴۰۵/۰۹/۱۰', status: 'approved' }
      ],
      qc: [
        { id: 'q1', code: 'QC-119', title: 'آزمایش غیرمخرب جوش (UT/MT) ستون‌های طبقه همکف', lab: 'آزمایشگاه گرانطین', result: 'تأیید کامل', status: 'approved' },
        { id: 'q2', code: 'QC-118', title: 'نمونه‌گیری و تست مقاومت ۲۸ روزه بتن شمع‌های شرقی', lab: 'آزمایشگاه گرانطین', result: '۳۸۵ kg/cm²', status: 'approved' },
        { id: 'q3', code: 'QC-117', title: 'کنترل گشتاور پیچ‌های پرمقاومت A490 وصله‌ها', lab: 'واحد QC کارگاه', result: 'در حال پایش', status: 'review' }
      ],
      events: [
        { date: '۱۸ آذر', title: 'ارسال شاپ‌دراوینگ سقف سوم', sub: 'دفتر فنی · تحویل به مشاور', color: '#72568d' },
        { date: '۲۰ آذر', title: 'بازدید ناظر عالیه اسکلت فلزی', sub: '۱۰:۰۰ · جبهه محور C و D', color: '#319582' },
        { date: '۲۴ آذر', title: 'تحویل صورت‌وضعیت شماره ۱۲', sub: 'تکمیل ریزمتره و پیوست‌ها', color: '#cf9d3f' }
      ]
    },
    admin: {
      letters: [
        { id: 'l1', number: 'سم-۱۴۰۵/۴۱۲', title: 'ارسال صورت‌وضعیت شماره ۱۲ جهت رسیدگی مشاور', party: 'مشاور طرح', kind: 'صادره', date: '۱۴۰۵/۰۹/۱۵', status: 'approved' },
        { id: 'l2', number: 'د-۱۴۰۵/۸۸۹', title: 'ابلاغ صورت‌جلسه بازدید دوره‌ای کارفرما از کارگاه', party: 'اداره‌کل دارایی', kind: 'وارده', date: '۱۴۰۵/۰۹/۱۳', status: 'review' },
        { id: 'l3', number: 'سم-۱۴۰۵/۴۰۵', title: 'درخواست تمدید مجوز تردد شبانه جرثقیل و حمل تیرآهن', party: 'شهرداری منطقه ۳', kind: 'صادره', date: '۱۴۰۵/۰۹/۱۰', status: 'pending' },
        { id: 'l4', number: 'سم-۱۴۰۵/۳۹۹', title: 'ارسال لیست بیمه و مفاصاحساب آبان‌ماه ۱۴۰۵', party: 'شعبه تأمین اجتماعی', kind: 'صادره', date: '۱۴۰۵/۰۹/۰۵', status: 'approved' }
      ],
      contracts: [
        { id: 'c1', code: 'CNT-01', title: 'پیمان اصلی احداث ساختمان دارایی میرداماد', party: 'اداره‌کل امور اقتصادی و دارایی', note: 'قرارداد ۱۰۵/۸۳۸۲ · ۱۸ ماه شمسی', status: 'approved' },
        { id: 'c2', code: 'SUB-01', title: 'قرارداد ساخت و نصب اسکلت فلزی', party: 'ساتراپ فلز ایرانیان', note: 'فعال · در مرحله نصب طبقات میانی', status: 'approved' },
        { id: 'c3', code: 'SUB-02', title: 'قرارداد گودبرداری و اجرای تاپ‌دان', party: 'ماندگار خاک سازه ایرانیان', note: 'فعال · کنترل سازه نگهبان', status: 'approved' },
        { id: 'c4', code: 'SUB-03', title: 'قرارداد خدمات آزمایشگاه و ژئوتکنیک', party: 'شرکت گرانطین', note: 'تست‌های جوش، بتن و پایش نشست', status: 'review' }
      ],
      logistics: [
        { id: 'g1', code: 'PR-209', title: 'تأمین پیچ و مهره پرمقاومت گرید ۱۰.۹', unit: 'اجرا · اسکلت', date: '۱۴۰۵/۰۹/۱۷', status: 'review' },
        { id: 'g2', code: 'PR-206', title: 'تجهیزات ایمنی کار در ارتفاع و هارنس', unit: 'واحد HSE', date: '۱۴۰۵/۰۹/۱۲', status: 'approved' },
        { id: 'g3', code: 'PR-204', title: 'کابل و لوله‌های HDPE عبور تأسیسات', unit: 'تأسیسات کارگاه', date: '۱۴۰۵/۰۹/۰۹', status: 'approved' }
      ],
      minutes: [
        { id: 'm1', code: 'MOM-34', title: 'صورت‌جلسه هماهنگی هفتگی کارگاه با حضور کارفرما', date: '۱۴۰۵/۰۹/۱۴', owner: 'رضا افشار', status: 'approved' },
        { id: 'm2', code: 'MOM-33', title: 'صورت‌جلسه رفع تداخل داکت‌های تأسیسات و تیرهای فرعی', date: '۱۴۰۵/۰۹/۰۹', owner: 'احمدرضا محمدامری', status: 'approved' },
        { id: 'm3', code: 'MOM-32', title: 'بازدید ایمنی و الزامات تجهیز کارگاه زمستانی', date: '۱۴۰۵/۰۹/۰۴', owner: 'احسان شاهین‌زاده', status: 'review' }
      ],
      events: [
        { date: '۱۷ آذر', title: 'جلسه هماهنگی هفتگی کارگاه', sub: '۱۰:۰۰ · دفتر کارگاه میرداماد', color: '#72568d' },
        { date: '۲۱ آذر', title: 'ارسال لیست بیمه و اسناد پیمان', sub: 'واحد اداری و مالی', color: '#319582' },
        { date: '۲۶ آذر', title: 'پیگیری مجوز حمل شبانه سازه', sub: 'شهرداری منطقه ۳ تهران', color: '#cf9d3f' }
      ]
    },
    control: {
      schedule: [
        { id: 'w1', code: 'WBS-01', title: 'گودبرداری و پایدارسازی تاپ‌دان', baseline: '۹۵٪ برنامه', progress: 92, note: 'پایش مستمر ابزار دقیق', status: 'approved' },
        { id: 'w2', code: 'WBS-02', title: 'ساخت و نصب اسکلت فلزی طبقات', baseline: '۷۰٪ برنامه', progress: 64, note: 'تکمیل وصله‌های ستون‌ها', status: 'review' },
        { id: 'w3', code: 'WBS-03', title: 'اجرای عرشه فولادی و بتن سقف‌ها', baseline: '۵۵٪ برنامه', progress: 48, note: 'آماده‌سازی سقف طبقه سوم', status: 'review' },
        { id: 'w4', code: 'WBS-04', title: 'آماده‌سازی زیرساخت تأسیسات مکانیکی و برقی', baseline: '۳۵٪ برنامه', progress: 31, note: 'اجرای اسلیوها و کانال‌ها', status: 'pending' }
      ],
      dailyReports: [
        { id: 'dr1', date: '۱۴۰۵/۰۹/۱۶', title: 'نصب و آچارکشی ستون‌های محور B و C · آزمایش جوش', crew: '۴۷ نفر فعال', weather: 'صاف · ۱۲°', photo: 'assets/photos/site-8.jpg', status: 'approved' },
        { id: 'dr2', date: '۱۴۰۵/۰۹/۱۵', title: 'عملیات حفاری و تثبیت جبهه شرقی گود', crew: '۴۴ نفر فعال', weather: 'نیمه‌ابری · ۱۰°', photo: 'assets/photos/site-4.jpg', status: 'approved' },
        { id: 'dr3', date: '۱۴۰۵/۰۹/۱۴', title: 'آرماتوربندی، آماده‌سازی مسیر لوله‌های HDPE و نظارت کارگاه', crew: '۴۵ نفر فعال', weather: 'صاف · ۱۱°', photo: 'assets/photos/site-1.jpg', status: 'approved' },
        { id: 'dr4', date: '۱۴۰۵/۰۹/۱۳', title: 'سنگ‌زنی و آماده‌سازی اتصالات جوشی تیرهای اصلی', crew: '۴۲ نفر فعال', weather: 'صاف · ۱۳°', photo: 'assets/photos/site-7.jpg', status: 'review' }
      ],
      actions: [
        { id: 'a1', code: 'ACT-19', title: 'اخذ پاسخ نهایی استعلام RFI-084 از مشاور سازه', owner: 'دفتر فنی', due: '۱۴۰۵/۰۹/۲۰', status: 'pending' },
        { id: 'a2', code: 'ACT-18', title: 'تکمیل تأمین پیچ‌های پرمقاومت فاز دوم اسکلت', owner: 'تدارکات و اداری', due: '۱۴۰۵/۰۹/۲۲', status: 'review' },
        { id: 'a3', code: 'ACT-17', title: 'به‌روزرسانی لایحه تأخیرات مجاز فصل پاییز', owner: 'کنترل پروژه', due: '۱۴۰۵/۰۹/۲۵', status: 'review' },
        { id: 'a4', code: 'ACT-16', title: 'تطبیق کامل برنامه شیفت عصر پیمانکار فلز', owner: 'سرپرست کارگاه', due: '۱۴۰۵/۰۹/۱۵', status: 'approved' }
      ],
      approvals: [
        { id: 'ap1', code: 'GOV-07', title: 'مصوبه کمیته فنی کارفرما بابت تغییرات معماری نما', org: 'اداره‌کل دارایی', date: '۱۴۰۵/۰۹/۰۲', status: 'approved' },
        { id: 'ap2', code: 'GOV-08', title: 'مجوز انشعاب برق سه‌فاز دائم کارگاهی', org: 'توزیع برق تهران', date: '۱۴۰۵/۰۹/۱۱', status: 'review' },
        { id: 'ap3', code: 'CLM-02', title: 'مستندات لایحه تمدید مدت پیمان ناشی از معارضات شهری', org: 'مشاور و کارفرما', date: '۱۴۰۵/۰۹/۱۴', status: 'pending' }
      ],
      events: [
        { date: '۱۸ آذر', title: 'تحویل گزارش پیشرفت هفتگی', sub: 'ارسال به مدیریت و کارفرما', color: '#72568d' },
        { date: '۲۲ آذر', title: 'به‌روزرسانی برنامه زمان‌بندی مبنا', sub: 'پایش مسیر بحرانی اسکلت', color: '#319582' },
        { date: '۲۹ آذر', title: 'جمع‌بندی گزارش ماهانه آذرماه', sub: 'واحد کنترل پروژه', color: '#cf9d3f' }
      ]
    }
  });

  let store;
  try { store = JSON.parse(localStorage.getItem(STORE)) || defaultStore(); } catch { store = defaultStore(); }
  const saveStore = () => localStorage.setItem(STORE, JSON.stringify(store));
  const badgeHtml = (st) => {
    const map = { approved: ['تأیید شده', ''], review: ['در حال بررسی', 'warn'], pending: ['نیازمند پیگیری', 'muted'] };
    const [txt, cls] = map[st] || [st, 'muted'];
    return `<span class="dm-badge ${cls}">${txt}</span>`;
  };

  /* Shared HR-Exact Unified Modal */
  const ensureModal = () => {
    let dlg = document.querySelector('#dm-modal');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'dm-modal';
      document.body.append(dlg);
    }
    return dlg;
  };
  const openModal = (title, bodyHtml, onSave, saveLabel = 'ذخیره', readonly = true) => {
    const dlg = ensureModal();
    dlg.innerHTML = `<form method="dialog"><header><h3>${esc(title)}</h3><button type="button" class="dm-back-btn" data-dm-close>بستن ✕</button></header><div class="dm-modal-body">${bodyHtml}</div><footer>${readonly ? '<button type="button" class="dm-btn-primary" data-dm-close>بستن</button>' : `<button type="button" class="dm-back-btn" data-dm-close>انصراف</button><button type="submit" class="dm-btn-primary">${esc(saveLabel)}</button>`}</footer></form>`;
    dlg.querySelectorAll('[data-dm-close]').forEach((b) => b.addEventListener('click', () => dlg.close()));
    dlg.querySelector('form').addEventListener('submit', (e) => {
      if (readonly || !onSave) return;
      e.preventDefault();
      const vals = Object.fromEntries(new FormData(e.target).entries());
      onSave(vals);
      dlg.close();
    });
    if (!dlg.open) dlg.showModal();
  };

  /* Helper: HR-exact Stacked Histogram HTML */
  const buildStackedHistogram = (eyebrow, title, subtitle, modalKey, series, columns) => {
    const maxSum = Math.max(...columns.map((c) => c.parts.reduce((a, b) => a + b, 0)), 1);
    return `
      <article class="dm-tile dm-tile-hist" data-dm-modal="${modalKey}">
        <div class="dm-tile-head"><span>${esc(eyebrow)}</span><i>▤</i></div>
        <h3>${esc(title)}</h3>
        <p class="dm-note">${esc(subtitle)}</p>
        <div class="dm-stacked-bars">
          ${columns.map((col) => {
            const total = col.parts.reduce((a, b) => a + b, 0);
            const hPct = Math.round((total / maxSum) * 95);
            return `
              <div class="dm-stacked-col">
                <b>${esc(col.topLabel || fa.format(total))}</b>
                <div class="dm-stack-bar" style="--v:${hPct}">
                  ${col.parts.map((v, idx) => `<div class="dm-seg" style="flex:${v};background:${series[idx].color}">${v >= 4 ? fa.format(v) : ''}</div>`).join('')}
                </div>
                <span>${esc(col.label)}</span>
              </div>`;
          }).join('')}
        </div>
        <div class="dm-legend">
          ${series.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}
        </div>
      </article>
    `;
  };

  /* Helper: HR-exact Soft Lilac Hierarchy Card (Tile 2) */
  const buildOrgTile = (eyebrow, title, modalKey, leadRole, leadName, midRole, midName, nodes) => `
    <article class="dm-tile dm-tile-org" data-dm-modal="${modalKey}">
      <div class="dm-tile-head"><span>${esc(eyebrow)}</span><i>⌘</i></div>
      <h3>${esc(title)}</h3>
      <div class="dm-mini-org">
        <div class="dm-mini-lead"><small>${esc(leadRole)}</small><b>${esc(leadName)}</b></div>
        <div class="dm-mini-mid"><small>${esc(midRole)}</small><b>${esc(midName)}</b></div>
        <div class="dm-mini-nodes">
          ${nodes.map(([tag, name]) => `<div class="dm-mini-node"><b>${esc(tag)}</b><span>${esc(name)}</span></div>`).join('')}
        </div>
      </div>
    </article>
  `;

  /* Helper: HR-exact 4 Stacked Pastel Pill Bars (Tile 3) */
  const buildStackTile = (items) => `
    <article class="dm-tile dm-tile-stack">
      <div class="dm-stack-list">
        ${items.map(([page, label, count]) => `<button type="button" class="dm-stack-item" data-dm-nav="${page}"><b>${esc(label)}</b><span>${fa.format(count)}</span></button>`).join('')}
      </div>
    </article>
  `;

  /* Helper: HR-exact Warm Peach Events Calendar Card (Tile 4) */
  const buildCalendarTile = (eyebrow, title, modalKey, events) => `
    <article class="dm-tile dm-tile-cal" data-dm-modal="${modalKey}">
      <div class="dm-tile-head"><span>${esc(eyebrow)}</span><i>+</i></div>
      <h3>${esc(title)}</h3>
      <div class="dm-cal-list">
        ${events.slice(0, 3).map((ev) => `
          <div class="dm-cal-row">
            <span class="dm-cal-date">${esc(ev.date)}</span>
            <div class="dm-cal-copy"><b>${esc(ev.title)}</b><small>${esc(ev.sub)}</small></div>
            <i class="dm-cal-dot" style="background:${ev.color}"></i>
          </div>`).join('')}
      </div>
      <div class="dm-cal-foot"><span>مشاهده همه موارد</span><span>←</span></div>
    </article>
  `;

  // Read from the same records as the four technical registers.
  const followGroups = [
    ['rfis', 'استعلام', r => [r.target, r.due && 'مهلت پاسخ ' + r.due]],
    ['drawings', 'نقشه', r => [r.discipline, r.rev]],
    ['statements', 'صورت‌وضعیت و متره', r => [r.period, r.amount]],
    ['qc', 'کنترل کیفیت', r => [r.lab, r.result]]
  ];
  const followLabels = { all: 'همه', pending: 'نیازمند پیگیری', review: 'در حال بررسی' };
  const followRows = data => followGroups.flatMap(([group, label, details]) =>
    data[group].filter(r => r.status === 'pending' || r.status === 'review')
      .map(record => ({ record, label, details: details(record).filter(Boolean).map(esc).join(' · ') }))
  ).sort((a, b) => Number(b.record.status === 'pending') - Number(a.record.status === 'pending'));

  const followTile = (rows, filter = 'all') => {
    const buttons = Object.entries(followLabels).map(([key, label]) => {
      const count = key === 'all' ? rows.length : rows.filter(x => x.record.status === key).length;
      return `<button type="button" data-follow-filter="${key}" aria-pressed="${key === filter}">${label} <b>${fa.format(count)}</b></button>`;
    }).join('');
    const list = rows.map(({ record: r, label, details }, index) => {
      if (filter !== 'all' && r.status !== filter) return '';
      return `<button type="button" data-follow-row="${index}" title="${esc(r.title)}">
        <span class="dm-follow-copy"><b>${esc(r.title)}</b>
          <small>${label} · <bdi dir="ltr">${esc(r.code)}</bdi> · ${details}</small>
        </span>
        <span class="dm-follow-status ${r.status}">${r.status === 'pending' ? 'پیگیری' : 'در بررسی'}</span>
      </button>`;
    }).join('');
    return `<article class="dm-tile dm-follow" aria-label="پیگیری‌های دفتر فنی">
      <div class="dm-tile-head"><span>۰۱ · موارد باز</span><i aria-hidden="true">☷</i></div>
      <h3>پیگیری‌های دفتر فنی</h3>
      <div class="dm-follow-filters" role="group" aria-label="فیلتر وضعیت">${buttons}</div>
      <div class="dm-follow-list">${list || '<p class="dm-follow-empty" role="status">مورد بازی در این فهرست نیست.</p>'}</div>
    </article>`;
  };

  const hrColors = ['#72568d', '#357eab', '#319582', '#cf9d3f'];

  /* --------------------------------------------------------------------------
     5. MODULE DEFINITIONS (TECHNICAL, ADMIN, CONTROL — 100% HR-MATCHED)
  -------------------------------------------------------------------------- */
  const modulesConfig = {
    'technical-view': {
      key: 'technical',
      title: 'فنی',
      subtitle: 'مدیریت نقشه‌های اجرایی، صورت‌وضعیت‌ها، استعلام‌های فنی و کنترل کیفیت.',
      rail: [
        ['dashboard', 'داشبورد', '⌂'],
        ['drawings', 'نقشه‌ها و مدارک', '▤'],
        ['statements', 'صورت‌وضعیت‌ها', '◷'],
        ['rfis', 'استعلام فنی (RFI)', '◌'],
        ['qc', 'کنترل کیفیت و آزمایش', '▣']
      ],
      dashboard: () => {
        const d = store.technical;
        return `<div class="dm-bento">
          ${followTile(followRows(d))}
          ${buildOrgTile(
            '۰۲ · ساختار فنی',
            'چارت واحد دفتر فنی',
            'tech-org',
            'سرپرست دفتر فنی',
            'احمدرضا محمدامری',
            'کنترل مدارک و هماهنگی',
            'اشکان تقی‌زاده',
            [
              ['سازه و فلز', 'نقشه‌های کارگاهی'],
              ['معماری و نما', 'جزئیات اجرایی'],
              ['تأسیسات', 'هماهنگی مکانیک و برق'],
              ['کنترل کیفیت', 'آزمایشگاه گرانطین']
            ]
          )}
          ${buildStackTile([
            ['drawings', 'نقشه‌ها و مدارک مهندسی', d.drawings.length],
            ['statements', 'صورت‌وضعیت‌ها و ریزمتره', d.statements.length],
            ['rfis', 'استعلام‌های فنی (RFI)', d.rfis.length],
            ['qc', 'آزمایش‌ها و چک‌لیست QC', d.qc.length]
          ])}
          ${buildCalendarTile('۰۴ · برنامه‌های پیش‌رو', 'تقویم تحویل و بازبینی فنی', 'tech-events', d.events)}
        </div>`;
      },
      renderSubpage: (sub) => {
        const d = store.technical;
        if (sub === 'drawings') return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجوی کد یا عنوان نقشه..."></div><button type="button" class="dm-btn-primary" data-dm-add="drawing">+ ثبت مدرک جدید</button>`,
          cards: d.drawings.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><span class="dm-avatar">${esc(item.code.slice(0, 2))}</span><div><b>${esc(item.title)}</b><small>${esc(item.code)} · ${esc(item.rev)} · ${esc(item.date)}</small></div></div><div><b>${esc(item.discipline)}</b><small>${badgeHtml(item.status)}</small></div><div class="dm-card-actions"><button type="button" class="dm-card-btn" data-dm-toggle="technical.drawings.${item.id}">تغییر وضعیت</button></div></article>`).join('')
        };
        if (sub === 'statements') return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجو در صورت‌وضعیت‌ها..."></div><button type="button" class="dm-btn-primary" data-dm-add="statement">+ ثبت صورت‌وضعیت</button>`,
          cards: d.statements.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><span class="dm-avatar">${esc(item.code.slice(0, 3))}</span><div><b>${esc(item.title)}</b><small>کد ${esc(item.code)} · دوره ${esc(item.period)}</small></div></div><div><b>${esc(item.amount)}</b><small>${badgeHtml(item.status)}</small></div><div class="dm-card-actions"><button type="button" class="dm-card-btn" data-dm-toggle="technical.statements.${item.id}">تغییر وضعیت</button></div></article>`).join('')
        };
        if (sub === 'rfis') return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجو در استعلام‌ها..."></div><button type="button" class="dm-btn-primary" data-dm-add="rfi">+ ثبت RFI جدید</button>`,
          cards: d.rfis.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><span class="dm-avatar">RF</span><div><b>${esc(item.title)}</b><small>${esc(item.code)} · مهلت پاسخ: ${esc(item.due)}</small></div></div><div><b>${esc(item.target)}</b><small>${badgeHtml(item.status)}</small></div><div class="dm-card-actions"><button type="button" class="dm-card-btn" data-dm-toggle="technical.rfis.${item.id}">تغییر وضعیت</button></div></article>`).join('')
        };
        return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجو در آزمایش‌ها و QC..."></div><button type="button" class="dm-btn-primary" data-dm-add="qc">+ ثبت آزمایش جدید</button>`,
          cards: d.qc.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><span class="dm-avatar">QC</span><div><b>${esc(item.title)}</b><small>${esc(item.code)} · ${esc(item.lab)}</small></div></div><div><b>${esc(item.result)}</b><small>${badgeHtml(item.status)}</small></div><div class="dm-card-actions"><button type="button" class="dm-card-btn" data-dm-toggle="technical.qc.${item.id}">تغییر وضعیت</button></div></article>`).join('')
        };
      }
    },

    'admin-view': {
      key: 'admin',
      title: 'اداری',
      subtitle: 'مدیریت دبیرخانه مکاتبات، پرونده قراردادها، پشتیبانی کارگاه و صورت‌جلسات.',
      rail: [
        ['dashboard', 'داشبورد', '⌂'],
        ['letters', 'دبیرخانه و مکاتبات', '▤'],
        ['contracts', 'قراردادها و پیمانکاران', '▣'],
        ['logistics', 'تأمین و پشتیبانی', '◷'],
        ['minutes', 'صورت‌جلسات', '◌']
      ],
      dashboard: () => {
        const d = store.admin;
        return `<div class="dm-bento">
          ${buildStackedHistogram(
            '۰۱ · گردش مکاتبات',
            'هیستوگرام فعالیت‌های اداری',
            'سهم مکاتبات، قراردادها و پشتیبانی در ماه‌های اخیر',
            'admin-letters',
            [
              { name: 'صادره', color: hrColors[0] },
              { name: 'وارده', color: hrColors[1] },
              { name: 'تأمین', color: hrColors[2] },
              { name: 'صورت‌جلسه', color: hrColors[3] }
            ],
            [
              { label: 'تیر', parts: [6, 5, 4, 5] },
              { label: 'مرداد', parts: [8, 6, 5, 7] },
              { label: 'شهریور', parts: [9, 7, 6, 8] },
              { label: 'مهر', parts: [10, 8, 7, 9] },
              { label: 'آبان', parts: [12, 9, 8, 10] },
              { label: 'آذر', parts: [11, 10, 9, 11] }
            ]
          )}
          ${buildOrgTile(
            '۰۲ · ساختار اداری',
            'چارت واحد اداری و پیمان',
            'admin-contracts',
            'مدیر پروژه',
            'رضا افشار',
            'سرپرستی کارگاه و اجرا',
            'احسان شاهین‌زاده',
            [
              ['دبیرخانه', 'ثبت و گردش مکاتبات'],
              ['امور پیمان', 'قراردادها و الحاقیه‌ها'],
              ['تأمین کارگاه', 'تدارکات و لجستیک'],
              ['صورت‌جلسات', 'مصوبات کارگاهی']
            ]
          )}
          ${buildStackTile([
            ['letters', 'دبیرخانه و مکاتبات رسمی', d.letters.length],
            ['contracts', 'قراردادها و پیمانکاران', d.contracts.length],
            ['logistics', 'درخواست‌های تأمین و پشتیبانی', d.logistics.length],
            ['minutes', 'صورت‌جلسات کارگاهی', d.minutes.length]
          ])}
          ${buildCalendarTile('۰۴ · تقویم اداری', 'جلسات و مهلت‌های اداری', 'admin-events', d.events)}
        </div>`;
      },
      renderSubpage: (sub) => {
        const d = store.admin;
        if (sub === 'letters') return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجو در شماره یا موضوع نامه..."></div><button type="button" class="dm-btn-primary" data-dm-add="letter">+ ثبت مکاتبه جدید</button>`,
          cards: d.letters.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><span class="dm-avatar">${esc(item.kind.slice(0, 2))}</span><div><b>${esc(item.title)}</b><small>شماره ${esc(item.number)} · ${esc(item.date)}</small></div></div><div><b>${esc(item.party)}</b><small>${esc(item.kind)} · ${badgeHtml(item.status)}</small></div><div class="dm-card-actions"><button type="button" class="dm-card-btn" data-dm-toggle="admin.letters.${item.id}">تغییر وضعیت</button></div></article>`).join('')
        };
        if (sub === 'contracts') return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجو در قراردادها..."></div><button type="button" class="dm-btn-primary" data-dm-add="contract">+ ثبت قرارداد جدید</button>`,
          cards: d.contracts.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><span class="dm-avatar">${esc(item.code.slice(0, 3))}</span><div><b>${esc(item.title)}</b><small>کد ${esc(item.code)} · ${esc(item.party)}</small></div></div><div><b>${esc(item.note)}</b><small>${badgeHtml(item.status)}</small></div><div class="dm-card-actions"><button type="button" class="dm-card-btn" data-dm-toggle="admin.contracts.${item.id}">تغییر وضعیت</button></div></article>`).join('')
        };
        if (sub === 'logistics') return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجو در درخواست‌های تأمین..."></div><button type="button" class="dm-btn-primary" data-dm-add="logistic">+ ثبت درخواست تأمین</button>`,
          cards: d.logistics.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><span class="dm-avatar">PR</span><div><b>${esc(item.title)}</b><small>${esc(item.code)} · تاریخ: ${esc(item.date)}</small></div></div><div><b>${esc(item.unit)}</b><small>${badgeHtml(item.status)}</small></div><div class="dm-card-actions"><button type="button" class="dm-card-btn" data-dm-toggle="admin.logistics.${item.id}">تغییر وضعیت</button></div></article>`).join('')
        };
        return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجو در صورت‌جلسات..."></div><button type="button" class="dm-btn-primary" data-dm-add="minute">+ ثبت صورت‌جلسه</button>`,
          cards: d.minutes.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><span class="dm-avatar">MM</span><div><b>${esc(item.title)}</b><small>${esc(item.code)} · تاریخ: ${esc(item.date)}</small></div></div><div><b>مسئول: ${esc(item.owner)}</b><small>${badgeHtml(item.status)}</small></div><div class="dm-card-actions"><button type="button" class="dm-card-btn" data-dm-toggle="admin.minutes.${item.id}">تغییر وضعیت</button></div></article>`).join('')
        };
      }
    },

    'control-view': {
      key: 'control',
      title: 'کنترل پروژه',
      subtitle: 'پایش برنامه زمان‌بندی، گزارش‌های روزانه کارگاه، اکشن‌پلن و مصوبات.',
      rail: [
        ['dashboard', 'داشبورد', '⌂'],
        ['schedule', 'برنامه زمان‌بندی', '◷'],
        ['daily', 'گزارش روزانه', '▤'],
        ['actions', 'اکشن‌پلن و ریسک', '◌'],
        ['approvals', 'مصوبات و تأخیرات', '▣']
      ],
      dashboard: () => {
        const d = store.control;
        return `<div class="dm-bento">
          ${buildStackedHistogram(
            '۰۱ · پیشرفت روزانه',
            'هیستوگرام فعالیت‌های کنترل پروژه',
            'سهم هر بخش در فعالیت‌های برنامه‌ای · داده نمایشی',
            'control-schedule',
            [
              { name: 'گود و تاپ‌دان', color: hrColors[0] },
              { name: 'اسکلت فلزی', color: hrColors[1] },
              { name: 'سقف و بتن', color: hrColors[2] },
              { name: 'تأسیسات', color: hrColors[3] }
            ],
            [
              { label: 'شنبه', topLabel: '۳۸٪', parts: [4, 10, 6, 14] },
              { label: 'یکشنبه', topLabel: '۴۹٪', parts: [5, 13, 8, 19] },
              { label: 'دوشنبه', topLabel: '۵۸٪', parts: [6, 15, 10, 22] },
              { label: 'سه‌شنبه', topLabel: '۴۵٪', parts: [5, 11, 7, 17] },
              { label: 'چهارشنبه', topLabel: '۶۷٪', parts: [7, 18, 12, 26] },
              { label: 'پنجشنبه', topLabel: '۷۲٪', parts: [8, 20, 14, 28] }
            ]
          )}
          ${buildOrgTile(
            '۰۲ · ساختار کنترل',
            'چارت واحد کنترل پروژه',
            'control-actions',
            'مدیر پروژه',
            'رضا افشار',
            'واحد برنامه‌ریزی و کنترل',
            'فرگل دانش · عرفان افشار',
            [
              ['برنامه مبنا', 'پایش WBS و مسیر بحرانی'],
              ['گزارش روزانه', 'ثبت رخدادهای کارگاه'],
              ['اکشن‌پلن', 'پیگیری ریسک و اقدامات'],
              ['مصوبات', 'لوایح و تأخیرات پیمان']
            ]
          )}
          ${buildStackTile([
            ['schedule', 'فعالیت‌های برنامه زمان‌بندی', d.schedule.length],
            ['daily', 'گزارش‌های روزانه کارگاه', d.dailyReports.length],
            ['actions', 'اکشن‌پلن و مدیریت ریسک', d.actions.length],
            ['approvals', 'مصوبات و لوایح تأخیرات', d.approvals.length]
          ])}
          ${buildCalendarTile('۰۴ · مهلت‌های پیش‌رو', 'تقویم گزارش‌ها و مهلت‌ها', 'control-events', d.events)}
        </div>`;
      },
      renderSubpage: (sub) => {
        const d = store.control;
        if (sub === 'schedule') return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجو در فعالیت‌های WBS..."></div><button type="button" class="dm-btn-primary" data-dm-add="wbs">+ افزودن فعالیت</button>`,
          cards: d.schedule.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><span class="dm-avatar">${fa.format(item.progress)}٪</span><div><b>${esc(item.title)}</b><small>${esc(item.code)} · ${esc(item.note)}</small></div></div><div><b>پیشرفت ${fa.format(item.progress)}٪ (${esc(item.baseline)})</b><div class="dm-prog-bar"><i style="width:${item.progress}%"></i></div></div><div class="dm-card-actions">${badgeHtml(item.status)}</div></article>`).join('')
        };
        if (sub === 'daily') return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجو در گزارش‌های روزانه..."></div><button type="button" class="dm-btn-primary" data-dm-add="daily">+ ثبت گزارش روزانه</button>`,
          cards: d.dailyReports.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><img class="dm-thumb" src="${item.photo}" alt="گزارش کارگاه"><div><b>${esc(item.title)}</b><small>${esc(item.date)} · ${esc(item.weather)}</small></div></div><div><b>${esc(item.crew)}</b><small>${badgeHtml(item.status)}</small></div><div class="dm-card-actions"><button type="button" class="dm-card-btn" data-dm-toggle="control.dailyReports.${item.id}">تغییر وضعیت</button></div></article>`).join('')
        };
        if (sub === 'actions') return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجو در اکشن‌پلن..."></div><button type="button" class="dm-btn-primary" data-dm-add="action">+ ثبت اقدام جدید</button>`,
          cards: d.actions.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><span class="dm-avatar">AC</span><div><b>${esc(item.title)}</b><small>${esc(item.code)} · مهلت: ${esc(item.due)}</small></div></div><div><b>مسئول: ${esc(item.owner)}</b><small>${badgeHtml(item.status)}</small></div><div class="dm-card-actions"><button type="button" class="dm-card-btn" data-dm-toggle="control.actions.${item.id}">تغییر وضعیت</button></div></article>`).join('')
        };
        return {
          toolbar: `<div class="dm-filter"><input class="dm-input" id="dm-search" placeholder="جست‌وجو در مصوبات و تأخیرات..."></div>`,
          cards: d.approvals.map((item) => `<article class="dm-bubbly-card"><div class="dm-card-title"><span class="dm-avatar">${esc(item.code.slice(0, 2))}</span><div><b>${esc(item.title)}</b><small>${esc(item.code)} · ${esc(item.date)}</small></div></div><div><b>${esc(item.org)}</b><small>${badgeHtml(item.status)}</small></div><div class="dm-card-actions"><button type="button" class="dm-card-btn" data-dm-toggle="control.approvals.${item.id}">تغییر وضعیت</button></div></article>`).join('')
        };
      }
    }
  };

  /* --------------------------------------------------------------------------
     6. MOUNT MODULE WORKSPACES (TECHNICAL, ADMIN, CONTROL)
  -------------------------------------------------------------------------- */
  const setupModuleWorkspace = (viewId) => {
    const view = document.querySelector(`#${viewId}`);
    const cfg = modulesConfig[viewId];
    if (!view || !cfg || view.dataset.dmReady) return;
    view.dataset.dmReady = '1';
    view.classList.add('has-local-rail', 'dm-view');

    let currentSub = 'dashboard';

    const rail = document.createElement('aside');
    rail.className = 'local-rail';
    rail.innerHTML = `
      <div>
        <button type="button" class="dm-rail-toggle" title="باز و بسته کردن سایدبار">‹</button>
        <div class="local-rail-brand"><b>${esc(cfg.title)}</b><span>فضای کاری پروژه</span></div>
        <div class="local-rail-list">
          ${cfg.rail.map(([id, label, icon], idx) => `<button type="button" class="local-rail-link ${idx === 0 ? 'active' : ''}" data-dm-page="${id}"><i class="dm-rail-icon">${icon}</i><span class="dm-rail-label">${esc(label)}</span></button>`).join('')}
        </div>
      </div>
      <div class="local-rail-foot">پرتال رسمی سمندیس</div>
    `;

    const pane = document.createElement('div');
    pane.className = 'module-pane';
    const root = document.createElement('div');
    root.className = 'dm-root';
    pane.append(root);
    view.innerHTML = '';
    view.append(rail, pane);

    const render = () => {
      rail.querySelectorAll('[data-dm-page]').forEach((b) => b.classList.toggle('active', b.dataset.dmPage === currentSub));
      if (currentSub === 'dashboard') {
        root.innerHTML = `<div class="dm-top"><div><h2>${esc(cfg.title)}</h2><p>${esc(cfg.subtitle)}</p></div></div>${cfg.dashboard()}`;
      } else {
        const subMeta = cfg.rail.find((r) => r[0] === currentSub);
        const sub = cfg.renderSubpage(currentSub);
        root.innerHTML = `
          <div class="dm-top">
            <div>
              <div class="dm-breadcrumb"><span>${esc(cfg.title)}</span><span>‹</span><button type="button" data-dm-nav="dashboard">داشبورد</button><span>‹</span><strong>${esc(subMeta?.[1] || '')}</strong></div>
              <h2>${esc(subMeta?.[1] || '')}</h2>
              <p>${esc(cfg.subtitle)}</p>
            </div>
            <button type="button" class="dm-back-btn" data-dm-nav="dashboard">→ بازگشت به داشبورد</button>
          </div>
          <div class="dm-toolbar-box">${sub.toolbar}</div>
          <div class="dm-cards-list">${sub.cards}</div>
        `;
      }
      bindEvents();
    };

    const bindEvents = () => {
      const follow = root.querySelector('.dm-follow');
      if (follow) {
        let filter = 'all';
        const refresh = () => {
          const next = document.createElement('template');
          next.innerHTML = followTile(followRows(store.technical), filter);
          follow.replaceChildren(...next.content.firstElementChild.childNodes);
          follow.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
        };
        follow.addEventListener('click', e => {
          const btn = e.target.closest('button');
          if (!btn) return;
          if (btn.dataset.followFilter) {
            filter = btn.dataset.followFilter;
            refresh();
            return;
          }
          const row = followRows(store.technical)[btn.dataset.followRow];
          if (!row) return;
          const { record, label, details } = row;
          const statuses = { pending: followLabels.pending, review: followLabels.review, approved: 'تأیید شده' };
          openModal(label + ' · ' + record.code, `
            <div class="dm-follow-detail"><strong>${esc(record.title)}</strong><p>${details}</p></div>
            <div class="dm-field"><label for="dm-follow-status">وضعیت</label>
              <select id="dm-follow-status" name="status">${Object.entries(statuses).map(([key, text]) =>
                `<option value="${key}" ${record.status === key ? 'selected' : ''}>${text}</option>`
              ).join('')}</select>
            </div>`, ({ status }) => {
              record.status = status;
              saveStore();
              refresh();
            }, 'ذخیره وضعیت', false);
        });
      }
      root.querySelectorAll('[data-dm-nav]').forEach((btn) => btn.addEventListener('click', () => {
        currentSub = btn.dataset.dmNav || 'dashboard';
        render();
      }));
      root.querySelector('#dm-search')?.addEventListener('input', (e) => {
        const q = e.target.value.trim().toLowerCase();
        root.querySelectorAll('.dm-bubbly-card').forEach((card) => {
          card.style.display = !q || card.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
      root.querySelectorAll('[data-dm-toggle]').forEach((btn) => btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const [mod, col, id] = btn.dataset.dmToggle.split('.');
        const item = store[mod]?.[col]?.find((x) => x.id === id);
        if (!item) return;
        const order = ['pending', 'review', 'approved'];
        item.status = order[(order.indexOf(item.status) + 1) % order.length];
        saveStore();
        render();
      }));
      root.querySelectorAll('[data-dm-add]').forEach((btn) => btn.addEventListener('click', () => {
        const kind = btn.dataset.dmAdd;
        const forms = {
          drawing: ['ثبت مدرک مهندسی جدید', '<div class="dm-form"><div class="dm-field"><label>کد مدرک</label><input name="code" required value="ST-SHP-045"></div><div class="dm-field"><label>دیسیپلین</label><input name="discipline" required value="سازه فلزی"></div><div class="dm-field full"><label>عنوان</label><input name="title" required></div></div>', (v) => { store.technical.drawings.unshift({ id: uid(), ...v, rev: 'Rev.01', status: 'review', date: '۱۴۰۵/۰۹/۱۷' }); }],
          statement: ['ثبت صورت‌وضعیت جدید', '<div class="dm-form"><div class="dm-field"><label>کد</label><input name="code" required value="IPC-13"></div><div class="dm-field"><label>دوره</label><input name="period" required value="آذر ۱۴۰۵"></div><div class="dm-field full"><label>عنوان</label><input name="title" required></div><div class="dm-field full"><label>مبلغ یا مقدار</label><input name="amount" required></div></div>', (v) => { store.technical.statements.unshift({ id: uid(), ...v, status: 'pending' }); }],
          rfi: ['ثبت استعلام فنی (RFI)', '<div class="dm-form"><div class="dm-field"><label>شماره RFI</label><input name="code" required value="RFI-085"></div><div class="dm-field"><label>مخاطب</label><input name="target" required value="مشاور سازه"></div><div class="dm-field full"><label>موضوع</label><input name="title" required></div></div>', (v) => { store.technical.rfis.unshift({ id: uid(), ...v, due: '۱۴۰۵/۰۹/۲۵', status: 'pending' }); }],
          qc: ['ثبت گزارش آزمایش QC', '<div class="dm-form"><div class="dm-field"><label>کد</label><input name="code" required value="QC-120"></div><div class="dm-field"><label>آزمایشگاه</label><input name="lab" required value="آزمایشگاه گرانطین"></div><div class="dm-field full"><label>موضوع آزمایش</label><input name="title" required></div><div class="dm-field full"><label>نتیجه</label><input name="result" value="تأیید کامل"></div></div>', (v) => { store.technical.qc.unshift({ id: uid(), ...v, status: 'approved' }); }],
          letter: ['ثبت مکاتبه جدید', '<div class="dm-form"><div class="dm-field"><label>شماره نامه</label><input name="number" required value="سم-۱۴۰۵/۴۱۸"></div><div class="dm-field"><label>نوع</label><select name="kind"><option>صادره</option><option>وارده</option></select></div><div class="dm-field full"><label>موضوع</label><input name="title" required></div><div class="dm-field full"><label>سازمان</label><input name="party" required value="اداره‌کل دارایی"></div></div>', (v) => { store.admin.letters.unshift({ id: uid(), ...v, date: '۱۴۰۵/۰۹/۱۷', status: 'review' }); }],
          contract: ['ثبت قرارداد جدید', '<div class="dm-form"><div class="dm-field"><label>کد</label><input name="code" required value="SUB-05"></div><div class="dm-field"><label>طرف قرارداد</label><input name="party" required></div><div class="dm-field full"><label>عنوان</label><input name="title" required></div><div class="dm-field full"><label>توضیح</label><input name="note" value="فعال"></div></div>', (v) => { store.admin.contracts.unshift({ id: uid(), ...v, status: 'approved' }); }],
          logistic: ['ثبت درخواست تأمین', '<div class="dm-form"><div class="dm-field"><label>کد</label><input name="code" required value="PR-212"></div><div class="dm-field"><label>واحد متقاضی</label><input name="unit" value="اجرا"></div><div class="dm-field full"><label>شرح درخواست</label><input name="title" required></div></div>', (v) => { store.admin.logistics.unshift({ id: uid(), ...v, date: '۱۴۰۵/۰۹/۱۷', status: 'pending' }); }],
          minute: ['ثبت صورت‌جلسه جدید', '<div class="dm-form"><div class="dm-field"><label>کد</label><input name="code" required value="MOM-35"></div><div class="dm-field"><label>مسئول پیگیری</label><input name="owner" value="رضا افشار"></div><div class="dm-field full"><label>موضوع جلسه</label><input name="title" required></div></div>', (v) => { store.admin.minutes.unshift({ id: uid(), ...v, date: '۱۴۰۵/۰۹/۱۷', status: 'approved' }); }],
          wbs: ['افزودن فعالیت زمان‌بندی', '<div class="dm-form"><div class="dm-field"><label>کد WBS</label><input name="code" required value="WBS-05"></div><div class="dm-field"><label>درصد پیشرفت</label><input name="progress" type="number" min="0" max="100" value="40"></div><div class="dm-field full"><label>عنوان فعالیت</label><input name="title" required></div><div class="dm-field full"><label>توضیح</label><input name="note" value="در حال اجرا"></div></div>', (v) => { store.control.schedule.push({ id: uid(), code: v.code, title: v.title, baseline: '۵۰٪ برنامه', progress: Number(v.progress || 0), note: v.note, status: 'review' }); }],
          daily: ['ثبت گزارش روزانه کارگاه', '<div class="dm-form"><div class="dm-field"><label>تاریخ</label><input name="date" required value="۱۴۰۵/۰۹/۱۷"></div><div class="dm-field"><label>تعداد نفرات</label><input name="crew" value="۴۸ نفر فعال"></div><div class="dm-field full"><label>شرح فعالیت روز</label><input name="title" required></div></div>', (v) => { store.control.dailyReports.unshift({ id: uid(), ...v, weather: 'صاف · ۱۲°', photo: 'assets/photos/site-1.jpg', status: 'approved' }); }],
          action: ['ثبت اقدام در اکشن‌پلن', '<div class="dm-form"><div class="dm-field"><label>کد</label><input name="code" required value="ACT-20"></div><div class="dm-field"><label>مهلت</label><input name="due" value="۱۴۰۵/۰۹/۲۸"></div><div class="dm-field full"><label>شرح اقدام</label><input name="title" required></div><div class="dm-field full"><label>مسئول</label><input name="owner" value="دفتر فنی"></div></div>', (v) => { store.control.actions.unshift({ id: uid(), ...v, status: 'pending' }); }]
        };
        const f = forms[kind];
        if (!f) return;
        openModal(f[0], f[1], (vals) => { f[2](vals); saveStore(); render(); }, 'ذخیره', false);
      }));
      root.querySelectorAll('[data-dm-modal]').forEach((tile) => tile.addEventListener('click', () => {
        const m = tile.dataset.dmModal;
        if (m === 'tech-org') openModal('ساختار واحد دفتر فنی و کنترل کیفیت', `<table><thead><tr><th>حوزه</th><th>مسئولیت اصلی</th><th>وضعیت</th></tr></thead><tbody><tr><td><b>سرپرست دفتر فنی</b></td><td>احمدرضا محمدامری · کنترل فنی و تأیید نقشه‌ها</td><td>${badgeHtml('approved')}</td></tr><tr><td><b>کنترل مدارک</b></td><td>اشکان تقی‌زاده · گردش شاپ‌دراوینگ و RFI</td><td>${badgeHtml('approved')}</td></tr><tr><td><b>سازه و اجرا</b></td><td>محسن سپه‌وند · انطباق اجرایی کارگاه</td><td>${badgeHtml('approved')}</td></tr><tr><td><b>آزمایشگاه و QC</b></td><td>شرکت گرانطین · تست بتن، جوش و ژئوتکنیک</td><td>${badgeHtml('approved')}</td></tr></tbody></table>`);
        if (m === 'tech-events') openModal('تقویم تحویل و بازبینی فنی', `<table><thead><tr><th>تاریخ</th><th>رویداد</th><th>جزئیات</th></tr></thead><tbody>${store.technical.events.map((e) => `<tr><td><b>${esc(e.date)}</b></td><td><b>${esc(e.title)}</b></td><td>${esc(e.sub)}</td></tr>`).join('')}</tbody></table>`);
        if (m === 'admin-letters') openModal('فهرست مکاتبات دبیرخانه', `<table><thead><tr><th>شماره</th><th>موضوع</th><th>نوع</th><th>سازمان</th></tr></thead><tbody>${store.admin.letters.map((l) => `<tr><td>${esc(l.number)}</td><td><b>${esc(l.title)}</b></td><td>${esc(l.kind)}</td><td>${esc(l.party)}</td></tr>`).join('')}</tbody></table>`);
        if (m === 'admin-contracts') openModal('پرونده قراردادها و پیمانکاران همکار', `<table><thead><tr><th>کد</th><th>عنوان</th><th>طرف قرارداد</th><th>وضعیت</th></tr></thead><tbody>${store.admin.contracts.map((c) => `<tr><td>${esc(c.code)}</td><td><b>${esc(c.title)}</b></td><td>${esc(c.party)}</td><td>${badgeHtml(c.status)}</td></tr>`).join('')}</tbody></table>`);
        if (m === 'admin-events') openModal('تقویم جلسات و مهلت‌های اداری', `<table><thead><tr><th>تاریخ</th><th>رویداد</th><th>جزئیات</th></tr></thead><tbody>${store.admin.events.map((e) => `<tr><td><b>${esc(e.date)}</b></td><td><b>${esc(e.title)}</b></td><td>${esc(e.sub)}</td></tr>`).join('')}</tbody></table>`);
        if (m === 'control-schedule') openModal('فعالیت‌های برنامه زمان‌بندی (WBS)', `<table><thead><tr><th>کد</th><th>فعالیت</th><th>واقعی</th><th>برنامه</th></tr></thead><tbody>${store.control.schedule.map((s) => `<tr><td>${esc(s.code)}</td><td><b>${esc(s.title)}</b></td><td>${fa.format(s.progress)}٪</td><td>${esc(s.baseline)}</td></tr>`).join('')}</tbody></table>`);
        if (m === 'control-actions') openModal('اکشن‌پلن و کنترل ریسک', `<table><thead><tr><th>کد</th><th>اقدام</th><th>مسئول</th><th>وضعیت</th></tr></thead><tbody>${store.control.actions.map((a) => `<tr><td>${esc(a.code)}</td><td><b>${esc(a.title)}</b></td><td>${esc(a.owner)}</td><td>${badgeHtml(a.status)}</td></tr>`).join('')}</tbody></table>`);
        if (m === 'control-events') openModal('تقویم گزارش‌ها و مهلت‌های کنترل پروژه', `<table><thead><tr><th>تاریخ</th><th>رویداد</th><th>جزئیات</th></tr></thead><tbody>${store.control.events.map((e) => `<tr><td><b>${esc(e.date)}</b></td><td><b>${esc(e.title)}</b></td><td>${esc(e.sub)}</td></tr>`).join('')}</tbody></table>`);
      }));
    };

    rail.querySelector('.dm-rail-toggle')?.addEventListener('click', () => view.classList.toggle('dm-rail-collapsed'));
    rail.querySelectorAll('[data-dm-page]').forEach((btn) => btn.addEventListener('click', () => {
      currentSub = btn.dataset.dmPage;
      render();
    }));

    render();
  };

  const init = () => {
    if (document.querySelector('#portal-sections-style')) return;
    const style = document.createElement('style');
    style.id = 'portal-sections-style';
    style.textContent = homeCss + moduleChromeCss;
    document.head.append(style);

    renderHomeLanding();
    ['technical-view', 'admin-view', 'control-view'].forEach(setupModuleWorkspace);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
