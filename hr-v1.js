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
      {id:'p1', code:'1001', name:'فرگل دانش', phone:'09120000001', discipline:'Planning & Project Control', position:'کارشناس کنترل پروژه', unit:'کنترل پروژه', type:'employee', started:'2025-04-01', ended:'', active:true, birthCertNo:'440946034', fatherName:'فرزین', birthDate:'1380/02/19', nationalCode:'440946034', issuePlace:'تهران', maritalStatus:'single', childrenCount:0, militaryStatus:'-', education:'لیسانس', address:'تهران، شریعتی، بالاتر از پل رومی، کوچه عاج، مجتمع مسکونی عاج، پلاک ۱، واحد ۱۶'},
      {id:'p2', code:'1002', name:'رضا افشار', phone:'09120000002', discipline:'Project Management', position:'مدیر پروژه', unit:'مدیریت', type:'employee', started:'2024-10-01', ended:'', active:true, birthCertNo:'131', fatherName:'مندنی', birthDate:'1351/03/20', nationalCode:'1819619291', issuePlace:'تهران', maritalStatus:'married', childrenCount:2, militaryStatus:'پایان خدمت', education:'دکتری', address:'کرج، بلوار نبوت، خیابان عمار، پلاک ۲'},
      {id:'p3', code:'1003', name:'احسان شاهین‌زاده', phone:'09120000003', discipline:'Civil', position:'سرپرست کارگاه', unit:'مدیریت', type:'employee', started:'2025-01-12', ended:'', active:true, birthCertNo:'', fatherName:'', birthDate:'', nationalCode:'', issuePlace:'تهران', maritalStatus:'single', childrenCount:0, militaryStatus:'پایان خدمت', education:'لیسانس', address:''},
      {id:'p4', code:'1004', name:'احمدرضا محمدامری', phone:'09120000004', discipline:'Civil', position:'سرپرست دفتر فنی', unit:'دفتر فنی', type:'employee', started:'2025-02-01', ended:'', active:true, birthCertNo:'', fatherName:'', birthDate:'', nationalCode:'', issuePlace:'تهران', maritalStatus:'married', childrenCount:1, militaryStatus:'پایان خدمت', education:'کارشناسی ارشد', address:''},
      {id:'p5', code:'1005', name:'اشکان تقی‌زاده', phone:'09120000005', discipline:'Civil', position:'سرپرست دفتر فنی', unit:'دفتر فنی', type:'employee', started:'2025-07-01', ended:'', active:true, birthCertNo:'678', fatherName:'پرویز', birthDate:'1358/01/03', nationalCode:'0070838151', issuePlace:'تهران', maritalStatus:'married', childrenCount:1, militaryStatus:'پایان خدمت', education:'کارشناسی ارشد', address:'تهران، الهیه، خیابان گلنار، خیابان ماهرو، بن‌بست ماگنولیا، برج گلناز'},
      {id:'p6', code:'1006', name:'محسن سپه‌وند', phone:'09120000006', discipline:'Civil', position:'کارشناس اجرا', unit:'دفتر فنی', type:'employee', started:'2025-07-01', ended:'', active:true, birthCertNo:'1472', fatherName:'نورمحمد', birthDate:'1366/06/31', nationalCode:'6129974353', issuePlace:'خرم‌آباد', maritalStatus:'married', childrenCount:2, militaryStatus:'معاف از خدمت', education:'کارشناسی', address:'تهران، خیام شمالی، کوچه مهدویان احدی، کوچه محمدی خلص، بن‌بست مهدویان، پلاک ۱، واحد ۲'},
      {id:'p7', code:'1007', name:'عرفان افشار', phone:'09120000007', discipline:'Planning & Project Control', position:'کارشناس کنترل پروژه', unit:'کنترل پروژه', type:'employee', started:'2025-07-01', ended:'', active:true, birthCertNo:'1743462816', fatherName:'رضا', birthDate:'1380/04/12', nationalCode:'1743462816', issuePlace:'اهواز', maritalStatus:'single', childrenCount:0, militaryStatus:'معافیت تحصیلی', education:'لیسانس', address:'کرج، بلوار نبوت، خیابان عمار، پلاک ۲'},
      {id:'p8', code:'1008', name:'پژمان ملکیان', phone:'09120000008', discipline:'Civil', position:'سرپرست کارگاه', unit:'مدیریت', type:'employee', started:'2025-05-01', ended:'', active:true, birthCertNo:'1185', fatherName:'محسن', birthDate:'1354/03/28', nationalCode:'0070647119', issuePlace:'تهران', maritalStatus:'married', childrenCount:1, militaryStatus:'پایان خدمت', education:'لیسانس', address:'مهرشهر، بلوار ارم، نرگس غربی، پلاک ۶۷، واحد ۷'},
      {id:'p9', code:'1009', name:'محسن دادخواه گندشمین', phone:'09120000009', discipline:'Civil', position:'سرپرست دفتر فنی', unit:'دفتر فنی', type:'employee', started:'2025-05-01', ended:'', active:true, birthCertNo:'7050', fatherName:'زلفعلی', birthDate:'1365/10/25', nationalCode:'1467141781', issuePlace:'اردبیل', maritalStatus:'married', childrenCount:1, militaryStatus:'پایان خدمت', education:'لیسانس', address:'تهران، شهر قدس، میدان ۹ دی، خیابان طالقانی، کوچه میعاد، پلاک ۱۴، واحد ۶'},
      {id:'p10', code:'1010', name:'محمدحسین امیری فر', phone:'09120000010', discipline:'Planning & Project Control', position:'کارشناس کنترل پروژه', unit:'کنترل پروژه', type:'employee', started:'2025-06-01', ended:'', active:true, birthCertNo:'0150591918', fatherName:'سعید', birthDate:'1383/01/23', nationalCode:'0150591918', issuePlace:'تهران', maritalStatus:'single', childrenCount:0, militaryStatus:'معافیت تحصیلی', education:'لیسانس', address:'تهران، دریاچه چیتگر، بلوار جنگلبان، کوچه میلاد چهارم، برج ساحل'},
      {id:'p11', code:'1011', name:'سیامک اسکندرپور', phone:'09120000011', discipline:'Mechanical', position:'تکنسین تأسیسات', unit:'دفتر فنی', type:'employee', started:'2025-06-01', ended:'', active:true, birthCertNo:'28654', fatherName:'گل احمد', birthDate:'1359/06/29', nationalCode:'0060149957', issuePlace:'تهران', maritalStatus:'married', childrenCount:1, militaryStatus:'پایان خدمت', education:'دیپلم', address:'کرج، فردیس، میدان فلکه پنجم، خیابان ۶۲ ام، مجتمع مهرگان، بلوک ۲ غربی، واحد ۳'},
      {id:'p12', code:'1012', name:'مهدی مظاهری', phone:'09120000012', discipline:'HSE', position:'نگهبان شب', unit:'HSE', type:'employee', started:'2025-06-01', ended:'', active:true, birthCertNo:'444', fatherName:'غلامرضا', birthDate:'1356/06/01', nationalCode:'3979271129', issuePlace:'تویسرکان', maritalStatus:'single', childrenCount:0, militaryStatus:'پایان خدمت', education:'دیپلم', address:'تهران، بلوار میرداماد، نبش خیابان حصاری، پلاک ۱۳۶'},
      {id:'p13', code:'1013', name:'مهدی مومنی', phone:'09120000013', discipline:'HSE', position:'نگهبان روز', unit:'HSE', type:'employee', started:'2025-06-01', ended:'', active:true, birthCertNo:'74644', fatherName:'رمضانعلی', birthDate:'1366/01/28', nationalCode:'0078210402', issuePlace:'تهران', maritalStatus:'single', childrenCount:0, militaryStatus:'پایان خدمت', education:'فوق دیپلم', address:'تهران، میدان سبلان، خیابان شهید حیدری، پلاک ۳۴۷'},
      {id:'p14', code:'1014', name:'هاجر بی‌غم', phone:'09120000014', discipline:'HSE', position:'نیروی خدماتی', unit:'HSE', type:'employee', started:'2025-06-01', ended:'', active:true, birthCertNo:'105', fatherName:'برات‌محمد', birthDate:'1367/02/01', nationalCode:'0873027221', issuePlace:'قوچان', maritalStatus:'married', childrenCount:0, militaryStatus:'-', education:'سیکل', address:'خزانه، مترو بخارایی، کوچه شریعتی، بن‌بست نمازی'},
      {id:'p15', code:'1015', name:'سعید احمدی', phone:'09120000015', discipline:'HSE', position:'نگهبان', unit:'HSE', type:'employee', started:'2025-06-01', ended:'', active:true, birthCertNo:'24', fatherName:'محمد', birthDate:'1363/06/13', nationalCode:'0559255446', issuePlace:'خمین', maritalStatus:'married', childrenCount:1, militaryStatus:'معاف از خدمت', education:'سیکل', address:'خمین، خیابان فردوسی، کوچه فروغ، پلاک ۲'}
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
    contractorDocuments: [],
    monthlyTimesheets: {},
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
  const savedPersonnel = Array.isArray(state.personnel) ? state.personnel : [];
  const mergedSeedPersonnel = personnelSeed.map((item) => {
    const saved = savedPersonnel.find((s) => s.id === item.id) || {};
    const merged = { ...item, ...saved };
    ['birthCertNo','fatherName','birthDate','nationalCode','issuePlace','militaryStatus','education','address'].forEach((k) => {
      if (!merged[k] && item[k]) merged[k] = item[k];
    });
    if (saved.maritalStatus === undefined && item.maritalStatus !== undefined) merged.maritalStatus = item.maritalStatus;
    if (saved.childrenCount === undefined && item.childrenCount !== undefined) merged.childrenCount = item.childrenCount;
    return merged;
  });
  const extraSavedPersonnel = savedPersonnel.filter((p) => p.id && !personnelSeed.some((item) => item.id === p.id));
  state.personnel = [...mergedSeedPersonnel, ...extraSavedPersonnel];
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
  state.monthlyTimesheets = state.monthlyTimesheets || {};
  state.monthlyPayrolls = state.monthlyPayrolls || {};
  state.hrEvents = state.hrEvents || seed().hrEvents;
  const save = () => localStorage.setItem(STORE, JSON.stringify(state));
  const person = (id) => state.personnel.find((item) => item.id === id);
  const mins = (value) => { if (!value) return 0; const [h,m] = value.split(':').map(Number); return h * 60 + m; };
  const duration = (row) => row.in && row.out ? Math.max(0, mins(row.out) - mins(row.in)) : 0;
  const formatHours = (value) => `${fa.format(Math.floor(value / 60))}:${String(value % 60).padStart(2, '0')}`;
  const activePeople = () => state.personnel.filter((item) => item.active);
  const currentPage = { value: 'dashboard' };
  const personnelScope = { value: '' };
  const selectedTimesheetMonth = { value: '' };
  const selectedTimesheetPerson = { value: '' };
  const selectedTimesheetFileId = { value: '' };
  const selectedPayrollMonth = { value: '' };
  const payrollSubTab = { value: 'summary' };
  const timesheetEditMode = { value: false };
  const tsUndoStack = [];
  const payrollUndoStack = [];
  const pushTsUndo = (mKey) => {
    if (!mKey) return;
    tsUndoStack.push({ mKey, snapshot: JSON.parse(JSON.stringify(getMonthRecord(mKey))) });
    if (tsUndoStack.length > 40) tsUndoStack.shift();
  };
  const pushPayrollUndo = (mKey) => {
    if (!mKey) return;
    payrollUndoStack.push({ mKey, snapshot: JSON.parse(JSON.stringify(state.monthlyPayrolls[mKey] || [])) });
    if (payrollUndoStack.length > 40) payrollUndoStack.shift();
  };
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
  const tabName = {dashboard:'داشبورد',personnel:'پرسنل',operations:'تایم‌شیت',records:'پرونده و توسعه',attendance:'تردد و شیفت',work:'کارکرد',leave:'مرخصی و مأموریت',contracts:'قرارداد و مدارک',training:'مرکز آموزش',organization:'ساختار سازمانی',subcontractors:'پیمانکاران جزء'};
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
  const personnel = () => { const scope = personnelScopeName(); return `<div class="dhr-people-shell"><section class="dhr-panel dhr-people-topbar">${scope ? `<div class="dhr-subpage-context"><i></i><span>فهرست پرسنل:</span><b>${esc(scope)}</b><span>· افراد این واحد</span></div>` : ''}<div class="dhr-toolbar" style="border-bottom:0"><div class="dhr-filter"><input class="dhr-input" id="person-search" placeholder="جست‌وجوی نام، کد یا تخصص">${scope ? '' : `<select class="dhr-input" id="person-filter"><option value="">همه واحدها</option><option value="__management">مدیریت</option>${state.units.map((unit) => `<option>${esc(unit)}</option>`).join('')}</select>`}</div><button class="dhr-primary" data-action="add-person">+ پرسنل جدید</button></div></section><div class="dhr-person-list dhr-people-cards" id="person-list">${renderPersonnelCards('',personnelScope.value)}</div></div>`; };
  const renderPersonnelCards = (query = '', unit = '') => state.personnel.filter((item) => (!query || `${item.name} ${item.code} ${item.discipline}`.toLowerCase().includes(query.toLowerCase())) && (!unit || (unit === '__management' ? item.unit === 'مدیریت' : item.unit === unit))).map((item) => { const initials = item.name.split(/\s+/).map((part) => part[0]).slice(0,2).join(''); const count = (category) => state.personnelDocuments.filter((doc) => doc.personId === item.id && doc.category === category).length; const docButton = (category, label) => `<button type="button" data-action="person-document" data-id="${item.id}" data-category="${category}">${label}${count(category) ? ` · ${fa.format(count(category))}` : ''}</button>`; return `<article class="dhr-person-card"><div class="dhr-person-name"><span class="dhr-person-avatar">${esc(initials)}</span><span><b>${esc(item.name)}</b><small>کد پرسنلی ${esc(item.code)} · ${badge(item.active ? 'active' : 'inactive')}</small></span></div><div class="dhr-person-meta"><b>${esc(item.position)}</b><small>${esc(item.unit)} · ${esc(item.discipline)}</small></div><div class="dhr-person-doc-actions"><button type="button" class="dhr-profile-action" data-action="profile" data-id="${item.id}">پروفایل</button><span class="dhr-document-links">${docButton('personnel','مدارک پرسنلی')}${docButton('contract','قرارداد')}${docButton('other','سایر اسناد')}</span></div></article>`; }).join('') || `<div class="dhr-empty"><b>پرسنلی پیدا نشد.</b>فیلتر را تغییر دهید یا فرد جدیدی ثبت کنید.</div>`;
  const attendance = () => `<section class="dhr-panel"><div class="dhr-toolbar"><div class="dhr-filter"><input class="dhr-input" id="attendance-date" type="date" value="${TODAY}"><button class="dhr-quiet" data-action="import-csv">ورود CSV / خروجی اکسل</button><input class="dhr-file" id="csv-file" type="file" accept=".csv,text/csv"></div><button class="dhr-primary" data-action="add-attendance">+ ثبت دستی تردد</button></div><div class="dhr-note">ورود فایل در دمو با CSV انجام می‌شود؛ فایل خروجی Excel را با فرمت CSV ذخیره و انتخاب کنید. ستون‌ها: personnel_code, date, check_in, check_out</div><table class="dhr-table"><thead><tr><th>پرسنل</th><th>تاریخ</th><th>ورود</th><th>خروج</th><th>منبع</th><th>وضعیت</th><th></th></tr></thead><tbody>${state.attendance.filter((item) => item.date === TODAY).map((item) => `<tr><td>${esc(person(item.personId)?.name || 'نامشخص')}</td><td>${esc(item.date)}</td><td>${esc(item.in || '—')}</td><td>${esc(item.out || '—')}</td><td>${item.source === 'csv' ? 'فایل' : 'ثبت دستی'}</td><td>${badge(item.status)}</td><td><button class="dhr-quiet" data-action="edit-attendance" data-id="${item.id}">اصلاح</button></td></tr>`).join('') || `<tr><td colspan="7" class="dhr-empty">برای این روز ترددی ثبت نشده است.</td></tr>`}</tbody></table></section>`;
  const work = () => { const rows = state.attendance.filter((row) => row.date === TODAY); return `<section class="dhr-panel"><div class="dhr-toolbar"><div><b>کارکرد روزانه · ${TODAY}</b><div class="dhr-note" style="margin:6px 0 0">مبنای دمو: ۸ ساعت کار استاندارد و ۱۵ دقیقه ارفاق.</div></div></div><table class="dhr-table"><thead><tr><th>پرسنل</th><th>کارکرد</th><th>تأخیر</th><th>اضافه‌کاری</th><th>وضعیت</th></tr></thead><tbody>${activePeople().map((item) => { const row = rows.find((r) => r.personId === item.id); const worked = duration(row || {}), late = row?.in ? Math.max(0, mins(row.in) - mins('08:15')) : 0, overtime = Math.max(0, worked - 480); return `<tr><td>${esc(item.name)}</td><td>${row?.out ? formatHours(worked) : '—'}</td><td>${row?.in ? `${fa.format(late)} دقیقه` : '—'}</td><td>${row?.out ? `${fa.format(overtime)} دقیقه` : '—'}</td><td>${row ? badge(row.status) : badge('pending')}</td></tr>`; }).join('')}</tbody></table></section>`; };
  const leave = () => `<section class="dhr-panel"><div class="dhr-toolbar"><b>درخواست‌های مرخصی و مأموریت</b><button class="dhr-primary" data-action="add-leave">+ درخواست جدید</button></div><table class="dhr-table"><thead><tr><th>پرسنل</th><th>نوع</th><th>بازه</th><th>دلیل</th><th>وضعیت</th><th></th></tr></thead><tbody>${state.leaves.map((item) => `<tr><td>${esc(person(item.personId)?.name || '')}</td><td>${esc(item.type)}</td><td>${esc(item.start)} تا ${esc(item.end)}</td><td>${esc(item.reason)}</td><td>${badge(item.status)}</td><td>${item.status === 'pending' ? `<button class="dhr-quiet" data-action="review-leave" data-id="${item.id}" data-status="approved">تأیید</button> <button class="dhr-danger" data-action="review-leave" data-id="${item.id}" data-status="rejected">رد</button>` : ''}</td></tr>`).join('') || `<tr><td colspan="6" class="dhr-empty">درخواستی ثبت نشده است.</td></tr>`}</tbody></table></section>`;
  const contracts = () => `<section class="dhr-panel"><div class="dhr-toolbar"><b>قراردادها و مدارک پرسنلی</b><button class="dhr-primary" data-action="add-contract">+ قرارداد جدید</button></div><table class="dhr-table"><thead><tr><th>پرسنل</th><th>شماره قرارداد</th><th>شروع</th><th>انقضا</th><th>وضعیت</th><th></th></tr></thead><tbody>${state.contracts.map((item) => { const near = item.end && item.end <= '2026-12-31'; return `<tr><td>${esc(person(item.personId)?.name || '')}</td><td>${esc(item.number)}</td><td>${esc(item.start)}</td><td>${esc(item.end || 'بدون انقضا')}</td><td>${badge(near ? 'pending' : item.status)}</td><td><button class="dhr-quiet" data-action="edit-contract" data-id="${item.id}">ویرایش</button></td></tr>`; }).join('') || `<tr><td colspan="6" class="dhr-empty">قراردادی ثبت نشده است.</td></tr>`}</tbody></table></section>`;
  let learningPosition = '';
  const learningCatalog = () => window.SamandisLearningPaths || {courses:[],paths:[],forPosition:()=>[]};
  const trainingUrl = (value) => {try {const url=new URL(value);return ['https:','http:'].includes(url.protocol)?url.href:'';}catch(_){return '';}};
  const courseLink = (item) => trainingUrl(item.url) ? `<a class="dhr-learning-link" href="${esc(trainingUrl(item.url))}" target="_blank" rel="noopener noreferrer">مشاهده دوره ↗</a>` : '';
  const renderLearningPaths = () => {
    const catalog=learningCatalog(),positions=[...new Set(state.personnel.map(p=>p.position).filter(Boolean))];
    const paths=catalog.paths.filter(p=>learningPosition?p.positions.includes(learningPosition):p.positions.some(v=>positions.includes(v)));
    const unknown=learningPosition&&!paths.length;
    return `<section class="dhr-learning"><div class="dhr-learning-head"><div><h3>مسیر آموزشی پیشنهادی هر پوزیشن</h3><span>دوره‌های اصلی و تکمیلی</span></div><label>پوزیشن<select class="dhr-input" id="learning-position"><option value="">همه پوزیشن‌ها</option>${positions.map(v=>`<option value="${esc(v)}" ${v===learningPosition?'selected':''}>${esc(v)}</option>`).join('')}</select></label></div><div class="dhr-learning-paths">${paths.map((path,i)=>`<details class="dhr-learning-path" ${(learningPosition||i===0)?'open':''}><summary><span><b>${esc(learningPosition||path.title)}</b><small>${esc(path.positions.join(' · '))}</small></span><span class="dhr-learning-count">${fa.format(path.steps.length)} دوره</span></summary><div class="dhr-learning-courses">${path.steps.map((step,index)=>{const course=catalog.courses.find(c=>c.id===step.id);return `<article class="dhr-learning-course"><div class="dhr-learning-step">${fa.format(index+1)}</div><div class="dhr-learning-body"><div class="dhr-learning-title"><h4>${esc(course.title)}</h4><span class="dhr-learning-priority ${step.priority}">${step.priority==='core'?'اصلی':'تکمیلی'}</span></div><p>${esc(step.skill)}</p><span class="dhr-learning-original" lang="en" dir="ltr">${esc(course.originalTitle)}</span><div class="dhr-learning-meta"><span>${esc(course.source)}</span><span>${esc(course.language)}</span></div></div>${courseLink(course)}</article>`}).join('')}</div></details>`).join('')}${unknown?'<div class="dhr-empty"><b>برای این پوزیشن هنوز مسیر آموزشی تعریف نشده است.</b></div>':''}</div></section>`;
  };
  const training = () => `${renderLearningPaths()}<section class="dhr-panel"><div class="dhr-toolbar"><div class="dhr-filter"><select id="training-discipline" class="dhr-input"><option value="">همه دیسیپلین‌ها</option>${['Civil','Mechanical','Electrical','HSE','Planning & Project Control','QA/QC','Procurement','Project Management'].map((item) => `<option>${item}</option>`).join('')}</select><select id="training-level" class="dhr-input"><option value="">همه سطوح</option><option value="introductory">مقدماتی</option><option value="intermediate">متوسط</option><option value="advanced">پیشرفته</option></select></div><button class="dhr-primary" data-action="add-training">+ آموزش جدید</button></div><table class="dhr-table" id="training-table"><thead><tr><th>عنوان</th><th>دیسیپلین</th><th>سطح</th><th>نوع / منبع</th><th>انتشار</th><th></th></tr></thead><tbody>${renderTrainingRows()}</tbody></table></section>`;
  const renderTrainingRows = (discipline = '', level = '') => state.trainings.filter((item) => (!discipline || item.discipline === discipline) && (!level || item.level === level)).map((item) => `<tr><td><b>${esc(item.title)}</b><br><small>${esc(item.description)}</small></td><td>${esc(item.discipline)}</td><td>${({introductory:'مقدماتی',intermediate:'متوسط',advanced:'پیشرفته'})[item.level]}</td><td>${esc(item.kind)}<br><small>${esc(item.source)}</small></td><td>${esc(item.published || '—')}</td><td><button class="dhr-quiet" data-action="training-detail" data-id="${item.id}">مدیریت</button></td></tr>`).join('') || `<tr><td colspan="6" class="dhr-empty">آموزشی با این فیلتر وجود ندارد.</td></tr>`;
  const workspaceTabs = (group, items) => `<div class="dhr-section-tabs">${items.map(([key,label]) => `<button type="button" class="${workspace[group] === key ? 'active' : ''}" data-workspace="${group}:${key}">${label}</button>`).join('')}</div>`;
  const PERSIAN_MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  const getCurrentJalaliYM = () => {
    try {
      const parts = new Intl.DateTimeFormat('en-u-ca-persian', { year: 'numeric', month: 'numeric' }).formatToParts(new Date());
      const year = Number(parts.find((p) => p.type === 'year')?.value);
      const month = Number(parts.find((p) => p.type === 'month')?.value);
      if (year >= 1405 && month >= 1 && month <= 12) return { year, month };
    } catch (_) {}
    return { year: 1405, month: 9 };
  };
  const getTimesheetMonths = () => {
    const end = getCurrentJalaliYM();
    const list = [];
    let y = 1405, m = 2;
    while (y < end.year || (y === end.year && m <= end.month)) {
      const mm = String(m).padStart(2, '0');
      list.push({
        key: `${y}-${mm}`,
        year: y,
        month: m,
        num: fa.format(m).padStart(2, '۰'),
        label: `${PERSIAN_MONTHS[m - 1]} ${fa.format(y).replace(/٬/g, '')}`
      });
      m++;
      if (m > 12) { m = 1; y++; }
      if (list.length > 36) break;
    }
    return list.reverse();
  };
  const getMonthRecord = (key) => {
    const rec = (state.monthlyTimesheets || {})[key] || {};
    return { status: '', note: '', files: [], byPerson: {}, extraPeople: [], edits: {}, ...rec, byPerson: rec.byPerson || {}, extraPeople: rec.extraPeople || [], edits: rec.edits || {} };
  };
  const timesheetBadge = (rec) => {
    const hasFiles = (rec.files || []).length > 0 || Object.keys(rec.byPerson || {}).length > 0 || (rec.extraPeople || []).length > 0;
    const status = rec.status || (hasFiles ? 'pending' : 'empty');
    const map = {
      empty: ['در انتظار اکسل کلی ماه', 'muted'],
      pending: ['اکسل کلی بارگذاری شد', 'warn'],
      revision: ['نیازمند اصلاح', 'warn'],
      approved: ['تأیید شده', '']
    };
    const [text, cls] = map[status] || map.empty;
    return `<span class="dhr-badge ${cls}">${text}</span>`;
  };
  const normalizeFa = (str = '') => String(str)
    .replace(/[ي]/g, 'ی')
    .replace(/[ك]/g, 'ک')
    .replace(/[\u200c\u200f]/g, ' ')
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
  const formatFileSize = (bytes = 0) => bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
  const renderTimesheetMonths = () => {
    const months = getTimesheetMonths();
    return months.map((m) => `<button type="button" class="dhr-month-card" data-ts-open-month="${m.key}"><b>${esc(m.label)}</b></button>`).join('') || `<div class="dhr-empty"><b>ماهی ثبت نشده است.</b></div>`;
  };
  const getTimesheetPersonEntry = (monthKey, personId) => {
    const p = person(personId);
    if (p) return { id: p.id, name: p.name, code: p.code, unit: p.unit, position: p.position || '', isExtra: false };
    const extra = (getMonthRecord(monthKey).extraPeople || []).find((item) => item.id === personId);
    return extra ? { position: 'پرسنل استخراج‌شده', ...extra, isExtra: true } : null;
  };
  const getJalaliDaysInMonth = (jy, jm) => {
    if (jm <= 6) return 31;
    if (jm <= 11) return 30;
    const mod = ((jy % 33) + 33) % 33;
    return [1, 5, 9, 13, 17, 22, 26, 30].includes(mod) ? 30 : 29;
  };
  const dateToJalaliYMD = (dateObj) => {
    try {
      const parts = new Intl.DateTimeFormat('en-u-ca-persian', { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'UTC' }).formatToParts(dateObj);
      return {
        y: Number(parts.find((p) => p.type === 'year')?.value),
        m: Number(parts.find((p) => p.type === 'month')?.value),
        d: Number(parts.find((p) => p.type === 'day')?.value)
      };
    } catch (_) {
      return null;
    }
  };
  const jalaliToUtcDate = (jy, jm, jd) => {
    const dayOfYear = (jm <= 6 ? (jm - 1) * 31 : 186 + (jm - 7) * 30) + (jd - 1);
    let epoch = Date.UTC(jy + 621, 2, 21, 12, 0, 0) + dayOfYear * 86400000;
    for (let step = 0; step < 5; step++) {
      const cur = dateToJalaliYMD(new Date(epoch));
      if (!cur || !cur.y) break;
      const curDOY = (cur.m <= 6 ? (cur.m - 1) * 31 : 186 + (cur.m - 7) * 30) + (cur.d - 1);
      const diff = (jy - cur.y) * 365 + (dayOfYear - curDOY);
      if (jy === cur.y && jm === cur.m && jd === cur.d) break;
      epoch += (diff === 0 ? 0 : (diff > 0 ? Math.max(1, diff) : Math.min(-1, diff))) * 86400000;
      if (jy === cur.y && diff !== 0) continue;
      if (cur.y !== jy && Math.abs(diff) > 400) break;
    }
    return new Date(epoch);
  };
  const getJalaliWeekday = (jy, jm, jd) => {
    try {
      return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', timeZone: 'UTC' }).format(jalaliToUtcDate(jy, jm, jd));
    } catch (_) {
      return '';
    }
  };
  const parseExcelDateToJalaliDay = (val, monthObj) => {
    const raw = normalizeFa(val);
    if (!raw) return null;
    const asNum = Number(raw);
    if (Number.isFinite(asNum) && asNum >= 40000 && asNum <= 60000) {
      const ymd = dateToJalaliYMD(new Date(Date.UTC(1899, 11, 30, 12, 0, 0) + Math.round(asNum) * 86400000));
      return ymd && ymd.y === monthObj.year && ymd.m === monthObj.month ? ymd.d : null;
    }
    let m = raw.match(/(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
    if (m) {
      const p1 = Number(m[1]), p2 = Number(m[2]), p3 = Number(m[3]);
      if (p1 >= 1900) {
        const ymd = dateToJalaliYMD(new Date(Date.UTC(p1, p2 - 1, p3, 12, 0, 0)));
        return ymd && ymd.y === monthObj.year && ymd.m === monthObj.month ? ymd.d : null;
      }
      if (p1 === monthObj.year && p2 === monthObj.month) return p3;
      return null;
    }
    m = raw.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
    if (m) {
      const a = Number(m[1]), b = Number(m[2]), yr = Number(m[3]);
      if (yr >= 1900) {
        const ymd = dateToJalaliYMD(new Date(Date.UTC(yr, b - 1, a, 12, 0, 0)));
        return ymd && ymd.y === monthObj.year && ymd.m === monthObj.month ? ymd.d : null;
      }
      if (yr === monthObj.year && b === monthObj.month) return a;
      return null;
    }
    m = raw.match(/^(\d{1,2})[\/\-](\d{1,2})$/);
    if (m) {
      const mm = Number(m[1]), dd = Number(m[2]);
      if (mm === monthObj.month && dd >= 1 && dd <= 31) return dd;
    }
    if (/^\d{1,2}$/.test(raw)) {
      const dd = Number(raw);
      if (dd >= 1 && dd <= 31) return dd;
    }
    return null;
  };
  const extractTimeHHMM = (val = '') => {
    const m = normalizeFa(val).match(/(\d{1,2}):(\d{2})/);
    if (!m) return '';
    return `${String(Number(m[1])).padStart(2, '0')}:${m[2]}`;
  };
  const toFaDigits = (str = '') => String(str).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
  const IRAN_1405_HOLIDAYS = {
    '1405-01-01': 'عید سعید فطر و نوروز',
    '1405-01-02': 'عید نوروز و عید فطر',
    '1405-01-03': 'عید نوروز',
    '1405-01-04': 'عید نوروز',
    '1405-01-12': 'روز جمهوری اسلامی',
    '1405-01-13': 'روز طبیعت',
    '1405-01-25': 'شهادت امام صادق (ع)',
    '1405-03-06': 'عید سعید قربان',
    '1405-03-14': 'رحلت امام خمینی و عید غدیر',
    '1405-03-15': 'قیام ۱۵ خرداد',
    '1405-04-03': 'تاسوعای حسینی',
    '1405-04-04': 'عاشورای حسینی',
    '1405-05-13': 'اربعین حسینی',
    '1405-05-21': 'رحلت پیامبر و شهادت امام حسن (ع)',
    '1405-05-22': 'شهادت امام رضا (ع)',
    '1405-05-30': 'شهادت امام حسن عسکری (ع)',
    '1405-06-08': 'ولادت پیامبر و امام صادق (ع)',
    '1405-08-22': 'شهادت حضرت فاطمه (س)',
    '1405-10-02': 'ولادت امام علی (ع)',
    '1405-10-16': 'مبعث پیامبر اکرم (ص)',
    '1405-11-04': 'نیمه شعبان',
    '1405-11-22': 'پیروزی انقلاب اسلامی',
    '1405-12-09': 'شهادت حضرت علی (ع)',
    '1405-12-19': 'عید سعید فطر',
    '1405-12-20': 'عید سعید فطر',
    '1405-12-29': 'ملی شدن صنعت نفت'
  };
  const parseDurationToMins = (val = '') => {
    const raw = normalizeFa(val);
    if (!raw) return 0;
    const hhmm = raw.match(/(\d{1,2}):(\d{2})/);
    if (hhmm) return Number(hhmm[1]) * 60 + Number(hhmm[2]);
    const minsMatch = raw.match(/(\d+)\s*(?:دقیقه|min|m)?$/);
    return minsMatch ? Number(minsMatch[1]) : 0;
  };
  const formatHoursPad = (value) => toFaDigits(`${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`);
  const buildPersonMonthlyA4Days = (monthObj, pData, rec = {}, personId = '') => {
    const headers = pData?.headers || [];
    const rows = pData?.rows || [];
    const normH = headers.map((h) => normalizeFa(h));
    const dateCol = normH.findIndex((h) => /تاریخ|date/.test(h)) >= 0
      ? normH.findIndex((h) => /تاریخ|date/.test(h))
      : normH.findIndex((h) => (/روز|day/.test(h) && !/هفته|week/.test(h)));
    const inDateCol = normH.findIndex((h) => /تاریخ.*ورود|ورود.*تاریخ|in.?date/.test(h));
    const outDateCol = normH.findIndex((h) => /تاریخ.*خروج|خروج.*تاریخ|out.?date/.test(h));
    const inCols = normH.map((h, i) => /ورود|شروع|اول|check.?in|\bin\b|entry/.test(h) && !/تاریخ|date/.test(h) ? i : -1).filter((i) => i >= 0);
    const outCols = normH.map((h, i) => /خروج|پایان|آخر|check.?out|\bout\b|exit/.test(h) && !/تاریخ|date/.test(h) ? i : -1).filter((i) => i >= 0);
    const timeCols = normH.map((h, i) => /ساعت|زمان|تردد|time|clock|punch/.test(h) && !/تاریخ|date/.test(h) && !inCols.includes(i) && !outCols.includes(i) ? i : -1).filter((i) => i >= 0);
    const workCol = normH.findIndex((h) => /کارکرد|مدت|حضور|work|duration|hours|total/.test(h));
    const lateCol = normH.findIndex((h) => /تاخیر|تأخیر|کسری|غیبت|late|deficit/.test(h));
    const overCol = normH.findIndex((h) => /اضافه|overtime|extra/.test(h));
    const noteCol = normH.findIndex((h) => /توضیح|ملاحظات|وضعیت|مرخصی|ماموریت|مأموریت|note|remark|status|leave/.test(h));

    const dayMap = {};
    rows.forEach((r) => {
      let dayNum = dateCol >= 0 ? parseExcelDateToJalaliDay(r[dateCol], monthObj) : null;
      if (!dayNum) {
        for (let ci = 0; ci < r.length; ci++) {
          if (/\d{2,4}[\/\-]\d{1,2}/.test(normalizeFa(r[ci]))) {
            dayNum = parseExcelDateToJalaliDay(r[ci], monthObj);
            if (dayNum) break;
          }
        }
      }
      if (!dayNum) return;
      const entry = dayMap[dayNum] || { times: [], in: '', out: '', inDate: '', outDate: '', work: '', late: '', over: '', notes: [] };
      if (inDateCol >= 0 && r[inDateCol]) entry.inDate = normalizeFa(r[inDateCol]);
      if (outDateCol >= 0 && r[outDateCol]) entry.outDate = normalizeFa(r[outDateCol]);
      inCols.forEach((ci) => { const t = extractTimeHHMM(r[ci]); if (t) { if (!entry.in || t < entry.in) entry.in = t; entry.times.push(t); } });
      outCols.forEach((ci) => { const t = extractTimeHHMM(r[ci]); if (t) { if (!entry.out || t > entry.out) entry.out = t; entry.times.push(t); } });
      timeCols.forEach((ci) => {
        const matches = normalizeFa(r[ci]).match(/\d{1,2}:\d{2}/g) || [];
        matches.forEach((tok) => {
          const t = extractTimeHHMM(tok);
          if (t) entry.times.push(t);
        });
      });
      if (workCol >= 0 && r[workCol]) entry.work = String(r[workCol]).trim();
      if (lateCol >= 0 && r[lateCol]) entry.late = String(r[lateCol]).trim();
      if (overCol >= 0 && r[overCol]) entry.over = String(r[overCol]).trim();
      if (noteCol >= 0 && r[noteCol]) entry.notes.push(String(r[noteCol]).trim());
      dayMap[dayNum] = entry;
    });

    const overlapRange = (a, b, s, e) => Math.max(0, Math.min(b, e) - Math.max(a, s));
    const totalDays = getJalaliDaysInMonth(monthObj.year, monthObj.month);
    const mm = String(monthObj.month).padStart(2, '0');
    const personEdits = (rec.edits || {})[personId] || {};
    const hasMonthExcel = (rec.files || []).length > 0 || Boolean(pData);
    let recordedDays = 0;
    let explicitAbsentDays = 0;
    let missionDaysCount = 0;
    let totalWorkMins = 0;
    let totalLateMins = 0;
    let totalOverMins = 0;
    let totalHolidayNightMins = 0;
    let totalHolidayMins = 0;
    let totalNightMins = 0;
    let totalLeaveMins = 0;
    let issueCount = 0;
    const days = [];
    for (let d = 1; d <= totalDays; d++) {
      const dd = String(d).padStart(2, '0');
      const isoJalali = `${monthObj.year}-${mm}-${dd}`;
      const weekday = getJalaliWeekday(monthObj.year, monthObj.month, d);
      const holidayTitle = IRAN_1405_HOLIDAYS[isoJalali] || '';
      const isFriday = weekday === 'جمعه';
      const isThursday = weekday === 'پنجشنبه';
      const defaultDayType = (isFriday || holidayTitle) ? 'تعطیل' : 'عادی';
      const raw = dayMap[d];
      const ov = personEdits[d] || {};
      let rawIn = raw?.in || '';
      let rawOut = raw?.out || '';
      if (!rawIn && !rawOut && raw?.times?.length) {
        const sorted = [...raw.times].sort();
        rawIn = sorted[0];
        if (sorted.length > 1) rawOut = sorted[sorted.length - 1];
      }
      const dayType = ov.dayType !== undefined ? ov.dayType : defaultDayType;
      const isHoliday = dayType === 'تعطیل';
      const tInRaw = ov.in !== undefined ? ov.in : rawIn;
      const tOutRaw = ov.out !== undefined ? ov.out : rawOut;
      const tInHHMM = extractTimeHHMM(tInRaw);
      const tOutHHMM = extractTimeHHMM(tOutRaw);
      const shiftStartMins = 480;
      const shiftEndMins = isThursday ? 780 : 1020;
      const shiftDurationMins = shiftEndMins - shiftStartMins;
      const isOvernight = Boolean(
        tInHHMM && tOutHHMM && (
          (ov.in === undefined && ov.out === undefined && raw?.inDate && raw?.outDate && raw.outDate !== raw.inDate) ||
          mins(tOutHHMM) < mins(tInHHMM)
        )
      );
      const startMins = tInHHMM ? mins(tInHHMM) : 0;
      const endMins = tOutHHMM ? (isOvernight ? mins(tOutHHMM) + 1440 : mins(tOutHHMM)) : 0;

      let workStr = ov.work !== undefined ? ov.work : '';
      if (!workStr && tInHHMM && tOutHHMM && endMins > startMins) {
        workStr = formatHoursPad(endMins - startMins);
      } else if (!workStr && raw?.work && ov.in === undefined && ov.out === undefined) {
        workStr = raw.work;
      }
      const workMinsVal = extractTimeHHMM(workStr) ? mins(extractTimeHHMM(workStr)) : (tInHHMM && tOutHHMM && endMins > startMins ? endMins - startMins : 0);
      if (tInRaw || tOutRaw || workStr) {
        recordedDays++;
        totalWorkMins += workMinsVal;
      }

      const rawLateMins = (!isHoliday && tInHHMM && startMins > shiftStartMins) ? (startMins - shiftStartMins) : 0;
      let lateStr = '';
      if (ov.late !== undefined) {
        lateStr = ov.late;
      } else if (raw?.late && ov.in === undefined) {
        lateStr = raw.late;
      } else if (rawLateMins > 0 && rawLateMins <= 30) {
        lateStr = formatHoursPad(rawLateMins);
      }
      if (lateStr) totalLateMins += parseDurationToMins(lateStr);

      let overStr = '';
      if (ov.over !== undefined) {
        overStr = ov.over;
      } else if (!isHoliday && tInHHMM && tOutHHMM) {
        if (workMinsVal > shiftDurationMins) overStr = formatHoursPad(workMinsVal - shiftDurationMins);
      } else if (raw?.over && ov.in === undefined && ov.out === undefined) {
        overStr = raw.over;
      }
      if (overStr) totalOverMins += parseDurationToMins(overStr);

      const nightWorkMins = (tInHHMM && tOutHHMM && endMins > startMins)
        ? (overlapRange(startMins, endMins, 0, 360) + overlapRange(startMins, endMins, 1140, 1800) + overlapRange(startMins, endMins, 2580, 3240))
        : 0;
      let holidayNightStr = '';
      if (ov.holidayNight !== undefined) {
        holidayNightStr = ov.holidayNight;
      } else if (isHoliday && workMinsVal > 0) {
        holidayNightStr = formatHoursPad(workMinsVal);
      } else if (!isHoliday && nightWorkMins > 0) {
        holidayNightStr = formatHoursPad(nightWorkMins);
      }
      if (holidayNightStr) {
        const hnMins = parseDurationToMins(holidayNightStr);
        totalHolidayNightMins += hnMins;
        if (isHoliday) totalHolidayMins += hnMins;
        else totalNightMins += hnMins;
      }

      const earlyOutMins = (!isHoliday && tOutHHMM && endMins < shiftEndMins) ? (shiftEndMins - endMins) : 0;
      const autoLeaveMins = (rawLateMins > 30 ? rawLateMins : 0) + earlyOutMins;
      let leaveStr = '';
      let leaveMinsForDay = 0;
      if (ov.leave !== undefined) {
        leaveStr = ov.leave;
        const parsedManual = parseDurationToMins(leaveStr);
        leaveMinsForDay = parsedManual > 0 ? parsedManual : (/مرخصی/.test(leaveStr) ? shiftDurationMins : 0);
      } else if (!isHoliday && !tInRaw && !tOutRaw && !workStr && hasMonthExcel) {
        leaveMinsForDay = shiftDurationMins;
        leaveStr = formatHoursPad(shiftDurationMins);
      } else if (autoLeaveMins > 0) {
        leaveMinsForDay = autoLeaveMins;
        leaveStr = formatHoursPad(autoLeaveMins);
      }
      totalLeaveMins += leaveMinsForDay;

      const baseNote = raw?.notes?.length ? raw.notes.join(' · ') : '';
      const noteStr = ov.note !== undefined ? ov.note : (baseNote || holidayTitle || '');
      if (/غیبت/.test(leaveStr) || /غیبت/.test(noteStr)) explicitAbsentDays++;
      if (/مأموریت|ماموریت/.test(leaveStr) || /مأموریت|ماموریت/.test(noteStr)) missionDaysCount++;

      const issueReasons = [];
      const issueFields = new Set();
      if ((tInRaw && !tInHHMM) || (tOutRaw && !tOutHHMM)) {
        issueReasons.push('فرمت ساعت ورود یا خروج نامعتبر است');
        if (tInRaw && !tInHHMM) issueFields.add('in');
        if (tOutRaw && !tOutHHMM) issueFields.add('out');
      }
      if ((tInHHMM && !tOutHHMM) || (!tInHHMM && tOutHHMM)) {
        issueReasons.push('ثبت ناقص (فقط ورود یا فقط خروج ثبت شده)');
        if (!tInHHMM) issueFields.add('in');
        if (!tOutHHMM) issueFields.add('out');
      }
      if (tInHHMM && tOutHHMM) {
        if (workMinsVal <= 0) {
          issueReasons.push('ساعت کارکرد صفر یا منفی است');
          issueFields.add('in'); issueFields.add('out');
        } else if (workMinsVal < 60 || workMinsVal > 1080) {
          issueReasons.push('مدت کارکرد غیرطبیعی (کمتر از ۱ ساعت یا بیش از ۱۸ ساعت)');
          issueFields.add('in'); issueFields.add('out');
        }
        if (!isHoliday && (mins(tInHHMM) < 300 || mins(tInHHMM) > 900) && !noteStr) {
          issueReasons.push('ساعت ورود غیرمعمول در روز عادی');
          issueFields.add('in');
        }
      }
      if (raw?.times?.length > 2 && ov.in === undefined && ov.out === undefined) {
        issueReasons.push(`تردد چندگانه (${fa.format(raw.times.length)} بار انگشت‌زنی)`);
        issueFields.add('in'); issueFields.add('out');
      }
      if (!isHoliday && !tInRaw && !tOutRaw && !workStr && hasMonthExcel && ov.leave === undefined && ov.note === undefined) {
        issueReasons.push('تردد ثبت نشده — وضعیت مرخصی یا مأموریت نامشخص است');
        issueFields.add('leave'); issueFields.add('note');
      }
      const hasIssue = issueReasons.length > 0;
      if (hasIssue) issueCount++;

      days.push({
        dayNum: d,
        rowNo: fa.format(d),
        dateStr: toFaDigits(`${monthObj.year}/${mm}/${dd}`),
        weekday,
        isFriday,
        isHoliday,
        dayType,
        hasIssue,
        issueReason: issueReasons.join(' · '),
        issueFields: [...issueFields],
        inRaw: tInRaw,
        outRaw: tOutRaw,
        in: tInHHMM ? toFaDigits(tInHHMM) : (tInRaw ? toFaDigits(tInRaw) : ''),
        out: tOutHHMM ? toFaDigits(tOutHHMM) : (tOutRaw ? toFaDigits(tOutRaw) : ''),
        work: workMinsVal > 0 ? formatHoursPad(workMinsVal) : (workStr ? toFaDigits(workStr) : ''),
        lateRaw: lateStr,
        late: lateStr ? toFaDigits(lateStr) : '',
        overRaw: overStr,
        over: overStr ? toFaDigits(overStr) : '',
        holidayNightRaw: holidayNightStr,
        holidayNight: holidayNightStr ? toFaDigits(holidayNightStr) : '',
        leaveRaw: leaveStr,
        leave: leaveStr ? toFaDigits(leaveStr) : '',
        noteRaw: noteStr,
        note: noteStr ? toFaDigits(noteStr) : ''
      });
    }
    return {
      days,
      totalDays,
      recordedDays,
      insuranceDays: Math.max(0, totalDays - explicitAbsentDays),
      hasEdits: Object.keys(personEdits).length > 0,
      issueCount,
      totalWorkMins,
      totalLateMins,
      totalOverMins,
      totalHolidayMins,
      totalNightMins,
      totalLeaveMins,
      missionDaysCount,
      totalWorkFormatted: totalWorkMins > 0 ? formatHoursPad(totalWorkMins) : '',
      totalLateFormatted: totalLateMins > 0 ? formatHoursPad(totalLateMins) : '',
      totalOverFormatted: totalOverMins > 0 ? formatHoursPad(totalOverMins) : '',
      totalHolidayNightFormatted: totalHolidayNightMins > 0 ? formatHoursPad(totalHolidayNightMins) : '',
      totalLeaveFormatted: totalLeaveMins > 0 ? formatHoursPad(totalLeaveMins) : ''
    };
  };
  const renderTimesheetPersonInner = (monthKey, personId) => {
    const monthObj = getTimesheetMonths().find((m) => m.key === monthKey);
    const p = getTimesheetPersonEntry(monthKey, personId);
    if (!monthObj || !p) return renderTimesheetMonthInner(monthKey);
    const rec = getMonthRecord(monthKey);
    const pData = rec.byPerson?.[p.id] || null;
    const sheet = buildPersonMonthlyA4Days(monthObj, pData, rec, p.id);
    const isEdit = timesheetEditMode.value;
    const editTableHtml = `
      <section class="dhr-panel dhr-ts-edit-panel dhr-no-print">
        <datalist id="ts-leave-opts">
          <option value="09:00"></option>
          <option value="05:00"></option>
          <option value="02:00"></option>
          <option value="01:00"></option>
          <option value="مرخصی"></option>
          <option value="مأموریت"></option>
          <option value="غیبت"></option>
        </datalist>
        <div class="dhr-ts-edit-scroll">
          <table class="dhr-table dhr-ts-edit-table">
            <thead>
              <tr>
                <th style="width:34px">#</th>
                <th style="width:66px">روز</th>
                <th style="width:76px">تاریخ</th>
                <th style="width:64px">نوع روز</th>
                <th style="width:66px">ورود</th>
                <th style="width:66px">خروج</th>
                <th style="width:52px">کارکرد</th>
                <th style="width:64px">تأخیر</th>
                <th style="width:68px">اضافه‌کاری</th>
                <th style="width:78px">تعطیل / شب</th>
                <th style="width:66px">مرخصی</th>
                <th style="min-width:170px">توضیحات</th>
              </tr>
            </thead>
            <tbody>
              ${sheet.days.map((d) => {
                const iSet = new Set(d.issueFields || []);
                return `
                <tr data-edit-row="${d.dayNum}" class="${d.isHoliday ? 'is-holiday' : ''} ${d.hasIssue ? 'is-issue' : ''}" title="${esc(d.issueReason || '')}">
                  <td>${d.rowNo}${d.hasIssue ? '<span class="dhr-ts-row-warn" title="' + esc(d.issueReason) + '">!</span>' : ''}</td>
                  <td>${esc(d.weekday)}</td>
                  <td>${d.dateStr}</td>
                  <td><button type="button" class="dhr-ts-day-pill ${d.isHoliday ? 'is-holiday' : ''}" data-ts-toggle-daytype="${d.dayNum}" title="کلیک برای تغییر عادی / تعطیل">${esc(d.dayType)}</button></td>
                  <td><input class="dhr-ts-cell-input ${iSet.has('in') ? 'is-cell-issue' : ''}" dir="ltr" placeholder="—" value="${esc(d.inRaw)}" data-ts-edit-day="${d.dayNum}" data-ts-field="in"></td>
                  <td><input class="dhr-ts-cell-input ${iSet.has('out') ? 'is-cell-issue' : ''}" dir="ltr" placeholder="—" value="${esc(d.outRaw)}" data-ts-edit-day="${d.dayNum}" data-ts-field="out"></td>
                  <td data-cell-work><b>${esc(d.work || '—')}</b></td>
                  <td><input class="dhr-ts-cell-input" dir="ltr" placeholder="—" value="${esc(d.lateRaw)}" data-ts-edit-day="${d.dayNum}" data-ts-field="late"></td>
                  <td><input class="dhr-ts-cell-input" dir="ltr" placeholder="—" value="${esc(d.overRaw)}" data-ts-edit-day="${d.dayNum}" data-ts-field="over"></td>
                  <td><input class="dhr-ts-cell-input" dir="ltr" placeholder="—" value="${esc(d.holidayNightRaw)}" data-ts-edit-day="${d.dayNum}" data-ts-field="holidayNight"></td>
                  <td><input class="dhr-ts-cell-input ${iSet.has('leave') ? 'is-cell-issue' : ''}" list="ts-leave-opts" placeholder="—" value="${esc(d.leaveRaw)}" data-ts-edit-day="${d.dayNum}" data-ts-field="leave"></td>
                  <td><input class="dhr-ts-cell-input ${iSet.has('note') ? 'is-cell-issue' : ''}" placeholder="${d.hasIssue ? esc(d.issueReason) : 'توضیح...'}" value="${esc(d.noteRaw)}" data-ts-edit-day="${d.dayNum}" data-ts-field="note"></td>
                </tr>
              `; }).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
    const monthTitleOnly = PERSIAN_MONTHS[monthObj.month - 1] || '';
    const yearFaOnly = toFaDigits(monthObj.year);
    const samandisLogoSrc = document.querySelector('.samandis-logo')?.getAttribute('src') || '';
    return `
      <div class="dhr-timesheet-inner">
        <div class="dhr-ts-mini-bar ${isEdit ? 'is-wide' : ''} dhr-no-print">
          <div class="dhr-ts-mini-right">
            <button type="button" class="dhr-ts-mini-btn" data-action="back-timesheet-people">→ بازگشت</button>
            <b>${esc(p.name)}</b>
            <span>· ${esc(monthObj.label)}</span>
            <em>بیمه ${fa.format(sheet.insuranceDays)} روز${pData ? ` · مرخصی ${esc(sheet.totalLeaveFormatted || '۰۰:۰۰')}` : ''}</em>
            ${(isEdit || sheet.issueCount > 0) ? `<button type="button" class="dhr-ts-issue-pill ${sheet.issueCount === 0 ? 'is-clear' : ''}" data-ts-toggle-edit="edit" title="موارد دارای تردد ناقص، غیرطبیعی یا نیازمند بررسی">${sheet.issueCount > 0 ? `⚠ ${fa.format(sheet.issueCount)} مورد نیازمند بررسی` : '✓ بدون مورد نامشخص'}</button>` : ''}
          </div>
          <div class="dhr-ts-mini-actions">
            ${isEdit ? `<button type="button" class="dhr-ts-mini-btn" data-ts-undo ${tsUndoStack.length ? '' : 'disabled'}>↶ Undo</button>` : ''}
            ${isEdit && sheet.hasEdits ? `<button type="button" class="dhr-ts-mini-btn is-danger" data-ts-reset-edits="${esc(p.id)}">بازگردانی</button>` : ''}
            <button type="button" class="dhr-ts-mini-btn ${isEdit ? 'is-active' : ''}" data-ts-toggle-edit="${isEdit ? 'preview' : 'edit'}">${isEdit ? 'تأیید و پیش‌نمایش A4' : 'ویرایش'}</button>
            <button type="button" class="dhr-ts-mini-btn is-primary" data-ts-print>چاپ / PDF</button>
          </div>
        </div>
        ${isEdit ? editTableHtml : ''}
        <div class="dhr-a4-stage ${isEdit ? 'is-hidden-on-screen' : ''}">
          <article class="dhr-a4-sheet">
            <header class="dhr-a4-header">
              <div class="dhr-a4-org-title">شرکت سمندیس/ پروژه دارایی</div>
              <div class="dhr-a4-title-center">
                <h1>کارکرد ${esc(monthTitleOnly)} ماه ${yearFaOnly}</h1>
                <div class="dhr-a4-person-sub">${esc(p.name)}</div>
              </div>
              <div class="dhr-a4-logo-wrap">${samandisLogoSrc ? `<img class="dhr-a4-logo" src="${esc(samandisLogoSrc)}" alt="نشان سمندیس">` : ''}</div>
            </header>
            <table class="dhr-a4-table">
              <thead>
                <tr>
                  <th style="width:4.5%">ردیف</th>
                  <th style="width:8.5%">روز</th>
                  <th style="width:10.5%">تاریخ</th>
                  <th style="width:6.5%">نوع روز</th>
                  <th style="width:6.5%">ورود</th>
                  <th style="width:6.5%">خروج</th>
                  <th style="width:7%">کارکرد</th>
                  <th style="width:6.5%">تأخیر</th>
                  <th style="width:7.5%">اضافه‌کاری</th>
                  <th style="width:9%">تعطیل‌کاری /<br>شب‌کاری</th>
                  <th style="width:7.5%">مرخصی</th>
                  <th style="width:19.5%">ملاحظات</th>
                </tr>
              </thead>
              <tbody>
                ${sheet.days.map((d) => `
                  <tr class="${d.isHoliday ? 'is-holiday' : ''}">
                    <td>${d.rowNo}</td>
                    <td>${esc(d.weekday)}</td>
                    <td>${d.dateStr}</td>
                    <td class="${d.isHoliday ? 'dhr-day-holiday' : 'dhr-day-normal'}">${esc(d.dayType)}</td>
                    <td>${esc(d.in)}</td>
                    <td>${esc(d.out)}</td>
                    <td><b>${esc(d.work)}</b></td>
                    <td class="dhr-a4-late">${esc(d.late)}</td>
                    <td class="dhr-a4-over">${esc(d.over)}</td>
                    <td class="dhr-a4-hn">${esc(d.holidayNight)}</td>
                    <td class="dhr-a4-leave">${esc(d.leave)}</td>
                    <td class="dhr-a4-note-cell">${esc(d.note)}</td>
                  </tr>
                `).join('')}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="4"><b>جمع کل کارکرد ماهانه (${esc(monthObj.label)})</b></td>
                  <td colspan="2">کارکرد: <b>${fa.format(sheet.insuranceDays)} روز</b></td>
                  <td><b>${esc(sheet.totalWorkFormatted)}</b></td>
                  <td><b>${esc(sheet.totalLateFormatted)}</b></td>
                  <td><b>${esc(sheet.totalOverFormatted)}</b></td>
                  <td><b>${esc(sheet.totalHolidayNightFormatted)}</b></td>
                  <td><b>${esc(sheet.totalLeaveFormatted)}</b></td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
            <footer class="dhr-a4-signatures">
              <div><span>امضای پرسنل</span><i></i></div>
              <div><span>تأیید سرپرست کارگاه / واحد</span><i></i></div>
              <div><span>تأیید منابع انسانی / مدیر پروژه</span><i></i></div>
            </footer>
          </article>
        </div>
      </div>
    `;
  };
  const PAYROLL_SEED_DEFAULTS = {
    'احمدرضا محمدامری': { baseSalary: 103909680, food: 22000000, housing: 30000000, marriage: 5000000, child: 16625550, responsibility: 80000000, hourlyRate: 1500000 },
    'اشکان تقی‌زاده': { baseSalary: 103909680, food: 22000000, housing: 30000000, marriage: 5000000, child: 0, responsibility: 65000000, hourlyRate: 1400000 },
    'محسن سپه‌وند': { baseSalary: 103909680, food: 22000000, housing: 30000000, marriage: 0, child: 0, responsibility: 50000000, hourlyRate: 1250000 },
    'فرگل دانش': { baseSalary: 103909680, food: 22000000, housing: 30000000, marriage: 0, child: 0, responsibility: 60000000, hourlyRate: 1350000 },
    'عرفان افشار': { baseSalary: 103909680, food: 22000000, housing: 30000000, marriage: 0, child: 0, responsibility: 35000000, hourlyRate: 1100000 },
    'رضا افشار': { baseSalary: 103909680, food: 22000000, housing: 30000000, marriage: 5000000, child: 16625550, responsibility: 45000000, hourlyRate: 1200000 },
    'احسان شاهین‌زاده': { baseSalary: 103909680, food: 22000000, housing: 30000000, marriage: 0, child: 0, responsibility: 40000000, hourlyRate: 1150000 }
  };
  const parseNumInput = (val) => {
    if (typeof val === 'number') return Number.isFinite(val) ? val : 0;
    const latin = String(val ?? '')
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .replace(/[,٬\sریالتومان]/g, '')
      .replace(/٫/g, '.');
    const n = Number(latin);
    return Number.isFinite(n) ? n : 0;
  };
  const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
  const fmtMoneyFa = (n) => toFaDigits(Math.round(Number(n) || 0).toLocaleString('en-US'));
  const fmtMoneyEdit = (n) => Math.round(Number(n) || 0).toLocaleString('en-US');
  const fmtHoursEdit = (n) => {
    const v = round2(n);
    return Number.isInteger(v) ? String(v) : String(v);
  };
  const STANDARD_MONTHLY_HOURS = 220;
  const computePayrollRow = (row) => {
    const baseSalary = parseNumInput(row.baseSalary);
    const hourlyRate = parseNumInput(row.hourlyRate);
    const workHours = parseNumInput(row.workHours);
    const overtimeHours = parseNumInput(row.overtimeHours);
    const holidayHours = parseNumInput(row.holidayHours);
    const nightHours = parseNumInput(row.nightHours);
    const missionHours = parseNumInput(row.missionHours ?? (parseNumInput(row.missionDays) * 8));
    const lateHours = parseNumInput(row.lateHours);
    const food = parseNumInput(row.food);
    const housing = parseNumInput(row.housing);
    const marriage = parseNumInput(row.marriage);
    const child = parseNumInput(row.child);
    const responsibility = parseNumInput(row.responsibility);
    const bonus = parseNumInput(row.bonus);
    const prevAdj = parseNumInput(row.prevAdj);
    const yearEndRem = parseNumInput(row.yearEndRem);
    const loan = parseNumInput(row.loan);
    const advance = parseNumInput(row.advance);
    const otherDed = parseNumInput(row.otherDed);
    const suppIns = parseNumInput(row.suppIns);
    const prepaid = parseNumInput(row.prepaid);

    const baseEarned = Math.round((baseSalary / STANDARD_MONTHLY_HOURS) * workHours);
    const missionPay = Math.round((baseSalary / STANDARD_MONTHLY_HOURS) * missionHours);
    const overtimePay = Math.round(hourlyRate * 1.4 * overtimeHours);
    const holidayPay = Math.round(hourlyRate * 1.4 * holidayHours);
    const nightPay = Math.round(hourlyRate * 1.4 * nightHours);
    const benefitsAndExtra = Math.round(
      food + housing + marriage + child +
      missionPay + overtimePay + holidayPay + nightPay +
      bonus + prevAdj + yearEndRem
    );
    const grossPay = Math.round(baseEarned + responsibility + benefitsAndExtra);
    const lateDed = Math.round(hourlyRate * lateHours);
    const totalDeductions = Math.round(lateDed + loan + advance + otherDed + suppIns + prepaid);
    const netPay = Math.round(grossPay - totalDeductions);
    return { baseEarned, missionPay, overtimePay, holidayPay, nightPay, benefitsAndExtra, grossPay, lateDed, totalDeductions, netPay };
  };
  const computePayrollTotals = (rows) => {
    const keys = [
      'workHours', 'hourlyRate', 'overtimeHours', 'holidayHours', 'nightHours',
      'missionHours', 'lateHours', 'leaveHours', 'baseSalary', 'baseEarned', 'food', 'housing',
      'marriage', 'child', 'responsibility', 'missionPay', 'overtimePay', 'holidayPay',
      'nightPay', 'bonus', 'prevAdj', 'yearEndRem', 'benefitsAndExtra', 'grossPay', 'lateDed',
      'loan', 'advance', 'otherDed', 'suppIns', 'prepaid', 'totalDeductions', 'netPay'
    ];
    const totals = Object.fromEntries(keys.map((k) => [k, 0]));
    rows.filter((r) => !r.hidden).forEach((row) => {
      const calc = computePayrollRow(row);
      const merged = { ...row, missionHours: parseNumInput(row.missionHours ?? (parseNumInput(row.missionDays) * 8)), ...calc };
      keys.forEach((k) => { totals[k] += parseNumInput(merged[k]); });
    });
    return totals;
  };
  const MARRIAGE_ALLOWANCE_1405 = 5000000;
  const CHILD_ALLOWANCE_1405 = 16625550;
  const getPersonPayrollProfile = (p = {}) => {
    const seedDef = PAYROLL_SEED_DEFAULTS[p.name] || {
      baseSalary: 103909680,
      food: 22000000,
      housing: 30000000,
      marriage: 0,
      child: 0,
      responsibility: 0,
      hourlyRate: 1000000
    };
    const baseSalary = p.baseSalary !== undefined && p.baseSalary !== '' ? Math.round(parseNumInput(p.baseSalary)) : seedDef.baseSalary;
    const wageType = p.wageType === 'daily' ? 'daily' : 'hourly';
    const rawWage = p.wageRate !== undefined && p.wageRate !== '' ? Math.round(parseNumInput(p.wageRate)) : seedDef.hourlyRate;
    const hourlyRate = wageType === 'daily' ? Math.round(rawWage / 7.33) : rawWage;
    const responsibility = p.responsibility !== undefined && p.responsibility !== '' ? Math.round(parseNumInput(p.responsibility)) : seedDef.responsibility;
    const maritalStatus = p.maritalStatus || (seedDef.marriage > 0 ? 'married' : 'single');
    const childrenCount = p.childrenCount !== undefined && p.childrenCount !== '' ? Math.max(0, Math.floor(parseNumInput(p.childrenCount))) : Math.round((seedDef.child || 0) / CHILD_ALLOWANCE_1405);
    const food = p.food !== undefined && p.food !== '' ? Math.round(parseNumInput(p.food)) : seedDef.food;
    const housing = p.housing !== undefined && p.housing !== '' ? Math.round(parseNumInput(p.housing)) : seedDef.housing;
    const marriage = maritalStatus === 'married' ? MARRIAGE_ALLOWANCE_1405 : 0;
    const child = childrenCount * CHILD_ALLOWANCE_1405;
    return {
      baseSalary,
      wageType,
      wageRate: rawWage,
      hourlyRate,
      responsibility,
      maritalStatus,
      childrenCount,
      food,
      housing,
      marriage,
      child,
      bank: p.bank || '',
      sheba: p.sheba || ''
    };
  };
  const buildPayrollRowFromPerson = (monthObj, rec, p, existing = null) => {
    const pData = rec.byPerson?.[p.id] || null;
    const sheet = buildPersonMonthlyA4Days(monthObj, pData, rec, p.id);
    const prof = getPersonPayrollProfile(p);
    const attendance = {
      workHours: round2((sheet.totalWorkMins || 0) / 60),
      overtimeHours: round2((sheet.totalOverMins || 0) / 60),
      holidayHours: round2((sheet.totalHolidayMins || 0) / 60),
      nightHours: round2((sheet.totalNightMins || 0) / 60),
      missionHours: (sheet.missionDaysCount || 0) * 8,
      lateHours: round2((sheet.totalLateMins || 0) / 60),
      leaveHours: round2((sheet.totalLeaveMins || 0) / 60)
    };
    const profileFields = {
      baseSalary: prof.baseSalary,
      hourlyRate: prof.hourlyRate,
      food: prof.food,
      housing: prof.housing,
      marriage: prof.marriage,
      child: prof.child,
      responsibility: prof.responsibility,
      bank: prof.bank,
      sheba: prof.sheba
    };
    if (existing) {
      return { ...existing, name: p.name || existing.name, hidden: Boolean(existing.hidden), ...attendance, ...profileFields };
    }
    return {
      personId: p.id,
      name: p.name,
      ...attendance,
      ...profileFields,
      bonus: 0,
      prevAdj: 0,
      yearEndRem: 0,
      loan: 0,
      advance: 0,
      otherDed: 0,
      suppIns: 0,
      prepaid: 0,
      note: ''
    };
  };
  const ensureMonthPayroll = (monthKey, syncAttendance = false) => {
    const monthObj = getTimesheetMonths().find((m) => m.key === monthKey);
    if (!monthObj) return [];
    const rec = getMonthRecord(monthKey);
    const allPeople = [...state.personnel, ...(rec.extraPeople || [])];
    const saved = state.monthlyPayrolls[monthKey];
    if (!Array.isArray(saved) || !saved.length) {
      const created = allPeople.map((p) => buildPayrollRowFromPerson(monthObj, rec, p, null));
      state.monthlyPayrolls[monthKey] = created;
      save();
      return created;
    }
    if (!syncAttendance) {
      let changed = false;
      const byId = new Map(saved.map((r) => [r.personId, r]));
      allPeople.forEach((p) => {
        const existing = byId.get(p.id);
        if (!existing) {
          saved.push(buildPayrollRowFromPerson(monthObj, rec, p, null));
          changed = true;
        } else {
          const prof = getPersonPayrollProfile(p);
          if (!existing._manualChild && existing.child !== prof.child) { existing.child = prof.child; changed = true; }
          if (!existing._manualMarriage && existing.marriage !== prof.marriage) { existing.marriage = prof.marriage; changed = true; }
          if (existing.baseSalary !== prof.baseSalary) { existing.baseSalary = prof.baseSalary; changed = true; }
          if (p.name && existing.name !== p.name) { existing.name = p.name; changed = true; }
        }
      });
      if (changed) { state.monthlyPayrolls[monthKey] = saved; save(); }
      return saved;
    }
    const byId = new Map(saved.map((r) => [r.personId, r]));
    const next = allPeople.map((p) => buildPayrollRowFromPerson(monthObj, rec, p, byId.get(p.id) || null));
    saved.forEach((r) => {
      if (r.personId && !allPeople.some((p) => p.id === r.personId)) next.push(r);
    });
    state.monthlyPayrolls[monthKey] = next;
    save();
    return next;
  };
  const exportPayrollXlsx = (monthObj, rawRows) => {
    const rows = (rawRows || []).filter((r) => !r.hidden);
    const xmlEsc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const colName = (idx) => {
      let n = idx + 1;
      let s = '';
      while (n > 0) {
        const rem = (n - 1) % 26;
        s = String.fromCharCode(65 + rem) + s;
        n = Math.floor((n - 1) / 26);
      }
      return s;
    };
    const monthTitleOnly = PERSIAN_MONTHS[monthObj.month - 1] || '';
    const yearFaOnly = toFaDigits(monthObj.year);
    const jToday = (() => {
      try {
        const parts = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
        const g = (t) => parts.find((p) => p.type === t)?.value || '';
        return `${g('year')}/${g('month')}/${g('day')}`;
      } catch { return `${yearFaOnly}/${String(monthObj.month).padStart(2, '0')}/01`; }
    })();

    const strCell = (ref, val, styleIdx = 1) => `<c r="${ref}" t="inlineStr" s="${styleIdx}"><is><t>${xmlEsc(val)}</t></is></c>`;
    const numCell = (ref, val, styleIdx = 2) => `<c r="${ref}" s="${styleIdx}"><v>${Number(val) || 0}</v></c>`;
    const fmlCell = (ref, formula, cached, styleIdx = 2) => `<c r="${ref}" s="${styleIdx}"><f>${xmlEsc(formula)}</f><v>${Number(cached) || 0}</v></c>`;

    const sheetRows = [];
    // Row 1: Title A1:AN1 + AO1 + AP1
    const r1 = [strCell('A1', `لیست حقوق کارکنان کارگاه دارایی / ${monthTitleOnly} ماه ${yearFaOnly}`, 3)];
    for (let i = 1; i <= 39; i++) r1.push(strCell(`${colName(i)}1`, '', 3));
    r1.push(strCell('AO1', 'شماره شبا', 4), strCell('AP1', 'بانک', 4));
    sheetRows.push(`<row r="1" ht="28" customHeight="1">${r1.join('')}</row>`);

    // Row 2: Company A2:B2 + Date AL2, AM2:AN2
    const r2 = [strCell('A2', 'شرکت سمندیس', 4), strCell('B2', '', 4)];
    for (let i = 2; i <= 36; i++) r2.push(strCell(`${colName(i)}2`, '', 0));
    r2.push(strCell('AL2', 'تاریخ:', 4), strCell('AM2', jToday, 4), strCell('AN2', '', 4));
    sheetRows.push(`<row r="2" ht="22" customHeight="1">${r2.join('')}</row>`);

    // Row 3: Group headers
    const r3 = [];
    for (let i = 0; i <= 39; i++) {
      const c = colName(i);
      if (i === 0) r3.push(strCell(`${c}3`, 'ردیف', 4));
      else if (i === 1) r3.push(strCell(`${c}3`, 'نام و نام خانوادگی', 4));
      else if (i === 2) r3.push(strCell(`${c}3`, 'اطلاعات پایه', 5));
      else if (i >= 3 && i <= 10) r3.push(strCell(`${c}3`, '', 5));
      else if (i === 11) r3.push(strCell(`${c}3`, 'حقوق', 6));
      else if (i >= 12 && i <= 29) r3.push(strCell(`${c}3`, '', 6));
      else if (i === 30) r3.push(strCell(`${c}3`, 'کسورات', 7));
      else if (i >= 31 && i <= 37) r3.push(strCell(`${c}3`, '', 7));
      else if (i === 38) r3.push(strCell(`${c}3`, 'مانده', 8));
      else if (i === 39) r3.push(strCell(`${c}3`, 'توضیحات سال ۱۴۰۵', 4));
    }
    sheetRows.push(`<row r="3" ht="24" customHeight="1">${r3.join('')}</row>`);

    // Row 4: Sub headers (exact Aban 1405 column layout)
    const subHeaders = [
      '', '',
      'ساعت کارکرد', 'نرخ حقوق', 'معادل روز (ساعت÷۷/۳۳)', 'ساعت اضافه کاری', 'ساعت تعطیل کاری', 'ساعت شب کاری', 'ساعت ماموریت', 'ساعت تاخیر / تعجیل', 'ساعت مرخصی',
      'حقوق پایه 1401', 'حقوق پایه سال 1401+ 21%', 'سایر سطوح دستمزدی', 'پایه سنواتی', 'حق کارانه سال 1402', 'حقوق پایه سال 1405',
      'بن و خواربار', 'حق مسکن', 'حق تاهل', 'حق اولاد', 'حق مسئولیت', 'حق ماموریت', 'اضافه کاری', 'تعطیل کاری', 'شب کاری', 'پاداش', 'کسر یا اضافه ماه قبل', 'تتمه اسفند', 'مجموع حقوق دریافتی',
      'تاخیر در ورود/غیبت', 'وام دریافتی', 'مساعده', 'سایر کسورات', 'علی الحساب', 'بیمه تکمیلی', 'پرداختی علی الحساب', 'مجموع کسورات',
      '', ''
    ];
    const r4 = subHeaders.map((h, i) => {
      const st = i <= 1 ? 4 : (i <= 10 ? 5 : (i <= 29 ? 6 : (i <= 37 ? 7 : (i === 38 ? 8 : 4))));
      return strCell(`${colName(i)}4`, h, st);
    });
    sheetRows.push(`<row r="4" ht="30" customHeight="1">${r4.join('')}</row>`);

    const firstDataRow = 5;
    rows.forEach((row, idx) => {
      const r = firstDataRow + idx;
      const calc = computePayrollRow(row);
      const wHrs = parseNumInput(row.workHours);
      const mHrs = parseNumInput(row.missionHours ?? (parseNumInput(row.missionDays) * 8));
      const eqDays = round2(wHrs / 7.33);
      const cells = [
        numCell(`A${r}`, idx + 1, 1),
        strCell(`B${r}`, row.name || '', 1),
        numCell(`C${r}`, wHrs, 9),
        numCell(`D${r}`, parseNumInput(row.hourlyRate), 2),
        fmlCell(`E${r}`, `ROUND(C${r}/7.33,2)`, eqDays, 9),
        numCell(`F${r}`, parseNumInput(row.overtimeHours), 9),
        numCell(`G${r}`, parseNumInput(row.holidayHours), 9),
        numCell(`H${r}`, parseNumInput(row.nightHours), 9),
        numCell(`I${r}`, mHrs, 9),
        numCell(`J${r}`, parseNumInput(row.lateHours), 9),
        numCell(`K${r}`, parseNumInput(row.leaveHours), 9),
        numCell(`L${r}`, 0, 2),
        numCell(`M${r}`, 0, 2),
        numCell(`N${r}`, 0, 2),
        numCell(`O${r}`, 0, 2),
        numCell(`P${r}`, 0, 2),
        numCell(`Q${r}`, parseNumInput(row.baseSalary), 2),
        numCell(`R${r}`, parseNumInput(row.food), 2),
        numCell(`S${r}`, parseNumInput(row.housing), 2),
        numCell(`T${r}`, parseNumInput(row.marriage), 2),
        numCell(`U${r}`, parseNumInput(row.child), 2),
        numCell(`V${r}`, parseNumInput(row.responsibility), 2),
        fmlCell(`W${r}`, `ROUND((Q${r}/220)*I${r},0)`, calc.missionPay, 2),
        fmlCell(`X${r}`, `ROUND(D${r}*1.4*F${r},0)`, calc.overtimePay, 2),
        fmlCell(`Y${r}`, `ROUND(D${r}*1.4*G${r},0)`, calc.holidayPay, 2),
        fmlCell(`Z${r}`, `ROUND(D${r}*1.4*H${r},0)`, calc.nightPay, 2),
        numCell(`AA${r}`, parseNumInput(row.bonus), 2),
        numCell(`AB${r}`, parseNumInput(row.prevAdj), 2),
        numCell(`AC${r}`, parseNumInput(row.yearEndRem), 2),
        fmlCell(`AD${r}`, `ROUND((Q${r}/220)*C${r}+R${r}+S${r}+T${r}+U${r}+V${r}+W${r}+X${r}+Y${r}+Z${r}+AA${r}+AB${r}+AC${r},0)`, calc.grossPay, 6),
        fmlCell(`AE${r}`, `ROUND(D${r}*J${r},0)`, calc.lateDed, 2),
        numCell(`AF${r}`, parseNumInput(row.loan), 2),
        numCell(`AG${r}`, parseNumInput(row.advance), 2),
        numCell(`AH${r}`, parseNumInput(row.otherDed), 2),
        numCell(`AI${r}`, 0, 2),
        numCell(`AJ${r}`, parseNumInput(row.suppIns), 2),
        numCell(`AK${r}`, parseNumInput(row.prepaid), 2),
        fmlCell(`AL${r}`, `AE${r}+AF${r}+AG${r}+AH${r}+AJ${r}+AK${r}`, calc.totalDeductions, 7),
        fmlCell(`AM${r}`, `AD${r}-AL${r}`, calc.netPay, 8),
        strCell(`AN${r}`, row.note || '', 1),
        strCell(`AO${r}`, row.sheba || '', 1),
        strCell(`AP${r}`, row.bank || '', 1)
      ];
      sheetRows.push(`<row r="${r}" ht="22" customHeight="1">${cells.join('')}</row>`);
    });

    const lastDataRow = firstDataRow + Math.max(0, rows.length - 1);
    const totalRowIdx = firstDataRow + rows.length;
    const totals = computePayrollTotals(rows);
    const colFieldMap = {
      2: ['workHours', true], 3: ['hourlyRate', false], 5: ['overtimeHours', true], 6: ['holidayHours', true],
      7: ['nightHours', true], 8: ['missionHours', true], 9: ['lateHours', true], 10: ['leaveHours', true],
      16: ['baseSalary', false], 17: ['food', false], 18: ['housing', false], 19: ['marriage', false],
      20: ['child', false], 21: ['responsibility', false], 22: ['missionPay', false], 23: ['overtimePay', false],
      24: ['holidayPay', false], 25: ['nightPay', false], 26: ['bonus', false], 27: ['prevAdj', false],
      28: ['yearEndRem', false], 29: ['grossPay', false], 30: ['lateDed', false], 31: ['loan', false],
      32: ['advance', false], 33: ['otherDed', false], 35: ['suppIns', false], 36: ['prepaid', false],
      37: ['totalDeductions', false], 38: ['netPay', false]
    };
    const totalCells = [];
    for (let i = 0; i <= 39; i++) {
      const c = colName(i);
      if (i === 0) totalCells.push(strCell(`${c}${totalRowIdx}`, 'جمع کل', 4));
      else if (i === 1) totalCells.push(strCell(`${c}${totalRowIdx}`, '', 4));
      else if (colFieldMap[i]) {
        const [fk, isDec] = colFieldMap[i];
        const fml = rows.length ? `SUM(${c}${firstDataRow}:${c}${lastDataRow})` : '0';
        const st = i === 29 ? 6 : (i === 37 ? 7 : (i === 38 ? 8 : (isDec ? 9 : 4)));
        totalCells.push(fmlCell(`${c}${totalRowIdx}`, fml, totals[fk], st));
      } else {
        totalCells.push(strCell(`${c}${totalRowIdx}`, '', 4));
      }
    }
    sheetRows.push(`<row r="${totalRowIdx}" ht="24" customHeight="1">${totalCells.join('')}</row>`);

    const merges = [
      'A1:AN1', 'A2:B2', 'AM2:AN2', 'A3:A4', 'B3:B4',
      'C3:K3', 'L3:AD3', 'AE3:AL3', 'AM3:AM4', 'AN3:AN4'
    ];
    const colWidths = [
      '<col min="1" max="1" width="6" customWidth="1"/>',
      '<col min="2" max="2" width="22" customWidth="1"/>',
      '<col min="3" max="11" width="12" customWidth="1"/>',
      '<col min="12" max="16" width="14" customWidth="1"/>',
      '<col min="17" max="39" width="16" customWidth="1"/>',
      '<col min="40" max="42" width="24" customWidth="1"/>'
    ].join('');

    const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetViews><sheetView workbookViewId="0" rightToLeft="1"/></sheetViews>
  <sheetFormatPr defaultRowHeight="20"/>
  <cols>${colWidths}</cols>
  <sheetData>${sheetRows.join('')}</sheetData>
  <mergeCells count="${merges.length}">${merges.map((m) => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>
  <pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/>
</worksheet>`;
    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0"/></numFmts>
  <fonts count="3">
    <font><sz val="11"/><name val="B Nazanin"/></font>
    <font><b/><sz val="11"/><name val="B Nazanin"/></font>
    <font><b/><sz val="13"/><color rgb="FFFFFFFF"/><name val="B Nazanin"/></font>
  </fonts>
  <fills count="8">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1D496B"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE9F1F6"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFD9E8F5"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE2F0D9"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFCE4D6"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFFF2CC"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border><left style="thin"><color rgb="FF8FA6B8"/></left><right style="thin"><color rgb="FF8FA6B8"/></right><top style="thin"><color rgb="FF8FA6B8"/></top><bottom style="thin"><color rgb="FF8FA6B8"/></bottom><diagonal/></border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="10">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="1" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="1" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="1" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="1" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="1" fillId="7" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
  </cellXfs>
</styleSheet>`;
    const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="${xmlEsc(`${monthTitleOnly} ${monthObj.year}`)}" sheetId="1" r:id="rId1"/></sheets>
</workbook>`;
    const wbRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;
    const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;
    const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

    const enc = new TextEncoder();
    const crcTable = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      crcTable[i] = c >>> 0;
    }
    const crc32 = (u8) => {
      let c = 0xffffffff;
      for (let i = 0; i < u8.length; i++) c = crcTable[(c ^ u8[i]) & 0xff] ^ (c >>> 8);
      return (c ^ 0xffffffff) >>> 0;
    };
    const zipFiles = [
      { name: '[Content_Types].xml', data: enc.encode(contentTypesXml) },
      { name: '_rels/.rels', data: enc.encode(rootRelsXml) },
      { name: 'xl/workbook.xml', data: enc.encode(workbookXml) },
      { name: 'xl/_rels/workbook.xml.rels', data: enc.encode(wbRelsXml) },
      { name: 'xl/styles.xml', data: enc.encode(stylesXml) },
      { name: 'xl/worksheets/sheet1.xml', data: enc.encode(sheetXml) }
    ];
    const localParts = [];
    const cdParts = [];
    let offset = 0;
    zipFiles.forEach((f) => {
      const nameBytes = enc.encode(f.name);
      const crc = crc32(f.data);
      const lf = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lf.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, f.data.length, true);
      lv.setUint32(22, f.data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lf.set(nameBytes, 30);
      localParts.push(lf, f.data);

      const cd = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cd.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, f.data.length, true);
      cv.setUint32(24, f.data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      cd.set(nameBytes, 46);
      cdParts.push(cd);
      offset += lf.length + f.data.length;
    });
    const cdSize = cdParts.reduce((a, b) => a + b.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, zipFiles.length, true);
    ev.setUint16(10, zipFiles.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);

    const blob = new Blob([...localParts, ...cdParts, eocd], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `لیست_حقوق_${monthObj.key}.xlsx`;
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast('فایل اکسل دقیقاً با فرمت کارگاه دانلود شد.');
  };
  const renderTimesheetPayrollInner = (monthKey) => {
    const monthObj = getTimesheetMonths().find((m) => m.key === monthKey);
    if (!monthObj) return renderTimesheetMonthInner(monthKey);
    const allRows = ensureMonthPayroll(monthKey, false);
    const visibleEntries = allRows.map((row, idx) => ({ row, idx })).filter((item) => !item.row.hidden);
    const hiddenEntries = allRows.map((row, idx) => ({ row, idx })).filter((item) => item.row.hidden);
    const rec = getMonthRecord(monthKey);
    const allPeople = [...state.personnel, ...(rec.extraPeople || [])];
    const missingPeople = allPeople.filter((p) => !allRows.some((r) => r.personId === p.id));
    const restoreCount = hiddenEntries.length + missingPeople.length;
    const totals = computePayrollTotals(allRows);
    const monthTitleOnly = PERSIAN_MONTHS[monthObj.month - 1] || '';
    const yearFaOnly = toFaDigits(monthObj.year);
    const samandisLogoSrc = document.querySelector('.samandis-logo')?.getAttribute('src') || '';
    const subTab = payrollSubTab.value || 'summary';

    const numInput = (idx, field, val, isHours = false, extraClass = '') => {
      const displayVal = isHours ? fmtHoursEdit(val) : fmtMoneyEdit(val);
      return `<div class="dhr-pr-cell ${extraClass}"><input type="text" inputmode="decimal" dir="ltr" class="dhr-pr-input" data-payroll-row="${idx}" data-payroll-field="${field}" data-payroll-kind="${isHours ? 'hours' : 'money'}" value="${esc(displayVal)}"></div>`;
    };
    const textInput = (idx, field, val, placeholder = '—') => `<div class="dhr-pr-cell"><input type="text" class="dhr-pr-input is-text" placeholder="${esc(placeholder)}" data-payroll-row="${idx}" data-payroll-field="${field}" data-payroll-kind="text" value="${esc(val || '')}"></div>`;

    const tabDefs = [
      ['summary', 'خلاصه و محاسبه ساعتی'],
      ['earnings', 'جزئیات حقوق و مزایا'],
      ['deductions', 'کسورات و حساب بانکی']
    ];

    const screenHead = subTab === 'summary' ? `
      <tr>
        <th style="width:42px">ردیف</th>
        <th style="width:140px">نام و نام خانوادگی</th>
        <th>کارکرد (س)</th>
        <th>نرخ ساعتی</th>
        <th>اضافه‌کار (س)</th>
        <th>حقوق پایه</th>
        <th>حق مسئولیت</th>
        <th>مزایا و اضافه‌کار</th>
        <th>کسورات</th>
        <th>خالص پرداختی</th>
      </tr>
    ` : (subTab === 'earnings' ? `
      <tr>
        <th style="width:42px">ردیف</th>
        <th style="width:136px">نام و نام خانوادگی</th>
        <th>بن و خواربار</th>
        <th>حق مسکن</th>
        <th>حق تأهل</th>
        <th>حق اولاد</th>
        <th>مأموریت (س)</th>
        <th>تعطیل‌کار (س)</th>
        <th>شب‌کار (س)</th>
        <th>پاداش</th>
        <th>تعدیل / تتمه</th>
        <th>مجموع حقوق</th>
      </tr>
    ` : `
      <tr>
        <th style="width:42px">ردیف</th>
        <th style="width:136px">نام و نام خانوادگی</th>
        <th>تأخیر (س)</th>
        <th>مرخصی (س)</th>
        <th>کسر تأخیر</th>
        <th>وام</th>
        <th>مساعده</th>
        <th>بیمه تکمیلی</th>
        <th>سایر / علی‌الحساب</th>
        <th>شماره شبا</th>
        <th>توضیحات</th>
      </tr>
    `);

    const screenRows = visibleEntries.map(({ row, idx }, dispIdx) => {
      const calc = computePayrollRow(row);
      const mHrs = row.missionHours ?? (parseNumInput(row.missionDays) * 8);
      if (subTab === 'summary') {
        return `<tr data-pr-tr="${idx}">
          <td>${fa.format(dispIdx + 1)}<button type="button" class="dhr-pr-del-row" data-payroll-del="${idx}" title="مخفی‌سازی ردیف (قابل بازگردانی)">×</button></td>
          <td>${textInput(idx, 'name', row.name, 'نام')}</td>
          <td>${numInput(idx, 'workHours', row.workHours, true)}</td>
          <td>${numInput(idx, 'hourlyRate', row.hourlyRate, false)}</td>
          <td>${numInput(idx, 'overtimeHours', row.overtimeHours, true)}</td>
          <td class="dhr-pr-calc" title="قابل تغییر فقط از پروفایل (دسترسی ادمین)">${fmtMoneyFa(row.baseSalary)}</td>
          <td>${numInput(idx, 'responsibility', row.responsibility, false, 'is-highlight')}</td>
          <td class="dhr-pr-calc" data-payroll-calc="benefitsAndExtra">${fmtMoneyFa(calc.benefitsAndExtra)}</td>
          <td class="dhr-pr-calc is-ded-total" data-payroll-calc="totalDeductions">${fmtMoneyFa(calc.totalDeductions)}</td>
          <td class="dhr-pr-calc is-net" data-payroll-calc="netPay">${fmtMoneyFa(calc.netPay)}</td>
        </tr>`;
      }
      if (subTab === 'earnings') {
        return `<tr data-pr-tr="${idx}">
          <td>${fa.format(dispIdx + 1)}</td>
          <td class="dhr-pr-name-ro">${esc(row.name)}</td>
          <td>${numInput(idx, 'food', row.food, false)}</td>
          <td>${numInput(idx, 'housing', row.housing, false)}</td>
          <td>${numInput(idx, 'marriage', row.marriage, false)}</td>
          <td>${numInput(idx, 'child', row.child, false)}</td>
          <td>${numInput(idx, 'missionHours', mHrs, true)}</td>
          <td>${numInput(idx, 'holidayHours', row.holidayHours, true)}</td>
          <td>${numInput(idx, 'nightHours', row.nightHours, true)}</td>
          <td>${numInput(idx, 'bonus', row.bonus, false)}</td>
          <td>${numInput(idx, 'prevAdj', row.prevAdj, false)}</td>
          <td class="dhr-pr-calc is-gross" data-payroll-calc="grossPay">${fmtMoneyFa(calc.grossPay)}</td>
        </tr>`;
      }
      return `<tr data-pr-tr="${idx}">
        <td>${fa.format(dispIdx + 1)}</td>
        <td class="dhr-pr-name-ro">${esc(row.name)}</td>
        <td>${numInput(idx, 'lateHours', row.lateHours, true)}</td>
        <td>${numInput(idx, 'leaveHours', row.leaveHours, true)}</td>
        <td class="dhr-pr-calc is-ded" data-payroll-calc="lateDed">${fmtMoneyFa(calc.lateDed)}</td>
        <td>${numInput(idx, 'loan', row.loan, false)}</td>
        <td>${numInput(idx, 'advance', row.advance, false)}</td>
        <td>${numInput(idx, 'suppIns', row.suppIns, false)}</td>
        <td>${numInput(idx, 'prepaid', row.prepaid, false)}</td>
        <td>${textInput(idx, 'sheba', row.sheba, 'IR...')}</td>
        <td>${textInput(idx, 'note', row.note, 'توضیح')}</td>
      </tr>`;
    }).join('');

    const screenFoot = subTab === 'summary' ? `
      <tr>
        <td colspan="2"><b>جمع کل</b></td>
        <td data-payroll-total="workHours">${toFaDigits(fmtHoursEdit(totals.workHours))}</td>
        <td data-payroll-total="hourlyRate">${fmtMoneyFa(totals.hourlyRate)}</td>
        <td data-payroll-total="overtimeHours">${toFaDigits(fmtHoursEdit(totals.overtimeHours))}</td>
        <td data-payroll-total="baseSalary">${fmtMoneyFa(totals.baseSalary)}</td>
        <td data-payroll-total="responsibility">${fmtMoneyFa(totals.responsibility)}</td>
        <td data-payroll-total="benefitsAndExtra">${fmtMoneyFa(totals.benefitsAndExtra)}</td>
        <td class="is-ded-total" data-payroll-total="totalDeductions">${fmtMoneyFa(totals.totalDeductions)}</td>
        <td class="is-net" data-payroll-total="netPay">${fmtMoneyFa(totals.netPay)}</td>
      </tr>
    ` : (subTab === 'earnings' ? `
      <tr>
        <td colspan="2"><b>جمع کل</b></td>
        <td data-payroll-total="food">${fmtMoneyFa(totals.food)}</td>
        <td data-payroll-total="housing">${fmtMoneyFa(totals.housing)}</td>
        <td data-payroll-total="marriage">${fmtMoneyFa(totals.marriage)}</td>
        <td data-payroll-total="child">${fmtMoneyFa(totals.child)}</td>
        <td data-payroll-total="missionHours">${toFaDigits(fmtHoursEdit(totals.missionHours))}</td>
        <td data-payroll-total="holidayHours">${toFaDigits(fmtHoursEdit(totals.holidayHours))}</td>
        <td data-payroll-total="nightHours">${toFaDigits(fmtHoursEdit(totals.nightHours))}</td>
        <td data-payroll-total="bonus">${fmtMoneyFa(totals.bonus)}</td>
        <td data-payroll-total="prevAdj">${fmtMoneyFa(totals.prevAdj)}</td>
        <td class="is-gross" data-payroll-total="grossPay">${fmtMoneyFa(totals.grossPay)}</td>
      </tr>
    ` : `
      <tr>
        <td colspan="2"><b>جمع کل</b></td>
        <td data-payroll-total="lateHours">${toFaDigits(fmtHoursEdit(totals.lateHours))}</td>
        <td data-payroll-total="leaveHours">${toFaDigits(fmtHoursEdit(totals.leaveHours))}</td>
        <td class="is-ded" data-payroll-total="lateDed">${fmtMoneyFa(totals.lateDed)}</td>
        <td data-payroll-total="loan">${fmtMoneyFa(totals.loan)}</td>
        <td data-payroll-total="advance">${fmtMoneyFa(totals.advance)}</td>
        <td data-payroll-total="suppIns">${fmtMoneyFa(totals.suppIns)}</td>
        <td data-payroll-total="prepaid">${fmtMoneyFa(totals.prepaid)}</td>
        <td colspan="2"></td>
      </tr>
    `);

    const printFullRows = visibleEntries.map(({ row }, dispIdx) => {
      const calc = computePayrollRow(row);
      const mHrs = row.missionHours ?? (parseNumInput(row.missionDays) * 8);
      return `<tr>
        <td>${fa.format(dispIdx + 1)}</td>
        <td>${esc(row.name)}</td>
        <td>${toFaDigits(fmtHoursEdit(row.workHours))}</td>
        <td>${fmtMoneyFa(row.hourlyRate)}</td>
        <td>${toFaDigits(fmtHoursEdit(row.overtimeHours))}</td>
        <td>${toFaDigits(fmtHoursEdit(row.holidayHours))}</td>
        <td>${toFaDigits(fmtHoursEdit(row.nightHours))}</td>
        <td>${toFaDigits(fmtHoursEdit(mHrs))}</td>
        <td>${toFaDigits(fmtHoursEdit(row.lateHours))}</td>
        <td>${fmtMoneyFa(row.baseSalary)}</td>
        <td>${fmtMoneyFa(row.food)}</td>
        <td>${fmtMoneyFa(row.housing)}</td>
        <td>${fmtMoneyFa(row.marriage)}</td>
        <td>${fmtMoneyFa(row.child)}</td>
        <td>${fmtMoneyFa(row.responsibility)}</td>
        <td>${fmtMoneyFa(calc.overtimePay)}</td>
        <td>${fmtMoneyFa(calc.holidayPay + calc.nightPay + calc.missionPay)}</td>
        <td>${fmtMoneyFa(row.bonus)}</td>
        <td><b>${fmtMoneyFa(calc.grossPay)}</b></td>
        <td>${fmtMoneyFa(calc.lateDed)}</td>
        <td>${fmtMoneyFa(parseNumInput(row.loan) + parseNumInput(row.advance) + parseNumInput(row.suppIns) + parseNumInput(row.prepaid) + parseNumInput(row.otherDed))}</td>
        <td><b>${fmtMoneyFa(calc.totalDeductions)}</b></td>
        <td><b>${fmtMoneyFa(calc.netPay)}</b></td>
        <td>${esc(row.note || row.bank || '')}</td>
      </tr>`;
    }).join('');

    return `
      <div class="dhr-timesheet-inner">
        <div class="dhr-ts-mini-bar is-wide dhr-no-print">
          <div class="dhr-ts-mini-right">
            <button type="button" class="dhr-ts-mini-btn" data-action="back-timesheet-people">→ بازگشت</button>
            <b>لیست حقوق ${esc(monthObj.label)}</b>
            <em>${fa.format(visibleEntries.length)} نفر · خالص: <strong data-payroll-summary-net>${fmtMoneyFa(totals.netPay)}</strong> ریال</em>
          </div>
          <div class="dhr-ts-mini-actions">
            <button type="button" class="dhr-ts-mini-btn" data-payroll-undo ${payrollUndoStack.length ? '' : 'disabled'}>↶ Undo</button>
            ${restoreCount > 0 ? `<button type="button" class="dhr-ts-mini-btn is-payroll" data-payroll-unhide-menu>بازگردانی ردیف (${fa.format(restoreCount)})</button>` : ''}
            <button type="button" class="dhr-ts-mini-btn" data-payroll-add>+ ردیف جدید</button>
            <button type="button" class="dhr-ts-mini-btn" data-payroll-sync>همگام‌سازی از تایم‌شیت و پرونده</button>
            <button type="button" class="dhr-ts-mini-btn" data-payroll-export-xlsx>خروجی اکسل (.xlsx)</button>
            <button type="button" class="dhr-ts-mini-btn is-primary" data-payroll-print>چاپ / PDF (A4 افقی)</button>
          </div>
        </div>
        <div class="dhr-payroll-stage">
          <article class="dhr-payroll-sheet">
            <header class="dhr-a4-header dhr-payroll-header">
              <div class="dhr-a4-org-title">شرکت سمندیس / پروژه دارایی</div>
              <div class="dhr-a4-title-center">
                <h1>لیست حقوق و دستمزد کارکنان کارگاه دارایی · ${esc(monthTitleOnly)} ماه ${yearFaOnly}</h1>
                <div class="dhr-a4-person-sub">محاسبه ساعتی بر اساس تایم‌شیت ماهانه (مبنای ۲۲۰ ساعت · مبالغ به ریال)</div>
              </div>
              <div class="dhr-a4-logo-wrap">${samandisLogoSrc ? `<img class="dhr-a4-logo" src="${esc(samandisLogoSrc)}" alt="نشان سمندیس">` : ''}</div>
            </header>
            <div class="dhr-section-tabs dhr-no-print" style="margin:0">
              ${tabDefs.map(([k, lbl]) => `<button type="button" class="${subTab === k ? 'active' : ''}" data-payroll-tab="${k}">${lbl}</button>`).join('')}
            </div>
            <div class="dhr-payroll-screen-wrap dhr-no-print">
              <table class="dhr-payroll-table is-fit">
                <thead>${screenHead}</thead>
                <tbody>${screenRows}</tbody>
                <tfoot>${screenFoot}</tfoot>
              </table>
            </div>
            <div class="dhr-payroll-print-only">
              <table class="dhr-payroll-table is-print-full">
                <thead>
                  <tr>
                    <th>ردیف</th><th>نام و نام خانوادگی</th><th>کارکرد(س)</th><th>نرخ ساعتی</th>
                    <th>اضافه(س)</th><th>تعطیل(س)</th><th>شب(س)</th><th>مأموریت(س)</th><th>تأخیر(س)</th>
                    <th>حقوق پایه</th><th>بن</th><th>مسکن</th><th>تأهل</th><th>اولاد</th><th>حق مسئولیت</th>
                    <th>مبلغ اضافه</th><th>تعطیل/شب/مأموریت</th><th>پاداش</th><th>مجموع حقوق</th>
                    <th>کسر تأخیر</th><th>سایر کسورات/وام</th><th>جمع کسورات</th><th>خالص پرداختی</th><th>توضیحات</th>
                  </tr>
                </thead>
                <tbody>${printFullRows}</tbody>
                <tfoot>
                  <tr>
                    <td colspan="2"><b>جمع کل</b></td>
                    <td>${toFaDigits(fmtHoursEdit(totals.workHours))}</td>
                    <td>${fmtMoneyFa(totals.hourlyRate)}</td>
                    <td>${toFaDigits(fmtHoursEdit(totals.overtimeHours))}</td>
                    <td>${toFaDigits(fmtHoursEdit(totals.holidayHours))}</td>
                    <td>${toFaDigits(fmtHoursEdit(totals.nightHours))}</td>
                    <td>${toFaDigits(fmtHoursEdit(totals.missionHours))}</td>
                    <td>${toFaDigits(fmtHoursEdit(totals.lateHours))}</td>
                    <td>${fmtMoneyFa(totals.baseSalary)}</td>
                    <td>${fmtMoneyFa(totals.food)}</td>
                    <td>${fmtMoneyFa(totals.housing)}</td>
                    <td>${fmtMoneyFa(totals.marriage)}</td>
                    <td>${fmtMoneyFa(totals.child)}</td>
                    <td>${fmtMoneyFa(totals.responsibility)}</td>
                    <td>${fmtMoneyFa(totals.overtimePay)}</td>
                    <td>${fmtMoneyFa(totals.holidayPay + totals.nightPay + totals.missionPay)}</td>
                    <td>${fmtMoneyFa(totals.bonus)}</td>
                    <td><b>${fmtMoneyFa(totals.grossPay)}</b></td>
                    <td>${fmtMoneyFa(totals.lateDed)}</td>
                    <td>${fmtMoneyFa(totals.loan + totals.advance + totals.suppIns + totals.prepaid + totals.otherDed)}</td>
                    <td><b>${fmtMoneyFa(totals.totalDeductions)}</b></td>
                    <td><b>${fmtMoneyFa(totals.netPay)}</b></td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <footer class="dhr-a4-signatures dhr-payroll-signatures">
              <div><span>تهیه و تنظیم (کارشناس مالی / کارگاه)</span><i></i></div>
              <div><span>تأیید سرپرست کارگاه / مدیر مالی</span><i></i></div>
              <div><span>تصویب مدیریت پروژه</span><i></i></div>
            </footer>
          </article>
        </div>
      </div>
    `;
  };
  const renderTimesheetMonthInner = (monthKey) => {
    const monthObj = getTimesheetMonths().find((m) => m.key === monthKey);
    if (!monthObj) return `<div class="dhr-month-list" id="ts-month-list">${renderTimesheetMonths()}</div>`;
    if (selectedPayrollMonth.value) return renderTimesheetPayrollInner(monthKey);
    if (selectedTimesheetPerson.value) return renderTimesheetPersonInner(monthKey, selectedTimesheetPerson.value);
    const rec = getMonthRecord(monthKey);
    const files = rec.files || [];
    const latestFile = files[files.length - 1] || null;
    const byPerson = rec.byPerson || {};
    const allPeople = [...state.personnel, ...(rec.extraPeople || [])];
    const hiddenSet = new Set(rec.hiddenPeople || []);
    const visiblePeople = allPeople.filter((p) => !hiddenSet.has(p.id));
    const hiddenPeopleList = allPeople.filter((p) => hiddenSet.has(p.id));
    const readyCount = visiblePeople.filter((p) => (byPerson[p.id]?.rows?.length || 0) > 0 || byPerson[p.id]).length;
    const peopleCards = visiblePeople.map((p) => {
      const initials = p.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('');
      const pData = byPerson[p.id];
      const pSheet = buildPersonMonthlyA4Days(monthObj, pData, rec, p.id);
      const statusHtml = pData
        ? `<span class="dhr-badge">${fa.format(pData.rowsCount || pData.rows?.length || 0)} ردیف</span>`
        : `<span class="dhr-badge muted">بدون تردد</span>`;
      const warnHtml = pSheet.issueCount > 0 ? `<span class="dhr-ts-issue-pill">⚠ ${fa.format(pSheet.issueCount)} مورد نامشخص</span>` : '';
      return `<article class="dhr-person-card dhr-ts-person-card ${pSheet.issueCount > 0 ? 'is-has-issue' : ''}" data-ts-open-person="${esc(p.id)}"><div class="dhr-person-name"><span class="dhr-person-avatar">${esc(initials)}</span><span><b>${esc(p.name)}</b><small>${p.code ? `کد ${esc(p.code)} · ` : ''}${esc(p.unit || 'پرسنل')}</small></span></div><div class="dhr-person-meta" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${statusHtml}${warnHtml}</div><div class="dhr-person-doc-actions"><button type="button" class="dhr-ts-mini-btn" data-ts-open-person="${esc(p.id)}">برگه A4</button><button type="button" class="dhr-ts-mini-btn is-danger" data-ts-hide-person="${esc(p.id)}" title="حذف از لیست این ماه">حذف</button></div></article>`;
    }).join('');
    return `
      <div class="dhr-timesheet-inner">
        <input type="file" id="ts-inner-file-input" class="dhr-file" accept=".xlsx,.xls,.csv,.ods">
        <div class="dhr-ts-month-bar" data-month-drop="${monthObj.key}">
          <div class="dhr-ts-mini-right">
            <button type="button" class="dhr-ts-mini-btn" data-action="back-timesheet-months">→ بازگشت</button>
            <b>${esc(monthObj.label)}</b>
            <em>${fa.format(readyCount)} از ${fa.format(visiblePeople.length)} نفر</em>
            ${latestFile ? `<span class="dhr-ts-file-chip" title="${esc(latestFile.name)}"><span>${esc(latestFile.name)}</span><button type="button" data-ts-del="${esc(latestFile.id)}" aria-label="حذف فایل">×</button></span>` : ''}
          </div>
          <div class="dhr-ts-mini-actions">
            ${hiddenPeopleList.length ? `<button type="button" class="dhr-ts-mini-btn" data-ts-unhide-people>بازگردانی (${fa.format(hiddenPeopleList.length)})</button>` : ''}
            <button type="button" class="dhr-ts-mini-btn is-payroll" data-ts-open-payroll>لیست حقوق ماهانه</button>
            <button type="button" class="dhr-ts-mini-btn" data-ts-action="note" data-month="${monthObj.key}">یادداشت</button>
            <button type="button" class="dhr-ts-mini-btn is-primary" data-ts-inner-upload>${latestFile ? 'جایگزینی اکسل' : '+ بارگذاری اکسل'}</button>
          </div>
        </div>
        <section class="dhr-panel dhr-ts-people-panel">
          <div class="dhr-person-list dhr-ts-compact-list" id="ts-month-people-list">${peopleCards}</div>
        </section>
      </div>
    `;
  };
  const operations = () => {
    if (selectedTimesheetMonth.value) return renderTimesheetMonthInner(selectedTimesheetMonth.value);
    return `<div class="dhr-month-list" id="ts-month-list">${renderTimesheetMonths()}</div>`;
  };
  const records = () => { const views = {contracts,training,organization}; return `${workspaceTabs('records',[['contracts','قرارداد و مدارک'],['training','آموزش و توسعه'],['organization','ساختار سازمانی']])}<div class="dhr-section-caption">پرونده‌های همکاری، سوابق تخصصی و ساختار تیم پروژه در یک بخش.</div>${views[workspace.records]()}`; };
  const organization = () => `<section class="dhr-panel dhr-card"><div class="dhr-toolbar"><b>ساختار سازمانی پروژه</b><button class="dhr-primary" data-action="add-unit">+ واحد جدید</button></div><div class="dhr-org">${state.units.map((unit) => { const members = state.personnel.filter((item) => item.unit === unit); return `<div class="dhr-org-unit"><b>${esc(unit)}</b><div>${members.map((member) => `<span>${esc(member.position)} · ${esc(member.name)}</span>`).join('') || '<span>بدون پرسنل</span>'}</div></div>`; }).join('')}</div></section>`;
  const pageContent = (page = currentPage.value) => { const pages = {dashboard,subcontractors,personnel,operations,records,attendance,work,leave,contracts,training,organization}; return pages[page]?.() || ''; };
  const renderPage = () => { const target = document.querySelector('#hr-view .dhr'); if (!target) return; const content = pageContent(); const scopedPersonnel = currentPage.value === 'personnel' && personnelScopeName(); const activeMonthObj = currentPage.value === 'operations' && selectedTimesheetMonth.value ? getTimesheetMonths().find((m) => m.key === selectedTimesheetMonth.value) : null; const activePayroll = Boolean(activeMonthObj && selectedPayrollMonth.value); const activeTsPerson = activeMonthObj && !activePayroll && selectedTimesheetPerson.value ? getTimesheetPersonEntry(activeMonthObj.key, selectedTimesheetPerson.value) : null; const title = activePayroll ? `لیست حقوق · ${activeMonthObj.label}` : (activeTsPerson ? `تایم‌شیت ${activeTsPerson.name} · ${activeMonthObj.label}` : (activeMonthObj ? `تایم‌شیت · ${activeMonthObj.label}` : (scopedPersonnel ? `پرسنل · ${personnelScopeName()}` : tabName[currentPage.value]))); const trail = currentPage.value === 'dashboard' ? '' : (activePayroll ? `<div class="dhr-breadcrumb"><span>منابع انسانی</span><span>‹</span><button type="button" data-action="back-dashboard">داشبورد</button><span>‹</span><button type="button" data-action="back-timesheet-months">تایم‌شیت</button><span>‹</span><button type="button" data-action="back-timesheet-people">${esc(activeMonthObj.label)}</button><span>‹</span><strong>لیست حقوق</strong></div>` : (activeTsPerson ? `<div class="dhr-breadcrumb"><span>منابع انسانی</span><span>‹</span><button type="button" data-action="back-dashboard">داشبورد</button><span>‹</span><button type="button" data-action="back-timesheet-months">تایم‌شیت</button><span>‹</span><button type="button" data-action="back-timesheet-people">${esc(activeMonthObj.label)}</button><span>‹</span><strong>${esc(activeTsPerson.name)}</strong></div>` : (activeMonthObj ? `<div class="dhr-breadcrumb"><span>منابع انسانی</span><span>‹</span><button type="button" data-action="back-dashboard">داشبورد</button><span>‹</span><button type="button" data-action="back-timesheet-months">تایم‌شیت</button><span>‹</span><strong>${esc(activeMonthObj.label)}</strong></div>` : `<div class="dhr-breadcrumb"><span>منابع انسانی</span><span>‹</span><button type="button" data-action="back-dashboard">داشبورد</button><span>‹</span>${scopedPersonnel ? `<span>${esc(personnelScopeName())}</span><span>‹</span>` : ''}<strong>${title}</strong></div>`))); const description = currentPage.value === 'dashboard' ? 'نسخه آزمایشی · اطلاعات فقط در مرورگر شما ذخیره می‌شود.' : (activePayroll ? `جدول فرموله‌دار و قابل ویرایش حقوق و مزایای پرسنل در ${activeMonthObj.label} (متصل به تایم‌شیت).` : (activeTsPerson ? `تایم‌شیت استخراج‌شده تمام روزهای ${activeTsPerson.name} در ${activeMonthObj.label}.` : (activeMonthObj ? `بارگذاری فایل اکسل کلی ${activeMonthObj.label} و مشاهده تایم‌شیت نفرات.` : (currentPage.value === 'operations' ? 'برای مشاهده جزئیات و بارگذاری فایل اکسل، ماه مورد نظر را انتخاب کنید.' : (scopedPersonnel ? 'فهرست پرسنل واحد انتخاب‌شده.' : `صفحه مستقل «${title}» در بخش منابع انسانی.`))))); const backBtn = (activeTsPerson || activePayroll) ? `<button type="button" class="dhr-back-btn" data-action="back-timesheet-people">→ بازگشت به نفرات ${esc(activeMonthObj.label)}</button>` : (activeMonthObj ? '<button type="button" class="dhr-back-btn" data-action="back-timesheet-months">→ بازگشت به ماه‌ها</button>' : (currentPage.value === 'dashboard' ? '' : '<button type="button" class="dhr-back-btn" data-action="back-dashboard">→ بازگشت به داشبورد</button>')); const adminBtn = `<button type="button" class="${isHrAdmin() ? 'dhr-primary' : 'dhr-quiet'}" data-hr-admin-toggle>${isHrAdmin() ? '🔓 ادمین فعال (خروج)' : '🔒 ورود ادمین'}</button>`; const minimalTimesheet = currentPage.value === "operations"; target.classList.toggle("dhr-timesheet-page", minimalTimesheet); target.innerHTML = minimalTimesheet ? `<div class="dhr-top dhr-ts-clean-head"><h2>${esc(title)}</h2><div class="dhr-actions">${backBtn}</div></div>${content}` : `<div class="dhr-top"><div>${trail}<h2>${title}</h2><p>${description}</p></div><div class="dhr-actions">${backBtn}${adminBtn}<button class="dhr-quiet" data-action="reset-demo">بازنشانی داده‌های دمو</button></div></div>${content}`; bind(target); };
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
    if (page !== 'operations') { selectedTimesheetMonth.value = ''; selectedTimesheetPerson.value = ''; selectedTimesheetFileId.value = ''; timesheetEditMode.value = false; }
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
  const parseCsvPreview = (text) => {
    const lines = String(text || '').trim().split(/\r?\n/).filter(Boolean);
    if (!lines.length) return { headers: [], previewRows: [], allRows: [], rowsCount: 0 };
    const delim = lines[0].includes(';') && !lines[0].includes(',') ? ';' : ',';
    const splitRow = (line) => line.split(delim).map((cell) => cell.trim().replace(/^"|"$/g, ''));
    const headers = splitRow(lines[0]);
    const dataLines = lines.slice(1).map(splitRow);
    return {
      headers,
      previewRows: dataLines.slice(0, 50),
      allRows: dataLines,
      rowsCount: dataLines.length
    };
  };
  const parseXlsxBuffer = async (buffer) => {
    try {
      const bytes = new Uint8Array(buffer);
      const view = new DataView(buffer);
      let eocd = -1;
      for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
        if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
      }
      if (eocd < 0) return { headers: [], previewRows: [], rowsCount: 0 };
      const cdOffset = view.getUint32(eocd + 16, true);
      const totalEntries = view.getUint16(eocd + 10, true);
      const dec = new TextDecoder('utf-8');
      const entries = {};
      let ptr = cdOffset;
      for (let idx = 0; idx < totalEntries && ptr + 46 <= bytes.length; idx++) {
        if (view.getUint32(ptr, true) !== 0x02014b50) break;
        const method = view.getUint16(ptr + 10, true);
        const compSize = view.getUint32(ptr + 20, true);
        const nameLen = view.getUint16(ptr + 28, true);
        const extraLen = view.getUint16(ptr + 30, true);
        const commentLen = view.getUint16(ptr + 32, true);
        const localOffset = view.getUint32(ptr + 42, true);
        const name = dec.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
        entries[name] = { method, compSize, localOffset };
        ptr += 46 + nameLen + extraLen + commentLen;
      }
      const readZipXml = async (targetName) => {
        const entry = entries[targetName];
        if (!entry || entry.localOffset + 30 > bytes.length) return '';
        const lNameLen = view.getUint16(entry.localOffset + 26, true);
        const lExtraLen = view.getUint16(entry.localOffset + 28, true);
        const start = entry.localOffset + 30 + lNameLen + lExtraLen;
        const slice = bytes.subarray(start, start + entry.compSize);
        if (entry.method === 0) return dec.decode(slice);
        if (entry.method === 8 && typeof DecompressionStream !== 'undefined') {
          const stream = new Blob([slice]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
          return await new Response(stream).text();
        }
        return '';
      };
      const sstXml = await readZipXml('xl/sharedStrings.xml');
      const sharedStrings = [];
      if (sstXml) {
        const doc = new DOMParser().parseFromString(sstXml, 'application/xml');
        doc.querySelectorAll('si').forEach((si) => sharedStrings.push(si.textContent || ''));
      }
      const relTargets = {};
      const relsXml = await readZipXml('xl/_rels/workbook.xml.rels');
      if (relsXml) {
        const rDoc = new DOMParser().parseFromString(relsXml, 'application/xml');
        rDoc.querySelectorAll('Relationship').forEach((rel) => {
          const rid = rel.getAttribute('Id');
          let target = (rel.getAttribute('Target') || '').replace(/^\/+/, '');
          if (target && !target.startsWith('xl/')) target = `xl/${target}`;
          if (rid && target) relTargets[rid] = target;
        });
      }
      const sheetList = [];
      const wbXml = await readZipXml('xl/workbook.xml');
      if (wbXml) {
        const wDoc = new DOMParser().parseFromString(wbXml, 'application/xml');
        wDoc.querySelectorAll('sheet').forEach((sh) => {
          const title = sh.getAttribute('name') || '';
          const rid = sh.getAttribute('r:id') || sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || '';
          const path = relTargets[rid];
          if (path && entries[path]) sheetList.push({ title, path });
        });
      }
      if (!sheetList.length) {
        Object.keys(entries).filter((k) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(k)).sort().forEach((path, idx) => {
          sheetList.push({ title: `Sheet${idx + 1}`, path });
        });
      }
      if (!sheetList.length) return { headers: [], previewRows: [], allRows: [], rowsCount: 0 };
      const colIndex = (ref = '') => {
        const letters = (ref.match(/^[A-Z]+/i)?.[0] || '').toUpperCase();
        let col = 0;
        for (let i = 0; i < letters.length; i++) col = col * 26 + (letters.charCodeAt(i) - 64);
        return Math.max(0, col - 1);
      };
      const excelFractionToTime = (valStr) => {
        const num = Number(valStr);
        if (!Number.isFinite(num) || num <= 0 || num >= 1) return valStr;
        const minsTotal = Math.round(num * 1440);
        const h = String(Math.floor(minsTotal / 60) % 24).padStart(2, '0');
        const m = String(minsTotal % 60).padStart(2, '0');
        return `${h}:${m}`;
      };
      const parseSheetRows = async (path) => {
        const sheetXml = await readZipXml(path);
        if (!sheetXml) return [];
        const sDoc = new DOMParser().parseFromString(sheetXml, 'application/xml');
        const rows = [];
        sDoc.querySelectorAll('sheetData > row').forEach((rowEl) => {
          const rowArr = [];
          rowEl.querySelectorAll('c').forEach((c) => {
            const idx = c.getAttribute('r') ? colIndex(c.getAttribute('r')) : rowArr.length;
            const type = c.getAttribute('t');
            let val = '';
            if (type === 's') {
              const si = Number(c.querySelector('v')?.textContent || 0);
              val = sharedStrings[si] ?? '';
            } else if (type === 'inlineStr') {
              val = c.querySelector('is')?.textContent || '';
            } else {
              val = c.querySelector('v')?.textContent || c.textContent || '';
            }
            rowArr[idx] = String(val).trim();
          });
          if (rowArr.some((cell) => cell !== undefined && cell !== '')) {
            rows.push(Array.from({ length: rowArr.length }, (_, i) => rowArr[i] || ''));
          }
        });
        return rows;
      };
      const detectHeaderIdx = (rows) => {
        const limit = Math.min(rows.length, 12);
        let bestIdx = 0;
        let bestScore = -1;
        for (let i = 0; i < limit; i++) {
          const nonEmpty = rows[i].filter(Boolean);
          const joined = normalizeFa(nonEmpty.join(' '));
          const kwScore = /نام|کد|پرسنل|تاریخ|ورود|خروج|ساعت|کارکرد|روز|name|code|date|time|in|out/.test(joined) ? 5 : 0;
          const score = nonEmpty.length + kwScore;
          if (score > bestScore) { bestScore = score; bestIdx = i; }
        }
        return bestIdx;
      };
      const nonEmptySheets = [];
      for (const sh of sheetList) {
        const raw = await parseSheetRows(sh.path);
        if (!raw.length) continue;
        const hIdx = detectHeaderIdx(raw);
        const hRow = raw[hIdx] || raw[0];
        const maxCols = Math.max(...raw.slice(hIdx).map((r) => r.length));
        const headers = Array.from({ length: maxCols }, (_, i) => hRow[i] || `ستون ${fa.format(i + 1)}`);
        const timeCols = headers.map((h) => /ورود|خروج|ساعت|زمان|کارکرد|تاخیر|تأخیر|اضافه|time|in|out|work|late|over/.test(normalizeFa(h)));
        const dataRows = raw.slice(hIdx + 1).map((r) => Array.from({ length: maxCols }, (_, i) => {
          const cell = r[i] || '';
          return timeCols[i] ? excelFractionToTime(cell) : cell;
        }));
        nonEmptySheets.push({ title: sh.title, headers, dataRows });
      }
      if (!nonEmptySheets.length) return { headers: [], previewRows: [], allRows: [], rowsCount: 0 };
      if (nonEmptySheets.length === 1) {
        const one = nonEmptySheets[0];
        return { headers: one.headers, previewRows: one.dataRows.slice(0, 60), allRows: one.dataRows, rowsCount: one.dataRows.length };
      }
      const baseHeaders = ['برگ / فرد', ...nonEmptySheets[0].headers];
      const mergedRows = [];
      nonEmptySheets.forEach((sh) => {
        sh.dataRows.forEach((r) => {
          mergedRows.push([sh.title, ...Array.from({ length: nonEmptySheets[0].headers.length }, (_, i) => r[i] || '')]);
        });
      });
      return { headers: baseHeaders, previewRows: mergedRows.slice(0, 60), allRows: mergedRows, rowsCount: mergedRows.length };
    } catch (_) {
      return { headers: [], previewRows: [], allRows: [], rowsCount: 0 };
    }
  };
  const parseTimesheetSpreadsheet = async (file) => {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    let parsed = { headers: [], previewRows: [], allRows: [], rowsCount: 0 };
    if (ext === 'csv' && typeof file.text === 'function') {
      parsed = parseCsvPreview(await file.text());
    } else if (ext === 'xlsx' && typeof file.arrayBuffer === 'function') {
      parsed = await parseXlsxBuffer(await file.arrayBuffer());
    }
    return { ext, parsed };
  };
  const matchRowToPersonnel = (headers, row) => {
    const normCells = row.map((cell) => normalizeFa(cell));
    for (const p of state.personnel) {
      const nName = normalizeFa(p.name);
      const nNameCompact = nName.replace(/\s+/g, '');
      const nCode = normalizeFa(p.code);
      const parts = nName.split(' ').filter(Boolean);
      if (normCells.some((c) => {
        const cCompact = c.replace(/\s+/g, '');
        return c === nName || (nName && c.includes(nName)) || (nNameCompact && cCompact.includes(nNameCompact)) || (nCode && c === nCode) || (parts.length >= 2 && parts.every((part) => c.includes(part)));
      })) {
        return { type: 'known', id: p.id };
      }
    }
    const nameCol = headers.findIndex((h) => /نام|کارمند|پرسنل|برگ|فرد|name|employee|user/.test(normalizeFa(h)));
    const codeCol = headers.findIndex((h) => /کد|شماره|پرونده|پرسنلی|code|id|pin|ac-?no/.test(normalizeFa(h)));
    const rawName = nameCol >= 0 ? String(row[nameCol] || '').trim() : '';
    const rawCode = codeCol >= 0 ? String(row[codeCol] || '').trim() : '';
    const keySource = normalizeFa(rawName || rawCode);
    if (keySource && !/^(جمع|مجموع|کل|total|sum|نام|کارمند|تاریخ)$/.test(keySource)) {
      return {
        type: 'extra',
        id: `extra-${keySource.replace(/\s+/g, '-')}`,
        name: rawName || `کد ${rawCode}`,
        code: rawCode
      };
    }
    return null;
  };
  const ingestTimesheetFile = async (monthKey, file, status = '', note = undefined) => {
    const { ext, parsed } = await parseTimesheetSpreadsheet(file);
    const current = getMonthRecord(monthKey);
    const { allRows, ...storable } = parsed;
    const files = [...(current.files || []), {
      id: uid(),
      name: file.name,
      size: file.size,
      ext: ext || 'file',
      uploadedAt: new Date().toISOString(),
      ...storable
    }];
    const byPerson = { ...(current.byPerson || {}) };
    const extraMap = new Map((current.extraPeople || []).map((item) => [item.id, item]));
    const buckets = {};
    (allRows || []).forEach((row) => {
      const matched = matchRowToPersonnel(parsed.headers || [], row);
      if (matched) {
        if (matched.type === 'extra' && !extraMap.has(matched.id)) {
          extraMap.set(matched.id, { id: matched.id, name: matched.name, code: matched.code, unit: 'استخراج‌شده از اکسل' });
        }
        buckets[matched.id] = buckets[matched.id] || [];
        buckets[matched.id].push(row);
      }
    });
    const matchedIds = Object.keys(buckets);
    matchedIds.forEach((pid) => {
      byPerson[pid] = {
        fileName: file.name,
        size: file.size,
        ext: ext || 'file',
        headers: parsed.headers || [],
        rows: buckets[pid].slice(0, 500),
        rowsCount: buckets[pid].length,
        uploadedAt: new Date().toISOString()
      };
    });
    state.monthlyTimesheets[monthKey] = {
      ...current,
      status: status !== '' ? status : (current.status || ''),
      note: note !== undefined ? note : current.note,
      files,
      byPerson,
      extraPeople: Array.from(extraMap.values())
    };
    save();
    const label = getTimesheetMonths().find((m) => m.key === monthKey)?.label || monthKey;
    const matchInfo = matchedIds.length ? ` و برای ${fa.format(matchedIds.length)} نفر استخراج شد` : '';
    toast(`فایل «${file.name}» برای ${label} ثبت شد${parsed.rowsCount ? ` (${fa.format(parsed.rowsCount)} ردیف${matchInfo})` : ''}.`);
  };
  const openTimesheetFilePreview = (monthObj, fileRec, opts = {}) => {
    const headers = fileRec.headers || [];
    const rows = fileRec.previewRows || [];
    const body = rows.length ? `
      <div class="dhr-subpage-context"><i></i><span>پیش‌نمایش خروجی دستگاه:</span><b>${esc(fileRec.name)}</b><span>· ${fa.format(fileRec.rowsCount || rows.length)} ردیف</span></div>
      <table class="dhr-table">
        <thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map((r) => `<tr>${headers.map((_, i) => `<td>${esc(r[i] || '—')}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    ` : `<div class="dhr-empty"><b>فایل «${esc(fileRec.name)}» (${formatFileSize(fileRec.size)}) ذخیره شده است.</b>پیش‌نمایش جدولی مستقیم برای فرمت‌های XLSX و CSV فعال است؛ فایل‌های XLS قدیمی هم ثبت و نگهداری می‌شوند.</div>`;
    modal(`پیش‌نمایش · ${esc(monthObj.label)}`, body, () => true, 'بستن', { ...opts, hideCancel: true, reopen: (o) => openTimesheetFilePreview(monthObj, fileRec, o) });
  };
  const openTimesheetNoteModal = (monthKey, opts = {}) => {
    const monthObj = getTimesheetMonths().find((m) => m.key === monthKey);
    if (!monthObj) return;
    const rec = getMonthRecord(monthKey);
    const body = `<div class="dhr-form">${selectField('status', 'وضعیت تایم‌شیت ماه', [['', 'خودکار (بر اساس فایل)'], ['pending', 'در انتظار بررسی'], ['revision', 'نیازمند اصلاح'], ['approved', 'تأیید شده']], rec.status || '', 'full')}<div class="dhr-field full"><label>یادداشت ماهانه</label><textarea name="note" placeholder="توضیحات، کسری یا جمع‌بندی تایم‌شیت این ماه...">${esc(rec.note || '')}</textarea></div></div>`;
    modal(`وضعیت و یادداشت · ${esc(monthObj.label)}`, body, (values) => {
      const current = getMonthRecord(monthKey);
      state.monthlyTimesheets[monthKey] = { ...current, status: values.status || '', note: values.note || '' };
      save();
      toast('وضعیت و یادداشت ماه ذخیره شد.');
    }, 'ذخیره', { ...opts, reopen: (o) => openTimesheetNoteModal(monthKey, o) });
  };
  const openTimesheetUploadModal = (defaultMonthKey = '', opts = {}) => {
    const months = getTimesheetMonths();
    const fallbackKey = months[months.length - 1]?.key || '1405-02';
    const selectedKey = defaultMonthKey || fallbackKey;
    const rec = getMonthRecord(selectedKey);
    const body = `<div class="dhr-note">فایل تایم‌شیت ماهانه (Excel، CSV یا PDF) را انتخاب کنید؛ ردیف‌های فایل CSV بلافاصله قابل پیش‌نمایش هستند.</div><div class="dhr-form">${selectField('monthKey', 'ماه دوره', months.map((m) => [m.key, m.label]), selectedKey)}${selectField('status', 'وضعیت پس از بارگذاری', [['pending', 'در انتظار بررسی'], ['approved', 'تأیید شده'], ['revision', 'نیازمند اصلاح']], rec.status || 'pending')}<div class="dhr-field full"><label>انتخاب فایل تایم‌شیت</label><input name="file" type="file" accept=".xlsx,.xls,.csv,.pdf,.ods" required></div><div class="dhr-field full"><label>توضیح (اختیاری)</label><textarea name="note" placeholder="مثلاً تایم‌شیت نهایی کارگاه و دفتر فنی">${esc(rec.note || '')}</textarea></div></div>`;
    modal('بارگذاری فایل تایم‌شیت ماهانه', body, (values, form) => {
      const fileInput = form.querySelector('[name="file"]');
      const file = fileInput?.files?.[0];
      if (!file) { toast('لطفاً یک فایل انتخاب کنید.'); return false; }
      const targetKey = values.monthKey || selectedKey;
      ingestTimesheetFile(targetKey, file, values.status || 'pending', values.note).then(() => {
        if (modalStack.length) {
          const prev = modalStack.pop();
          renderPage();
          prev({ fromBack: true });
        } else {
          document.querySelector('#dhr-modal[open]')?.close();
          renderPage();
        }
      });
      return false;
    }, 'ثبت فایل', { ...opts, reopen: (o) => openTimesheetUploadModal(selectedKey, o) });
  };
  const openTimesheetMonthModal = (monthKey, opts = {}) => {
    const monthObj = getTimesheetMonths().find((m) => m.key === monthKey);
    if (!monthObj) return;
    const rec = getMonthRecord(monthKey);
    const files = rec.files || [];
    const body = `
      <div class="dhr-panel">
        <div class="dhr-subpage-context"><i></i><span>دوره ماهانه:</span><b>${esc(monthObj.label)}</b><span>·</span>${timesheetBadge(rec)}</div>
        <div class="dhr-toolbar">
          <div style="color:#5c758a;font-size:.78rem">${rec.note ? esc(rec.note) : 'فایل‌های تایم‌شیت مربوط به این ماه را در اینجا مدیریت کنید.'}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="dhr-quiet" data-ts-modal-note>وضعیت و یادداشت</button>
            <button type="button" class="dhr-primary" data-ts-modal-upload>+ افزودن فایل به این ماه</button>
          </div>
        </div>
        ${files.length ? `
          <table class="dhr-table">
            <thead><tr><th>نام فایل</th><th>فرمت / حجم</th><th>تعداد ردیف</th><th>عملیات</th></tr></thead>
            <tbody>
              ${files.map((f) => `
                <tr>
                  <td><b>${esc(f.name)}</b></td>
                  <td>${esc((f.ext || '').toUpperCase())} · ${formatFileSize(f.size)}</td>
                  <td>${f.rowsCount ? `${fa.format(f.rowsCount)} ردیف` : '—'}</td>
                  <td>
                    ${(f.previewRows || []).length ? `<button type="button" class="dhr-quiet" data-ts-preview="${esc(f.id)}">پیش‌نمایش</button> ` : ''}
                    <button type="button" class="dhr-danger" data-ts-del="${esc(f.id)}">حذف</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : '<div class="dhr-empty"><b>هنوز فایلی برای این ماه ثبت نشده است.</b>با دکمه «+ افزودن فایل به این ماه» فایل تایم‌شیت را بارگذاری کنید.</div>'}
      </div>
    `;
    const dialog = modal(`تایم‌شیت · ${esc(monthObj.label)}`, body, () => true, 'بستن', { ...opts, hideCancel: true, reopen: (o) => openTimesheetMonthModal(monthKey, o) });
    dialog.querySelector('[data-ts-modal-upload]')?.addEventListener('click', () => {
      pushModalBack();
      openTimesheetUploadModal(monthKey, { keepStack: true });
    });
    dialog.querySelector('[data-ts-modal-note]')?.addEventListener('click', () => {
      pushModalBack();
      openTimesheetNoteModal(monthKey, { keepStack: true });
    });
    dialog.querySelectorAll('[data-ts-preview]').forEach((btn) => btn.addEventListener('click', () => {
      const f = (getMonthRecord(monthKey).files || []).find((item) => item.id === btn.dataset.tsPreview);
      if (f) {
        pushModalBack();
        openTimesheetFilePreview(monthObj, f, { keepStack: true });
      }
    }));
    dialog.querySelectorAll('[data-ts-del]').forEach((btn) => btn.addEventListener('click', () => {
      const current = getMonthRecord(monthKey);
      const nextFiles = (current.files || []).filter((item) => item.id !== btn.dataset.tsDel);
      state.monthlyTimesheets[monthKey] = { ...current, files: nextFiles };
      save();
      toast('فایل حذف شد.');
      renderPage();
      openTimesheetMonthModal(monthKey, { keepStack: true });
    }));
  };
  const openHrEvent = (record, opts = {}) => modal(record ? 'ویرایش رویداد منابع انسانی' : 'افزودن رویداد منابع انسانی', `<div class="dhr-form">${field('title','عنوان رویداد',record?.title || '')}${selectField('type','نوع رویداد',Object.entries(eventTypes).map(([value,[label]]) => [value,label]),record?.type || 'meeting')}${field('date','تاریخ برگزاری',record?.date || TODAY,'date')}${field('time','ساعت برگزاری',record?.time || '','time')}${field('related','واحد یا افراد مرتبط',record?.related || '')}<div class="dhr-field full"><label>توضیحات</label><textarea name="note">${esc(record?.note || '')}</textarea></div></div>`, (values) => { if (!values.title || !values.date || !values.related) { toast('عنوان، تاریخ و واحد یا افراد مرتبط را کامل کنید.'); return false; } if (record) Object.assign(record, values); else state.hrEvents.push({id:uid(),...values}); save(); toast(record ? 'رویداد به‌روزرسانی شد.' : 'رویداد جدید ثبت شد.'); }, 'ذخیره', { ...opts, reopen: (o) => openHrEvent(record ? (state.hrEvents.find((item) => item.id === record.id) || record) : null, o) });
  const showHrEvent = (record, opts = {}) => { if (!record) return; modal(eventTypeLabel(record.type), `<div class="dhr-event-detail"><span class="dhr-event-type ${eventTypes[record.type]?.[1] || 'other'}">${eventTypeLabel(record.type)}</span><h4>${esc(record.title)}</h4><p><b>تاریخ:</b> ${eventDate(record.date, true)}${record.time ? ` · ساعت ${esc(record.time)}` : ''}</p><p><b>مرتبط با:</b> ${esc(record.related)}</p>${record.note ? `<p class="dhr-note">${esc(record.note)}</p>` : ''}<div class="dhr-event-detail-actions"><button type="button" class="dhr-quiet" data-event-edit="${record.id}">ویرایش</button><button type="button" class="dhr-danger" data-event-delete="${record.id}">حذف</button></div></div>`, () => true, 'بستن', { ...opts, reopen: (o) => showHrEvent(state.hrEvents.find((item) => item.id === record.id) || record, o) }); const dialog = document.querySelector('#dhr-modal'); dialog.querySelector('[data-event-edit]')?.addEventListener('click', () => { pushModalBack(); openHrEvent(record, { keepStack: true }); }); dialog.querySelector('[data-event-delete]')?.addEventListener('click', () => { state.hrEvents = state.hrEvents.filter((item) => item.id !== record.id); save(); if (modalStack.length) goModalBack(); else dialog.close(); renderPage(); toast('رویداد حذف شد.'); }); };
  const openAllHrEvents = (opts = {}) => { const events = sortedEvents(); modal('تقویم کامل رویدادهای منابع انسانی', `<div class="dhr-calendar-full">${events.length ? events.map((record) => calendarEventMarkup(record)).join('') : '<div class="dhr-calendar-empty">رویدادی برای نمایش وجود ندارد</div>'}</div>`, () => true, 'بستن', { ...opts, hideCancel: true, reopen: (o) => openAllHrEvents(o) }); const dialog = document.querySelector('#dhr-modal'); dialog.querySelectorAll('[data-event-id]').forEach((button) => button.addEventListener('click', () => { const event = state.hrEvents.find((item) => item.id === button.dataset.eventId); pushModalBack(); showHrEvent(event, { keepStack: true }); })); };
  const HR_ADMIN_KEY = 'samandis.hr.admin';
  const HR_ADMIN_PIN = '1405';
  const isHrAdmin = () => sessionStorage.getItem(HR_ADMIN_KEY) === '1';
  const openAdminLoginModal = (onSuccess = null, opts = {}) => {
    modal('احراز هویت ادمین', `
      <div class="dhr-note">برای تغییر حقوق پایه و پارامترهای حقوقی پرسنل، رمز ادمین را وارد کنید. <small style="color:#708398">(رمز پیش‌فرض دمو: ۱۴۰۵)</small></div>
      <div class="dhr-form">
        ${field('pin', 'رمز عبور ادمین', '', 'password', 'full')}
      </div>
    `, (values) => {
      const entered = String(values.pin || '').replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).trim();
      if (entered !== HR_ADMIN_PIN) {
        toast('رمز ادمین نادرست است.');
        return false;
      }
      sessionStorage.setItem(HR_ADMIN_KEY, '1');
      toast('دسترسی ادمین فعال شد.');
      if (onSuccess) setTimeout(onSuccess, 30);
      else renderPage();
    }, 'ورود ادمین', opts);
  };
  const field = (name, label, value = '', type = 'text', extra = '', disabled = false) => `<div class="dhr-field ${extra}"><label>${label}</label><input name="${name}" type="${type}" value="${esc(value)}" ${disabled ? 'disabled' : ''}></div>`;
  const selectField = (name,label,options,selected='',extra='',disabled=false) => `<div class="dhr-field ${extra}"><label>${label}</label><select name="${name}" ${disabled ? 'disabled' : ''}>${options.map(([value,text]) => `<option value="${esc(value)}" ${value === selected ? 'selected' : ''}>${esc(text)}</option>`).join('')}</select></div>`;
  const openPerson = (record = null, defaultUnit = '', opts = {}) => {
    const prof = getPersonPayrollProfile(record || {});
    const admin = isHrAdmin();
    const dlg = modal(record ? 'ویرایش پرسنل و پرونده حقوقی' : 'پرسنل جدید', `<div class="dhr-form">
      ${field('code','کد پرسنلی',record?.code || '')}
      ${field('name','نام و نام خانوادگی',record?.name || '')}
      ${field('phone','شماره تماس',record?.phone || '')}
      ${field('discipline','دیسیپلین / تخصص',record?.discipline || '')}
      ${field('position','سمت سازمانی',record?.position || '')}
      ${selectField('unit','واحد سازمانی',state.units.map((item)=>[item,item]),record?.unit || defaultUnit || '')}
      ${selectField('type','نوع همکاری',[['employee','کارمند'],['contractor','پیمانکار'],['consultant','مشاور']],record?.type || 'employee')}
      ${field('started','تاریخ شروع همکاری',record?.started || TODAY,'date')}
      ${field('ended','تاریخ پایان همکاری',record?.ended || '','date')}
      <div class="dhr-field full" style="margin-top:6px;padding-top:10px;border-top:1px solid #e5edf2">
        <b style="color:#1d496b;font-size:.82rem">مشخصات فردی و شناسنامه‌ای (دیتابیس پرسنل)</b>
      </div>
      ${field('nationalCode','کد ملی',record?.nationalCode || '')}
      ${field('birthCertNo','شماره شناسنامه',record?.birthCertNo || '')}
      ${field('fatherName','نام پدر',record?.fatherName || '')}
      ${field('birthDate','تاریخ تولد',record?.birthDate || '')}
      ${field('issuePlace','محل صدور شناسنامه',record?.issuePlace || '')}
      ${field('militaryStatus','وضعیت سربازی / نظام وظیفه',record?.militaryStatus || '')}
      ${field('education','آخرین مدرک تحصیلی',record?.education || '')}
      ${field('address','آدرس محل سکونت',record?.address || '','text','full')}
      <div class="dhr-field full" style="margin-top:6px;padding-top:10px;border-top:1px solid #e5edf2;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
        <b style="color:#1d496b;font-size:.82rem">${admin ? '🔓 پارامترهای حقوق و مزایا (دسترسی ادمین فعال)' : '🔒 پارامترهای حقوق و مزایا (فقط با دسترسی ادمین)'}</b>
        ${admin ? '' : '<button type="button" class="dhr-ts-mini-btn is-payroll" data-unlock-admin>ورود ادمین برای ویرایش حقوق</button>'}
      </div>
      ${field('baseSalary','حقوق پایه ماهیانه (ریال)',fmtMoneyEdit(prof.baseSalary),'text','',!admin)}
      ${field('responsibility','حق مسئولیت (ریال)',fmtMoneyEdit(prof.responsibility),'text','',!admin)}
      ${selectField('wageType','نوع دستمزد',[['hourly','دستمزد ساعتی'],['daily','دستمزد روزانه (تبدیل خودکار به ساعتی)']],prof.wageType,'',!admin)}
      ${field('wageRate','مبلغ دستمزد ساعتی / روزانه (ریال)',fmtMoneyEdit(prof.wageRate),'text','',!admin)}
      ${selectField('maritalStatus','وضعیت تأهل (حق تأهل خودکار)',[['single','مجرد (۰ ریال)'],['married','متأهل (۵,۰۰۰,۰۰۰ ریال)']],prof.maritalStatus,'',!admin)}
      ${field('childrenCount','تعداد فرزند (هر فرزند ۱۶,۶۲۵,۵۵۰ ریال)',String(prof.childrenCount),'number','',!admin)}
      ${field('food','بن و خواربار (ریال)',fmtMoneyEdit(prof.food),'text','',!admin)}
      ${field('housing','حق مسکن (ریال)',fmtMoneyEdit(prof.housing),'text','',!admin)}
      ${field('bank','نام بانک',prof.bank,'text','',!admin)}
      ${field('sheba','شماره شبا',prof.sheba,'text','',!admin)}
    </div>`, (values) => {
      if (state.personnel.some((item) => item.code === values.code && item.id !== record?.id)) { toast('کد پرسنلی تکراری است.'); return false; }
      const cleanValues = { ...values };
      if (isHrAdmin()) {
        cleanValues.baseSalary = Math.round(parseNumInput(values.baseSalary));
        cleanValues.responsibility = Math.round(parseNumInput(values.responsibility));
        cleanValues.wageRate = Math.round(parseNumInput(values.wageRate));
        cleanValues.childrenCount = Math.max(0, Math.floor(parseNumInput(values.childrenCount)));
        cleanValues.food = Math.round(parseNumInput(values.food));
        cleanValues.housing = Math.round(parseNumInput(values.housing));
      } else {
        ['baseSalary','responsibility','wageType','wageRate','maritalStatus','childrenCount','food','housing','bank','sheba'].forEach((k) => delete cleanValues[k]);
      }
      if (record) Object.assign(record, cleanValues);
      else {
        record = Object.assign({ id: uid(), active: true }, cleanValues);
        state.personnel.push(record);
      }
      const updatedProf = getPersonPayrollProfile(record);
      Object.keys(state.monthlyPayrolls || {}).forEach((mKey) => {
        const mRows = state.monthlyPayrolls[mKey];
        if (!Array.isArray(mRows)) return;
        mRows.forEach((r) => {
          if (r.personId === record.id) {
            r.name = record.name;
            r.baseSalary = updatedProf.baseSalary;
            r.hourlyRate = updatedProf.hourlyRate;
            r.responsibility = updatedProf.responsibility;
            r.marriage = updatedProf.marriage;
            r.child = updatedProf.child;
            r.food = updatedProf.food;
            r.housing = updatedProf.housing;
            r.bank = updatedProf.bank;
            r.sheba = updatedProf.sheba;
            delete r._manualChild;
            delete r._manualMarriage;
          }
        });
      });
      save();
      toast('اطلاعات پرونده و حقوق پایه ذخیره و به لیست حقوق متصل شد.');
    }, 'ذخیره', { ...opts, reopen: (o) => openPerson(record ? (person(record.id) || record) : null, defaultUnit, o) });
    dlg?.querySelector('[data-unlock-admin]')?.addEventListener('click', () => {
      pushModalBack();
      openAdminLoginModal(() => openPerson(record ? (person(record.id) || record) : null, defaultUnit, { keepStack: true }), { keepStack: true });
    });
  };
  const openAttendance = (record) => modal(record ? 'اصلاح تردد' : 'ثبت دستی تردد', `<div class="dhr-form">${selectField('personId','پرسنل',state.personnel.map((item)=>[item.id,`${item.name} · ${item.code}`]),record?.personId || '')}${field('date','تاریخ',record?.date || TODAY,'date')}${field('in','ساعت ورود',record?.in || '','time')}${field('out','ساعت خروج',record?.out || '','time')}<div class="dhr-field full"><label>دلیل اصلاح / توضیح</label><textarea name="reason">${esc(record?.reason || '')}</textarea></div></div>`, (values) => { const duplicate = state.attendance.find((item) => item.personId === values.personId && item.date === values.date && item.id !== record?.id); const before = record ? {...record} : null; const next = Object.assign(record || {id:uid(),source:'manual'}, values, {status: values.in && values.out ? (duplicate ? 'duplicate' : 'normal') : 'incomplete'}); if (!record) state.attendance.push(next); if (record && values.reason) state.corrections.push({id:uid(),attendanceId:record.id,before,after:{...next},reason:values.reason,date:new Date().toISOString()}); save(); toast(record ? 'اصلاح تردد ثبت شد.' : 'تردد ثبت شد.'); });
  const openLeave = () => modal('درخواست مرخصی یا مأموریت', `<div class="dhr-form">${selectField('personId','پرسنل',state.personnel.map((item)=>[item.id,item.name]))}${selectField('type','نوع درخواست',[['مرخصی','مرخصی'],['ماموریت','ماموریت']])}${field('start','از تاریخ',TODAY,'date')}${field('end','تا تاریخ',TODAY,'date')}<div class="dhr-field full"><label>دلیل</label><textarea name="reason"></textarea></div></div>`, (values) => { state.leaves.push({id:uid(),...values,status:'pending'}); save(); toast('درخواست ثبت شد.'); });
  const openContract = (record) => modal(record ? 'ویرایش قرارداد' : 'قرارداد جدید', `<div class="dhr-form">${selectField('personId','پرسنل',state.personnel.map((item)=>[item.id,item.name]),record?.personId || '')}${field('number','شماره قرارداد',record?.number || '')}${field('start','شروع',record?.start || TODAY,'date')}${field('end','تاریخ انقضا',record?.end || '','date')}</div>`, (values) => { if (record) Object.assign(record,values); else state.contracts.push({id:uid(),...values,status:'active'}); save(); toast('قرارداد ذخیره شد.'); });
  const openTraining = (record) => modal(record ? 'ویرایش آموزش' : 'آموزش جدید', `<div class="dhr-form">${field('title','عنوان آموزش',record?.title || '')}${selectField('discipline','دیسیپلین',['Civil','Mechanical','Electrical','HSE','Planning & Project Control','QA/QC','Procurement','Project Management'].map((item)=>[item,item]),record?.discipline || 'Civil')}${selectField('level','سطح',[['introductory','مقدماتی'],['intermediate','متوسط'],['advanced','پیشرفته']],record?.level || 'introductory')}${field('kind','نوع محتوا',record?.kind || 'دوره تخصصی')}${field('source','منبع / برگزارکننده',record?.source || '')}${field('url','لینک منبع (اختیاری)',record?.url || '')}${field('published','تاریخ انتشار',record?.published || TODAY,'date')}<div class="dhr-field full"><label>توضیحات</label><textarea name="description">${esc(record?.description || '')}</textarea></div></div>`, (values) => { if (record) Object.assign(record,values); else state.trainings.push({id:uid(),...values}); save(); toast('آموزش ذخیره شد.'); });
  const profile = (record, opts = {}) => {
    const prof = getPersonPayrollProfile(record);
    const suggested = learningCatalog().forPosition(record.position);
    const relevant = [...suggested,...state.trainings.filter((item) => item.discipline === record.discipline && !suggested.some(c=>c.id===item.id))];
    const records = state.trainingRecords.filter((item) => item.personId === record.id);
    const initials = (record.name || '').trim().split(/\s+/).map((p) => p[0]).slice(0, 2).join('');
    const roField = (lbl, val, extra = '') => `<div class="dhr-pf-item ${extra}"><span>${lbl}</span><b>${esc(val || '—')}</b></div>`;
    const typeLabel = ({ employee: 'کارمند', contractor: 'پیمانکار', consultant: 'مشاور' })[record.type] || record.type || 'کارمند';
    const bodyHtml = `
      <div class="dhr-pf-dossier">
        <div class="dhr-pf-hero">
          <div class="dhr-pf-hero-right">
            <span class="dhr-pf-avatar">${esc(initials)}</span>
            <div>
              <h4>${esc(record.name)}</h4>
              <p>${esc(record.position || '—')} · ${esc(record.unit || '—')} · کد پرسنلی ${esc(record.code || '—')}</p>
            </div>
          </div>
          <div class="dhr-pf-hero-badges">
            ${badge(record.active ? 'active' : 'inactive')}
            <span class="dhr-badge muted">${esc(typeLabel)}</span>
          </div>
        </div>

        <section class="dhr-pf-section">
          <header><span>۱</span><h5>مشخصات هویتی و فردی</h5></header>
          <div class="dhr-pf-grid">
            ${roField('نام و نام خانوادگی', record.name)}
            ${roField('نام پدر', record.fatherName)}
            ${roField('کد ملی', record.nationalCode)}
            ${roField('شماره شناسنامه', record.birthCertNo)}
            ${roField('تاریخ تولد', record.birthDate)}
            ${roField('محل صدور شناسنامه', record.issuePlace)}
            ${roField('وضعیت تأهل', prof.maritalStatus === 'married' ? 'متأهل' : 'مجرد')}
            ${roField('تعداد اولاد', `${fa.format(prof.childrenCount)} فرزند`)}
            ${roField('وضعیت نظام وظیفه', record.militaryStatus)}
            ${roField('آخرین مدرک تحصیلی', record.education)}
            ${roField('شماره تماس', record.phone)}
            ${roField('آدرس محل سکونت', record.address, 'is-full')}
          </div>
        </section>

        <section class="dhr-pf-section">
          <header><span>۲</span><h5>اطلاعات شغلی و همکاری</h5></header>
          <div class="dhr-pf-grid">
            ${roField('واحد سازمانی', record.unit)}
            ${roField('سمت سازمانی', record.position)}
            ${roField('دیسیپلین / تخصص', record.discipline)}
            ${roField('نوع همکاری', typeLabel)}
            ${roField('تاریخ شروع همکاری', record.started)}
            ${roField('تاریخ پایان همکاری', record.ended || 'در حال همکاری')}
          </div>
        </section>

        <section class="dhr-pf-section">
          <header><span>۳</span><h5>پارامترهای حقوق و مزایا (متصل به لیست حقوق)</h5><span style="margin-right:auto;width:auto;padding:2px 8px;border-radius:99px;background:${isHrAdmin() ? '#e7f4ec' : '#fff2e8'};color:${isHrAdmin() ? '#1d6b43' : '#9a4f1b'};font-size:.66rem">${isHrAdmin() ? '🔓 دسترسی ادمین فعال' : '🔒 فقط ادمین'}</span></header>
          <div class="dhr-pf-grid">
            ${roField('حقوق پایه ماهیانه', `${fmtMoneyFa(prof.baseSalary)} ریال`)}
            ${roField(prof.wageType === 'daily' ? 'دستمزد روزانه' : 'دستمزد ساعتی', `${fmtMoneyFa(prof.wageRate)} ریال${prof.wageType === 'daily' ? ` (ساعتی ${fmtMoneyFa(prof.hourlyRate)})` : ''}`)}
            ${roField('حق مسئولیت', `${fmtMoneyFa(prof.responsibility)} ریال`)}
            ${roField('حق تأهل (خودکار)', `${fmtMoneyFa(prof.marriage)} ریال`, 'is-accent')}
            ${roField('حق اولاد (خودکار)', `${fmtMoneyFa(prof.child)} ریال`, 'is-accent')}
            ${roField('بن و خواربار', `${fmtMoneyFa(prof.food)} ریال`)}
            ${roField('حق مسکن', `${fmtMoneyFa(prof.housing)} ریال`)}
            ${roField('نام بانک', prof.bank)}
            ${roField('شماره شبا', prof.sheba, 'is-full')}
          </div>
        </section>

        <section class="dhr-pf-section">
          <header><span>۴</span><h5>آموزش و توسعهٔ شغلی</h5></header>
          ${relevant.length ? `<table class="dhr-table"><tbody>${relevant.map((item) => { const done = records.find((row) => row.trainingId === item.id); return `<tr><td><b>${esc(item.title)}</b><br><small>${item.skill ? esc(item.skill) : esc(record.discipline)}${item.priority ? ` · ${item.priority === 'core' ? 'اصلی' : 'تکمیلی'}` : ''}</small>${item.source ? `<br><small>${esc(item.source)}${item.language ? ` · ${esc(item.language)}` : ''}</small>` : ''}<br>${courseLink(item)}</td><td>${done ? badge(done.status) : '<span class="dhr-badge muted">شروع نشده</span>'}</td><td><button type="button" class="dhr-quiet" data-training-person="${record.id}" data-training-id="${item.id}">${done ? 'تغییر وضعیت' : 'ذخیره آموزش'}</button></td></tr>`; }).join('')}</tbody></table>` : '<div class="dhr-empty" style="padding:18px">برای این پوزیشن هنوز آموزشی پیشنهاد نشده است.</div>'}
        </section>

        <div class="dhr-pf-actions">
          <button type="button" class="dhr-primary" data-edit-person="${record.id}">ویرایش اطلاعات و حقوق پایه</button>
          <button type="button" class="dhr-danger" data-deactivate="${record.id}">${record.active ? 'غیرفعال‌سازی پرسنل' : 'فعال‌سازی پرسنل'}</button>
        </div>
      </div>
    `;
    modal(`پروفایل و پرونده پرسنلی · ${esc(record.name)}`, bodyHtml, () => true, 'بستن', { ...opts, hideCancel: true, reopen: (o) => profile(person(record.id) || record, o) });
    const dialog = document.querySelector('#dhr-modal');
    dialog.querySelectorAll('[data-training-person]').forEach((button) => button.addEventListener('click', () => {
      const found = state.trainingRecords.find((row) => row.personId === button.dataset.trainingPerson && row.trainingId === button.dataset.trainingId);
      if (found) { found.status = found.status === 'completed' ? 'saved' : 'completed'; found.completed = found.status === 'completed' ? new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()) : ''; }
      else state.trainingRecords.push({ id: uid(), personId: button.dataset.trainingPerson, trainingId: button.dataset.trainingId, status: 'saved', completed: '' });
      save();
      profile(record, { keepStack: true });
    }));
    dialog.querySelector('[data-edit-person]')?.addEventListener('click', () => { pushModalBack(); openPerson(record, '', { keepStack: true }); });
    dialog.querySelector('[data-deactivate]')?.addEventListener('click', () => { record.active = !record.active; save(); if (modalStack.length) goModalBack(); else dialog.close(); renderPage(); toast('وضعیت پرسنل به‌روزرسانی شد.'); });
  };
  const openPersonDocument = (record, category, opts = {}) => { const labels = {personnel:'مدارک پرسنلی',contract:'قرارداد',other:'سایر اسناد مربوطه'}; const docs = state.personnelDocuments.filter((item) => item.personId === record.id && item.category === category); modal(`${labels[category]} · ${record.name}`, `<div class="dhr-note">فایل انتخاب‌شده در نسخه دمو به‌صورت نام و مشخصات فایل در مرورگر ذخیره می‌شود.</div><div class="dhr-form"><div class="dhr-field full"><label>انتخاب فایل</label><input name="file" type="file" required></div><div class="dhr-field full"><label>توضیح (اختیاری)</label><textarea name="note" placeholder="مثلاً تصویر قرارداد امضاشده یا کارت ملی"></textarea></div></div>${docs.length ? `<div class="dhr-note" style="margin-top:14px"><b>فایل‌های ثبت‌شده</b><br>${docs.map((item) => `• ${esc(item.name)}${item.note ? ` · ${esc(item.note)}` : ''}`).join('<br>')}</div>` : '<div class="dhr-note" style="margin-top:14px">هنوز فایلی در این دسته ثبت نشده است.</div>'}`, (values, form) => { const file = form.querySelector('[name="file"]').files[0]; if (!file) { toast('یک فایل انتخاب کنید.'); return false; } state.personnelDocuments.push({id:uid(),personId:record.id,category,name:file.name,size:file.size,note:values.note || '',savedAt:new Date().toISOString()}); save(); toast('فایل در داده‌های دمو ثبت شد.'); }, 'ثبت فایل', { ...opts, reopen: (o) => openPersonDocument(person(record.id) || record, category, o) }); };
  const bind = (root, modalMode = false) => {
    root.querySelector('#learning-position')?.addEventListener('change',event=>{learningPosition=event.target.value;renderPage();});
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
    root.querySelectorAll('[data-hr-admin-toggle]').forEach((btn) => btn.addEventListener('click', () => {
      if (isHrAdmin()) {
        sessionStorage.removeItem(HR_ADMIN_KEY);
        toast('از حالت ادمین خارج شدید.');
        renderPage();
      } else {
        openAdminLoginModal();
      }
    }));
    root.querySelectorAll('[data-ts-open-month]').forEach((btn) => btn.addEventListener('click', () => {
      selectedTimesheetMonth.value = btn.dataset.tsOpenMonth;
      selectedTimesheetPerson.value = '';
      selectedPayrollMonth.value = '';
      selectedTimesheetFileId.value = '';
      timesheetEditMode.value = false;
      renderPage();
    }));
    root.querySelectorAll('[data-action="back-timesheet-months"]').forEach((btn) => btn.addEventListener('click', () => {
      selectedTimesheetMonth.value = '';
      selectedTimesheetPerson.value = '';
      selectedPayrollMonth.value = '';
      selectedTimesheetFileId.value = '';
      timesheetEditMode.value = false;
      renderPage();
    }));
    root.querySelectorAll('[data-action="back-timesheet-people"]').forEach((btn) => btn.addEventListener('click', () => {
      selectedTimesheetPerson.value = '';
      selectedPayrollMonth.value = '';
      timesheetEditMode.value = false;
      renderPage();
    }));
    root.querySelectorAll('[data-ts-open-payroll]').forEach((btn) => btn.addEventListener('click', () => {
      if (!selectedTimesheetMonth.value) return;
      selectedTimesheetPerson.value = '';
      selectedPayrollMonth.value = selectedTimesheetMonth.value;
      timesheetEditMode.value = false;
      renderPage();
    }));
    root.querySelectorAll('[data-payroll-sync]').forEach((btn) => btn.addEventListener('click', () => {
      if (!selectedPayrollMonth.value) return;
      pushPayrollUndo(selectedPayrollMonth.value);
      ensureMonthPayroll(selectedPayrollMonth.value, true);
      toast('ساعات و روزهای کارکرد از تایم‌شیت ماه همگام‌سازی شد.');
      renderPage();
    }));
    root.querySelectorAll('[data-payroll-add]').forEach((btn) => btn.addEventListener('click', () => {
      if (!selectedPayrollMonth.value) return;
      pushPayrollUndo(selectedPayrollMonth.value);
      const rows = ensureMonthPayroll(selectedPayrollMonth.value, false);
      rows.push({
        personId: `custom-${Date.now()}`,
        name: 'پرسنل جدید',
        hourlyRate: 1000000,
        workHours: 0, workDays: 0, overtimeHours: 0, holidayHours: 0, nightHours: 0, missionDays: 0, lateHours: 0, leaveHours: 0,
        baseSalary: 103909680, food: 22000000, housing: 30000000, marriage: 0, child: 0, responsibility: 0,
        bonus: 0, prevAdj: 0, yearEndRem: 0, loan: 0, advance: 0, otherDed: 0, suppIns: 0, prepaid: 0,
        bank: '', sheba: '', note: ''
      });
      state.monthlyPayrolls[selectedPayrollMonth.value] = rows;
      save();
      renderPage();
    }));
    root.querySelectorAll('[data-payroll-del]').forEach((btn) => btn.addEventListener('click', () => {
      if (!selectedPayrollMonth.value) return;
      const idx = Number(btn.dataset.payrollDel);
      const rows = ensureMonthPayroll(selectedPayrollMonth.value, false);
      if (idx >= 0 && idx < rows.length) {
        pushPayrollUndo(selectedPayrollMonth.value);
        rows[idx].hidden = true;
        state.monthlyPayrolls[selectedPayrollMonth.value] = rows;
        save();
        toast(`ردیف «${rows[idx].name}» مخفی شد و از «بازگردانی ردیف» قابل نمایش مجدد است.`);
        renderPage();
      }
    }));
    root.querySelectorAll('[data-payroll-undo]').forEach((btn) => btn.addEventListener('click', () => {
      const last = payrollUndoStack.pop();
      if (!last) return;
      state.monthlyPayrolls[last.mKey] = last.snapshot;
      save();
      toast('تغییر قبلی در لیست حقوق بازگردانی شد (Undo).');
      renderPage();
    }));
    const openPayrollUnhideModal = () => {
      if (!selectedPayrollMonth.value) return;
      const mKey = selectedPayrollMonth.value;
      const monthObj = getTimesheetMonths().find((m) => m.key === mKey);
      const rows = ensureMonthPayroll(mKey, false);
      const hiddenList = rows.map((r, i) => ({ r, i })).filter((x) => x.r.hidden);
      const rec = getMonthRecord(mKey);
      const allPeople = [...state.personnel, ...(rec.extraPeople || [])];
      const missingPeople = allPeople.filter((p) => !rows.some((r) => r.personId === p.id));
      const hiddenHtml = hiddenList.map(({ r, i }) => `
        <tr>
          <td><b>${esc(r.name)}</b><br><small style="color:#708398">ردیف مخفی‌شده در این ماه (با حفظ اطلاعات قبلی)</small></td>
          <td style="text-align:left"><button type="button" class="dhr-ts-mini-btn is-primary" data-payroll-restore-idx="${i}">نمایش مجدد (Unhide)</button></td>
        </tr>
      `).join('');
      const missingHtml = missingPeople.map((p) => `
        <tr>
          <td><b>${esc(p.name)}</b><br><small style="color:#708398">${esc(p.unit || 'پرسنل')} · از لیست پرسنل</small></td>
          <td style="text-align:left"><button type="button" class="dhr-ts-mini-btn" data-payroll-add-person="${esc(p.id)}">+ افزودن از پرونده</button></td>
        </tr>
      `).join('');
      modal('بازگردانی ردیف‌های مخفی به لیست حقوق', `
        <div class="dhr-note">ردیف‌هایی که در این ماه مخفی کرده‌اید بدون حذف شدن اطلاعات پرونده، از اینجا دوباره قابل نمایش هستند.</div>
        ${(hiddenList.length || missingPeople.length) ? `<table class="dhr-table"><tbody>${hiddenHtml}${missingHtml}</tbody></table>` : '<div class="dhr-empty">همه پرسنل در لیست حقوق این ماه نمایش داده می‌شوند.</div>'}
        ${hiddenList.length > 1 ? '<div style="margin-top:12px;display:flex;justify-content:flex-end"><button type="button" class="dhr-quiet" data-payroll-restore-all>بازگردانی همه ردیف‌های مخفی</button></div>' : ''}
      `, () => true, 'بستن', { hideCancel: true });
      const dlg = document.querySelector('#dhr-modal');
      dlg?.querySelectorAll('[data-payroll-restore-idx]').forEach((b) => b.addEventListener('click', () => {
        const idx = Number(b.dataset.payrollRestoreIdx);
        if (rows[idx]) {
          rows[idx].hidden = false;
          state.monthlyPayrolls[mKey] = rows;
          save();
          toast(`ردیف «${rows[idx].name}» به لیست حقوق بازگردانده شد.`);
          renderPage();
          openPayrollUnhideModal();
        }
      }));
      dlg?.querySelectorAll('[data-payroll-add-person]').forEach((b) => b.addEventListener('click', () => {
        const p = allPeople.find((item) => item.id === b.dataset.payrollAddPerson);
        if (p && monthObj) {
          rows.push(buildPayrollRowFromPerson(monthObj, rec, p, null));
          state.monthlyPayrolls[mKey] = rows;
          save();
          toast(`«${p.name}» از پرونده به لیست حقوق اضافه شد.`);
          renderPage();
          openPayrollUnhideModal();
        }
      }));
      dlg?.querySelector('[data-payroll-restore-all]')?.addEventListener('click', () => {
        rows.forEach((r) => { r.hidden = false; });
        state.monthlyPayrolls[mKey] = rows;
        save();
        toast('همه ردیف‌های مخفی بازگردانده شدند.');
        dlg.close();
        renderPage();
      });
    };
    root.querySelectorAll('[data-payroll-unhide-menu]').forEach((btn) => btn.addEventListener('click', openPayrollUnhideModal));
    root.querySelectorAll('[data-payroll-export-xlsx]').forEach((btn) => btn.addEventListener('click', () => {
      if (!selectedPayrollMonth.value) return;
      const monthObj = getTimesheetMonths().find((m) => m.key === selectedPayrollMonth.value);
      if (!monthObj) return;
      const rows = ensureMonthPayroll(selectedPayrollMonth.value, false);
      exportPayrollXlsx(monthObj, rows);
    }));
    root.querySelectorAll('[data-payroll-tab]').forEach((btn) => btn.addEventListener('click', () => {
      payrollSubTab.value = btn.dataset.payrollTab || 'summary';
      renderPage();
    }));
    root.querySelectorAll('[data-payroll-print]').forEach((btn) => btn.addEventListener('click', () => {
      renderPage();
      document.body.classList.add('dhr-print-landscape');
      let pageStyle = document.querySelector('#dhr-landscape-page-style');
      if (!pageStyle) {
        pageStyle = document.createElement('style');
        pageStyle.id = 'dhr-landscape-page-style';
        pageStyle.textContent = '@media print{@page{size:A4 landscape;margin:4mm}}';
        document.head.append(pageStyle);
      }
      const cleanup = () => {
        document.body.classList.remove('dhr-print-landscape');
        document.querySelector('#dhr-landscape-page-style')?.remove();
        window.removeEventListener('afterprint', cleanup);
      };
      window.addEventListener('afterprint', cleanup);
      setTimeout(() => window.print(), 40);
      setTimeout(cleanup, 3000);
    }));
    const refreshPayrollTotalsDom = (rows) => {
      const totals = computePayrollTotals(rows);
      const decKeys = new Set(['workHours', 'overtimeHours', 'holidayHours', 'nightHours', 'missionHours', 'lateHours', 'leaveHours']);
      root.querySelectorAll('[data-payroll-total]').forEach((td) => {
        const key = td.dataset.payrollTotal;
        td.textContent = decKeys.has(key) ? toFaDigits(fmtHoursEdit(totals[key])) : fmtMoneyFa(totals[key]);
      });
      const sumNet = root.querySelector('[data-payroll-summary-net]');
      if (sumNet) sumNet.textContent = fmtMoneyFa(totals.netPay);
    };
    root.querySelectorAll('[data-payroll-field]').forEach((input) => {
      const handlePayrollEdit = (formatInput) => {
        if (!selectedPayrollMonth.value) return;
        const rows = ensureMonthPayroll(selectedPayrollMonth.value, false);
        const idx = Number(input.dataset.payrollRow);
        const field = input.dataset.payrollField;
        const kind = input.dataset.payrollKind;
        const row = rows[idx];
        if (!row) return;
        if (kind === 'text') {
          row[field] = input.value;
        } else {
          const parsed = kind === 'hours' ? round2(parseNumInput(input.value)) : Math.round(parseNumInput(input.value));
          row[field] = parsed;
          if (field === 'child') row._manualChild = true;
          if (field === 'marriage') row._manualMarriage = true;
          if (formatInput) input.value = kind === 'hours' ? fmtHoursEdit(parsed) : fmtMoneyEdit(parsed);
        }
        const mirror = input.parentElement?.querySelector('.dhr-pr-print');
        if (mirror) {
          mirror.textContent = kind === 'text' ? (row[field] || '—') : (kind === 'hours' ? toFaDigits(fmtHoursEdit(row[field])) : fmtMoneyFa(row[field]));
        }
        state.monthlyPayrolls[selectedPayrollMonth.value] = rows;
        save();
        const tr = input.closest('tr[data-pr-tr]');
        if (tr) {
          const calc = computePayrollRow(row);
          tr.querySelectorAll('[data-payroll-calc]').forEach((td) => {
            const k = td.dataset.payrollCalc;
            if (k in calc) td.textContent = fmtMoneyFa(calc[k]);
          });
        }
        refreshPayrollTotalsDom(rows);
      };
      input.addEventListener('focus', () => {
        if (selectedPayrollMonth.value) input.dataset.undoArmed = '1';
      });
      input.addEventListener('input', () => {
        if (input.dataset.undoArmed === '1' && selectedPayrollMonth.value) {
          pushPayrollUndo(selectedPayrollMonth.value);
          input.dataset.undoArmed = '0';
          const uBtn = root.querySelector('[data-payroll-undo]');
          if (uBtn) uBtn.disabled = false;
        }
        handlePayrollEdit(false);
      });
      input.addEventListener('blur', () => handlePayrollEdit(true));
    });
    root.querySelectorAll('[data-ts-open-person]').forEach((btn) => btn.addEventListener('click', (event) => {
      event.stopPropagation();
      selectedTimesheetPerson.value = btn.dataset.tsOpenPerson;
      timesheetEditMode.value = false;
      renderPage();
    }));
    root.querySelectorAll('[data-ts-hide-person]').forEach((btn) => btn.addEventListener('click', (event) => {
      event.stopPropagation();
      if (!selectedTimesheetMonth.value) return;
      const mKey = selectedTimesheetMonth.value;
      const pId = btn.dataset.tsHidePerson;
      const cur = getMonthRecord(mKey);
      const hiddenPeople = [...new Set([...(cur.hiddenPeople || []), pId])];
      state.monthlyTimesheets[mKey] = { ...cur, hiddenPeople };
      save();
      toast('نفر از لیست تایم‌شیت این ماه حذف شد (از «بازگردانی» قابل برگرداندن است).');
      renderPage();
    }));
    const openTsUnhidePeopleModal = () => {
      if (!selectedTimesheetMonth.value) return;
      const mKey = selectedTimesheetMonth.value;
      const cur = getMonthRecord(mKey);
      const allPeople = [...state.personnel, ...(cur.extraPeople || [])];
      const hiddenSet = new Set(cur.hiddenPeople || []);
      const hiddenList = allPeople.filter((p) => hiddenSet.has(p.id));
      modal('افراد حذف‌شده از تایم‌شیت این ماه', `
        <div class="dhr-note">افرادی که از لیست این ماه حذف کرده‌اید بدون حذف شدن از پرسنل، از اینجا قابل بازگردانی هستند.</div>
        ${hiddenList.length ? `<table class="dhr-table"><tbody>${hiddenList.map((p) => `<tr><td><b>${esc(p.name)}</b><br><small style="color:#708398">${esc(p.unit || 'پرسنل')}</small></td><td style="text-align:left"><button type="button" class="dhr-ts-mini-btn is-primary" data-ts-restore-person="${esc(p.id)}">بازگردانی</button></td></tr>`).join('')}</tbody></table>` : '<div class="dhr-empty">همه افراد در لیست این ماه نمایش داده می‌شوند.</div>'}
        ${hiddenList.length > 1 ? '<div style="margin-top:12px;display:flex;justify-content:flex-end"><button type="button" class="dhr-quiet" data-ts-restore-all-people>بازگردانی همه</button></div>' : ''}
      `, () => true, 'بستن', { hideCancel: true });
      const dlg = document.querySelector('#dhr-modal');
      dlg?.querySelectorAll('[data-ts-restore-person]').forEach((b) => b.addEventListener('click', () => {
        const nextHidden = (getMonthRecord(mKey).hiddenPeople || []).filter((id) => id !== b.dataset.tsRestorePerson);
        state.monthlyTimesheets[mKey] = { ...getMonthRecord(mKey), hiddenPeople: nextHidden };
        save();
        toast('به لیست تایم‌شیت این ماه بازگردانده شد.');
        renderPage();
        openTsUnhidePeopleModal();
      }));
      dlg?.querySelector('[data-ts-restore-all-people]')?.addEventListener('click', () => {
        state.monthlyTimesheets[mKey] = { ...getMonthRecord(mKey), hiddenPeople: [] };
        save();
        toast('همه افراد به لیست این ماه بازگردانده شدند.');
        dlg.close();
        renderPage();
      });
    };
    root.querySelectorAll('[data-ts-unhide-people]').forEach((btn) => btn.addEventListener('click', openTsUnhidePeopleModal));
    root.querySelectorAll('[data-ts-toggle-edit]').forEach((btn) => btn.addEventListener('click', () => {
      timesheetEditMode.value = btn.dataset.tsToggleEdit === 'edit';
      renderPage();
    }));
    root.querySelectorAll('[data-ts-undo]').forEach((btn) => btn.addEventListener('click', () => {
      const last = tsUndoStack.pop();
      if (!last) return;
      state.monthlyTimesheets[last.mKey] = last.snapshot;
      save();
      toast('تغییر قبلی تایم‌شیت بازگردانی شد (Undo).');
      renderPage();
    }));
    root.querySelectorAll('[data-ts-reset-edits]').forEach((btn) => btn.addEventListener('click', () => {
      if (!selectedTimesheetMonth.value || !selectedTimesheetPerson.value) return;
      pushTsUndo(selectedTimesheetMonth.value);
      const cur = getMonthRecord(selectedTimesheetMonth.value);
      const nextEdits = { ...(cur.edits || {}) };
      delete nextEdits[selectedTimesheetPerson.value];
      state.monthlyTimesheets[selectedTimesheetMonth.value] = { ...cur, edits: nextEdits };
      save();
      toast('تغییرات دستی این نفر به مقادیر اکسل بازگردانده شد.');
      renderPage();
    }));
    const applyTimesheetEditField = (dNum, fieldName, val, tr) => {
      if (!selectedTimesheetMonth.value || !selectedTimesheetPerson.value) return;
      const mKey = selectedTimesheetMonth.value;
      const pId = selectedTimesheetPerson.value;
      pushTsUndo(mKey);
      const undoBtn = root.querySelector('[data-ts-undo]');
      if (undoBtn) undoBtn.disabled = false;
      const cur = getMonthRecord(mKey);
      const edits = { ...(cur.edits || {}) };
      const pEdits = { ...(edits[pId] || {}) };
      pEdits[dNum] = { ...(pEdits[dNum] || {}), [fieldName]: val };
      edits[pId] = pEdits;
      state.monthlyTimesheets[mKey] = { ...cur, edits };
      save();
      if (fieldName === 'dayType' || fieldName === 'in' || fieldName === 'out' || fieldName === 'leave' || fieldName === 'note') {
        const monthObj = getTimesheetMonths().find((m) => m.key === mKey);
        const pData = cur.byPerson?.[pId] || null;
        const updated = monthObj ? buildPersonMonthlyA4Days(monthObj, pData, getMonthRecord(mKey), pId) : null;
        const dayInfo = updated?.days?.find((d) => d.dayNum === dNum);
        if (dayInfo && tr) {
          tr.classList.toggle('is-holiday', dayInfo.isHoliday);
          tr.classList.toggle('is-issue', dayInfo.hasIssue);
          tr.title = dayInfo.issueReason || '';
          const firstTd = tr.querySelector('td:first-child');
          if (firstTd) {
            firstTd.querySelector('.dhr-ts-row-warn')?.remove();
            if (dayInfo.hasIssue) {
              const warnSpan = document.createElement('span');
              warnSpan.className = 'dhr-ts-row-warn';
              warnSpan.title = dayInfo.issueReason || '';
              warnSpan.textContent = '!';
              firstTd.append(warnSpan);
            }
          }
          const iSet = new Set(dayInfo.issueFields || []);
          ['in', 'out', 'leave', 'note'].forEach((f) => {
            const inp = tr.querySelector(`[data-ts-field="${f}"]`);
            if (inp) inp.classList.toggle('is-cell-issue', iSet.has(f));
          });
          const noteInp = tr.querySelector('[data-ts-field="note"]');
          if (noteInp) noteInp.placeholder = dayInfo.hasIssue ? (dayInfo.issueReason || 'توضیح...') : 'توضیح...';
          const pill = tr.querySelector('[data-ts-toggle-daytype]');
          if (pill) { pill.textContent = dayInfo.dayType; pill.classList.toggle('is-holiday', dayInfo.isHoliday); }
          const workCell = tr.querySelector('[data-cell-work]');
          if (workCell) workCell.innerHTML = `<b>${esc(dayInfo.work || '—')}</b>`;
          const lateIn = tr.querySelector('[data-ts-field="late"]');
          if (lateIn && pEdits[dNum]?.late === undefined) lateIn.value = dayInfo.lateRaw;
          const overIn = tr.querySelector('[data-ts-field="over"]');
          if (overIn && pEdits[dNum]?.over === undefined) overIn.value = dayInfo.overRaw;
          const issuePill = root.querySelector('.dhr-ts-mini-bar .dhr-ts-issue-pill');
          if (issuePill && updated) {
            issuePill.textContent = updated.issueCount > 0 ? `⚠ ${fa.format(updated.issueCount)} مورد نیازمند بررسی` : '✓ بدون مورد نامشخص';
            issuePill.classList.toggle('is-clear', updated.issueCount === 0);
          }
          const hnIn = tr.querySelector('[data-ts-field="holidayNight"]');
          if (hnIn && pEdits[dNum]?.holidayNight === undefined) hnIn.value = dayInfo.holidayNightRaw;
          const leaveIn = tr.querySelector('[data-ts-field="leave"]');
          if (leaveIn && pEdits[dNum]?.leave === undefined) leaveIn.value = dayInfo.leaveRaw;
        }
      }
    };
    root.querySelectorAll('[data-ts-toggle-daytype]').forEach((btn) => {
      btn.addEventListener('click', (event) => {
        const nextType = btn.textContent.trim() === 'تعطیل' ? 'عادی' : 'تعطیل';
        applyTimesheetEditField(Number(btn.dataset.tsToggleDaytype), 'dayType', nextType, btn.closest('tr[data-edit-row]'));
      });
    });
    root.querySelectorAll('[data-ts-edit-day]').forEach((el) => {
      el.addEventListener('change', (event) => {
        applyTimesheetEditField(Number(event.target.dataset.tsEditDay), event.target.dataset.tsField, event.target.value, event.target.closest('tr[data-edit-row]'));
      });
    });
    root.querySelectorAll('[data-ts-print]').forEach((btn) => btn.addEventListener('click', () => {
      if (timesheetEditMode.value) {
        timesheetEditMode.value = false;
        renderPage();
        setTimeout(() => window.print(), 60);
      } else {
        window.print();
      }
    }));
    const innerInput = root.querySelector('#ts-inner-file-input');
    const innerDrop = root.querySelector('[data-ts-inner-upload]');
    const dropZone = root.querySelector('.dhr-ts-month-bar') || innerDrop;
    innerDrop?.addEventListener('click', () => innerInput?.click());
    innerInput?.addEventListener('change', async (event) => {
      const file = event.target.files?.[0];
      if (!file || !selectedTimesheetMonth.value) return;
      await ingestTimesheetFile(selectedTimesheetMonth.value, file);
      const files = getMonthRecord(selectedTimesheetMonth.value).files || [];
      selectedTimesheetFileId.value = files[files.length - 1]?.id || '';
      event.target.value = '';
      renderPage();
    });
    dropZone?.addEventListener('dragover', (event) => {
      event.preventDefault();
      dropZone.classList.add('is-dragover');
    });
    dropZone?.addEventListener('dragleave', (event) => {
      if (!dropZone.contains(event.relatedTarget)) dropZone.classList.remove('is-dragover');
    });
    dropZone?.addEventListener('drop', async (event) => {
      event.preventDefault();
      dropZone.classList.remove('is-dragover');
      const file = event.dataTransfer?.files?.[0];
      if (!file || !selectedTimesheetMonth.value) return;
      await ingestTimesheetFile(selectedTimesheetMonth.value, file);
      const files = getMonthRecord(selectedTimesheetMonth.value).files || [];
      selectedTimesheetFileId.value = files[files.length - 1]?.id || '';
      renderPage();
    });
    root.querySelector('[data-ts-action="note"]')?.addEventListener('click', (event) => {
      openTimesheetNoteModal(event.currentTarget.dataset.month);
    });
    root.querySelectorAll('[data-ts-select-file]').forEach((btn) => btn.addEventListener('click', () => {
      selectedTimesheetFileId.value = btn.dataset.tsSelectFile;
      renderPage();
    }));
    root.querySelectorAll('[data-ts-del]').forEach((btn) => btn.addEventListener('click', () => {
      if (!selectedTimesheetMonth.value) return;
      const current = getMonthRecord(selectedTimesheetMonth.value);
      const removed = (current.files || []).find((item) => item.id === btn.dataset.tsDel);
      const nextFiles = (current.files || []).filter((item) => item.id !== btn.dataset.tsDel);
      const nextByPerson = {};
      if (nextFiles.length) {
        Object.entries(current.byPerson || {}).forEach(([pid, pData]) => {
          if (!removed || pData?.fileName !== removed.name) nextByPerson[pid] = pData;
        });
      }
      const nextExtra = (current.extraPeople || []).filter((ep) => nextByPerson[ep.id]);
      state.monthlyTimesheets[selectedTimesheetMonth.value] = {
        ...current,
        status: nextFiles.length ? current.status : (current.status === 'pending' ? '' : current.status),
        files: nextFiles,
        byPerson: nextByPerson,
        extraPeople: nextExtra
      };
      if (selectedTimesheetFileId.value === btn.dataset.tsDel) selectedTimesheetFileId.value = nextFiles[nextFiles.length - 1]?.id || '';
      save();
      toast('فایل حذف شد.');
      renderPage();
    }));
    root.querySelector('[data-action="add-person"]')?.addEventListener('click', () => openPerson()); root.querySelector('#person-list')?.addEventListener('click', (event) => { const button = event.target.closest('button[data-action]'); if (!button) return; if (button.dataset.action === 'profile') profile(person(button.dataset.id)); if (button.dataset.action === 'person-document') openPersonDocument(person(button.dataset.id), button.dataset.category); });
    root.querySelector('#person-search')?.addEventListener('input', (event) => { root.querySelector('#person-list').innerHTML = renderPersonnelCards(event.target.value, root.querySelector('#person-filter')?.value || personnelScope.value); }); root.querySelector('#person-filter')?.addEventListener('change', (event) => { root.querySelector('#person-list').innerHTML = renderPersonnelCards(root.querySelector('#person-search').value,event.target.value); });
    root.querySelector('[data-action="add-attendance"]')?.addEventListener('click', () => openAttendance()); root.querySelectorAll('[data-action="edit-attendance"]').forEach((button) => button.addEventListener('click', () => openAttendance(state.attendance.find((item)=>item.id===button.dataset.id)))); root.querySelector('[data-action="import-csv"]')?.addEventListener('click', () => root.querySelector('#csv-file').click()); root.querySelector('#csv-file')?.addEventListener('change', async (event) => { const file = event.target.files[0]; if (!file) return; const [head,...lines] = (await file.text()).trim().split(/\r?\n/); const fields = head.split(',').map((item)=>item.trim().toLowerCase()); let added=0,invalid=0; lines.forEach((line) => { const data = Object.fromEntries(line.split(',').map((value,index)=>[fields[index],value.trim()])); const p = state.personnel.find((item)=>item.code === data.personnel_code); if (!p || !data.date) { invalid++; return; } const duplicate = state.attendance.some((item)=>item.personId===p.id && item.date===data.date); state.attendance.push({id:uid(),personId:p.id,date:data.date,in:data.check_in || '',out:data.check_out || '',source:'csv',status:duplicate ? 'duplicate' : (data.check_in && data.check_out ? 'normal' : 'incomplete'),reason:''}); added++; }); save(); renderPage(); toast(`${fa.format(added)} ردیف وارد شد؛ ${fa.format(invalid)} ردیف نامعتبر بود.`); });
    root.querySelector('[data-action="add-leave"]')?.addEventListener('click', openLeave); root.querySelectorAll('[data-action="review-leave"]').forEach((button)=>button.addEventListener('click',()=>{ state.leaves.find((item)=>item.id===button.dataset.id).status=button.dataset.status; save(); renderPage(); toast('وضعیت درخواست ثبت شد.'); }));
    root.querySelector('[data-action="add-contract"]')?.addEventListener('click',()=>openContract()); root.querySelectorAll('[data-action="edit-contract"]').forEach((button)=>button.addEventListener('click',()=>openContract(state.contracts.find((item)=>item.id===button.dataset.id))));
    root.querySelector('[data-action="add-training"]')?.addEventListener('click',()=>openTraining()); root.querySelectorAll('[data-action="training-detail"]').forEach((button)=>button.addEventListener('click',()=>openTraining(state.trainings.find((item)=>item.id===button.dataset.id)))); root.querySelector('#training-discipline')?.addEventListener('change',(event)=>{root.querySelector('#training-table tbody').innerHTML=renderTrainingRows(event.target.value,root.querySelector('#training-level').value)}); root.querySelector('#training-level')?.addEventListener('change',(event)=>{root.querySelector('#training-table tbody').innerHTML=renderTrainingRows(root.querySelector('#training-discipline').value,event.target.value)});
    root.querySelector('[data-action="add-unit"]')?.addEventListener('click',()=>modal('واحد سازمانی جدید',field('unit','نام واحد'),(values)=>{ if (!state.units.includes(values.unit)) state.units.push(values.unit); save(); toast('واحد ثبت شد.'); })); root.querySelectorAll('[data-action="back-dashboard"]').forEach((btn)=>btn.addEventListener('click',()=>{ document.querySelectorAll('#hr-view .local-rail-link').forEach((item)=>item.classList.toggle('active', item.dataset.page === 'dashboard')); personnelScope.value = ''; selectedTimesheetMonth.value = ''; selectedTimesheetPerson.value = ''; selectedTimesheetFileId.value = ''; timesheetEditMode.value = false; currentPage.value = 'dashboard'; document.querySelector('#dhr-modal[open]')?.close(); renderPage(); })); root.querySelector('[data-action="reset-demo"]')?.addEventListener('click',()=>{ if (confirm('تمام داده‌های آزمایشی HR این مرورگر بازنشانی شود؟')) { state=seed();timesheetEditMode.value=false;save();renderPage();toast('داده‌های دمو بازنشانی شدند.'); }});
  };
  document.addEventListener('click', (event) => {
    const button = event.target.closest('#hr-view .local-rail-link[data-page]');
    if (!button || button.dataset.page === 'dashboard') return;
    event.stopImmediatePropagation();
    button.closest('.local-rail-list')?.querySelectorAll('.local-rail-link').forEach((item) => item.classList.toggle('active', item === button));
    personnelScope.value = '';
    selectedTimesheetMonth.value = '';
    selectedTimesheetPerson.value = '';
    selectedTimesheetFileId.value = '';
    timesheetEditMode.value = false;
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
  `; document.head.append(eventsStyle); const pane = view.querySelector('.module-pane') || view; pane.innerHTML = `<div class="section-hero"><h1>منابع انسانی</h1><p>مدیریت آزمایشی پرسنل، عملیات کارکرد، پرونده‌های همکاری و آموزش‌های تخصصی پروژه.</p></div><div class="dhr"></div><footer class="section-footer">نسخه دمو · داده‌ها فقط در مرورگر شما ذخیره می‌شوند.</footer>`; const rail = view.querySelector('.local-rail'); const railItems=[['dashboard','داشبورد','⌂'],['personnel','پرسنل','◌'],['operations','تایم‌شیت','◷'],['records','پرونده و توسعه','▣']]; if (rail) { const list=rail.querySelector('.local-rail-list'); if (list) list.innerHTML=railItems.map(([page,label,icon],index)=>`<button type="button" class="local-rail-link ${index === 0 ? 'active' : ''}" data-page="${page}" title="${label}"><i class="hr-rail-icon" aria-hidden="true">${icon}</i><span class="hr-rail-label">${label}</span></button>`).join(''); const persisted = localStorage.getItem('samandis.hr.rail.collapsed') === 'true'; view.classList.toggle('hr-rail-collapsed', persisted); const toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'hr-rail-toggle'; toggle.title = 'باز و بسته کردن سایدبار'; toggle.setAttribute('aria-label', 'باز و بسته کردن سایدبار'); toggle.textContent = '‹'; rail.prepend(toggle); toggle.addEventListener('click', () => { view.classList.toggle('hr-rail-collapsed'); localStorage.setItem('samandis.hr.rail.collapsed', String(view.classList.contains('hr-rail-collapsed'))); }); rail.querySelectorAll('.local-rail-link').forEach((button)=>{ button.addEventListener('click',()=>{ rail.querySelectorAll('.local-rail-link').forEach((item)=>item.classList.toggle('active',item===button)); personnelScope.value=''; currentPage.value=button.dataset.page || 'dashboard'; renderPage(); }); }); } renderPage(); };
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
      body.portal-body:has(#hr-view.is-active):not(:has(#hr-view .dhr-dashboard-four)) #hr-view.has-local-rail.is-active>.module-pane{overflow-y:auto!important}
      #hr-view .dhr-month-list{display:grid;gap:12px;padding:0 0 8px;background:transparent}
      #hr-view .dhr-month-card{display:flex;align-items:center;justify-content:flex-start;width:100%;padding:20px 22px;border:0;border-radius:18px;background:#edf1f9;color:#294c6c;font:inherit;text-align:right;box-shadow:0 8px 18px rgba(48,75,105,.08);cursor:pointer;transition:transform .18s ease,box-shadow .18s ease,background .18s ease}
      #hr-view .dhr-month-card:hover{transform:translateY(-2px);background:#e6edf8;box-shadow:0 12px 22px rgba(48,75,105,.13)}
      #hr-view .dhr-month-card b{color:#294c6c;font-size:.92rem;font-weight:800}
      #hr-view .dhr-timesheet-inner{display:grid;gap:14px}
      #hr-view .dhr-ts-note-copy{color:#5c758a;font-size:.78rem}
      #hr-view .dhr-ts-inner-upload-wrap{padding:16px}
      #hr-view .dhr-ts-dropzone{display:grid;gap:6px;width:100%;padding:26px 20px;border:1.8px dashed #acc1da;border-radius:14px;background:#f5f8fd;color:#2d5274;text-align:center;font:inherit;cursor:pointer;transition:background .16s ease,border-color .16s ease}
      #hr-view .dhr-ts-dropzone:hover,#hr-view .dhr-ts-dropzone.is-dragover{background:#e9f1fb;border-color:#2c5678}
      #hr-view .dhr-ts-dropzone b{font-size:.86rem;color:#21486b}
      #hr-view .dhr-ts-dropzone small{font-size:.73rem;color:#627c95}
      #hr-view .dhr-ts-preview-box{border-top:1px solid #e8eff3}
      #hr-view .dhr-ts-table-scroll{overflow-x:auto;max-height:420px}
      #hr-view tr.is-active-file{background:#f3f7fc}
      #hr-view .dhr-ts-person-card{cursor:pointer;transition:border-color .16s ease,background .16s ease}
      #hr-view .dhr-ts-person-card:hover{border-color:#bfd2e2;background:#f9fcff}
      #hr-view .module-pane:has(.dhr-timesheet-page)>.section-hero{display:none!important}
      #hr-view .dhr.dhr-timesheet-page{padding-top:24px}
      #hr-view .dhr .dhr-ts-clean-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 18px;padding:0 0 13px;border-bottom:1px solid #d8d9d4}
      #hr-view .dhr-ts-clean-head h2{font-size:1.18rem;line-height:1.5;color:#1d496b;font-weight:800}
      #hr-view .dhr-ts-clean-head .dhr-back-btn{white-space:nowrap;font-size:.76rem;padding:7px 11px}
      @media(max-width:620px){#hr-view .dhr.dhr-timesheet-page{padding-top:16px}#hr-view .dhr-ts-clean-head h2{font-size:1rem}}
      #hr-view .module-pane:has(.dhr-timesheet-inner)>.section-hero{display:none!important}
      #hr-view .dhr:has(.dhr-timesheet-inner)>.dhr-top{display:none!important}
      #hr-view .dhr:has(.dhr-timesheet-inner){padding:14px 20px 20px}
      #hr-view .dhr-ts-mini-bar,#hr-view .dhr-ts-month-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;width:100%;margin:0 auto;padding:7px 11px;box-sizing:border-box;border:1px solid #dfe7ef;border-radius:11px;background:rgba(255,255,255,.9)}
      #hr-view .dhr-ts-mini-bar{max-width:210mm}
      #hr-view .dhr-ts-month-bar.is-dragover{border-color:#2c5678;background:#eef5fd}
      #hr-view .dhr-ts-file-chip{display:inline-flex;align-items:center;gap:5px;max-width:210px;padding:2px 8px;border:1px solid #d4e2ec;border-radius:99px;background:#f7fafc;color:#2b5170;font-size:.69rem}
      #hr-view .dhr-ts-file-chip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      #hr-view .dhr-ts-file-chip button{border:0;padding:0 2px;background:transparent;color:#9b4545;font-size:.82rem;line-height:1;cursor:pointer}
      #hr-view .dhr-ts-people-panel{border-radius:14px}
      #hr-view .dhr-ts-compact-list{gap:7px;padding:10px}
      #hr-view .dhr-ts-compact-list .dhr-person-card{grid-template-columns:minmax(180px,1fr) auto auto;padding:9px 13px;border-radius:11px;gap:12px}
      #hr-view .dhr-ts-compact-list .dhr-person-avatar{width:31px;height:31px;border-radius:9px;font-size:.73rem}
      #hr-view .dhr-ts-compact-list .dhr-person-name b{font-size:.79rem}
      #hr-view .dhr-ts-compact-list .dhr-person-name small{margin-top:2px;font-size:.67rem}
      #hr-view .dhr-ts-mini-right{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:.74rem;color:#5a738a}
      #hr-view .dhr-ts-mini-right b{color:#1d496b;font-size:.8rem}
      #hr-view .dhr-ts-mini-right em{font-style:normal;padding:2px 8px;border-radius:99px;background:#eef4f8;color:#355873;font-size:.69rem;font-weight:700}
      #hr-view .dhr-ts-mini-actions{display:flex;align-items:center;gap:6px}
      #hr-view .dhr-ts-mini-btn{border:1px solid #d5e2ec;border-radius:8px;padding:5px 11px;background:#f7fafc;color:#1d496b;font:inherit;font-size:.72rem;font-weight:700;cursor:pointer;transition:background .14s ease,border-color .14s ease}
      #hr-view .dhr-ts-mini-btn:hover{background:#ebf2f7;border-color:#b8cedf}
      #hr-view .dhr-ts-mini-btn.is-primary,#hr-view .dhr-ts-mini-btn.is-active{border-color:#1d496b;background:#1d496b;color:#fff}
      #hr-view .dhr-ts-mini-btn.is-primary:hover,#hr-view .dhr-ts-mini-btn.is-active:hover{background:#163a56}
      #hr-view .dhr-people-shell{display:grid;gap:14px}
      #hr-view .dhr-people-topbar{border-radius:16px;box-shadow:0 6px 16px rgba(48,75,105,.06)}
      #hr-view .dhr-people-topbar .dhr-toolbar{padding:10px 14px}
      #hr-view .dhr-people-cards{display:grid;gap:12px;padding:0 0 8px;background:transparent}
      #hr-view .dhr-people-cards .dhr-person-card{border:0;border-radius:18px;padding:15px 18px;background:#edf1f9;color:#294c6c;box-shadow:0 8px 18px rgba(48,75,105,.08);transition:transform .18s ease,box-shadow .18s ease,background .18s ease}
      #hr-view .dhr-people-cards .dhr-person-card:hover{transform:translateY(-2px);background:#e6edf8;box-shadow:0 12px 22px rgba(48,75,105,.13)}
      #hr-view .dhr-people-cards .dhr-person-avatar{background:rgba(255,255,255,.82);color:#275574}
      #hr-view .dhr-people-cards .dhr-person-doc-actions{gap:8px}
      #hr-view .dhr-people-cards .dhr-document-links{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap}
      #hr-view .dhr-people-cards .dhr-person-doc-actions button{border:0;border-radius:10px;padding:7px 11px;background:rgba(255,255,255,.82);color:#285474;box-shadow:0 2px 6px rgba(48,75,105,.05)}
      #hr-view .dhr-people-cards .dhr-person-doc-actions button:hover{background:#fff}
      @font-face{font-family:'B Nazanin';src:local('B Nazanin'),local('BNazanin'),local('B-Nazanin'),local('Nazanin');font-display:swap}
      #hr-view .dhr-a4-stage{display:flex;justify-content:flex-start;padding:8px 4px 18px;overflow-x:auto}
      @media(min-width:1180px){#hr-view .dhr-a4-stage{justify-content:center}}
      #hr-view .dhr-a4-sheet{flex:0 0 auto;width:210mm;min-width:210mm;min-height:297mm;padding:8mm 7mm;box-sizing:border-box;border:1px solid #d5dfe8;border-radius:4px;background:#fff;color:#111d2b;box-shadow:0 14px 36px rgba(17,34,58,.15);display:flex;flex-direction:column;gap:8px;direction:rtl}
      #hr-view .dhr-a4-sheet,#hr-view .dhr-a4-sheet *{font-family:'B Nazanin','BNazanin','B-Nazanin','Nazanin','Tahoma','Ravi',sans-serif!important}
      #hr-view .dhr-a4-header{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;padding-bottom:8px;border-bottom:2px solid #1d496b}
      #hr-view .dhr-a4-org-title{text-align:right;align-self:start;color:#274663;font-size:.88rem;font-weight:700}
      #hr-view .dhr-a4-title-center{text-align:center}
      #hr-view .dhr-a4-title-center h1{margin:0;color:#143652;font-size:1.35rem;font-weight:800;line-height:1.45}
      #hr-view .dhr-a4-person-sub{margin-top:2px;color:#1d496b;font-size:1.05rem;font-weight:700}
      #hr-view .dhr-a4-logo-wrap{display:flex;justify-content:flex-end;align-items:center}
      #hr-view .dhr-a4-logo{width:46px;height:46px;object-fit:contain}
      #hr-view .dhr-a4-table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:.78rem}
      #hr-view .dhr-a4-table th,#hr-view .dhr-a4-table td{border:1px solid #9ab0c2;padding:2.5px 3px;text-align:center;line-height:1.3;height:21px;box-sizing:border-box;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      #hr-view .dhr-a4-table thead th{background:#edf3f8;color:#143652;font-weight:800;font-size:.73rem;white-space:normal;line-height:1.15}
      #hr-view .dhr-a4-table tbody tr.is-holiday{background:#fff3f3}
      #hr-view .dhr-a4-table td.dhr-day-holiday{color:#c62828;font-weight:800}
      #hr-view .dhr-a4-table td.dhr-day-normal{color:#2f4e68}
      #hr-view .dhr-a4-table td.dhr-a4-late{color:#9b5b15;font-size:.75rem}
      #hr-view .dhr-a4-table td.dhr-a4-over{color:#1d6b4b;font-weight:700;font-size:.75rem}
      #hr-view .dhr-a4-table td.dhr-a4-hn{color:#5b3a82;font-weight:700;font-size:.75rem}
      #hr-view .dhr-a4-table td.dhr-a4-leave{color:#8c3b3b;font-weight:700;font-size:.75rem}
      #hr-view .dhr-a4-table td.dhr-a4-note-cell{text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      #hr-view .dhr-a4-table tfoot td{background:#eef4f9;color:#143652;font-size:.79rem;padding:5px 6px}
      #hr-view .dhr-a4-stage.is-hidden-on-screen{display:none}
      #hr-view .dhr-ts-mini-bar.is-wide{max-width:none}
      #hr-view .dhr-ts-mini-btn.is-danger{border-color:#e9c3c1;background:#fff4f4;color:#a63f3b}
      #hr-view .dhr-ts-edit-panel{border-radius:14px}
      #hr-view .dhr-ts-edit-scroll{overflow:auto;max-height:calc(100vh - 185px)}
      #hr-view .dhr-ts-edit-table{min-width:860px}
      #hr-view .dhr-ts-edit-table thead th{position:sticky;top:0;z-index:2;background:#f4f8fb;font-size:.7rem;white-space:nowrap;padding:8px 5px}
      #hr-view .dhr-ts-edit-table td{padding:5px 4px;font-size:.72rem;text-align:center;vertical-align:middle}
      #hr-view .dhr-ts-edit-table tr.is-holiday{background:#fff6f6}
      #hr-view .dhr-ts-edit-table tr.is-issue{background:#fff1f1;box-shadow:inset 3px 0 0 #d32f2f,inset -3px 0 0 #d32f2f}
      #hr-view .dhr-ts-cell-input.is-cell-issue{border:2px solid #d32f2f!important;background:#fff8f8;color:#9b1c1c;font-weight:700}
      #hr-view .dhr-ts-row-warn{display:inline-grid;place-items:center;width:15px;height:15px;margin-right:3px;border-radius:50%;background:#d32f2f;color:#fff;font-size:.65rem;font-weight:900;vertical-align:middle}
      #hr-view .dhr-ts-issue-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border:1px solid #efb3b3;border-radius:99px;background:#fff0f0;color:#b71c1c;font:inherit;font-size:.7rem;font-weight:800;cursor:pointer}
      #hr-view .dhr-ts-issue-pill.is-clear{border-color:#b7dfc8;background:#eef8f2;color:#1d6b43}
      #hr-view .dhr-ts-person-card.is-has-issue{border-color:#f0b6b6;background:#fffafa}
      #hr-view .dhr-ts-day-pill{width:54px;padding:4px 6px;border:1px solid #d5e2ec;border-radius:7px;background:#f4f8fb;color:#274c6b;font:inherit;font-size:.7rem;font-weight:700;cursor:pointer}
      #hr-view .dhr-ts-day-pill.is-holiday{border-color:#eab8b8;background:#ffefef;color:#c62828}
      #hr-view .dhr-ts-cell-input{width:100%;min-width:0;box-sizing:border-box;border:1px solid #dfe8ef;border-radius:7px;padding:4px 6px;background:#fff;color:#1b3854;font:inherit;font-size:.71rem;text-align:center}
      #hr-view .dhr-ts-cell-input:focus{outline:0;border-color:#315d7e;background:#fbfdff}
      #hr-view .dhr-ts-cell-input[data-ts-field="note"]{text-align:right}
      #hr-view .dhr-a4-signatures{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:auto;padding-top:10px}
      #hr-view .dhr-a4-signatures>div{display:grid;gap:22px;padding:7px 10px;border:1px dashed #9fb2c2;border-radius:4px;text-align:center;font-size:.72rem;color:#334e66;font-weight:700}
      #hr-view .dhr-a4-signatures i{display:block;border-bottom:1px solid #bfd0dd;height:1px}
      #hr-view .dhr-ts-mini-btn.is-payroll{border-color:#d6a839;background:#fff9e8;color:#7a5508}
      #hr-view .dhr-ts-mini-btn.is-payroll:hover{background:#fff2cc}
      #hr-view .dhr-payroll-stage{display:grid;gap:12px}
      #hr-view .dhr-payroll-sheet{display:grid;gap:10px;padding:16px 18px;border:1px solid #dbe5ee;border-radius:14px;background:#fff;box-shadow:0 8px 24px #112a400a;font-family:'B Nazanin','BNazanin','Vazirmatn',Tahoma,sans-serif}
      #hr-view .dhr-payroll-header h1{font-size:1.05rem}
      #hr-view .dhr-payroll-screen-wrap{overflow:visible;border:1px solid #c9d7e3;border-radius:10px}
      #hr-view .dhr-payroll-table{width:100%;border-collapse:collapse;font-size:.73rem;background:#fff}
      #hr-view .dhr-payroll-table.is-fit{table-layout:auto;width:100%;min-width:0}
      #hr-view .dhr-payroll-table th,#hr-view .dhr-payroll-table td{border:1px solid #cfdce6;padding:4px 3px;text-align:center;vertical-align:middle}
      #hr-view .dhr-payroll-table thead th{background:#f4f8fb;color:#22415c;font-size:.69rem;font-weight:800;padding:6px 4px;white-space:nowrap}
      #hr-view .dhr-payroll-table tbody tr:hover td{background:#f8fbff}
      #hr-view .dhr-pr-name-ro{font-weight:800;color:#1d496b;font-size:.74rem;text-align:right!important;padding:4px 7px!important;white-space:nowrap}
      #hr-view .dhr-pr-del-row{margin-right:2px;border:0;background:transparent;color:#c2524c;font-size:.82rem;line-height:1;padding:0 2px;opacity:.55}
      #hr-view .dhr-pr-del-row:hover{opacity:1}
      #hr-view .dhr-pr-cell{position:relative;min-width:0}
      #hr-view .dhr-pr-cell.is-highlight .dhr-pr-input{background:#fffdf3;border-color:#e8d399;font-weight:700}
      #hr-view .dhr-pr-input{width:100%;min-width:0;box-sizing:border-box;border:1px solid #dce6ee;border-radius:6px;padding:3px 3px;background:#fff;color:#173550;font-family:inherit;font-size:.72rem;text-align:center}
      #hr-view .dhr-pr-input.is-text{text-align:right;font-family:'Vazirmatn',Tahoma,sans-serif;font-size:.69rem;padding:3px 5px}
      #hr-view .dhr-pr-input:focus{outline:0;border-color:#265b80;background:#f4f9fd}
      #hr-view .dhr-pr-calc{background:#fbfdff;color:#1c3d59;font-weight:700;padding:4px 4px!important;white-space:nowrap}
      #hr-view .dhr-pr-calc.is-gross{background:#eef8f2;color:#17603c;font-weight:900}
      #hr-view .dhr-pr-calc.is-ded{background:#fff8f8;color:#9d3733}
      #hr-view .dhr-pr-calc.is-ded-total{background:#fff1ef;color:#922a26;font-weight:900}
      #hr-view .dhr-pr-calc.is-net{background:#eaf2f9;color:#113958;font-weight:900}
      #hr-view .dhr-payroll-table tfoot td{background:#e9f1f7;color:#143652;font-weight:900;font-size:.74rem;padding:6px 4px;white-space:nowrap}
      #hr-view .dhr-payroll-table tfoot td.is-gross{background:#dff1e6;color:#155334}
      #hr-view .dhr-payroll-table tfoot td.is-ded-total{background:#fbe3e0;color:#822420}
      #hr-view .dhr-payroll-table tfoot td.is-net{background:#d8e7f4;color:#0e304c}
      #hr-view .dhr-payroll-print-only{display:none}
      #hr-view .dhr-payroll-signatures{display:none}
      #dhr-modal.dhr-modal-unified:has(.dhr-pf-dossier){width:min(1140px,calc(100vw - 40px))!important;height:min(860px,calc(100vh - 28px))!important;max-height:calc(100vh - 28px)!important}
      #dhr-modal .dhr-pf-dossier{display:grid;gap:10px}
      #dhr-modal .dhr-pf-hero{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border:1px solid #dbe5ee;border-radius:12px;background:linear-gradient(135deg,#f6fafe,#eef4f9)}
      #dhr-modal .dhr-pf-hero-right{display:flex;align-items:center;gap:10px;min-width:0}
      #dhr-modal .dhr-pf-avatar{display:grid;place-items:center;flex:0 0 auto;width:38px;height:38px;border-radius:12px;background:#1d496b;color:#fff;font-size:.88rem;font-weight:900}
      #dhr-modal .dhr-pf-hero h4{margin:0;color:#173b55;font-size:.92rem}
      #dhr-modal .dhr-pf-hero p{margin:2px 0 0;color:#5c7489;font-size:.72rem}
      #dhr-modal .dhr-pf-hero-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
      #dhr-modal .dhr-pf-section{border:1px solid #e1eaf0;border-radius:12px;background:#fff;overflow:hidden}
      #dhr-modal .dhr-pf-section>header{display:flex;align-items:center;gap:7px;padding:7px 12px;border-bottom:1px solid #e8eff3;background:#f8fafc}
      #dhr-modal .dhr-pf-section>header span{display:grid;place-items:center;width:19px;height:19px;border-radius:6px;background:#1d496b;color:#fff;font-size:.66rem;font-weight:900}
      #dhr-modal .dhr-pf-section>header h5{margin:0;color:#1d496b;font-size:.78rem;font-weight:800}
      #dhr-modal .dhr-pf-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;padding:10px 12px}
      #dhr-modal .dhr-pf-item{display:grid;gap:2px;padding:6px 8px;border:1px solid #e9f0f5;border-radius:8px;background:#fbfdfe}
      #dhr-modal .dhr-pf-item.is-full{grid-column:1/-1}
      #dhr-modal .dhr-pf-item.is-accent{border-color:#d8e7f4;background:#f3f8fc}
      #dhr-modal .dhr-pf-item span{color:#71859a;font-size:.64rem;font-weight:700}
      #dhr-modal .dhr-pf-item b{color:#173b55;font-size:.74rem;font-weight:800;line-height:1.45;word-break:break-word}
      #dhr-modal .dhr-pf-actions{display:flex;gap:8px;justify-content:flex-start;padding-top:2px}
      #dhr-modal .dhr-field input:disabled,#dhr-modal .dhr-field select:disabled{background:#f3f6f9;color:#6c8093;cursor:not-allowed;opacity:.85}
      @media(max-width:920px){#dhr-modal .dhr-pf-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#dhr-modal .dhr-pf-hero{flex-direction:column;align-items:flex-start}}
      @media(max-width:480px){#dhr-modal .dhr-pf-grid{grid-template-columns:1fr}}
      @page{size:A4 portrait;margin:6mm}
      @media print{
        body.dhr-print-landscape #portal-home,
        body.dhr-print-landscape .portal-header,
        body.dhr-print-landscape .top-navigation,
        body.dhr-print-landscape .sidebar-nav,
        body.dhr-print-landscape #hr-view>.local-rail,
        body.dhr-print-landscape #hr-view>.module-pane>.section-hero,
        body.dhr-print-landscape #hr-view>.module-pane>.section-footer,
        body.dhr-print-landscape #hr-view .dhr-top,
        body.dhr-print-landscape #hr-view .dhr-no-print,
        body.dhr-print-landscape .dhr-toast{display:none!important}
        body.dhr-print-landscape{margin:0!important;padding:0!important;background:#fff!important}
        body.dhr-print-landscape #hr-view,
        body.dhr-print-landscape #hr-view>.module-pane,
        body.dhr-print-landscape #hr-view .dhr{position:static!important;width:100%!important;max-width:none!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:#fff!important;box-shadow:none!important;overflow:visible!important}
        body.dhr-print-landscape #hr-view .dhr-payroll-sheet{padding:2mm!important;border:0!important;box-shadow:none!important;gap:4px!important}
        body.dhr-print-landscape #hr-view .dhr-payroll-print-only{display:block!important}
        body.dhr-print-landscape #hr-view .dhr-payroll-table.is-print-full{width:100%!important;font-size:6.5pt!important}
        body.dhr-print-landscape #hr-view .dhr-payroll-table.is-print-full th,
        body.dhr-print-landscape #hr-view .dhr-payroll-table.is-print-full td{padding:2px 2px!important;white-space:normal!important}
        body.dhr-print-landscape #hr-view .dhr-payroll-signatures{display:grid!important;padding-top:6px!important}
        body.dhr-print-landscape #hr-view .dhr-payroll-signatures>div{gap:14px!important;padding:4px 6px!important;font-size:7pt!important}
        body:has(#hr-view.is-active .dhr-a4-sheet) #portal-home,
        body:has(#hr-view.is-active .dhr-a4-sheet) .portal-header,
        body:has(#hr-view.is-active .dhr-a4-sheet) .top-navigation,
        body:has(#hr-view.is-active .dhr-a4-sheet) .sidebar-nav,
        body:has(#hr-view.is-active .dhr-a4-sheet) #hr-view>.local-rail,
        body:has(#hr-view.is-active .dhr-a4-sheet) #hr-view>.module-pane>.section-hero,
        body:has(#hr-view.is-active .dhr-a4-sheet) #hr-view>.module-pane>.section-footer,
        body:has(#hr-view.is-active .dhr-a4-sheet) #hr-view .dhr-top,
        body:has(#hr-view.is-active .dhr-a4-sheet) #hr-view .dhr-no-print,
        body:has(#hr-view.is-active .dhr-a4-sheet) .dhr-toast{display:none!important}
        body:has(#hr-view.is-active .dhr-a4-sheet){margin:0!important;padding:0!important;background:#fff!important}
        body:has(#hr-view.is-active .dhr-a4-sheet) #hr-view,
        body:has(#hr-view.is-active .dhr-a4-sheet) #hr-view>.module-pane,
        body:has(#hr-view.is-active .dhr-a4-sheet) #hr-view .dhr{position:static!important;width:100%!important;max-width:none!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:#fff!important;box-shadow:none!important;overflow:visible!important}
        #hr-view .dhr-a4-stage{display:block!important;padding:0!important;overflow:visible!important}
        #hr-view .dhr-a4-sheet{width:100%!important;min-width:0!important;min-height:0!important;padding:3mm 4mm!important;margin:0!important;border:0!important;box-shadow:none!important;gap:5px!important}
        #hr-view .dhr-a4-table{font-size:9.5pt!important}
        #hr-view .dhr-a4-table th,#hr-view .dhr-a4-table td{padding:2px 2px!important;height:17px!important}
        #hr-view .dhr-a4-signatures>div{gap:16px!important;padding:5px 8px!important}
      }
      @media(max-width:820px){#dhr-modal.dhr-modal-unified,body:has(#hr-view.hr-rail-collapsed) #dhr-modal.dhr-modal-unified{top:0;right:0;bottom:0;left:0;width:calc(100vw - 24px);height:min(560px,calc(100vh - 24px))}}
      @media(max-width:640px){#dhr-modal .dhr-hist-summary{grid-template-columns:1fr}}
    `;
    document.head.append(style);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject); else inject();
})();
