import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const path = (file) => join(root, file);
const read = (file) => readFileSync(path(file), 'utf8');
function write(file, value) {
  mkdirSync(dirname(path(file)), { recursive: true });
  writeFileSync(path(file), value);
}
const window = {};
vm.runInNewContext(read('data/products.js'), { window });
const { PRODUCTS: products, SITE_CONFIG: config } = window;
const information = JSON.parse(read('data/product-information.json'));
write('data/product-information.js', 'window.PRODUCT_INFORMATION = ' + JSON.stringify(information).replace(/</g, '\\u003c') + ';\n');
const appearance = (product, lang = 'tr') => information.families[product.family]?.appearance?.[lang] || '';
const verifiedFields = ['manufacturer', 'origin', 'ingredients', 'storage', 'useCases', 'delivery', 'minimumOrder'];
const fieldLabels = { manufacturer:'Üretici / dağıtıcı', origin:'Menşe', ingredients:'İçindekiler', storage:'Saklama koşulları', useCases:'Kullanım bilgisi', delivery:'Teslimat koşulları', minimumOrder:'Minimum sipariş' };
const origin = 'https://hidayetipirinc.com';
const brand = 'Hidayeti Pirinç';
const verification = process.env.GOOGLE_SITE_VERIFICATION || '';
if (verification && !/^[A-Za-z0-9_-]+$/.test(verification)) throw new Error('Invalid Google verification token');
const organization = {
  '@type': 'Organization', '@id': origin + '/#organization',
  name: brand, alternateName: 'Hidayeti Prinç', url: origin + '/',
  logo: origin + '/assets/logo.svg', email: config.email, telephone: '+' + config.whatsappNumber
};
const website = { '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/', name: brand, publisher: { '@id': organization['@id'] }, inLanguage: ['tr-TR', 'en'] };
const variants = {};
const routes = ['/','/en/','/toptan-pirinc/'];
const seen = new Set();
for (const product of products) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(product.slug) || seen.has(product.slug)) throw new Error('Invalid or duplicate product slug: ' + product.slug);
  seen.add(product.slug);
  routes.push(productPath(product));
  for (const image of [product.image, product.backImage]) {
    if (!image.startsWith('assets/products/') || !existsSync(path(image))) throw new Error('Missing catalogue image: ' + image);
    const stem = 'assets/seo/' + image.split('/').at(-1).replace(/\.[^.]+$/, '');
    if (existsSync(path(stem + '.webp')) && existsSync(path(stem + '-card.webp'))) {
      variants[image] = { full: stem + '.webp', card: stem + '-card.webp' };
    }
  }
}

