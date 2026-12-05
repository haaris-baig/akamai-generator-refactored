'use strict';
// cookie_gen.js: end-to-end request-based cookie generator for American Eagle / ae.com
// (no custom TLS). Fetches an initial _abck cookie, builds sensor_data via buildSensor(),
// posts it back, and checks whether the returned cookie cleared.
//
// Uses the open-source `abck` package (through sensor_generator) and a local device
// fingerprint corpus gathered with a collector script (not included).

const fs = require('fs');
const request = require('request');
const { buildSensor } = require('./sensor_generator');

// the target site details
const siteConfig = {
    ver: '1.65',
    c: '',
    informinfo: '',
    b: 'https://www.ae.com/',
    endpoint: 'https://www.ae.com/resources/1b92be241drn178dc6bc1d709ca46451',
    cookieDomain: 'ae.com',
};

// mr & device data (loaded once)
const mrLines = fs.readFileSync('./mr.txt', 'utf-8').split('\n'); // mr pool: pre-captured, rotated per request
const deviceProfiles = Object.values(JSON.parse(fs.readFileSync('finished_data.json'))); // collected browser fingerprints

// Build request headers for a target and phase ('initialFetch' | 'submit'), sharing the common set.
function headers(target, phase) {
    const { hostname, origin } = new URL(target.b);
    const base = {
        'authority': hostname,
        'pragma': 'no-cache',
        'cache-control': 'no-cache',
        'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/85.0.4183.102 Safari/537.36',
        'accept': '*/*',
        'sec-fetch-site': 'same-origin',
        'referer': target.b,
        'accept-language': 'en-US,en;q=0.9',
        'dnt': '1',
    };
    if (phase === 'initialFetch') {
        return { ...base, 'sec-fetch-mode': 'no-cors', 'sec-fetch-dest': 'script' };
    }
    return { ...base, 'content-type': 'text/plain;charset=UTF-8', 'origin': origin, 'sec-fetch-mode': 'cors', 'sec-fetch-dest': 'empty' };
}

// Get the current _abck cookie from the request jar
function getAbck(jar, target) {
    return jar._jar.store.idx[target.cookieDomain]['/']['_abck'].value;
}

// GET the Akamai script endpoint to fetch an initial _abck cookie.
function fetchInitialCookie(target) {
    const jar = request.jar();
    const options = { method: 'GET', url: target.endpoint, jar, headers: headers(target, 'initialFetch') };
    return new Promise((resolve) => request(options, () => resolve(jar)));
}

// POST the generated sensor_data back to the endpoint.
function submitSensor(target, jar, sensor_data) {
    const options = {
        method: 'POST',
        url: target.endpoint,
        jar,
        headers: headers(target, 'submit'),
        body: JSON.stringify({ sensor_data }),
    };
    return new Promise((resolve, reject) => request(options, (error) => (error ? reject(error) : resolve())));
}

// A returned _abck containing "==" is invalid.
const isValid = (cookie) => !cookie.includes('==');

async function generateCookie(profiles, cookieIndex) {
    const jar = await fetchInitialCookie(siteConfig);

    // fresh random fingerprint and mr blob each call
    const profile = profiles[Math.floor(Math.random() * profiles.length)];
    const mr = mrLines[Math.floor(Math.random() * mrLines.length)];

    const cookie = getAbck(jar, siteConfig);
    const sensor_data = buildSensor(cookie, cookieIndex, mr, profile, siteConfig);
    if (!sensor_data) return;

    try {
        await submitSensor(siteConfig, jar, sensor_data);
    } catch (error) {
        console.log(error);
        return;
    }

    const finalCookie = getAbck(jar, siteConfig);
    if (isValid(finalCookie)) {
        console.log('\x1b[32m', `[Cookie ${cookieIndex}]Valid`);
        fs.appendFile('exportedcookies.txt', finalCookie + '\n', (err) => { if (err) throw err; });
    } else {
        console.log('\x1b[31m', `[Cookie ${cookieIndex}]Invalid`);
    }
}

function run() {
    let cookieIndex = 1;
    setInterval(() => {
        generateCookie(deviceProfiles, cookieIndex);
        cookieIndex++;
    }, 20);
}

run();
