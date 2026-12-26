import fs from 'node:fs';
import path from 'node:path';
import { SEO_PAGES } from '../src/data/seoPages';
import {
  COMPANY_INFO,
  CATEGORIES,
  PROCESS_STEPS,
  SOLUTIONS,
  GEO_HUBS,
  FAQS,
} from '../src/data/companyData';
import type { PageDefinition, PageSection } from '../src/types';

const SITE_ORIGIN = 'https://coglioo.com';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SITEMAP_PATH = path.resolve(process.cwd(), 'public', 'sitemap.xml');

const HOME_TITLE = '北京隆昌行｜食品库存评估与合规处置平台 - 临期食品收购与大宗尾货处置';
const HOME_DESCRIPTION =
  '北京隆昌行面向全国食品品牌商、进口商与经销商，提供临期食品收购、过期食品合规无害化销毁、冷冻海鲜、饮料乳品与大宗食品库存的批次资料快速评估、价格体系保护与防窜货合规流向处置对接。';
const HOME_KEYWORDS =
  '北京食品库存处置, 临期食品收购, 临期食品批发, 过期食品销毁, 冷冻海鲜库存, 饮料乳品库存, 食品防窜货, 价格体系保护, 食品尾货回收, 北京隆昌行商贸有限公司, 临期食品处置, coglioo';

const ROUTE_KEYWORDS: Record<string, string> = {
  '/': HOME_KEYWORDS,
  '/services/near-expiry-purchase':
    '收临期食品, 大宗临期食品收购, 临期食品现款收购, 商超退仓收购, 临期尾货回收, 渠道控价, 防窜货, 北京隆昌行',
  '/services/near-expiry-food':
    '临期食品库存收购评估, 常温临期食品, 预包装临期食品, 剩余效期核验, 临期食品合规流通, 北京隆昌行',
  '/services/expired-disposal':
    '过期食品处理, 过期食品销毁, 食品无害化销毁, 食品销毁证明, 食品安全法第54条, 机械物理粉碎, 报废食品税务抵扣, 北京隆昌行',
  '/services/frozen-food':
    '冷冻食品库存, 冷冻海鲜库存处置, -18℃冷链核验, 进口冻品库存收购, 低温库存评估, 北京隆昌行',
  '/services/beverages-dairy':
    '饮料乳品库存收购, 临期牛奶收购, 饮料尾货回收, 乳制品库存处置, 按SKU拆分批次, 北京隆昌行',
  '/services/snacks':
    '零食饼干糖果库存, 休闲食品尾货收购, 临期零食批发, 多SKU混批清单, 进口巧克力库存, 北京隆昌行',
  '/services/alcohol':
    '酒水库存收购, 临期啤酒收购, 红酒库存处置, 品牌酒水授权核验, 酒水防窜货, 北京隆昌行',
  '/services/grain-oil-condiments':
    '粮油调味品库存, 食用油尾货评估, 调味品临期库存, 大重量食品物流, 北京隆昌行',
  '/solutions/price-protection':
    '品牌价格体系保护, 清仓不伤价盘, 封闭特通渠道, 去标贴标换箱, 食品库存控价, 北京隆昌行',
  '/solutions/anti-channel-conflict':
    '食品防窜货, 分区域消化, SKU批次溯源, 渠道隔离留档, 品牌方利益保护, 北京隆昌行',
  '/process':
    '食品库存处置流程, 报价验货提货结算, 六阶段合作流程, 合同留档, 北京隆昌行',
  '/compliance':
    '北京隆昌行营业资质, 食品合规处置, 临期与过期食品区别, 统一社会信用代码91110105MA01H1TY42, 反食品浪费法',
  '/warehousing':
    '北京食品仓储, 上海仓储能力, 多温区冷链协同, 仓库核验清单, 北京隆昌行',
  '/cases':
    '食品库存处置案例, 案例披露标准, 交易证据核验, 匿名化案例字段, 北京隆昌行',
  '/faq':
    '食品库存处置常见问题, 临期食品合法吗, 首次对接资料清单, 冷链温控要求, 北京隆昌行',
  '/assessment':
    '食品库存快速评估工具, 剩余效期比测算, 批次资料整理, 浏览器本地评估, 北京隆昌行',
  '/about':
    '关于北京隆昌行, 北京隆昌行商贸有限公司, 91110105MA01H1TY42, 企业档案, 营业执照核验',
  '/contact':
    '联系北京隆昌行, 13552601231, 微信156658012, 食品库存评估热线, 临期收购电话',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsonLd(data: unknown): string {
  return JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
}

function normalizeRoute(route: string): string {
  if (!route || route === '/') return '/';
  const withLeading = route.startsWith('/') ? route : `/${route}`;
  return withLeading.replace(/\/+$/, '') || '/';
}

function readSitemapRoutes(): string[] {
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
  const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  const routes: string[] = [];
  for (const match of matches) {
    const rawUrl = match[1].trim();
    const url = new URL(rawUrl);
    routes.push(normalizeRoute(url.pathname));
  }
  return routes;
}

function buildOrganizationSchema() {
  return {
    '@type': ['Organization', 'WholesaleStore'],
    '@id': `${SITE_ORIGIN}/#organization`,
    name: COMPANY_INFO.name,
    alternateName: ['北京隆昌行', '隆昌行', 'Coglioo'],
    url: `${SITE_ORIGIN}/`,
    telephone: `+86-${COMPANY_INFO.phone}`,
    foundingDate: '2019-03-18',
    taxID: COMPANY_INFO.uscc,
    description:
      '专业从事大宗食品库存评估、临期食品合规流通收购、过期食品合规无害化销毁、冷冻海鲜及酒水饮料库存分区域闭环消化的供应链商贸企业。',
    address: {
      '@type': 'PostalAddress',
      addressLocality: '北京市',
      addressRegion: '北京市',
      addressCountry: 'CN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: `+86-${COMPANY_INFO.phone}`,
        contactType: 'sales',
        areaServed: 'CN',
        availableLanguage: 'zh-CN',
      },
    ],
    areaServed: [
      { '@type': 'AdministrativeArea', name: '京津冀' },
      { '@type': 'AdministrativeArea', name: '华北地区' },
      { '@type': 'AdministrativeArea', name: '华东地区' },
      { '@type': 'AdministrativeArea', name: '华南地区' },
      { '@type': 'AdministrativeArea', name: '成渝地区' },
    ],
    knowsAbout: [
      '食品库存处置',
      '收临期食品大宗现款收购',
      '过期食品合规无害化销毁',
      '冷链食品温控交接',
      '食品防窜货与价格体系保护',
      '《中华人民共和国食品安全法》合规流向',
    ],
  };
}

