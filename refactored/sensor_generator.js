'use strict';
// sensor_generator.js: builds Akamai `sensor_data` payloads outside the browser
// from an `_abck` cookie, a device fingerprint, and a target config. Exports
// buildSensor() for cookie_gen.js. Run directly for a Home Depot v1.64 demo.

const Abck = require('abck').default; // open-source Akamai string-encoding helpers (ab/gd/od)
const fs = require('fs');

// Akamai constants (same value for every target)
const CLIENT_SEED    = '0a46G5m17Vrp4o4c';                            // bmak `cs`
const API_PUBLIC_KEY = 'afSbep8yjnZUjq3aL010jO15Sawj2VZfdYK8uY90uxq'; // bmak `api_public_key`
const CHROME_FAS     = 30261693;                                      // bmak `p`
const LABEL          = 'PiZtE';                                       // bmak `l`

// bmak helper functions
const pi = (a) => parseInt(a);                            // bmak `pi`:  parseInt shorthand
const ff = (a) => String.fromCharCode(a);                 // bmak `ff`:  char code -> char
const cfDate = () => (Date.now ? Date.now() : +new Date); // bmak `cf_date`: current epoch ms
const randomRange = (min, max) => Math.floor(Math.random() * (max - min) + min); // bmak `random_range`

// bmak `cal_dis`: calculates a distance checksum over an array of 6 numbers
const calDis = (a) => {
    const t = a[0] - a[1];
    const e = a[2] - a[3];
    const n = a[4] - a[5];
    return Math.floor(Math.sqrt(t * t + e * e + n * n));
};

// bmak `jrs`: generates a random seed and a distance checksum over the seed's digits
const jrs = (a) => {
    const t = Math.floor(1e5 * Math.random() + 1e4);
    const e = String(a * t);
    const wide = e.length >= 18;
    const o = [];
    for (let n = 0; o.length < 6; n = wide ? n + 3 : n + 2) o.push(parseInt(e.slice(n, n + 2)));
    return [t, calDis(o)];
};

// bmak `cc`: returns a binary operator based on the input value
const cc = (a) => {
    let t = a % 4;
    if (t === 2) t = 3;
    const e = 42 + t;
    if (e === 42) return (x, y) => x * y;
    if (e === 43) return (x, y) => x + y;
    return (x, y) => x - y;
};

// bmak `o9`: transforms a timestamp with a series of operations based on its digits
const o9 = (d3) => {
    let t = d3;
    const e = pi(ff(51)); // ff(51) === '3' -> 3
    for (let n = 0; n < 5; n++) {
        const o = pi(d3 / Math.pow(10, n)) % 10;
        const m = o + 1;
        const op = cc(o);
        t = op(t, m);
    }
    return t * e;
};

// bmak reset (`ir`): returns a fresh bmak object with everything reset to zero.
function ir() {
    return {
        start_ts: cfDate(),
        kact: '', ke_cnt: 0, ke_vel: 0,
        mact: '', mme_cnt: 0, mduce_cnt: 0, me_vel: 0,
        pact: '', pme_cnt: 0, pduce_cnt: 0, pe_vel: 0,
        tact: '', tme_cnt: 0, tduce_cnt: 0, te_vel: 0,
        doact: '', doe_cnt: 0, doe_vel: 0,
        dmact: '', dme_cnt: 0, dme_vel: 0,
        vcact: '', vc_cnt: 0,
        aj_indx: 0, aj_ss: 0, aj_type: -1,
        aj_indx_doact: 0, aj_indx_dmact: 0, aj_indx_tact: 0,
        me_cnt: 0, pe_cnt: 0, te_cnt: 0,
        nav_perm: '', brv: 0, hbCalc: false,
        fmh: '', fmz: '', ssh: '', wv: '', wr: '', weh: '', wl: 0,
    };
}
const bmak = ir(); // called once at startup (the "start_ts set once" behavior is kept for parity)

