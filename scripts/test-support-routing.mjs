import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { strict as assert } from 'node:assert';

const file = readFileSync(new URL('./main.js', import.meta.url), 'utf8');
const marker = '(function routeJulianoSupportLinks() {';
const start = file.lastIndexOf(marker);
assert.ok(start >= 0, 'Tenant support routing script must exist');

const createAnchor = href => ({
  value: href,
  getAttribute(k) { return k === 'href' ? this.value : null; },
  set href(next) { this.value = next; },
});
const old = createAnchor('https://painel.exemplo.com/suporte/novo');
const oldWithQuery = createAnchor('https://painel.exemplo.com/suporte/novo?fonte=juliano');
const safe = createAnchor('https://juliano.exemplo.com/produto/1');
const otherSite = createAnchor('https://painel.exemplo.com/suporte/loja/kesney');
const anchors = [old, oldWithQuery, safe, otherSite];

const listeners = new Map();
const document = {
  readyState: 'complete',
  querySelectorAll(query) {
    assert.equal(query, 'a[href]');
    return anchors;
  },
  addEventListener(name, callback) { listeners.set(name, callback); },
};
runInNewContext(file.slice(start), {
  document,
  window: { location: { href: 'https://juliano.exemplo.com/' } },
  URL,
});

assert.equal(old.value, 'https://kesneycentral.lovable.app/suporte/loja/juliano');
assert.equal(oldWithQuery.value, 'https://kesneycentral.lovable.app/suporte/loja/juliano?fonte=juliano');
assert.equal(safe.value, 'https://juliano.exemplo.com/produto/1');
assert.equal(otherSite.value, 'https://painel.exemplo.com/suporte/loja/kesney');

const dynamic = createAnchor('https://painel.exemplo.com/suporte/novo');
listeners.get('click')({
  target: { closest: () => dynamic },
});
assert.equal(dynamic.value, 'https://kesneycentral.lovable.app/suporte/loja/juliano');
console.log('Juliano link routing tests passed (storefront integration pending).');