function collectPageFaqs(page: PageDefinition): Array<{ question: string; answer: string }> {
  const seen = new Set<string>();
  const collected: Array<{ question: string; answer: string }> = [];

  for (const sec of page.sections) {
    if (sec.type === 'faq') {
      for (const item of sec.items) {
        if (!seen.has(item.question)) {
          seen.add(item.question);
          collected.push(item);
        }
      }
    }
  }

  if (page.faq) {
    for (const item of page.faq) {
      if (!seen.has(item.question)) {
        seen.add(item.question);
        collected.push(item);
      }
    }
  }

  return collected;
}

function getPageTitle(page: PageDefinition): string {
  if (page.path === '/') return HOME_TITLE;
  if (page.title.includes(COMPANY_INFO.shortName)) {
    return `${page.title}｜食品库存评估与合规处置平台`;
  }
  return `${page.title}｜${COMPANY_INFO.shortName}`;
}

function getPageDescription(page: PageDefinition): string {
  if (page.path === '/') return HOME_DESCRIPTION;
  return page.description;
}

function getSectionGroupName(route: string): string | null {
  if (route.startsWith('/services/')) return '核心业务与细分品类';
  if (route.startsWith('/solutions/')) return '品牌保护方案';
  return null;
}

function buildJsonLd(page: PageDefinition, canonicalUrl: string, title: string, description: string) {
  const graph: Record<string, unknown>[] = [buildOrganizationSchema()];

  if (page.path === '/') {
    graph.push({
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: `${COMPANY_INFO.shortName}｜食品库存评估与合规处置平台`,
      inLanguage: 'zh-CN',
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    });
    graph.push({
      '@type': 'WebApplication',
      '@id': `${SITE_ORIGIN}/#assessment-tool`,
      name: '隆昌行食品库存快速评估与智能分析系统',
      url: `${SITE_ORIGIN}/assessment`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All modern browsers',
      description:
        '3分钟快速完成食品库存批次剩余效期比测算、温控与渠道限制匹配，生成可追溯的B2B合作评估摘要。',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'CNY',
      },
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SITE_ORIGIN}/#faq`,
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  const breadcrumbItems: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: '首页',
      item: `${SITE_ORIGIN}/`,
    },
  ];
  const groupName = getSectionGroupName(page.path);
  if (groupName) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: groupName,
      item: `${SITE_ORIGIN}/#seo-topics`,
    });
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: page.title,
      item: canonicalUrl,
    });
  } else {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: page.title,
      item: canonicalUrl,
    });
  }

  graph.push({
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: breadcrumbItems,
  });

  const webPageType =
    page.path === '/about'
      ? 'AboutPage'
      : page.path === '/contact'
        ? 'ContactPage'
        : 'WebPage';

  graph.push({
    '@type': webPageType,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage: 'zh-CN',
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    about: { '@id': `${SITE_ORIGIN}/#organization` },
    breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
  });

  if (page.path.startsWith('/services/') || page.path.startsWith('/solutions/')) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: page.title,
      serviceType: page.eyebrow,
      description: page.summary || description,
      provider: { '@id': `${SITE_ORIGIN}/#organization` },
      areaServed: { '@type': 'Country', name: '中国' },
      url: canonicalUrl,
    });
  }

  if (page.path === '/assessment') {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${canonicalUrl}#app`,
      name: '隆昌行企业库存快速评估工具',
      url: canonicalUrl,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All modern browsers',
      description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'CNY',
      },
    });
  }

  const faqs = collectPageFaqs(page);
  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function renderAllPagesDirectory(currentPath: string): string {
  const groups = [
    {
      heading: '核心业务与细分品类',
      pages: SEO_PAGES.filter((p) => p.path.startsWith('/services/')),
    },
    {
      heading: '品牌保护与防窜货方案',
      pages: SEO_PAGES.filter((p) => p.path.startsWith('/solutions/')),
    },
    {
      heading: '流程、合规、仓储与企业档案',
      pages: SEO_PAGES.filter(
        (p) =>
          p.path !== '/' &&
          !p.path.startsWith('/services/') &&
          !p.path.startsWith('/solutions/')
      ),
    },
  ];

  const groupHtml = groups
    .map(
      (g) => `
      <div>
        <h3 style="font-size:15px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">${escapeHtml(g.heading)}</h3>
        <ul style="list-style:none;padding:0;margin:0;display:grid;gap:8px;">
          ${g.pages
            .map((p) => {
              const isCurrent = p.path === currentPath;
              const shortTitle = p.title.split('：')[0];
              return `<li>
                <a href="${escapeHtml(p.path)}"${isCurrent ? ' aria-current="page"' : ''} style="display:block;padding:8px 10px;border-radius:6px;border:1px solid ${isCurrent ? '#f59e0b' : '#e2e8f0'};background:${isCurrent ? '#fffbeb' : '#ffffff'};color:#0f172a;text-decoration:none;font-size:13px;font-weight:${isCurrent ? '700' : '600'};">
                  ${escapeHtml(shortTitle)}
                </a>
              </li>`;
            })
            .join('\n')}
        </ul>
      </div>`
    )
    .join('\n');

  return `
  <nav aria-label="全站核心业务与合规专题索引" style="margin-top:32px;background:#f8fafc;padding:24px;border-radius:10px;border:1px solid #e2e8f0;">
    <h2 style="font-size:18px;font-weight:800;color:#0f172a;margin:0 0 6px 0;">全站核心业务与合规专题目录（全部 ${SEO_PAGES.length} 页）</h2>
    <p style="font-size:13px;color:#475569;margin:0 0 16px 0;">涵盖收临期食品、过期食品无害化销毁、冷链与快消细分品类、品牌价格保护、防窜货机制、合作流程及企业资质档案。</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;">
      ${groupHtml}
    </div>
  </nav>`;
}

