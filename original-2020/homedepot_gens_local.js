const Abck = require('abck').default;
const { app, BrowserWindow } = require('electron');
var mysql = require('mysql');
const initMyTls = require('mytls');
var Cookie = require('request-cookies').Cookie;
const fs = require('fs');
var querystring = require('querystring');
const axios = require('axios')
var request = require('request');
const tlsExpert = require("./tlsexpert")



fp = {
    r: 'dis',
    pluginInfo: function () {
        return ',7,8'
    },
    sessionStorageKey: function () {
        return true
    },
    localStorageKey: function () {
        return true
    },
    indexedDbKey: function () {
        return true
    },
    timezoneOffsetKey: function () {
        return (new Date).getTimezoneOffset()
    },
    webrtcKey: function () {
        return true
    },
    a: function () {
        return '30'
    },
    e: function () {
        return '30'
    },
    n: function () {
        return true
    },
    o: function () {
        return false
    },
    m: function () {
        return '-1'
    }
}

function ir() {
    start_ts = Date.now ? Date.now() : +new Date, kact = '', ke_cnt = 0, ke_vel = 0, mact = '', mme_cnt = 0, mduce_cnt = 0, me_vel = 0, pact = '', pme_cnt = 0, pduce_cnt = 0, pe_vel = 0, tact = '', tme_cnt = 0, tduce_cnt = 0, te_vel = 0, doact = '', doe_cnt = 0, doe_vel = 0, dmact = '', dme_cnt = 0, dme_vel = 0, vcact = '', vc_cnt = 0, aj_indx = 0, aj_ss = 0, aj_type = -1, aj_indx_doact = 0, aj_indx_dmact = 0, aj_indx_tact = 0, me_cnt = 0, pe_cnt = 0, te_cnt = 0, nav_perm = '', brv = 0, hbCalc = !1, fmh = '', fmz = '', ssh = '', wv = '', wr = '', weh = '', wl = 0
}

ir()

