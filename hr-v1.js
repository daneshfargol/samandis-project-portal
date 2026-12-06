(() => {
  const HR_MODULES = [
    ['پرسنل و ساختار', 'چیدمان تیم‌ها، نقش‌ها و اطلاعات پرسنلی', '۰۱'],
    ['تردد و شیفت', 'ثبت و پایش حضور، شیفت و مغایرت‌های تردد', '۰۲'],
    ['کارکرد و تایم‌شیت', 'کارکرد ماهانه، اضافه‌کاری و خروجی حقوق', '۰۳'],
    ['مرخصی و مأموریت', 'درخواست‌ها، مانده‌ها و برنامه حضور', '۰۴'],
    ['پرونده و صلاحیت', 'مدارک هویتی، قرارداد و گواهی‌های حرفه‌ای', '۰۵'],
    ['آموزش و عملکرد', 'آموزش‌های الزامی و ارزیابی دوره‌ای', '۰۶']
  ];

  const css = `
    #hr-view{--hr-navy:#192853;--hr-blue:#355d85;--hr-ink:#19304d;--hr-muted:#64748b;--hr-line:#d8e2eb;--hr-paper:#f7fafc;--hr-yellow:#ffe14f;--hr-green:#2d7b69;--hr-orange:#b56e28}
    #hr-view .section-hero{position:relative;overflow:hidden;background:linear-gradient(118deg,#19355a 0%,#2c5278 55%,#375f81 100%);color:#fff;border-radius:26px;padding:38px 42px;margin-bottom:24px}
    #hr-view .section-hero:after{content:'';position:absolute;left:-42px;bottom:-98px;width:280px;height:280px;border:1px solid #ffffff3d;border-radius:50%;box-shadow:0 0 0 34px #ffffff12,0 0 0 68px #ffffff0b}
    #hr-view .section-hero > *{position:relative;z-index:1}.hr-eyebrow{display:flex;align-items:center;gap:8px;color:#ffe14f;font-size:.8rem;font-weight:800;letter-spacing:.03em}.hr-eyebrow:before{content:'';width:26px;height:2px;background:#ffe14f}.hr-hero-copy{max-width:680px;margin:10px 0 0;color:#e7f0f8;font-size:.96rem;line-height:2}.hr-hero-note{display:inline-flex;align-items:center;margin-top:18px;padding:9px 13px;border:1px solid #ffffff32;background:#0f223a40;border-radius:999px;color:#f8fbff;font-size:.78rem}
    .hr-overview{display:grid;grid-template-columns:1.55fr .85fr;gap:18px;margin-bottom:18px}.hr-card{background:#fff;border:1px solid var(--hr-line);border-radius:22px;box-shadow:0 10px 24px #172a4610}.hr-card-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:21px 22px 15px;border-bottom:1px solid #edf2f6}.hr-card-head h2{margin:0;color:var(--hr-ink);font-size:1.05rem}.hr-card-head p{margin:5px 0 0;color:var(--hr-muted);font-size:.77rem}.hr-date{padding:7px 10px;background:#fff9d9;border-radius:10px;color:#836719;font-size:.75rem;white-space:nowrap}
    .hr-kpis{display:grid;grid-template-columns:repeat(3,1fr);padding:16px;gap:10px}.hr-kpi{padding:14px 15px;border-radius:15px;background:#f4f8fb;border:1px solid #e5edf3}.hr-kpi strong{display:block;color:var(--hr-navy);font-size:1.52rem;line-height:1.1}.hr-kpi span{display:block;color:var(--hr-muted);font-size:.76rem;margin-top:7px}.hr-kpi.warning{background:#fff9ea;border-color:#f4e3b4}.hr-kpi.success{background:#eef8f4;border-color:#cfe9df}
    .hr-action-list{padding:9px 17px 17px;margin:0;list-style:none}.hr-action-list li{display:flex;gap:10px;align-items:flex-start;padding:12px 4px;border-bottom:1px solid #eef2f5;color:#314a67;font-size:.82rem;line-height:1.7}.hr-action-list li:last-child{border-bottom:0}.hr-action-dot{width:9px;height:9px;min-width:9px;margin-top:7px;border-radius:50%;background:#e5b54b;box-shadow:0 0 0 4px #fff3cc}.hr-action-list strong{display:block;color:var(--hr-ink);font-size:.84rem}.hr-action-list small{display:block;color:var(--hr-muted)}
    .hr-module-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:13px;margin:18px 0}.hr-module{appearance:none;text-align:right;font:inherit;cursor:pointer;background:#fff;border:1px solid var(--hr-line);border-radius:18px;padding:17px 18px;min-height:120px;transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}.hr-module:hover{transform:translateY(-3px);border-color:#9bb8cc;box-shadow:0 12px 22px #172a4616}.hr-module-number{display:block;color:#9aaebe;font-size:.72rem;font-weight:800;letter-spacing:.08em}.hr-module h3{margin:18px 0 7px;color:var(--hr-navy);font-size:.95rem}.hr-module p{margin:0;color:var(--hr-muted);font-size:.76rem;line-height:1.7}
    .hr-bottom{display:grid;grid-template-columns:1.25fr .75fr;gap:18px}.hr-table-wrap{overflow-x:auto}.hr-roster{width:100%;border-collapse:collapse;min-width:560px}.hr-roster th{padding:10px 21px;color:#7a8ea3;font-size:.72rem;font-weight:700;text-align:right;background:#f7fafc}.hr-roster td{padding:14px 21px;color:#314a67;font-size:.82rem;border-top:1px solid #edf2f6}.hr-person{color:#1d3858;font-weight:800}.hr-pill{display:inline-flex;align-items:center;gap:6px;border-radius:99px;padding:5px 9px;font-size:.71rem;font-weight:700}.hr-pill:before{content:'';width:6px;height:6px;border-radius:50%;background:currentColor}.hr-pill.present{color:#247a63;background:#e8f6f0}.hr-pill.mission{color:#9e671f;background:#fff3dd}.hr-pill.pending{color:#64748b;background:#eef2f6}
    .hr-compliance{padding:5px 18px 18px}.hr-compliance-item{display:flex;justify-content:space-between;gap:12px;padding:14px 0;border-bottom:1px solid #edf2f6}.hr-compliance-item:last-child{border-bottom:0}.hr-compliance-item strong{display:block;color:var(--hr-ink);font-size:.83rem}.hr-compliance-item span{display:block;margin-top:4px;color:var(--hr-muted);font-size:.73rem}.hr-status{align-self:center;white-space:nowrap;font-size:.71rem;font-weight:800}.hr-status.ok{color:#247a63}.hr-status.review{color:#a16622}
    .hr-detail-dialog{border:0;border-radius:22px;padding:0;width:min(480px,calc(100vw - 32px));box-shadow:0 24px 70px #11223a52}.hr-detail-dialog::backdrop{background:#15274176;backdrop-filter:blur(4px)}.hr-detail-dialog article{padding:28px;background:#fff;color:var(--hr-ink)}.hr-detail-dialog h3{margin:0;font-size:1.2rem}.hr-detail-dialog p{color:var(--hr-muted);line-height:2;margin:13px 0 20px;font-size:.88rem}.hr-detail-dialog button{border:0;border-radius:10px;background:var(--hr-navy);color:#fff;padding:10px 18px;font:inherit;cursor:pointer}
    .hr-new-badge{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#ffe14f;color:#192853;font-weight:900;font-size:.72rem;margin-left:7px}
    #portal-home:not(.module-active) .portal-intro,#portal-home:not(.module-active) .module-list{display:none!important}#portal-home:not(.module-active) .portal-main{padding-bottom:68px}.section-space .section-hero{position:relative;overflow:hidden;background:linear-gradient(118deg,#19355a 0%,#2c5278 55%,#375f81 100%);color:#fff;border-radius:26px;padding:38px 42px;margin-bottom:24px}.section-space .section-hero h1{color:#fff!important;margin:9px 0 0}.section-space .section-hero p{color:#e7f0f8!important}
    #hr-view .section-top{margin-bottom:0;border-radius:20px 20px 0 0;border-bottom:1px solid #ffffff24;background:#19355a;color:#dce9f2}#hr-view .section-hero{min-height:0;margin:0;padding:19px 30px;border-radius:0;background:linear-gradient(110deg,#19355a,#2e5a80)}#hr-view .section-hero:after,#hr-view .hr-eyebrow,#hr-view .hr-hero-copy,#hr-view .hr-hero-note{display:none}#hr-view .section-hero h1{font-size:1.35rem!important;letter-spacing:0}
    #hr-view .hr-dashboard{margin:0 22px 20px;border:1px solid #e1eaf1;border-radius:20px;overflow:hidden;background:#fff}#hr-view .hr-dashboard-head{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:19px 22px 16px;border-bottom:1px solid #e8eef3}#hr-view .hr-dashboard-head h2{margin:0;color:var(--hr-ink);font-size:1.02rem}#hr-view .hr-dashboard-head p{margin:5px 0 0;color:var(--hr-muted);font-size:.76rem}.hr-dashboard-total{display:flex;align-items:center;gap:9px;padding:7px 12px;border-radius:12px;background:#f0f7f6;color:#27715f}.hr-dashboard-total strong{font-size:1.45rem;line-height:1}.hr-dashboard-total span{font-size:.74rem;font-weight:800}.hr-dashboard-grid{display:grid;grid-template-columns:minmax(0,1fr) 245px}.hr-histogram{padding:19px 24px 16px;border-left:1px solid #e8eef3}.hr-histogram-caption{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;color:var(--hr-ink);font-size:.85rem;font-weight:800}.hr-histogram-caption small{color:var(--hr-muted);font-size:.7rem;font-weight:500}.hr-histogram-plot{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;min-height:186px;padding:10px 6px 0;border-bottom:1px solid #dce7ee;background:repeating-linear-gradient(to top,transparent 0,transparent 45px,#edf2f6 46px,#edf2f6 47px)}.hr-histogram-bar{display:grid;grid-template-rows:auto 1fr auto;align-items:end;justify-items:center;gap:7px;min-width:0}.hr-histogram-bar b{color:#35536e;font-size:.8rem}.hr-histogram-bar i{display:block;width:min(52px,78%);height:calc(var(--value) * 1%);min-height:18px;border-radius:10px 10px 3px 3px;background:linear-gradient(180deg,#3b789a,#245f7e);box-shadow:0 6px 12px #2a648820}.hr-histogram-bar:nth-child(2) i{background:linear-gradient(180deg,#e9c65c,#c89c2b)}.hr-histogram-bar:nth-child(3) i{background:linear-gradient(180deg,#55a091,#2e786b)}.hr-histogram-bar:nth-child(4) i{background:linear-gradient(180deg,#9ab3c4,#668aa5)}.hr-histogram-bar span{min-height:32px;color:#60758a;font-size:.71rem;line-height:1.45;text-align:center}.hr-dashboard-metrics{padding:15px 17px;background:#fbfcfd}.hr-dashboard-metrics h3{margin:3px 0 10px;color:var(--hr-ink);font-size:.86rem}.hr-dashboard-metric{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px solid #e9eff3}.hr-dashboard-metric:last-child{border-bottom:0}.hr-dashboard-metric span{color:#687d91;font-size:.74rem}.hr-dashboard-metric b{color:var(--hr-ink);font-size:1rem}.hr-dashboard-metric b.good{color:#267866}.hr-dashboard-metric b.warn{color:#b17422}#hr-view .hr-visuals .hr-chart-title,#hr-view .hr-visuals .hr-bar-row{display:none}#hr-view .hr-visuals .hr-org{margin-top:0;padding-top:0;border-top:0}
    #hr-view .hr-workbench{display:grid;grid-template-columns:minmax(245px,.72fr) minmax(0,2fr);gap:0;overflow:hidden;background:#f7fafc;border:1px solid var(--hr-line);border-top:0;border-radius:0 0 24px 24px}#hr-view .hr-card{border:0;border-radius:0;box-shadow:none;background:transparent}#hr-view .hr-snapshot{border-left:1px solid #dfe8ef}#hr-view .hr-card-head{background:#fff;padding:19px 21px}#hr-view .hr-snapshot-body{display:block}#hr-view .hr-snapshot .hr-kpis{display:grid;grid-template-columns:1fr;padding:12px;gap:7px}#hr-view .hr-kpi{padding:11px 13px;border-radius:12px}#hr-view .hr-kpi strong{display:inline;font-size:1.15rem;margin-left:7px}#hr-view .hr-kpi span{display:inline;font-size:.73rem}#hr-view .hr-action-pane{padding:15px 20px;border-right:0;border-top:1px solid #e2eaf0;background:transparent}#hr-view .hr-action-pane h3{font-size:.84rem}#hr-view .hr-action-list li{padding:9px 0;font-size:.75rem}#hr-view .hr-workspace{overflow:hidden}#hr-view .hr-workspace-grid{display:grid;grid-template-columns:1.35fr .65fr}#hr-view .hr-visuals{padding:18px 20px;border-right:1px solid #e8eef3;background:#fbfcfd}.hr-chart-title,.hr-org-title{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;color:var(--hr-ink);font-size:.86rem;font-weight:800}.hr-chart-title small{color:var(--hr-muted);font-weight:500}.hr-bar-row{display:grid;grid-template-columns:78px 1fr 22px;gap:9px;align-items:center;margin:10px 0;color:#526b84;font-size:.72rem}.hr-bar-track{height:8px;overflow:hidden;border-radius:999px;background:#e6edf2}.hr-bar{height:100%;border-radius:999px;background:linear-gradient(90deg,#2c5278,#5a89a4)}.hr-bar.alt{background:linear-gradient(90deg,#d7a93b,#f0ce69)}.hr-bar.green{background:linear-gradient(90deg,#3b8275,#77b6a6)}.hr-bar.pale{background:linear-gradient(90deg,#7895ae,#a9bdcc)}.hr-org{margin-top:22px;padding-top:18px;border-top:1px solid #e7eef3}.hr-org-tree{display:flex;flex-direction:column;align-items:center;gap:8px}.hr-org-node{padding:8px 12px;border-radius:10px;background:#e7f0f5;color:#284866;font-size:.73rem;font-weight:800;text-align:center}.hr-org-node.primary{background:#19355a;color:#fff}.hr-org-branches{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;width:100%}.hr-org-branches .hr-org-node{padding:8px 5px;font-size:.67rem}.hr-compliance-strip{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #e8eef3}.hr-compliance-strip .hr-compliance-item{padding:16px 21px;border-bottom:0;border-left:1px solid #e8eef3}.hr-compliance-strip .hr-compliance-item:last-child{border-left:0}
    @media(max-width:980px){.hr-overview,.hr-bottom{grid-template-columns:1fr}.hr-module-grid{grid-template-columns:repeat(2,1fr)}.module-list{grid-template-columns:repeat(3,minmax(0,1fr))!important}.hr-snapshot-body,.hr-workspace-grid{grid-template-columns:1fr}.hr-action-pane,.hr-visuals{border-right:0;border-top:1px solid #e8eef3}.hr-compliance-strip{grid-template-columns:1fr}.hr-compliance-strip .hr-compliance-item{border-left:0;border-bottom:1px solid #e8eef3}.hr-dashboard-grid{grid-template-columns:1fr}.hr-histogram{border-left:0;border-bottom:1px solid #e8eef3}}
    @media(max-width:620px){#hr-view .section-hero,.section-space .section-hero{padding:28px 22px;border-radius:20px}.hr-kpis{grid-template-columns:1fr}.hr-module-grid{grid-template-columns:1fr}.module-list{grid-template-columns:1fr!important}.hr-card-head{padding:18px}.hr-roster th,.hr-roster td{padding-right:14px;padding-left:14px}}
  `;

  const railCss = `
    .section-space.has-local-rail.is-active{display:grid!important;grid-template-columns:192px minmax(0,1fr);align-items:stretch;gap:0;overflow:hidden;border-radius:28px;background:#fff;box-shadow:0 24px 55px #1528441c}.section-space.has-local-rail>.local-rail{grid-column:1;grid-row:1 / span 30;padding:23px 14px;background:#f4f7fb;border-left:1px solid #e3ebf2;min-height:100%}.section-space.has-local-rail>:not(.local-rail){grid-column:2}.section-space.has-local-rail .section-top{margin:0;padding:18px 26px;border-radius:0;background:#fff;border-bottom:1px solid #e7edf3}.section-space.has-local-rail .section-hero{border-radius:0;margin:0}.section-space.has-local-rail .section-footer{margin:0;padding:17px 26px;background:#fff;border-top:1px solid #e7edf3}.local-rail-brand{padding:5px 9px 20px;border-bottom:1px solid #dce6ef;margin-bottom:15px}.local-rail-brand b{display:block;color:#1b385d;font-size:.92rem}.local-rail-brand span{display:block;margin-top:5px;color:#72869a;font-size:.7rem}.local-rail-list{display:grid;gap:5px}.local-rail-link{appearance:none;border:0;width:100%;padding:10px 11px;border-radius:11px;background:transparent;color:#63798d;font:inherit;font-size:.78rem;text-align:right;cursor:pointer;transition:background .16s ease,color .16s ease}.local-rail-link:hover{background:#e8eff5;color:#294c6e}.local-rail-link.active{background:#dcebf5;color:#193c60;font-weight:800;box-shadow:inset -3px 0 0 #46779c}.local-rail-foot{margin-top:26px;padding-top:16px;border-top:1px solid #dce6ef;color:#8092a3;font-size:.7rem}.local-rail-foot:before{content:'پروژه دارایی تهران';display:block;color:#304d6b;font-weight:800;font-size:.73rem;margin-bottom:5px}
    #hr-view.has-local-rail .section-top{display:flex}#hr-view.has-local-rail .section-hero{padding:22px 30px;border-radius:0}#hr-view.has-local-rail .hr-workbench{border:0;border-radius:0}#hr-view.has-local-rail .hr-snapshot{border-left:1px solid #dfe8ef}@media(max-width:820px){.section-space.has-local-rail.is-active{display:block!important;border-radius:20px}.section-space.has-local-rail>.local-rail{min-height:auto;border-left:0;border-bottom:1px solid #e3ebf2}.local-rail-list{grid-template-columns:repeat(2,minmax(0,1fr))}.local-rail-foot{display:none}}
  `;

  const referenceCss = `
    .section-space.has-local-rail.is-active{width:min(1420px,calc(100% - 48px));margin:28px auto;background:#fff;border:1px solid #dbe4ee;border-radius:32px;box-shadow:0 22px 62px #13263d1c}.section-space.has-local-rail.is-active>.local-rail{padding:27px 15px;background:#f6f8fc;border-left:1px solid #e3eaf2}.section-space.has-local-rail.is-active .section-top{display:none}.section-space.has-local-rail.is-active .section-hero{min-height:0;padding:29px 32px 17px!important;background:transparent!important;color:#1c3d61!important}.section-space.has-local-rail.is-active .section-hero:after{display:none}.section-space.has-local-rail.is-active .section-hero h1{margin:0!important;color:#1c3d61!important;font-size:1.45rem!important}.section-space.has-local-rail.is-active .section-hero p{color:#6f8396!important}.section-space.has-local-rail.is-active .section-footer{padding:15px 28px;background:#fff;color:#74879a}.section-space.has-local-rail.is-active .local-rail-brand{position:relative;padding:8px 10px 24px}.section-space.has-local-rail.is-active .local-rail-brand:before{content:'✦';display:inline-flex;align-items:center;justify-content:center;width:25px;height:25px;margin-left:7px;border-radius:8px;background:#eaf0f6;color:#2c587e;font-size:.9rem}.section-space.has-local-rail.is-active .local-rail-brand b{display:inline;color:#264869}.section-space.has-local-rail.is-active .local-rail-brand span{margin-top:8px}.section-space.has-local-rail.is-active .local-rail-link{position:relative;padding:10px 13px 10px 9px}.section-space.has-local-rail.is-active .local-rail-link.active{background:#e6eff7;color:#244d72;box-shadow:none}.section-space.has-local-rail.is-active .local-rail-link.active:before{content:'';position:absolute;right:0;top:10px;bottom:10px;width:3px;border-radius:4px;background:#4d7fa5}.section-space.has-local-rail.is-active #hr-view{}#hr-view.has-local-rail.is-active .hr-workbench{margin:0 20px 20px;border:1px solid #e5edf4;border-radius:20px;background:#fbfcfe}.section-space.has-local-rail.is-active .hr-card-head{background:#fff}.section-space.has-local-rail.is-active .hr-snapshot{background:#f9fbfd}.section-space.has-local-rail.is-active .hr-workspace{background:#fff}
    @media(max-width:820px){.section-space.has-local-rail.is-active{width:calc(100% - 20px);margin:10px auto;border-radius:20px}.section-space.has-local-rail.is-active .section-hero{padding:22px 20px 14px!important}}
  `;

  const floatingRailCss = `
    .section-space.has-local-rail.is-active{display:block!important;position:relative;width:min(1420px,calc(100% - 48px));margin:28px auto;padding:28px 0;background:transparent;border:0;border-radius:0;box-shadow:none;overflow:visible}
    .section-space.has-local-rail.is-active>.local-rail{position:absolute;z-index:3;left:0;top:56px;bottom:56px;width:220px;box-sizing:border-box;min-height:0;padding:27px 16px;background:linear-gradient(180deg,#205a78 0%,#264d70 100%);border:0;border-radius:28px 0 0 28px;box-shadow:0 18px 34px #18314626;color:#eef7fb}
    .section-space.has-local-rail.is-active>.module-pane{position:relative;z-index:2;min-height:620px;margin-left:220px;overflow:hidden;background:#fff!important;background-color:#fff!important;background-image:none!important;opacity:1!important;border-radius:28px;box-shadow:0 18px 42px #1831461c}
    .section-space.has-local-rail.is-active>.module-pane>.section-top,#hr-view.has-local-rail.is-active>.module-pane>.section-top{display:none!important}
    .section-space.has-local-rail.is-active>.module-pane>.section-hero{min-height:0;margin:0;padding:31px 34px 18px!important;background:transparent!important;border-radius:0;color:#1c3d61!important}
    .section-space.has-local-rail.is-active>.module-pane>.section-hero:after{display:none}
    .section-space.has-local-rail.is-active>.module-pane>.section-hero h1{margin:0!important;color:#1c3d61!important;font-size:1.48rem!important}
    .section-space.has-local-rail.is-active>.module-pane>.section-hero p{color:#6d8193!important}
    .section-space.has-local-rail.is-active>.module-pane>.section-footer{margin:0;padding:16px 28px;background:#fff;border-top:1px solid #e6edf2;color:#74879a}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-brand{padding:4px 9px 21px;margin-bottom:17px;border-bottom:1px solid #ffffff2d}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-brand:before{display:none}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-brand b{display:block;color:#fff;font-size:.94rem}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-brand span{margin-top:6px;color:#c9dbe6;font-size:.72rem}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-list{gap:6px}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-link{padding:10px 12px;border-radius:10px;background:transparent;color:#d5e4ed;font-size:.79rem}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-link:hover{background:#ffffff20;color:#fff}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-link.active{position:relative;z-index:2;width:calc(100% + 16px);margin-right:-16px;padding-right:12px;background:#fff!important;background-color:#fff!important;background-image:none!important;color:#214b68;font-weight:800;opacity:1!important;isolation:isolate;mix-blend-mode:normal;border-radius:12px 0 0 12px;box-shadow:0 0 0 1px #fff}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-link.active:before{display:none}.section-space.has-local-rail.is-active>.local-rail .local-rail-link.active:after{content:'';position:absolute;z-index:-1;top:0;bottom:0;right:-20px;width:20px;background:#fff}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-foot{margin-top:28px;padding-top:16px;border-top:1px solid #ffffff2d;color:#c6d8e4}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-foot:before{color:#fff}
    #hr-view.has-local-rail.is-active .module-pane .hr-workbench{margin:0 22px 22px;border:1px solid #e4ecf3;border-radius:20px;background:#fbfcfe}
    #hr-view.has-local-rail.is-active .module-pane .hr-card-head{background:#fff}
    #hr-view.has-local-rail.is-active .module-pane .hr-snapshot{background:#f9fbfd}
    #hr-view.has-local-rail.is-active .module-pane .hr-workspace{background:#fff}
    @media(max-width:820px){.section-space.has-local-rail.is-active{width:calc(100% - 20px);margin:10px auto;padding:0;border-radius:22px;background:#1f506d}.section-space.has-local-rail.is-active>.local-rail{position:relative;left:auto;top:auto;bottom:auto;width:auto;padding:20px 16px;border-radius:22px 22px 0 0;box-shadow:none}.section-space.has-local-rail.is-active>.module-pane{min-height:0;margin-left:0;border-radius:0 0 22px 22px}.section-space.has-local-rail.is-active>.module-pane>.section-hero{padding:24px 20px 16px!important}.section-space.has-local-rail.is-active>.local-rail .local-rail-list{grid-template-columns:repeat(2,minmax(0,1fr))}.section-space.has-local-rail.is-active>.local-rail .local-rail-link.active{width:100%;margin-right:0;border-radius:10px}.section-space.has-local-rail.is-active>.local-rail .local-rail-link.active:after{display:none}.section-space.has-local-rail.is-active>.local-rail .local-rail-foot{display:none}#hr-view.has-local-rail.is-active .module-pane .hr-workbench{margin:0 12px 12px}}
  `;

  const makeButton = (className, label, name) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.dataset.hrOpen = 'true';
    button.dataset.hrName = name;
    button.innerHTML = label;
    return button;
  };

  const showHr = () => {
    document.querySelectorAll('.top-navigation [data-sidebar],.sidebar-nav [data-sidebar]').forEach((button) => button.classList.toggle('active', button.dataset.sidebar === 'hr'));
    const home = document.querySelector('#portal-home');
    home?.querySelectorAll('.portal-hero,.portal-main').forEach((item) => { item.hidden = true; });
    home?.classList.add('module-active');
    document.querySelectorAll('.section-space').forEach((view) => view.classList.toggle('is-active', view.id === 'hr-view'));
    history.replaceState(null, '', '#hr');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeHr = () => {
    document.querySelectorAll('.top-navigation [data-sidebar],.sidebar-nav [data-sidebar]').forEach((button) => button.classList.toggle('active', button.dataset.sidebar === 'home'));
    const home = document.querySelector('#portal-home');
    home?.querySelectorAll('.portal-hero,.portal-main').forEach((item) => { item.hidden = false; });
    home?.classList.remove('module-active');
    document.querySelector('#hr-view')?.classList.remove('is-active');
    history.replaceState(null, '', location.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const init = () => {
    if (document.querySelector('#hr-view')) return;
    const style = document.createElement('style');
    style.textContent = css + railCss + referenceCss + floatingRailCss;
    document.head.append(style);

    const section = document.createElement('section');
    section.className = 'section-space';
    section.id = 'hr-view';
    section.innerHTML = `
      <header class="section-top"><button class="section-back" type="button">بازگشت به نمای کلی</button><span>منابع انسانی / پروژه دارایی تهران</span></header>
      <div class="section-hero">
        <div class="hr-eyebrow">سرمایه انسانی پروژه</div>
        <h1>منابع انسانی</h1>
        <p class="hr-hero-copy">نمای یکپارچهٔ کارکنان، تردد، کارکرد، پرونده‌ها و صلاحیت‌های شغلی پروژه دارایی تهران.</p>
        <div class="hr-hero-note">تیم‌های کارگاهی، دفتر مرکزی و نیروهای پیمانکار در یک نمای عملیاتی</div>
      </div>
      <section class="hr-dashboard"><div class="hr-dashboard-head"><div><h2>داشبورد منابع انسانی</h2><p>نمای ترکیب نیروی فعال پروژه دارایی تهران</p></div><div class="hr-dashboard-total"><strong>۴۷</strong><span>نیروی فعال</span></div></div><div class="hr-dashboard-grid"><section class="hr-histogram"><div class="hr-histogram-caption"><span>هیستوگرام نیروی انسانی</span><small>بر اساس واحد سازمانی</small></div><div class="hr-histogram-plot"><div class="hr-histogram-bar"><b>۲۲</b><i style="--value:92"></i><span>عملیات اجرایی</span></div><div class="hr-histogram-bar"><b>۱۳</b><i style="--value:58"></i><span>دفتر فنی</span></div><div class="hr-histogram-bar"><b>۷</b><i style="--value:32"></i><span>کنترل پروژه</span></div><div class="hr-histogram-bar"><b>۵</b><i style="--value:23"></i><span>اداری و پشتیبانی</span></div></div></section><aside class="hr-dashboard-metrics"><h3>وضعیت امروز</h3><div class="hr-dashboard-metric"><span>حاضر در پروژه</span><b class="good">۴۲</b></div><div class="hr-dashboard-metric"><span>مأموریت یا مرخصی</span><b>۳</b></div><div class="hr-dashboard-metric"><span>نیازمند بررسی تردد</span><b class="warn">۲</b></div></aside></div></section>
      <div class="hr-workbench">
        <section class="hr-card hr-snapshot"><div class="hr-card-head"><div><h2>وضعیت امروز کارگاه</h2><p>حضور نیروها و موارد نیازمند پیگیری در یک نمای خلاصه</p></div><span class="hr-date">امروز · ۱۴ آذر ۱۴۰۵</span></div><div class="hr-snapshot-body"><div class="hr-kpis"><div class="hr-kpi success"><strong>۴۲</strong><span>حاضر در پروژه</span></div><div class="hr-kpi"><strong>۳</strong><span>مأموریت یا مرخصی</span></div><div class="hr-kpi warning"><strong>۲</strong><span>مغایرت تردد برای بررسی</span></div></div><aside class="hr-action-pane"><h3>اقدامات منابع انسانی</h3><ul class="hr-action-list"><li><span class="hr-action-dot"></span><div><strong>تکمیل پرونده سه نیروی پیمانکار جزء</strong><small>پیش از شروع شیفت هفته آینده</small></div></li><li><span class="hr-action-dot"></span><div><strong>بازبینی کارکرد آبان‌ماه</strong><small>ارسال برای واحد مالی تا پایان هفته</small></div></li><li><span class="hr-action-dot"></span><div><strong>تمدید گواهی ایمنی کار در ارتفاع</strong><small>یک گواهی تا ۱۰ روز آینده منقضی می‌شود</small></div></li></ul></aside></div></section>
        <section class="hr-card hr-workspace"><div class="hr-card-head"><div><h2>ترکیب تیم و وضعیت منابع</h2><p>نیروهای فعال، ساختار عملیاتی و کنترل مدارک پروژه</p></div><span class="hr-date">۴۷ پرونده فعال</span></div><div class="hr-workspace-grid"><div class="hr-table-wrap"><table class="hr-roster"><thead><tr><th>نام و نام خانوادگی</th><th>واحد / نقش</th><th>وضعیت امروز</th><th>آخرین ثبت</th></tr></thead><tbody><tr><td class="hr-person">فرگل دانش</td><td>کنترل پروژه</td><td><span class="hr-pill present">حاضر</span></td><td>۰۷:۴۸</td></tr><tr><td class="hr-person">احسان شاهین‌زاده</td><td>مدیریت پروژه</td><td><span class="hr-pill present">حاضر</span></td><td>۰۸:۰۲</td></tr><tr><td class="hr-person">مهندس ابراهیم طاهری</td><td>دفتر فنی</td><td><span class="hr-pill mission">مأموریت</span></td><td>ثبت اداری</td></tr><tr><td class="hr-person">شهروز برومندکیا</td><td>عملیات اجرایی</td><td><span class="hr-pill pending">در انتظار ثبت</span></td><td>—</td></tr></tbody></table></div><aside class="hr-visuals"><div class="hr-chart-title"><span>هیستوگرام ترکیب نیروی انسانی</span><small>۴۷ نفر فعال</small></div><div class="hr-bar-row"><span>عملیات اجرایی</span><div class="hr-bar-track"><div class="hr-bar" style="width:82%"></div></div><b>۲۲</b></div><div class="hr-bar-row"><span>دفتر فنی</span><div class="hr-bar-track"><div class="hr-bar alt" style="width:48%"></div></div><b>۱۳</b></div><div class="hr-bar-row"><span>کنترل پروژه</span><div class="hr-bar-track"><div class="hr-bar green" style="width:27%"></div></div><b>۷</b></div><div class="hr-bar-row"><span>اداری و پشتیبانی</span><div class="hr-bar-track"><div class="hr-bar pale" style="width:19%"></div></div><b>۵</b></div><div class="hr-org"><div class="hr-org-title">چارت سازمانی پروژه</div><div class="hr-org-tree"><div class="hr-org-node primary">مدیر پروژه</div><div class="hr-org-branches"><div class="hr-org-node">دفتر فنی</div><div class="hr-org-node">کنترل پروژه</div><div class="hr-org-node">سرپرستی کارگاه</div></div></div></div></aside></div><div class="hr-compliance-strip"><div class="hr-compliance-item"><div><strong>بیمه و قرارداد نیروهای فعال</strong><span>۴۵ پرونده کامل از ۴۷ پرونده</span></div><b class="hr-status review">۲ مورد پیگیری</b></div><div class="hr-compliance-item"><div><strong>گواهی‌های ایمنی و تخصصی</strong><span>پایش اعتبار دوره‌ای مدارک</span></div><b class="hr-status review">۱ مورد تمدید</b></div><div class="hr-compliance-item"><div><strong>آموزش بدو ورود</strong><span>کامل برای تمام نیروهای تازه‌وارد</span></div><b class="hr-status ok">تکمیل</b></div></div></section>
      </div>
      <footer class="section-footer">سمندیس · منابع انسانی پروژه دارایی تهران</footer>`;

    document.querySelector('#control-view')?.before(section);

    const addLocalRail = (viewId, title, items) => {
      const view = document.querySelector(`#${viewId}`);
      if (!view || view.querySelector('.local-rail')) return;
      const rail = document.createElement('aside');
      rail.className = 'local-rail';
      rail.innerHTML = `<div class="local-rail-brand"><b>${title}</b><span>فضای کاری پروژه</span></div><div class="local-rail-list">${items.map((item, index) => `<button type="button" class="local-rail-link ${index === 0 ? 'active' : ''}">${item}</button>`).join('')}</div><div class="local-rail-foot">پرتال رسمی سمندیس</div>`;
      rail.querySelectorAll('.local-rail-link').forEach((button) => button.addEventListener('click', () => {
        rail.querySelectorAll('.local-rail-link').forEach((item) => item.classList.toggle('active', item === button));
      }));
      view.prepend(rail);
      const pane = document.createElement('div');
      pane.className = 'module-pane';
      Array.from(view.children).filter((child) => child !== rail).forEach((child) => pane.append(child));
      view.append(pane);
      view.classList.add('has-local-rail');
    };
    addLocalRail('technical-view', 'فنی', ['داشبورد', 'نقشه‌ها و مدارک', 'استعلام‌ها', 'چک‌لیست‌ها', 'صورت‌جلسات']);
    addLocalRail('admin-view', 'اداری', ['داشبورد', 'مکاتبات', 'قراردادها', 'پرونده‌ها', 'تایم‌شیت‌ها']);
    addLocalRail('hr-view', 'منابع انسانی', ['داشبورد', 'پرسنل', 'تردد و شیفت', 'کارکرد و تایم‌شیت', 'پرونده و صلاحیت']);
    addLocalRail('control-view', 'کنترل پروژه', ['داشبورد', 'برنامه زمان‌بندی', 'گزارش روزانه', 'اکشن‌پلن', 'تأخیرات و مصوبات']);

    const sidebar = document.querySelector('.sidebar-nav');
    const topNav = document.querySelector('.top-navigation');
    const moduleList = document.querySelector('.module-list');
    const sideButton = makeButton('side-link', '<span>منابع انسانی</span><em>۰۴</em>', 'side');
    sideButton.dataset.sidebar = 'hr';
    const topButton = makeButton('top-link', 'منابع انسانی', 'top');
    topButton.dataset.sidebar = 'hr';
    const homeCard = makeButton('module', '<span class="module-number">۰۳</span><h3>منابع انسانی</h3><p>پرسنل، تردد، کارکرد و صلاحیت‌های شغلی.</p><span class="module-arrow">←</span>', 'home');
    homeCard.dataset.portal = 'hr';
    sidebar?.querySelector('[data-sidebar="control"]')?.before(sideButton);
    topNav?.querySelector('[data-sidebar="control"]')?.before(topButton);
    moduleList?.querySelector('[data-portal="control"]')?.before(homeCard);

    document.querySelector('[data-sidebar="control"] em')?.replaceChildren('۰۵');
    document.querySelector('[data-sidebar="desk"] em')?.replaceChildren('۰۶');
    moduleList?.querySelector('[data-portal="control"] .module-number')?.replaceChildren('۰۴');
    moduleList?.querySelector('[data-portal="desk"] .module-number')?.replaceChildren('۰۵');
    const adminModuleCopy = moduleList?.querySelector('[data-portal="admin"] p');
    if (adminModuleCopy) adminModuleCopy.textContent = 'مکاتبات، صورت‌جلسه‌ها، پرونده‌ها، تایم‌شیت و پیگیری‌های اداری.';

    [sideButton, topButton, homeCard].forEach((button) => button.addEventListener('click', (event) => { event.preventDefault(); event.stopPropagation(); showHr(); }));
    document.querySelectorAll('.top-navigation [data-sidebar],.sidebar-nav [data-sidebar]').forEach((button) => {
      if (button.dataset.sidebar !== 'hr') button.addEventListener('click', () => {
        document.querySelectorAll('.top-navigation [data-sidebar],.sidebar-nav [data-sidebar]').forEach((item) => item.classList.toggle('active', item.dataset.sidebar === button.dataset.sidebar));
      });
    });
    section.querySelector('.section-back')?.addEventListener('click', closeHr);

    const adminTitle = document.querySelector('#admin-view .section-hero h1');
    const adminCopy = document.querySelector('#admin-view .section-hero p');
    if (adminTitle) adminTitle.textContent = 'امور اداری و مکاتبات';
    if (adminCopy) adminCopy.textContent = 'پرونده‌های اداری، مکاتبات، قراردادها و پیگیری‌های بین‌سازمانی پروژه.';

    const dialog = document.createElement('dialog');
    dialog.className = 'hr-detail-dialog';
    dialog.innerHTML = '<article><h3></h3><p></p><button type="button">بستن</button></article>';
    document.body.append(dialog);
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    section.querySelectorAll('[data-hr-module]').forEach((button) => button.addEventListener('click', () => {
      const current = HR_MODULES.find(([title]) => title === button.dataset.hrModule);
      dialog.querySelector('h3').textContent = current?.[0] || 'منابع انسانی';
      dialog.querySelector('p').textContent = `${current?.[1] || ''} این بخش در نسخهٔ نخست با داده‌های نمونهٔ پروژه آماده شده و برای اتصال به فرآیند واقعی قابل توسعه است.`;
      dialog.showModal();
    }));

    if (location.hash === '#hr') showHr();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