function renderHeader(currentPath: string): string {
  return `
  <header style="padding:16px;background:#0b1329;color:#f8fafc;border-bottom:1px solid #1e293b;">
    <div style="max-width:1120px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div>
        <a href="/" style="color:#f8fafc;text-decoration:none;font-size:18px;font-weight:800;">北京隆昌行 · 食品库存评估与合规处置平台</a>
        <p style="font-size:12px;color:#cbd5e1;margin:4px 0 0 0;">工商主体已核验 · 统一社会信用代码：${escapeHtml(COMPANY_INFO.uscc)}</p>
      </div>
      <div style="font-size:13px;color:#fbbf24;font-weight:700;">
        官方电话：<a href="tel:${escapeHtml(COMPANY_INFO.phone)}" style="color:#fbbf24;text-decoration:none;">${escapeHtml(COMPANY_INFO.phone)}</a> ｜ 官方微信：${escapeHtml(COMPANY_INFO.wechat)}
      </div>
    </div>
    <nav aria-label="快捷导航" style="max-width:1120px;margin:10px auto 0 auto;padding-top:10px;border-top:1px solid #1e293b;display:flex;flex-wrap:wrap;gap:14px;font-size:13px;">
      <a href="/" style="color:${currentPath === '/' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">首页</a>
      <a href="/services/near-expiry-purchase" style="color:${currentPath === '/services/near-expiry-purchase' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">收临期食品</a>
      <a href="/services/expired-disposal" style="color:${currentPath === '/services/expired-disposal' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">过期食品处理</a>
      <a href="/services/frozen-food" style="color:${currentPath === '/services/frozen-food' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">冷冻海鲜库存</a>
      <a href="/services/beverages-dairy" style="color:${currentPath === '/services/beverages-dairy' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">饮料乳品</a>
      <a href="/solutions/price-protection" style="color:${currentPath === '/solutions/price-protection' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">价格体系保护</a>
      <a href="/solutions/anti-channel-conflict" style="color:${currentPath === '/solutions/anti-channel-conflict' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">防窜货说明</a>
      <a href="/process" style="color:${currentPath === '/process' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">合作流程</a>
      <a href="/compliance" style="color:${currentPath === '/compliance' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">营业资质与合规</a>
      <a href="/assessment" style="color:${currentPath === '/assessment' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">快速评估工具</a>
      <a href="/faq" style="color:${currentPath === '/faq' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">常见问题</a>
      <a href="/contact" style="color:${currentPath === '/contact' ? '#fbbf24' : '#e2e8f0'};text-decoration:none;">联系我们</a>
    </nav>
  </header>`;
}