funcs = {
    random_range: function (min, max) {
        return Math.floor(Math.random() * (max - min) + min);
    },
    sleep: function (ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
    get_cf_date: function () {
        return Date.now ? Date.now() : +new Date
    },
    sd_debug: function (a) {
        if (!bmak.js_post) {
            var t = a;
            'string' == typeof _sd_trace ? _sd_trace += t : _sd_trace = t
        }
    },
    pi: function (a) {
        return parseInt(a)
    },
    ff: function (a) {
        return String.fromCharCode(a)
    },
    jrs: function (a) {
        for (var t = Math.floor(1e5 * Math.random() + 1e4), e = String(a * t), n = 0, o = [], m = e.length >= 18; o.length < 6;) o.push(parseInt(e.slice(n, n + 2))), n = m ? n + 3 : n + 2;
        return [t, funcs.cal_dis(o)]
    },
    cal_dis: function (a) {
        var t = a[0] - a[1],
            e = a[2] - a[3],
            n = a[4] - a[5],
            o = Math.sqrt(t * t + e * e + n * n);
        return Math.floor(o)
    },
    x2: function () {
        var a = funcs.ff(),
            t = a(98) + a(109) + a(97) + a(107),
            e = a(103) + a(101) + a(116) + a(95) + a(99) + a(102) + a(95) + a(100) + a(97) + a(116) + a(101),
            n = window[t][e],
            o = 0;
        return 'function' == typeof n && (o = n()), o
    },
    cc: function (a) {
        var t = a % 4;
        2 == t && (t = 3);
        var e = 42 + t,
            n = function (a, t) {
                return 0
            };
        if (42 == e) var n = function (a, t) {
            return a * t
        };
        else if (43 == e) var n = function (a, t) {
            return a + t
        };
        else var n = function (a, t) {
                return a - t
            };
        return n
    },
    o9: function (d3) {
        let a = d3;
        for (var t = a, e = funcs.pi(funcs.ff(51)), n = 0; n < 5; n++) {
            var o = funcs.pi(a / Math.pow(10, n)) % 10,
                m = o + 1;
            op = funcs.cc(o), t = op(t, m)
        }
        o9 = t * e
        return o9
    },
    
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }



async function first_request() {
    var jar = request.jar();
    var options = {
        'method': 'GET',
        'url': 'https://www.homedepot.com/public/1c2936904no201d56f0af65ce8038a3',
        jar,
        'headers': {
          'authority': 'www.homedepot.com',
          'pragma': 'no-cache',
          'cache-control': 'no-cache',
          'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/85.0.4183.102 Safari/537.36',
          'accept': '*/*',
          'dnt': '1',
          'sec-fetch-site': 'same-origin',
          'sec-fetch-mode': 'no-cors',
          'sec-fetch-dest': 'script',
          'referer': 'https://www.homedepot.com/',
          'accept-language': 'en-US,en;q=0.9'
        }
      };
    

    return new Promise(function(resolve, reject) {
        request.post(options, function (error, response) {
            resolve(jar);
        })})
    .catch(function(error) {
          console.log('node error')
      })



}


// mr
var big_mr_chunk = fs.readFileSync("./mr.txt").toString('utf-8');
let mr_array = big_mr_chunk.split("\n");
const random_for_mr = Math.floor(Math.random() * mr_array.length);
var mr = mr_array[random_for_mr];


// fp values
let rawdata = fs.readFileSync('finished_data.json');
let student = JSON.parse(rawdata);
const values1 = Object.values(student)

// proxies
// var proxy_array = [
//     '[redacted-ip]:14888',
//     '[redacted-ip]:14888',
//     '[redacted-ip]:14888',
//     '[redacted-ip]:14888',
//     '[redacted-ip]:14888',
//     '[redacted-ip]:14888',
//     '[redacted-ip]:14888',
//     '[redacted-ip]:14888',
//     '[redacted-ip]:14888',
//     '[redacted-ip]:14888'
// ]


function executor(){
    var indexxx = 1
    setInterval(function(){
        // var random_for_proxy = Math.floor(Math.random() * proxy_array.length);
        // var proxy = proxy_array[random_for_proxy]
        run_all(values1, indexxx)
        indexxx++
    }, 20);   
}

executor()

// var random_for_proxy = Math.floor(Math.random() * proxy_array.length);
// var proxy = proxy_array[random_for_proxy]

//run_all(values1, 1)

async function run_all(values1, indexxx) {
    var jar = await first_request();
    var values = values1
    var random_for_collector_data = Math.floor(Math.random() * values.length);
    var rCFP_array = values[random_for_collector_data]['rCFP'];
    var fmh = values[random_for_collector_data]['fmh']
    var fmz = values[random_for_collector_data]['fmz']
    var np = values[random_for_collector_data]['np']
    var ssh = values[random_for_collector_data]['ssh']
    var wv = values[random_for_collector_data]['wv']
    var wr = values[random_for_collector_data]['wr']
    var weh = values[random_for_collector_data]['weh']
    var wl = values[random_for_collector_data]['wl']
    var canvas1 = values[random_for_collector_data]['canvas']['value1']
    var canvas2 = values[random_for_collector_data]['canvas']['value2']
    var availWidth = values[random_for_collector_data]['data']['availWidth']
    var availHeight = values[random_for_collector_data]['data']['availHeight']
    var width = values[random_for_collector_data]['data']['width']
    var height = values[random_for_collector_data]['data']['height']
    var innerWidth = values[random_for_collector_data]['innerWidth']
    var innerHeight = values[random_for_collector_data]['innerHeight']
    var outerWidth = values[random_for_collector_data]['outerWidth']
    var userAgent = values[random_for_collector_data]['navigator']['userAgent']
    var cookie = jar._jar.store.idx['homedepot.com']['/']['_abck'].value
    var ending = await make_sensor(cookie, indexxx, jar, mr, np, rCFP_array, fmh, fmz, ssh, wv, wr, weh, wl, canvas1, canvas2, availWidth, availHeight, width, height, innerHeight, innerWidth, outerWidth, userAgent)     
    return new Promise(function(resolve, reject) {
        resolve(ending)
    }).catch(function(error) {
        console.log('node error')
    })}


async function make_sensor(cookie, indexxx, jar, mr, np, rCFP_array, fmh, fmz, ssh, wv, wr, weh, wl, canvas1, canvas2, availWidth, availHeight, width, height, innerHeight, innerWidth, outerWidth, userAgent) {
    try {
        vars = {
            ke_vel: 0,
            me_vel: 0,
            te_vel: 0,
            doe_vel: 0,
            dme_vel: 0,
            pe_vel: 0,
            k: ke_vel + me_vel + doe_vel + dme_vel + te_vel + pe_vel,
            init_time: 0,
            fpcf_td: funcs.random_range(10, 60),
            y1: 2016,
            z1: funcs.pi(start_ts / (2016 * 2016)),
            ke_cnt: 0,
            me_cnt: 0,
            pe_cnt: 0,
            te_cnt: 0,
        //bmak.ta is zero unless using events
            ta: 0,
            n_ck: "0",
            ab_e: Abck.ab(cookie),
            fpcf_rVal: Math.floor(1e3 * Math.random()).toString(),
            p: 30261693,
            l: 'PiZtE',
            u: funcs.jrs(start_ts),
        
            ver: "1.64",
            o9e: funcs.o9(Date.now() % 1e7),
            n: Abck.gd(Date.now(), Date.now() % 1e7, userAgent, {
            availWidth: availWidth,
            availHeight: availHeight,
            width: width,
            height: height,
            innerWidth: innerWidth,
            innerHeight: innerHeight,
            outerWidth: outerWidth,
            }),
            i: 'do_en,dm_en,t_en',
            c: "0,0,0,1,1215,-1,0;0,-1,0,0,1732,-1,0;0,-1,0,0,1143,-1,0;",
            informinfo: "0,0,0,1,1215,-1,0;0,-1,0,0,1732,-1,0;0,-1,0,0,1143,-1,0;",
            kact: '',
            mact: '',
            tact: '',
            doact: '',
            dmact: '',
            pact: '',
            vcact: '',
            b: 'https://www.homedepot.com/',
            d: '9,1',
        

            w: '',
            w: fmh + ',' + fmz + ',' + ssh + ',' + wv + ',' + wr + ',' + weh + ',' + wl,
        
        
            C: '',
            M: '',
            S: '',
            fpValstr: [canvas1, canvas2, fp.r, fp.pluginInfo(), fp.sessionStorageKey(), fp.localStorageKey(), fp.indexedDbKey(), fp.timezoneOffsetKey(), fp.webrtcKey(), fp.a(), fp.e(), fp.n(), fp.o(), fp.m()].join(';'),
            y: '0,0,0,0,1,0,0',
            cs: '0a46G5m17Vrp4o4c',
            api_public_key: 'afSbep8yjnZUjq3aL010jO15Sawj2VZfdYK8uY90uxq' 
        }
        var thingy = Math.floor(Math.random() * (1630 - 700 + 1) + 700);
        var _ = thingy + 1;
        var t = thingy;
        var random_for_rCFP = Math.floor(Math.random() * rCFP_array.length);
        var fpcf_rCFP = rCFP_array[random_for_rCFP];
        var u = vars.u;
        var d2 = funcs.pi(vars.z1 / 23);
        var f_for_the_array = funcs.pi(d2 / 6);
        var v = [vars.ke_vel + 1, vars.me_vel + 32, vars.te_vel + 32, vars.doe_vel, vars.dme_vel, vars.pe_vel, vars.k, t, vars.init_time, start_ts, vars.fpcf_td, d2, vars.ke_cnt, vars.me_cnt, f_for_the_array, vars.pe_cnt, vars.te_cnt, _, vars.ta, vars.n_ck, cookie, Abck.ab(cookie), vars.fpcf_rVal, fpcf_rCFP, vars.p, vars.l, u[0], u[1]]
        var h = v.join(',');
    
        sensor_data = vars.ver + '-1,2,-94,-100,' + vars.n + '-1,2,-94,-101,' + vars.i + '-1,2,-94,-105,' + vars.informinfo + '-1,2,-94,-102,' + vars.c + '-1,2,-94,-108,' + vars.kact + '-1,2,-94,-110,' + vars.mact + '-1,2,-94,-117,' + vars.tact + '-1,2,-94,-111,' + vars.doact + '-1,2,-94,-109,' + vars.dmact + '-1,2,-94,-114,' + vars.pact + '-1,2,-94,-103,' + vars.vcact + '-1,2,-94,-112,' + vars.b + '-1,2,-94,-115,' + h + '-1,2,-94,-106,' + vars.d, sensor_data = sensor_data + '-1,2,-94,-119,' + mr + '-1,2,-94,-122,' + vars.y + '-1,2,-94,-123,' + vars.S + '-1,2,-94,-124,' + vars.C + '-1,2,-94,-126,' + vars.M + '-1,2,-94,-127,' + np;
        var L = 24 ^ Abck.ab(sensor_data);
        sensor_data = sensor_data + '-1,2,-94,-70,' + vars.fpValstr + '-1,2,-94,-80,' + Abck.ab(vars.fpValstr) + '-1,2,-94,-116,' + vars.o9e + '-1,2,-94,-118,' + L + '-1,2,-94,-129,' + vars.w + '-1,2,-94,-121,';
    
        var T = Abck.od(vars.cs, vars.api_public_key).slice(0, 16)
        var D = Math.floor(funcs.get_cf_date() / 36e5)
        var B = funcs.get_cf_date()
        var F = T + Abck.od(D, T) + sensor_data;
        var a = funcs.get_cf_date();
    
        sensor_data = F + ';' + (funcs.get_cf_date() - a) + ';' + '8' + ';' + (funcs.get_cf_date() - B)

        var options = {
            'method': 'POST',
            'url': 'https://www.homedepot.com/public/1c2936904no201d56f0af65ce8038a3',
            jar,
            'headers': {
              'authority': 'www.homedepot.com',
              'pragma': 'no-cache',
              'cache-control': 'no-cache',
              'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/85.0.4183.102 Safari/537.36',
              'content-type': 'text/plain;charset=UTF-8',
              'accept': '*/*',
              'origin': 'https://www.homedepot.com',
              'sec-fetch-site': 'same-origin',
              'sec-fetch-mode': 'cors',
              'sec-fetch-dest': 'empty',
              'referer': 'https://www.homedepot.com/',
              'accept-language': 'en-US,en;q=0.9',
              'dnt': '1'
            },
            body: `{\"sensor_data\":\"${sensor_data}\"}`
          
          };
        
        request.post(options, function (error, response) {
            if (error) {
                console.log(error)
            } else {
                var final_cookie = jar._jar.store.idx['homedepot.com']['/']['_abck'].value
                if (final_cookie.includes('==')) {
                    console.log("\x1b[32m", `[Cookie ${indexxx}]Valid`)
                    var manstr = final_cookie + '\n'
                    fs.appendFile('exportedcookies.txt', manstr, (err) => {
                        if (err) throw err;
                    });
                } else {
                    console.log('\x1b[31m', `[Cookie ${indexxx}]Invalid`)
                }
            }})

        return new Promise(function(resolve, reject) {
                resolve('success');
        }).catch(function(error) {
            console.log('node error')
        })

    } catch (e) {
        console.log(e)
    }
    
}
