const { chromium } = require('playwright');
const fs=require('fs'); const D=require('os').tmpdir(); const R = require('path').resolve(__dirname, '..');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const font = `@font-face{font-family:R;src:url(file://${R}/app/fonts/rethink-sans-latin-wght-normal.woff2);font-weight:400 800}`;
  fs.writeFileSync(D+'/og.html',`<html><head><style>${font}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#FBF9F7;font-family:R;color:#2a1a1a;position:relative;overflow:hidden}
  .ph{position:absolute;left:40px;right:40px;top:40px;height:360px;border-radius:24px;background:url(file://${R}/public/img/team.jpg) center 70%/cover}
  .pan{position:absolute;left:40px;top:340px;width:760px;height:300px;background:#FBF9F7;border-top-right-radius:24px;padding:36px 40px 0 0}
  h1{font-size:64px;line-height:1;font-weight:700;letter-spacing:-0.02em}
  p{margin-top:18px;font-size:28px;color:#B81B27;font-weight:600}
  img{position:absolute;right:40px;bottom:44px;width:300px}</style></head><body><div class="ph"></div><div class="pan"><h1>Gut gepflegt,<br>daheim in Ihlow.</h1><p>Ambulante Pflege, Telefon 04929 909900</p></div><img src="file://${R}/public/logo.svg"></body></html>`); await p.goto('file://'+D+'/og.html',{waitUntil:'load'});
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${R}/app/opengraph-image.jpg`, type: 'jpeg', quality: 85 });
  await p.setViewportSize({ width: 512, height: 512 });
  fs.writeFileSync(D+'/ic.html',`<html><head><style>${font}*{margin:0}body{width:512px;height:512px;display:grid;place-items:center;background:transparent}
  div{width:512px;height:512px;border-radius:112px;background:#B81B27;display:grid;place-items:center;color:#fff;font-family:R;font-weight:800;font-size:300px;letter-spacing:-0.04em;line-height:1;padding-bottom:30px;box-sizing:border-box}</style></head><body><div>d</div></body></html>`); await p.goto('file://'+D+'/ic.html');
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${R}/app/icon.png`, omitBackground: true });
  await b.close();
})();