function renderEntityContactBox(): string {
  return `
  <section style="margin-top:28px;background:#0f172a;color:#f8fafc;padding:24px;border-radius:10px;">
    <h2 style="font-size:18px;font-weight:800;margin:0 0 10px 0;color:#fbbf24;">企业实体信息与官方联系方式</h2>
    <dl style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:0;font-size:14px;line-height:1.6;">
      <div>
        <dt style="color:#94a3b8;font-size:12px;">企业全称（工商主体已核验）</dt>
        <dd style="margin:2px 0 0 0;font-weight:700;">${escapeHtml(COMPANY_INFO.name)}</dd>
      </div>
      <div>
        <dt style="color:#94a3b8;font-size:12px;">统一社会信用代码</dt>
        <dd style="margin:2px 0 0 0;font-weight:700;">${escapeHtml(COMPANY_INFO.uscc)}</dd>
      </div>
      <div>
        <dt style="color:#94a3b8;font-size:12px;">成立日期与注册资本</dt>
        <dd style="margin:2px 0 0 0;">${escapeHtml(COMPANY_INFO.establishedDate)} · ${escapeHtml(COMPANY_INFO.registeredCapital)}</dd>
      </div>
      <div>
        <dt style="color:#94a3b8;font-size:12px;">官方电话与官方微信</dt>
        <dd style="margin:2px 0 0 0;">电话：<a href="tel:${escapeHtml(COMPANY_INFO.phone)}" style="color:#fbbf24;font-weight:700;text-decoration:none;">${escapeHtml(COMPANY_INFO.phone)}</a> ／ 微信：<strong>${escapeHtml(COMPANY_INFO.wechat)}</strong></dd>
      </div>
    </dl>
    <p style="font-size:13px;color:#cbd5e1;margin:14px 0 0 0;line-height:1.6;">
      服务原则：${escapeHtml(COMPANY_INFO.coreMotto)}。依据《中华人民共和国食品安全法》，临期食品指未超过保质期的合格食品；超过保质期的食品严禁用于销售，须走合规无害化销毁程序。
    </p>
  </section>`;
}

function renderFooter(): string {
  return `
  <footer style="text-align:center;padding:24px 16px;font-size:12px;color:#64748b;border-top:1px solid #e2e8f0;margin-top:32px;background:#ffffff;">
    <p style="margin:0 0 6px 0;">© 2019 - 2026 ${escapeHtml(COMPANY_INFO.name)} 保留所有权利 ｜ 官方域名：https://coglioo.com/</p>
    <p style="margin:0;">
      <a href="/sitemap.xml" style="color:#475569;margin:0 8px;">网站地图 (Sitemap)</a>
      <a href="/llms.txt" style="color:#475569;margin:0 8px;">AI 检索说明 (llms.txt)</a>
      <a href="/compliance" style="color:#475569;margin:0 8px;">营业资质与合规</a>
      <a href="/contact" style="color:#475569;margin:0 8px;">联系我们</a>
    </p>
  </footer>`;
}

