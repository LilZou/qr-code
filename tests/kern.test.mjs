import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../qr-code.html', import.meta.url), 'utf8'), kern = html.match(/<script id="kern">([\s\S]*?)<\/script>/)[1];
const K = new Function(kern + '\nreturn { link, wlan, ueberweisung, betrag, ibanOk, erzeuge, dateiname, platz, EC };')();
test('Links', () => {
  assert.equal(K.link(' www.beispiel.de/a?b=1#c ').text, 'https://www.beispiel.de/a?b=1#c'); assert.equal(K.link('http://a.de').text, 'http://a.de'); assert.equal(K.link('info@schule.de').text, 'mailto:info@schule.de');
  assert.match(K.link('https://bit.ly/x').hinweis, /Kurzlink/); assert.equal(K.link('https://orbit.lyrik.de').hinweis, undefined);
  for (const f of ['', 'zwei wörter', 'schule', 'javascript:alert(1)', 'file:///C:/x', 'https://']) assert.throws(() => K.link(f));
});
test('WLAN', () => { assert.equal(K.wlan({ netz: 'A;B', passwort: 'x:y,z\\"12' }).text, 'WIFI:T:WPA;S:A\\;B;P:x\\:y\\,z\\\\\\"12;;'); assert.equal(K.wlan({ netz: 'Gast', passwort: '', offen: true }).text, 'WIFI:T:nopass;S:Gast;;'); assert.throws(() => K.wlan({ netz: 'A', passwort: 'kurz' }), /8 Zeichen/); });
test('Beträge', () => { for (const [a, b] of [['12,5', '12.50'], ['12.50', '12.50'], ['1.250,00 €', '1250.00'], ['1.250', '1250.00'], ['7', '7.00'], ['', '']]) assert.equal(K.betrag(a), b); for (const f of ['abc', '0', '1,234', '-5']) assert.throws(() => K.betrag(f)); });
test('IBAN', () => { assert.ok(K.ibanOk('DE89370400440532013000')); assert.ok(K.ibanOk('GB29NWBK60161331926819')); assert.ok(!K.ibanOk('DE89370400440532013001')); assert.ok(!K.ibanOk('DE8937040044053201300')); });
test('Überweisung nach EPC069-12', () => {
  const u = K.ueberweisung({ name: 'Schule', iban: 'de89 3704 0044 0532 0130 00', betrag: '', zweck: '' }); assert.equal(u.text, 'BCD\n002\n1\nSCT\n\nSchule\nDE89370400440532013000');
  const lang = K.ueberweisung({ name: 'N'.repeat(70), iban: 'DE89370400440532013000', betrag: '999', zweck: 'z'.repeat(140) }); for (const t of [u, lang]) { const q = K.erzeuge(t.text, true, 1); assert.equal(q.s, 1); assert.ok(q.v <= 13); assert.ok(q.logo > 0); }
});
test('Logo passt bei üblichen Längen', () => { for (let n = 10; n < 400; n += 7) { const q = K.erzeuge('x'.repeat(n), true); assert.ok(q.logo / q.n > .17, `${n}: ${q.logo}/${q.n}`); } });
test('Zu langer Text', () => assert.throws(() => K.erzeuge('x'.repeat(3000), true), /zu viel Text/));
test('Seite lädt nichts aus dem Netz', () => assert.ok(!/(src|href)="https?:|@import|fetch\(|url\(/.test(html.replace(/<a href="[^"]*">/g, ''))));
test('Version steht genau einmal als Datum in der Fußzeile', () => assert.equal(html.match(/<span class="version">Version \d\d\.\d\d\.\d{4}(-\d+)?<\/span>/g)?.length, 1));