// bmak `fp`: static browser fingerprint fields used in fpValstr
const fp = {
    r: 'dis',
    pluginInfo: () => ',7,8',
    sessionStorageKey: () => true,
    localStorageKey: () => true,
    indexedDbKey: () => true,
    timezoneOffsetKey: () => (new Date).getTimezoneOffset(),
    webrtcKey: () => true,
    a: () => '30',
    e: () => '30',
    n: () => true,
    o: () => false,
    m: () => '-1',
};

// bmak `field`: returns a string in the format bmak expects for a field, given its id and value.
const field = (id, value) => `-1,2,-94,${id},${value}`;

function buildSensor(cookie, cookieIndex, mr, profile, target) {
    try {
        const { ver, c, informinfo, b } = target;

        // destructure the profile object to get the necessary device-fingerprint values
        const { rCFP, fmh, fmz, np, ssh, wv, wr, weh, wl, innerWidth, innerHeight, outerWidth } = profile;
        const { value1: canvas1, value2: canvas2 } = profile.canvas;
        const { availWidth, availHeight, width, height } = profile.data;
        const userAgent = profile.navigator.userAgent;

        // these are the values that change per request, and are used to build the sensor_data payload
        const vars = {
            ke_vel: 0, me_vel: 0, te_vel: 0, doe_vel: 0, dme_vel: 0, pe_vel: 0,
            k: bmak.ke_vel + bmak.me_vel + bmak.doe_vel + bmak.dme_vel + bmak.te_vel + bmak.pe_vel, // total event velocity (0: no synthetic events)
            init_time: 0,
            fpcf_td: randomRange(10, 60),     // bmak `fpcf_td` field: random delay for the fingerprint-collection time check (10-60ms)
            y1: 2016,
            z1: pi(bmak.start_ts / (2016 * 2016)),
            ke_cnt: 0, me_cnt: 0, pe_cnt: 0, te_cnt: 0,
            ta: 0,                              // bmak `ta` field: 0 unless events are used
            n_ck: '0',
            ab_e: Abck.ab(cookie),              // bmak `ab_e` field: the current _abck cookie value, encoded with Abck.ab()
            fpcf_rVal: Math.floor(1e3 * Math.random()).toString(),
            p: CHROME_FAS,
            l: LABEL,
            u: jrs(bmak.start_ts),              // bmak `u` field: random seed and distance checksum over the start timestamp
            ver,
            o9e: o9(Date.now() % 1e7),          // bmak `o9e` field: folded timestamp with transformations
            n: Abck.gd(Date.now(), Date.now() % 1e7, userAgent, {
                availWidth, availHeight, width, height, innerWidth, innerHeight, outerWidth,
            }),                                 // bmak `n` field: browser, screen, and navigator string via Abck.gd()
            i: 'do_en,dm_en,t_en',
            c,
            informinfo,
            kact: '', mact: '', tact: '', doact: '', dmact: '', pact: '', vcact: '', // bmak action strings (mouse/keyboard movements, etc.), empty since no events are being used
            b,
            d: '9,1',                           // bmak `d` field: states what triggered this report to Akamai (here: fingerprinting finished)
            w: `${fmh},${fmz},${ssh},${wv},${wr},${weh},${wl}`, // bmak `w` field: font metrics, speechSynthesis hash, and WebGL values
            C: '', M: '', S: '',
            // fpValstr: the fingerprint values that bmak uses to generate its own hash, joined as a semicolon-separated string
            fpValstr: [canvas1, canvas2, fp.r, fp.pluginInfo(), fp.sessionStorageKey(), fp.localStorageKey(), fp.indexedDbKey(), fp.timezoneOffsetKey(), fp.webrtcKey(), fp.a(), fp.e(), fp.n(), fp.o(), fp.m()].join(';'),
            y: '0,0,0,0,1,0,0',
            cs: CLIENT_SEED,
            api_public_key: API_PUBLIC_KEY,
        };

        // the following block builds the sensor_data payload in the exact order that bmak expects
        const randBase = Math.floor(Math.random() * (1630 - 700 + 1) + 700);
        const _ = randBase + 1;
        const t = randBase;
        const fpcf_rCFP = rCFP[Math.floor(Math.random() * rCFP.length)]; // randomly select a fingerprint value from the rCFP array
        const u = vars.u;
        const d2 = pi(vars.z1 / 23);
        const fValue = pi(d2 / 6);
        const v = [
            vars.ke_vel + 1, vars.me_vel + 32, vars.te_vel + 32, vars.doe_vel, vars.dme_vel, vars.pe_vel,
            vars.k, t, vars.init_time, bmak.start_ts, vars.fpcf_td, d2,
            vars.ke_cnt, vars.me_cnt, fValue, vars.pe_cnt, vars.te_cnt, _,
            vars.ta, vars.n_ck, cookie, Abck.ab(cookie), vars.fpcf_rVal, fpcf_rCFP,
            vars.p, vars.l, u[0], u[1],
        ];
        const h = v.join(',');

        const bodyFields = [
            [-100, vars.n], [-101, vars.i], [-105, vars.informinfo], [-102, vars.c],
            [-108, vars.kact], [-110, vars.mact], [-117, vars.tact], [-111, vars.doact],
            [-109, vars.dmact], [-114, vars.pact], [-103, vars.vcact], [-112, vars.b],
            [-115, h], [-106, vars.d], [-119, mr], [-122, vars.y], [-123, vars.S],
            [-124, vars.C], [-126, vars.M], [-127, np],
        ];
        let sensor_data = ver + bodyFields.map(([id, value]) => field(id, value)).join('');

        const L = 24 ^ Abck.ab(sensor_data);

        const tailFields = [
            [-70, vars.fpValstr], [-80, Abck.ab(vars.fpValstr)], [-116, vars.o9e],
            [-118, L], [-129, vars.w], [-121, ''],
        ];
        sensor_data += tailFields.map(([id, value]) => field(id, value)).join('');

        // the final sensor_data payload is built, but needs to be encoded with Abck.od() and combined with a timestamp and a checksum
        const T = Abck.od(vars.cs, vars.api_public_key).slice(0, 16);
        const D = Math.floor(cfDate() / 36e5);
        const B = cfDate();
        const F = T + Abck.od(D, T) + sensor_data;
        const a = cfDate();

        sensor_data = `${F};${cfDate() - a};8;${cfDate() - B}`;
        return sensor_data;
    } catch (e) {
        console.log(e);
        return null;
    }
}