function renderSection(sec: PageSection): string {
  switch (sec.type) {
    case 'lead':
      return `<p style="font-size:16px;font-weight:600;color:#0f172a;border-left:4px solid #f59e0b;padding:8px 0 8px 14px;margin:20px 0;line-height:1.7;">${escapeHtml(sec.text)}</p>`;

    case 'facts':
      return `
      <section style="margin:24px 0;background:#f8fafc;padding:20px;border-radius:10px;border:1px solid #e2e8f0;">
        <h2 style="font-size:19px;font-weight:800;color:#0f172a;margin:0 0 8px 0;">${escapeHtml(sec.title)}</h2>
        ${sec.intro ? `<p style="font-size:13px;color:#475569;margin:0 0 14px 0;">${escapeHtml(sec.intro)}</p>` : ''}
        <dl style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin:0;">
          ${sec.items
            .map(
              (item) => `
            <div style="background:#ffffff;padding:12px 14px;border-radius:8px;border:1px solid #e2e8f0;">
              <dt style="font-size:12px;color:#64748b;font-weight:600;">${escapeHtml(item.label)}</dt>
              <dd style="margin:4px 0 0 0;font-size:14px;color:#0f172a;font-weight:600;line-height:1.5;">${escapeHtml(item.value)}</dd>
            </div>`
            )
            .join('\n')}
        </dl>
      </section>`;

    case 'checklist':
      return `
      <section style="margin:24px 0;background:#ffffff;padding:20px;border-radius:10px;border:1px solid #e2e8f0;">
        <h2 style="font-size:19px;font-weight:800;color:#0f172a;margin:0 0 10px 0;">${escapeHtml(sec.title)}</h2>
        ${sec.intro ? `<p style="font-size:13px;color:#475569;margin:0 0 12px 0;">${escapeHtml(sec.intro)}</p>` : ''}
        <ul style="margin:0;padding-left:20px;font-size:14px;color:#334155;line-height:1.9;">
          ${sec.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n')}
        </ul>
      </section>`;

    case 'steps':
      return `
      <section style="margin:24px 0;background:#ffffff;padding:20px;border-radius:10px;border:1px solid #e2e8f0;">
        <h2 style="font-size:19px;font-weight:800;color:#0f172a;margin:0 0 12px 0;">${escapeHtml(sec.title)}</h2>
        ${sec.intro ? `<p style="font-size:13px;color:#475569;margin:0 0 12px 0;">${escapeHtml(sec.intro)}</p>` : ''}
        <ol style="margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;">
          ${sec.items
            .map(
              (step, idx) => `
            <li style="background:#f8fafc;padding:14px;border-radius:8px;border:1px solid #e2e8f0;">
              <h3 style="font-size:15px;font-weight:700;color:#0f172a;margin:0 0 6px 0;">阶段 ${idx + 1}：${escapeHtml(step.title)}</h3>
              <p style="font-size:13px;color:#475569;margin:0;line-height:1.6;">${escapeHtml(step.body)}</p>
            </li>`
            )
            .join('\n')}
        </ol>
      </section>`;

    case 'links':
      return `
      <section style="margin:24px 0;background:#ffffff;padding:20px;border-radius:10px;border:1px solid #e2e8f0;">
        <h2 style="font-size:19px;font-weight:800;color:#0f172a;margin:0 0 10px 0;">${escapeHtml(sec.title)}</h2>
        ${sec.intro ? `<p style="font-size:13px;color:#475569;margin:0 0 12px 0;">${escapeHtml(sec.intro)}</p>` : ''}
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;">
          ${sec.items
            .map(
              (link) => `
            <a href="${escapeHtml(link.href)}" style="display:block;padding:14px;border-radius:8px;border:1px solid #e2e8f0;background:#f8fafc;text-decoration:none;color:#0f172a;">
              <strong style="font-size:14px;display:block;margin-bottom:4px;">${escapeHtml(link.title)}${link.tag ? `（${escapeHtml(link.tag)}）` : ''}</strong>
              <span style="font-size:13px;color:#475569;line-height:1.5;">${escapeHtml(link.body)}</span>
            </a>`
            )
            .join('\n')}
        </div>
      </section>`;

    case 'notice': {
      const isWarning = sec.tone === 'warning';
      return `
      <aside style="margin:24px 0;padding:16px 18px;border-radius:10px;border:1px solid ${isWarning ? '#fecdd3' : '#bfdbfe'};background:${isWarning ? '#fff1f2' : '#eff6ff'};color:${isWarning ? '#881337' : '#1e3a8a'};">
        <h2 style="font-size:16px;font-weight:800;margin:0 0 6px 0;">${escapeHtml(sec.title)}</h2>
        <p style="font-size:14px;margin:0;line-height:1.7;">${escapeHtml(sec.body)}</p>
      </aside>`;
    }

    case 'faq':
      return `
      <section style="margin:24px 0;background:#ffffff;padding:20px;border-radius:10px;border:1px solid #e2e8f0;">
        <h2 style="font-size:19px;font-weight:800;color:#0f172a;margin:0 0 12px 0;">${escapeHtml(sec.title)}</h2>
        <div style="display:grid;gap:12px;">
          ${sec.items
            .map(
              (item, idx) => `
            <div style="padding:14px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;">
              <h3 style="font-size:15px;font-weight:700;color:#0f172a;margin:0 0 6px 0;">Q${idx + 1}. ${escapeHtml(item.question)}</h3>
              <p style="font-size:14px;color:#334155;margin:0;line-height:1.7;">${escapeHtml(item.answer)}</p>
            </div>`
            )
            .join('\n')}
        </div>
      </section>`;

    case 'source':
      return `
      <p style="margin:10px 0;padding:12px 14px;border-radius:8px;background:#f1f5f9;border:1px solid #e2e8f0;font-size:13px;color:#334155;">
        权威出处与公开来源：<strong>${escapeHtml(sec.title)}</strong>（${escapeHtml(sec.publisher)}）—
        <a href="${escapeHtml(sec.href)}" rel="noreferrer" target="_blank" style="color:#b45309;font-weight:600;">查看原文</a>
      </p>`;

    default:
      return '';
  }
}

