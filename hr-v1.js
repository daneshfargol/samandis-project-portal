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
    @media(max-width:980px){.hr-overview,.hr-bottom{grid-template-columns:1fr}.hr-module-grid{grid-template-columns:repeat(2,1fr)}.module-list{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
    @media(max-width:620px){#hr-view .section-hero{padding:28px 22px;border-radius:20px}.hr-kpis{grid-template-columns:1fr}.hr-module-grid{grid-template-columns:1fr}.module-list{grid-template-columns:1fr!important}.hr-card-head{padding:18px}.hr-roster th,.hr-roster td{padding-right:14px;padding-left:14px}}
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
    const home = document.querySelector('#portal-home');
    home?.querySelectorAll('.portal-hero,.portal-main').forEach((item) => { item.hidden = true; });
    home?.classList.add('module-active');
    document.querySelectorAll('.section-space').forEach((view) => view.classList.toggle('is-active', view.id === 'hr-view'));
    history.replaceState(null, '', '#hr');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeHr = () => {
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
    style.textContent = css;
    document.head.append(style);

    const section = document.createElement('section');
    section.className = 'section-space';
    section.id = 'hr-view';
    section.innerHTML = `
      <header class="section-top"><button class="section-back" type="button">بازگشت به نمای کلی</button><span>منابع انسانی / پروژه دارایی تهران</span></header>
      <div class="section-hero">
        <div class="hr-eyebrow">منابع انسانی</div>
        <h1>سرمایه انسانی و عملیات کارگاهی</h1>
        <p class="hr-hero-copy">یک مرجع منظم برای مدیریت نیروهای پروژه، تردد، کارکرد، پرونده‌های پرسنلی و کنترل صلاحیت‌های شغلی.</p>
        <div class="hr-hero-note">تیم‌های کارگاهی، دفتر مرکزی و نیروهای پیمانکار در یک نمای عملیاتی</div>
      </div>
      <div class="hr-overview">
        <section class="hr-card"><div class="hr-card-head"><div><h2>وضعیت امروز کارگاه</h2><p>نمای لحظه‌ای حضور و وضعیت نیروهای ثبت‌شده</p></div><span class="hr-date">امروز · ۱۴ آذر ۱۴۰۵</span></div><div class="hr-kpis"><div class="hr-kpi success"><strong>۴۲</strong><span>حاضر در پروژه</span></div><div class="hr-kpi"><strong>۳</strong><span>مأموریت یا مرخصی</span></div><div class="hr-kpi warning"><strong>۲</strong><span>مغایرت تردد برای بررسی</span></div></div></section>
        <aside class="hr-card"><div class="hr-card-head"><div><h2>اقدامات منابع انسانی</h2><p>موارد نیازمند پیگیری</p></div></div><ul class="hr-action-list"><li><span class="hr-action-dot"></span><div><strong>تکمیل پرونده سه نیروی پیمانکار جزء</strong><small>پیش از شروع شیفت هفته آینده</small></div></li><li><span class="hr-action-dot"></span><div><strong>بازبینی کارکرد آبان‌ماه</strong><small>ارسال برای واحد مالی تا پایان هفته</small></div></li><li><span class="hr-action-dot"></span><div><strong>تمدید گواهی ایمنی کار در ارتفاع</strong><small>یک گواهی تا ۱۰ روز آینده منقضی می‌شود</small></div></li></ul></aside>
      </div>
      <div class="hr-module-grid">${HR_MODULES.map(([title, description, no]) => `<button class="hr-module" type="button" data-hr-module="${title}"><span class="hr-module-number">${no}</span><h3>${title}</h3><p>${description}</p></button>`).join('')}</div>
      <div class="hr-bottom">
        <section class="hr-card"><div class="hr-card-head"><div><h2>فهرست عملیاتی امروز</h2><p>نمونه‌ای از نیروهای پروژه برای پایش وضعیت روزانه</p></div><span class="hr-date">۴۷ پرونده فعال</span></div><div class="hr-table-wrap"><table class="hr-roster"><thead><tr><th>نام و نام خانوادگی</th><th>واحد / نقش</th><th>وضعیت امروز</th><th>آخرین ثبت</th></tr></thead><tbody><tr><td class="hr-person">فرگل دانش</td><td>کنترل پروژه</td><td><span class="hr-pill present">حاضر</span></td><td>۰۷:۴۸</td></tr><tr><td class="hr-person">احسان شاهین‌زاده</td><td>مدیریت پروژه</td><td><span class="hr-pill present">حاضر</span></td><td>۰۸:۰۲</td></tr><tr><td class="hr-person">مهندس ابراهیم طاهری</td><td>دفتر فنی</td><td><span class="hr-pill mission">مأموریت</span></td><td>ثبت اداری</td></tr><tr><td class="hr-person">شهروز برومندکیا</td><td>عملیات اجرایی</td><td><span class="hr-pill pending">در انتظار ثبت</span></td><td>—</td></tr></tbody></table></div></section>
        <aside class="hr-card"><div class="hr-card-head"><div><h2>مدارک و صلاحیت‌ها</h2><p>کنترل‌های ضروری پیش از ادامه فعالیت</p></div></div><div class="hr-compliance"><div class="hr-compliance-item"><div><strong>بیمه و قرارداد نیروهای فعال</strong><span>۴۵ پرونده کامل از ۴۷ پرونده</span></div><b class="hr-status review">۲ مورد پیگیری</b></div><div class="hr-compliance-item"><div><strong>گواهی‌های ایمنی و تخصصی</strong><span>پایش اعتبار دوره‌ای مدارک</span></div><b class="hr-status review">۱ مورد تمدید</b></div><div class="hr-compliance-item"><div><strong>آموزش بدو ورود</strong><span>کامل برای تمام نیروهای تازه‌وارد</span></div><b class="hr-status ok">تکمیل</b></div></div></aside>
      </div>
      <footer class="section-footer">سمندیس · منابع انسانی پروژه دارایی تهران</footer>`;

    document.querySelector('#control-view')?.before(section);

    const sidebar = document.querySelector('.sidebar-nav');
    const topNav = document.querySelector('[data-sidebar="control"]')?.parentElement;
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
