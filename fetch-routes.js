const https = require('https');

function osrm(name, coords) {
  return new Promise((res, rej) => {
    const url = 'https://router.project-osrm.org/route/v1/car/' + coords + '?overview=full&geometries=geojson';
    https.get(url, r => {
      let d = '';
      r.on('data', c => d += c);
      r.on('end', () => {
        try {
          const json = JSON.parse(d);
          res({ name, coords: json.routes[0].geometry.coordinates });
        } catch(e) { rej(new Error(name + ': parse fail ' + d.substring(0,100))); }
      });
    }).on('error', e => rej(new Error(name + ': ' + e.message)));
  });
}

const R = '-116.1835,33.1493';
const jobs = [
  ['blowsand',       R + ';-116.15446726796125,33.155676428047855'],
  ['devilslide',     R + ';-116.10914834187764,33.17772439466922'],
  ['shellreef',      R + ';-116.06827363900402,33.18850843742066'],
  ['pumpkin_leg1',   R + ';-116.08224121400644,33.186099951478795'],
  ['gasdomes_leg1',  R + ';-116.06748705209436,33.188375094826725'],
  ['windcaves',      R + ';-116.0833,32.9633'],
  ['theslot',        R + ';-116.3167,33.1583'],
  ['salvation',      R + ';-115.4683,33.2558'],
  ['arroyotapiado',  R + ';-116.1017,32.9150'],
  ['coralwash',      R + ';-116.3850,33.2150'],
  ['seventeenpalms', R + ';-116.2617,33.2483'],
];

Promise.all(jobs.map(([n, c]) => osrm(n, c)))
  .then(results => {
    results.forEach(r => {
      process.stdout.write('ROUTE:' + r.name + ':' + JSON.stringify(r.coords) + '\n');
    });
  })
  .catch(e => { console.error('FAIL:', e.message); process.exit(1); });