function renderHomeBody(): string {
  const categoriesHtml = CATEGORIES.map(
    (cat) => `
    <article style="background:#ffffff;padding:20px;border-radius:10px;border:1px solid #e2e8f0;">
      <p style="font-size:12px;font-weight:700;color:#b45309;margin:0 0 6px 0;">${escapeHtml(cat.tag)}</p>
      <h3 style="font-size:17px;font-weight:800;color:#0f172a;margin:0 0 8px 0;">${escapeHtml(cat.title)}</h3>
      <p style="font-size:14px;color:#334155;line-height:1.7;margin:0 0 10px 0;">${escapeHtml(cat.description)}</p>
      <p style="font-size:13px;color:#475569;margin:0 0 6px 0;"><strong>常见品类：</strong>${escapeHtml(cat.commonItems.join('、'))}</p>
      <p style="font-size:13px;color:#475569;margin:0 0 6px 0;"><strong>核心边界：</strong>${escapeHtml(cat.boundaryRules.join('；'))}</p>
      <p style="font-size:13px;color:#64748b;margin:0;"><strong>需准备资料：</strong>${escapeHtml(cat.materialsNeeded.slice(0, 3).join('；'))}</p>
    </article>`
  ).join('\n');

  const solutionsHtml = SOLUTIONS.map(
    (sol) => `
    <article style="background:#ffffff;padding:20px;border-radius:10px;border:1px solid #e2e8f0;">
      <h3 style="font-size:17px;font-weight:800;color:#0f172a;margin:0 0 6px 0;">${escapeHtml(sol.title)}</h3>
      <p style="font-size:14px;color:#334155;margin:0 0 10px 0;line-height:1.6;">${escapeHtml(sol.summary)}</p>
      <ul style="margin:0;padding-left:20px;font-size:13px;color:#475569;line-height:1.8;">
        ${sol.strategies.map((st) => `<li><strong>${escapeHtml(st.name)}：</strong>${escapeHtml(st.detail)}</li>`).join('\n')}
      </ul>
    </article>`
  ).join('\n');

  const processHtml = PROCESS_STEPS.map(
    (p) => `
    <li style="background:#f8fafc;padding:14px;border-radius:8px;border:1px solid #e2e8f0;">
      <h3 style="font-size:15px;font-weight:700;color:#0f172a;margin:0 0 6px 0;">${escapeHtml(p.step)}. ${escapeHtml(p.title)}（${escapeHtml(p.timeframe)}）</h3>
      <p style="font-size:13px;color:#475569;margin:0 0 4px 0;line-height:1.6;">${escapeHtml(p.desc)}</p>
      <p style="font-size:12px;color:#64748b;margin:0;">交付物：${escapeHtml(p.deliverable)}</p>
    </li>`
  ).join('\n');

  const hubsHtml = GEO_HUBS.map(
    (hub) => `
    <li style="background:#f8fafc;padding:14px;border-radius:8px;border:1px solid #e2e8f0;">
      <h3 style="font-size:15px;font-weight:700;color:#0f172a;margin:0 0 4px 0;">${escapeHtml(hub.city)}｜${escapeHtml(hub.region)}</h3>
      <p style="font-size:13px;color:#475569;margin:0 0 4px 0;line-height:1.5;">${escapeHtml(hub.role)}</p>
      <p style="font-size:12px;color:#64748b;margin:0;">温区能力：${escapeHtml(hub.tempCapabilities.join('、'))}</p>
    </li>`
  ).join('\n');

  const faqsHtml = FAQS.map(
    (f, idx) => `
    <div style="padding:14px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;">
      <h3 style="font-size:15px;font-weight:700;color:#0f172a;margin:0 0 6px 0;">Q${idx + 1}. ${escapeHtml(f.question)}</h3>
      <p style="font-size:14px;color:#334155;margin:0;line-height:1.7;">${escapeHtml(f.answer)}</p>
    </div>`
  ).join('\n');

  return `
  ${renderHeader('/')}
  <main style="max-width:1120px;margin:0 auto;padding:24px 16px;">
    <section style="background:#ffffff;padding:28px;border-radius:10px;border:1px solid #e2e8f0;margin-bottom:28px;">
      <p style="font-size:13px;font-weight:700;color:#b45309;margin:0 0 8px 0;">大宗现款收购 · 过期无害化销毁 · 价格体系严格保护</p>
      <h1 style="font-size:28px;font-weight:900;color:#0f172a;margin:0 0 12px 0;line-height:1.35;">北京隆昌行：食品库存评估与合规处置平台</h1>
      <p style="font-size:15px;line-height:1.8;color:#334155;margin:0 0 16px 0;">
        北京隆昌行商贸有限公司（统一社会信用代码：${escapeHtml(COMPANY_INFO.uscc)}）立足北京、联动全国多仓，面向食品品牌商、进口商、商超连锁与一级经销商，提供<strong>收临期食品大宗现款收购</strong>、<strong>过期食品合规无害化销毁</strong>、<strong>冷冻海鲜肉类库存消化</strong>、<strong>饮料乳品及休闲零食尾货评估</strong>与<strong>防窜货价格体系保护</strong>一站式合规服务。
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:12px;">
        <a href="/assessment" style="display:inline-block;padding:10px 18px;border-radius:8px;background:#f59e0b;color:#0f172a;font-weight:800;font-size:14px;text-decoration:none;">3分钟快速批次评估</a>
        <a href="/services/near-expiry-purchase" style="display:inline-block;padding:10px 18px;border-radius:8px;background:#0f172a;color:#f8fafc;font-weight:700;font-size:14px;text-decoration:none;">收临期食品服务详情</a>
        <a href="/services/expired-disposal" style="display:inline-block;padding:10px 18px;border-radius:8px;background:#fff1f2;color:#9f1239;border:1px solid #fecdd3;font-weight:700;font-size:14px;text-decoration:none;">过期食品合规销毁</a>
      </div>
    </section>

    <section style="margin-bottom:28px;">
      <h2 style="font-size:21px;font-weight:800;color:#0f172a;margin:0 0 14px 0;">核心业务品类与承接边界</h2>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;">
        ${categoriesHtml}
      </div>
    </section>

    <section style="margin-bottom:28px;">
      <h2 style="font-size:21px;font-weight:800;color:#0f172a;margin:0 0 14px 0;">品牌价格体系保护与防窜货机制</h2>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;">
        ${solutionsHtml}
      </div>
    </section>

    <section style="background:#ffffff;padding:24px;border-radius:10px;border:1px solid #e2e8f0;margin-bottom:28px;">
      <h2 style="font-size:21px;font-weight:800;color:#0f172a;margin:0 0 14px 0;">六阶段标准化合作流程</h2>
      <ol style="margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;">
        ${processHtml}
      </ol>
    </section>

    <section style="background:#ffffff;padding:24px;border-radius:10px;border:1px solid #e2e8f0;margin-bottom:28px;">
      <h2 style="font-size:21px;font-weight:800;color:#0f172a;margin:0 0 14px 0;">全国核心经济圈仓网协同（GEO）</h2>
      <ul style="margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;">
        ${hubsHtml}
      </ul>
    </section>

    <section style="background:#ffffff;padding:24px;border-radius:10px;border:1px solid #e2e8f0;margin-bottom:28px;">
      <h2 style="font-size:21px;font-weight:800;color:#0f172a;margin:0 0 14px 0;">高频常见问题解答（FAQ）</h2>
      <div style="display:grid;gap:12px;">
        ${faqsHtml}
      </div>
    </section>

    ${renderEntityContactBox()}
    ${renderAllPagesDirectory('/')}
  </main>
  ${renderFooter()}`;
}