module.exports = { buildSensor };

if (require.main === module) {
    const HOMEDEPOT = {
        ver: '1.64',
        c: '0,0,0,1,1215,-1,0;0,-1,0,0,1732,-1,0;0,-1,0,0,1143,-1,0;',
        informinfo: '0,0,0,1,1215,-1,0;0,-1,0,0,1732,-1,0;0,-1,0,0,1143,-1,0;',
        b: 'https://www.homedepot.com/',
    };

    const mrLines = fs.readFileSync('./mr.txt', 'utf-8').split('\n');       // mr pool: pre-captured, rotated per request
    const deviceProfiles = Object.values(JSON.parse(fs.readFileSync('finished_data.json'))); // collected browser fingerprints

    let cookieIndex = 1;
    setInterval(() => {
        const profile = deviceProfiles[Math.floor(Math.random() * deviceProfiles.length)];
        const mr = mrLines[Math.floor(Math.random() * mrLines.length)];
        const sensor_data = buildSensor('XXXXXXXX', cookieIndex, mr, profile, HOMEDEPOT);
        if (sensor_data) {
            fs.appendFile('sensor_datas.txt', sensor_data + '\n', (err) => { if (err) throw err; });
            console.log('\x1b[32m', `[Cookie ${cookieIndex}]Sensor Generated`);
        } else {
            console.log('\x1b[31m', `[Cookie ${cookieIndex}]Sensor Error`);
        }
        cookieIndex++;
    }, 0);
}
