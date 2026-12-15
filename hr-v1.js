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
    .section-space.has-local-rail.is-active{display:block!important;position:relative;width:min(1560px,calc(100% - 8px));min-height:calc(100vh - 8px);margin:4px auto;padding:0;background:#f8f5ef;border:0;border-radius:16px;box-shadow:none;overflow:hidden}
    .section-space.has-local-rail.is-active>.local-rail{position:absolute;z-index:1;left:0;top:0;bottom:0;width:220px;box-sizing:border-box;min-height:0;padding:22px 16px;background:linear-gradient(180deg,#205a78 0%,#264d70 100%);border:0;border-radius:16px 0 0 16px;box-shadow:none;color:#eef7fb}
    .section-space.has-local-rail.is-active>.module-pane{position:relative;z-index:2;min-height:calc(100vh - 8px);margin-left:220px;overflow:hidden;background:#f8f5ef!important;background-color:#f8f5ef!important;background-image:none!important;opacity:1!important;border-radius:0 16px 16px 0;box-shadow:none}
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
    .section-space.has-local-rail.is-active>.local-rail .local-rail-link.active{position:relative;width:calc(100% + 16px);margin-right:-16px;padding-right:12px;background:#fff!important;background-color:#fff!important;background-image:none!important;color:#214b68;font-weight:800;opacity:1!important;isolation:isolate;mix-blend-mode:normal;border-radius:14px 0 0 14px;box-shadow:none}
    .section-space.has-local-rail.is-active>.local-rail .local-rail-link.active:before,.section-space.has-local-rail.is-active>.local-rail .local-rail-link.active:after{display:none}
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
    addLocalRail('hr-view', 'منابع انسانی', ['داشبورد', 'پرسنل', 'تردد و شیفت', 'کارکرد', 'مرخصی و مأموریت', 'قرارداد و مدارک', 'مرکز آموزش', 'ساختار سازمانی']);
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

(() => {
  const style = document.createElement('style');
  style.id = 'hr-dashboard-four-cards';
  style.textContent = `
    #hr-view .dhr-dashboard-four{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
    #hr-view .dhr-dashboard-tile{min-height:238px;margin:0}
    #hr-view .dhr-dashboard-tile[role="button"]{cursor:pointer;transition:transform .18s ease,box-shadow .18s ease}
    #hr-view .dhr-dashboard-tile[role="button"]:hover,#hr-view .dhr-dashboard-tile[role="button"]:focus-visible{transform:translateY(-2px);box-shadow:0 10px 24px rgba(29,73,107,.1);outline:0}
    #hr-view .dhr-quick-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:28px}
    #hr-view .dhr-quick-stats span{display:grid;gap:5px;padding:12px 8px;border-radius:12px;background:#f4f8fa;color:#6c8194;text-align:center;font-size:.68rem}
    #hr-view .dhr-quick-stats b{color:#244b6c;font-size:1.18rem}
    #hr-view .dhr-dashboard-org summary{display:flex;align-items:center;justify-content:space-between;cursor:pointer;list-style:none}
    #hr-view .dhr-dashboard-org summary::-webkit-details-marker{display:none}
    #hr-view .dhr-dashboard-org summary span{display:grid;gap:5px}
    #hr-view .dhr-dashboard-org summary b{color:#244b6c;font-size:.94rem}
    #hr-view .dhr-dashboard-org summary small{color:#708398;font-size:.72rem}
    #hr-view .dhr-dashboard-org summary i{font-style:normal;font-size:1.15rem;color:#607c94;transition:transform .18s ease}
    #hr-view .dhr-dashboard-org[open]{grid-column:1 / -1;min-height:0}
    #hr-view .dhr-dashboard-org[open] summary i{transform:rotate(180deg)}
    #hr-view .dhr-dashboard-four{gap:18px;align-items:stretch}
    #hr-view .dhr-dashboard-tile{position:relative;display:flex;flex-direction:column;min-height:278px;padding:21px 23px;overflow:hidden;border:0;border-radius:22px;box-shadow:0 10px 24px rgba(33,68,96,.08)}
    #hr-view .dhr-dashboard-tile>*{position:relative;z-index:1}
    #hr-view .dhr-dashboard-tile:before{content:'';position:absolute;left:-42px;bottom:-52px;width:160px;height:160px;border-radius:50%;background:rgba(255,255,255,.28)}
    #hr-view .dhr-tile-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:17px;color:#335e70;font-size:.68rem;font-weight:800;letter-spacing:.02em}
    #hr-view .dhr-tile-head i{display:grid;place-items:center;width:29px;height:29px;border-radius:10px;background:rgba(255,255,255,.54);color:#244b6c;font-style:normal;font-size:.85rem}
    #hr-view .dhr-dashboard-tile h3{margin:0;color:#173b55;font-size:1.02rem}.dhr-dashboard-tile .dhr-note{margin:7px 0 0;background:transparent;color:#486b7e;line-height:1.7;padding:0}
    #hr-view .dhr-tile-pulse{justify-content:space-between;background:#b9e3d8;color:#173b55}.dhr-tile-pulse:after{content:'';position:absolute;left:34px;top:44px;width:92px;height:92px;border:7px solid rgba(38,113,104,.14);border-left-color:#2a776d;border-radius:50%;z-index:0}
    #hr-view .dhr-tile-pulse .dhr-tile-head{color:#2c6e67}.dhr-tile-pulse .dhr-tile-head i{color:#29685f}
    #hr-view .dhr-pulse-main{display:grid;gap:2px;margin:4px 0 16px}.dhr-pulse-main b{font-size:3.35rem;line-height:.95;color:#174e59}.dhr-pulse-main span{font-size:.82rem;color:#2d6c6d}
    #hr-view .dhr-pulse-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.dhr-pulse-row span{display:grid;gap:4px;padding:10px 0;border-top:1px solid rgba(31,96,92,.2);color:#2f6d69;font-size:.68rem}.dhr-pulse-row b{font-size:.95rem;color:#174e59}
    #hr-view .dhr-tile-pulse>small,#hr-view .dhr-tile-contractors>small{margin-top:auto;padding-top:13px;color:#3b7272;font-size:.68rem}
    #hr-view .dhr-tile-hist{background:#dbe7f8}.dhr-tile-hist:before{background:rgba(108,137,195,.16)}.dhr-tile-hist .dhr-tile-head{color:#476995}.dhr-tile-hist .dhr-chart{flex:1;min-height:130px;margin-top:8px;border-color:rgba(67,101,154,.16);background:repeating-linear-gradient(to top,transparent 0,transparent 39px,rgba(74,108,160,.12) 40px,rgba(74,108,160,.12) 41px)}.dhr-tile-hist .dhr-bar i{background:linear-gradient(180deg,#426896,#91acd0)}
    #hr-view .dhr-tile-contractors{background:#f8d7c6}.dhr-tile-contractors:before{background:rgba(191,94,63,.12)}.dhr-tile-contractors .dhr-tile-head{color:#965342}.dhr-tile-contractors .dhr-subcontractors{margin-top:10px}.dhr-tile-contractors .dhr-subcontractors>div{padding:9px 0;border-color:rgba(129,72,56,.15)}.dhr-tile-contractors .dhr-subcontractors b{color:#633c35}.dhr-tile-contractors .dhr-subcontractors span{color:#8e665c}
    #hr-view .dhr-tile-org{justify-content:center;background:#e8ddf2}.dhr-tile-org:before{background:rgba(118,72,150,.13)}.dhr-tile-org summary span{gap:7px}.dhr-tile-org summary em{color:#75548e;font-size:.68rem;font-style:normal;font-weight:800}.dhr-tile-org summary b{color:#4b3560;font-size:1.08rem}.dhr-tile-org summary small{color:#715a81;line-height:1.6}.dhr-tile-org summary i{background:rgba(255,255,255,.54);color:#573d6b}
    #hr-view .dhr-dashboard-org[open]{padding-bottom:23px;background:#fff}.dhr-dashboard-org[open] summary{padding-bottom:17px;border-bottom:1px solid #e2ebf0}.dhr-dashboard-org[open] .dhr-org-chart{margin-top:10px}
    #hr-view .dhr-unit-card{min-height:258px}.dhr-unit-card h3{margin:0 0 12px}.dhr-unit-card>small,.dhr-unit-card summary>small{margin-top:auto;padding-top:14px;font-size:.68rem;color:#557286}
    #hr-view .dhr-unit-members{display:grid;gap:7px;margin-top:10px}.dhr-unit-members span{display:grid;gap:2px;padding:9px 11px;border-radius:11px;background:rgba(255,255,255,.52);color:#31556b;font-size:.72rem}.dhr-unit-members small{color:#73899a;font-size:.65rem}
    #hr-view .dhr-unit-count{display:flex;align-items:baseline;gap:8px;margin:6px 0 3px}.dhr-unit-count b{font-size:2.4rem;line-height:1;color:#244b6c}.dhr-unit-count span{color:#587387;font-size:.72rem}
    #hr-view .dhr-unit-management{background:#e6ddf0;cursor:pointer}.dhr-unit-management summary{display:flex;flex-direction:column;height:100%;list-style:none;cursor:pointer}.dhr-unit-management summary::-webkit-details-marker{display:none}.dhr-unit-management .dhr-tile-head i{transition:transform .18s ease}.dhr-unit-management[open]{grid-column:1/-1;background:#fff}.dhr-unit-management[open] .dhr-tile-head i{transform:rotate(180deg)}.dhr-unit-management[open] summary{height:auto;padding-bottom:16px;border-bottom:1px solid #e4dced}.dhr-unit-management[open] .dhr-org-chart{margin-top:12px}#hr-view .dhr-org-visual{display:grid;justify-items:center;gap:0;padding:12px 8px 4px;text-align:center}.dhr-org-level{display:grid;justify-items:center}.dhr-org-node{position:relative;display:grid;gap:4px;place-items:center;width:142px;min-height:96px;padding:13px;border:5px solid #51899b;border-radius:50%;background:#fff;color:#244b6c;box-shadow:0 6px 0 rgba(47,91,111,.12)}.dhr-org-node span{font-size:.68rem;color:#668093}.dhr-org-node b{font-size:.77rem;line-height:1.55}.dhr-org-node.site{width:128px;min-height:84px;border-color:#d26b62}.dhr-org-connector{width:2px;height:24px;background:repeating-linear-gradient(to bottom,#6e8798 0 4px,transparent 4px 8px)}.dhr-org-units{position:relative;display:grid;grid-template-columns:repeat(4,minmax(130px,1fr));gap:18px;width:min(100%,920px);padding-top:26px}.dhr-org-units:before{content:'';position:absolute;top:0;right:12%;left:12%;height:2px;background:repeating-linear-gradient(to right,#6e8798 0 4px,transparent 4px 8px)}.dhr-org-unit-node{position:relative;display:grid;justify-items:center;gap:9px;padding:16px 10px 12px;border:1px solid #dce8ee;border-radius:22px;background:#fbfdfe;box-shadow:0 5px 14px rgba(32,67,91,.05)}.dhr-org-unit-node:before{content:'';position:absolute;top:-27px;right:50%;width:2px;height:27px;background:repeating-linear-gradient(to bottom,#6e8798 0 4px,transparent 4px 8px)}.dhr-org-unit-node>strong{display:grid;place-items:center;width:94px;min-height:94px;padding:10px;border:4px solid #7b6995;border-radius:50%;color:#314d68;font-size:.76rem;line-height:1.55;background:#fff}.dhr-org-unit-node:nth-child(2)>strong{border-color:#d26b62}.dhr-org-unit-node:nth-child(3)>strong{border-color:#51899b}.dhr-org-unit-node:nth-child(4)>strong{border-color:#ca9b4c}.dhr-org-person{width:100%;padding:7px 4px;border-top:1px dashed #dbe5eb;color:#49657b;font-size:.68rem}.dhr-org-person small{display:block;margin-top:2px;color:#8495a2;font-size:.63rem}@media(max-width:850px){.dhr-org-units{grid-template-columns:repeat(2,minmax(130px,1fr))}.dhr-org-units:before{right:25%;left:25%}}@media(max-width:520px){.dhr-org-units{grid-template-columns:1fr}.dhr-org-units:before,.dhr-org-unit-node:before{display:none}}
    #hr-view .dhr-unit-management{cursor:default}.dhr-mini-org{display:grid;justify-items:center;gap:0;margin:8px 0 0;text-align:center}.dhr-mini-lead{position:relative;display:grid;gap:2px;min-width:168px;padding:9px 16px;border-radius:12px;background:#435f87;color:#fff;box-shadow:5px 5px 0 rgba(63,91,132,.16)}.dhr-mini-lead small{font-size:.58rem;color:#dce8fa}.dhr-mini-lead b{font-size:.72rem}.dhr-mini-lead:after{content:'';position:absolute;bottom:-10px;right:50%;width:2px;height:10px;background:#9caaba}.dhr-mini-supervisor{position:relative;display:grid;gap:1px;min-width:132px;margin-top:10px;padding:5px 12px;border:1px solid #dcc5c1;border-right:4px solid #c8796d;border-radius:10px;background:#fff9f8;color:#8b564e;box-shadow:3px 3px 0 rgba(199,121,109,.1)}.dhr-mini-supervisor b{font-size:.63rem}.dhr-mini-supervisor small{font-size:.53rem;color:#9e7d77}.dhr-mini-supervisor:after{content:'';position:absolute;bottom:-15px;right:50%;width:2px;height:15px;background:#9caaba}.dhr-mini-units{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%;padding-top:27px}.dhr-mini-units:before{content:'';position:absolute;top:14px;right:25%;left:25%;height:2px;background:#9caaba}.dhr-mini-unit{position:relative;display:grid;gap:3px;min-height:52px;padding:8px 9px 7px;border-radius:13px;background:#f5f8fb;color:#38546e;box-shadow:4px 4px 0 rgba(81,104,128,.1);text-align:right}.dhr-mini-unit:before{content:'';position:absolute;top:-13px;right:50%;width:2px;height:13px;background:#9caaba}.dhr-mini-unit i{display:none}.dhr-mini-unit b{display:inline-flex;align-self:start;width:max-content;max-width:100%;padding:3px 7px;border-radius:6px;background:rgba(255,255,255,.65);font-size:.6rem;font-style:normal;line-height:1.25}.dhr-mini-unit span{max-width:100%;overflow:hidden;color:#556f85;font-size:.62rem;text-overflow:ellipsis;white-space:nowrap}.dhr-mini-unit:nth-child(1){background:#edf1f9}.dhr-mini-unit:nth-child(1) b{color:#48618b}.dhr-mini-unit:nth-child(2){background:#f7e9e5}.dhr-mini-unit:nth-child(2) b{color:#a25d54}.dhr-mini-unit:nth-child(3){background:#e5f1ef}.dhr-mini-unit:nth-child(3) b{color:#39766f}.dhr-mini-unit:nth-child(4){background:#f7f0e1}.dhr-mini-unit:nth-child(4) b{color:#8c6a31}
    #hr-view .dhr-unit-technical{background:#dce8f7}.dhr-unit-technical:before{background:rgba(83,120,166,.12)}.dhr-unit-technical .dhr-tile-head{color:#466b97}
    #hr-view .dhr-unit-control{background:#c8e7dc}.dhr-unit-control:before{background:rgba(36,119,101,.11)}.dhr-unit-control .dhr-tile-head{color:#337365}
    #hr-view .dhr-unit-stack{display:grid;grid-template-rows:repeat(4,minmax(0,1fr));gap:10px;min-height:278px}.dhr-unit-single{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 15px;border:0;border-radius:16px;background:#edf1f9;color:#3b5d7d;box-shadow:0 8px 18px rgba(48,75,105,.08)}.dhr-unit-single b{font-size:.78rem}.dhr-unit-single span{display:grid;place-items:center;min-width:31px;height:31px;padding:0 7px;border-radius:10px;background:rgba(255,255,255,.72);font-size:.7rem;font-weight:800}.dhr-unit-single:nth-child(2){background:#e5f1ef;color:#39766f}.dhr-unit-single:nth-child(3){background:#f7e9e5;color:#a25d54}.dhr-unit-single:nth-child(4){background:#f7f0e1;color:#8c6a31}
    #hr-view .dhr-unit-overview{display:block;min-height:278px!important;padding:0!important;overflow:visible!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}.dhr-unit-overview:before,.dhr-unit-overview>.dhr-tile-head,.dhr-unit-overview>h3,.dhr-unit-overview>small{display:none!important}.dhr-unit-overview .dhr-unit-list{display:grid;grid-template-rows:repeat(4,minmax(0,1fr));gap:10px;height:100%;margin:0}.dhr-unit-overview .dhr-unit-list>div{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:0;padding:13px 15px;border:0;border-radius:16px;background:#edf1f9;color:#3b5d7d;box-shadow:0 8px 18px rgba(48,75,105,.08);cursor:pointer;transition:transform .18s ease,box-shadow .18s ease}.dhr-unit-overview .dhr-unit-list>div:hover{transform:translateY(-2px);box-shadow:0 12px 22px rgba(48,75,105,.13)}.dhr-unit-overview .dhr-unit-list>div:focus-visible{outline:2px solid #244b6c;outline-offset:3px}.dhr-unit-overview .dhr-unit-list b{font-size:.78rem}.dhr-unit-overview .dhr-unit-list span{display:grid;place-items:center;min-width:31px;height:31px;padding:0 7px;border-radius:10px;background:rgba(255,255,255,.72);font-size:.7rem;font-weight:800}.dhr-unit-overview .dhr-unit-list>div:nth-child(2){background:#e5f1ef;color:#39766f}.dhr-unit-overview .dhr-unit-list>div:nth-child(3){background:#f7e9e5;color:#a25d54}.dhr-unit-overview .dhr-unit-list>div:nth-child(4){background:#f7f0e1;color:#8c6a31}
    #hr-view .dhr-unit-cards .dhr-tile-contractors{background:#f8d7c6}.dhr-unit-cards .dhr-tile-contractors:before{background:rgba(191,94,63,.12)}
    #hr-view .dhr-project-histogram{background:#e7ddf1}.dhr-project-histogram:before{background:rgba(105,65,137,.12)}.dhr-project-histogram .dhr-tile-head{color:#6c4d84}.dhr-project-bars{display:flex;flex:1;align-items:end;gap:9px;min-height:128px;margin-top:12px;padding:12px 3px 0;border-bottom:1px solid rgba(89,58,117,.18);background:repeating-linear-gradient(to top,transparent 0,transparent 33px,rgba(89,58,117,.11) 34px,rgba(89,58,117,.11) 35px)}.dhr-project-bars>div{flex:1;display:grid;grid-template-rows:auto 1fr auto;align-items:end;justify-items:center;gap:5px;height:100%}.dhr-project-bars b,.dhr-project-bars span{color:#684f7a;font-size:.63rem;white-space:nowrap}.dhr-project-bars i{display:block;width:min(24px,75%);height:calc(var(--v) * 1%);min-height:6px;border-radius:8px 8px 2px 2px;background:linear-gradient(180deg,#72528c,#b599ce)}
    .dhr-project-bars.dhr-stacked-bars{height:178px;min-height:178px;gap:10px;align-items:stretch;padding-top:8px}.dhr-project-bars.dhr-stacked-bars>div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;height:178px;min-width:0}.dhr-project-stack{display:flex;flex-direction:column-reverse;width:min(34px,85%);height:calc(var(--v) * 1.65px);flex:0 0 auto;overflow:hidden;border-radius:6px 6px 2px 2px;box-shadow:0 3px 8px #44315a15}.dhr-project-stack .dhr-project-segment{display:flex;align-items:center;justify-content:center;width:100%;min-height:0;box-sizing:border-box;color:#fff;font-size:9px;font-weight:700;line-height:1;white-space:nowrap;border:0;cursor:default}.dhr-project-segment:first-child{border-radius:0 0 2px 2px}.dhr-project-segment:last-child{border-radius:6px 6px 0 0}.dhr-project-legend{display:flex;flex-wrap:wrap;gap:7px 12px;margin-top:12px}.dhr-project-legend>span{display:inline-flex;align-items:center;gap:5px;color:#624e76;font-size:.62rem;line-height:1.6}.dhr-project-legend i{display:block;width:8px;height:8px;border-radius:2px;flex:0 0 8px}

    @media(max-width:720px){#hr-view .dhr-dashboard-four{grid-template-columns:1fr}#hr-view .dhr-unit-management[open]{grid-column:auto}}
  `;
  document.head.append(style);
})();

/* HR demo workspace — isolated to the HR view; data is stored only in this browser. */
(() => {
  const STORE = 'samandis.hr.demo.v1';
  const TODAY = '2026-12-06';
  const fa = new Intl.NumberFormat('fa-IR');
  const esc = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[char]));
  const uid = () => `hr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const seed = () => ({
    units: ['مدیریت', 'دفتر فنی', 'کنترل پروژه', 'HSE'],
    personnel: [
      {id:'p1', code:'1001', name:'فرگل دانش', phone:'09120000001', discipline:'Planning & Project Control', position:'کارشناس کنترل پروژه', unit:'کنترل پروژه', type:'employee', started:'2025-04-01', ended:'', active:true},
      {id:'p2', code:'1002', name:'رضا افشار', phone:'09120000002', discipline:'Project Management', position:'مدیر پروژه', unit:'مدیریت', type:'employee', started:'2024-10-01', ended:'', active:true},
      {id:'p3', code:'1003', name:'احسان شاهین‌زاده', phone:'09120000003', discipline:'Civil', position:'سرپرست کارگاه', unit:'مدیریت', type:'employee', started:'2025-01-12', ended:'', active:true},
      {id:'p4', code:'1004', name:'احمدرضا محمدامری', phone:'09120000004', discipline:'Civil', position:'سرپرست دفتر فنی', unit:'دفتر فنی', type:'employee', started:'2025-02-01', ended:'', active:true},
      {id:'p5', code:'1005', name:'اشکان تقی‌زاده', phone:'09120000005', discipline:'Civil', position:'کارشناس دفتر فنی', unit:'دفتر فنی', type:'employee', started:'2025-07-01', ended:'', active:true},
      {id:'p6', code:'1006', name:'محسن سپه‌وند', phone:'09120000006', discipline:'Civil', position:'کارشناس اجرا', unit:'دفتر فنی', type:'employee', started:'2025-07-01', ended:'', active:true},
      {id:'p7', code:'1007', name:'عرفان افشار', phone:'09120000007', discipline:'Planning & Project Control', position:'کارشناس کنترل پروژه', unit:'کنترل پروژه', type:'employee', started:'2025-07-01', ended:'', active:true}
    ],
    subcontractors: [
      {id:'sc2', code:'SC-01', name:'ماندگار خاک سازه ایرانیان', scope:'تاپ‌دان و گودبرداری', discipline:'عملیات خاکی و گودبرداری', status:'active', staff:[{name:'رضا نعمتی',role:'سرپرست کارگاه',discipline:'عملیات خاکی',status:'active'},{name:'علی مرادی',role:'اپراتور',discipline:'عملیات خاکی',status:'active'}]},
      {id:'sc1', code:'SC-02', name:'ساتراپ فلز ایرانیان', scope:'اسکلت فلزی', discipline:'سازه فلزی', status:'active', staff:[{name:'کامران رضایی',role:'سرپرست نصب',discipline:'سازه فلزی',status:'active'},{name:'محمد کریمی',role:'جوشکار',discipline:'اجرایی',status:'active'}]},
      {id:'sc3', code:'SC-03', name:'گرانطین', scope:'ژئوتکنیک و آزمایشگاه', discipline:'ژئوتکنیک', status:'active', staff:[{name:'دکتر کلانتری',role:'مسئول فنی',discipline:'ژئوتکنیک',status:'active'}]},
      {id:'sc4', code:'SC-04', name:'پایدار خاک الوند', scope:'پایدارسازی گود و سازه نگهبان', discipline:'مهندسی خاک و پی', status:'active', staff:[{name:'امیرحسین کریمی',role:'سرپرست اجرا',discipline:'عملیات خاکی',status:'active'}]}
    ],
    attendance: [
      {id:'a1', personId:'p1', date:TODAY, in:'07:47', out:'16:20', source:'manual', status:'normal', reason:''},
      {id:'a2', personId:'p2', date:TODAY, in:'08:03', out:'17:10', source:'manual', status:'normal', reason:''},
      {id:'a3', personId:'p3', date:TODAY, in:'08:23', out:'', source:'csv', status:'incomplete', reason:''},
      {id:'a4', personId:'p4', date:TODAY, in:'07:55', out:'16:32', source:'csv', status:'normal', reason:''}
    ],
    leaves: [{id:'l1', personId:'p5', type:'ماموریت', start:TODAY, end:TODAY, reason:'بازدید ایمنی کارگاه', status:'approved'}],
    contracts: [
      {id:'c1', personId:'p3', number:'CONS-1405-03', start:'2026-01-01', end:'2026-12-22', status:'active'},
      {id:'c2', personId:'p4', number:'SUB-1405-11', start:'2026-03-21', end:'2026-12-14', status:'active'}
    ],
    trainings: [
      {id:'t1', title:'کنترل کیفیت بتن در کارگاه', discipline:'Civil', level:'intermediate', kind:'دوره تخصصی', source:'مرکز آموزش داخلی', url:'', published:'2026-10-01', description:'مرور کنترل مصالح، نمونه‌گیری و معیارهای پذیرش بتن.'},
      {id:'t2', title:'مدیریت ارزش کسب‌شده در پروژه', discipline:'Planning & Project Control', level:'advanced', kind:'وبینار', source:'مرکز آموزش داخلی', url:'', published:'2026-09-15', description:'کاربرد EVM برای کنترل زمان و هزینه پروژه.'},
      {id:'t3', title:'ایمنی کار در ارتفاع', discipline:'HSE', level:'intermediate', kind:'گواهی حرفه‌ای', source:'مرکز آموزش داخلی', url:'', published:'2026-08-20', description:'الزامات ارزیابی ریسک و کار ایمن در ارتفاع.'},
      {id:'t4', title:'مدیریت پروژه برای مدیران کارگاه', discipline:'Project Management', level:'introductory', kind:'سمینار', source:'مرکز آموزش داخلی', url:'', published:'2026-07-12', description:'هماهنگی برنامه، منابع و ریسک در محیط پروژه.'}
    ],
    trainingRecords: [{id:'r1', personId:'p5', trainingId:'t3', status:'completed', completed:'2026-09-01'}, {id:'r2', personId:'p1', trainingId:'t2', status:'saved', completed:''}],
    personnelDocuments: [],
    corrections: [],
    hrEvents: [
      {id:'event-1',title:'جلسه ارزیابی عملکرد نیم‌سال',date:'2026-12-08',time:'10:00',type:'evaluation',related:'مدیریت و کنترل پروژه',note:'مرور شاخص‌های عملکرد و برنامه اقدامات اصلاحی.'},
      {id:'event-2',title:'معاینات دوره‌ای پرسنل',date:'2026-12-10',time:'09:00',type:'medical',related:'واحد HSE و نیروهای کارگاه',note:'هماهنگی حضور نیروهای مشمول معاینات دوره‌ای.'},
      {id:'event-3',title:'آموزش ایمنی کار در ارتفاع',date:'2026-12-13',time:'14:30',type:'training',related:'HSE و پیمانکاران جزء',note:'جلسه تکمیلی برای نیروهای اجرایی و سرپرستان.'},
      {id:'event-4',title:'جلسه هماهنگی منابع انسانی',date:'2026-12-16',time:'11:00',type:'meeting',related:'مدیریت پروژه و دفتر فنی',note:'پیگیری پرونده‌ها، جذب و برنامه‌ریزی آموزش.'}
    ]
  });
  let state;
  try { state = JSON.parse(localStorage.getItem(STORE)) || seed(); } catch { state = seed(); }
  const personnelSeed = seed().personnel;
  state.personnel = personnelSeed.map((item) => ({...(state.personnel || []).find((saved) => saved.id === item.id), ...item}));
  state.units = [...new Set(['مدیریت', ...(state.units || [])])];
  const seedContractors = seed().subcontractors;
  const savedContractors = Array.isArray(state.subcontractors) ? state.subcontractors : [];
  const seededMerged = seedContractors.map((item) => {
    const saved = savedContractors.find((c) => c.id === item.id);
    return {
      ...saved,
      ...item,
      staff: saved?.staff?.length ? saved.staff : item.staff
    };
  });
  const extraContractors = savedContractors.filter((c) => c.id && !seedContractors.some((item) => item.id === c.id));
  state.subcontractors = [...seededMerged, ...extraContractors];
  state.contractorDocuments = state.contractorDocuments || [];
  state.personnelDocuments = state.personnelDocuments || [];
  state.hrEvents = state.hrEvents || seed().hrEvents;
  const save = () => localStorage.setItem(STORE, JSON.stringify(state));
  const person = (id) => state.personnel.find((item) => item.id === id);
  const mins = (value) => { if (!value) return 0; const [h,m] = value.split(':').map(Number); return h * 60 + m; };
  const duration = (row) => row.in && row.out ? Math.max(0, mins(row.out) - mins(row.in)) : 0;
  const formatHours = (value) => `${fa.format(Math.floor(value / 60))}:${String(value % 60).padStart(2, '0')}`;
  const activePeople = () => state.personnel.filter((item) => item.active);
  const currentPage = { value: 'dashboard' };
  const personnelScope = { value: '' };
  const workspace = { operations: 'attendance', records: 'contracts' };

  const style = `
    #hr-view .dhr-person-list{display:grid;gap:10px;padding:14px}#hr-view .dhr-person-card{display:grid;grid-template-columns:minmax(175px,1fr) minmax(185px,.9fr) auto;align-items:center;gap:14px;padding:14px 15px;border:1px solid #e1eaf0;border-radius:15px;background:#fff}#hr-view .dhr-person-card:hover{border-color:#c8d9e5;background:#fbfdff}#hr-view .dhr-person-name{display:flex;align-items:center;gap:10px;min-width:0}#hr-view .dhr-person-avatar{display:grid;place-items:center;flex:0 0 auto;width:36px;height:36px;border-radius:12px;background:#e9f1f6;color:#275574;font-size:.82rem;font-weight:900}#hr-view .dhr-person-name b,#hr-view .dhr-person-meta b{display:block;color:#1d496b;font-size:.82rem}#hr-view .dhr-person-name small,#hr-view .dhr-person-meta small{display:block;margin-top:4px;color:#75899b;font-size:.7rem}#hr-view .dhr-person-meta{min-width:0}#hr-view .dhr-person-doc-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap}#hr-view .dhr-person-doc-actions button{border:1px solid #dce7ee;border-radius:9px;padding:7px 9px;background:#f8fbfd;color:#365d7a;font:inherit;font-size:.7rem;font-weight:800;cursor:pointer}#hr-view .dhr-person-doc-actions button:hover{background:#eef5f8;border-color:#bdd1df}@media(max-width:820px){#hr-view .dhr-person-card{grid-template-columns:1fr;gap:10px}#hr-view .dhr-person-doc-actions{justify-content:flex-start}}
    #dhr-modal .dhr-panel{border:0;border-radius:0;background:transparent;overflow:visible}#dhr-modal .dhr-toolbar{padding:14px 14px 12px;border-bottom:1px solid #e7eef3}#dhr-modal .dhr-subpage-context{display:flex;align-items:center;gap:8px;margin:-1px -1px 0;padding:11px 14px;border-bottom:1px solid #e8eff3;background:#f8fbfd;color:#5c758a;font-size:.75rem}#dhr-modal .dhr-subpage-context b{color:#1d496b}#dhr-modal .dhr-subpage-context i{width:7px;height:7px;border-radius:50%;background:#d6a839}#dhr-modal .dhr-person-list{display:grid;gap:0;padding:0 14px}#dhr-modal .dhr-person-card{display:grid;grid-template-columns:minmax(210px,1fr) minmax(180px,.72fr) auto;align-items:center;gap:20px;padding:16px 4px;border:0;border-bottom:1px solid #e7eef3;background:transparent}#dhr-modal .dhr-person-card:last-child{border-bottom:0}#dhr-modal .dhr-person-card:hover{background:#f8fbfd}#dhr-modal .dhr-person-name{display:flex;align-items:center;gap:11px;min-width:0}#dhr-modal .dhr-person-avatar{display:grid;place-items:center;flex:0 0 auto;width:39px;height:39px;border-radius:13px;background:#e9f1f6;color:#275574;font-size:.82rem;font-weight:900}#dhr-modal .dhr-person-name b,#dhr-modal .dhr-person-meta b{display:block;color:#1d496b;font-size:.84rem;line-height:1.55}#dhr-modal .dhr-person-name small,#dhr-modal .dhr-person-meta small{display:block;margin-top:3px;color:#75899b;font-size:.71rem;line-height:1.55}#dhr-modal .dhr-person-meta{min-width:0}#dhr-modal .dhr-person-doc-actions{display:flex;align-items:center;justify-content:flex-end;gap:10px;min-width:0}#dhr-modal .dhr-profile-action{border:0;border-radius:999px;padding:8px 12px;background:#e6eff7;color:#285474;font:inherit;font-size:.72rem;font-weight:800;cursor:pointer}#dhr-modal .dhr-profile-action:hover{background:#dbeaf4}#dhr-modal .dhr-document-links{display:flex;align-items:center;gap:2px;white-space:nowrap}#dhr-modal .dhr-document-links button{border:0;border-radius:8px;padding:6px 7px;background:transparent;color:#6a8093;font:inherit;font-size:.69rem;cursor:pointer}#dhr-modal .dhr-document-links button:hover{background:#eef4f7;color:#285474}#dhr-modal .dhr-document-links button+button:before{content:'·';margin-left:8px;color:#b3c0ca}@media(max-width:820px){#dhr-modal .dhr-person-card{grid-template-columns:1fr;gap:9px;padding:14px 4px}#dhr-modal .dhr-person-doc-actions{justify-content:space-between;flex-wrap:wrap}}
    #hr-view .dhr-section-tabs{display:flex;align-items:center;gap:6px;margin:0 0 11px;padding:5px;width:max-content;max-width:100%;box-sizing:border-box;overflow-x:auto;border:1px solid #e2eaf0;border-radius:14px;background:#f8fafc}#hr-view .dhr-section-tabs button{border:0;border-radius:10px;padding:8px 12px;background:transparent;color:#6d8193;font:inherit;font-size:.76rem;font-weight:800;white-space:nowrap;cursor:pointer}#hr-view .dhr-section-tabs button.active{background:#fff;color:#1d496b;box-shadow:0 2px 7px #163a5812}#hr-view .dhr-section-caption{margin:0 0 13px;color:#71859a;font-size:.75rem}
    #hr-view .dhr-breadcrumb{display:flex;align-items:center;gap:7px;margin-bottom:7px;color:#71859a;font-size:.74rem}#hr-view .dhr-breadcrumb button{border:0;padding:0;background:transparent;color:#2d5878;font:inherit;font-weight:800;cursor:pointer}#hr-view .dhr-breadcrumb span{color:#a7b5c1}#hr-view .dhr-breadcrumb strong{color:#1d496b}#hr-view .dhr-subpage-context{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid #e8eff3;background:#f8fbfd;color:#5c758a;font-size:.75rem}#hr-view .dhr-subpage-context b{color:#1d496b}#hr-view .dhr-subpage-context i{width:7px;height:7px;border-radius:50%;background:#d6a839}
    #hr-view .dhr{padding:0 26px 28px;color:#1d3858}.dhr-top{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:0 0 18px}.dhr-top h2{margin:0;font-size:1.1rem}.dhr-top p{margin:5px 0 0;color:#708398;font-size:.78rem}.dhr-actions,.dhr-tabs,.dhr-filter{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.dhr button,.dhr select,.dhr input,.dhr textarea{font:inherit}.dhr button{cursor:pointer}.dhr-primary,.dhr-quiet,.dhr-danger{border:0;border-radius:11px;padding:9px 13px;font-size:.78rem;font-weight:800}.dhr-primary{background:#1d496b;color:#fff}.dhr-quiet{background:#eef4f7;color:#2d5878}.dhr-danger{background:#fff0ef;color:#a64742}.dhr-tabs{margin:0 -26px 20px;padding:0 26px}.dhr-tab{border:0;background:transparent;color:#71859a;padding:10px 5px;font-size:.79rem}.dhr-tab.active{color:#1d496b;font-weight:800}.dhr-panel{border:1px solid #e1eaf0;border-radius:18px;background:#fff;overflow:hidden}.dhr-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px;margin-bottom:16px}.dhr-stat{padding:16px;border:1px solid #e3ebf0;border-radius:16px;background:#fbfdfe}.dhr-stat b{display:block;font-size:1.55rem;color:#1d496b}.dhr-stat span{display:block;margin-top:6px;color:#718398;font-size:.75rem}.dhr-split{display:grid;grid-template-columns:1.35fr .65fr;gap:16px}.dhr-card{padding:18px}.dhr-card h3{margin:0 0 13px;font-size:.9rem}.dhr-chart{height:190px;display:flex;align-items:end;gap:16px;padding:15px 6px 0;border-bottom:1px solid #e6edf2;background:repeating-linear-gradient(to top,transparent 0,transparent 45px,#edf3f6 46px,#edf3f6 47px)}.dhr-bar{flex:1;display:grid;grid-template-rows:auto 1fr auto;align-items:end;justify-items:center;gap:7px;height:100%}.dhr-bar i{display:block;width:min(54px,78%);height:calc(var(--v) * 1%);min-height:6px;border-radius:10px 10px 3px 3px;background:linear-gradient(#407e9e,#255e7c)}.dhr-bar b,.dhr-bar span{font-size:.72rem;color:#587087;text-align:center}.dhr-table{width:100%;border-collapse:collapse}.dhr-table th,.dhr-table td{padding:12px 14px;border-bottom:1px solid #e8eff3;text-align:right;font-size:.78rem}.dhr-table th{color:#6e8295;background:#f8fafc}.dhr-table tr:last-child td{border-bottom:0}.dhr-badge{display:inline-flex;padding:4px 8px;border-radius:99px;background:#edf5f2;color:#277660;font-size:.7rem;font-weight:800}.dhr-badge.warn{background:#fff5e2;color:#9b691e}.dhr-badge.muted{background:#edf2f6;color:#65788a}.dhr-toolbar{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:14px;border-bottom:1px solid #e8eff3}.dhr-input{border:1px solid #d8e4ec;border-radius:10px;padding:8px 10px;background:#fff;min-width:150px}.dhr-empty{padding:44px 20px;text-align:center;color:#72869a}.dhr-empty b{display:block;color:#38566e;margin-bottom:7px}.dhr-modal{border:0;border-radius:18px;width:min(650px,calc(100vw - 28px));padding:0;box-shadow:0 24px 70px #11223a4a}.dhr-modal::backdrop{background:#162a426b;backdrop-filter:blur(4px)}.dhr-modal form{padding:22px;background:#fff}.dhr-modal header{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}.dhr-modal h3{margin:0}.dhr-close{border:0;background:#edf3f7;border-radius:50%;width:30px;height:30px}.dhr-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.dhr-field{display:grid;gap:6px}.dhr-field.full{grid-column:1/-1}.dhr-field label{font-size:.74rem;color:#486279;font-weight:800}.dhr-field input,.dhr-field select,.dhr-field textarea{border:1px solid #d8e3eb;border-radius:10px;padding:9px;background:#fff;min-width:0}.dhr-field textarea{min-height:76px;resize:vertical}.dhr-modal footer{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}.dhr-modal-workspace{width:min(1120px,calc(100vw - 46px));max-height:calc(100vh - 46px)}.dhr-modal-workspace form{display:flex;flex-direction:column;max-height:calc(100vh - 46px);padding:0}.dhr-modal-workspace header{flex:0 0 auto;margin:0;padding:18px 24px;border-bottom:1px solid #e5edf2}.dhr-modal-workspace .dhr-workspace-modal-body{flex:1;min-height:0;overflow:auto;padding:22px 24px}.dhr-modal-workspace footer{flex:0 0 auto;margin:0;padding:14px 24px;border-top:1px solid #e5edf2}.dhr-modal-workspace .dhr-section-tabs{margin:0 0 18px}.dhr-note{padding:10px 13px;margin-bottom:13px;border-radius:10px;background:#f4f8fb;color:#668096;font-size:.75rem}.dhr-org{display:grid;gap:12px}.dhr-org-unit{padding:15px;border:1px solid #e2ebf0;border-radius:13px}.dhr-org-unit b{color:#244b6c}.dhr-org-unit span{display:inline-block;margin:8px 0 0 7px;padding:5px 8px;border-radius:8px;background:#eff5f8;color:#506d85;font-size:.72rem}.dhr-toast{position:fixed;left:25px;bottom:25px;z-index:99;padding:11px 14px;border-radius:12px;background:#193b59;color:#fff;font-size:.78rem;box-shadow:0 12px 24px #10263b30}.dhr-link{color:#246388;text-decoration:none}.dhr-file{display:none}#hr-view.has-local-rail.is-active>.local-rail{right:0;left:auto;border-radius:0 28px 28px 0;transition:width .24s ease,padding .24s ease}#hr-view.has-local-rail.is-active>.module-pane{margin-right:220px;margin-left:0;border-radius:28px 0 0 28px;transition:margin-right .24s ease,border-radius .24s ease}#hr-view .hr-rail-toggle{display:grid;place-items:center;width:30px;height:30px;margin:0 0 19px auto;border:0;border-radius:10px;background:#ffffff0d;color:inherit;font:inherit;cursor:pointer;transition:transform .24s ease}#hr-view .hr-rail-toggle:hover{transform:scale(1.06)}#hr-view .local-rail-link{display:grid;grid-template-columns:25px minmax(0,1fr);align-items:center;gap:10px;position:relative;border-radius:14px;transition:padding .24s ease,background .2s,color .2s,transform .2s}#hr-view .hr-rail-icon{display:grid;place-items:center;width:25px;height:25px;border-radius:9px;background:#ffffff0d;color:inherit;font-size:.76rem;font-style:normal}#hr-view .hr-rail-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#hr-view.hr-rail-collapsed>.local-rail{width:76px;padding-right:12px;padding-left:12px}#hr-view.hr-rail-collapsed>.module-pane{margin-right:76px}#hr-view.hr-rail-collapsed .local-rail-brand,#hr-view.hr-rail-collapsed .local-rail-foot{display:none}#hr-view.hr-rail-collapsed .hr-rail-toggle{margin-right:auto;margin-left:auto;transform:rotate(180deg)}#hr-view.hr-rail-collapsed .local-rail-link{display:grid;grid-template-columns:1fr;justify-items:center;padding:10px 0}#hr-view.hr-rail-collapsed .hr-rail-label{position:absolute;right:calc(100% + 13px);top:50%;z-index:8;display:block;max-width:0;padding:0;overflow:hidden;transform:translateY(-50%);white-space:nowrap;border-radius:9px;background:#193b59;color:#fff;opacity:0;pointer-events:none;transition:max-width .18s ease,padding .18s ease,opacity .18s ease}#hr-view.hr-rail-collapsed .local-rail-link:hover .hr-rail-label{max-width:190px;padding:7px 10px;opacity:1}@media(max-width:920px){#hr-view .dhr{padding:0 16px 20px}.dhr-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dhr-split{grid-template-columns:1fr}.dhr-tabs{margin:0 -16px 16px;padding:0 16px}.dhr-table{min-width:690px}.dhr-panel{overflow-x:auto}.dhr-modal-workspace{width:calc(100vw - 26px);max-height:calc(100vh - 26px)}.dhr-modal-workspace form{max-height:calc(100vh - 26px)}.dhr-modal-workspace .dhr-workspace-modal-body{padding:16px}}@media(max-width:820px){#hr-view.has-local-rail.is-active>.local-rail{right:auto;left:0;border-radius:20px 20px 0 0}#hr-view.has-local-rail.is-active>.module-pane{margin-right:0;border-radius:0 0 20px 20px}#hr-view.hr-rail-collapsed>.local-rail{width:auto;padding:18px}#hr-view.hr-rail-collapsed .local-rail-brand,#hr-view.hr-rail-collapsed .local-rail-foot{display:block}#hr-view.hr-rail-collapsed .local-rail-link{display:grid;grid-template-columns:25px minmax(0,1fr);justify-items:stretch;padding:10px 12px}#hr-view.hr-rail-collapsed .hr-rail-label{position:static;display:block;max-width:none;padding:0;transform:none;background:transparent;color:inherit;opacity:1;pointer-events:auto}}@media(max-width:560px){.dhr-grid,.dhr-form{grid-template-columns:1fr}.dhr-top{align-items:flex-start;flex-direction:column}.dhr-toolbar{align-items:flex-start;flex-direction:column}.dhr-field.full{grid-column:auto}}
  `;

  const toast = (message) => { const item = document.createElement('div'); item.className = 'dhr-toast'; item.textContent = message; document.body.append(item); setTimeout(() => item.remove(), 2600); };
  const badge = (status) => `<span class="dhr-badge ${status === 'incomplete' || status === 'pending' || status === 'rejected' ? 'warn' : status === 'inactive' ? 'muted' : ''}">${({normal:'ثبت کامل',incomplete:'ناقص',duplicate:'تکراری',approved:'تأیید شده',rejected:'رد شده',pending:'در انتظار',active:'فعال',inactive:'غیرفعال',completed:'تکمیل شده',saved:'ذخیره شده',enrolled:'ثبت‌نام شده'})[status] || esc(status)}</span>`;
  const tabName = {dashboard:'داشبورد',personnel:'پرسنل',operations:'عملیات و کارکرد',records:'پرونده و توسعه',attendance:'تردد و شیفت',work:'کارکرد',leave:'مرخصی و مأموریت',contracts:'قرارداد و مدارک',training:'مرکز آموزش',organization:'ساختار سازمانی',subcontractors:'پیمانکاران جزء'};
  const tabs = () => `<nav class="dhr-tabs">${Object.entries(tabName).map(([key,label]) => `<button type="button" class="dhr-tab ${currentPage.value === key ? 'active' : ''}" data-page="${key}">${label}</button>`).join('')}</nav>`;
  const peopleOptions = (selected = '') => state.personnel.map((item) => `<option value="${item.id}" ${item.id === selected ? 'selected' : ''}>${esc(item.name)} · ${esc(item.code)}</option>`).join('');
  const renderSubcontractorCards = (query = '') => (state.subcontractors || []).filter((item) => !query || `${item.name} ${item.code || ''} ${item.scope} ${item.discipline || ''}`.toLowerCase().includes(query.toLowerCase())).map((item) => {
    const words = item.name.trim().split(/\s+/);
    const initials = words.length >= 2 ? `${words[0][0]}${words[1][0]}` : item.name.slice(0, 2);
    const docCount = (category) => (state.contractorDocuments || []).filter((doc) => doc.contractorId === item.id && doc.category === category).length;
    const docBtn = (category, label) => `<button type="button" data-contractor-action="doc" data-id="${esc(item.id)}" data-category="${category}">${label}${docCount(category) ? ` · ${fa.format(docCount(category))}` : ''}</button>`;
    const staffCount = (item.staff || []).length;
    return `<article class="dhr-person-card"><div class="dhr-person-name"><span class="dhr-person-avatar">${esc(initials)}</span><span><b>${esc(item.name)}</b><small>کد ${esc(item.code || 'SC')} · ${badge(item.status === 'active' ? 'active' : 'pending')}</small></span></div><div class="dhr-person-meta"><b>${esc(item.scope)}</b><small>${esc(item.discipline || 'پیمانکار اجرایی')} · ${fa.format(staffCount)} نفر معرفی‌شده</small></div><div class="dhr-person-doc-actions"><button type="button" class="dhr-profile-action" data-contractor-action="detail" data-id="${esc(item.id)}">نفرات و جزئیات</button><span class="dhr-document-links">${docBtn('company','مدارک شرکت')}${docBtn('contract','قرارداد')}${docBtn('other','سایر اسناد')}</span></div></article>`;
  }).join('') || `<div class="dhr-empty"><b>پیمانکاری پیدا نشد.</b>عبارت جست‌وجو را تغییر دهید یا پیمانکار جدیدی ثبت کنید.</div>`;
  const subcontractors = () => {
    const rows = state.subcontractors || [];
    return `<div class="dhr-panel"><div class="dhr-subpage-context"><i></i><span>فهرست پیمانکاران جزء:</span><b>پیمانکاران پروژه</b><span>· ${fa.format(rows.length)} شرکت ثبت‌شده</span></div><div class="dhr-toolbar"><div class="dhr-filter"><input class="dhr-input" id="modal-contractor-search" placeholder="جست‌وجو در پیمانکاران جزء"></div><button type="button" class="dhr-primary" data-modal-add-contractor>+ پیمانکار جدید</button></div><div class="dhr-person-list" id="modal-contractor-list">${renderSubcontractorCards()}</div></div>`;
  };
  const getDashboardMeta = () => {
    const people = activePeople();
    const subcontractorsList = state.subcontractors || seed().subcontractors;
    const management = people.filter((item) => item.unit === 'مدیریت');
    const technical = people.filter((item) => item.unit === 'دفتر فنی');
    const control = people.filter((item) => item.unit === 'کنترل پروژه');
    const manager = people.find((item) => item.position === 'مدیر پروژه') || people[0];
    const siteSupervisor = people.find((item) => item.position.includes('سرپرست کارگاه'));
    const visibleUnits = [
      { key: '__management', unit: 'واحد مدیریت', members: management },
      { key: 'دفتر فنی', unit: 'واحد دفتر فنی', members: technical },
      { key: 'کنترل پروژه', unit: 'واحد کنترل پروژه', members: control },
      { key: 'subcontractors', unit: 'پیمانکاران جزء', members: subcontractorsList.map((item) => ({ position: item.scope, name: item.name })) }
    ];
    const projectUnits = [
      { name: 'مدیریت', color: '#72568d' },
      { name: 'دفتر فنی', color: '#357eab' },
      { name: 'کنترل پروژه', color: '#319582' },
      { name: 'پیمانکاران جزء', color: '#cf9d3f' }
    ];
    const projectDays = [
      { day: 'شنبه', parts: [3, 9, 5, 17] },
      { day: 'یکشنبه', parts: [4, 13, 8, 23] },
      { day: 'دوشنبه', parts: [5, 15, 10, 27] },
      { day: 'سه‌شنبه', parts: [4, 11, 7, 21] },
      { day: 'چهارشنبه', parts: [6, 18, 12, 32] },
      { day: 'پنجشنبه', parts: [6, 20, 13, 35] },
      { day: 'جمعه', parts: [2, 5, 3, 12] }
    ].map((item) => ({ ...item, value: item.parts.reduce((sum, v) => sum + v, 0) }));
    return { people, subcontractorsList, management, technical, control, manager, siteSupervisor, visibleUnits, projectUnits, projectDays };
  };

  const dashboard = () => {
    const { manager, siteSupervisor, visibleUnits, projectUnits, projectDays } = getDashboardMeta();
    const events = sortedEvents();
    return `<div class="dhr-dashboard-four dhr-unit-cards"><section class="dhr-panel dhr-card dhr-dashboard-tile dhr-unit-card dhr-project-histogram" role="button" tabindex="0"><div class="dhr-tile-head"><span>۰۱ · پیشرفت روزانه</span><i>▥</i></div><h3>هیستوگرام پروژه</h3><p class="dhr-note">سهم هر واحد در پیشرفت روزانه · دادهٔ نمایشی</p><div class="dhr-project-bars dhr-stacked-bars">${projectDays.map((item) => `<div data-hist-day="${item.day}"><b>${fa.format(item.value)}٪</b><div class="dhr-project-stack" style="--v:${item.value}" role="img" aria-label="${item.day}: مجموع ${fa.format(item.value)} درصد؛ ${item.parts.map((value,i)=>projectUnits[i].name+' '+fa.format(value)+' واحد درصد').join('، ')}">${item.parts.map((value,i)=>`<span class="dhr-project-segment" style="height:${value/item.value*100}%;background:${projectUnits[i].color}" title="${projectUnits[i].name}: ${fa.format(value)} واحد درصد" aria-label="${projectUnits[i].name}: ${fa.format(value)} واحد درصد">${value>=9?fa.format(value):''}</span>`).join('')}</div><span>${item.day}</span></div>`).join('')}</div><div class="dhr-project-legend" aria-label="راهنمای رنگ واحدها">${projectUnits.map(unit=>`<span><i style="background:${unit.color}"></i>${unit.name}</span>`).join('')}</div></section><section class="dhr-panel dhr-card dhr-dashboard-tile dhr-unit-card dhr-unit-management" role="button" tabindex="0"><div class="dhr-tile-head"><span>۰۲ · ساختار سازمانی</span><i>⌘</i></div><h3>چارت سازمانی پروژه</h3><div class="dhr-mini-org"><div class="dhr-mini-lead"><small>مدیر پروژه</small><b>${esc(manager?.name || 'برای تکمیل')}</b></div><div class="dhr-mini-supervisor"><small>سرپرست کارگاه</small><b>${esc(siteSupervisor?.name || 'برای تکمیل')}</b></div><div class="dhr-mini-units">${visibleUnits.map(({key,unit,members}) => `<div class="dhr-mini-unit" data-org-unit="${esc(key)}"><b>${esc(unit.replace('واحد ',''))}</b><span>${esc(members[0]?.name || 'برای تکمیل')}</span></div>`).join('')}</div></div><small>نمای کلی واحدها و نفرات کلیدی</small></section><section class="dhr-panel dhr-card dhr-dashboard-tile dhr-unit-card dhr-unit-overview"><div class="dhr-tile-head"><span>۰۳ · نمای واحدها</span><i>▤</i></div><h3>واحدهای پروژه</h3><div class="dhr-unit-list">${visibleUnits.map(({unit,members}) => `<div><b>${esc(unit.replace('واحد ',''))}</b><span>${fa.format(members.length)}</span></div>`).join('')}</div><small>تعداد نفرات ثبت‌شده در هر واحد</small></section><section class="dhr-panel dhr-card dhr-dashboard-tile dhr-unit-card dhr-calendar-tile" role="button" tabindex="0"><div class="dhr-tile-head"><span>۰۴ · رویدادهای پیش‌رو</span><button type="button" class="dhr-calendar-add" data-action="add-hr-event" aria-label="افزودن رویداد جدید">+</button></div><h3>تقویم رویدادهای منابع انسانی</h3><div class="dhr-calendar-list">${events.length ? events.slice(0,3).map((record) => calendarEventMarkup(record)).join('') : '<div class="dhr-calendar-empty">رویدادی برای نمایش وجود ندارد</div>'}</div><button type="button" class="dhr-calendar-all" data-action="all-hr-events">مشاهده همه رویدادها <span>←</span></button></section></div>`;
  };
  const personnelScopeName = () => personnelScope.value === '__management' ? 'واحد مدیریت' : personnelScope.value;
  const personnel = () => { const scope = personnelScopeName(); return `<section class="dhr-panel">${scope ? `<div class="dhr-subpage-context"><i></i><span>فهرست پرسنل:</span><b>${esc(scope)}</b><span>· افراد این واحد</span></div>` : ''}<div class="dhr-toolbar"><div class="dhr-filter"><input class="dhr-input" id="person-search" placeholder="جست‌وجوی نام، کد یا تخصص">${scope ? '' : `<select class="dhr-input" id="person-filter"><option value="">همه واحدها</option><option value="__management">مدیریت</option>${state.units.map((unit) => `<option>${esc(unit)}</option>`).join('')}</select>`}</div><button class="dhr-primary" data-action="add-person">+ پرسنل جدید</button></div><div class="dhr-person-list" id="person-list">${renderPersonnelCards('',personnelScope.value)}</div></section>`; };
  const renderPersonnelCards = (query = '', unit = '') => state.personnel.filter((item) => (!query || `${item.name} ${item.code} ${item.discipline}`.toLowerCase().includes(query.toLowerCase())) && (!unit || (unit === '__management' ? item.unit === 'مدیریت' : item.unit === unit))).map((item) => { const initials = item.name.split(/\s+/).map((part) => part[0]).slice(0,2).join(''); const count = (category) => state.personnelDocuments.filter((doc) => doc.personId === item.id && doc.category === category).length; const docButton = (category, label) => `<button type="button" data-action="person-document" data-id="${item.id}" data-category="${category}">${label}${count(category) ? ` · ${fa.format(count(category))}` : ''}</button>`; return `<article class="dhr-person-card"><div class="dhr-person-name"><span class="dhr-person-avatar">${esc(initials)}</span><span><b>${esc(item.name)}</b><small>کد پرسنلی ${esc(item.code)} · ${badge(item.active ? 'active' : 'inactive')}</small></span></div><div class="dhr-person-meta"><b>${esc(item.position)}</b><small>${esc(item.unit)} · ${esc(item.discipline)}</small></div><div class="dhr-person-doc-actions"><button type="button" class="dhr-profile-action" data-action="profile" data-id="${item.id}">پروفایل</button><span class="dhr-document-links">${docButton('personnel','مدارک پرسنلی')}${docButton('contract','قرارداد')}${docButton('other','سایر اسناد')}</span></div></article>`; }).join('') || `<div class="dhr-empty"><b>پرسنلی پیدا نشد.</b>فیلتر را تغییر دهید یا فرد جدیدی ثبت کنید.</div>`;
  const attendance = () => `<section class="dhr-panel"><div class="dhr-toolbar"><div class="dhr-filter"><input class="dhr-input" id="attendance-date" type="date" value="${TODAY}"><button class="dhr-quiet" data-action="import-csv">ورود CSV / خروجی اکسل</button><input class="dhr-file" id="csv-file" type="file" accept=".csv,text/csv"></div><button class="dhr-primary" data-action="add-attendance">+ ثبت دستی تردد</button></div><div class="dhr-note">ورود فایل در دمو با CSV انجام می‌شود؛ فایل خروجی Excel را با فرمت CSV ذخیره و انتخاب کنید. ستون‌ها: personnel_code, date, check_in, check_out</div><table class="dhr-table"><thead><tr><th>پرسنل</th><th>تاریخ</th><th>ورود</th><th>خروج</th><th>منبع</th><th>وضعیت</th><th></th></tr></thead><tbody>${state.attendance.filter((item) => item.date === TODAY).map((item) => `<tr><td>${esc(person(item.personId)?.name || 'نامشخص')}</td><td>${esc(item.date)}</td><td>${esc(item.in || '—')}</td><td>${esc(item.out || '—')}</td><td>${item.source === 'csv' ? 'فایل' : 'ثبت دستی'}</td><td>${badge(item.status)}</td><td><button class="dhr-quiet" data-action="edit-attendance" data-id="${item.id}">اصلاح</button></td></tr>`).join('') || `<tr><td colspan="7" class="dhr-empty">برای این روز ترددی ثبت نشده است.</td></tr>`}</tbody></table></section>`;
  const work = () => { const rows = state.attendance.filter((row) => row.date === TODAY); return `<section class="dhr-panel"><div class="dhr-toolbar"><div><b>کارکرد روزانه · ${TODAY}</b><div class="dhr-note" style="margin:6px 0 0">مبنای دمو: ۸ ساعت کار استاندارد و ۱۵ دقیقه ارفاق.</div></div></div><table class="dhr-table"><thead><tr><th>پرسنل</th><th>کارکرد</th><th>تأخیر</th><th>اضافه‌کاری</th><th>وضعیت</th></tr></thead><tbody>${activePeople().map((item) => { const row = rows.find((r) => r.personId === item.id); const worked = duration(row || {}), late = row?.in ? Math.max(0, mins(row.in) - mins('08:15')) : 0, overtime = Math.max(0, worked - 480); return `<tr><td>${esc(item.name)}</td><td>${row?.out ? formatHours(worked) : '—'}</td><td>${row?.in ? `${fa.format(late)} دقیقه` : '—'}</td><td>${row?.out ? `${fa.format(overtime)} دقیقه` : '—'}</td><td>${row ? badge(row.status) : badge('pending')}</td></tr>`; }).join('')}</tbody></table></section>`; };
  const leave = () => `<section class="dhr-panel"><div class="dhr-toolbar"><b>درخواست‌های مرخصی و مأموریت</b><button class="dhr-primary" data-action="add-leave">+ درخواست جدید</button></div><table class="dhr-table"><thead><tr><th>پرسنل</th><th>نوع</th><th>بازه</th><th>دلیل</th><th>وضعیت</th><th></th></tr></thead><tbody>${state.leaves.map((item) => `<tr><td>${esc(person(item.personId)?.name || '')}</td><td>${esc(item.type)}</td><td>${esc(item.start)} تا ${esc(item.end)}</td><td>${esc(item.reason)}</td><td>${badge(item.status)}</td><td>${item.status === 'pending' ? `<button class="dhr-quiet" data-action="review-leave" data-id="${item.id}" data-status="approved">تأیید</button> <button class="dhr-danger" data-action="review-leave" data-id="${item.id}" data-status="rejected">رد</button>` : ''}</td></tr>`).join('') || `<tr><td colspan="6" class="dhr-empty">درخواستی ثبت نشده است.</td></tr>`}</tbody></table></section>`;
  const contracts = () => `<section class="dhr-panel"><div class="dhr-toolbar"><b>قراردادها و مدارک پرسنلی</b><button class="dhr-primary" data-action="add-contract">+ قرارداد جدید</button></div><table class="dhr-table"><thead><tr><th>پرسنل</th><th>شماره قرارداد</th><th>شروع</th><th>انقضا</th><th>وضعیت</th><th></th></tr></thead><tbody>${state.contracts.map((item) => { const near = item.end && item.end <= '2026-12-31'; return `<tr><td>${esc(person(item.personId)?.name || '')}</td><td>${esc(item.number)}</td><td>${esc(item.start)}</td><td>${esc(item.end || 'بدون انقضا')}</td><td>${badge(near ? 'pending' : item.status)}</td><td><button class="dhr-quiet" data-action="edit-contract" data-id="${item.id}">ویرایش</button></td></tr>`; }).join('') || `<tr><td colspan="6" class="dhr-empty">قراردادی ثبت نشده است.</td></tr>`}</tbody></table></section>`;
  const training = () => `<section class="dhr-panel"><div class="dhr-toolbar"><div class="dhr-filter"><select id="training-discipline" class="dhr-input"><option value="">همه دیسیپلین‌ها</option>${['Civil','Mechanical','Electrical','HSE','Planning & Project Control','QA/QC','Procurement','Project Management'].map((item) => `<option>${item}</option>`).join('')}</select><select id="training-level" class="dhr-input"><option value="">همه سطوح</option><option value="introductory">مقدماتی</option><option value="intermediate">متوسط</option><option value="advanced">پیشرفته</option></select></div><button class="dhr-primary" data-action="add-training">+ آموزش جدید</button></div><table class="dhr-table" id="training-table"><thead><tr><th>عنوان</th><th>دیسیپلین</th><th>سطح</th><th>نوع / منبع</th><th>انتشار</th><th></th></tr></thead><tbody>${renderTrainingRows()}</tbody></table></section>`;
  const renderTrainingRows = (discipline = '', level = '') => state.trainings.filter((item) => (!discipline || item.discipline === discipline) && (!level || item.level === level)).map((item) => `<tr><td><b>${esc(item.title)}</b><br><small>${esc(item.description)}</small></td><td>${esc(item.discipline)}</td><td>${({introductory:'مقدماتی',intermediate:'متوسط',advanced:'پیشرفته'})[item.level]}</td><td>${esc(item.kind)}<br><small>${esc(item.source)}</small></td><td>${esc(item.published || '—')}</td><td><button class="dhr-quiet" data-action="training-detail" data-id="${item.id}">مدیریت</button></td></tr>`).join('') || `<tr><td colspan="6" class="dhr-empty">آموزشی با این فیلتر وجود ندارد.</td></tr>`;
  const workspaceTabs = (group, items) => `<div class="dhr-section-tabs">${items.map(([key,label]) => `<button type="button" class="${workspace[group] === key ? 'active' : ''}" data-workspace="${group}:${key}">${label}</button>`).join('')}</div>`;
  const operations = () => { const views = {attendance,work,leave}; return `${workspaceTabs('operations',[['attendance','تردد و شیفت'],['work','کارکرد و تایم‌شیت'],['leave','مرخصی و مأموریت']])}<div class="dhr-section-caption">ثبت تردد، بررسی کارکرد و مدیریت درخواست‌های پرسنلی در یک فضای واحد.</div>${views[workspace.operations]()}`; };
  const records = () => { const views = {contracts,training,organization}; return `${workspaceTabs('records',[['contracts','قرارداد و مدارک'],['training','آموزش و توسعه'],['organization','ساختار سازمانی']])}<div class="dhr-section-caption">پرونده‌های همکاری، سوابق تخصصی و ساختار تیم پروژه در یک بخش.</div>${views[workspace.records]()}`; };
  const organization = () => `<section class="dhr-panel dhr-card"><div class="dhr-toolbar"><b>ساختار سازمانی پروژه</b><button class="dhr-primary" data-action="add-unit">+ واحد جدید</button></div><div class="dhr-org">${state.units.map((unit) => { const members = state.personnel.filter((item) => item.unit === unit); return `<div class="dhr-org-unit"><b>${esc(unit)}</b><div>${members.map((member) => `<span>${esc(member.position)} · ${esc(member.name)}</span>`).join('') || '<span>بدون پرسنل</span>'}</div></div>`; }).join('')}</div></section>`;
  const pageContent = (page = currentPage.value) => { const pages = {dashboard,subcontractors,personnel,operations,records,attendance,work,leave,contracts,training,organization}; return pages[page]?.() || ''; };
  const renderPage = () => { const target = document.querySelector('#hr-view .dhr'); if (!target) return; const content = pageContent(); const scopedPersonnel = currentPage.value === 'personnel' && personnelScopeName(); const title = scopedPersonnel ? `پرسنل · ${personnelScopeName()}` : tabName[currentPage.value]; const trail = currentPage.value === 'dashboard' ? '' : `<div class="dhr-breadcrumb"><span>منابع انسانی</span><span>‹</span><button type="button" data-action="back-dashboard">داشبورد</button><span>‹</span>${scopedPersonnel ? `<span>${esc(personnelScopeName())}</span><span>‹</span>` : ''}<strong>${title}</strong></div>`; const description = currentPage.value === 'dashboard' ? 'نسخه آزمایشی · اطلاعات فقط در مرورگر شما ذخیره می‌شود.' : (scopedPersonnel ? 'فهرست پرسنل واحد انتخاب‌شده.' : `صفحه مستقل «${title}» در بخش منابع انسانی.`); const backBtn = currentPage.value === 'dashboard' ? '' : '<button type="button" class="dhr-back-btn" data-action="back-dashboard">→ بازگشت به داشبورد</button>'; target.innerHTML = `<div class="dhr-top"><div>${trail}<h2>${title}</h2><p>${description}</p></div><div class="dhr-actions">${backBtn}<button class="dhr-quiet" data-action="reset-demo">بازنشانی داده‌های دمو</button></div></div>${content}`; bind(target); };
  const modalStack = [];
  let activeModalReopen = null;
  const pushModalBack = () => { if (activeModalReopen) modalStack.push(activeModalReopen); };
  const goModalBack = () => {
    const prev = modalStack.pop();
    if (prev) prev({ fromBack: true });
    else {
      activeModalReopen = null;
      document.querySelector('#dhr-modal[open]')?.close();
    }
  };
  const modal = (title, body, onSubmit, submit = 'ذخیره', opts = {}) => {
    let dialog = document.querySelector('#dhr-modal');
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = 'dhr-modal';
      document.body.append(dialog);
      dialog.addEventListener('close', () => {
        modalStack.length = 0;
        activeModalReopen = null;
      });
    }
    if (!opts.fromBack && !opts.keepStack) modalStack.length = 0;
    activeModalReopen = opts.reopen || null;
    dialog.className = 'dhr-modal dhr-modal-unified';
    const content = `<div class="dhr-workspace-modal-body">${body}</div>`;
    const backBtn = modalStack.length ? '<button type="button" class="dhr-back-btn" data-dhr-back>→ بازگشت</button>' : '';
    const cancelBtn = opts.hideCancel ? '' : '<button class="dhr-quiet" value="cancel" type="button" data-dhr-cancel>انصراف</button>';
    dialog.innerHTML = `<form method="dialog"><header><div class="dhr-modal-head-right">${backBtn}<h3>${title}</h3></div><button class="dhr-close" value="cancel" type="button" data-dhr-cancel aria-label="بستن">×</button></header>${content}<footer>${cancelBtn}<button class="dhr-primary" value="default" type="submit">${submit}</button></footer></form>`;
    dialog.querySelectorAll('[data-dhr-back]').forEach((btn) => btn.addEventListener('click', goModalBack));
    dialog.querySelectorAll('[data-dhr-cancel]').forEach((btn) => btn.addEventListener('click', () => dialog.close()));
    dialog.onclick = (event) => { if (event.target === dialog) dialog.close(); };
    const form = dialog.querySelector('form');
    form.addEventListener('submit', (event) => {
      if (event.submitter?.value === 'cancel') return;
      event.preventDefault();
      const values = Object.fromEntries(new FormData(form));
      const result = onSubmit(values, form);
      if (result !== false) {
        if (modalStack.length && submit !== 'بستن') {
          const prev = modalStack.pop();
          renderPage();
          prev({ fromBack: true });
        } else {
          dialog.close();
          renderPage();
        }
      }
    });
    if (!dialog.open) dialog.showModal();
    return dialog;
  };
  const openHistogramModal = (selectedDay = '') => {
    const { projectUnits, projectDays } = getDashboardMeta();
    const activeDay = projectDays.find((item) => item.day === selectedDay) || null;
    const peak = projectDays.reduce((best, item) => (item.value > best.value ? item : best), projectDays[0]);
    const avg = Math.round(projectDays.reduce((sum, item) => sum + item.value, 0) / projectDays.length);
    const body = `
      <div class="dhr-subpage-context"><i></i><span>گزارش پیشرفت روزانه به تفکیک واحد</span> · <b>${activeDay ? `روز انتخاب‌شده: ${esc(activeDay.day)}` : 'نمای هفتگی (دادهٔ نمایشی)'}</b></div>
      <div class="dhr-hist-summary">
        <div class="dhr-stat"><b>${fa.format(activeDay ? activeDay.value : peak.value)}٪</b><span>${activeDay ? `مجموع پیشرفت ${esc(activeDay.day)}` : `بیشترین ثبت (${esc(peak.day)})`}</span></div>
        <div class="dhr-stat"><b>${fa.format(avg)}٪</b><span>میانگین روزانه هفته</span></div>
        <div class="dhr-stat"><b>${fa.format(projectUnits.length)}</b><span>واحدهای فعال در محاسبه</span></div>
      </div>
      <table class="dhr-table">
        <thead>
          <tr>
            <th>روز هفته</th>
            ${projectUnits.map((u) => `<th><span class="dhr-hist-legend-dot" style="background:${u.color}"></span>${esc(u.name)}</th>`).join('')}
            <th>مجموع</th>
          </tr>
        </thead>
        <tbody>
          ${projectDays.map((item) => `
            <tr class="dhr-hist-row ${activeDay && activeDay.day === item.day ? 'is-selected' : ''}">
              <td><b>${esc(item.day)}</b></td>
              ${item.parts.map((val) => `<td>${fa.format(val)}٪</td>`).join('')}
              <td><b>${fa.format(item.value)}٪</b></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    modal('هیستوگرام پیشرفت روزانه پروژه', body, () => true, 'بستن', { wide: true, hideCancel: true });
  };
  const openOrgChartModal = (selectedUnitKey = '') => {
    const { manager, siteSupervisor, visibleUnits } = getDashboardMeta();
    const body = `
      <div class="dhr-subpage-context"><i></i><span>ساختار سلسله‌مراتبی و واحدهای فعال پروژه دارایی تهران</span></div>
      <div class="dhr-org-visual">
        <div class="dhr-org-level">
          <div class="dhr-org-node"><span>مدیر پروژه</span><b>${esc(manager?.name || 'تعیین نشده')}</b></div>
          <div class="dhr-org-connector"></div>
          <div class="dhr-org-node site"><span>سرپرست کارگاه</span><b>${esc(siteSupervisor?.name || 'تعیین نشده')}</b></div>
          <div class="dhr-org-connector"></div>
        </div>
        <div class="dhr-org-units">
          ${visibleUnits.map(({ key, unit, members }) => `
            <div class="dhr-org-unit-node ${selectedUnitKey && selectedUnitKey === key ? 'is-highlighted' : ''}">
              <strong>${esc(unit.replace('واحد ', ''))}</strong>
              ${members.length ? members.map((m) => `<div class="dhr-org-person"><b>${esc(m.name)}</b><small>${esc(m.position || '')}</small></div>`).join('') : '<div class="dhr-org-person"><small>نیرویی ثبت نشده</small></div>'}
            </div>
          `).join('')}
        </div>
      </div>
    `;
    modal('چارت سازمانی پروژه', body, () => true, 'بستن', { wide: true, hideCancel: true });
  };
  const findContractor = (id) => (state.subcontractors || []).find((item) => item.id === id);
  const openSubcontractorForm = (record = null, opts = {}) => modal(record ? `ویرایش پیمانکار · ${esc(record.name)}` : 'ثبت پیمانکار جزء جدید', `<div class="dhr-form">${field('code','کد پیمانکار',record?.code || `SC-0${(state.subcontractors || []).length + 1}`)}${field('name','نام شرکت / پیمانکار',record?.name || '')}${field('scope','زمینه فعالیت',record?.scope || '')}${field('discipline','دیسیپلین تخصصی',record?.discipline || '')}${selectField('status','وضعیت',[['active','فعال'],['review','در انتظار بررسی']],record?.status || 'active')}</div>`, (values) => {
    if (!values.name || !values.scope) { toast('نام شرکت و زمینه فعالیت را وارد کنید.'); return false; }
    if (record) Object.assign(record, values);
    else state.subcontractors.push({ id: uid(), ...values, staff: [] });
    save();
    toast('اطلاعات پیمانکار ذخیره شد.');
  }, 'ذخیره', { ...opts, reopen: (o) => openSubcontractorForm(record ? findContractor(record.id) : null, o) });
  const openSubcontractorStaffForm = (contractor, opts = {}) => modal(`افزودن نیرو · ${esc(contractor.name)}`, `<div class="dhr-form">${field('name','نام و نام خانوادگی','')}${field('role','سمت در پروژه','')}${field('discipline','دیسیپلین / تخصص',contractor.discipline || '')}${selectField('status','وضعیت',[['active','فعال'],['inactive','غیرفعال']],'active')}</div>`, (values) => {
    if (!values.name || !values.role) { toast('نام و سمت نیرو را وارد کنید.'); return false; }
    contractor.staff = contractor.staff || [];
    contractor.staff.push(values);
    save();
    toast('نیروی جدید به فهرست پیمانکار اضافه شد.');
  }, 'افزودن نیرو', { ...opts, reopen: (o) => openSubcontractorStaffForm(findContractor(contractor.id) || contractor, o) });
  const openSubcontractorDocument = (contractor, category, opts = {}) => {
    const labels = { company: 'مدارک شرکت', contract: 'قرارداد پیمانکار', other: 'سایر اسناد مربوطه' };
    const docs = (state.contractorDocuments || []).filter((item) => item.contractorId === contractor.id && item.category === category);
    modal(`${labels[category]} · ${esc(contractor.name)}`, `<div class="dhr-note">فایل انتخاب‌شده در نسخه دمو به‌صورت نام و مشخصات فایل در مرورگر ذخیره می‌شود.</div><div class="dhr-form"><div class="dhr-field full"><label>انتخاب فایل</label><input name="file" type="file" required></div><div class="dhr-field full"><label>توضیح (اختیاری)</label><textarea name="note" placeholder="مثلاً قرارداد امضاشده، گواهی صلاحیت یا بیمه‌نامه"></textarea></div></div>${docs.length ? `<div class="dhr-note" style="margin-top:14px"><b>فایل‌های ثبت‌شده</b><br>${docs.map((item) => `• ${esc(item.name)}${item.note ? ` · ${esc(item.note)}` : ''}`).join('<br>')}</div>` : '<div class="dhr-note" style="margin-top:14px">هنوز فایلی در این دسته ثبت نشده است.</div>'}`, (values, form) => {
      const file = form.querySelector('[name="file"]').files[0];
      if (!file) { toast('یک فایل انتخاب کنید.'); return false; }
      state.contractorDocuments.push({ id: uid(), contractorId: contractor.id, category, name: file.name, size: file.size, note: values.note || '', savedAt: new Date().toISOString() });
      save();
      toast('فایل در داده‌های دمو ثبت شد.');
    }, 'ثبت فایل', { ...opts, reopen: (o) => openSubcontractorDocument(findContractor(contractor.id) || contractor, category, o) });
  };
  const openSubcontractorDetail = (contractor, opts = {}) => {
    if (!contractor) return;
    const staff = contractor.staff || [];
    const body = `
      <div class="dhr-note"><b>${esc(contractor.scope)}</b> · ${esc(contractor.discipline || 'پیمانکار اجرایی')} · کد ${esc(contractor.code || 'SC')}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 0">
        <h4 style="margin:0;color:#1d496b">نفرات معرفی‌شده (${fa.format(staff.length)} نفر)</h4>
        <div style="display:flex;gap:8px">
          <button type="button" class="dhr-quiet" data-edit-contractor="${esc(contractor.id)}">ویرایش اطلاعات</button>
          <button type="button" class="dhr-primary" data-add-contractor-staff="${esc(contractor.id)}">+ افزودن نیرو</button>
        </div>
      </div>
      <table class="dhr-table">
        <thead><tr><th>نام و نام خانوادگی</th><th>سمت</th><th>دیسیپلین</th><th>وضعیت</th></tr></thead>
        <tbody>${staff.length ? staff.map((m) => `<tr><td><b>${esc(m.name)}</b></td><td>${esc(m.role)}</td><td>${esc(m.discipline)}</td><td>${badge(m.status === 'active' ? 'active' : 'inactive')}</td></tr>`).join('') : '<tr><td colspan="4" class="dhr-empty">نیرویی برای این پیمانکار ثبت نشده است.</td></tr>'}</tbody>
      </table>
    `;
    const dialog = modal(`پیمانکار جزء · ${esc(contractor.name)}`, body, () => true, 'بستن', { ...opts, hideCancel: true, reopen: (o) => openSubcontractorDetail(findContractor(contractor.id) || contractor, o) });
    dialog.querySelector('[data-edit-contractor]')?.addEventListener('click', () => {
      pushModalBack();
      openSubcontractorForm(contractor, { keepStack: true });
    });
    dialog.querySelector('[data-add-contractor-staff]')?.addEventListener('click', () => {
      pushModalBack();
      openSubcontractorStaffForm(contractor, { keepStack: true });
    });
  };
  const openUnitModal = (target, opts = {}) => {
    if (target === 'subcontractors') {
      const dialog = modal('پیمانکاران جزء پروژه', subcontractors(), () => true, 'بستن', { wide: true, hideCancel: true, ...opts, reopen: (o) => openUnitModal(target, o) });
      dialog.querySelector('#modal-contractor-search')?.addEventListener('input', (event) => {
        dialog.querySelector('#modal-contractor-list').innerHTML = renderSubcontractorCards(event.target.value);
      });
      dialog.querySelector('[data-modal-add-contractor]')?.addEventListener('click', () => {
        pushModalBack();
        openSubcontractorForm(null, { keepStack: true });
      });
      dialog.querySelector('#modal-contractor-list')?.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-contractor-action]');
        if (!btn) return;
        const contractor = findContractor(btn.dataset.id);
        if (!contractor) return;
        pushModalBack();
        if (btn.dataset.contractorAction === 'detail') openSubcontractorDetail(contractor, { keepStack: true });
        if (btn.dataset.contractorAction === 'doc') openSubcontractorDocument(contractor, btn.dataset.category, { keepStack: true });
      });
      return;
    }
    const label = target === '__management' ? 'مدیریت' : target;
    const count = state.personnel.filter((item) => (target === '__management' ? item.unit === 'مدیریت' : item.unit === target)).length;
    const body = `
      <div class="dhr-panel">
        <div class="dhr-subpage-context"><i></i><span>فهرست پرسنل واحد:</span><b>${esc(label)}</b><span>· ${fa.format(count)} نفر ثبت‌شده</span></div>
        <div class="dhr-toolbar">
          <div class="dhr-filter"><input class="dhr-input" id="modal-person-search" placeholder="جست‌وجو در واحد ${esc(label)}"></div>
          <button type="button" class="dhr-primary" data-modal-add-person="${esc(label)}">+ پرسنل جدید</button>
        </div>
        <div class="dhr-person-list" id="modal-person-list">${renderPersonnelCards('', target)}</div>
      </div>
    `;
    const dialog = modal(`پرسنل · واحد ${label}`, body, () => true, 'بستن', { wide: true, hideCancel: true, ...opts, reopen: (o) => openUnitModal(target, o) });
    dialog.querySelector('#modal-person-search')?.addEventListener('input', (event) => {
      dialog.querySelector('#modal-person-list').innerHTML = renderPersonnelCards(event.target.value, target);
    });
    dialog.querySelector('[data-modal-add-person]')?.addEventListener('click', () => {
      pushModalBack();
      openPerson(null, label, { keepStack: true });
    });
    dialog.querySelector('#modal-person-list')?.addEventListener('click', (event) => {
      const btn = event.target.closest('button[data-action]');
      if (!btn) return;
      pushModalBack();
      if (btn.dataset.action === 'profile') profile(person(btn.dataset.id), { keepStack: true });
      if (btn.dataset.action === 'person-document') openPersonDocument(person(btn.dataset.id), btn.dataset.category, { keepStack: true });
    });
  };
  const openWorkspacePanel = (page) => {
    document.querySelector('#dhr-modal[open]')?.close();
    if (!page || page === 'dashboard') personnelScope.value = '';
    currentPage.value = page || 'dashboard';
    renderPage();
  };
  const eventTypes = {evaluation:['ارزیابی عملکرد','evaluation'],medical:['معاینه دوره‌ای','medical'],training:['آموزش','training'],meeting:['جلسه منابع انسانی','meeting'],occasion:['مناسبت پرسنلی','occasion'],other:['سایر رویدادها','other']};
  const eventTypeLabel = (type) => eventTypes[type]?.[0] || eventTypes.other[0];
  const eventDate = (date, full = false) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', full ? {year:'numeric',month:'long',day:'numeric'} : {month:'short',day:'numeric'}).format(new Date(`${date}T12:00:00`));
  const sortedEvents = () => [...state.hrEvents].sort((a,b) => `${a.date}T${a.time || '23:59'}`.localeCompare(`${b.date}T${b.time || '23:59'}`));
  const calendarEventMarkup = (record, compact = false) => `<button type="button" class="dhr-calendar-event" data-event-id="${record.id}"><span class="dhr-event-date"><b>${eventDate(record.date)}</b></span><span class="dhr-event-copy"><b>${esc(record.title)}</b><small>${record.time ? `${esc(record.time)} · ` : ''}${esc(record.related)} </small></span><i class="dhr-event-dot ${eventTypes[record.type]?.[1] || 'other'}" title="${eventTypeLabel(record.type)}"></i></button>`;
  const renderCalendarCard = (card) => {
    const events = sortedEvents();
    card.classList.remove('dhr-tile-contractors','dhr-subcontractors-card');
    card.classList.add('dhr-calendar-tile');
    card.removeAttribute('role');
    card.removeAttribute('tabindex');
    card.innerHTML = `<div class="dhr-tile-head"><span>۰۴ · رویدادهای پیش‌رو</span><button type="button" class="dhr-calendar-add" data-action="add-hr-event" aria-label="افزودن رویداد جدید">+</button></div><h3>تقویم رویدادهای منابع انسانی</h3><div class="dhr-calendar-list">${events.length ? events.slice(0,3).map((record) => calendarEventMarkup(record)).join('') : '<div class="dhr-calendar-empty">رویدادی برای نمایش وجود ندارد</div>'}</div><button type="button" class="dhr-calendar-all" data-action="all-hr-events">مشاهده همه رویدادها <span>←</span></button>`;
    card.querySelector('[data-action="add-hr-event"]')?.addEventListener('click', (event) => { event.stopPropagation(); openHrEvent(); });
    card.querySelector('[data-action="all-hr-events"]')?.addEventListener('click', (event) => { event.stopPropagation(); openAllHrEvents(); });
    card.querySelectorAll('[data-event-id]').forEach((button) => button.addEventListener('click', (event) => { event.stopPropagation(); showHrEvent(state.hrEvents.find((item) => item.id === button.dataset.eventId)); }));
    card.onclick = () => openAllHrEvents();
    card.onkeydown = (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openAllHrEvents(); } };
  };
  const openHrEvent = (record, opts = {}) => modal(record ? 'ویرایش رویداد منابع انسانی' : 'افزودن رویداد منابع انسانی', `<div class="dhr-form">${field('title','عنوان رویداد',record?.title || '')}${selectField('type','نوع رویداد',Object.entries(eventTypes).map(([value,[label]]) => [value,label]),record?.type || 'meeting')}${field('date','تاریخ برگزاری',record?.date || TODAY,'date')}${field('time','ساعت برگزاری',record?.time || '','time')}${field('related','واحد یا افراد مرتبط',record?.related || '')}<div class="dhr-field full"><label>توضیحات</label><textarea name="note">${esc(record?.note || '')}</textarea></div></div>`, (values) => { if (!values.title || !values.date || !values.related) { toast('عنوان، تاریخ و واحد یا افراد مرتبط را کامل کنید.'); return false; } if (record) Object.assign(record, values); else state.hrEvents.push({id:uid(),...values}); save(); toast(record ? 'رویداد به‌روزرسانی شد.' : 'رویداد جدید ثبت شد.'); }, 'ذخیره', { ...opts, reopen: (o) => openHrEvent(record ? (state.hrEvents.find((item) => item.id === record.id) || record) : null, o) });
  const showHrEvent = (record, opts = {}) => { if (!record) return; modal(eventTypeLabel(record.type), `<div class="dhr-event-detail"><span class="dhr-event-type ${eventTypes[record.type]?.[1] || 'other'}">${eventTypeLabel(record.type)}</span><h4>${esc(record.title)}</h4><p><b>تاریخ:</b> ${eventDate(record.date, true)}${record.time ? ` · ساعت ${esc(record.time)}` : ''}</p><p><b>مرتبط با:</b> ${esc(record.related)}</p>${record.note ? `<p class="dhr-note">${esc(record.note)}</p>` : ''}<div class="dhr-event-detail-actions"><button type="button" class="dhr-quiet" data-event-edit="${record.id}">ویرایش</button><button type="button" class="dhr-danger" data-event-delete="${record.id}">حذف</button></div></div>`, () => true, 'بستن', { ...opts, reopen: (o) => showHrEvent(state.hrEvents.find((item) => item.id === record.id) || record, o) }); const dialog = document.querySelector('#dhr-modal'); dialog.querySelector('[data-event-edit]')?.addEventListener('click', () => { pushModalBack(); openHrEvent(record, { keepStack: true }); }); dialog.querySelector('[data-event-delete]')?.addEventListener('click', () => { state.hrEvents = state.hrEvents.filter((item) => item.id !== record.id); save(); if (modalStack.length) goModalBack(); else dialog.close(); renderPage(); toast('رویداد حذف شد.'); }); };
  const openAllHrEvents = (opts = {}) => { const events = sortedEvents(); modal('تقویم کامل رویدادهای منابع انسانی', `<div class="dhr-calendar-full">${events.length ? events.map((record) => calendarEventMarkup(record)).join('') : '<div class="dhr-calendar-empty">رویدادی برای نمایش وجود ندارد</div>'}</div>`, () => true, 'بستن', { ...opts, hideCancel: true, reopen: (o) => openAllHrEvents(o) }); const dialog = document.querySelector('#dhr-modal'); dialog.querySelectorAll('[data-event-id]').forEach((button) => button.addEventListener('click', () => { const event = state.hrEvents.find((item) => item.id === button.dataset.eventId); pushModalBack(); showHrEvent(event, { keepStack: true }); })); };
  const field = (name, label, value = '', type = 'text', extra = '') => `<div class="dhr-field ${extra}"><label>${label}</label><input name="${name}" type="${type}" value="${esc(value)}"></div>`;
  const selectField = (name,label,options,selected='',extra='') => `<div class="dhr-field ${extra}"><label>${label}</label><select name="${name}">${options.map(([value,text]) => `<option value="${esc(value)}" ${value === selected ? 'selected' : ''}>${esc(text)}</option>`).join('')}</select></div>`;
  const openPerson = (record = null, defaultUnit = '', opts = {}) => modal(record ? 'ویرایش پرسنل' : 'پرسنل جدید', `<div class="dhr-form">${field('code','کد پرسنلی',record?.code || '')}${field('name','نام و نام خانوادگی',record?.name || '')}${field('phone','شماره تماس',record?.phone || '')}${field('discipline','دیسیپلین / تخصص',record?.discipline || '')}${field('position','سمت سازمانی',record?.position || '')}${selectField('unit','واحد سازمانی',state.units.map((item)=>[item,item]),record?.unit || defaultUnit || '')}${selectField('type','نوع همکاری',[['employee','کارمند'],['contractor','پیمانکار'],['consultant','مشاور']],record?.type || 'employee')}${field('started','تاریخ شروع همکاری',record?.started || TODAY,'date')}${field('ended','تاریخ پایان همکاری',record?.ended || '','date')}</div>`, (values) => { if (state.personnel.some((item) => item.code === values.code && item.id !== record?.id)) { toast('کد پرسنلی تکراری است.'); return false; } if (record) Object.assign(record, values); else state.personnel.push(Object.assign({id:uid(),active:true},values)); save(); toast('اطلاعات پرسنل ذخیره شد.'); }, 'ذخیره', { ...opts, reopen: (o) => openPerson(record ? (person(record.id) || record) : null, defaultUnit, o) });
  const openAttendance = (record) => modal(record ? 'اصلاح تردد' : 'ثبت دستی تردد', `<div class="dhr-form">${selectField('personId','پرسنل',state.personnel.map((item)=>[item.id,`${item.name} · ${item.code}`]),record?.personId || '')}${field('date','تاریخ',record?.date || TODAY,'date')}${field('in','ساعت ورود',record?.in || '','time')}${field('out','ساعت خروج',record?.out || '','time')}<div class="dhr-field full"><label>دلیل اصلاح / توضیح</label><textarea name="reason">${esc(record?.reason || '')}</textarea></div></div>`, (values) => { const duplicate = state.attendance.find((item) => item.personId === values.personId && item.date === values.date && item.id !== record?.id); const before = record ? {...record} : null; const next = Object.assign(record || {id:uid(),source:'manual'}, values, {status: values.in && values.out ? (duplicate ? 'duplicate' : 'normal') : 'incomplete'}); if (!record) state.attendance.push(next); if (record && values.reason) state.corrections.push({id:uid(),attendanceId:record.id,before,after:{...next},reason:values.reason,date:new Date().toISOString()}); save(); toast(record ? 'اصلاح تردد ثبت شد.' : 'تردد ثبت شد.'); });
  const openLeave = () => modal('درخواست مرخصی یا مأموریت', `<div class="dhr-form">${selectField('personId','پرسنل',state.personnel.map((item)=>[item.id,item.name]))}${selectField('type','نوع درخواست',[['مرخصی','مرخصی'],['ماموریت','ماموریت']])}${field('start','از تاریخ',TODAY,'date')}${field('end','تا تاریخ',TODAY,'date')}<div class="dhr-field full"><label>دلیل</label><textarea name="reason"></textarea></div></div>`, (values) => { state.leaves.push({id:uid(),...values,status:'pending'}); save(); toast('درخواست ثبت شد.'); });
  const openContract = (record) => modal(record ? 'ویرایش قرارداد' : 'قرارداد جدید', `<div class="dhr-form">${selectField('personId','پرسنل',state.personnel.map((item)=>[item.id,item.name]),record?.personId || '')}${field('number','شماره قرارداد',record?.number || '')}${field('start','شروع',record?.start || TODAY,'date')}${field('end','تاریخ انقضا',record?.end || '','date')}</div>`, (values) => { if (record) Object.assign(record,values); else state.contracts.push({id:uid(),...values,status:'active'}); save(); toast('قرارداد ذخیره شد.'); });
  const openTraining = (record) => modal(record ? 'ویرایش آموزش' : 'آموزش جدید', `<div class="dhr-form">${field('title','عنوان آموزش',record?.title || '')}${selectField('discipline','دیسیپلین',['Civil','Mechanical','Electrical','HSE','Planning & Project Control','QA/QC','Procurement','Project Management'].map((item)=>[item,item]),record?.discipline || 'Civil')}${selectField('level','سطح',[['introductory','مقدماتی'],['intermediate','متوسط'],['advanced','پیشرفته']],record?.level || 'introductory')}${field('kind','نوع محتوا',record?.kind || 'دوره تخصصی')}${field('source','منبع / برگزارکننده',record?.source || '')}${field('url','لینک منبع (اختیاری)',record?.url || '')}${field('published','تاریخ انتشار',record?.published || TODAY,'date')}<div class="dhr-field full"><label>توضیحات</label><textarea name="description">${esc(record?.description || '')}</textarea></div></div>`, (values) => { if (record) Object.assign(record,values); else state.trainings.push({id:uid(),...values}); save(); toast('آموزش ذخیره شد.'); });
  const profile = (record, opts = {}) => { const relevant = state.trainings.filter((item) => item.discipline === record.discipline); const records = state.trainingRecords.filter((item) => item.personId === record.id); modal(`پروفایل ${esc(record.name)}`, `<div class="dhr-note">${esc(record.position)} · ${esc(record.unit)} · ${esc(record.discipline)}</div><h4>آموزش‌های پیشنهادی</h4>${relevant.length ? `<table class="dhr-table"><tbody>${relevant.map((item) => { const done = records.find((row)=>row.trainingId === item.id); return `<tr><td><b>${esc(item.title)}</b><br><small>دلیل پیشنهاد: مرتبط با دیسیپلین ${esc(record.discipline)} و سمت ${esc(record.position)}</small></td><td>${badge(done?.status || 'pending')}</td><td><button type="button" class="dhr-quiet" data-training-person="${record.id}" data-training-id="${item.id}">${done ? 'تغییر وضعیت' : 'ذخیره آموزش'}</button></td></tr>`; }).join('')}</tbody></table>` : '<div class="dhr-empty">برای این دیسیپلین آموزشی ثبت نشده است.</div>'}<div style="margin-top:14px;display:flex;gap:8px"><button type="button" class="dhr-primary" data-edit-person="${record.id}">ویرایش اطلاعات</button><button type="button" class="dhr-danger" data-deactivate="${record.id}">${record.active ? 'غیرفعال‌سازی پرسنل' : 'فعال‌سازی پرسنل'}</button></div>`, () => true, 'بستن', { ...opts, hideCancel: true, reopen: (o) => profile(person(record.id) || record, o) }); const dialog = document.querySelector('#dhr-modal'); dialog.querySelectorAll('[data-training-person]').forEach((button) => button.addEventListener('click', () => { const found = state.trainingRecords.find((row)=>row.personId === button.dataset.trainingPerson && row.trainingId === button.dataset.trainingId); if (found) found.status = found.status === 'completed' ? 'saved' : 'completed'; else state.trainingRecords.push({id:uid(),personId:button.dataset.trainingPerson,trainingId:button.dataset.trainingId,status:'saved',completed:''}); save(); profile(record, { keepStack: true }); })); dialog.querySelector('[data-edit-person]')?.addEventListener('click', () => { pushModalBack(); openPerson(record, '', { keepStack: true }); }); dialog.querySelector('[data-deactivate]')?.addEventListener('click', () => { record.active = !record.active; save(); if (modalStack.length) goModalBack(); else dialog.close(); renderPage(); toast('وضعیت پرسنل به‌روزرسانی شد.'); }); };
  const openPersonDocument = (record, category, opts = {}) => { const labels = {personnel:'مدارک پرسنلی',contract:'قرارداد',other:'سایر اسناد مربوطه'}; const docs = state.personnelDocuments.filter((item) => item.personId === record.id && item.category === category); modal(`${labels[category]} · ${record.name}`, `<div class="dhr-note">فایل انتخاب‌شده در نسخه دمو به‌صورت نام و مشخصات فایل در مرورگر ذخیره می‌شود.</div><div class="dhr-form"><div class="dhr-field full"><label>انتخاب فایل</label><input name="file" type="file" required></div><div class="dhr-field full"><label>توضیح (اختیاری)</label><textarea name="note" placeholder="مثلاً تصویر قرارداد امضاشده یا کارت ملی"></textarea></div></div>${docs.length ? `<div class="dhr-note" style="margin-top:14px"><b>فایل‌های ثبت‌شده</b><br>${docs.map((item) => `• ${esc(item.name)}${item.note ? ` · ${esc(item.note)}` : ''}`).join('<br>')}</div>` : '<div class="dhr-note" style="margin-top:14px">هنوز فایلی در این دسته ثبت نشده است.</div>'}`, (values, form) => { const file = form.querySelector('[name="file"]').files[0]; if (!file) { toast('یک فایل انتخاب کنید.'); return false; } state.personnelDocuments.push({id:uid(),personId:record.id,category,name:file.name,size:file.size,note:values.note || '',savedAt:new Date().toISOString()}); save(); toast('فایل در داده‌های دمو ثبت شد.'); }, 'ثبت فایل', { ...opts, reopen: (o) => openPersonDocument(person(record.id) || record, category, o) }); };
  const bind = (root, modalMode = false) => {
    const calendarCard = root.querySelector('.dhr-tile-contractors');
    if (calendarCard) renderCalendarCard(calendarCard);
    const unitTargets = ['__management','دفتر فنی','کنترل پروژه','subcontractors'];
    root.querySelectorAll('.dhr-unit-overview .dhr-unit-list > div').forEach((card, index) => {
      card.setAttribute('role', 'button');
      card.tabIndex = 0;
      const openUnit = () => openUnitModal(unitTargets[index]);
      card.addEventListener('click', openUnit);
      card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openUnit(); } });
    });
    const histCard = root.querySelector('.dhr-project-histogram');
    if (histCard) {
      histCard.querySelectorAll('[data-hist-day]').forEach((bar) => bar.addEventListener('click', (event) => {
        event.stopPropagation();
        openHistogramModal(bar.dataset.histDay);
      }));
      histCard.addEventListener('click', () => openHistogramModal());
      histCard.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openHistogramModal(); } });
    }
    const orgCard = root.querySelector('.dhr-unit-management');
    if (orgCard) {
      orgCard.querySelectorAll('[data-org-unit]').forEach((node) => node.addEventListener('click', (event) => {
        event.stopPropagation();
        openOrgChartModal(node.dataset.orgUnit);
      }));
      orgCard.addEventListener('click', () => openOrgChartModal());
      orgCard.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openOrgChartModal(); } });
    }
    root.querySelectorAll('[data-page]').forEach((button) => button.addEventListener('click', () => { const page = button.dataset.page || 'dashboard'; if (page === 'dashboard') { document.querySelector('#dhr-modal[open]')?.close(); openWorkspacePanel(page); return; } openWorkspacePanel(page); }));
    root.querySelectorAll('[data-workspace]').forEach((button) => button.addEventListener('click', () => { const [group, section] = button.dataset.workspace.split(':'); workspace[group] = section; openWorkspacePanel(currentPage.value); }));
    root.querySelector('[data-action="add-person"]')?.addEventListener('click', () => openPerson()); root.querySelector('#person-list')?.addEventListener('click', (event) => { const button = event.target.closest('button[data-action]'); if (!button) return; if (button.dataset.action === 'profile') profile(person(button.dataset.id)); if (button.dataset.action === 'person-document') openPersonDocument(person(button.dataset.id), button.dataset.category); });
    root.querySelector('#person-search')?.addEventListener('input', (event) => { root.querySelector('#person-list').innerHTML = renderPersonnelCards(event.target.value, root.querySelector('#person-filter')?.value || personnelScope.value); }); root.querySelector('#person-filter')?.addEventListener('change', (event) => { root.querySelector('#person-list').innerHTML = renderPersonnelCards(root.querySelector('#person-search').value,event.target.value); });
    root.querySelector('[data-action="add-attendance"]')?.addEventListener('click', () => openAttendance()); root.querySelectorAll('[data-action="edit-attendance"]').forEach((button) => button.addEventListener('click', () => openAttendance(state.attendance.find((item)=>item.id===button.dataset.id)))); root.querySelector('[data-action="import-csv"]')?.addEventListener('click', () => root.querySelector('#csv-file').click()); root.querySelector('#csv-file')?.addEventListener('change', async (event) => { const file = event.target.files[0]; if (!file) return; const [head,...lines] = (await file.text()).trim().split(/\r?\n/); const fields = head.split(',').map((item)=>item.trim().toLowerCase()); let added=0,invalid=0; lines.forEach((line) => { const data = Object.fromEntries(line.split(',').map((value,index)=>[fields[index],value.trim()])); const p = state.personnel.find((item)=>item.code === data.personnel_code); if (!p || !data.date) { invalid++; return; } const duplicate = state.attendance.some((item)=>item.personId===p.id && item.date===data.date); state.attendance.push({id:uid(),personId:p.id,date:data.date,in:data.check_in || '',out:data.check_out || '',source:'csv',status:duplicate ? 'duplicate' : (data.check_in && data.check_out ? 'normal' : 'incomplete'),reason:''}); added++; }); save(); renderPage(); toast(`${fa.format(added)} ردیف وارد شد؛ ${fa.format(invalid)} ردیف نامعتبر بود.`); });
    root.querySelector('[data-action="add-leave"]')?.addEventListener('click', openLeave); root.querySelectorAll('[data-action="review-leave"]').forEach((button)=>button.addEventListener('click',()=>{ state.leaves.find((item)=>item.id===button.dataset.id).status=button.dataset.status; save(); renderPage(); toast('وضعیت درخواست ثبت شد.'); }));
    root.querySelector('[data-action="add-contract"]')?.addEventListener('click',()=>openContract()); root.querySelectorAll('[data-action="edit-contract"]').forEach((button)=>button.addEventListener('click',()=>openContract(state.contracts.find((item)=>item.id===button.dataset.id))));
    root.querySelector('[data-action="add-training"]')?.addEventListener('click',()=>openTraining()); root.querySelectorAll('[data-action="training-detail"]').forEach((button)=>button.addEventListener('click',()=>openTraining(state.trainings.find((item)=>item.id===button.dataset.id)))); root.querySelector('#training-discipline')?.addEventListener('change',(event)=>{root.querySelector('#training-table tbody').innerHTML=renderTrainingRows(event.target.value,root.querySelector('#training-level').value)}); root.querySelector('#training-level')?.addEventListener('change',(event)=>{root.querySelector('#training-table tbody').innerHTML=renderTrainingRows(root.querySelector('#training-discipline').value,event.target.value)});
    root.querySelector('[data-action="add-unit"]')?.addEventListener('click',()=>modal('واحد سازمانی جدید',field('unit','نام واحد'),(values)=>{ if (!state.units.includes(values.unit)) state.units.push(values.unit); save(); toast('واحد ثبت شد.'); })); root.querySelectorAll('[data-action="back-dashboard"]').forEach((btn)=>btn.addEventListener('click',()=>{ document.querySelectorAll('#hr-view .local-rail-link').forEach((item)=>item.classList.toggle('active', item.dataset.page === 'dashboard')); personnelScope.value = ''; currentPage.value = 'dashboard'; document.querySelector('#dhr-modal[open]')?.close(); renderPage(); })); root.querySelector('[data-action="reset-demo"]')?.addEventListener('click',()=>{ if (confirm('تمام داده‌های آزمایشی HR این مرورگر بازنشانی شود؟')) { state=seed();save();renderPage();toast('داده‌های دمو بازنشانی شدند.'); }});
  };
  document.addEventListener('click', (event) => {
    const button = event.target.closest('#hr-view .local-rail-link[data-page]');
    if (!button || button.dataset.page === 'dashboard') return;
    event.stopImmediatePropagation();
    button.closest('.local-rail-list')?.querySelectorAll('.local-rail-link').forEach((item) => item.classList.toggle('active', item === button));
    personnelScope.value = '';
    currentPage.value = button.dataset.page;
    renderPage();
  }, true);
  const initDemo = () => { const view = document.querySelector('#hr-view'); if (!view || view.dataset.demoReady) return; view.dataset.demoReady = 'true'; const styleNode = document.createElement('style'); styleNode.textContent = style; document.head.append(styleNode); const eventsStyle = document.createElement('style'); eventsStyle.id = 'hr-events-card'; eventsStyle.textContent = `
    #hr-view .dhr-calendar-tile{background:#f8d7c6!important;color:#633c35}
    #hr-view .dhr-calendar-tile:before{background:rgba(191,94,63,.12)}
    #hr-view .dhr-calendar-tile .dhr-tile-head{margin-bottom:7px;color:#965342}
    #hr-view .dhr-calendar-tile h3{margin-bottom:9px;color:#633c35;font-size:.98rem}
    #hr-view .dhr-calendar-add{display:grid;place-items:center;width:29px;height:29px;border:0;border-radius:10px;background:#fff7f2;color:#8f4e3e;font:inherit;font-size:1.15rem;line-height:1;cursor:pointer}
    #hr-view .dhr-calendar-list{display:grid;gap:4px;min-height:0}
    #hr-view .dhr-calendar-event{display:grid;grid-template-columns:48px minmax(0,1fr) 8px;align-items:center;gap:8px;width:100%;padding:5px 0;border:0;border-bottom:1px solid rgba(129,72,56,.14);background:transparent;text-align:right;color:inherit;font:inherit;cursor:pointer}
    #hr-view .dhr-calendar-event:last-child{border-bottom:0}
    #hr-view .dhr-calendar-event:hover .dhr-event-copy b{text-decoration:underline}
    #hr-view .dhr-event-date{display:grid;place-items:center;min-height:31px;padding:3px 4px;border-radius:9px;background:#fff4ec;color:#814a3e;font-size:.62rem;font-weight:800;line-height:1.35}
    #hr-view .dhr-event-copy{display:grid;gap:2px;min-width:0}
    #hr-view .dhr-event-copy b{overflow:hidden;color:#633c35;font-size:.71rem;text-overflow:ellipsis;white-space:nowrap}
    #hr-view .dhr-event-copy small{overflow:hidden;color:#91675d;font-size:.62rem;text-overflow:ellipsis;white-space:nowrap}
    #hr-view .dhr-event-dot{width:7px;height:7px;border-radius:50%;background:#a16658}
    #hr-view .dhr-event-dot.evaluation,.dhr-event-type.evaluation{background:#855f9d}
    #hr-view .dhr-event-dot.medical,.dhr-event-type.medical{background:#4b9b8a}
    #hr-view .dhr-event-dot.training,.dhr-event-type.training{background:#ca9134}
    #hr-view .dhr-event-dot.meeting,.dhr-event-type.meeting{background:#567aa5}
    #hr-view .dhr-event-dot.occasion,.dhr-event-type.occasion{background:#b56e7d}
    #hr-view .dhr-calendar-all{display:flex;align-items:center;justify-content:space-between;gap:7px;margin-top:auto;padding:9px 0 0;border:0;border-top:1px solid rgba(129,72,56,.14);background:transparent;color:#814a3e;font:inherit;font-size:.68rem;font-weight:800;cursor:pointer}
    #hr-view .dhr-calendar-all span{font-size:.9rem}
    #hr-view .dhr-calendar-empty{display:grid;place-items:center;min-height:112px;color:#91675d;font-size:.73rem}
    #hr-view .dhr-calendar-full{display:grid;gap:7px;max-height:54vh;overflow:auto}
    #hr-view .dhr-calendar-full .dhr-calendar-event{grid-template-columns:72px minmax(0,1fr) 9px;padding:9px 2px}
    #hr-view .dhr-calendar-full .dhr-event-date{font-size:.72rem}
    #hr-view .dhr-calendar-full .dhr-event-copy b{font-size:.8rem}
    #hr-view .dhr-calendar-full .dhr-event-copy small{font-size:.7rem}
    #hr-view .dhr-event-detail h4{margin:12px 0 10px;color:#1d496b}
    #hr-view .dhr-event-detail p{margin:8px 0;color:#526e86;font-size:.8rem;line-height:1.8}
    #hr-view .dhr-event-type{display:inline-flex;padding:4px 8px;border-radius:99px;color:#fff;font-size:.68rem;font-weight:800}
    #hr-view .dhr-event-detail-actions{display:flex;gap:8px;margin-top:16px}
  `; document.head.append(eventsStyle); const pane = view.querySelector('.module-pane') || view; pane.innerHTML = `<div class="section-hero"><h1>منابع انسانی</h1><p>مدیریت آزمایشی پرسنل، عملیات کارکرد، پرونده‌های همکاری و آموزش‌های تخصصی پروژه.</p></div><div class="dhr"></div><footer class="section-footer">نسخه دمو · داده‌ها فقط در مرورگر شما ذخیره می‌شوند.</footer>`; const rail = view.querySelector('.local-rail'); const railItems=[['dashboard','داشبورد','⌂'],['personnel','پرسنل','◌'],['operations','عملیات و کارکرد','◷'],['records','پرونده و توسعه','▣']]; if (rail) { const list=rail.querySelector('.local-rail-list'); if (list) list.innerHTML=railItems.map(([page,label,icon],index)=>`<button type="button" class="local-rail-link ${index === 0 ? 'active' : ''}" data-page="${page}" title="${label}"><i class="hr-rail-icon" aria-hidden="true">${icon}</i><span class="hr-rail-label">${label}</span></button>`).join(''); const persisted = localStorage.getItem('samandis.hr.rail.collapsed') === 'true'; view.classList.toggle('hr-rail-collapsed', persisted); const toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'hr-rail-toggle'; toggle.title = 'باز و بسته کردن سایدبار'; toggle.setAttribute('aria-label', 'باز و بسته کردن سایدبار'); toggle.textContent = '‹'; rail.prepend(toggle); toggle.addEventListener('click', () => { view.classList.toggle('hr-rail-collapsed'); localStorage.setItem('samandis.hr.rail.collapsed', String(view.classList.contains('hr-rail-collapsed'))); }); rail.querySelectorAll('.local-rail-link').forEach((button)=>{ button.addEventListener('click',()=>{ rail.querySelectorAll('.local-rail-link').forEach((item)=>item.classList.toggle('active',item===button)); personnelScope.value=''; currentPage.value=button.dataset.page || 'dashboard'; renderPage(); }); }); } renderPage(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initDemo); else setTimeout(initDemo, 0);
})();

/* Connected rail geometry, scoped to the HR demo only. */
(() => {
  const inject = () => {
    if (document.querySelector('#hr-rail-geometry')) return;
    const style = document.createElement('style');
    style.id = 'hr-rail-geometry';
    style.textContent = `
      #hr-view.has-local-rail.is-active>.local-rail{padding:22px 14px 22px 0!important}
      #hr-view.has-local-rail.is-active>.local-rail .local-rail-brand{padding:4px 10px 21px 16px;margin-bottom:17px}
      #hr-view.has-local-rail.is-active>.local-rail .local-rail-foot{padding:16px 10px 0 16px}
      #hr-view.has-local-rail.is-active>.local-rail .local-rail-list{gap:8px;margin:0;padding:0}
      #hr-view.has-local-rail.is-active>.local-rail .local-rail-link{min-height:44px;margin:0;padding:10px 12px 10px 16px;border-radius:0 16px 16px 0}
      #hr-view.has-local-rail.is-active>.local-rail .local-rail-link.active{position:relative;width:calc(100% + 2px);margin:0 0 0 -2px;padding:10px 12px 10px 18px;transform:none;border-radius:0 16px 16px 0;background:#eee7dc!important;color:#214b68;box-shadow:none}
      #hr-view.has-local-rail.is-active>.local-rail .local-rail-link.active:before,#hr-view.has-local-rail.is-active>.local-rail .local-rail-link.active:after{content:'';position:absolute;left:2px;right:auto;display:block;width:16px;height:16px;border-radius:0;pointer-events:none}
      #hr-view.has-local-rail.is-active>.local-rail .local-rail-link.active:before{top:auto;bottom:100%;background:radial-gradient(circle at 100% 0,transparent 16px,#eee7dc 16.5px)}
      #hr-view.has-local-rail.is-active>.local-rail .local-rail-link.active:after{top:100%;bottom:auto;background:radial-gradient(circle at 100% 100%,transparent 16px,#eee7dc 16.5px)}
      #hr-view.hr-rail-collapsed>.local-rail{padding:22px 12px!important}
      #hr-view.hr-rail-collapsed .local-rail-link{width:100%!important;margin-left:0!important;padding:10px 0!important;border-radius:14px!important}
      #hr-view.hr-rail-collapsed .local-rail-link.active:before,#hr-view.hr-rail-collapsed .local-rail-link.active:after{display:none!important}
      @media(max-width:820px){#hr-view.has-local-rail.is-active>.local-rail{padding:20px 16px!important}#hr-view.has-local-rail.is-active>.local-rail .local-rail-link,#hr-view.has-local-rail.is-active>.local-rail .local-rail-link.active{width:100%;margin-left:0;padding:10px 12px;border-radius:12px}#hr-view.has-local-rail.is-active>.local-rail .local-rail-link.active:before,#hr-view.has-local-rail.is-active>.local-rail .local-rail-link.active:after{display:none}}
      #hr-view .dhr-dashboard-sections{display:grid;grid-template-columns:1.45fr .85fr;gap:16px;margin-bottom:16px}#hr-view .dhr-subcontractors{display:grid;gap:8px}#hr-view .dhr-subcontractors>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 9px;align-items:center;padding:11px 0;border-bottom:1px solid #e8eff3}#hr-view .dhr-subcontractors>div:last-child{border-bottom:0}#hr-view .dhr-subcontractors b{font-size:.8rem}#hr-view .dhr-subcontractors span{color:#708398;font-size:.73rem}#hr-view .dhr-subcontractors .dhr-badge{grid-row:1 / span 2;grid-column:2}#hr-view .dhr-dashboard-org{margin-top:0}#hr-view .dhr-org-chart{padding:8px 3px 0;text-align:center}#hr-view .dhr-org-root{display:inline-grid;gap:4px;padding:10px 18px;border-radius:13px;background:#1d496b;color:#fff;font-size:.72rem}#hr-view .dhr-org-root b{font-size:.82rem}#hr-view .dhr-org-branches{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:24px;padding-top:17px}#hr-view .dhr-org-branches:before{content:'';position:absolute;top:0;right:12.5%;left:12.5%;height:1px;background:#dce7ee}#hr-view .dhr-org-branch{position:relative;display:grid;gap:7px;padding:13px 9px;border:1px solid #e1eaf0;border-radius:13px;background:#fbfdfe}#hr-view .dhr-org-branch:before{content:'';position:absolute;top:-18px;right:50%;width:1px;height:18px;background:#dce7ee}#hr-view .dhr-org-branch>b{color:#244b6c;font-size:.76rem}#hr-view .dhr-org-branch span{display:grid;gap:3px;color:#526e86;font-size:.7rem}#hr-view .dhr-org-branch small{color:#8293a2;font-size:.67rem}@media(max-width:920px){#hr-view .dhr-dashboard-sections{grid-template-columns:1fr}#hr-view .dhr-org-branches{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){#hr-view .dhr-org-branches{grid-template-columns:1fr}#hr-view .dhr-org-branches:before{display:none}#hr-view .dhr-org-branch:before{display:none}}
      #hr-view .dhr-project-histogram,#hr-view .dhr-unit-management,#hr-view .dhr-calendar-tile{cursor:pointer;transition:transform .18s ease,box-shadow .18s ease}
      #hr-view .dhr-project-histogram:hover,#hr-view .dhr-unit-management:hover,#hr-view .dhr-calendar-tile:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(29,73,107,.12)}
      #hr-view .dhr-project-bars.dhr-stacked-bars>div{cursor:pointer}
      #hr-view .dhr-mini-unit{cursor:pointer;transition:transform .16s ease}
      #hr-view .dhr-mini-unit:hover{transform:translateY(-1px)}
      #dhr-modal button,#dhr-modal select,#dhr-modal input,#dhr-modal textarea{font:inherit}
      #dhr-modal button{cursor:pointer}
      #dhr-modal .dhr-hist-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;margin:14px 0 18px}
      #dhr-modal .dhr-hist-legend-dot{display:inline-block;width:9px;height:9px;border-radius:3px;margin-left:6px;vertical-align:middle}
      #dhr-modal .dhr-hist-row.is-selected{background:#f3ecff}
      #dhr-modal .dhr-hist-row.is-selected td{color:#214263;font-weight:700}
      #dhr-modal .dhr-org-visual{display:grid;justify-items:center;gap:0;padding:20px 8px 8px;text-align:center}
      #dhr-modal .dhr-org-unit-node.is-highlighted{border-color:#4b7fa5;background:#f4f9fd;box-shadow:0 8px 20px rgba(49,93,126,.14)}
      #dhr-modal .dhr-contractors-page{display:grid;gap:14px;padding:14px}
      #dhr-modal .dhr-contractor-group{border:1px solid #e1eaf0;border-radius:14px;overflow:hidden;background:#fff}
      #dhr-modal .dhr-contractor-group>header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 16px;background:#f8fafc;border-bottom:1px solid #e8eff3}
      #dhr-modal .dhr-contractor-group>header b{display:block;color:#1d496b;font-size:.88rem}
      #dhr-modal .dhr-contractor-group>header span{color:#6f8396;font-size:.75rem}
      #dhr-modal .dhr-calendar-full{display:grid;gap:7px;max-height:54vh;overflow:auto}
      #dhr-modal .dhr-calendar-event{display:grid;grid-template-columns:72px minmax(0,1fr) 9px;align-items:center;gap:10px;width:100%;padding:9px 4px;border:0;border-bottom:1px solid #edf2f6;background:transparent;text-align:right;color:inherit}
      #dhr-modal .dhr-calendar-event:last-child{border-bottom:0}
      #dhr-modal .dhr-event-date{display:grid;place-items:center;min-height:32px;padding:4px 6px;border-radius:9px;background:#fff4ec;color:#814a3e;font-size:.72rem;font-weight:800}
      #dhr-modal .dhr-event-copy{display:grid;gap:2px;min-width:0}
      #dhr-modal .dhr-event-copy b{color:#1d496b;font-size:.82rem}
      #dhr-modal .dhr-event-copy small{color:#71859a;font-size:.72rem}
      #dhr-modal .dhr-event-dot{width:8px;height:8px;border-radius:50%;background:#a16658}
      #dhr-modal .dhr-event-detail h4{margin:12px 0 10px;color:#1d496b}
      #dhr-modal .dhr-event-detail p{margin:8px 0;color:#526e86;font-size:.8rem;line-height:1.8}
      #dhr-modal .dhr-event-type{display:inline-flex;padding:4px 8px;border-radius:99px;color:#fff;font-size:.68rem;font-weight:800}
      #dhr-modal .dhr-event-detail-actions{display:flex;gap:8px;margin-top:16px}
      #dhr-modal.dhr-modal-unified{position:fixed;inset:auto;top:88px;right:220px;bottom:0;left:0;margin:auto;width:min(840px,calc(100vw - 220px - 1.5cm));height:min(540px,calc(100vh - 88px - 1.5cm));max-width:none;max-height:none;padding:0;overflow:hidden;border:0;border-radius:18px;box-shadow:0 24px 70px #11223a4a}
      body:has(#hr-view.hr-rail-collapsed) #dhr-modal.dhr-modal-unified{right:76px;width:min(840px,calc(100vw - 76px - 1.5cm))}
      #dhr-modal.dhr-modal-unified>form{display:flex;flex-direction:column;width:100%;height:100%;max-height:none;padding:0;box-sizing:border-box;background:#fff}
      #dhr-modal.dhr-modal-unified>form>header{flex:0 0 auto;margin:0;padding:18px 24px;border-bottom:1px solid #e5edf2}
      #dhr-modal.dhr-modal-unified .dhr-workspace-modal-body{flex:1 1 auto;min-height:0;overflow:auto;padding:22px 24px}
      #dhr-modal.dhr-modal-unified>form>footer{flex:0 0 auto;margin:0;padding:14px 24px;border-top:1px solid #e5edf2}
      .dhr-modal-head-right{display:flex;align-items:center;gap:10px;min-width:0}
      .dhr-back-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid #d5e2ec;border-radius:10px;padding:7px 12px;background:#f2f7fa;color:#1d496b;font:inherit;font-size:.76rem;font-weight:800;cursor:pointer;transition:background .15s ease,border-color .15s ease}
      .dhr-back-btn:hover{background:#e4eef5;border-color:#b7cede}
      @media(max-width:820px){#dhr-modal.dhr-modal-unified,body:has(#hr-view.hr-rail-collapsed) #dhr-modal.dhr-modal-unified{top:0;right:0;bottom:0;left:0;width:calc(100vw - 24px);height:min(560px,calc(100vh - 24px))}}
      @media(max-width:640px){#dhr-modal .dhr-hist-summary{grid-template-columns:1fr}}
    `;
    document.head.append(style);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject); else inject();
})();