function renderSubpageBody(page: PageDefinition): string {
  const groupName = getSectionGroupName(page.path);
  const hasFaqSection = page.sections.some((s) => s.type === 'faq');
  const hasNoticeSection = page.sections.some((s) => s.type === 'notice');

  const sectionsHtml = page.sections.map((sec) => renderSection(sec)).join('\n');

  const extraBoundary =
    page.boundary && !hasNoticeSection
      ? `
      <aside style="margin:24px 0;padding:16px 18px;border-radius:10px;border:1px solid #fecdd3;background:#fff1f2;color:#881337;">
        <h2 style="font-size:16px;font-weight:800;margin:0 0 6px 0;">承接边界与合规红线</h2>
        <p style="font-size:14px;margin:0;line-height:1.7;">${escapeHtml(page.boundary)}</p>
      </aside>`
      : '';

  const extraFaq =
    page.faq && page.faq.length > 0 && !hasFaqSection
      ? `
      <section style="margin:24px 0;background:#ffffff;padding:20px;border-radius:10px;border:1px solid #e2e8f0;">
        <h2 style="font-size:19px;font-weight:800;color:#0f172a;margin:0 0 12px 0;">常见问题</h2>
        <div style="display:grid;gap:12px;">
          ${page.faq
            .map(
              (item, idx) => `
            <div style="padding:14px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;">
              <h3 style="font-size:15px;font-weight:700;color:#0f172a;margin:0 0 6px 0;">Q${idx + 1}. ${escapeHtml(item.question)}</h3>
              <p style="font-size:14px;color:#334155;margin:0;line-height:1.7;">${escapeHtml(item.answer)}</p>
            </div>`
            )
            .join('\n')}
        </div>
      </section>`
      : '';

  return `
  ${renderHeader(page.path)}
  <main style="max-width:1120px;margin:0 auto;padding:24px 16px;">
    <nav aria-label="面包屑导航" style="font-size:13px;color:#64748b;margin-bottom:16px;">
      <a href="/" style="color:#475569;text-decoration:none;">首页</a>
      ${groupName ? ` <span aria-hidden="true">/</span> <span>${escapeHtml(groupName)}</span>` : ''}
      <span aria-hidden="true">/</span> <span style="color:#0f172a;font-weight:600;">${escapeHtml(page.title)}</span>
    </nav>

    <article>
      <section style="background:#ffffff;padding:28px;border-radius:10px;border:1px solid #e2e8f0;">
        <p style="font-size:13px;font-weight:700;color:#b45309;margin:0 0 8px 0;">${escapeHtml(page.eyebrow)}</p>
        <h1 style="font-size:28px;font-weight:900;color:#0f172a;margin:0 0 12px 0;line-height:1.35;">${escapeHtml(page.title)}</h1>
        <p style="font-size:15px;line-height:1.8;color:#334155;margin:0 0 16px 0;">${escapeHtml(page.description)}</p>
        ${
          page.summary
            ? `<div style="padding:14px 16px;border-radius:8px;background:#fffbeb;border:1px solid #fde68a;color:#78350f;font-size:14px;line-height:1.7;">
                <strong>业务概述与事实边界：</strong>${escapeHtml(page.summary)}
              </div>`
            : ''
        }
        ${
          page.ctaLabel && page.ctaHref
            ? `<div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:12px;">
                <a href="${escapeHtml(page.ctaHref)}" style="display:inline-block;padding:10px 18px;border-radius:8px;background:#f59e0b;color:#0f172a;font-weight:800;font-size:14px;text-decoration:none;">${escapeHtml(page.ctaLabel)}</a>
                <a href="tel:${escapeHtml(COMPANY_INFO.phone)}" style="display:inline-block;padding:10px 18px;border-radius:8px;background:#0f172a;color:#f8fafc;font-weight:700;font-size:14px;text-decoration:none;">直拨专线 ${escapeHtml(COMPANY_INFO.phone)}</a>
              </div>`
            : ''
        }
      </section>

      ${sectionsHtml}
      ${extraBoundary}
      ${extraFaq}
    </article>

    ${renderEntityContactBox()}
    ${renderAllPagesDirectory(page.path)}
  </main>
  ${renderFooter()}`;
}