const esc = (value) => String(value).replace(/[&<>"']/g, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[character]);
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
function productPath(product) { return '/urunler/' + product.slug + '/'; }
function absolute(relative) { return new URL(relative, origin).href; }
function whatsapp(message) { return 'https://wa.me/' + config.whatsappNumber + '?text=' + encodeURIComponent(message); }
function meta({ title, description, route, image = '/assets/seo/hidayeti-basmati.jpg', locale = 'tr_TR', alternates = false, schema = [] }) {
  const canonical = absolute(route);
  return `  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index,follow">${route === '/' && verification ? `\n  <meta name="google-site-verification" content="${verification}">` : ''}
  <link rel="canonical" href="${canonical}">${alternates ? `
  <link rel="alternate" hreflang="tr-TR" href="${origin}/">
  <link rel="alternate" hreflang="en" href="${origin}/en/">
  <link rel="alternate" hreflang="x-default" href="${origin}/">` : ''}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${brand}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${locale}">
  <meta property="og:image" content="${esc(absolute(image))}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.png" type="image/png" sizes="96x96">
  <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">
  <link rel="manifest" href="/site.webmanifest">
  <script type="application/ld+json">${json({ '@context':'https://schema.org', '@graph':schema })}</script>`;
}
function replaceBlock(html, name, content) {
  const pattern = new RegExp(`<!-- ${name}:start -->[\\s\\S]*?<!-- ${name}:end -->`);
  if (!pattern.test(html)) throw new Error('Missing generated block ' + name);
  return html.replace(pattern, () => `<!-- ${name}:start -->\n${content}\n        <!-- ${name}:end -->`);
}
function links(items, lang = 'tr') {
  return `<ul class="seo-product-links">${items.map(product => `<li><a class="seo-product-link" data-item-id="${esc(product.id)}" href="${productPath(product)}"${lang === 'en' ? ' hreflang="tr"' : ''}>${esc(product.name[lang])}</a> — ${esc(product.description[lang])}${appearance(product,lang) ? ` · ${esc(appearance(product,lang))}` : ''}</li>`).join('')}</ul>`;
}
function packGuide(lang) {
  const tr = lang === 'tr';
  const rows = ['hidayeti','buhari'].map(family => {
    const packs = products.filter(p => p.family === family);
    return `<tr><th scope="row">${family === 'hidayeti' ? 'Hidayeti' : 'Buharı'}</th><td>${esc(appearance(packs[0],lang))}</td><td>${packs.map(p => `<a class="seo-product-link" data-item-id="${esc(p.id)}" href="${productPath(p)}"${tr ? '' : ' hreflang="tr"'} aria-label="${esc(p.name[lang])}">${esc(p.weight)}</a>`).join(' · ')}</td></tr>`;
  }).join('');
  return `<details class="sales-pack-guide">
    <summary>${tr ? '5, 10 veya 40 kg: Paketleri karşılaştırın' : '5, 10 or 40 kg: Compare the packs'}</summary>
    <div class="sales-pack-table-wrap" role="region" aria-label="${tr ? 'Ürün ailesi ve paket karşılaştırması' : 'Product family and pack comparison'}" tabindex="0"><table><caption>${tr ? 'Basmati ürün aileleri ve gerçek paket seçenekleri' : 'Basmati product families and actual pack options'}</caption><thead><tr><th scope="col">${tr ? 'Ürün ailesi' : 'Product family'}</th><th scope="col">${tr ? 'Görünüm' : 'Appearance'}</th><th scope="col">${tr ? 'Paketleri inceleyin' : 'Explore packs'}</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p>${tr ? '5 kg × 2 paket = 10 kg; 10 kg × 4 paket = 40 kg. Bu yalnızca ağırlık hesabıdır; fiyat veya minimum alım miktarı değildir. Görünüm farkı, kepek durumu ya da menşe bilgisi yerine geçmez.' : '5 kg × 2 packs = 10 kg; 10 kg × 4 packs = 40 kg. These are weight calculations, not prices or minimum orders. Appearance alone does not establish wholegrain status or origin.'}</p>
    <p>${tr ? 'Kendi tüketim miktarınızı ve saklama alanınızı düşünün. İlgilendiğiniz paketi açıp miktarı ve teslimat ilinizi paylaşarak güncel fiyatı sorun.' : 'Consider your own usage and storage space. Open the pack you want and share your quantity and delivery province to ask for current pricing.'}</p>
  </details>`;
}
for (const lang of ['tr','en']) {
  const file = lang === 'tr' ? 'index.html' : 'en/index.html';
  const title = lang === 'tr' ? 'Hidayeti Pirinç | Basmati Pirinç ve Toptan Teklif' : 'Hidayeti Pirinç | Basmati Rice Catalogue and Wholesale';
  const description = lang === 'tr' ? 'Hidayeti ve Buharı Basmati pirinç seçeneklerini 5, 10 ve 40 kg ambalajlarda inceleyin. Ürün bilgisi, güncel fiyat ve toptan teklif için WhatsApp’tan ulaşın.' : 'Explore Hidayeti and Buharı Basmati rice in 5, 10 and 40 kg packs. Ask about product details, current pricing and wholesale quotes on WhatsApp.';
  let html = replaceBlock(read(file), 'seo-head', meta({ title, description, route: lang === 'tr' ? '/' : '/en/', locale: lang === 'tr' ? 'tr_TR' : 'en_US', alternates: true, schema: [website, organization] }));
  html = replaceBlock(html, 'seo-catalogue', links(products, lang));
  html = replaceBlock(html, 'seo-pack-guide', packGuide(lang));
  write(file, html);
}

function breadcrumb(name, route) {
  return { '@type':'BreadcrumbList', itemListElement:[
    { '@type':'ListItem',position:1,name:'Ana sayfa',item:origin + '/' },
    { '@type':'ListItem',position:2,name,item:absolute(route) }
  ] };
}
function page(head, body, analyticsItem = '') {
  return `<!doctype html>
<html lang="tr-TR"${analyticsItem ? ` data-item-id="${esc(analyticsItem)}"` : ''}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
${head}
  <link rel="stylesheet" href="/styles.css">
  <link rel="stylesheet" href="/seo-pages.css">
  <script defer src="/data/analytics-config.js"></script>
  <script defer src="/analytics.js"></script>
</head>
<body${body.includes('sales-mobile-bar') ? ' class="has-inquiry-bar"' : ''}>
  <a class="skip-link" href="#main">İçeriğe geç</a>
  <header class="seo-page-header"><div class="wrap seo-header-inner">
    <a href="/"><img src="/assets/logo.svg" alt="" width="40" height="40"> ${brand}</a>
    <nav aria-label="Ana menü"><a href="/#products">Ürünler</a> <a href="/toptan-pirinc/">Toptan</a> <a href="/#contact">İletişim</a></nav>
  </div></header>
  <main class="wrap seo-page" id="main">
${body}
  </main>
  <footer class="wrap seo-page-footer"><a href="/#contact">İletişim</a></footer>
</body>
</html>\n`;
}
function imageMarkup(product, back = false) {
  const image = back ? product.backImage : product.image;
  const alt = back ? product.backAlt.tr : product.alt.tr;
  const variant = variants[image];
  return `<figure><picture>${variant ? `<source type="image/webp" media="(max-width: 700px)" srcset="/${esc(variant.card)}"><source type="image/webp" srcset="/${esc(variant.full)}">` : ''}<img src="/${esc(image)}" alt="${esc(alt)}" width="600" height="780" decoding="async"${back ? ' loading="lazy"' : ' fetchpriority="high"'}></picture><figcaption>${back ? 'Arka yüz' : 'Ön yüz'}</figcaption></figure>`;
}
function productMessage(product) {
  return `Merhaba, ${product.name.tr} için güncel fiyat, stok ve teslimat bilgisi alabilir miyim?\nMiktar (paket / kg): [miktar]\nTeslimat ili: [il]`;
}
function contactOptions(product) {
  return `<nav class="sales-contact-options" aria-label="Diğer iletişim seçenekleri"><a href="tel:+${esc(config.whatsappNumber)}">Telefonla arayın: +${esc(config.whatsappNumber)}</a><a href="mailto:${esc(config.email)}${product ? '?subject=' + encodeURIComponent(product.name.tr) : ''}">E-posta ile sorun</a></nav><p class="sales-expectation">WhatsApp bağlantısı hazır mesajı açar; mesajı WhatsApp’ta ayrıca göndermelisiniz. Bağlantıyı açmak sipariş oluşturmaz.</p>`;
}
function mobileBar(product) {
  return `<nav class="sales-mobile-bar" aria-label="Hızlı iletişim"><a class="button button-dark" data-inquiry="${product ? 'product' : 'wholesale'}"${product ? ` data-item-id="${esc(product.id)}"` : ''} href="${esc(whatsapp(product ? productMessage(product) : wholesaleMessage()))}" target="_blank" rel="noopener noreferrer">${product ? esc(product.weight) + ' · Fiyat sorun' : 'Toptan teklif isteyin'}</a><a class="button sales-call" href="tel:+${esc(config.whatsappNumber)}">Telefonla arayın</a></nav>`;
}
for (const product of products) {
  const name = product.name.tr;
  const route = productPath(product);
  const alternatives = products.filter(other => other.family === product.family && other.id !== product.id);
  const familyNote = alternatives.length
    ? `Aynı ürün ailesinde ${alternatives.map(other => other.weight).join(' ve ')} seçenekleri de bulunur.`
    : '';
  const description = `${name} ambalajını inceleyin. ${familyNote} Güncel fiyatı WhatsApp üzerinden sorun.`.replace(/ +/g, ' ');
  const schema = { '@type':'Product', name, weight: { '@type':'QuantitativeValue', value:parseFloat(product.weight), unitCode:'KGM' }, description:[product.description.tr, appearance(product), familyNote].filter(Boolean).join(". "), image:[absolute(product.image), absolute(product.backImage)], brand:{ '@type':'Brand', name:product.family === 'hidayeti' ? 'Hidayeti Prinç' : 'Buharı Prinç' }, url:absolute(route) };
  if (appearance(product)) schema.additionalProperty = [{ '@type':'PropertyValue', name:'Görünüm', value:appearance(product) }];
  const verified = information.products[product.id] || {};
  for (const key of Object.keys(verified)) if (!verifiedFields.includes(key) || typeof verified[key] !== 'string' || !verified[key].trim()) throw new Error('Invalid verified product field: ' + product.id + '/' + key);
  const title = `${name.replace(' Basmati · ', ' Basmati Pirinç ')} | ${brand}`;
  const head = meta({title, description, route, image:product.image, schema:[breadcrumb(name,route),schema]});
  write(route.slice(1) + 'index.html', page(head, `    <p class="seo-breadcrumb"><a href="/#products">Ürün kataloğu</a> / ${esc(name)}</p>
    <h1>${esc(name)}</h1>
    <div class="seo-product-detail">
      <div class="seo-product-summary">
        <dl class="seo-specs"><div><dt>Pirinç türü</dt><dd>Basmati</dd></div><div><dt>Ambalaj ağırlığı</dt><dd>${esc(product.weight)}</dd></div>${appearance(product) ? `<div><dt>Görünüm</dt><dd>${esc(appearance(product))}</dd></div>` : ''}${Object.entries(verified).map(([key,value]) => `<div><dt>${esc(fieldLabels[key])}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
        ${familyNote ? `<p>${esc(familyNote)}</p>` : ''}
        <p>${esc(product.weight)} paket için güncel fiyat, stok durumu ve teslimat koşullarını öğrenmek üzere bize yazın.</p>
        <a class="button button-dark" data-inquiry="product" href="${esc(whatsapp(productMessage(product)))}" target="_blank" rel="noopener noreferrer">WhatsApp’tan fiyat sorun</a>
        ${contactOptions(product)}
      </div>
      <div class="seo-gallery">${imageMarkup(product)}${imageMarkup(product,true)}</div>
    </div>
    <h2>Paket adedi ve toplam ağırlık</h2>
    <table class="seo-pack-table">
      <caption>${esc(name)} için ağırlık hesabı</caption>
      <thead><tr><th scope="col">Paket adedi</th><th scope="col">Toplam ağırlık</th></tr></thead>
      <tbody>${[1, 2, 5].map(count => `<tr><th scope="row">${count} paket</th><td>${parseFloat(product.weight) * count} kg</td></tr>`).join('')}</tbody>
    </table>
    <p>Bu tablo ağırlık hesabını gösterir. Minimum alım miktarını ve güncel stok durumunu teklif sırasında sorabilirsiniz.</p>
    <p><a class="button button-dark" data-inquiry="wholesale" data-item-id="${esc(product.id)}" href="${esc(whatsapp(wholesaleMessage(product)))}" target="_blank" rel="noopener noreferrer">Bu paket için toptan teklif isteyin</a></p>
    <h2>Diğer Basmati paketleri</h2>
    ${links(alternatives.concat(products.filter(other => other.family !== product.family)))}
    <h2>Fiyat ve teslimat hakkında</h2>
    <dl class="seo-quote-questions"><div><dt>Teslimat ilime gönderim var mı?</dt><dd>Miktarı ve teslimat ilinizi mesajınıza ekleyin. Teslimat uygunluğunu, süreyi ve varsa gönderim ücretini sipariş öncesinde netleştirin.</dd></div><div><dt>Bu bir sipariş onayı mı?</dt><dd>Hayır. Önce mesajı gönderin; ürün, toplam fiyat, ödeme ve teslimat koşullarını görüşmede netleştirin.</dd></div></dl>
    <p><a href="/toptan-pirinc/">Toptan alım için teklif isteyin</a></p>
    ${mobileBar(product)}`, product.id));
}
function wholesaleMessage(product) {
  return [
    'Merhaba, Hidayeti Pirinç üzerinden toptan Basmati pirinç teklifi almak istiyorum.',
    'İlgilendiğim ürün: ' + (product?.name.tr || '[ürün / paket]'),
    'İhtiyacım olan miktar: [miktar]',
    'Teslimat ili: [il]',
    'Alım sıklığı (isteğe bağlı): [tek seferlik / düzenli]'
  ].join('\n');
}
const wholesaleTitle = 'Toptan Basmati Pirinç';
const wholesaleRoute = '/toptan-pirinc/';
write('toptan-pirinc/index.html', page(meta({
  title:wholesaleTitle + ' | ' + brand, route:wholesaleRoute,
  description:'Restoranlar ve işletmeler için Hidayeti ve Buharı Basmati paketlerini inceleyin. İhtiyacınız olan miktarı paylaşarak WhatsApp üzerinden toptan teklif isteyin.',
  schema:[breadcrumb(wholesaleTitle,wholesaleRoute)]
}), `    <p class="seo-breadcrumb"><a href="/">Ana sayfa</a> / Toptan alım</p>
    <h1>${wholesaleTitle}</h1>
    <p>Restoranlar, işletmeler ve toplu alım yapmak isteyenler için Basmati pirinç paketlerini inceleyin. Güncel fiyat, stok, minimum alım miktarı ve teslimat koşullarını ekibimizle görüşebilirsiniz.</p>
    <h2>Toptan teklif nasıl alınır?</h2>
    <ol>
      <li>Aşağıdan ilgilendiğiniz paketi seçin veya genel teklif bağlantısını açın.</li>
      <li>Toplam miktarı (kg veya paket adedi) ve teslimat ilini mesaja ekleyin.</li>
      <li>Güncel fiyatı, stok durumunu ve teslimat koşullarını WhatsApp üzerinden netleştirin.</li>
    </ol>
    <a class="button button-dark" data-inquiry="wholesale" href="${esc(whatsapp(wholesaleMessage()))}" target="_blank" rel="noopener noreferrer">WhatsApp’tan toptan teklif isteyin</a>
    ${contactOptions()}
    <h2>Paket seçenekleri</h2>
    <ul class="seo-product-links">${products.map(product => `<li><a class="seo-product-link" data-item-id="${esc(product.id)}" href="${productPath(product)}">${esc(product.name.tr)}</a> · <a data-inquiry="wholesale" data-item-id="${esc(product.id)}" href="${esc(whatsapp(wholesaleMessage(product)))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(product.name.tr + ' için toptan teklif isteyin')}">Teklif isteyin</a></li>`).join('')}</ul>
    <h2>Teklif öncesinde</h2>
    <dl class="seo-quote-questions">
      <div><dt>Hangi paketler var?</dt><dd>Hidayeti ürün ailesinde 5 ve 10 kg, Buharı ürün ailesinde 5, 10 ve 40 kg seçeneklerini inceleyebilirsiniz.</dd></div>
      <div><dt>Fiyatı nasıl öğrenebilirim?</dt><dd>Ürünü ve toplam ihtiyacınızı seçip WhatsApp’tan teklif isteyin. Güncel fiyat ve stok durumunu doğrudan görüşebilirsiniz.</dd></div>
      <div><dt>Düzenli alım ve teslimat için ne yazmalıyım?</dt><dd>Talebinize alım sıklığını ve teslimat ilini ekleyebilirsiniz. Teslimat uygunluğunu, süresini ve varsa gönderim ücretini teklif aşamasında sorun.</dd></div>
    </dl>
    <p>Telefon <a href="tel:+${esc(config.whatsappNumber)}">+${esc(config.whatsappNumber)}</a> · E-posta <a href="mailto:${esc(config.email)}">${esc(config.email)}</a></p>
    ${mobileBar()}`));

for (const name of existsSync(path('urunler')) ? readdirSync(path('urunler'), { withFileTypes:true }) : []) {
  if (name.isDirectory() && !seen.has(name.name)) {
    const file = 'urunler/' + name.name + '/index.html';
    if (existsSync(path(file)) && read(file).startsWith('<!-- Generated by build-seo.mjs -->')) rmSync(path(file));
  }
}
for (const product of products) {
  const file = productPath(product).slice(1) + 'index.html';
  write(file, '<!-- Generated by build-seo.mjs -->\n' + read(file));
}
write('data/seo-images.js', 'window.SEO_IMAGES = ' + json(variants) + ';\n');
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.map(route => '  <url><loc>' + esc(absolute(route)) + '</loc></url>').join('\n') + '\n</urlset>\n');
