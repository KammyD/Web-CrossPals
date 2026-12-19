/* CrossPals SitePilot tracker 1.1.0 | 无依赖，面向公共内容页面
 * 维护源：astro-site-manager/cms-core/sitepilot/tracker-src/（CMS 单一来源，按版本分发到站点 public/assets）
 * 与 1.0.0 的差异（站点主明确要求富采集，去掉刻意最小化）：
 *   1. 页面上下文富化：query（查询串）、title（页面标题）、ref（完整来源 URL）、
 *      lang/tz（浏览器语言/时区）、屏幕与视口尺寸、devicePixelRatio —— 仍只针对公开页面。
 *   2. 来源解析富化：搜索引擎来源自动解析自然搜索词（baidu wd / google q / bing q /
 *      duckduckgo q / yahoo p / sogou query / so.com q / sm.cn q）→ attribution.searchQuery。
 *   3. 点击富化：外链 href 与按钮文案（data.text，截断 120 字符）。
 *   4. 保留 1.0.0 全部行为：dwell 按可见时长结算、A 方案默认同意由组件侧控制、
 *      demo 通道仅限双端 127.0.0.1。结构重建仍在采集端 clean() 做，浏览器字段只是候选。
 */
(() => {
  'use strict';
  try {
    const cfg = document.currentScript?.dataset;
    if (!cfg || window.ASMTrack || window.top !== window || cfg.consent !== 'opt_in') return;
    const siteId = cfg.site || '';
    if (!/^[a-z0-9][a-z0-9_-]{0,62}$/.test(siteId)) return;
    const endpoint = new URL(cfg.endpoint);
    // 本地测试通道：双端 127.0.0.1 且同源，组件显式声明 demo。生产永远走不到这里。
    const demo = cfg.demo === 'true' && location.hostname === '127.0.0.1' &&
      endpoint.hostname === '127.0.0.1' && endpoint.origin === location.origin;
    if (!demo && (cfg.origin !== location.origin)) return;
    if (!demo && (location.protocol !== 'https:' || endpoint.protocol !== 'https:' ||
      [location.hostname, endpoint.hostname].some(h => /(^|\.)(localhost|example\.(com|net|org)|pages\.dev|test|invalid|127\.0\.0\.1)$/.test(h)))) return;
    if (endpoint.pathname !== '/' || endpoint.search || endpoint.hash || endpoint.username || endpoint.password) return;
    const url = endpoint.origin + '/api/track/collect';
    const enabled = new Set((cfg.events || '').split(','));
    const goals = new Set((cfg.goals || '').split(','));
    const knownGoals = ['quote_click', 'whatsapp_click', 'email_click', 'catalog_download',
      'affiliate_click', 'subscribe_click', 'phone_click'];
    if (!enabled.has('pageview') || !window.crypto?.randomUUID) return;

    const ns = 'asm:v1:' + siteId;
    const uid = () => crypto.randomUUID();
    const token = value => typeof value === 'string' && /^[\p{L}\p{N}_.-]{1,64}$/u.test(value)
      && !/\d{7,}/.test(value) ? value : '';
    // 只保留公开页面路径。对包含个人标识的路由，应在布局传 data-asm-path 白名单模板。
    const pathOnly = value => {
      const s = value.split(/[?#]/)[0];
      if (!s.startsWith('/') || s.length > 240) return '/_other';
      return s.split('/').map(x => {
        if (!x) return '';
        try { return token(decodeURIComponent(x)) || '_redacted'; } catch { return '_redacted'; }
      }).join('/');
    };
    const safe = fn => (...args) => { try { return fn(...args); } catch { /* 统计不能阻塞业务 */ } };
    const read = safe(() => JSON.parse(localStorage.getItem(ns)));
    const write = safe(v => localStorage.setItem(ns, JSON.stringify(v)));
    const remove = safe(() => localStorage.removeItem(ns));
    const valid = id => typeof id === 'string' && /^[a-f0-9-]{36}$/.test(id);
    let active = false, state, view, pending = [], timer, epoch = 0;
    let starts = new Set(), maxDepth = 0, lastBody, lastPath, scrollWait;
    // 可见停留：只累计页面可见时段，按 pageViewId 关联
    let dwellMark = null, dwellMs = 0;
    const ttl = 30 * 60 * 1000;
    const keepVisitor = 90 * 86400000;

    function source(path, allowReferrer) {
      const q = new URLSearchParams(location.search);
      const utm = key => token(q.get('utm_' + key));
      let host = '', refUrl = null;
      try {
        const ref = new URL(document.referrer);
        if (allowReferrer && ref.origin !== location.origin && /^https?:$/.test(ref.protocol)) {
          host = ref.hostname.replace(/^www\./, '').slice(0, 120);
          refUrl = ref;
        }
      } catch { /* 无来源 */ }
      const engine = /(^|\.)(google\.[a-z.]+|bing\.com|baidu\.com|duckduckgo\.com|yahoo\.com|sogou\.com|so\.com|sm\.cn)$/.exec(host)?.[2] || '';
      const social = /(^|\.)(linkedin\.com|facebook\.com|instagram\.com|tiktok\.com|x\.com|t\.co|youtube\.com)$/.test(host);
      const medium = utm('medium');
      const type = /^(cpc|ppc|paid|paid_social)$/i.test(medium) ? 'paid'
        : /^(social|social_media)$/i.test(medium) ? 'social'
        : engine ? 'search' : social ? 'social' : host || utm('source') ? 'referral' : 'direct';
      // 自然搜索词：搜索引擎来源页的查询参数（业界通行做法，Google 2011 后常加密——有则取，无则空）
      let searchQuery = '';
      if (engine && refUrl) {
        const sp = refUrl.searchParams;
        searchQuery = (sp.get('q') || sp.get('wd') || sp.get('word') || sp.get('p') ||
          sp.get('query') || '').slice(0, 128);
      }
      return { source: utm('source') || engine || host || 'direct', medium: medium || type,
        campaign: utm('campaign'), term: utm('term'), content: utm('content'),
        referrerDomain: host, referrerType: type, searchEngine: engine, searchQuery, landingPath: path };
    }
    function session(path, firstDocument) {
      const now = Date.now();
      const cached = read();
      const prev = state && (!cached || state.last > cached.last) ? state : cached;
      const sameVisitor = valid(prev?.vid) && now >= prev.created && now - prev.created < keepVisitor;
      const sameSession = sameVisitor && valid(prev.sid) && now >= prev.last && now - prev.last < ttl;
      state = {vid: sameVisitor ? prev.vid : uid(), created: sameVisitor ? prev.created : now,
        sid: sameSession ? prev.sid : uid(), last: now,
        attribution: sameSession ? prev.attribution : source(path, firstDocument)};
      write(state);
    }

    // 富采集：请求附页面公开上下文（查询串/标题/来源/设备），不含 Cookie 或站点密钥。短暂故障只重试一次，eventId 不变。
    function send(batch, generation, retry) {
      if (!active || generation !== epoch || !batch.length) return;
      const again = () => {
        if (!retry && generation === epoch && active && document.visibilityState !== 'hidden')
          setTimeout(safe(() => send(batch, generation, true)), 1400);
      };
      fetch(url, {method:'POST', credentials:'omit', referrerPolicy:'no-referrer',
        redirect:'error', headers:{'Content-Type':'application/json'}, keepalive:true,
        body:JSON.stringify({siteId, events:batch})})
        .then(r => { if (r.status >= 500) again(); }).catch(again);
    }
    function flush() {
      clearTimeout(timer); timer = null;
      if (pending.length) send(pending.splice(0), epoch, false);
    }
    function queue(type, data) {
      const eventId = uid();
      pending.push({ts:Date.now(), type, eventId, pageViewId:view.id, sdkVersion:'1.1.0',
        visitorId:state.vid, sessionId:state.sid, page:view.page, attribution:state.attribution,
        data:{...data, eventId, pageViewId:view.id, sdkVersion:'1.1.0'}});
      // data 中的三个字段使旧 CMS 裁剪事件顶层字段后仍保留去重信息。
      if (pending.length >= 6 || type === 'click' || type === 'dwell') flush();
      else if (!timer) timer = setTimeout(safe(flush), 650);
    }

    // ── 可见停留（dwell）────────────────────────────────────────
    // 每秒结算一次可见时段；不可见时段不计。一个 pageViewId 只结算一条 dwell。
    function dwellTick() {
      if (!view) return;
      const now = Date.now();
      if (document.visibilityState === 'visible' && dwellMark != null) {
        dwellMs += Math.min(now - dwellMark, 10000); // 单次补偿上限，防挂起后暴涨
      }
      dwellMark = now;
    }
    function flushDwell() {
      dwellTick();
      if (!view || dwellMs < 1000) { dwellMs = 0; return; }
      const ms = Math.min(dwellMs, 3600000);
      dwellMs = 0;
      queue('dwell', {ms});
    }
    setInterval(safe(dwellTick), 1000);

    // 页面公开上下文：每页快照一次，随该页所有事件上报。
    function pageContext() {
      return {
        query: (location.search || '').replace(/^\?/, '').slice(0, 512),
        title: (document.title || '').slice(0, 200),
        ref: (document.referrer || '').slice(0, 300),
        lang: (navigator.language || '').slice(0, 35),
        tz: safe(() => Intl.DateTimeFormat().resolvedOptions().timeZone || '')(),
        sw: screen?.width || 0, sh: screen?.height || 0,
        vw: innerWidth || 0, vh: innerHeight || 0,
        dpr: Math.round((devicePixelRatio || 0) * 10) / 10,
      };
    }
    function page(force = false) {
      if (!active) return;
      const body = document.body;
      const path = location.pathname;
      if (!force && body === lastBody && path === lastPath && view) return;
      if (view) flushDwell(); // 结算上一页的停留（此刻 pageViewId 仍是旧页）
      const meta = document.querySelector('[data-asm-context]')?.dataset || {};
      const p = pathOnly(meta.asmPath || path);
      session(p, !view);
      lastBody = body; lastPath = path;
      view = {id:uid(), page:{path:p, locale:token(meta.locale || document.documentElement.lang),
        collection:token(meta.collection), contentId:token(meta.contentId), ...pageContext()}};
      maxDepth = 0; starts = new Set();
      dwellMs = 0; dwellMark = Date.now();
      queue('pageview', {});
    }
    function event(type, data) {
      if (!active || !enabled.has(type)) return;
      page();
      const sid = state.sid;
      session(view.page.path, false);
      if (state.sid !== sid) page(true);
      queue(type, data);
    }

    // 事件委托覆盖图标、动态按钮和多语言布局。只记录已声明的业务目标。
    document.addEventListener('click', safe(e => {
      if (!active) return;
      const el = e.target.closest?.('[data-asm-goal]');
      const goal = el?.dataset.asmGoal;
      if (goals.has(goal) && knownGoals.includes(goal)) {
        const a = el.closest ? el.closest('a[href]') : null;
        event('click', {goal, selector:'[data-asm-goal="' + goal + '"]',
          href: a ? String(a.href || '').slice(0, 500) : '',
          text: ((el.textContent || '').trim()).slice(0, 120)});
      }
    }), true);
    document.addEventListener('input', safe(e => {
      if (!active || !enabled.has('form_start')) return;
      const field = e.target;
      if (!field.matches('input,select,textarea') || /^(password|hidden|file|submit|button)$/.test(field.type)) return;
      const formId = token(field.closest('form[data-asm-form]')?.dataset.asmForm);
      if (!formId) return;
      page();
      if (starts.has(formId)) return;
      event('form_start', {formId});
      starts.add(formId);
    }), true);
    window.addEventListener('scroll', safe(() => {
      if (!active || scrollWait || !enabled.has('scroll')) return;
      scrollWait = setTimeout(safe(() => {
        scrollWait = null;
        if (!active) return;
        page();
        const length = document.documentElement.scrollHeight - innerHeight;
        if (length < 1) return;
        const depth = Math.min(100, Math.floor((scrollY + 1) / length * 4) * 25);
        if (depth > maxDepth) { event('scroll', {depth}); maxDepth = depth; }
      }), 160);
    }), {passive:true});
    document.addEventListener('astro:page-load', safe(() => page()));
    window.addEventListener('pageshow', safe(e => { if (e.persisted) page(true); }));
    window.addEventListener('pagehide', safe(() => { flushDwell(); flush(); }));
    document.addEventListener('visibilitychange', safe(() => {
      if (document.visibilityState === 'hidden') { flushDwell(); flush(); }
      else dwellMark = Date.now(); // 回到可见：从现在起重新计时，不计隐藏时段
    }));

    function consent(allow, notify = true) {
      window.ASMAnalyticsConsent = allow === true;
      if (allow !== true) {
        active = false; epoch++; clearTimeout(timer); clearTimeout(scrollWait);
        timer = scrollWait = null; pending = []; view = state = null; starts.clear();
        dwellMs = 0; dwellMark = null;
        if (notify) remove();
        return;
      }
      if (!active) { active = true; dwellMark = Date.now(); page(); }
    }
    window.addEventListener('storage', safe(e => {
      if ((e.key === ns || e.key === null) && e.newValue === null) consent(false, false);
    }));
    window.ASMTrack = Object.freeze({
      consent:safe(allow => consent(allow === true)), flush:safe(flush),
      context:safe(() => active && view && Date.now() - state.last < ttl ?
        {siteId, sessionId:state.sid, pageViewId:view.id} : null)
    });
    // 由网站同意管理器决定授权状态。A 方案下组件已置 true；无明确授权仍不初始化。
    if (window.ASMAnalyticsConsent === true) consent(true);
  } catch { /* 配置无效时关闭统计 */ }
})();