function replaceMetaTag(html: string, pattern: RegExp, replacement: string): string {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

function renderHtmlDocument(template: string, page: PageDefinition): string {
  const title = getPageTitle(page);
  const description = getPageDescription(page);
  const keywords = ROUTE_KEYWORDS[page.path] || HOME_KEYWORDS;
  const canonicalUrl = page.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${page.path}`;
  const ogTitle = page.path === '/' ? '北京隆昌行｜食品库存评估与合规处置平台' : title;
  const ogDescription = description;
  const jsonLd = buildJsonLd(page, canonicalUrl, title, description);
  const rootBody = page.path === '/' ? renderHomeBody() : renderSubpageBody(page);

  let html = template;

  html = replaceMetaTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = replaceMetaTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${escapeHtml(keywords)}" />`
  );
  html = replaceMetaTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(ogTitle)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(ogDescription)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(ogTitle)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(ogDescription)}" />`
  );
  html = replaceMetaTag(
    html,
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">\n${escapeJsonLd(jsonLd)}\n    </script>`
  );

  // Replace the inner HTML of <div id="root">...</div> (Vite moves <script type="module"> into <head> on build)
  const rootMarkerRegex = /<div id="root">[\s\S]*<\/div>(\s*(?:<script\b[^>]*>[\s\S]*?<\/script>\s*)*<\/body>)/i;
  if (!rootMarkerRegex.test(html)) {
    throw new Error('Could not find <div id="root">...</div> marker in dist/index.html');
  }
  html = html.replace(rootMarkerRegex, (_match, trailing) => `<div id="root">\n${rootBody}\n    </div>${trailing}`);

  return html;
}

function countVisibleChars(html: string): number {
  const rootMatch = html.match(/<div id="root">([\s\S]*)<\/div>\s*(?:<script\b[^>]*>[\s\S]*?<\/script>\s*)*<\/body>/i);
  if (!rootMatch) return 0;
  return rootMatch[1]
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, '')
    .length;
}

function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing ${templatePath}. Run "vite build" first.`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const sitemapRoutes = readSitemapRoutes();

  if (sitemapRoutes.length === 0) {
    throw new Error('No routes found in public/sitemap.xml');
  }

  const pageMap = new Map(SEO_PAGES.map((p) => [normalizeRoute(p.path), p]));
  const missingRoutes = sitemapRoutes.filter((r) => !pageMap.has(r));
  if (missingRoutes.length > 0) {
    throw new Error(`Routes in sitemap.xml missing from SEO_PAGES: ${missingRoutes.join(', ')}`);
  }

  console.log(`[prerender] Generating static HTML for ${sitemapRoutes.length} routes...`);

  for (const route of sitemapRoutes) {
    const page = pageMap.get(route)!;
    const html = renderHtmlDocument(template, page);
    const charCount = countVisibleChars(html);

    if (route === '/') {
      fs.writeFileSync(templatePath, html, 'utf-8');
      console.log(`  ✓ ${route} -> dist/index.html (${charCount} visible chars)`);
    } else {
      const relative = route.replace(/^\/+/, '');
      // 1. Directory index: dist/services/near-expiry-purchase/index.html
      const dirIndexPath = path.join(DIST_DIR, relative, 'index.html');
      fs.mkdirSync(path.dirname(dirIndexPath), { recursive: true });
      fs.writeFileSync(dirIndexPath, html, 'utf-8');

      // 2. Sibling clean-URL HTML file: dist/services/near-expiry-purchase.html
      //    Ensures Cloudflare Pages serves 200 OK directly on extensionless / no-trailing-slash URLs without 308 redirect!
      const flatHtmlPath = path.join(DIST_DIR, `${relative}.html`);
      fs.mkdirSync(path.dirname(flatHtmlPath), { recursive: true });
      fs.writeFileSync(flatHtmlPath, html, 'utf-8');

      console.log(
        `  ✓ ${route} -> dist/${relative}/index.html & dist/${relative}.html (${charCount} visible chars)`
      );
    }
  }

  console.log(`[prerender] Done. Prerendered ${sitemapRoutes.length} routes successfully.`);
}

main();
