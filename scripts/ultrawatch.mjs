#!/usr/bin/env node

// src/cli.ts
import { existsSync as existsSync11, readFileSync as readFileSync12, realpathSync as realpathSync2, statSync as statSync9, writeFileSync } from "fs";
import { join as join16, resolve as resolve7 } from "path";
import { pathToFileURL as pathToFileURL3 } from "url";

// src/check.ts
import { existsSync, readFileSync as readFileSync2 } from "fs";
import { basename as basename6, dirname as dirname3, join as join2, resolve as resolve5 } from "path";

// src/vendor/webindex-engine.mjs
import { tmpdir } from "os";
import { join } from "path";
import { spawn, spawnSync } from "child_process";
import { readdirSync, readFileSync } from "fs";
import { inflateRawSync as inflateRawSync2 } from "zlib";
import { createHash } from "crypto";
import { spawn as spawn3, spawnSync as spawnSync2 } from "child_process";
import { mkdtempSync as mkdtempSync2, readdirSync as readdirSync2, readFileSync as readFileSync3, rmSync as rmSync2, writeFileSync as writeFileSync2 } from "fs";
import { tmpdir as tmpdir3 } from "os";
import { join as join3 } from "path";
import { existsSync as existsSync2, readFileSync as readFileSync4, writeFileSync as writeFileSync3 } from "fs";
import { join as join4 } from "path";
import { mkdirSync, renameSync, unlinkSync, writeFileSync as writeFileSync4 } from "fs";
import { chmodSync, lstatSync, mkdirSync as mkdirSync2 } from "fs";
import { dirname } from "path";
import { randomUUID } from "crypto";
import {
  constants,
  copyFileSync,
  existsSync as existsSync3,
  linkSync,
  lstatSync as lstatSync2,
  mkdirSync as mkdirSync3,
  readdirSync as readdirSync3,
  readFileSync as readFileSync5,
  renameSync as renameSync2,
  rmdirSync,
  rmSync as rmSync3,
  statSync
} from "fs";
import { join as join5 } from "path";
import { readdirSync as readdirSync4, readFileSync as readFileSync6, writeFileSync as writeFileSync5 } from "fs";
import { join as join6, resolve } from "path";
import { accessSync, constants as constants2, copyFileSync as copyFileSync2, existsSync as existsSync4, lstatSync as lstatSync3, mkdirSync as mkdirSync4, readdirSync as readdirSync5, readFileSync as readFileSync7, statSync as statSync2, writeFileSync as writeFileSync6 } from "fs";
import { basename, join as join7, resolve as resolve2 } from "path";
import { createHash as createHash2 } from "crypto";
import { existsSync as existsSync5, readdirSync as readdirSync6, readFileSync as readFileSync8, statSync as statSync3, writeFileSync as writeFileSync7 } from "fs";
import { basename as basename2, dirname as dirname2, extname, join as join8, resolve as resolve3 } from "path";
import { pathToFileURL } from "url";
import { existsSync as existsSync6 } from "fs";
import { basename as basename3, join as join9 } from "path";
import { basename as basename4 } from "path";
import { createHash as createHash3, randomBytes } from "crypto";
import { EventEmitter } from "events";
import { accessSync as accessSync2, constants as constants3, statSync as statSync4 } from "fs";
import { homedir } from "os";
import { posix, win32 } from "path";
import { chmodSync as chmodSync2, copyFileSync as copyFileSync3, existsSync as existsSync7, lstatSync as lstatSync4, mkdirSync as mkdirSync5, readdirSync as readdirSync7, readFileSync as readFileSync9, realpathSync, rmSync as rmSync4, statSync as statSync5, writeFileSync as writeFileSync8 } from "fs";
import { homedir as homedir2 } from "os";
import { basename as basename5, join as join10, resolve as resolve4, sep } from "path";
import { randomUUID as randomUUID2 } from "crypto";
import { appendFileSync, closeSync, existsSync as existsSync8, linkSync as linkSync2, openSync, readFileSync as readFileSync10, renameSync as renameSync3, rmSync as rmSync5, statSync as statSync6, unlinkSync as unlinkSync2, writeSync } from "fs";
import { join as join11 } from "path";
import { spawn as nodeSpawn } from "child_process";
import { mkdir, open, readFile, rename, rm, stat, writeFile } from "fs/promises";
import { existsSync as existsSync9, statSync as statSync7 } from "fs";
import { isAbsolute as isAbsolute2, join as join12 } from "path";
import { join as join13 } from "path";
import { createHash as createHash4 } from "crypto";
import { createContext, Script } from "vm";
import { promisify } from "util";
import { gunzip } from "zlib";
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
function configure(next) {
  if (!next.envPrefix || !/^[A-Z][A-Z0-9_]*$/.test(next.envPrefix)) {
    throw new Error(`webindex: envPrefix must be UPPER_SNAKE, got ${JSON.stringify(next.envPrefix)}`);
  }
  if (!next.name || !next.cli) {
    throw new Error("webindex: configure() requires both `name` and `cli`");
  }
  current = { ...next };
}
function brand() {
  return current;
}
function userTmpDir(...segments) {
  const uid = typeof process.getuid === "function" ? process.getuid() : void 0;
  return join(tmpdir(), uid === void 0 ? current.name : `${current.name}-${uid}`, ...segments);
}
function envName(suffix) {
  return `${current.envPrefix}_${suffix}`;
}
function env(suffix) {
  const raw = process.env[envName(suffix)];
  if (typeof raw !== "string") return void 0;
  const trimmed = raw.trim();
  return trimmed ? trimmed : void 0;
}
function envFlag(suffix) {
  const v = env(suffix);
  if (v === void 0) return false;
  const lower = v.toLowerCase();
  return lower !== "0" && lower !== "false" && lower !== "no" && lower !== "off";
}
function envInt(suffix, def, min = 0, max = Number.MAX_SAFE_INTEGER) {
  const raw = env(suffix);
  if (raw === void 0) return def;
  const n = Number(raw);
  if (!Number.isFinite(n)) return def;
  return Math.min(max, Math.max(min, Math.trunc(n)));
}
var DEFAULT_BRAND;
var current;
var MAX_TIMER_MS;
var init_brand = __esm({
  "src/brand.ts"() {
    "use strict";
    DEFAULT_BRAND = {
      name: "webindex",
      envPrefix: "WEBINDEX",
      cli: "webindex",
      contactUrl: "https://github.com/maxgfr/webindex"
    };
    current = { ...DEFAULT_BRAND };
    MAX_TIMER_MS = 2 ** 31 - 1;
  }
});
var MAX_STREAM_BYTES;
var MAX_TOTAL_BYTES;
var DICT_WINDOW;
var WIN_ANSI_C1;
var MAC_ROMAN_RE;
var winAnsi;
var macRoman;
var ESCAPES;
var isWhite;
var isDelimiter;
var lineEnd;
var isHexDigit;
var isNumberChar;
var Lexer;
var TOO_BIG;
var NOT_TEXT_RE;
var init_native = __esm({
  "src/pdf/native.ts"() {
    "use strict";
    MAX_STREAM_BYTES = 32 * 1024 * 1024;
    MAX_TOTAL_BYTES = 128 * 1024 * 1024;
    DICT_WINDOW = 4096;
    WIN_ANSI_C1 = [
      8364,
      8226,
      8218,
      402,
      8222,
      8230,
      8224,
      8225,
      710,
      8240,
      352,
      8249,
      338,
      8226,
      381,
      8226,
      8226,
      8216,
      8217,
      8220,
      8221,
      8226,
      8211,
      8212,
      732,
      8482,
      353,
      8250,
      339,
      8226,
      382,
      376
    ];
    MAC_ROMAN_RE = /\/Encoding\s*\/MacRomanEncoding\b/;
    winAnsi = (bytes) => bytes.replace(/[\x7f-\x9f]/g, (c) => c === "\x7F" ? "\u2022" : String.fromCharCode(WIN_ANSI_C1[c.charCodeAt(0) - 128]));
    macRoman = (bytes) => /[\x80-\xff]/.test(bytes) ? new TextDecoder("macintosh").decode(Buffer.from(bytes, "latin1")) : bytes;
    ESCAPES = { n: "\n", r: "\r", t: "	", b: "\b", f: "\f", "(": "(", ")": ")", "\\": "\\" };
    isWhite = (c) => c === 32 || c === 10 || c === 13 || c === 9 || c === 12 || c === 0;
    isDelimiter = (c) => c === 40 || c === 41 || c === 60 || c === 62 || c === 91 || c === 93 || c === 123 || c === 125 || c === 47 || c === 37;
    lineEnd = (s, i) => {
      while (i < s.length && s.charCodeAt(i) !== 10 && s.charCodeAt(i) !== 13) i++;
      return i;
    };
    isHexDigit = (c) => c >= 48 && c <= 57 || c >= 65 && c <= 70 || c >= 97 && c <= 102;
    isNumberChar = (c) => c >= 48 && c <= 57 || c === 45 || c === 43 || c === 46;
    Lexer = class {
      constructor(s) {
        this.s = s;
      }
      s;
      // Cleared by the first literal string whose parentheses never balance: from
      // then on strings are read flat, which is what every string was before
      // nesting was supported, and costs no more than the next parenthesis.
      nested = true;
      // Cleared by the first array that runs to the end of the stream. Every later
      // `[` is scanned through the same segmentation and reaches the same end, so
      // scanning them would re-pay the whole stream each time.
      arrays = true;
      /** End (exclusive) of the literal string opening at `i`, or -1. */
      stringEnd(i) {
        const s = this.s;
        if (this.nested) {
          let depth = 0;
          for (let j = i; j < s.length; j++) {
            const c = s.charCodeAt(j);
            if (c === 92) j++;
            else if (c === 40) depth++;
            else if (c === 41 && --depth === 0) return j + 1;
          }
          this.nested = false;
        }
        for (let j = i + 1; j < s.length; j++) {
          const c = s.charCodeAt(j);
          if (c === 92) j++;
          else if (c === 41) return j + 1;
          else if (c === 40) return -1;
        }
        return -1;
      }
      /** End (exclusive) of the hex string opening at `i`, or -1. */
      hexEnd(i) {
        const s = this.s;
        for (let j = i + 1; j < s.length; j++) {
          const c = s.charCodeAt(j);
          if (c === 62) return j + 1;
          if (!isHexDigit(c) && !isWhite(c)) return -1;
        }
        return -1;
      }
      /**
       * The array opening at `i`: its strings and numbers, and where it ends.
       *
       * A `]` inside one of its strings does not close it. That detail is
       * load-bearing: `[(] and gated recurrent [)-250(7)]` truncated at the inner
       * `]` silently dropped the rest of the array — on a real paper, whole clauses
       * from the middle of sentences, leaving fluent, citable prose.
       */
      array(i) {
        if (!this.arrays) return void 0;
        const s = this.s;
        const items = [];
        for (let j = i + 1; j < s.length; ) {
          const c = s.charCodeAt(j);
          if (c === 93) return { end: j + 1, items };
          if (c === 37) {
            j = lineEnd(s, j);
            continue;
          }
          const end = c === 40 ? this.stringEnd(j) : c === 60 ? this.hexEnd(j) : -1;
          if (end > 0) {
            items.push(s.slice(j, end));
            j = end;
          } else if (isNumberChar(c)) {
            let e = j + 1;
            while (e < s.length && isNumberChar(s.charCodeAt(e))) e++;
            items.push(Number(s.slice(j, e)));
            j = e;
          } else j++;
        }
        this.arrays = false;
        return void 0;
      }
    };
    TOO_BIG = /* @__PURE__ */ Symbol("too big");
    NOT_TEXT_RE = /\/Subtype\s*\/Image\b|\/Length[123]\b/;
  }
});
var MIN_CHARS_FOR_SHAPE_CHECKS;
var CONTROL_RATIO_MAX;
var REPLACEMENT_RATIO_MAX;
var LONGEST_RUN_MAX;
var LETTER_RATIO_MIN;
var REPLACEMENT_CODE;
var SPACE_RE;
var isSpace;
var LETTER_RE;
var isRuleChar;
var NO_TEXT_LAYER;
var init_quality = __esm({
  "src/pdf/quality.ts"() {
    "use strict";
    MIN_CHARS_FOR_SHAPE_CHECKS = 200;
    CONTROL_RATIO_MAX = 5e-3;
    REPLACEMENT_RATIO_MAX = 5e-3;
    LONGEST_RUN_MAX = 300;
    LETTER_RATIO_MIN = 0.5;
    REPLACEMENT_CODE = 65533;
    SPACE_RE = /\s/;
    isSpace = (c) => c < 128 ? c === 32 || c >= 9 && c <= 13 : SPACE_RE.test(String.fromCharCode(c));
    LETTER_RE = /[\p{L}\p{N}]/u;
    isRuleChar = (c) => c === 95 || c === 45 || c === 46 || c === 61;
    NO_TEXT_LAYER = "no text layer (scanned or image-only PDF?)";
  }
});
function addChild(tree, parent, child) {
  const siblings = tree.get(parent);
  if (siblings) siblings.push(child);
  else tree.set(parent, [child]);
}
function treeFromProc() {
  let entries;
  try {
    entries = readdirSync("/proc");
  } catch {
    return void 0;
  }
  const tree = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    if (!/^\d+$/.test(entry)) continue;
    let stat2;
    try {
      stat2 = readFileSync(`/proc/${entry}/stat`, "latin1");
    } catch {
      continue;
    }
    const ppid = Number(stat2.slice(stat2.lastIndexOf(")") + 2).split(" ")[1]);
    if (ppid > 0) addChild(tree, ppid, Number(entry));
  }
  return tree;
}
function treeFromPs() {
  const r = spawnSync("ps", ["-A", "-o", "pid=,ppid="], { encoding: "utf8", timeout: 5e3 });
  if (r.status !== 0 || !r.stdout) return void 0;
  const tree = /* @__PURE__ */ new Map();
  for (const line of r.stdout.split("\n")) {
    const [pid, ppid] = line.trim().split(/\s+/).map(Number);
    if (pid && ppid) addChild(tree, ppid, pid);
  }
  return tree;
}
function descendants(pid) {
  const tree = (process.platform === "linux" ? treeFromProc() : void 0) ?? treeFromPs();
  if (!tree) return [];
  const found = /* @__PURE__ */ new Set();
  const queue2 = [pid];
  while (queue2.length) {
    for (const child of tree.get(queue2.shift()) ?? []) {
      if (found.has(child) || child === pid) continue;
      found.add(child);
      queue2.push(child);
    }
  }
  return [...found];
}
function killTree(child) {
  try {
    if (process.platform === "win32" && child.pid) {
      spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore", windowsHide: true }).on("error", () => child.kill("SIGKILL"));
    } else {
      const pids = child.pid ? descendants(child.pid) : [];
      child.kill("SIGKILL");
      for (const pid of pids) {
        try {
          process.kill(pid, "SIGKILL");
        } catch {
        }
      }
    }
  } catch {
    child.kill("SIGKILL");
  }
  child.stdin?.destroy();
  child.stdout?.destroy();
  child.stderr?.destroy();
  child.unref();
}
var init_process_tree = __esm({
  "src/process-tree.ts"() {
    "use strict";
  }
});
var PDF_INSPECTOR_SPEC;
var ANYDOC_SPEC;
var MAX_STDOUT_BYTES;
var STDERR_END_CHARS;
var init_exec = __esm({
  "src/pdf/exec.ts"() {
    "use strict";
    init_brand();
    init_process_tree();
    PDF_INSPECTOR_SPEC = "@firecrawl/pdf-inspector@1.27.1";
    ANYDOC_SPEC = "@firecrawl/anydoc@0.1.9";
    MAX_STDOUT_BYTES = 24 * 1024 * 1024;
    STDERR_END_CHARS = 1024;
  }
});
var DEFAULT_TIMEOUT_MS;
var DEFAULT_MAX_DOCS;
var DEFAULT_LANG;
var spent;
var init_ocr = __esm({
  "src/pdf/ocr.ts"() {
    "use strict";
    init_brand();
    init_exec();
    DEFAULT_TIMEOUT_MS = 3e5;
    DEFAULT_MAX_DOCS = 3;
    DEFAULT_LANG = "eng";
    spent = 0;
  }
});
function whenOnlineAgain(forget2) {
  onlineAgain.push(forget2);
}
function cacheMode() {
  return { ...mode };
}
function offlineRefusal(url) {
  if (!mode.offline) return void 0;
  let host;
  try {
    host = new URL(url).hostname;
  } catch {
    return void 0;
  }
  return LOOPBACK_HOST.test(host) ? void 0 : `offline: ${host} was not asked`;
}
var mode;
var onlineAgain;
var LOOPBACK_HOST;
var init_cache_mode = __esm({
  "src/cache-mode.ts"() {
    "use strict";
    mode = { refresh: false, offline: false };
    onlineAgain = [];
    LOOPBACK_HOST = /^(?:localhost|(?:.+\.)?localhost|127(?:\.\d{1,3}){3}|\[::1\])$/i;
  }
});
var AMBIGUOUS_TYPES;
var init_mime = __esm({
  "src/mime.ts"() {
    "use strict";
    AMBIGUOUS_TYPES = /* @__PURE__ */ new Set([
      "",
      "application/octet-stream",
      "binary/octet-stream",
      "application/x-download",
      "application/force-download",
      "application/download",
      "application/unknown",
      "application/zip",
      "application/x-zip-compressed"
    ]);
  }
});
var CHARSET_IN_CONTENT_TYPE;
var UTF16_LABELS;
var META_TAG;
var TAG_ATTRIBUTE;
var XML_DECLARATION;
var isUtf8Label;
var SNIFFABLE_MIME;
var CP1252_C1;
var CP1252_LABELS;
var CP1252_C1_RANGE;
var cp1252C1;
var init_charset = __esm({
  "src/charset.ts"() {
    "use strict";
    init_mime();
    CHARSET_IN_CONTENT_TYPE = /charset\s*=\s*["']?([a-z0-9_:.+-]+)/i;
    UTF16_LABELS = /* @__PURE__ */ new Set(["utf-16", "utf-16le", "utf-16be", "unicode", "unicodefeff", "unicodefffe", "ucs-2", "csunicode", "iso-10646-ucs-2"]);
    META_TAG = /<!--(?:-?>|[\s\S]*?(?:-->|$))|<meta\b(?:[^>"']|"[^"]*(?:"|$)|'[^']*(?:'|$))*(?:>|$)/gi;
    TAG_ATTRIBUTE = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)(?:"|$)|'([^']*)(?:'|$)|([^\s"'=<>`]+)))?/g;
    XML_DECLARATION = /^\s*<\?xml\b[^>]*?\bencoding\s*=\s*["']([A-Za-z0-9._:-]+)["']/;
    isUtf8Label = (label) => label === "utf-8" || label === "utf8";
    SNIFFABLE_MIME = /* @__PURE__ */ new Set(["text/html", "application/xhtml+xml", ...AMBIGUOUS_TYPES]);
    CP1252_C1 = [
      8364,
      129,
      8218,
      402,
      8222,
      8230,
      8224,
      8225,
      710,
      8240,
      352,
      8249,
      338,
      141,
      381,
      143,
      144,
      8216,
      8217,
      8220,
      8221,
      8226,
      8211,
      8212,
      732,
      8482,
      353,
      8250,
      339,
      157,
      382,
      376
    ];
    CP1252_LABELS = /* @__PURE__ */ new Set([
      "windows-1252",
      "cp1252",
      "cp-1252",
      "x-cp1252",
      "ansi_x3.4-1968",
      "iso-8859-1",
      "iso8859-1",
      "latin1",
      "l1",
      "us-ascii",
      "ascii"
    ]);
    CP1252_C1_RANGE = /[\x80-\x9f]/g;
    cp1252C1 = (c) => String.fromCharCode(CP1252_C1[c.charCodeAt(0) - 128]);
  }
});
function numericChar(n) {
  if (n >= 128 && n <= 159) return String.fromCodePoint(CP1252_C1[n - 128]);
  if (n === 0 || !(n <= 1114111) || n >= 55296 && n <= 57343) return "\uFFFD";
  return charFor(n);
}
function decodeEntities(s) {
  return decode(s, true);
}
function decode(s, bare32) {
  return s.replace(INVISIBLE_LITERAL, "").replace(ENTITY_RE, (m, ref, semicolon, at, all) => {
    if (!semicolon && !bare32) return m;
    if (ref[0] === "#") return numericChar(ref[1] === "x" || ref[1] === "X" ? Number.parseInt(ref.slice(2), 16) : Number(ref.slice(1)));
    if (!semicolon && (!BARE_NAMES.has(ref) || all[at + m.length] === "=")) return m;
    return ENTITY_BY_NAME.get(ref) ?? m;
  });
}
var NAMED;
var INVISIBLE;
var INVISIBLE_LITERAL;
var NO_BREAK_SPACE;
var charFor;
var ENTITY_BY_NAME;
var BARE_NAMES;
var ENTITY_RE;
var init_entities = __esm({
  "src/entities.ts"() {
    "use strict";
    init_charset();
    NAMED = `
  quot 22 amp 26 apos 27 lt 3c gt 3e QUOT 22 AMP 26 LT 3c GT 3e COPY a9 REG ae
  nbsp a0 iexcl a1 cent a2 pound a3 curren a4 yen a5 brvbar a6 sect a7 uml a8 copy a9 ordf aa laquo ab not ac shy ad reg ae macr af
  deg b0 plusmn b1 sup2 b2 sup3 b3 acute b4 micro b5 para b6 middot b7 cedil b8 sup1 b9 ordm ba raquo bb frac14 bc frac12 bd frac34 be iquest bf
  Agrave c0 Aacute c1 Acirc c2 Atilde c3 Auml c4 Aring c5 AElig c6 Ccedil c7 Egrave c8 Eacute c9 Ecirc ca Euml cb Igrave cc Iacute cd Icirc ce Iuml cf
  ETH d0 Ntilde d1 Ograve d2 Oacute d3 Ocirc d4 Otilde d5 Ouml d6 times d7 Oslash d8 Ugrave d9 Uacute da Ucirc db Uuml dc Yacute dd THORN de szlig df
  agrave e0 aacute e1 acirc e2 atilde e3 auml e4 aring e5 aelig e6 ccedil e7 egrave e8 eacute e9 ecirc ea euml eb igrave ec iacute ed icirc ee iuml ef
  eth f0 ntilde f1 ograve f2 oacute f3 ocirc f4 otilde f5 ouml f6 divide f7 oslash f8 ugrave f9 uacute fa ucirc fb uuml fc yacute fd thorn fe yuml ff
  OElig 152 oelig 153 Scaron 160 scaron 161 Yuml 178 fnof 192 circ 2c6 tilde 2dc
  Alpha 391 Beta 392 Gamma 393 Delta 394 Epsilon 395 Zeta 396 Eta 397 Theta 398 Iota 399 Kappa 39a Lambda 39b Mu 39c Nu 39d Xi 39e Omicron 39f
  Pi 3a0 Rho 3a1 Sigma 3a3 Tau 3a4 Upsilon 3a5 Phi 3a6 Chi 3a7 Psi 3a8 Omega 3a9
  alpha 3b1 beta 3b2 gamma 3b3 delta 3b4 epsilon 3b5 zeta 3b6 eta 3b7 theta 3b8 iota 3b9 kappa 3ba lambda 3bb mu 3bc nu 3bd xi 3be omicron 3bf
  pi 3c0 rho 3c1 sigmaf 3c2 sigma 3c3 tau 3c4 upsilon 3c5 phi 3c6 chi 3c7 psi 3c8 omega 3c9 thetasym 3d1 upsih 3d2 piv 3d6
  ensp 2002 emsp 2003 thinsp 2009 zwnj 200c zwj 200d lrm 200e rlm 200f ndash 2013 mdash 2014 lsquo 2018 rsquo 2019 sbquo 201a
  ldquo 201c rdquo 201d bdquo 201e dagger 2020 Dagger 2021 bull 2022 hellip 2026 permil 2030 prime 2032 Prime 2033 lsaquo 2039 rsaquo 203a
  oline 203e frasl 2044 euro 20ac image 2111 weierp 2118 real 211c trade 2122 alefsym 2135
  larr 2190 uarr 2191 rarr 2192 darr 2193 harr 2194 crarr 21b5 lArr 21d0 uArr 21d1 rArr 21d2 dArr 21d3 hArr 21d4
  forall 2200 part 2202 exist 2203 empty 2205 nabla 2207 isin 2208 notin 2209 ni 220b prod 220f sum 2211 minus 2212 lowast 2217 radic 221a
  prop 221d infin 221e ang 2220 and 2227 or 2228 cap 2229 cup 222a int 222b there4 2234 sim 223c cong 2245 asymp 2248 ne 2260 equiv 2261
  le 2264 ge 2265 sub 2282 sup 2283 nsub 2284 sube 2286 supe 2287 oplus 2295 otimes 2297 perp 22a5 sdot 22c5
  lceil 2308 rceil 2309 lfloor 230a rfloor 230b lang 27e8 rang 27e9 loz 25ca spades 2660 clubs 2663 hearts 2665 diams 2666
`;
    INVISIBLE = /* @__PURE__ */ new Set([173, 8203, 8204, 8205, 8206, 8207, 8288, 65279]);
    INVISIBLE_LITERAL = /[\u00ad\u2060\ufeff]|\u200b(?![\u0e00-\u0eff\u1000-\u109f\u1780-\u17ff])/g;
    NO_BREAK_SPACE = 160;
    charFor = (cp) => INVISIBLE.has(cp) ? "" : cp === NO_BREAK_SPACE ? " " : String.fromCodePoint(cp);
    ENTITY_BY_NAME = /* @__PURE__ */ new Map();
    BARE_NAMES = /* @__PURE__ */ new Set();
    {
      const parts = NAMED.trim().split(/\s+/);
      for (let i = 0; i < parts.length; i += 2) {
        const cp = Number.parseInt(parts[i + 1], 16);
        ENTITY_BY_NAME.set(parts[i], charFor(cp));
        if (cp <= 255 && parts[i] !== "apos") BARE_NAMES.add(parts[i]);
      }
    }
    ENTITY_RE = /&(#[xX][0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*)(;?)/g;
  }
});
function closeTagRe(name) {
  let re = CLOSE_TAG_RE.get(name);
  if (!re) CLOSE_TAG_RE.set(name, re = new RegExp(closeTagSource(name), "gi"));
  return re;
}
function htmlAttributes(tag) {
  const attrs = /* @__PURE__ */ new Map();
  for (const m of tag.matchAll(/(?<![^\s"'<>/=])([^\s"'<>/=]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g)) {
    const name = m[1].toLowerCase();
    if (!attrs.has(name)) attrs.set(name, m[2] ?? m[3] ?? m[4] ?? "");
  }
  return attrs;
}
function implicitHeadEnd(html, from) {
  const re = new RegExp(TAG_RE.source, "g");
  re.lastIndex = from;
  let m;
  while (m = re.exec(html)) {
    const tag = m[0];
    if (tag[1] === "/" || tag[1] === "!" || tag[1] === "?") continue;
    const name = tagName(tag);
    if (!HEAD_CONTENT.has(name)) return m.index;
    if (!HEAD_RAW.has(name) || tag.endsWith("/>")) continue;
    const close = closeTagRe(name);
    close.lastIndex = re.lastIndex;
    const c = close.exec(html);
    if (!c) return -1;
    re.lastIndex = c.index + c[0].length;
  }
  return -1;
}
function dropElements(html, names, toEof = /* @__PURE__ */ new Set()) {
  if (!new RegExp(`<!--|<(?:${names.join("|")})(?=[\\s/>])`, "i").test(html)) return html;
  const drop = new Set(names);
  const open2 = new RegExp(`<!--|${TAG_RE.source}|<(${names.join("|")})(?=[\\s/>])`, "gi");
  const unclosed = /* @__PURE__ */ new Set();
  const noClose = /* @__PURE__ */ new Set();
  let nested2 = true;
  let out = "";
  let last = 0;
  let m;
  while (m = open2.exec(html)) {
    const tag = m[0];
    const name = m[1]?.toLowerCase() ?? (tag === "<!--" ? "!--" : tag[1] === "/" ? "" : tagName(tag));
    const opaque = !drop.has(name) && RCDATA_ELEMENTS.has(name);
    if (name !== "!--" && !drop.has(name) && !opaque || unclosed.has(name)) continue;
    let end;
    if (!m[1] && SELF_CLOSING_FOREIGN.has(name) && tag.endsWith("/>")) {
      end = m.index + tag.length;
    } else if (name === "!--") {
      const close = html.indexOf("-->", m.index + 2);
      end = close < 0 ? -1 : close + 3;
    } else {
      let c = null;
      if (!noClose.has(name)) {
        const close = closeTagRe(name);
        close.lastIndex = open2.lastIndex;
        c = close.exec(html);
        if (!c) noClose.add(name);
        else if (name === "template" && nested2) {
          const outer = templateClose(html, open2.lastIndex);
          if (outer) c = outer;
          else nested2 = false;
        }
      }
      end = c ? c.index + c[0].length : toEof.has(name) ? html.length : name === "head" ? implicitHeadEnd(html, open2.lastIndex) : -1;
    }
    if (end < 0) {
      unclosed.add(name);
      continue;
    }
    if (!opaque) {
      out += html.slice(last, m.index) + " ";
      last = end;
    }
    open2.lastIndex = end;
  }
  return last === 0 ? html : out + html.slice(last);
}
function templateClose(html, from) {
  let depth = 1;
  TEMPLATE_PIECE.lastIndex = from;
  for (let m = TEMPLATE_PIECE.exec(html); m; m = TEMPLATE_PIECE.exec(html)) {
    const name = m[1]?.toLowerCase();
    if (name === "template") depth++;
    else if (name === void 0 && m[0] !== "<!--") {
      if (--depth === 0) return m;
    } else {
      const close = name ? closeTagRe(name) : COMMENT_END;
      close.lastIndex = m.index + 2;
      if (!close.exec(html)) return void 0;
      TEMPLATE_PIECE.lastIndex = close.lastIndex;
    }
  }
  return void 0;
}
function balancedRegions(html, tag, isCandidate) {
  const re = new RegExp(`<${tag}(?=[\\s/>])${TAG_REST}|${closeTagSource(tag)}`, "gi");
  const stack = [];
  const out = [];
  let m;
  while (m = re.exec(html)) {
    if (m[0][1] === "/") {
      const top = stack.pop();
      if (top?.open) out.push({ start: top.start, end: m.index, from: top.from, to: re.lastIndex, open: top.open });
    } else {
      stack.push({ start: re.lastIndex, from: m.index, open: isCandidate(m[0]) ? m[0] : void 0 });
    }
  }
  return out;
}
function elementsWith(html, attribute) {
  const names = /* @__PURE__ */ new Set();
  let last = 0;
  for (const m of html.matchAll(attribute)) {
    const open2 = html.slice(last, m.index).lastIndexOf("<");
    const at = last + open2;
    last = m.index;
    if (open2 < 0 || html.slice(at, m.index).includes(">")) continue;
    TAG_OPEN.lastIndex = at;
    const name = TAG_OPEN.exec(html)?.[1];
    if (name) names.add(name.toLowerCase());
  }
  return names;
}
function dropLandmarks(html, roles) {
  const role = `\\srole\\s*=\\s*["']?(?:${roles.join("|")})(?=["'\\s/>])`;
  const hasRole = new RegExp(role, "i");
  const names = elementsWith(html, new RegExp(role, "gi"));
  if (!names.size) return html;
  const regions = [...names].flatMap((name) => balancedRegions(html, name, (open2) => hasRole.test(open2))).sort((a, b) => a.from - b.from);
  let out = "";
  let last = 0;
  for (const r of regions) {
    if (r.from < last) continue;
    out += `${html.slice(last, r.from)} `;
    last = r.to;
  }
  return last === 0 ? html : out + html.slice(last);
}
function displaysNone(style) {
  let value = "";
  let important = false;
  for (const m of style.matchAll(DISPLAY)) {
    if (important && !m[2]) continue;
    value = m[1];
    important = m[2] !== void 0;
  }
  return value.trim().toLowerCase() === "none";
}
function saysHidden(tag) {
  if (/^<dialog(?=[\s>])/i.test(tag) && !/\sopen(?=[\s>=])/i.test(tag.replace(/"[^"]*"|'[^']*'/g, '""'))) return true;
  const style = STYLE_ATTR.exec(tag);
  if (style && displaysNone(style[1] ?? style[2] ?? style[3] ?? "")) return true;
  return HIDDEN_ATTR.test(tag.replace(/"[^"]*"|'[^']*'/g, '""')) && !/\shidden\s*=\s*["']?until-found/i.test(tag);
}
function kindOf(tag) {
  const names = (htmlAttributes(tag).get("class") ?? "").split(/\s+/).filter((c) => c && !STATE_CLASS.test(c));
  return names.length ? `${tagName(tag)} ${names.sort().join(" ")}` : void 0;
}
function dropHidden(html) {
  const asIs = { html, leftOut: [] };
  if (!/\shidden(?=[\s/>=])|display\s*:\s*none|<dialog(?=[\s>])/i.test(html)) return asIs;
  const root = { name: "", from: -1, gap: 0, hides: false, keep: false, nth: 0, children: [] };
  const stack = [];
  const open2 = /* @__PURE__ */ new Map();
  const hiding = [];
  const opened = /* @__PURE__ */ new Map();
  const handled = /* @__PURE__ */ new Map();
  const named2 = (by, id, at2) => {
    const seen = by.get(id);
    if (seen) seen.last = at2;
    else by.set(id, { first: at2, last: at2 });
  };
  const ids = [];
  const hidden = [];
  const gaps = [];
  let last = 0;
  for (const m of html.matchAll(TAG_RE)) {
    gaps.push(last, m.index);
    const tag = m[0];
    last = m.index + tag.length;
    const name = tagName(tag);
    if (!name) continue;
    if (tag[1] !== "/") {
      const hides = MAY_HIDE.test(tag) && saysHidden(tag);
      const opens2 = MAY_OPEN.test(tag);
      const handles = HANDLER.test(tag);
      const attrs = opens2 || hides || handles || hiding.length && tag.includes("=") ? htmlAttributes(tag) : void 0;
      for (const a of opens2 ? OPENER_ATTRS : []) {
        const v = attrs.get(a);
        if (v && (a !== "href" || v[0] === "#")) for (const ref of v.split(/\s+/)) named2(opened, ref.replace(/^#/, ""), m.index);
      }
      if (handles) {
        for (const [a, v] of attrs) {
          if (!a.startsWith("on")) continue;
          for (const [, , ref] of decodeEntities(v).matchAll(HANDLER_NAMES)) named2(handled, ref, m.index);
        }
      }
      const id = attrs?.get("id");
      if (id && (hides || hiding.length)) ids.push({ at: m.index, id });
      if (hiding.length && (name === "math" || PAGE_ELEMENTS.has(name))) hiding.at(-1).keep = true;
      if (VOID_ELEMENTS.has(name) || tag.endsWith("/>")) continue;
      const parent = stack.at(-1) ?? root;
      const el2 = {
        name,
        from: m.index,
        gap: gaps.length,
        hides,
        keep: PAGE_ELEMENTS.has(name) || attrs?.get("role")?.toLowerCase() === "tabpanel",
        parent,
        nth: parent.children.push(m.index) - 1,
        children: [],
        ...id ? { id } : {}
      };
      stack.push(el2);
      if (hides) hiding.push(el2);
      open2.set(name, (open2.get(name) ?? 0) + 1);
      continue;
    }
    if (!open2.get(name)) continue;
    let el;
    do {
      el = stack.pop();
      open2.set(el.name, open2.get(el.name) - 1);
      if (!el.hides) continue;
      hiding.pop();
      if (el.keep && hiding.length) hiding.at(-1).keep = true;
    } while (el.name !== name);
    const chrome = CHROME_ELEMENTS.includes(el.name) || CHROME_ELEMENTS.some((c) => open2.get(c));
    if (el.hides && !el.keep) hidden.push({ el, from: el.from, to: last, gap: el.gap, gapEnd: gaps.length, chrome });
  }
  gaps.push(last, html.length);
  const upTo = [0];
  const textTo = (gap) => {
    for (let k = upTo.length - 1; k * 2 < gap; k++) upTo.push(upTo[k] + countVisible(html, gaps[k * 2], gaps[k * 2 + 1]));
    return upTo[gap / 2];
  };
  const holds2 = (n) => {
    let gap = (upTo.length - 1) * 2;
    while (upTo.at(-1) < n && gap < gaps.length) textTo(gap += 2);
    return upTo.at(-1) >= n;
  };
  const tagAt = (at2) => {
    TAG_AT.lastIndex = at2;
    return TAG_AT.exec(html)?.[0] ?? "";
  };
  const shownIn = (parent) => {
    if (!parent.shown) {
      parent.shown = /* @__PURE__ */ new Set();
      for (const at2 of parent.children) {
        const tag = tagAt(at2);
        const kind = saysHidden(tag) ? void 0 : kindOf(tag);
        if (kind) parent.shown.add(kind);
      }
    }
    return parent.shown;
  };
  const answers2 = ({ parent, nth, from }) => {
    const [before, after] = [parent.children[nth - 1], parent.children[nth + 1]].map((at2) => at2 === void 0 ? "" : tagAt(at2));
    if (!before || !TITLES.has(tagName(before)) || saysHidden(before) || after && !TITLES.has(tagName(after))) return void 0;
    const tag = tagAt(from);
    return kindOf(tag) ?? tagName(tag);
  };
  const alike = /* @__PURE__ */ new Map();
  for (const h of hidden) {
    const kind = answers2(h.el);
    if (kind) alike.set(kind, (alike.get(kind) ?? 0) + 1);
  }
  const outside = (by, { from, to }) => by !== void 0 && (by.first < from || by.last >= to);
  const reachable = ({ el, from, to }) => {
    if (el.id && outside(handled.get(el.id), { from, to })) return true;
    const kind = kindOf(tagAt(from));
    if (kind && shownIn(el.parent).has(kind)) return true;
    return (alike.get(answers2(el) ?? "") ?? 0) > 1;
  };
  const shut = new Set(hidden.filter((h) => h.el.id && !outside(opened.get(h.el.id), h)).map((h) => h.from));
  const reached = ids.filter((i) => opened.has(i.id) && !shut.has(i.at));
  const leftOut = [];
  let out = "";
  let at = 0;
  let next = 0;
  let dropped = 0;
  for (const r of hidden.sort((a, b) => a.from - b.from)) {
    while (next < reached.length && reached[next].at < r.from) next++;
    if (r.from < at || reached[next] && reached[next].at < r.to || reachable(r)) continue;
    const text = textTo(r.gapEnd) - textTo(r.gap);
    if (!holds2(text * 2)) continue;
    out += html.slice(at, r.from);
    if (!INLINE_TAGS.has(r.el.name) || out.endsWith("<")) out += " ";
    at = r.to;
    dropped += text;
    if (text && !r.chrome) leftOut.push({ at: out.length, chars: text });
  }
  return at === 0 || !holds2(dropped * 2) ? asIs : { html: out + html.slice(at), leftOut };
}
function dropTagCharacters(text) {
  if (!text.includes("\uDB40")) return text;
  return text.replace(/(\u{1f3f4}?)([\u{e0000}-\u{e007f}]+)/gu, (all, flag, tags) => flag && [...tags].length <= MAX_FLAG_TAGS ? all : flag);
}
function dropInlineControls(html) {
  let s = html;
  if (s.includes(EDIT_LINKS)) {
    const marked = (open2) => open2.includes(EDIT_LINKS) && (htmlAttributes(open2).get("class") ?? "").split(/\s+/).includes(EDIT_LINKS);
    s = cut(s, balancedRegions(s, "span", marked));
  }
  if (!/<button(?=[\s/>])/i.test(s)) return s;
  const close = closeTagRe("button");
  const buttons = [];
  let found = [];
  let inPre = false;
  let end = { from: -1, to: -1 };
  const closePre = /<\/pre\s*>/gi;
  let preEnd = -1;
  PRE_BUTTON.lastIndex = 0;
  for (let m = PRE_BUTTON.exec(s); m; m = PRE_BUTTON.exec(s)) {
    const name = m[0].toLowerCase();
    if (name !== "<button") {
      if (inPre && name !== "<pre") buttons.push(...found);
      found = [];
      inPre = name === "<pre";
    } else if (inPre) {
      if (end.from < m.index) {
        close.lastIndex = PRE_BUTTON.lastIndex;
        const c = close.exec(s);
        const from = c ? c.index : Number.POSITIVE_INFINITY;
        end = { from, to: from + (c?.[0].length ?? 0) };
      }
      if (preEnd < m.index) {
        closePre.lastIndex = m.index;
        preEnd = closePre.exec(s)?.index ?? Number.POSITIVE_INFINITY;
      }
      if (preEnd <= end.from) continue;
      found.push({ from: m.index, to: end.to });
      PRE_BUTTON.lastIndex = end.to;
    }
  }
  return cut(s, buttons);
}
function cut(html, spans) {
  let out = "";
  let last = 0;
  for (const r of [...spans].sort((a, b) => a.from - b.from)) {
    if (r.from < last) continue;
    out += html.slice(last, r.from);
    last = r.to;
  }
  return last === 0 ? html : out + html.slice(last);
}
function dropLanguageSelectors(html) {
  let seen = 0;
  for (let i = html.indexOf("hreflang"); i >= 0 && seen < MIN_LANGUAGE_LINKS; i = html.indexOf("hreflang", i + 8)) seen++;
  if (seen < MIN_LANGUAGE_LINKS) return html;
  const totals = { links: 0, lang: 0, text: 0, blocks: 0 };
  const stack = [];
  const open2 = /* @__PURE__ */ new Map();
  const done = [];
  let inLangLink = false;
  let last = 0;
  const re = new RegExp(TAG_RE.source, "g");
  let m;
  while (m = re.exec(html)) {
    if (!inLangLink) totals.text += countVisible(html, last, m.index);
    last = re.lastIndex;
    const tag = m[0];
    const closing = tag[1] === "/";
    const name = tagName(tag);
    if (name === "a") {
      if (closing) inLangLink = false;
      else {
        totals.links++;
        if (HREFLANG_ATTR.test(tag)) {
          totals.lang++;
          inLangLink = true;
        }
      }
    } else if (!closing && SELECTOR_BLOCKERS.has(name)) totals.blocks++;
    if (!SELECTOR_CONTAINERS.has(name)) continue;
    if (!closing) {
      if (tag.endsWith("/>")) continue;
      stack.push({ name, node: { from: m.index, to: -1, links: 0, lang: 0, text: 0, blocks: 0, parent: stack.at(-1)?.node }, at: { ...totals } });
      open2.set(name, (open2.get(name) ?? 0) + 1);
      continue;
    }
    if (!open2.get(name)) continue;
    let i = stack.length - 1;
    while (stack[i].name !== name) i--;
    for (let j = i; j < stack.length; j++) open2.set(stack[j].name, open2.get(stack[j].name) - 1);
    const { node, at: at2 } = stack[i];
    stack.length = i;
    Object.assign(node, {
      to: re.lastIndex,
      links: totals.links - at2.links,
      lang: totals.lang - at2.lang,
      text: totals.text - at2.text,
      blocks: totals.blocks - at2.blocks
    });
    done.push(node);
  }
  const isSelector = (n) => !!n && n.to >= 0 && n.lang >= MIN_LANGUAGE_LINKS && n.lang * 2 > n.links && n.blocks === 0 && n.text <= MAX_SELECTOR_TEXT;
  const outermost = /* @__PURE__ */ new Map();
  const targets = /* @__PURE__ */ new Set();
  for (let k = done.length - 1; k >= 0; k--) {
    const n = done[k];
    if (!isSelector(n)) continue;
    const top = isSelector(n.parent) ? outermost.get(n.parent) ?? n.parent : n;
    outermost.set(n, top);
    targets.add(top);
  }
  if (!targets.size) return html;
  let out = "";
  let at = 0;
  for (const r of [...targets].sort((a, b) => a.from - b.from)) {
    if (r.from < at) continue;
    out += `${html.slice(at, r.from)} `;
    at = r.to;
  }
  return out + html.slice(at);
}
function countVisible(html, from, to) {
  let n = 0;
  for (let i = from; i < to; i++) {
    const c = html.charCodeAt(i);
    if (c > 32) n++;
  }
  return n;
}
function collapsedLength(html, from = 0, to = html.length, tags = false) {
  let n = 0;
  let gap = false;
  for (let i = from; i < to; i++) {
    const c = html.charCodeAt(i);
    if (isSpace2(c)) {
      gap = true;
      continue;
    }
    if (tags && c === 60) {
      let j = i + 1;
      while (j < to && html.charCodeAt(j) !== 60 && html.charCodeAt(j) !== 62) j++;
      if (j < to && html.charCodeAt(j) === 62) {
        gap = true;
        i = j;
        continue;
      }
    }
    if (gap && n) n++;
    gap = false;
    n++;
  }
  return n;
}
function firstElementText(html, name) {
  const open2 = new RegExp(`<${name}(?=[\\s/>])${TAG_REST}`, "i").exec(html);
  if (!open2) return void 0;
  const close = closeTagRe(name);
  close.lastIndex = open2.index + open2[0].length;
  const c = close.exec(html);
  if (!c) return void 0;
  const inner = html.slice(open2.index + open2[0].length, c.index).replace(TAG_RE, (tag) => INLINE_TAGS.has(tagName(tag)) ? "" : " ");
  return decodeEntities(inner).replace(/\s+/g, " ").trim() || void 0;
}
function metaContent(html, keys) {
  const found = /* @__PURE__ */ new Map();
  for (const m of html.matchAll(META_TAGS)) {
    const attrs = htmlAttributes(m[0]);
    const key = (attrs.get("property") ?? attrs.get("name"))?.toLowerCase();
    const value = attrs.get("content")?.trim();
    if (key && value && keys.includes(key) && !found.has(key)) found.set(key, decodeEntities(value).replace(/\s+/g, " ").trim());
  }
  return keys.map((k) => found.get(k)).find(Boolean);
}
function canonicalHref(clean3) {
  const end = clean3.search(/<\/head\s*>|<body(?=[\s/>])/i);
  const head = end < 0 ? clean3 : clean3.slice(0, end);
  let og;
  for (const m of head.matchAll(HEAD_LINKS)) {
    const attrs = htmlAttributes(m[0]);
    if (m[1].toLowerCase() === "link") {
      const href2 = attrs.get("href")?.trim();
      if (href2 && (attrs.get("rel") ?? "").toLowerCase().split(/\s+/).includes("canonical")) return decodeEntities(href2);
    } else if (og === void 0 && attrs.get("property")?.toLowerCase() === "og:url") {
      og = attrs.get("content")?.trim() || void 0;
    }
  }
  return og && decodeEntities(og);
}
var BLOCK_TAGS;
var INLINE_TAGS;
var TAG_REST;
var TAG_RE;
var LOOSE_TAG_RE;
var tagName;
var closeTagSource;
var CLOSE_TAG_RE;
var RCDATA_ELEMENTS;
var SELF_CLOSING_FOREIGN;
var HEAD_CONTENT;
var HEAD_RAW;
var TEMPLATE_PIECE;
var COMMENT_END;
var TAG_OPEN;
var VOID_ELEMENTS;
var STYLE_ATTR;
var DISPLAY;
var HIDDEN_ATTR;
var OPENER_ATTRS;
var MAY_OPEN;
var MAY_HIDE;
var PAGE_ELEMENTS;
var HANDLER;
var HANDLER_NAMES;
var TITLES;
var STATE_CLASS;
var hiddenNote;
var TAG_AT;
var MAX_FLAG_TAGS;
var PRE_BUTTON;
var EDIT_LINKS;
var SELECTOR_CONTAINERS;
var SELECTOR_BLOCKERS;
var HREFLANG_ATTR;
var MIN_LANGUAGE_LINKS;
var MAX_SELECTOR_TEXT;
var isSpace2;
var CHROME_ROLES;
var HIDDEN_ELEMENTS;
var CHROME_ELEMENTS;
var RAW_TEXT_ELEMENTS;
var METADATA_HIDDEN;
var META_TAGS;
var HEAD_LINKS;
var init_html = __esm({
  "src/html.ts"() {
    "use strict";
    init_entities();
    BLOCK_TAGS = /* @__PURE__ */ new Set([
      "p",
      "div",
      "section",
      "article",
      "li",
      "tr",
      "td",
      "th",
      "ul",
      "ol",
      "pre",
      "blockquote",
      "table",
      "caption",
      "dl",
      "dt",
      "dd",
      "header",
      "footer",
      "nav",
      "aside",
      "main",
      "search",
      "figure",
      "figcaption",
      "details",
      "summary",
      "address",
      "form",
      "fieldset",
      "legend",
      "hgroup",
      "center",
      "dialog",
      "menu"
    ]);
    INLINE_TAGS = /* @__PURE__ */ new Set([
      "a",
      "abbr",
      "acronym",
      "b",
      "bdi",
      "bdo",
      "big",
      "cite",
      "code",
      "data",
      "del",
      "dfn",
      "em",
      "font",
      "i",
      "ins",
      "kbd",
      "label",
      "mark",
      "nobr",
      "q",
      "s",
      "samp",
      "small",
      "span",
      "strike",
      "strong",
      "sub",
      "sup",
      "time",
      "tt",
      "u",
      "var",
      "wbr"
    ]);
    TAG_REST = `[^<>=]*(?:=(?:\\s*(?:"[^"]*"|'[^']*')|(?!\\s*["']))[^<>=]*)*>`;
    TAG_RE = new RegExp(`<[a-zA-Z!/?]${TAG_REST}`, "g");
    LOOSE_TAG_RE = /<[a-zA-Z!/?][^<>]*>/g;
    tagName = (tag) => /^<\/?([a-zA-Z][^\s/>]*)/.exec(tag)?.[1]?.toLowerCase() ?? "";
    closeTagSource = (name) => `</${name}(?=[\\s/>])[^<>]*>`;
    CLOSE_TAG_RE = /* @__PURE__ */ new Map();
    RCDATA_ELEMENTS = /* @__PURE__ */ new Set(["title"]);
    SELF_CLOSING_FOREIGN = /* @__PURE__ */ new Set(["svg", "math"]);
    HEAD_CONTENT = /* @__PURE__ */ new Set(["title", "meta", "link", "base", "style", "script", "noscript", "template"]);
    HEAD_RAW = /* @__PURE__ */ new Set(["title", "style", "script", "noscript", "template"]);
    TEMPLATE_PIECE = new RegExp(`<!--|<(template|script|style)(?=[\\s/>])|${closeTagSource("template")}`, "gi");
    COMMENT_END = /-->/g;
    TAG_OPEN = /<([a-zA-Z][a-zA-Z0-9-]*)(?=[\s/>])/y;
    VOID_ELEMENTS = /* @__PURE__ */ new Set([
      "area",
      "base",
      "br",
      "col",
      "embed",
      "hr",
      "img",
      "input",
      "link",
      "meta",
      "param",
      "source",
      "track",
      "wbr"
    ]);
    STYLE_ATTR = /\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>]+))/i;
    DISPLAY = /(?:^|;)\s*display\s*:\s*([^;!]*)(!\s*important)?/gi;
    HIDDEN_ATTR = /\shidden(?=[\s/>=])/i;
    OPENER_ATTRS = ["aria-controls", "aria-owns", "data-target", "data-bs-target", "popovertarget", "commandfor", "href"];
    MAY_OPEN = /aria-(?:controls|owns)|data-(?:bs-)?target|popovertarget|commandfor|href\s*=\s*["']?#/i;
    MAY_HIDE = /hidden|display|^<dialog/i;
    PAGE_ELEMENTS = /* @__PURE__ */ new Set(["html", "body", "main", "article", "h1"]);
    HANDLER = /\son[a-z]+\s*=/i;
    HANDLER_NAMES = /(["'`])#?([\w:-]{1,100})\1/g;
    TITLES = /* @__PURE__ */ new Set(["h1", "h2", "h3", "h4", "h5", "h6", "dt"]);
    STATE_CLASS = /(?:^|[-_])(?:active|inactive|current|selected|open|opened|closed|collapsed|expanded|show|shown|visible|invisible|hidden|hide|first|last|next|prev)$/i;
    hiddenNote = (hidden) => hidden?.parts ? `Left out ${hidden.parts} hidden part${hidden.parts === 1 ? "" : "s"} of the page (${hidden.chars} characters) that nothing on it was seen to open; a full-page read keeps ${hidden.parts === 1 ? "it" : "them"}.` : void 0;
    TAG_AT = new RegExp(TAG_RE.source, "y");
    MAX_FLAG_TAGS = 7;
    PRE_BUTTON = /<pre(?=[\s/>])|<\/pre\s*>|<button(?=[\s/>])/gi;
    EDIT_LINKS = "mw-editsection";
    SELECTOR_CONTAINERS = /* @__PURE__ */ new Set(["div", "ul", "ol", "menu", "nav", "section", "aside", "details"]);
    SELECTOR_BLOCKERS = /* @__PURE__ */ new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p", "table", "article", "main", "pre", "blockquote"]);
    HREFLANG_ATTR = /\shreflang\s*=/i;
    MIN_LANGUAGE_LINKS = 3;
    MAX_SELECTOR_TEXT = 80;
    isSpace2 = (c) => c <= 32 ? c === 32 || c >= 9 && c <= 13 : c >= 160 && (c === 160 || c === 5760 || c >= 8192 && c <= 8202 || c === 8232 || c === 8233 || c === 8239 || c === 8287 || c === 12288 || c === 65279);
    CHROME_ROLES = ["navigation", "banner", "contentinfo"];
    HIDDEN_ELEMENTS = ["script", "style", "noscript", "head", "svg", "template", "select", "datalist"];
    CHROME_ELEMENTS = ["nav", "footer"];
    RAW_TEXT_ELEMENTS = /* @__PURE__ */ new Set(["script", "style"]);
    METADATA_HIDDEN = ["script", "style", "template", "svg"];
    META_TAGS = new RegExp(`<meta(?=[\\s/>])${TAG_REST}`, "gi");
    HEAD_LINKS = new RegExp(`<(link|meta)(?=[\\s/>])${TAG_REST}`, "gi");
  }
});
var FAIL_FAST;
var NPM_ERROR_RE;
var NETWORK_CODES;
var proven;
var registryDown;
var installed;
var NOISE_RE;
var THROW_SITE_RE;
var ERROR_LINE_RE;
var PATH_RE;
var init_npx = __esm({
  "src/pdf/npx.ts"() {
    "use strict";
    init_brand();
    init_cache_mode();
    init_exec();
    FAIL_FAST = {
      npm_config_fetch_retries: "1",
      npm_config_fetch_retry_mintimeout: "1000",
      npm_config_fetch_retry_maxtimeout: "2000",
      npm_config_fetch_timeout: "30000"
    };
    NPM_ERROR_RE = /^npm (?:ERR!|error) code (\S+)/m;
    NETWORK_CODES = /* @__PURE__ */ new Set([
      "ECONNREFUSED",
      "ECONNRESET",
      "ENOTFOUND",
      "EAI_AGAIN",
      "ETIMEDOUT",
      "ESOCKETTIMEDOUT",
      "EHOSTUNREACH",
      "ENETUNREACH",
      "ENOTCACHED",
      "ERR_SOCKET_TIMEOUT"
    ]);
    proven = /* @__PURE__ */ new Set();
    whenOnlineAgain(() => {
      registryDown = void 0;
    });
    installed = /* @__PURE__ */ new Map();
    NOISE_RE = /^(?:npm (?:warn|WARN|notice)\b|\(node:\d+\)|\(Use `node --|\^+$|at\s|Node\.js v\d)/;
    THROW_SITE_RE = /^(?:file:\/\/|\/|[A-Za-z]:\\)\S*:\d+$/;
    ERROR_LINE_RE = /^\w*error\b/i;
    PATH_RE = /(?<![\w:/.\\])(?:file:\/\/\/?(?:[A-Za-z]:)?|[A-Za-z]:(?=\\))?(?:[/\\][^\s/\\:'"()]+)+/g;
  }
});
function enginesFromEnv(name, known) {
  const raw = env(name)?.trim();
  if (!raw) return void 0;
  const asked = raw.toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  if (asked.length === 1 && asked[0] === "none") return [];
  const picked = [...new Set(asked.filter((s) => known.includes(s)))];
  const unknown = asked.filter((s) => !known.includes(s));
  if (unknown.length && !warnedEngineValues.has(`${name}=${raw}`)) {
    warnedEngineValues.add(`${name}=${raw}`);
    const fallback = picked.length ? "" : " \u2014 using the full ladder";
    process.emitWarning(`${envName(name)}: ignoring unknown rung ${unknown.map((u) => `"${u}"`).join(", ")} (known: ${known.join(", ")}, or none)${fallback}`);
  }
  return picked.length ? picked : void 0;
}
var PDF_EXTRACTORS;
var PDFTOTEXT_TIMEOUT_MS;
var dead;
var warnedEngineValues;
var init_ladder = __esm({
  "src/pdf/ladder.ts"() {
    "use strict";
    init_brand();
    init_cache_mode();
    init_html();
    init_exec();
    init_npx();
    init_quality();
    init_native();
    init_ocr();
    PDF_EXTRACTORS = ["pdf-inspector", "anydoc", "firecrawl", "pdftotext", "native", "ocr"];
    PDFTOTEXT_TIMEOUT_MS = 6e4;
    dead = /* @__PURE__ */ new Map();
    whenOnlineAgain(() => dead.clear());
    warnedEngineValues = /* @__PURE__ */ new Set();
  }
});
var init_pdf = __esm({
  "src/pdf.ts"() {
    "use strict";
    init_native();
    init_quality();
    init_ocr();
    init_ladder();
  }
});
function docFormatForUrl(url) {
  const m = /\.([a-z0-9]{2,5})(?:$|[?#])/i.exec(url);
  return m ? BY_EXTENSION[m[1].toLowerCase()] : void 0;
}
var BINARY;
var CSV;
var BY_EXTENSION;
var BY_CONTENT_TYPE;
var DOC_EXTENSIONS;
var PDF_HEADER_RE;
var OLE_SIGNATURE;
var init_formats = __esm({
  "src/doc/formats.ts"() {
    "use strict";
    BINARY = { textFallback: false };
    CSV = { format: "csv", textFallback: true };
    BY_EXTENSION = {
      // Word
      doc: BINARY,
      docx: BINARY,
      docm: BINARY,
      odt: BINARY,
      rtf: BINARY,
      // PowerPoint
      ppt: BINARY,
      pps: BINARY,
      pot: BINARY,
      pptx: BINARY,
      pptm: BINARY,
      ppsx: BINARY,
      ppsm: BINARY,
      odp: BINARY,
      // Excel
      xls: BINARY,
      xlsx: BINARY,
      xlsm: BINARY,
      xlsb: BINARY,
      ods: BINARY,
      // Everything else the converter reads
      epub: BINARY,
      csv: CSV
    };
    BY_CONTENT_TYPE = {
      "application/msword": BINARY,
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": BINARY,
      "application/vnd.ms-word.document.macroenabled.12": BINARY,
      "application/vnd.oasis.opendocument.text": BINARY,
      "application/rtf": BINARY,
      "text/rtf": BINARY,
      "application/vnd.ms-powerpoint": BINARY,
      "application/vnd.openxmlformats-officedocument.presentationml.presentation": BINARY,
      "application/vnd.oasis.opendocument.presentation": BINARY,
      "application/vnd.ms-excel": BINARY,
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": BINARY,
      "application/vnd.ms-excel.sheet.binary.macroenabled.12": BINARY,
      "application/vnd.oasis.opendocument.spreadsheet": BINARY,
      "application/epub+zip": BINARY,
      "text/csv": CSV
    };
    DOC_EXTENSIONS = Object.keys(BY_EXTENSION);
    PDF_HEADER_RE = /(?:^|[\r\n])%PDF-\d/;
    OLE_SIGNATURE = Buffer.from([208, 207, 17, 224, 161, 177, 26, 225]);
  }
});
var MAX_ENTRIES;
var MAX_ENTRY_BYTES;
var MAX_TOTAL_BYTES2;
var MAX_OUTPUT_CHARS;
var MAX_COLUMNS;
var MAX_REPEAT;
var Refused;
var Zip;
var Budget;
var ENTITIES;
var local;
var attrPatterns;
var cell;
var HEADING_STYLE_RE;
var TITLE_STYLE_RE;
var LIST_STYLE_RE;
var BUILTIN_TEMPORAL;
var DAY_MS;
var EXCEL_EPOCH;
var ODF_ASIDES;
var OLE_SIGNATURE2;
var init_office = __esm({
  "src/doc/office.ts"() {
    "use strict";
    MAX_ENTRIES = 1e4;
    MAX_ENTRY_BYTES = 64 * 1024 * 1024;
    MAX_TOTAL_BYTES2 = 256 * 1024 * 1024;
    MAX_OUTPUT_CHARS = 24 * 1024 * 1024;
    MAX_COLUMNS = 256;
    MAX_REPEAT = 1e3;
    Refused = class extends Error {
    };
    Zip = class {
      constructor(buf, entries) {
        this.buf = buf;
        this.entries = entries;
      }
      buf;
      entries;
      inflated = 0;
      has(name) {
        return this.entries.has(name);
      }
      /** An entry's bytes, or undefined when there is no such entry. Throws Refused on anything it will not read. */
      read(name) {
        const e = this.entries.get(name);
        if (!e) return void 0;
        if (e.flags & 1) throw new Refused("encrypted ZIP entries");
        if (e.compressedSize === 4294967295 || e.size === 4294967295 || e.localHeader === 4294967295) throw new Refused("ZIP64 archives are not supported");
        const buf = this.buf;
        const lh = e.localHeader;
        if (lh + 30 > buf.length || buf.readUInt32LE(lh) !== 67324752) throw new Refused("truncated or corrupt ZIP archive");
        const start = lh + 30 + buf.readUInt16LE(lh + 26) + buf.readUInt16LE(lh + 28);
        const end = start + e.compressedSize;
        if (end > buf.length) throw new Refused("truncated or corrupt ZIP archive");
        const cap = Math.min(MAX_ENTRY_BYTES, MAX_TOTAL_BYTES2 - this.inflated);
        const tooLarge = () => new Refused(
          cap < MAX_ENTRY_BYTES ? `the archive inflates past ${MAX_TOTAL_BYTES2 >> 20} MB` : `an entry inflates past ${MAX_ENTRY_BYTES >> 20} MB (a decompression bomb?)`
        );
        if (cap <= 0) throw tooLarge();
        let out;
        if (e.method === 0) {
          if (e.compressedSize > cap) throw tooLarge();
          out = buf.subarray(start, end);
        } else if (e.method === 8) {
          try {
            out = inflateRawSync2(buf.subarray(start, end), { maxOutputLength: cap });
          } catch (err) {
            throw err.code === "ERR_BUFFER_TOO_LARGE" ? tooLarge() : new Refused("truncated or corrupt ZIP archive");
          }
        } else {
          throw new Refused(`unsupported ZIP compression method ${e.method}`);
        }
        this.inflated += out.length;
        return out;
      }
      /** An XML part as text: UTF-8, or UTF-16LE when it says so with a BOM. */
      text(name) {
        const b = this.read(name);
        if (!b) return void 0;
        if (b[0] === 255 && b[1] === 254) return b.subarray(2).toString("utf16le");
        const s = b.toString("utf8");
        return s.charCodeAt(0) === 65279 ? s.slice(1) : s;
      }
    };
    Budget = class {
      left = MAX_OUTPUT_CHARS;
      rulesLeft = MAX_OUTPUT_CHARS;
      /** Spend `n` characters: false, and nothing spent, once they no longer fit — the caller drops them. */
      take(n) {
        if (n > this.left) {
          this.left = 0;
          return false;
        }
        this.left -= n;
        return true;
      }
      /** The same, for `n` characters of table rules. */
      takeRules(n) {
        if (n > this.rulesLeft) {
          this.rulesLeft = 0;
          return false;
        }
        this.rulesLeft -= n;
        return true;
      }
      get spent() {
        return this.left <= 0 || this.rulesLeft <= 0;
      }
    };
    ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
    local = (name) => name.slice(name.indexOf(":") + 1);
    attrPatterns = /* @__PURE__ */ new Map();
    cell = (s) => s.replace(/\s+/g, " ").trim().replace(/\|/g, "\\|");
    HEADING_STYLE_RE = /^(?:heading|titre|berschrift|überschrift|kop|titolo|encabezado|ttulo|título)\s?([1-6])$/i;
    TITLE_STYLE_RE = /^(?:title|titel|titre|titolo|ttulo|título)$/i;
    LIST_STYLE_RE = /^list ?(?:bullet|number)/i;
    BUILTIN_TEMPORAL = {
      14: "date",
      15: "date",
      16: "date",
      17: "date",
      18: "time",
      19: "time",
      20: "time",
      21: "time",
      22: "datetime",
      45: "time",
      47: "time"
    };
    DAY_MS = 864e5;
    EXCEL_EPOCH = Date.UTC(1899, 11, 30);
    ODF_ASIDES = /* @__PURE__ */ new Set(["text:note", "office:annotation", "text:tracked-changes"]);
    OLE_SIGNATURE2 = Buffer.from([208, 207, 17, 224, 161, 177, 26, 225]);
  }
});
var DOC_EXTRACTORS;
var dead2;
var init_ladder2 = __esm({
  "src/doc/ladder.ts"() {
    "use strict";
    init_brand();
    init_cache_mode();
    init_html();
    init_exec();
    init_ladder();
    init_npx();
    init_quality();
    init_office();
    DOC_EXTRACTORS = ["anydoc", "firecrawl", "builtin"];
    dead2 = /* @__PURE__ */ new Map();
    whenOnlineAgain(() => dead2.clear());
  }
});
var init_doc = __esm({
  "src/doc.ts"() {
    "use strict";
    init_formats();
    init_ladder2();
    init_office();
  }
});
function redactValue(name, value, signs, depth) {
  const key = decoded(name);
  if (SECRET.test(key)) {
    if (NUMBERED.test(key) && /^\d{1,6}$/.test(value)) return value;
    return SIGNATURE_LIKE.test(key) && PLAIN.test(decoded(value)) && !signs(key) ? value : "REDACTED";
  }
  return redactInside(value, depth);
}
function redactInside(value, depth) {
  if (!/%(?:3F|23|2F%2F|25)/i.test(value)) return value;
  if (depth >= DEPTH) return "REDACTED";
  const inner = decoded(value);
  let kept;
  if (/:\/\//.test(inner)) kept = redactAt(inner, depth + 1);
  else if (/[?#]|^\/\//.test(inner)) kept = redactOne(inner, /\s/.test(inner) ? PARAM : PARAM_WHOLE, depth + 1);
  else kept = redactInside(inner, depth + 1);
  return kept === inner ? value : encodeURIComponent(kept);
}
function redactOne(url, param, depth) {
  let added;
  const signs = (name) => (added ??= addedBySigning(url)).some((adds) => adds.test(name));
  return url.replace(/^((?:[a-z][a-z0-9+.-]*:)?\/\/)[^/?#]*@/i, "$1").replace(/(=(?:[a-z][a-z0-9+.-]{0,30}:)?\/\/)[^/?#&;\s]*@/gi, "$1").replace(param, (_whole, lead, name, value) => `${lead}${name}=${redactValue(name, value, signs, depth)}`);
}
function redactUrls(text) {
  return redactAt(text, 0);
}
function mapStrings(value, change2) {
  if (typeof value === "string") return change2(value);
  if (Array.isArray(value)) return value.map((v) => mapStrings(v, change2));
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, AS_IT_CAME.has(k) ? v : mapStrings(v, change2)]));
}
function addedBySigning(url) {
  const names = [...url.matchAll(PARAM_WHOLE)].map((m) => decoded(m[2]));
  return SIGNING.filter(({ whole: whole2 }) => whole2.every((part) => names.some((n) => part.test(n)))).map(({ adds }) => adds);
}
function withoutSignature(url) {
  const added = addedBySigning(url);
  return url.replace(AKAMAI, "$1").replace(PARAM_WHOLE, (all, lead, name) => added.some((adds) => adds.test(decoded(name))) ? `${lead}${name}=` : all);
}
var URLS;
var WHOLE;
var PARAM;
var PARAM_WHOLE;
var SECRET;
var NUMBERED;
var SIGNATURE_LIKE;
var PLAIN;
var decoded;
var DEPTH;
var redactAt;
var AS_IT_CAME;
var shownRead;
var SIGNING;
var AKAMAI;
var init_redact = __esm({
  "src/redact.ts"() {
    "use strict";
    URLS = /\b[a-z][a-z0-9+.-]{0,30}:\/\/[^\s"'<>`\\]+/gi;
    WHOLE = /^[a-z][a-z0-9+.-]{0,30}:\/\/\S+$/i;
    PARAM = /([?&#;])([^=&#;?\s]+)=((?:[^&#;\s)\]?]|\?(?![^=&#;?\s]+=))+)/g;
    PARAM_WHOLE = /([?&#;])([^=&#;?\s]+)=((?:[^&#;\s?]|\?(?![^=&#;?\s]+=))+)/g;
    SECRET = /^x-(?:amz|goog|ms|oss|cos)-|(?:^|[-_.])(?:sig|sign|signature|hmac|token|auth|authorization|key|secret|password|passwd|pwd|pass|jwt|session|sid|credentials?|policy|ticket|hdn\w*)(?:$|[-_.])|(?:token|secret|signature|password|apikey|accesskey|keyid|sessionid|authkey)$/i;
    NUMBERED = /^(?:key|session|sid|ticket)$/i;
    SIGNATURE_LIKE = /^(?!x-)(?:.*[-_.])?(?:sig|sign|signature|hmac|policy)(?:[-_.]id)?$/i;
    PLAIN = /^(?:[A-Z]?[a-z]{1,15}|[A-Z]{1,5}|\d{1,8})(?:[-_.+ ](?:[A-Z]?[a-z]{1,15}|\d{1,8})){0,5}$/;
    decoded = (s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s.replace(/%[0-7][0-9a-f]/gi, decodeURIComponent);
      }
    };
    DEPTH = 5;
    redactAt = (text, depth) => {
      const param = WHOLE.test(text) ? PARAM_WHOLE : PARAM;
      return text.replace(URLS, (url) => redactOne(url, param, depth));
    };
    AS_IT_CAME = /* @__PURE__ */ new Set(["text", "html", "links", "pending", "etag", "lastModified"]);
    shownRead = (read3) => mapStrings(read3, redactUrls);
    SIGNING = [
      // S3, Google Cloud Storage and Alibaba OSS, version 4.
      ...["amz", "goog", "oss"].map((cloud) => ({
        whole: [new RegExp(`^x-${cloud}-signature$`, "i"), new RegExp(`^x-${cloud}-credential$`, "i")],
        adds: new RegExp(`^x-${cloud}-(?:algorithm|credential|date|expires|signedheaders|signature|signature-version|security-token)$`, "i")
      })),
      // The same three before that, and CloudFront.
      {
        whole: [/^signature$/i, /^(?:expires|policy)$/i, /^(?:key-pair-id|awsaccesskeyid|googleaccessid|ossaccesskeyid)$/i],
        adds: /^(?:signature|expires|policy|key-pair-id|awsaccesskeyid|googleaccessid|ossaccesskeyid)$/i
      },
      // Azure Storage.
      { whole: [/^sig$/i, /^sv$/i, /^s[ei]$/i], adds: /^(?:sig|st|se|skt|ske)$/i }
    ];
    AKAMAI = /([?&](?:hdn\w*|__token__)=)[^&#\s]*\bhmac(?:=|%3D)[^&#\s]*/gi;
  }
});
var init_trim = __esm({
  "src/trim.ts"() {
    "use strict";
  }
});
function fnvMix(s) {
  let hi = laneHi;
  let lo = laneLo;
  for (let i = 0; i < s.length; i++) {
    lo = (lo ^ s.charCodeAt(i)) >>> 0;
    const bP = (lo & 65535) * FNV_PRIME_LOW;
    const aP = (lo >>> 16) * FNV_PRIME_LOW + (bP >>> 16);
    const carry = aP >>> 16;
    hi = carry + Math.imul(hi, FNV_PRIME_LOW) + (lo << 8) >>> 0;
    lo = ((aP & 65535) << 16 | bP & 65535) >>> 0;
  }
  laneHi = hi;
  laneLo = lo;
}
function fnv1a64(s) {
  laneHi = FNV_OFFSET_HI;
  laneLo = FNV_OFFSET_LO;
  fnvMix(s);
  return BigInt(laneHi) << 32n | BigInt(laneLo);
}
var TRACKING_PARAMS;
var SHARE_SI_HOSTS;
var LOCAL_FILE_DOMAIN;
var FNV_OFFSET_HI;
var FNV_OFFSET_LO;
var FNV_PRIME_LOW;
var laneHi;
var laneLo;
var init_url = __esm({
  "src/url.ts"() {
    "use strict";
    init_trim();
    TRACKING_PARAMS = /^(utm_|fbclid$|gclid$|gclsrc$|dclid$|msclkid$|yclid$|twclid$|ttclid$|li_fat_id$|mkt_tok$|_gl$|mc_|ref_src$|ref_url$|spm$|_hsenc$|_hsmi$|igshid$|igsh$)/i;
    SHARE_SI_HOSTS = /(^|\.)(youtube\.com|youtu\.be|spotify\.com)$/;
    LOCAL_FILE_DOMAIN = "local file";
    FNV_OFFSET_HI = 3421674724;
    FNV_OFFSET_LO = 2216829733;
    FNV_PRIME_LOW = 435;
    laneHi = 0;
    laneLo = 0;
  }
});
function parse(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:" ? u : void 0;
  } catch {
    return void 0;
  }
}
function isYoutubeHost(host) {
  const h = host.toLowerCase();
  return YOUTUBE_HOSTS.some((d) => onHost(h, d));
}
function youtubeVideoId(url) {
  const u = parse(url);
  if (!u) return void 0;
  const host = u.hostname.toLowerCase();
  let id;
  if (host === "youtu.be" || host === "www.youtu.be") id = u.pathname.split("/")[1];
  else if (isYoutubeHost(host)) {
    if (u.pathname === "/watch") id = u.searchParams.get("v") ?? void 0;
    else id = /^\/(?:shorts|embed|live|v)\/([^/]+)/.exec(u.pathname)?.[1];
  }
  return id && VIDEO_ID.test(id) ? id : void 0;
}
function youtubeListKind(url) {
  const u = parse(url);
  if (!u || !isYoutubeHost(u.hostname)) return void 0;
  if (u.searchParams.get("list")) return "playlist";
  if (/^\/(?:@[^/]+|channel\/[^/]+|c\/[^/]+|user\/[^/]+)/.test(u.pathname)) return "channel";
  return void 0;
}
function knownVideo(url) {
  const id = youtubeVideoId(url);
  if (id) return { site: "youtube", url: `https://www.youtube.com/watch?v=${id}`, key: id };
  const u = parse(url);
  if (!u) return void 0;
  const host = u.hostname.toLowerCase();
  for (const rule of HOSTS) {
    if (!rule.domains.some((d) => onHost(host, d))) continue;
    const m = rule.video.exec(u.pathname);
    if (!m) continue;
    if (!rule.canonical) return { site: rule.site, url: u.toString() };
    const c = rule.canonical(m, u);
    return { site: rule.site, url: c.url, key: safeKey(rule.site, c.id) };
  }
  return void 0;
}
function videoSource(url, opts = {}) {
  const known = knownVideo(url);
  if (known) return known;
  if (!opts.anySite) return void 0;
  const u = parse(url);
  return u ? { site: "web", url: u.toString() } : void 0;
}
function videoRunKey(site, id, pageUrl) {
  if (site === "youtube" && VIDEO_ID.test(id)) return id;
  const key = safeKey(site, id);
  const altered = key !== `${site}-${id}`;
  return site === "web" || altered ? `${key.slice(0, 110)}-${shortHash(pageUrl ? withoutSignature(pageUrl) : id)}` : key;
}
function pageHash(url) {
  const page = withoutSignature(url).replace(/^([a-z][a-z0-9+.-]*:\/\/[^/?#:@]*):[^/?#]*@/i, "$1@");
  return createHash("sha256").update(page).digest("hex").slice(0, 32);
}
function videoUrlAt(webpageUrl, seconds3) {
  const t = Math.max(0, Math.floor(seconds3));
  const u = parse(webpageUrl);
  if (!u) return webpageUrl;
  const host = u.hostname.toLowerCase();
  if (isYoutubeHost(host) || host === "youtu.be") u.searchParams.set("t", `${t}s`);
  else if (onHost(host, "vimeo.com")) u.hash = `t=${t}s`;
  else if (onHost(host, "dailymotion.com")) u.searchParams.set("start", String(t));
  else if (onHost(host, "twitch.tv")) u.searchParams.set("t", `${Math.floor(t / 3600)}h${Math.floor(t % 3600 / 60)}m${t % 60}s`);
  else return webpageUrl;
  return u.toString();
}
var VIDEO_ID;
var YOUTUBE_HOSTS;
var onHost;
var HOSTS;
var safeKey;
var shortHash;
var init_url2 = __esm({
  "src/video/url.ts"() {
    "use strict";
    init_redact();
    init_url();
    VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
    YOUTUBE_HOSTS = ["youtube.com", "youtube-nocookie.com"];
    onHost = (host, domain) => host === domain || host.endsWith(`.${domain}`);
    HOSTS = [
      {
        site: "vimeo",
        domains: ["vimeo.com"],
        // vimeo.com/<id>, vimeo.com/<id>/<hash> (unlisted), vimeo.com/channels/<c>/<id>,
        // vimeo.com/groups/<g>/videos/<id>, player.vimeo.com/video/<id>.
        video: /^\/(?:video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/)?(\d{5,})(?:\/([0-9a-f]{6,}))?\/?$/,
        // The player URL, because vimeo.com's own page now answers yt-dlp with a
        // login wall while the player serves a public video — and its subtitles.
        canonical: (m, u) => {
          const hash = m[2] ?? u.searchParams.get("h") ?? void 0;
          return { id: m[1], url: `https://player.vimeo.com/video/${m[1]}${hash ? `?h=${hash}` : ""}` };
        }
      },
      {
        site: "dailymotion",
        domains: ["dailymotion.com"],
        video: /^\/(?:embed\/)?video\/([a-z0-9]{5,})(?:_[^/]*)?\/?$/i,
        canonical: (m) => ({ id: m[1], url: `https://www.dailymotion.com/video/${m[1]}` })
      },
      {
        site: "dailymotion",
        domains: ["dai.ly"],
        video: /^\/([a-z0-9]{5,})\/?$/i,
        canonical: (m) => ({ id: m[1], url: `https://www.dailymotion.com/video/${m[1]}` })
      },
      // Where the URL names the video, its key does too: a video read once is
      // reused with no yt-dlp call at all, as on YouTube.
      {
        site: "twitch",
        domains: ["twitch.tv"],
        video: /^\/videos\/(\d+)\/?$/,
        canonical: (m) => ({ id: m[1], url: `https://www.twitch.tv/videos/${m[1]}` })
      },
      { site: "twitch", domains: ["twitch.tv"], video: /^\/[^/]+\/clip\/[^/]+\/?$/ },
      {
        site: "ted",
        domains: ["ted.com"],
        video: /^\/talks\/([\w-]+)\/?$/,
        canonical: (m) => ({ id: m[1], url: `https://www.ted.com/talks/${m[1]}` })
      },
      {
        site: "loom",
        domains: ["loom.com"],
        video: /^\/(?:share|embed)\/([0-9a-f]{16,})\/?$/,
        canonical: (m) => ({ id: m[1], url: `https://www.loom.com/share/${m[1]}` })
      },
      {
        site: "tiktok",
        domains: ["tiktok.com"],
        video: /^\/(@[^/]+)\/video\/(\d+)\/?$/,
        canonical: (m) => ({ id: m[2], url: `https://www.tiktok.com/${m[1]}/video/${m[2]}` })
      },
      { site: "instagram", domains: ["instagram.com"], video: /^\/(?:reel|reels|tv)\/[\w-]+\/?$/ },
      { site: "facebook", domains: ["facebook.com"], video: /^\/(?:[^/]+\/videos\/[^/]+|reel\/\d+)\/?$/ },
      { site: "facebook", domains: ["fb.watch"], video: /^\/[\w-]{6,}\/?$/ },
      {
        site: "x",
        domains: ["x.com", "twitter.com"],
        video: /^\/([^/]+)\/status\/(\d+)(?:\/video\/\d)?\/?$/,
        canonical: (m) => ({ id: m[2], url: `https://x.com/${m[1]}/status/${m[2]}` })
      },
      { site: "bilibili", domains: ["bilibili.com"], video: /^\/video\/(?:BV\w+|av\d+)\/?$/i },
      { site: "rumble", domains: ["rumble.com"], video: /^\/v[\w-]+\.html$/ },
      { site: "peertube", domains: ["framatube.org", "tilvids.com"], video: /^\/(?:w|videos\/watch)\/[\w-]+\/?$/ }
    ];
    safeKey = (site, id) => `${site}-${id}`.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 120);
    shortHash = (text) => fnv1a64(text).toString(16).padStart(16, "0").slice(0, 8);
  }
});
function toResult(status, stdout, stderr, err) {
  const missing = err?.code === "ENOENT";
  return {
    ok: !missing && status === 0,
    status: status ?? (missing ? 127 : 1),
    stdout,
    stderr: stderr || (err ? err.message : ""),
    ...missing ? { missing: true } : {}
  };
}
function have(cmd) {
  let hit = havePresence.get(cmd);
  if (hit === void 0) {
    const probe = spawnSync2(process.platform === "win32" ? "where" : "which", [cmd], { encoding: "utf8" });
    hit = probe.status === 0 && (probe.stdout ?? "").trim().length > 0;
    havePresence.set(cmd, hit);
  }
  return hit;
}
function shAsync(cmd, args, opts = {}) {
  const timeoutMs = Math.min(opts.timeoutMs ?? defaultTimeoutMs(), MAX_TIMER_MS);
  if (opts.signal?.aborted) return Promise.resolve({ ok: false, status: 130, stdout: "", stderr: "aborted" });
  return new Promise((resolve10) => {
    let settled = false;
    let timer;
    let onAbort;
    const done = (r) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (onAbort) opts.signal?.removeEventListener("abort", onAbort);
      resolve10(r);
    };
    let child;
    try {
      child = spawn3(cmd, args, { cwd: opts.cwd, env: opts.env ?? process.env, stdio: [opts.input === void 0 ? "ignore" : "pipe", "pipe", "pipe"] });
    } catch (e) {
      done({ ok: false, status: 1, stdout: "", stderr: e.message });
      return;
    }
    if (opts.input !== void 0) {
      child.stdin?.on("error", () => {
      });
      child.stdin?.end(opts.input);
    }
    let stdout = "";
    let stderr = "";
    child.stdout?.setEncoding("utf8");
    child.stderr?.setEncoding("utf8");
    child.stdout?.on("data", (d) => {
      if (stdout.length + d.length <= STDOUT_CAP) {
        stdout += d;
        return;
      }
      killTree(child);
      done({ ok: false, status: 1, stdout, stderr: TOO_LONG });
    });
    child.stderr?.on("data", (d) => {
      if (stderr.length < STDOUT_CAP) stderr += d;
    });
    timer = setTimeout(() => {
      killTree(child);
      done({ ok: false, status: 124, stdout, stderr: stderr || `timed out after ${timeoutMs}ms` });
    }, timeoutMs);
    if (opts.signal) {
      onAbort = () => {
        killTree(child);
        done({ ok: false, status: 130, stdout, stderr: "aborted" });
      };
      opts.signal.addEventListener("abort", onAbort, { once: true });
    }
    child.on("error", (e) => done(toResult(null, stdout, stderr, e)));
    child.on("close", (code) => done(toResult(code, stdout, stderr)));
  });
}
var STDOUT_CAP;
var TOO_LONG;
var defaultTimeoutMs;
var havePresence;
var init_exec2 = __esm({
  "src/exec.ts"() {
    "use strict";
    init_brand();
    init_process_tree();
    STDOUT_CAP = 24 * 1024 * 1024;
    TOO_LONG = `the command printed more than ${STDOUT_CAP / 1024 / 1024} MB and was stopped`;
    defaultTimeoutMs = () => envInt("SH_TIMEOUT_MS", 6e4, 1e3, MAX_TIMER_MS);
    havePresence = /* @__PURE__ */ new Map();
  }
});
function ytdlpExtraArgs() {
  return (env("YTDLP_ARGS") ?? "").split(/\s+/).filter(Boolean);
}
function runYtdlp(args, opts = {}) {
  if (cacheMode().offline) return Promise.resolve({ ok: false, status: 1, stdout: "", stderr: YTDLP_OFFLINE });
  const strict = opts.knownOnly ? ["--use-extractors", "default,-generic"] : [];
  const { url } = opts;
  const secret = url !== void 0 && redactUrls(url) !== url;
  const argv = [...strict, ...args, ...ytdlpExtraArgs(), ...secret ? ["--batch-file", "-"] : url ? ["--", url] : []];
  return (opts.run ?? defaultVideoRunner)("yt-dlp", argv, {
    timeoutMs: opts.timeoutMs ?? PROBE_TIMEOUT_MS,
    signal: opts.signal,
    ...secret ? { input: `${url}
` } : {}
  });
}
function siteOf(extractor) {
  const e = extractor.toLowerCase().split(":")[0].replace(/[^a-z0-9]/g, "");
  const known = [
    ["youtube", "youtube"],
    ["vimeo", "vimeo"],
    ["dailymotion", "dailymotion"],
    ["twitch", "twitch"],
    ["twitter", "x"],
    ["ted", "ted"],
    ["loom", "loom"],
    ["tiktok", "tiktok"],
    ["instagram", "instagram"],
    ["facebook", "facebook"],
    ["bilibili", "bilibili"],
    ["rumble", "rumble"],
    ["peertube", "peertube"]
  ];
  if (!e || e === "generic") return "web";
  return known.find(([prefix]) => e.startsWith(prefix))?.[1] ?? e;
}
function splitMachineTracks(site, tracks) {
  if (site !== "dailymotion") return { typed: tracks, machine: [] };
  const named2 = tracks.filter((t) => !SITE_MACHINE_TRACK.test(t));
  if (named2.length) return { typed: tracks.filter((t) => !t.endsWith("-auto")), machine: tracks.filter((t) => t.endsWith("-auto")) };
  return { typed: [], machine: tracks };
}
function videoMetaFromInfo(info, sourceUrl) {
  const id = str(info.id);
  if (!id) return void 0;
  const site = siteOf(str(info.extractor_key) ?? str(info.extractor) ?? "youtube");
  const page = httpUrl(str(info.webpage_url)) ?? httpUrl(str(info.original_url)) ?? httpUrl(sourceUrl) ?? `https://www.youtube.com/watch?v=${id}`;
  const webpageUrl = redactUrls(page);
  const date = str(info.upload_date);
  const tracks = (v) => v && typeof v === "object" ? Object.keys(v).filter((k) => k !== "live_chat") : [];
  const { typed, machine } = splitMachineTracks(site, tracks(info.subtitles));
  const duration = num(info.duration);
  const chapters = Array.isArray(info.chapters) ? info.chapters.map((c) => ({
    start: num(c.start_time) ?? 0,
    end: num(c.end_time) ?? duration ?? 0,
    title: (str(c.title) ?? "").replace(/^<Untitled Chapter (\d+)>$/, "Chapter $1")
  })).filter((c) => c.title) : [];
  return {
    id,
    site,
    key: videoRunKey(site, id, page),
    title: str(info.title) ?? id,
    channel: str(info.channel) ?? str(info.uploader),
    uploadDate: date && /^\d{8}$/.test(date) ? `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(6)}` : void 0,
    duration,
    language: str(info.language),
    chapters,
    subtitles: typed,
    autoCaptions: [...tracks(info.automatic_captions), ...machine],
    webpageUrl,
    ...webpageUrl !== page ? { signed: true } : {},
    ...info.live_status === "is_live" || info.is_live === true ? { live: "live" } : {},
    ...info.live_status === "is_upcoming" ? { live: "upcoming" } : {}
  };
}
async function probeVideo(url, run2 = defaultVideoRunner, signal, knownOnly = false) {
  const r = await runYtdlp(["-J", "--skip-download", "--write-subs", "--no-playlist", "--no-warnings"], { run: run2, url, signal, knownOnly });
  if (signal?.aborted) return { error: "cancelled" };
  if (r.missing) return { error: "install yt-dlp (https://github.com/yt-dlp/yt-dlp) to read videos", missing: true };
  if (!r.ok) return { error: classifyYtdlpError(r.stderr, siteOfUrl(url)) };
  try {
    const parsed3 = JSON.parse(r.stdout);
    if (parsed3?._type === "playlist") return { error: "a list of videos, not one \u2014 name one of them, or read it as a playlist" };
    const meta = parsed3 ? videoMetaFromInfo(parsed3, url) : void 0;
    return meta ? { meta, info: r.stdout } : { error: "no video at this URL (yt-dlp found none)" };
  } catch {
    return { error: "yt-dlp returned unreadable metadata" };
  }
}
function siteOfInfo(info) {
  try {
    const { extractor_key, extractor } = JSON.parse(info);
    const name = str(extractor_key) ?? str(extractor);
    return name && siteOf(name);
  } catch {
    return void 0;
  }
}
function classifyYtdlpError(stderr, site) {
  const s = stderr || "";
  if (s === YTDLP_OFFLINE) return s;
  const unblock = `update yt-dlp (\`${brand().cli} doctor\` shows how old it is) or set ${envName("YTDLP_ARGS")}="--cookies-from-browser firefox"`;
  if (/private video/i.test(s)) return "private video";
  if (/logged-in|log(?:ged)? ?in (?:is )?required|login required|requires? (?:a )?login|--username and --password|account credentials/i.test(s)) {
    return `the site asks yt-dlp to log in \u2014 ${envName("YTDLP_ARGS")}="--cookies-from-browser firefox" passes your browser's session`;
  }
  if (/members[- ]only|join this channel/i.test(s)) return "members-only video";
  if (/confirm your age|age[- ]restricted|inappropriate for some users/i.test(s)) {
    return `age-restricted video \u2014 it needs a signed-in session: ${envName("YTDLP_ARGS")}="--cookies-from-browser firefox"`;
  }
  if (/not a bot|sign in to confirm|po[ _-]?token|HTTP Error 403/i.test(s)) {
    const said2 = /(?:ERROR|WARNING): \[([\w:+-]+)\]/.exec(s)?.[1];
    const who = said2 ? siteOf(said2) : site ?? "youtube";
    return `${SITE_NAMES[who] ?? "the site"} refused yt-dlp \u2014 ${unblock}`;
  }
  if (/has been removed|account .*terminated|no longer available|copyright claim/i.test(s)) return "video removed";
  if (/unavailable|not available/i.test(s)) return "video unavailable";
  if (/timed out after/i.test(s)) return "yt-dlp timed out";
  if (/DRM protected/i.test(s)) return "the site serves this video under DRM: its picture and sound cannot be downloaded (subtitles still can)";
  if (/unsupported url|no video (?:formats|could be found)|no media found|there's no video/i.test(s)) return "no video at this URL (yt-dlp found none)";
  const line = s.split("\n").map((l) => l.trim()).find((l) => l.startsWith("ERROR:"));
  const said = redactUrls(line ?? s.trim().split("\n")[0] ?? "");
  return `yt-dlp failed: ${said.replace(/^ERROR:\s*/, "").slice(0, 200) || "no output"}`;
}
async function withTempDir(label, fn) {
  const dir = mkdtempSync2(join3(tmpdir3(), `${brand().name}-${label}-`));
  try {
    return await fn(dir);
  } finally {
    rmSync2(dir, { recursive: true, force: true });
  }
}
async function downloadSubtitle(info, lang, auto, run2 = defaultVideoRunner, signal, knownOnly = false) {
  return withTempDir("subs", async (dir) => {
    const infoPath = join3(dir, "info.json");
    writeFileSync2(infoPath, info);
    const r = await runYtdlp(
      [
        "--load-info-json",
        infoPath,
        "--skip-download",
        "--no-warnings",
        // A machine track the site lists among its subtitles is downloaded as one.
        auto && !SITE_MACHINE_TRACK.test(lang) ? "--write-auto-subs" : "--write-subs",
        "--sub-langs",
        lang,
        "--sub-format",
        "vtt/srt",
        "-o",
        join3(dir, "sub.%(ext)s")
      ],
      { run: run2, timeoutMs: SUBTITLE_TIMEOUT_MS, signal, knownOnly }
    );
    const file = readdirSync2(dir).find((f) => f.endsWith(".vtt")) ?? readdirSync2(dir).find((f) => f.endsWith(".srt"));
    if (file) return { vtt: readFileSync3(join3(dir, file), "utf8") };
    if (signal?.aborted) return { error: "cancelled" };
    return { error: r.ok ? `yt-dlp wrote no ${lang} track` : classifyYtdlpError(r.stderr, siteOfInfo(info)) };
  });
}
async function ytdlpVersionAge(run2 = defaultVideoRunner, now = Date.now()) {
  const r = await run2("yt-dlp", ["--version"], { timeoutMs: 2e4 });
  if (!r.ok) return void 0;
  const version = r.stdout.trim().split("\n")[0] ?? "";
  const m = /^(\d{4})\.(\d{2})\.(\d{2})/.exec(version);
  if (!m) return { version };
  const released = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return { version, ageDays: Math.max(0, Math.floor((now - released) / 864e5)) };
}
async function downloadMedia(args, dir, stem, opts) {
  let stderr = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    const timeoutMs = typeof opts.timeoutMs === "function" ? opts.timeoutMs() : opts.timeoutMs;
    const r = await runYtdlp([...args, "--no-warnings", "-o", join3(dir, `${stem}.%(ext)s`)], {
      run: opts.run,
      url: opts.url,
      timeoutMs,
      signal: opts.signal,
      knownOnly: opts.knownOnly
    });
    if (opts.signal?.aborted) return { error: "cancelled" };
    if (r.status === 124) return { error: "timed out", timedOut: true };
    const file = r.ok ? readdirSync2(dir).find((f) => f.startsWith(`${stem}.`) && !/\.part(?:-Frag\d+)?$|\.ytdl$|\.f\d+\.\w+$/.test(f)) : void 0;
    if (file) return { file };
    stderr = r.ok ? "yt-dlp wrote no file" : r.stderr;
  }
  return { error: classifyYtdlpError(stderr, opts.url ? siteOfUrl(opts.url) : opts.info && siteOfInfo(opts.info)) };
}
var defaultVideoRunner;
var PROBE_TIMEOUT_MS;
var SUBTITLE_TIMEOUT_MS;
var YTDLP_OFFLINE;
var str;
var httpUrl;
var num;
var SITE_MACHINE_TRACK;
var SITE_NAMES;
var siteOfUrl;
var init_ytdlp = __esm({
  "src/video/ytdlp.ts"() {
    "use strict";
    init_brand();
    init_cache_mode();
    init_exec2();
    init_redact();
    init_url2();
    defaultVideoRunner = (cmd, args, opts) => shAsync(cmd, args, opts);
    PROBE_TIMEOUT_MS = 12e4;
    SUBTITLE_TIMEOUT_MS = 12e4;
    YTDLP_OFFLINE = "offline: yt-dlp was not run";
    str = (v) => typeof v === "string" && v.trim() ? v.replace(/\s+/g, " ").trim() : void 0;
    httpUrl = (v) => v && /^https?:\/\/\S+$/i.test(v) ? v : void 0;
    num = (v) => typeof v === "number" && Number.isFinite(v) ? v : void 0;
    SITE_MACHINE_TRACK = /-auto$|^und$/;
    SITE_NAMES = {
      youtube: "YouTube",
      vimeo: "Vimeo",
      dailymotion: "Dailymotion",
      twitch: "Twitch",
      x: "X",
      ted: "TED",
      loom: "Loom",
      tiktok: "TikTok",
      instagram: "Instagram",
      facebook: "Facebook",
      bilibili: "Bilibili",
      rumble: "Rumble"
    };
    siteOfUrl = (url) => knownVideo(url)?.site ?? (youtubeListKind(url) ? "youtube" : "web");
  }
});
function seconds(stamp) {
  const parts = stamp.replace(",", ".").split(":").map(Number);
  return parts.reduce((acc, p) => acc * 60 + p, 0);
}
function decode2(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole2, name) => {
    if (name[0] === "#") {
      const code = name[1] === "x" || name[1] === "X" ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1));
      return Number.isFinite(code) && code > 0 && code <= 1114111 ? String.fromCodePoint(code) : whole2;
    }
    return ENTITIES2[name.toLowerCase()] ?? whole2;
  });
}
function parseVtt(src, opts = {}) {
  const text = src.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const srt = !/^WEBVTT/.test(text) && /^\s*\d+[ \t]*\n\d{2}:\d{2}:\d{2}[,.]\d{3}\s+-->/.test(text);
  if (!/^WEBVTT/.test(text) && !srt) return [];
  const rolling = opts.rolling ?? (/<\d{2}:\d{2}[:.]\d/.test(text) || /<c>/.test(text));
  const out = [];
  let shown = [];
  let last = "";
  for (const raw of cueBlocks(text)) {
    const m = TIMING.exec(raw[0]);
    const start = seconds(m[1]);
    const end = seconds(m[2]);
    const lines = raw.slice(1).map(clean).filter(Boolean);
    const cue = `${start} ${end}
${lines.join("\n")}`;
    if (cue === last) continue;
    last = cue;
    const previous = shown;
    shown = lines;
    if (end - start < MIN_CUE_S) continue;
    let fresh = lines;
    if (rolling) {
      fresh = lines.slice(repeatedLead(lines, previous));
      const held = previous[previous.length - 1];
      if (held && fresh[0]?.startsWith(`${held} `)) fresh = [fresh[0].slice(held.length + 1), ...fresh.slice(1)];
    }
    if (fresh.length) out.push({ start, end, text: fresh.join(" ") });
  }
  return out;
}
function cueBlocks(text) {
  const cues = [];
  let numbered;
  for (const block of text.split(/\n{2,}/)) {
    let cue;
    let above = "";
    for (const line of block.split("\n")) {
      if (TIMING.test(line)) {
        const index = /^\d+[ \t]*$/.test(above);
        numbered ??= index;
        if (cue && numbered && index) cue.pop();
        cue = [line];
        cues.push(cue);
      } else cue?.push(line);
      above = line;
    }
  }
  return cues;
}
function repeatedLead(lines, previous) {
  for (let n = Math.min(lines.length, previous.length); n > 0; n--) {
    const tail = previous.slice(previous.length - n);
    if (tail.every((l, i) => l === lines[i])) return n;
  }
  return 0;
}
function mergeSegments(cues, breaks = []) {
  const out = [];
  let cur;
  const flush2 = () => {
    if (cur) out.push(cur);
    cur = void 0;
  };
  const crossesBreak = (from, to) => breaks.some((b) => b > from + BREAK_SLACK_S && b <= to + BREAK_SLACK_S);
  let sentences2 = 0;
  let spaceRuns = 0;
  let endsInSpace = false;
  for (const cue of cues) {
    if (cur && (cue.start - cur.end > PAUSE_S || cue.end - cur.start > MAX_SEGMENT_S || crossesBreak(cur.start, cue.start))) flush2();
    const found = cue.text.match(SENTENCE_END)?.length ?? 0;
    const runs = cue.text.match(/\s+/g)?.length ?? 0;
    if (cur) {
      sentences2 += found;
      spaceRuns += runs + 1 - Number(endsInSpace) - Number(/^\s/.test(cue.text));
      endsInSpace = cue.text === "" || /\s$/.test(cue.text);
      cur = { start: cur.start, end: Math.max(cur.end, cue.end), text: `${cur.text} ${cue.text}` };
    } else {
      sentences2 = found;
      spaceRuns = runs;
      endsInSpace = /\s$/.test(cue.text);
      cur = { ...cue };
    }
    if (sentences2 >= MAX_SENTENCES || ENDS_SENTENCE.test(cue.text) && spaceRuns + 1 >= WORDS_TO_CLOSE) flush2();
  }
  flush2();
  return out;
}
var TIMING;
var MIN_CUE_S;
var ENTITIES2;
var clean;
var SENTENCE_END;
var ENDS_SENTENCE;
var MAX_SEGMENT_S;
var MAX_SENTENCES;
var PAUSE_S;
var WORDS_TO_CLOSE;
var BREAK_SLACK_S;
var init_vtt = __esm({
  "src/video/vtt.ts"() {
    "use strict";
    TIMING = /^((?:\d+:)?\d{1,2}:\d{2}[.,]\d{3})\s+-->\s+((?:\d+:)?\d{1,2}:\d{2}[.,]\d{3})/;
    MIN_CUE_S = 0.05;
    ENTITIES2 = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", lrm: "", rlm: "" };
    clean = (line) => decode2(line.replace(/<[^<>]*>/g, "").replace(/\{\\[^{}]*\}/g, "")).replace(/\s+/g, " ").trim();
    SENTENCE_END = /(?<![.!?…])[.!?…]+["'”’)\]]*(?=\s|$)/g;
    ENDS_SENTENCE = /(?<![.!?…])[.!?…]+["'”’)\]]*$/;
    MAX_SEGMENT_S = 30;
    MAX_SENTENCES = 3;
    PAUSE_S = 5;
    WORDS_TO_CLOSE = 25;
    BREAK_SLACK_S = 0.5;
  }
});
function whisperBudgetLeft() {
  return Math.max(0, envInt("WHISPER_MAX", DEFAULT_MAX) - spent2);
}
function whisperOff() {
  return envInt("WHISPER_MAX", DEFAULT_MAX) === 0 ? `whisper is switched off (${envName("WHISPER_MAX")}=0)` : void 0;
}
function whisperModel() {
  return env("WHISPER_MODEL") ?? DEFAULT_MODEL;
}
function whisperSegments(json2) {
  try {
    const parsed3 = JSON.parse(json2);
    return (parsed3.segments ?? []).map((s) => ({
      start: Number(s.start),
      end: Number(s.end),
      text: String(s.text ?? "").replace(/\s+/g, " ").trim()
    })).filter((s) => Number.isFinite(s.start) && Number.isFinite(s.end) && s.text);
  } catch {
    return [];
  }
}
function whisperLanguage(tag) {
  const base3 = tag?.toLowerCase().split(/[-_]/)[0];
  return base3 && /^[a-z]{2,3}$/.test(base3) ? base3 : void 0;
}
async function whisperTranscribe(info, language, run2, signal, knownOnly = false) {
  if (whisperBudgetLeft() <= 0) return { declined: "budget" };
  spent2++;
  const refund = (r) => {
    spent2 = Math.max(0, spent2 - 1);
    return r;
  };
  const budgetMs = envInt("WHISPER_TIMEOUT_MS", DEFAULT_TIMEOUT_MS2, 1e3);
  const deadline = Date.now() + budgetMs;
  const left = () => Math.max(1e3, deadline - Date.now());
  const timedOut = { failed: `whisper: timed out after ${Math.round(budgetMs / 6e4)} min (${envName("WHISPER_TIMEOUT_MS")})` };
  return withTempDir("whisper", async (dir) => {
    const infoPath = join4(dir, "info.json");
    writeFileSync3(infoPath, info);
    const dl = await downloadMedia(["--load-info-json", infoPath, "-f", AUDIO_FORMAT], dir, "audio", { run: run2, timeoutMs: left, signal, knownOnly, info });
    if (signal?.aborted) return refund({ failed: "whisper: cancelled" });
    if ("timedOut" in dl) return refund(timedOut);
    if ("error" in dl) return refund({ failed: `whisper: the audio download failed (${dl.error})` });
    const audio = dl.file;
    const wav = join4(dir, "speech.wav");
    const ff = await run2("ffmpeg", ["-nostdin", "-hide_banner", "-loglevel", "error", "-y", "-i", join4(dir, audio), "-ar", "16000", "-ac", "1", wav], {
      timeoutMs: left(),
      signal
    });
    if (ff.missing) return refund({ failed: "whisper needs ffmpeg", unavailable: true });
    if (signal?.aborted) return refund({ failed: "whisper: cancelled" });
    if (ff.status === 124) return refund(timedOut);
    if (!ff.ok || !existsSync2(wav)) return refund({ failed: "whisper: ffmpeg could not convert the audio" });
    const args = ["--with", PYAV_PIN, "whisper-ctranslate2", wav, "--model", whisperModel(), "--output_format", "json", "--output_dir", dir];
    const lang = whisperLanguage(language);
    if (lang) args.push("--language", lang);
    const w = await run2("uvx", args, { timeoutMs: left(), cwd: dir, signal, env: whisperEnv() });
    if (w.missing) return refund({ failed: "whisper needs uvx", unavailable: true });
    if (signal?.aborted) return { failed: "whisper: cancelled" };
    if (w.status === 124) return timedOut;
    const out = join4(dir, "speech.json");
    if (!w.ok || !existsSync2(out)) return { failed: `whisper: ${w.stderr.trim().split("\n").pop() || "failed"}` };
    return { segments: whisperSegments(readFileSync4(out, "utf8")) };
  });
}
var DEFAULT_MAX;
var DEFAULT_TIMEOUT_MS2;
var DEFAULT_MODEL;
var PYAV_PIN;
var AUDIO_FORMAT;
var spent2;
var WHISPER_PYTHON;
var whisperEnv;
var init_whisper = __esm({
  "src/video/whisper.ts"() {
    "use strict";
    init_brand();
    init_cache_mode();
    init_ytdlp();
    DEFAULT_MAX = 3;
    DEFAULT_TIMEOUT_MS2 = 30 * 6e4;
    DEFAULT_MODEL = "small";
    PYAV_PIN = "av<18";
    AUDIO_FORMAT = "bestaudio/best";
    spent2 = 0;
    WHISPER_PYTHON = ">=3.10,<3.15";
    whisperEnv = () => ({
      UV_PYTHON: WHISPER_PYTHON,
      ...process.env,
      ...cacheMode().offline ? { UV_OFFLINE: "1", HF_HUB_OFFLINE: "1" } : {}
    });
  }
});
function videoDeps(own) {
  return { run: own?.run ?? processDeps.run ?? defaultVideoRunner, have: own?.have ?? processDeps.have ?? have };
}
function enabledTranscribers(engines) {
  return engines ?? enginesFromEnv("VIDEO_ENGINES", VIDEO_TRANSCRIBERS) ?? VIDEO_TRANSCRIBERS;
}
function assessTranscript(segments, duration) {
  const words3 = segments.reduce((n, s) => n + s.text.split(/\s+/).filter(Boolean).length, 0);
  if (!words3) return { ok: false, reason: "empty transcript" };
  if (duration && duration > 60) {
    const minutes2 = duration / 60;
    if (words3 / minutes2 < MIN_WORDS_PER_MINUTE) {
      return { ok: false, reason: `transcript too sparse: ${words3} words over ${Math.round(minutes2)} min \u2014 music or a silent video?` };
    }
  }
  return { ok: true };
}
function pickManualTrack(meta, lang) {
  const tracks = meta.subtitles;
  if (!tracks.length) return void 0;
  for (const want of [lang, meta.language, "en"]) {
    if (!want) continue;
    const exact = tracks.find((t) => t.toLowerCase() === want.toLowerCase());
    if (exact) return exact;
    const sameBase = tracks.find((t) => base(t) === base(want));
    if (sameBase) return sameBase;
  }
  return tracks[0];
}
function pickAutoTrack(meta) {
  const tracks = meta.autoCaptions;
  const lang = meta.language;
  if (lang) {
    for (const want of [`${lang}-orig`, `${lang}-auto`, lang]) {
      const hit = tracks.find((t) => t.toLowerCase() === want.toLowerCase());
      if (hit) return hit;
    }
    const orig = tracks.find((t) => t.endsWith("-orig") && base(t) === base(lang));
    if (orig) return orig;
  } else {
    const origs = tracks.filter((t) => t.endsWith("-orig"));
    if (origs.length === 1) return origs[0];
  }
  const heard = tracks.filter((t) => t.endsWith("-auto"));
  if (heard.length === 1) return heard[0];
  return heard.length ? void 0 : tracks.find((t) => t === "und");
}
async function subtitleRung(auto, meta, info, opts, deps) {
  const track2 = auto ? pickAutoTrack(meta) : pickManualTrack(meta, opts.lang);
  if (!track2) return { failure: auto ? "no auto-captions in the video's language" : "no manual subtitles", noTrack: true };
  const got = await downloadSubtitle(info, track2, auto, deps.run, opts.signal, opts.knownHostsOnly);
  if ("error" in got) return { failure: `${auto ? "auto-captions" : "subtitles"} (${track2}): ${got.error}` };
  const rolling = auto && !/-auto$|^und$/.test(track2);
  return { segments: mergeSegments(parseVtt(got.vtt, { rolling }), chapterStarts(meta)), track: track2 };
}
async function whisperRung(meta, info, opts, deps) {
  const off = whisperOff();
  if (off) return { failure: off };
  const missing = ["uvx", "ffmpeg"].filter((c) => !deps.have(c));
  if (missing.length) return { failure: "whisper needs uvx and ffmpeg", unavailable: true };
  if (whisperBudgetLeft() <= 0) return { failure: `this run's whisper budget is spent (raise ${envName("WHISPER_MAX")})` };
  const r = await whisperTranscribe(info, meta.language, deps.run, opts.signal, opts.knownHostsOnly);
  if ("segments" in r) return { segments: mergeSegments(r.segments, chapterStarts(meta)) };
  if ("declined" in r) return { failure: `this run's whisper budget is spent (raise ${envName("WHISPER_MAX")})` };
  return { failure: r.failed, unavailable: r.unavailable };
}
async function transcribeVideo(url, opts = {}) {
  const none = (reason2, meta2) => ({
    text: "",
    segments: [],
    chapters: meta2?.chapters ?? [],
    ...meta2 ? { meta: meta2 } : {},
    reason: reason2
  });
  const source2 = videoSource(url, { anySite: !opts.knownHostsOnly });
  if (!source2) return none(`not a video URL${opts.knownHostsOnly ? " on a known video host" : ""}: ${redactUrls(url)}`);
  const deps = videoDeps(opts.deps);
  const rungs = enabledTranscribers(opts.engines);
  if (!rungs.length) return none(everyRungOff());
  const probe = opts.probed ?? await probeVideo(source2.url, deps.run, opts.signal, opts.knownHostsOnly);
  if ("error" in probe) return none(probe.error);
  const { meta, info } = probe;
  if (meta.live) return none(`live stream ${meta.live === "live" ? "in progress" : "not started yet"} \u2014 read it once it has ended`, meta);
  const failures = [];
  let noTrack = 0;
  let subtitleRungs = 0;
  let whisperMissing = false;
  let gateReason;
  for (const rung of rungs) {
    if (opts.signal?.aborted) return none("cancelled", meta);
    if (rung !== "whisper") subtitleRungs++;
    const known = dead3.get(rung);
    let got;
    if (known) got = { failure: known, unavailable: true };
    else {
      try {
        got = rung === "whisper" ? await whisperRung(meta, info, opts, deps) : await subtitleRung(rung === "auto-subs", meta, info, opts, deps);
      } catch (e) {
        got = { failure: `${rung}: ${e.message}` };
      }
    }
    if (opts.signal?.aborted) return none("cancelled", meta);
    if ("failure" in got) {
      if (got.unavailable) dead3.set(rung, got.failure);
      if (rung === "whisper" && got.unavailable) whisperMissing = true;
      if (got.noTrack) noTrack++;
      failures.push(got.failure);
      continue;
    }
    const verdict = assessTranscript(got.segments, meta.duration);
    if (verdict.ok)
      return { text: plain(got.segments), segments: got.segments, chapters: meta.chapters, meta, via: rung, ...got.track ? { track: got.track } : {} };
    gateReason = verdict.reason;
  }
  let reason;
  if (subtitleRungs && noTrack === subtitleRungs && whisperMissing && !gateReason) reason = "no subtitles, and whisper needs uvx and ffmpeg";
  else reason = [...new Set([gateReason, ...failures].filter(Boolean))].join("; ");
  return none(reason || "no transcript", meta);
}
var VIDEO_TRANSCRIBERS;
var processDeps;
var dead3;
var everyRungOff;
var MIN_WORDS_PER_MINUTE;
var base;
var chapterStarts;
var plain;
var init_ladder3 = __esm({
  "src/video/ladder.ts"() {
    "use strict";
    init_brand();
    init_exec2();
    init_ladder();
    init_redact();
    init_url2();
    init_vtt();
    init_whisper();
    init_ytdlp();
    VIDEO_TRANSCRIBERS = ["manual-subs", "auto-subs", "whisper"];
    processDeps = {};
    dead3 = /* @__PURE__ */ new Map();
    everyRungOff = () => `every transcript rung is switched off (${envName("VIDEO_ENGINES")})`;
    MIN_WORDS_PER_MINUTE = 5;
    base = (tag) => tag.toLowerCase().split(/[-_]/)[0];
    chapterStarts = (meta) => meta.chapters.map((c) => c.start);
    plain = (segments) => segments.map((s) => s.text).join("\n");
  }
});
function formatStamp(seconds3) {
  const t = Math.max(0, Math.floor(Number.isFinite(seconds3) ? seconds3 : 0));
  const pad2 = (n) => String(n).padStart(2, "0");
  const h = Math.floor(t / 3600);
  const m = Math.floor(t % 3600 / 60);
  const s = t % 60;
  return h ? `${h}:${pad2(m)}:${pad2(s)}` : `${pad2(m)}:${pad2(s)}`;
}
function stampSeconds(stamp) {
  const m = STAMP.exec(stamp.trim());
  if (!m) return void 0;
  const h = m[1] === void 0 ? 0 : Number(m[1]);
  const min = Number(m[2]);
  const s = Number(m[3]);
  if (s > 59 || m[1] !== void 0 && min > 59) return void 0;
  return h * 3600 + min * 60 + s;
}
function source(t) {
  if (!t.via) return void 0;
  const site = t.meta?.site ?? "youtube";
  const label = t.via === "auto-subs" && site !== "youtube" ? `the site's auto-captions` : VIA_LABEL[t.via] ?? t.via;
  const how = `${label} (${t.via}${t.track ? `, track ${t.track}` : ""})`;
  const spoken = t.meta?.language;
  if (t.track && spoken && baseLang(t.track) !== baseLang(spoken)) return `${how} \u2014 a translation: the video speaks ${spoken}`;
  return how;
}
function transcriptMarkdown(t) {
  if (!t.segments.length) return "";
  const meta = t.meta;
  const head = [`# ${meta?.title ?? "Video transcript"}`, ""];
  if (meta) {
    const facts = [
      meta.channel && `- Channel: ${meta.channel}`,
      meta.uploadDate && `- Published: ${meta.uploadDate}`,
      meta.duration !== void 0 && `- Duration: ${formatStamp(meta.duration)}`,
      `- URL: ${meta.webpageUrl}`,
      t.via && `- Transcript: ${source(t)}`
    ].filter(Boolean);
    head.push(...facts, "");
  }
  const body = [];
  const chapters = [...t.chapters].sort((a, b) => a.start - b.start);
  let c = -1;
  for (const seg of t.segments) {
    while (c + 1 < chapters.length && chapters[c + 1].start <= seg.start + 0.5) {
      c++;
      body.push(`## ${chapters[c].title}`, "");
    }
    body.push(paragraph(seg), "");
  }
  return [...head, ...body].join("\n").trimEnd() + "\n";
}
var STAMP;
var VIA_LABEL;
var paragraph;
var baseLang;
var init_markdown = __esm({
  "src/video/markdown.ts"() {
    "use strict";
    STAMP = /^(?:(\d+):)?(\d{1,2}):(\d{2})$/;
    VIA_LABEL = {
      "manual-subs": "manual subtitles",
      "auto-subs": "YouTube auto-captions",
      whisper: "local whisper transcription"
    };
    paragraph = (s) => `[${formatStamp(s.start)}] ${s.text}`;
    baseLang = (tag) => tag.toLowerCase().replace(/-orig$/, "").split(/[-_]/)[0];
  }
});
function isNoWrite() {
  return flagged || envFlag("NO_WRITE");
}
function ensureDir(dir) {
  if (isNoWrite()) return;
  mkdirSync(dir, { recursive: true });
}
function writeArtifact(path, content) {
  if (isNoWrite()) {
    const at = collected.findIndex((a) => a.path === path);
    if (at !== -1) collected[at] = { path, content };
    else collected.push({ path, content });
    return path;
  }
  writeFileAtomic(path, content);
  return path;
}
function writeFileAtomic(path, content, mode2) {
  const tmp = `${path}.${process.pid}.${tmpCounter++}.tmp`;
  try {
    writeFileSync4(tmp, content, mode2 === void 0 ? void 0 : { mode: mode2 });
    renameSync(tmp, path);
  } catch (e) {
    try {
      unlinkSync(tmp);
    } catch {
    }
    throw e;
  }
}
var flagged;
var collected;
var tmpCounter;
var init_no_write = __esm({
  "src/no-write.ts"() {
    "use strict";
    init_brand();
    flagged = false;
    collected = [];
    tmpCounter = 0;
  }
});
function openPrivateTmpDir(dir, create) {
  const uid = typeof process.getuid === "function" ? process.getuid() : void 0;
  if (create) mkdirSync2(dirname(dirname(dir)), { recursive: true });
  const levels = [dirname(dir), dir];
  let parentClosed = false;
  for (const [i, p] of levels.entries()) {
    if (create) mkdirPrivate(p);
    let st;
    try {
      st = lstatSync(p);
    } catch (e) {
      if (e.code === "ENOENT") return {};
      return { refused: `${p} cannot be inspected (${e.message})` };
    }
    if (st.isSymbolicLink()) return { refused: `${p} is a symbolic link` };
    if (!st.isDirectory()) return { refused: `${p} is not a directory` };
    if (st.uid !== uid) return { refused: `${p} belongs to another user` };
    if (i === 0) parentClosed = (st.mode & 9) === 0;
    if (st.mode & 18 && (i === 0 || !parentClosed || isNoWrite())) {
      return { refused: `${p} is writable by other users (it is yours: \`chmod 700 ${p}\` if you trust what it holds)` };
    }
    if (st.mode & 63 && !isNoWrite()) {
      try {
        chmodSync(p, 448);
      } catch {
      }
    }
  }
  return { dir };
}
function mkdirPrivate(p) {
  try {
    mkdirSync2(p, { mode: 448 });
  } catch (e) {
    if (e.code !== "EEXIST") throw e;
  }
}
var init_private_dir = __esm({
  "src/private-dir.ts"() {
    "use strict";
    init_no_write();
  }
});
function fenceAfter(line, open2) {
  const m = FENCE_LINE.exec(line);
  if (!m) return open2;
  const run2 = m[1];
  if (open2) return run2[0] === open2.ch && run2.length >= open2.len && m[2].trim() === "" ? void 0 : open2;
  return run2[0] === "`" && m[2].includes("`") ? void 0 : { ch: run2[0], len: run2.length };
}
var REDIRECT_STATUS;
var DOT_SEGMENT;
var MAX_IDENT;
var DEFAULT_MAX_RESPONSE_BYTES;
var FENCE_LINE;
var init_shared = __esm({
  "src/shared.ts"() {
    "use strict";
    REDIRECT_STATUS = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
    DOT_SEGMENT = /^(?:\.|%2e){1,2}$/i;
    MAX_IDENT = 64;
    DEFAULT_MAX_RESPONSE_BYTES = 4 * 1024 * 1024;
    FENCE_LINE = /^\s*(`{3,}|~{3,})([^\n]*)$/;
  }
});
function isStopword(term) {
  const t = term.toLowerCase();
  if (STOPWORDS.has(t)) return true;
  if (LOCALE_STOPWORDS.has(t) && !(term !== t && term === term.toUpperCase())) return true;
  const extra = brand().extraStopwords;
  return extra ? extraStopwordSet(extra).has(t) : false;
}
function extraStopwordSet(extra) {
  const hit = extraSets.get(extra);
  if (hit && hit.length === extra.length) return hit.set;
  const set = new Set(extra.map((w) => w.toLowerCase()));
  extraSets.set(extra, { length: extra.length, set });
  return set;
}
function baseChar(ch) {
  const known = BASE_OF.get(ch);
  if (known) return known;
  const stripped = ch.normalize("NFD").replace(new RegExp("\\p{M}+", "gu"), "");
  return stripped.length === 1 ? stripped : ch;
}
function deaccent(s) {
  if (!NON_ASCII.test(s)) return s;
  let out = "";
  for (const ch of s) out += baseChar(ch);
  return out;
}
function foldPlural(t) {
  if (t.length > 4 && t.endsWith("ies")) return t.slice(0, -3) + "y";
  if (t.length > 4 && /(?:[sxz]|[cs]h)es$/.test(t)) return t.slice(0, -2);
  if (t.length > 3 && t.endsWith("s") && !/(?:ss|us|is)$/.test(t)) return t.slice(0, -1);
  return t;
}
function foldTerm(raw) {
  return foldPlural(deaccent(raw.toLowerCase()));
}
function subtokens(raw) {
  if (raw.length > MAX_IDENT) return [];
  const spaced = raw.replace(new RegExp("([\\p{Ll}\\p{N}])(\\p{Lu})", "gu"), "$1 $2").replace(new RegExp("(\\p{Lu}+)(\\p{Lu}\\p{Ll})", "gu"), "$1 $2").replace(new RegExp("(\\p{L})(\\p{N})", "gu"), "$1 $2").replace(new RegExp("(\\p{N})(\\p{L})", "gu"), "$1 $2");
  const parts = spaced.split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
  if (parts.length < 2) return [];
  if (/^[\p{L}\p{M}]+$/u.test(raw) && parts.some((p) => p.length === 1)) return [];
  const out = [];
  for (const p of parts) {
    const lower = p.toLowerCase();
    if (lower.length < 3 || isStopword(p)) continue;
    if (!out.includes(lower)) out.push(lower);
    if (out.length >= 4) break;
  }
  return out;
}
var STOPWORDS;
var LOCALE_STOPWORDS;
var extraSets;
var TOKEN_RE;
var CJK_CHAR;
var CJK_RUNS;
var ACCENT_CLASSES;
var BASE_OF;
var NON_ASCII;
var MAX_PATTERNS;
var MAX_KEYWORD_CHARS;
var VARIANT_PRIORITY;
var LIGATURE_SPELLING;
var LIGATURE_OF;
var SHORT_VARIANT;
var ATX_OPEN;
var ATX_CLOSE;
var MD_ESCAPE;
var init_text = __esm({
  "src/text.ts"() {
    "use strict";
    init_brand();
    init_url();
    init_shared();
    init_trim();
    init_qualified();
    STOPWORDS = /* @__PURE__ */ new Set([
      "the",
      "a",
      "an",
      "is",
      "are",
      "was",
      "were",
      "be",
      "been",
      "being",
      "do",
      "does",
      "did",
      "how",
      "what",
      "why",
      "when",
      "where",
      "which",
      "who",
      "whom",
      "this",
      "that",
      "these",
      "those",
      "of",
      "in",
      "on",
      "to",
      "for",
      "with",
      "and",
      "or",
      "but",
      "if",
      "then",
      "else",
      "than",
      "as",
      "at",
      "by",
      "from",
      "into",
      "about",
      "it",
      "its",
      "i",
      "you",
      "we",
      "they",
      "he",
      "she",
      "there",
      "here",
      "can",
      "could",
      "should",
      "would",
      "will",
      "shall",
      "may",
      "might",
      "must",
      "have",
      "has",
      "had",
      "not",
      "no",
      "yes",
      "so",
      "such",
      "only",
      "any",
      "some",
      "all",
      "get",
      "set",
      "use",
      "used",
      "using",
      "work",
      "works",
      "working",
      "handle",
      "handled",
      "happen",
      "happens",
      "default",
      "value",
      "values",
      "please",
      "explain",
      "tell",
      "me",
      "my",
      "our",
      "vs"
    ]);
    LOCALE_STOPWORDS = /* @__PURE__ */ new Set([
      "le",
      "la",
      "les",
      "de",
      "des",
      "du",
      "un",
      "une",
      "est",
      "sont",
      "que",
      "qui",
      "quoi",
      "quel",
      "quelle",
      "quels",
      "quelles",
      "pour",
      "dans",
      "avec",
      "entre",
      "sur",
      "par",
      "pas",
      "plus",
      "et",
      "ou",
      "o\xF9",
      "ce",
      "cette",
      "ces",
      "se",
      "sa",
      "son",
      "ses",
      "leur",
      "leurs",
      "comment",
      "pourquoi",
      "quand",
      "fait",
      "faire",
      "peut",
      "doit",
      "\xEAtre",
      "avoir",
      "il",
      "elle",
      "nous",
      "vous",
      "ils",
      "elles",
      "au",
      "aux",
      "si",
      "ne",
      // German.
      "der",
      "die",
      "das",
      "und",
      "ist",
      "sind",
      "wie",
      "ein",
      "eine",
      "einen",
      "einem",
      "einer",
      "mit",
      "f\xFCr",
      "von",
      "zu",
      "den",
      "dem",
      "im",
      "auf",
      "nicht",
      "sich",
      "oder",
      "warum",
      "wann",
      "welche",
      "welcher",
      "welches",
      "kann",
      "wird"
    ]);
    extraSets = /* @__PURE__ */ new WeakMap();
    TOKEN_RE = new RegExp("(?<![\\p{L}\\p{M}\\p{N}_])\\.net(?![\\p{L}\\p{M}\\p{N}_])|[\\p{L}\\p{M}\\p{N}_]+(?:(?<=\\p{L})[+#]{1,2}\\d*(?![\\p{L}\\p{M}\\p{N}_+#])|\\/\\d(?:\\.\\d)?(?![\\p{L}\\p{M}\\p{N}_./]))?", "giu");
    CJK_CHAR = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}]/u;
    CJK_RUNS = /([\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}]+)/u;
    ACCENT_CLASSES = {
      a: "a\xE0\xE1\xE2\xE3\xE4\xE5\u0101\u0103\u0105",
      c: "c\xE7\u0107\u0109\u010B\u010D",
      d: "d\u010F\u0111",
      e: "e\xE8\xE9\xEA\xEB\u0113\u0115\u0117\u0119\u011B",
      g: "g\u011D\u011F\u0121\u0123",
      i: "i\xEC\xED\xEE\xEF\u0129\u012B\u012D\u012F\u0131",
      l: "l\u013A\u013C\u013E\u0140\u0142",
      n: "n\xF1\u0144\u0146\u0148",
      o: "o\xF2\xF3\xF4\xF5\xF6\xF8\u014D\u014F\u0151",
      r: "r\u0155\u0157\u0159",
      s: "s\u015B\u015D\u015F\u0161",
      t: "t\u0163\u0165\u0167",
      u: "u\xF9\xFA\xFB\xFC\u0169\u016B\u016D\u016F\u0171\u0173",
      y: "y\xFD\xFF\u0177",
      z: "z\u017A\u017C\u017E"
    };
    BASE_OF = /* @__PURE__ */ new Map();
    for (const [base3, cls] of Object.entries(ACCENT_CLASSES)) {
      for (const ch of cls) BASE_OF.set(ch, base3);
    }
    NON_ASCII = /[\u0080-\uffff]/;
    MAX_PATTERNS = 24;
    MAX_KEYWORD_CHARS = 256;
    VARIANT_PRIORITY = { original: 0, folded: 1, subtoken: 2 };
    LIGATURE_SPELLING = { \u0153: "oe", \u00E6: "ae", \u00DF: "ss" };
    LIGATURE_OF = { oe: "\u0153", ae: "\xE6", ss: "\xDF" };
    SHORT_VARIANT = 3;
    ATX_OPEN = /^#{1,6}\s+/;
    ATX_CLOSE = /(?:^|\s)#+$/;
    MD_ESCAPE = /\\([!-/:-@[-`{-~])/g;
  }
});
function wordAt(side, text, at) {
  if (at < 0) return void 0;
  side.lastIndex = at;
  const word = side.exec(text)?.[1];
  return word && LETTER.test(word) ? word : void 0;
}
function labelsIn(question) {
  const out = [];
  const neighbour = (word) => word && [...word].length > 1 && !isStopword(word) && !CJK.test(word) ? word : void 0;
  for (const m of question.matchAll(LABEL)) {
    const label = m[1];
    if (label === "I" || /[a-z]/.test(label) && !LABEL_LOWER.test(label)) continue;
    const before = neighbour(wordAt(WORD_BEFORE, question, m.index - 1));
    if (before) {
      out.push({ word: before, label, first: false });
      continue;
    }
    const after = /[B-Z]/.test(label) ? neighbour(wordAt(WORD_AFTER, question, m.index + 1)) : void 0;
    if (after) out.push({ word: after, label, first: true });
  }
  return out;
}
function qualifiedKeys(question) {
  return [...new Set(labelsIn(question.normalize("NFC")).map((l) => labelText({ ...l, word: foldTerm(l.word), label: l.label.toLowerCase() })))];
}
function qualifiedKeysIn(text, keys) {
  const out = [];
  for (const key of keys) {
    const at = key.indexOf(" ");
    const first = at === 1;
    const [label, word] = first ? [key[0], key.slice(2)] : [key.slice(at + 1), key.slice(0, at)];
    for (const m of text.matchAll(new RegExp(`${LABEL_BEFORE}${label}${LABEL_AFTER}`, "giu"))) {
      const found = first ? wordAt(WORD_AFTER, text, m.index + 1) : wordAt(WORD_BEFORE, text, m.index - 1);
      if (found !== void 0 && foldTerm(found.normalize("NFC")) === word) out.push(key);
    }
  }
  return out;
}
var LABEL_BEFORE;
var LABEL_AFTER;
var LABEL;
var NEIGHBOUR_CHARS;
var CJK;
var WORD_BEFORE;
var WORD_AFTER;
var LETTER;
var LABEL_LOWER;
var labelText;
var isQualified;
var qualifiedWord;
var init_qualified = __esm({
  "src/qualified.ts"() {
    "use strict";
    init_text();
    LABEL_BEFORE = "(?<![\\p{L}\\p{M}\\p{N}_'\u2019.,])";
    LABEL_AFTER = "(?![\\p{L}\\p{M}\\p{N}_'\u2019%+#]|[.,][\\p{L}\\p{N}]|-\\p{N})";
    LABEL = new RegExp(`${LABEL_BEFORE}([A-Za-z\\d])${LABEL_AFTER}`, "gu");
    NEIGHBOUR_CHARS = 64;
    CJK = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}]/u;
    WORD_BEFORE = new RegExp(`(?<=([\\p{L}\\p{M}\\p{N}_]{1,${NEIGHBOUR_CHARS}}))[ \\t\\u00a0-]`, "uy");
    WORD_AFTER = new RegExp(`[ \\t\\u00a0-]([\\p{L}\\p{M}\\p{N}_]{1,${NEIGHBOUR_CHARS}})`, "uy");
    LETTER = new RegExp("\\p{L}", "u");
    LABEL_LOWER = /[b-df-hj-np-tvx]/;
    labelText = (l) => l.first ? `${l.label} ${l.word}` : `${l.word} ${l.label}`;
    isQualified = (term) => /^(?:\S{2,} [a-z\d]|[a-z] \S{2,})$/i.test(term);
    qualifiedWord = (term) => term[1] === " " ? term.slice(2) : term.slice(0, -2);
  }
});
function bm25Tokenize(text, opts = {}) {
  return tokenize(text, opts.subtokens !== false);
}
function wordsOf(text) {
  const out = [];
  let start = -1;
  for (let i = 0; i < text.length; i++) {
    const unit = text.charCodeAt(i);
    let kind = wordUnits[unit];
    let width = 1;
    if (!kind) {
      const point = text.codePointAt(i);
      kind = WORD_CHAR.test(String.fromCodePoint(point)) ? IN_WORD : OUT_OF_WORD;
      if (point > 65535) width = 2;
      else if (unit < 55296 || unit > 57343) wordUnits[unit] = kind;
    }
    if (kind === IN_WORD) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      out.push(text.slice(start, i));
      start = -1;
    }
    i += width - 1;
  }
  if (start >= 0) out.push(text.slice(start));
  return out;
}
function tokenize(text, expand2) {
  if (!text) return [];
  const out = [];
  const nonAscii = NON_ASCII2.test(text);
  for (const raw of wordsOf(nonAscii ? text.normalize("NFC") : text)) {
    if (nonAscii && CJK_CHAR2.test(raw)) {
      for (const piece of raw.split(CJK_RUNS2)) {
        if (!piece) continue;
        if (CJK_CHAR2.test(piece)) pushBigrams(piece, out);
        else pushTerm(piece, out, expand2);
      }
    } else pushTerm(raw, out, expand2);
  }
  return out;
}
function pushTerm(raw, out, expand2) {
  if (raw.length < 2 || isStopword(raw)) return;
  const t = foldCached(raw);
  if (t.length < 2) return;
  out.push(t);
  if (!expand2 || raw.length > MAX_IDENT) return;
  for (const sub of subtermsCached(raw, t)) out.push(sub);
}
function pushBigrams(run2, out) {
  const chars = Array.from(run2);
  if (chars.length === 1) {
    out.push(run2);
    return;
  }
  for (let i = 0; i + 1 < chars.length; i++) out.push(chars[i] + chars[i + 1]);
}
function foldCached(raw) {
  const hit = foldCache.get(raw);
  if (hit !== void 0) return hit;
  const t = foldTerm(raw);
  if (foldCache.size >= FOLD_CACHE_MAX) foldCache.clear();
  foldCache.set(raw, t);
  return t;
}
function subtermsCached(raw, folded) {
  const list = brand().extraStopwords;
  if (list !== subtermExtras.list || (list?.length ?? 0) !== subtermExtras.length) {
    subtermCache.clear();
    subtermExtras = { list, length: list?.length ?? 0 };
  }
  const hit = subtermCache.get(raw);
  if (hit !== void 0) return hit;
  let subs = NO_SUBTERMS;
  if (IDENT_BOUNDARY.test(raw)) {
    subs = subtokens(raw).map(foldCached).filter((sub) => sub !== folded && sub.length >= 2);
  }
  if (subtermCache.size >= FOLD_CACHE_MAX) subtermCache.clear();
  subtermCache.set(raw, subs);
  return subs;
}
function bm25Stem(t) {
  if (t.length < 7) return t;
  const hit = stemCache.get(t);
  if (hit !== void 0) return hit;
  let out = t;
  if (/^[a-z]+$/.test(t)) {
    for (const suffix of ["ing", "er", "ed"]) {
      if (t.endsWith(suffix) && t.length - suffix.length >= 5) {
        out = t.slice(0, -suffix.length);
        break;
      }
    }
  }
  if (stemCache.size >= STEM_CACHE_MAX) stemCache.clear();
  stemCache.set(t, out);
  return out;
}
function docTokens(doc, titleWeight, headingWeight, queryTerms, body) {
  const out = body ? [...body] : bm25Tokenize(doc.body);
  const headings = bm25Tokenize(doc.headings);
  for (let r = 0; r < headingWeight; r++) for (const t of headings) out.push(t);
  const title = bm25Tokenize(doc.title);
  for (let r = 0; r < titleWeight; r++) for (const t of title) out.push(t);
  for (let i = 0; i < out.length; i++) out[i] = bm25Stem(out[i]);
  const qualified = queryTerms.filter((t) => t.includes(" "));
  if (qualified.length) {
    for (const [text, weight] of [
      [doc.body, 1],
      [doc.headings, headingWeight],
      [doc.title, titleWeight]
    ]) {
      const found = qualifiedKeysIn(text, qualified);
      for (let r = 0; r < weight; r++) for (const t of found) out.push(t);
    }
  }
  return out;
}
function proximityBonus(tokens, queryTerms, window = 6, cap = 0.1) {
  if (queryTerms.length < 2) return 0;
  const q = new Set(queryTerms);
  const hits = [];
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (q.has(tok)) hits.push({ pos: i, term: tok });
  }
  if (hits.length < 2) return 0;
  let close = 0;
  for (let i = 1; i < hits.length; i++) {
    if (hits[i].term !== hits[i - 1].term && hits[i].pos - hits[i - 1].pos <= window) close++;
  }
  return Math.min(cap, cap * (close / Math.max(1, queryTerms.length - 1)));
}
function buildBm25Index(question, docs, opts = {}) {
  const k1 = opts.k1 ?? 1.2;
  const b = opts.b ?? 0.75;
  const titleWeight = 3;
  const headingWeight = 2;
  const queryTerms = [.../* @__PURE__ */ new Set([...bm25Tokenize(question), ...qualifiedKeys(question)])];
  const N = docs.length;
  const df = /* @__PURE__ */ new Map();
  const tokenCache = /* @__PURE__ */ new WeakMap();
  let totalLen = 0;
  for (const doc of docs) {
    const toks = docTokens(doc, titleWeight, headingWeight, queryTerms, opts.tokensOf?.(doc));
    tokenCache.set(doc, { title: doc.title, headings: doc.headings, body: doc.body, tokens: toks });
    totalLen += toks.length;
    for (const t of new Set(toks)) df.set(t, (df.get(t) ?? 0) + 1);
  }
  const avgdl = N ? totalLen / N : 0;
  const idf = /* @__PURE__ */ new Map();
  for (const t of queryTerms) {
    if (N < 3) {
      idf.set(t, 1);
      continue;
    }
    const dfi = df.get(bm25Stem(t)) ?? 0;
    idf.set(t, Math.log(1 + (N - dfi + 0.5) / (dfi + 0.5)));
  }
  const index = { idf, avgdl, N, queryTerms, k1, b, titleWeight, headingWeight };
  indexTokenCache.set(index, tokenCache);
  return index;
}
function indexedDocTokens(index, doc) {
  const cache2 = indexTokenCache.get(index);
  const cached = cache2?.get(doc);
  if (cached && cached.title === doc.title && cached.headings === doc.headings && cached.body === doc.body) return cached.tokens;
  const tokens = docTokens(doc, index.titleWeight, index.headingWeight, index.queryTerms);
  cache2?.set(doc, { title: doc.title, headings: doc.headings, body: doc.body, tokens });
  return tokens;
}
function bm25Score(index, doc) {
  if (!index.queryTerms.length) return 0;
  const toks = indexedDocTokens(index, doc);
  const dl = toks.length;
  if (!dl) return 0;
  const tf = /* @__PURE__ */ new Map();
  for (const t of toks) tf.set(t, (tf.get(t) ?? 0) + 1);
  const { k1, b, avgdl } = index;
  const lenNorm = 1 - b + b * (avgdl ? dl / avgdl : 1);
  let score = 0;
  const stems = [];
  for (const term of index.queryTerms) {
    const stem = bm25Stem(term);
    if (stems.includes(stem)) continue;
    stems.push(stem);
    const f = tf.get(stem);
    if (!f) continue;
    const idf = index.idf.get(term) ?? 0;
    score += idf * (f * (k1 + 1)) / (f + k1 * lenNorm);
  }
  return score * (1 + proximityBonus(toks, stems));
}
var byCodeUnit;
var indexTokenCache;
var WORD_CHAR;
var NON_ASCII2;
var CJK_CHAR2;
var CJK_RUNS2;
var IDENT_BOUNDARY;
var IN_WORD;
var OUT_OF_WORD;
var wordUnits;
var FOLD_CACHE_MAX;
var foldCache;
var NO_SUBTERMS;
var subtermCache;
var subtermExtras;
var STEM_CACHE_MAX;
var stemCache;
var MASK32;
var unsigned64;
var PAIR_CACHE_MAX;
var URL_IN_TEXT;
var UNDER_COVERED_MIN;
var init_rank = __esm({
  "src/rank.ts"() {
    "use strict";
    init_brand();
    init_qualified();
    init_text();
    init_trim();
    init_url();
    init_shared();
    byCodeUnit = (a, b) => a < b ? -1 : a > b ? 1 : 0;
    indexTokenCache = /* @__PURE__ */ new WeakMap();
    WORD_CHAR = /[\p{L}\p{M}\p{N}_]/u;
    NON_ASCII2 = /[^\p{ASCII}]/u;
    CJK_CHAR2 = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}]/u;
    CJK_RUNS2 = /([\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}]+)/u;
    IDENT_BOUNDARY = new RegExp("_|[\\p{Ll}\\p{N}]\\p{Lu}|\\p{Lu}\\p{Lu}\\p{Ll}|\\p{L}\\p{N}|\\p{N}\\p{L}", "u");
    IN_WORD = 1;
    OUT_OF_WORD = 2;
    wordUnits = new Uint8Array(65536);
    FOLD_CACHE_MAX = 5e4;
    foldCache = /* @__PURE__ */ new Map();
    NO_SUBTERMS = [];
    subtermCache = /* @__PURE__ */ new Map();
    subtermExtras = { list: void 0, length: 0 };
    STEM_CACHE_MAX = 5e4;
    stemCache = /* @__PURE__ */ new Map();
    MASK32 = 0xffffffffn;
    unsigned64 = (v) => v < 0n ? BigInt.asUintN(64, v) : v;
    PAIR_CACHE_MAX = 2048;
    URL_IN_TEXT = /https?:\/\/(?:[^\s/@?#]+@)?[\p{L}\p{N}.-]+/giu;
    UNDER_COVERED_MIN = 2;
  }
});
function textOf(path) {
  try {
    return readFileSync5(path, "utf8");
  } catch {
    return void 0;
  }
}
function listedFrames(path) {
  let listed;
  try {
    listed = JSON.parse(textOf(path) ?? "");
  } catch {
    return [];
  }
  const files = (Array.isArray(listed) ? listed : []).map((f) => f?.file);
  return [...new Set(files)].filter((f) => typeof f === "string" && FRAME_FILE.test(f));
}
function entriesOf(dir) {
  const rank2 = (e) => e.isDirectory() ? 0 : e.name === "meta.json" ? 2 : 1;
  try {
    return readdirSync3(dir, { withFileTypes: true }).sort((a, b) => rank2(a) - rank2(b));
  } catch (e) {
    if (codeOf(e) === "ENOENT") return [];
    throw e;
  }
}
function moveAll(from, to, isOurs = () => true) {
  for (const e of entriesOf(from)) {
    const [source2, target] = [join5(from, e.name), join5(to, e.name)];
    if (!isOurs(e.name)) continue;
    if (e.isDirectory()) {
      mkdirSync3(target, { recursive: true });
      moveAll(source2, target);
      removeEmpty(source2);
    } else move(source2, target);
  }
}
function move(source2, target) {
  for (let tries2 = 0; ; tries2++) {
    try {
      renameSync2(source2, target);
      return;
    } catch (e) {
      if (!lstat(source2)) return;
      if (tries2 > 20) throw e;
    }
  }
}
function removeEmpty(dir) {
  try {
    rmdirSync(dir);
  } catch {
  }
}
function settle(dir) {
  const next = join5(dir, NEXT);
  if (!existsSync3(next)) return;
  const [index, before] = [join5(dir, INDEX), join5(next, BEFORE)];
  if (existsSync3(join5(next, INDEX)) && existsSync3(index) && !existsSync3(before)) {
    try {
      linkSync(index, before);
    } catch (e) {
      if (codeOf(e) !== "EEXIST" && !existsSync3(before)) copyFileSync(index, before, constants.COPYFILE_EXCL);
    }
  }
  moveAll(next, dir, (name) => PARTS.has(name));
  for (const f of listedFrames(before)) if (!listedFrames(index).includes(f) && lstat(join5(dir, f))?.isFile()) rmSync3(join5(dir, f), { force: true });
  rmSync3(before, { force: true });
  removeEmpty(next);
}
function generation(dir) {
  const stamp = (name) => {
    try {
      const s = statSync(join5(dir, name), { bigint: true });
      return `${s.ino}@${s.mtimeNs}`;
    } catch {
      return "";
    }
  };
  return `${stamp(NEXT)} ${stamp("meta.json")}`;
}
function readWhole(dir, read3) {
  for (let tries2 = 0; tries2 < 50; tries2++) {
    try {
      if (!isNoWrite()) settle(dir);
    } catch {
    }
    const before = generation(dir);
    const got = read3((name) => textOf(join5(dir, NEXT, name)) ?? textOf(join5(dir, name)));
    if (generation(dir) === before) return got;
  }
  return void 0;
}
function refuse(next, dir, within = "") {
  for (const e of entriesOf(next)) {
    const there = lstat(join5(dir, e.name));
    if (there && there.isDirectory() !== e.isDirectory())
      throw new Error(`${within}${e.name} is ${there.isDirectory() ? "a directory" : "not a directory"}: move it away first`);
    if (e.isDirectory()) refuse(join5(next, e.name), join5(dir, e.name), `${within}${e.name}/`);
  }
}
function sweep(dir) {
  for (const e of entriesOf(dir)) {
    if (!BEGUN.test(e.name) || Date.now() - (lstat(join5(dir, e.name))?.mtimeMs ?? Date.now()) < ABANDONED_AFTER_MS) continue;
    const gone = join5(dir, `${NEXT}-${randomUUID()}`);
    try {
      renameSync2(join5(dir, e.name), gone);
      rmSync3(gone, { recursive: true, force: true });
    } catch {
    }
  }
}
function replaceRun(dir, make) {
  mkdirSync3(dir, { recursive: true });
  const next = join5(dir, `${NEXT}-${randomUUID()}`);
  try {
    sweep(dir);
    settle(dir);
    mkdirSync3(next);
    make(next);
    refuse(next, dir);
    for (let tries2 = 0; ; tries2++) {
      try {
        renameSync2(next, join5(dir, NEXT));
        break;
      } catch (e) {
        if (tries2 > 50 || !existsSync3(next)) throw e;
        settle(dir);
      }
    }
    settle(dir);
  } catch (e) {
    if (codeOf(e) === "ENOENT" && !existsSync3(next) && !existsSync3(join5(dir, NEXT)))
      throw new Error("another process took this one for dead and removed what it was writing: the run is as that one left it, try again");
    throw e;
  } finally {
    rmSync3(next, { recursive: true, force: true });
    removeEmpty(dir);
  }
}
var NEXT;
var BEFORE;
var INDEX;
var PARTS;
var BEGUN;
var lstat;
var codeOf;
var FRAME_FILE;
var ABANDONED_AFTER_MS;
var init_generation = __esm({
  "src/video/generation.ts"() {
    "use strict";
    init_no_write();
    NEXT = ".next";
    BEFORE = ".before.json";
    INDEX = "frames.json";
    PARTS = /* @__PURE__ */ new Set(["TRANSCRIPT.md", "segments.json", "meta.json", "FRAMES.md", INDEX, "frames"]);
    BEGUN = /^\.next-[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/;
    lstat = (path) => lstatSync2(path, { throwIfNoEntry: false });
    codeOf = (e) => e.code ?? "";
    FRAME_FILE = /^frames\/\d{4,}_(?:\d+-)?\d{2}-\d{2}\.jpg$/;
    ABANDONED_AFTER_MS = 10 * 6e4;
  }
});
function videoRoot(out) {
  const named2 = (out?.trim() ? out : void 0) ?? env("VIDEO_DIR");
  if (named2 !== void 0 || typeof process.getuid !== "function") return resolve(named2 ?? userTmpDir("video"));
  const dir = resolve(userTmpDir("video"));
  const { refused } = openPrivateTmpDir(dir, !isNoWrite());
  if (refused) throw new Error(`the video directory is not used: ${refused}. Remove it, or set ${envName("VIDEO_DIR")} to a directory only you can write.`);
  return dir;
}
function servesLang(meta, lang) {
  if (!lang) return true;
  const read3 = meta.track ?? meta.lang ?? meta.language;
  return read3 !== void 0 && baseLang2(read3) === baseLang2(lang);
}
function readVideoRun(dir) {
  return readWhole(dir, readFiles);
}
function readFiles(file) {
  const meta = readMeta(file);
  const segments = parsed(file("segments.json"));
  if (!meta?.id || !Array.isArray(segments)) return void 0;
  const webpageUrl = redactUrls(String(meta.webpageUrl ?? ""));
  return { meta: webpageUrl && webpageUrl !== meta.webpageUrl ? { ...meta, webpageUrl, signed: true } : meta, segments };
}
function readKept(dir) {
  return readWhole(dir, (file) => {
    const run2 = readFiles(file);
    const markdown = file("TRANSCRIPT.md");
    return run2 && markdown !== void 0 ? { ...run2, markdown } : void 0;
  });
}
function writeRun(dir, segments, markdown, meta, also) {
  replaceRun(dir, (next) => {
    also?.(next);
    writeFileSync5(join6(next, "segments.json"), `${JSON.stringify(segments, null, 1)}
`);
    writeFileSync5(join6(next, "TRANSCRIPT.md"), markdown);
    writeFileSync5(join6(next, "meta.json"), `${JSON.stringify(meta, null, 2)}
`);
  });
}
function withOlderRun(r, dir, opts = {}) {
  if (r.ok || !dir) return r;
  const run2 = readKept(dir);
  if (!run2) return r;
  return {
    ...r,
    reason: `${r.reason} \u2014 the refresh failed; what is kept is the older copy, read on ${readOn(run2.meta)}`,
    older: {
      dir,
      transcript: join6(dir, "TRANSCRIPT.md"),
      meta: run2.meta,
      segments: run2.segments.length,
      ...opts.markdown ? { markdown: run2.markdown } : {}
    }
  };
}
async function fetchVideoRun(url, root, opts = {}) {
  const r = await readRun(url, root, opts);
  if (r.ok || !opts.refresh) return r;
  return withOlderRun(r, r.id ? join6(root, r.id) : runOfPage(root, url), opts);
}
function runOfPage(root, url) {
  const page = videoSource(url, { anySite: true })?.url;
  if (!page) return void 0;
  const hash = pageHash(page);
  let found;
  for (const name of childNames(root)) {
    const dir = join6(root, name);
    const kept = readWhole(dir, readMeta);
    if (!kept?.id || !(kept.pageHash === hash || !kept.signed && kept.webpageUrl === page)) continue;
    const readAt = Date.parse(String(kept.fetchedAt)) || 0;
    if (!found || readAt > found.readAt) found = { dir, readAt };
  }
  return found?.dir;
}
async function readRun(url, root, opts = {}) {
  const source2 = videoSource(url, { anySite: !opts.knownHostsOnly });
  if (!source2) return { ok: false, reason: `not a video URL${opts.knownHostsOnly ? " on a known video host" : ""}: ${redactUrls(url)}` };
  const kept = (key) => {
    if (opts.refresh) return void 0;
    const dir2 = join6(root, key);
    const run2 = readKept(dir2);
    if (!run2 || !servesLang(run2.meta, opts.lang)) return void 0;
    const done2 = { ok: true, id: key, dir: dir2, transcript: join6(dir2, "TRANSCRIPT.md"), reused: true, meta: run2.meta, segments: run2.segments.length };
    return opts.markdown ? { ...done2, markdown: run2.markdown } : done2;
  };
  if (source2.key) {
    const reused = kept(source2.key);
    if (reused) return reused;
  }
  let probed3;
  if (!source2.key) {
    const probe = await probeVideo(source2.url, videoDeps(opts.deps).run, opts.signal, opts.knownHostsOnly);
    if ("error" in probe) return { ok: false, reason: probe.error };
    const reused = kept(probe.meta.key ?? probe.meta.id);
    if (reused) return reused;
    probed3 = probe;
  }
  const t = await transcribeVideo(url, { ...opts, ...probed3 ? { probed: probed3 } : {} });
  const id = source2.key ?? t.meta?.key ?? t.meta?.id;
  if (!t.via || !t.meta || !id) return { ok: false, ...id ? { id } : {}, reason: t.reason ?? "no transcript" };
  const dir = join6(root, id);
  const transcriptPath = join6(dir, "TRANSCRIPT.md");
  const meta = {
    ...t.meta,
    via: t.via,
    ...t.track ? { track: t.track } : {},
    ...opts.lang ? { lang: opts.lang } : {},
    pageHash: pageHash(source2.url),
    fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const markdown = transcriptMarkdown(t);
  const done = { ok: true, id, dir, transcript: transcriptPath, reused: false, meta, segments: t.segments.length };
  if (isNoWrite()) return { ...done, markdown };
  try {
    writeRun(dir, t.segments, markdown, meta);
  } catch (e) {
    return { ok: false, id, reason: `cannot write the run in ${dir}: ${e.message}` };
  }
  return opts.markdown ? { ...done, markdown } : done;
}
function passageGroups(segments, chapterStarts2) {
  const out = [];
  let cur = [];
  for (const s of segments) {
    if (cur.length && chapterStarts2.some((b) => b > cur[0].start + 0.5 && b <= s.start + 0.5)) {
      out.push(cur);
      cur = [];
    }
    cur.push(s);
    if (s.end - cur[0].start >= PASSAGE_S) {
      out.push(cur);
      cur = [];
    }
  }
  if (cur.length) out.push(cur);
  return out;
}
function childNames(dir) {
  try {
    return readdirSync4(dir).sort();
  } catch {
    return [];
  }
}
function listVideoRuns(dir) {
  const self = readVideoRun(dir);
  if (self) return [{ dir, ...self }];
  return childNames(dir).flatMap((name) => {
    const child = join6(dir, name);
    const run2 = readVideoRun(child);
    return run2 ? [{ dir: child, ...run2 }] : [];
  });
}
function corpusLabels(dir) {
  const c = readJson(join6(dir, "corpus.json"));
  const out = /* @__PURE__ */ new Map();
  for (const v of Array.isArray(c?.videos) ? c.videos : []) if (typeof v?.id === "string" && typeof v.label === "string") out.set(v.id, v.label);
  return out;
}
function unreadInCorpus(dir) {
  const c = readJson(join6(dir, "corpus.json"));
  const out = /* @__PURE__ */ new Map();
  for (const v of Array.isArray(c?.videos) ? c.videos : []) {
    if (typeof v?.id !== "string" || typeof v.reason !== "string") continue;
    const readAt = Date.parse(String(readWhole(join6(dir, v.id), readMeta)?.fetchedAt));
    if (!(readAt > Date.parse(String(c.createdAt)))) out.set(v.id, v.reason);
  }
  return out;
}
function searchVideoRuns(dir, query, opts = {}) {
  const labels = opts.labels ?? corpusLabels(dir);
  const docs = [];
  const unread = unreadInCorpus(dir);
  for (const run2 of listVideoRuns(dir)) {
    const { meta } = run2;
    const key = meta.key ?? meta.id;
    if (unread.has(key)) continue;
    for (const parts of passageGroups(
      run2.segments,
      (meta.chapters ?? []).map((c) => c.start).sort((a, b) => a - b)
    )) {
      const chapter = chapterAt(meta.chapters ?? [], parts[0].start);
      docs.push({ id: `${key}@${parts[0].start}`, title: "", headings: chapter ?? "", body: parts.map((s) => s.text).join(" "), parts, meta, key, chapter });
    }
  }
  const index = buildBm25Index(query, docs);
  const scored = docs.map((d) => ({ d, score: Math.round(bm25Score(index, d) * 1e3) / 1e3 })).filter((x) => x.score > 0).sort((a, b) => b.score - a.score || (a.d.key < b.d.key ? -1 : a.d.key > b.d.key ? 1 : 0) || a.d.parts[0].start - b.d.parts[0].start).slice(0, opts.limit ?? 10);
  return scored.map(({ d, score }) => {
    let best = d.parts[0];
    let top = 0;
    for (const s of d.parts) {
      const sc = bm25Score(index, { id: `${d.id}#${s.start}`, title: "", headings: "", body: s.text });
      if (sc > top) {
        top = sc;
        best = s;
      }
    }
    return {
      label: labels.get(d.key) ?? d.key,
      videoId: d.key,
      title: d.meta.title,
      ...d.chapter ? { chapter: d.chapter } : {},
      start: best.start,
      stamp: formatStamp(best.start),
      url: videoUrlAt(d.meta.webpageUrl, best.start),
      text: d.body,
      score
    };
  });
}
var baseLang2;
var parsed;
var readJson;
var readMeta;
var readOn;
var PASSAGE_S;
var chapterAt;
var init_run = __esm({
  "src/video/run.ts"() {
    "use strict";
    init_brand();
    init_no_write();
    init_private_dir();
    init_redact();
    init_rank();
    init_generation();
    init_ladder3();
    init_markdown();
    init_url2();
    init_ytdlp();
    baseLang2 = (tag) => tag.toLowerCase().replace(/-orig$/, "").split(/[-_]/)[0];
    parsed = (json2) => {
      try {
        return json2 === void 0 ? void 0 : JSON.parse(json2);
      } catch {
        return void 0;
      }
    };
    readJson = (path) => {
      try {
        return parsed(readFileSync6(path, "utf8"));
      } catch {
        return void 0;
      }
    };
    readMeta = (file) => parsed(file("meta.json"));
    readOn = (meta) => typeof meta.fetchedAt === "string" ? meta.fetchedAt.slice(0, 10) : "a day it does not say";
    PASSAGE_S = 45;
    chapterAt = (chapters, t) => [...chapters].sort((a, b) => b.start - a.start).find((c) => c.start <= t + 0.5)?.title;
  }
});
function withRunLock(slug, fn) {
  const prev = chains.get(slug) ?? Promise.resolve();
  const next = prev.then(fn, fn);
  const tail = next.then(noop, noop);
  chains.set(slug, tail);
  tail.then(() => {
    if (chains.get(slug) === tail) chains.delete(slug);
  }, noop);
  return next;
}
function noop() {
}
var chains;
var init_run_lock = __esm({
  "src/run-lock.ts"() {
    "use strict";
    chains = /* @__PURE__ */ new Map();
  }
});
function transcriptAround(segments, t) {
  return segments.filter((s) => s.end >= t - BEFORE_S && s.start <= t + AFTER_S).map((s) => `[${formatStamp(s.start)}] ${s.text}`).join("\n");
}
function alignFrames(frames, segments, chapters) {
  return frames.map((f) => {
    const chapter = chapterAt2(chapters, f.time);
    return { file: f.file, time: f.time, stamp: formatStamp(f.time), kind: f.kind, ...chapter ? { chapter } : {}, text: transcriptAround(segments, f.time) };
  });
}
function framesMarkdown(meta, frames, note) {
  const out = [`# ${meta.title} \u2014 frames`, "", `- URL: ${meta.webpageUrl}`, `- ${note}`, ""];
  const quoted = /* @__PURE__ */ new Set();
  for (const f of frames) {
    out.push(`## [${f.stamp}]${f.chapter ? ` ${f.chapter}` : ""}`, "", `![${f.stamp}](${f.file})`, "");
    const lines = f.text ? f.text.split("\n") : [];
    const fresh = lines.filter((l) => !quoted.has(l));
    for (const l of fresh) quoted.add(l);
    if (fresh.length) out.push(...fresh.map((l) => `> ${l}`), "");
    else if (lines.length) out.push(`_(said over the passage quoted above, from ${lines[0].slice(0, lines[0].indexOf("]") + 1)})_`, "");
    else out.push("_(nothing said around this frame)_", "");
  }
  return out.join("\n").trimEnd() + "\n";
}
var BEFORE_S;
var AFTER_S;
var chapterAt2;
var init_align = __esm({
  "src/video/align.ts"() {
    "use strict";
    init_markdown();
    BEFORE_S = 5;
    AFTER_S = 10;
    chapterAt2 = (chapters, t) => [...chapters].sort((a, b) => b.start - a.start).find((c) => c.start <= t + 0.5)?.title;
  }
});
function dhash(gray) {
  if (gray.length < DHASH_FRAME_BYTES) throw new Error(`dhash needs ${DHASH_FRAME_BYTES} bytes, got ${gray.length}`);
  let h = 0n;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      h = h << 1n | (gray[y * 9 + x] > gray[y * 9 + x + 1] ? 1n : 0n);
    }
  }
  return h;
}
function hamming(a, b) {
  let x = a ^ b;
  let n = 0;
  while (x) {
    x &= x - 1n;
    n++;
  }
  return n;
}
function dhashStream(raw) {
  const out = [];
  for (let at = 0; at + DHASH_FRAME_BYTES <= raw.length; at += DHASH_FRAME_BYTES) out.push(dhash(raw.subarray(at, at + DHASH_FRAME_BYTES)));
  return out;
}
var DHASH_FRAME_BYTES;
var DHASH_SAME;
var init_dhash = __esm({
  "src/video/dhash.ts"() {
    "use strict";
    DHASH_FRAME_BYTES = 72;
    DHASH_SAME = 6;
  }
});
function parseShowinfo(stderr) {
  const out = [];
  for (const m of stderr.matchAll(/\bn:\s*(\d+)\s+pts:\s*-?\d+\s+pts_time:(-?[\d.]+)/g)) out[Number(m[1])] = Number(m[2]);
  return out.filter((t) => Number.isFinite(t));
}
function capFrames(frames, max) {
  const kept = [...frames].sort((a, b) => a.time - b.time);
  const limit = Math.max(1, max);
  while (kept.length > limit) {
    const spareChapters = kept.some((f) => f.kind !== "chapter");
    let worst = kept.length - 1;
    let gap = Number.POSITIVE_INFINITY;
    for (let i = 0; i < kept.length; i++) {
      if (spareChapters && kept[i].kind === "chapter") continue;
      const g = i ? kept[i].time - kept[i - 1].time : kept[1].time - kept[0].time;
      if (g < gap) {
        gap = g;
        worst = i;
      }
    }
    kept.splice(worst, 1);
  }
  return kept;
}
function framesRefused(runDir) {
  const path = join7(runDir, "frames");
  const at = lstat2(path);
  if (!at) return void 0;
  if (!at.isDirectory()) return `${path} is ${at.isSymbolicLink() ? "a link" : "not a directory"}: move it away first`;
  try {
    accessSync(path, constants2.W_OK);
    return void 0;
  } catch {
    return `${path} is read-only`;
  }
}
function replaceFrames(runDir, staged, files, describe2) {
  replaceRun(runDir, (next) => {
    const run2 = readVideoRun(runDir);
    if (!run2) throw new Error("the run is no longer there");
    const refused = framesRefused(runDir);
    if (refused) throw new Error(refused);
    const earlier = listedFrames(join7(runDir, "frames.json"));
    const taken = files.find((f) => lstat2(join7(runDir, f)) && !earlier.includes(f));
    if (taken) throw new Error(`${join7(runDir, taken)} is already there, and no extraction listed it: move it away first`);
    mkdirSync4(join7(next, "frames"));
    for (const f of files) copyFileSync2(join7(staged, basename(f)), join7(next, f), constants2.COPYFILE_EXCL);
    const { frames, markdown } = describe2(run2);
    writeFileSync6(join7(next, "frames.json"), `${JSON.stringify(frames, null, 2)}
`);
    writeFileSync6(join7(next, "FRAMES.md"), markdown);
  });
}
async function extractFrames(runDir, opts = {}) {
  if (isNoWrite()) return { ok: false, reason: "frames are image files, and nothing may be written (NO_WRITE)" };
  const before = opts.file === void 0 ? "" : fileState(resolve2(opts.file));
  const run2 = readVideoRun(runDir);
  if (!run2) return { ok: false, reason: `no video run in ${runDir} \u2014 fetch the video first` };
  const deps = videoDeps(opts.deps);
  if (!deps.have("ffmpeg")) return { ok: false, reason: "frames need ffmpeg" };
  const refused = framesRefused(runDir);
  if (refused) return { ok: false, reason: `cannot write the frames in ${runDir}: ${refused}` };
  const effort = opts.effort ?? "med";
  const { meta } = run2;
  const local2 = opts.file === void 0 ? void 0 : resolve2(opts.file);
  if (local2 !== void 0 && !existsSync4(local2)) return { ok: false, reason: `no video file at ${local2}` };
  const source2 = local2 === void 0 ? videoSource(opts.url ?? meta.webpageUrl, { anySite: !opts.knownHostsOnly }) : void 0;
  if (local2 === void 0 && opts.url === void 0 && meta.signed) return { ok: false, reason: "the run was read from a signed link: pass the URL again" };
  if (local2 === void 0 && !source2) return { ok: false, reason: `the run in ${runDir} names no page this may download the video from` };
  const duration = meta.duration ?? 0;
  const download = async (tmp) => {
    if (local2 !== void 0) return { input: local2 };
    const dl = await downloadMedia(["-f", VIDEO_FORMAT, "--no-playlist"], tmp, "video", {
      run: deps.run,
      url: source2.url,
      knownOnly: opts.knownHostsOnly,
      timeoutMs: FRAMES_TIMEOUT_MS,
      signal: opts.signal
    });
    if (opts.signal?.aborted) return { error: "cancelled" };
    if ("error" in dl) return { error: `the video download failed: ${dl.error}` };
    return { input: join7(tmp, dl.file) };
  };
  const extract = async (tmp) => {
    const got = await download(tmp);
    if ("error" in got) return { ok: false, reason: got.error };
    const { input } = got;
    const ffmpeg = (args) => deps.run("ffmpeg", ["-nostdin", "-hide_banner", ...args], { timeoutMs: FRAMES_TIMEOUT_MS, signal: opts.signal });
    const sceneDir = join7(tmp, "scene");
    mkdirSync4(sceneDir);
    const sceneArgs = (sync) => [
      ...local2 !== void 0 ? ["-skip_frame", "nokey"] : [],
      "-i",
      input,
      "-vf",
      `select='gt(scene,${SCENE_THRESHOLD})',showinfo,${JPEG_FILTER}`,
      ...sync,
      "-q:v",
      "3",
      join7(sceneDir, "%04d.jpg")
    ];
    let scenes = await ffmpeg(sceneArgs(["-fps_mode", "vfr"]));
    if (!scenes.ok && /Unrecognized option 'fps_mode'/.test(scenes.stderr) && !opts.signal?.aborted) scenes = await ffmpeg(sceneArgs(["-vsync", "vfr"]));
    if (opts.signal?.aborted) return { ok: false, reason: "cancelled" };
    const lastLine2 = (stderr) => stderr.trim().split("\n").pop();
    const times = parseShowinfo(scenes.stderr);
    const sceneFiles = readdirSync5(sceneDir).sort();
    const candidates2 = sceneFiles.slice(0, times.length).map((f, i) => ({ path: join7(sceneDir, f), time: times[i], kind: "scene" }));
    const single = async (time, kind) => {
      const path = join7(tmp, `${kind}-${candidates2.length}.jpg`);
      await ffmpeg(["-loglevel", "error", "-ss", time.toFixed(2), "-i", input, "-frames:v", "1", "-vf", JPEG_FILTER, "-q:v", "3", "-y", path]);
      if (existsSync4(path)) candidates2.push({ path, time, kind });
    };
    const last = duration > 1 ? duration - 0.5 : Number.POSITIVE_INFINITY;
    for (const c of meta.chapters ?? []) await single(Math.min(c.start + 1, last), "chapter");
    if (candidates2.length < MIN_FRAMES && duration > 0) {
      const n = Math.min(FRAME_EFFORT[effort], INTERVAL_FRAMES);
      for (let i = 0; i < n; i++) await single(duration * (i + 0.5) / n, "interval");
    }
    if (opts.signal?.aborted) return { ok: false, reason: "cancelled" };
    if (!candidates2.length) return { ok: false, reason: `ffmpeg took no frame from the video${scenes.ok ? "" : ` (${lastLine2(scenes.stderr)})`}` };
    candidates2.sort((a, b) => a.time - b.time);
    const candDir = join7(tmp, "cand");
    mkdirSync4(candDir);
    candidates2.forEach((c, i) => copyFileSync2(c.path, join7(candDir, `${String(i + 1).padStart(4, "0")}.jpg`)));
    const raw = join7(tmp, "hash.raw");
    await ffmpeg(["-loglevel", "error", "-i", join7(candDir, "%04d.jpg"), "-vf", "scale=9:8,format=gray", "-f", "rawvideo", "-y", raw]);
    const hashes = existsSync4(raw) ? dhashStream(readFileSync7(raw)) : [];
    const kept = [];
    for (const [i, c] of candidates2.entries()) {
      const hash = hashes.length === candidates2.length ? hashes[i] : void 0;
      if (hash !== void 0 && kept.some((k) => k.hash !== void 0 && hamming(k.hash, hash) <= DHASH_SAME)) continue;
      kept.push({ ...c, ...hash !== void 0 ? { hash } : {} });
    }
    const chosen = capFrames(kept, FRAME_EFFORT[effort]);
    const staged = join7(tmp, "frames");
    mkdirSync4(staged);
    const placed = chosen.map((c, i) => {
      const file = `frames/${String(i + 1).padStart(4, "0")}_${fileStamp(c.time)}.jpg`;
      copyFileSync2(c.path, join7(tmp, file));
      return { file, time: c.time, kind: c.kind };
    });
    const dropped = candidates2.length - kept.length;
    const sceneNote = scenes.ok ? "" : `; scene detection failed (${lastLine2(scenes.stderr)})`;
    const note = `${plural(placed.length, "frame")} (effort ${effort}: at most ${FRAME_EFFORT[effort]}) from ${plural(candidates2.length, "candidate")} \u2014 scene changes above ${SCENE_THRESHOLD}, one per chapter start, ${plural(dropped, "near-duplicate")} dropped${sceneNote}`;
    if (local2 !== void 0 && fileState(local2) !== before) return { ok: false, reason: `${local2} changed while its frames were taken: extract them again` };
    const framesDir = join7(runDir, "frames");
    const markdown = join7(runDir, "FRAMES.md");
    try {
      let frames = [];
      replaceFrames(
        runDir,
        staged,
        placed.map((p) => p.file),
        (now) => {
          frames = alignFrames(placed, now.segments, now.meta.chapters ?? []);
          return { frames, markdown: framesMarkdown(now.meta, frames, note) };
        }
      );
      return { ok: true, dir: framesDir, markdown, frames, candidates: candidates2.length, duplicates: dropped, effort, note };
    } catch (e) {
      return { ok: false, reason: `cannot write the frames in ${runDir}: ${e.message}` };
    }
  };
  return withRunLock(`frames:${resolve2(runDir)}`, () => withTempDir("frames", extract));
}
var FRAME_EFFORT;
var SCENE_THRESHOLD;
var VIDEO_FORMAT;
var FRAMES_TIMEOUT_MS;
var MIN_FRAMES;
var INTERVAL_FRAMES;
var JPEG_FILTER;
var plural;
var fileStamp;
var lstat2;
var fileState;
var init_frames = __esm({
  "src/video/frames.ts"() {
    "use strict";
    init_no_write();
    init_run_lock();
    init_align();
    init_dhash();
    init_generation();
    init_ladder3();
    init_markdown();
    init_run();
    init_url2();
    init_ytdlp();
    FRAME_EFFORT = { low: 20, med: 50, high: 100 };
    SCENE_THRESHOLD = 0.3;
    VIDEO_FORMAT = "bv*[height<=720]/b[height<=720]/bv*/b";
    FRAMES_TIMEOUT_MS = 30 * 6e4;
    MIN_FRAMES = 3;
    INTERVAL_FRAMES = 10;
    JPEG_FILTER = "scale='min(1280,iw)':-2:out_range=full,format=yuvj420p";
    plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
    fileStamp = (t) => formatStamp(t).replace(/:/g, "-");
    lstat2 = (path) => lstatSync3(path, { throwIfNoEntry: false });
    fileState = (path) => {
      const s = statSync2(path, { bigint: true, throwIfNoEntry: false });
      return s ? `${s.ino} ${s.size} ${s.mtimeNs}` : "";
    };
  }
});
function isLocalVideo(target) {
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(target)) return false;
  try {
    return statSync3(target).isFile();
  } catch {
    return false;
  }
}
function localIdentity(path) {
  const stem = basename2(path, extname(path));
  const m = /^(.*?)\s*\[([A-Za-z0-9_-]{11})\]$/.exec(stem);
  if (m) return { key: m[2], title: m[1].trim() || m[2], youtubeId: m[2] };
  const slug = stem.normalize("NFKD").replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase().slice(0, 80) || "video";
  const hash = createHash2("sha256").update(resolve3(path)).digest("hex").slice(0, 8);
  return { key: `local-${slug}-${hash}`, title: stem };
}
async function ffprobe(path, run2, signal) {
  const r = await run2("ffprobe", ["-v", "error", "-print_format", "json", "-show_format", "-show_chapters", "--", path], { timeoutMs: 6e4, signal });
  if (r.missing) return { error: "a local file needs ffmpeg (ffprobe)" };
  if (!r.ok) return { error: `ffprobe cannot read ${path}: ${lastLine(r.stderr)}` };
  try {
    const j = JSON.parse(r.stdout);
    const duration = Number(j.format?.duration);
    const chapters = (j.chapters ?? []).map((c, i) => ({
      start: Number(c.start_time) || 0,
      end: Number(c.end_time) || 0,
      title: c.tags?.title?.trim() || `Chapter ${i + 1}`
    }));
    const tags = j.format?.tags ?? {};
    return { duration: Number.isFinite(duration) ? duration : void 0, chapters, title: tags.title ?? tags.TITLE };
  } catch {
    return { error: "ffprobe returned unreadable metadata" };
  }
}
function sidecarSubtitle(path, lang) {
  const stem = basename2(path, extname(path));
  let names;
  try {
    names = readdirSync6(dirname2(path));
  } catch {
    return void 0;
  }
  const longer = names.filter((n) => n.startsWith(`${stem}.`) && VIDEO_FILE.test(n)).map((n) => basename2(n, extname(n)));
  const own = (sub) => {
    if (!sub.startsWith(`${stem}.`) || !/\.(?:vtt|srt)$/i.test(sub)) return false;
    const tag = sub.slice(stem.length + 1, -4);
    return (tag === "" || SUBTITLE_TAG.test(tag)) && !longer.some((v) => v !== stem && sub.startsWith(`${v}.`));
  };
  const subs = names.filter(own).sort((a, b) => Number(a.toLowerCase().endsWith(".srt")) - Number(b.toLowerCase().endsWith(".srt")) || (a < b ? -1 : a > b ? 1 : 0)).map((n) => ({ file: join8(dirname2(path), n), track: n.slice(stem.length + 1, -4) || void 0 }));
  if (!lang) return subs[0];
  return subs.find((s) => s.track !== void 0 && base2(s.track) === base2(lang));
}
async function whisperFile(path, duration, lang, run2, signal) {
  const budget = envInt("WHISPER_TIMEOUT_MS", Math.max(DEFAULT_TIMEOUT_MS2, (duration ?? 0) * 1e3), 1e3);
  const deadline = Date.now() + budget;
  const left = () => Math.max(1e3, deadline - Date.now());
  const timedOut = { failed: `whisper: timed out after ${Math.round(budget / 6e4)} min (${envName("WHISPER_TIMEOUT_MS")})` };
  return withTempDir("local", async (dir) => {
    const wav = join8(dir, "speech.wav");
    const ff = await run2("ffmpeg", ["-nostdin", "-hide_banner", "-loglevel", "error", "-y", "-i", path, "-vn", "-ar", "16000", "-ac", "1", wav], {
      timeoutMs: left(),
      signal
    });
    if (ff.missing) return { failed: "whisper needs ffmpeg" };
    if (signal?.aborted) return { failed: "whisper: cancelled" };
    if (ff.status === 124) return timedOut;
    if (!ff.ok || !existsSync5(wav)) return { failed: `whisper: ffmpeg could not extract the audio (${lastLine(ff.stderr)})` };
    const args = [
      "--with",
      PYAV_PIN,
      "whisper-ctranslate2",
      wav,
      "--model",
      whisperModel(),
      "--output_format",
      "json",
      "--output_dir",
      dir,
      "--batched",
      "True"
    ];
    const language = whisperLanguage(lang);
    if (language) args.push("--language", language);
    const w = await run2("uvx", args, { timeoutMs: left(), cwd: dir, signal, env: whisperEnv() });
    if (w.missing) return { failed: "whisper needs uvx (https://docs.astral.sh/uv/)" };
    if (signal?.aborted) return { failed: "whisper: cancelled" };
    if (w.status === 124) return timedOut;
    const out = join8(dir, "speech.json");
    if (!w.ok || !existsSync5(out)) return { failed: `whisper: ${lastLine(w.stderr) || "failed"}` };
    return { segments: whisperSegments(readFileSync8(out, "utf8")) };
  });
}
function dropOutdatedFrames(dir, next, meta) {
  const index = join8(dir, "frames.json");
  const kept = listedFrames(index).length ? readVideoRun(dir)?.meta : void 0;
  if (!kept || kept.file !== meta.file) return;
  const writtenAt = statSync3(meta.file, { throwIfNoEntry: false })?.mtimeMs ?? 0;
  if (kept.duration === meta.duration && writtenAt <= statSync3(index).mtimeMs) return;
  const refused = framesRefused(dir);
  if (refused) throw new Error(`the frames there show the video this file held before, and ${refused}`);
  writeFileSync7(join8(next, "frames.json"), "[]\n");
  writeFileSync7(join8(next, "FRAMES.md"), framesMarkdown(meta, [], "No frames: the video file has changed since they were taken. Extract them again."));
}
async function fetchLocalRun(file, root, opts = {}) {
  const r = await readLocalRun(file, root, opts);
  return !r.ok && r.id && opts.refresh ? withOlderRun(r, join8(root, r.id)) : r;
}
async function readLocalRun(file, root, opts) {
  const path = resolve3(file);
  const { key, title, youtubeId } = localIdentity(path);
  if (!isLocalVideo(path)) return { ok: false, id: key, reason: `no video file at ${path}` };
  const { run: run2 } = videoDeps(opts.deps);
  const dir = join8(root, key);
  const transcriptPath = join8(dir, "TRANSCRIPT.md");
  if (!opts.refresh) {
    const kept = readKept(dir);
    if (kept && servesLang(kept.meta, opts.lang))
      return { ok: true, id: key, dir, transcript: transcriptPath, reused: true, meta: kept.meta, segments: kept.segments.length };
  }
  const rungs = enabledTranscribers();
  if (!rungs.length) return { ok: false, id: key, reason: everyRungOff() };
  const sub = rungs.includes("manual-subs") ? sidecarSubtitle(path, opts.lang) : void 0;
  if (!sub) {
    const off = rungs.includes("whisper") ? whisperOff() : `whisper is switched off (${envName("VIDEO_ENGINES")})`;
    const looked = rungs.includes("manual-subs") ? `no ${opts.lang ? `${opts.lang} ` : ""}subtitle file beside the video, and ` : "";
    if (off) return { ok: false, id: key, reason: `${looked}${off}` };
  }
  const probed3 = await ffprobe(path, run2, opts.signal);
  if ("error" in probed3) return { ok: false, id: key, reason: probed3.error };
  const meta = {
    id: youtubeId ?? key,
    site: youtubeId ? "youtube" : "local",
    key,
    title: probed3.title ?? title,
    duration: probed3.duration,
    ...opts.lang ? { language: opts.lang } : {},
    chapters: probed3.chapters,
    subtitles: [],
    autoCaptions: [],
    webpageUrl: youtubeId ? `https://www.youtube.com/watch?v=${youtubeId}` : pathToFileURL(path).href
  };
  const starts = meta.chapters.map((c) => c.start);
  let segments;
  let via;
  let track2;
  if (sub) {
    segments = mergeSegments(parseVtt(readFileSync8(sub.file, "utf8")), starts);
    via = "manual-subs";
    track2 = sub.track;
  } else {
    const w = await whisperFile(path, meta.duration, opts.lang, run2, opts.signal);
    if ("failed" in w) return { ok: false, id: key, reason: w.failed };
    segments = mergeSegments(w.segments, starts);
    via = "whisper";
  }
  const verdict = assessTranscript(segments, meta.duration);
  if (!verdict.ok) return { ok: false, id: key, reason: verdict.reason };
  const t = { text: segments.map((s) => s.text).join("\n"), segments, chapters: meta.chapters, meta, via, ...track2 ? { track: track2 } : {} };
  const runMeta = {
    ...meta,
    via,
    ...track2 ? { track: track2 } : {},
    ...opts.lang ? { lang: opts.lang } : {},
    file: path,
    fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const markdown = transcriptMarkdown(t);
  const done = { ok: true, id: key, dir, transcript: transcriptPath, reused: false, meta: runMeta, segments: segments.length };
  if (isNoWrite()) return { ...done, markdown };
  try {
    writeRun(dir, segments, markdown, runMeta, (next) => dropOutdatedFrames(dir, next, runMeta));
  } catch (e) {
    return { ok: false, id: key, reason: `cannot write the run in ${dir}: ${e.message}` };
  }
  return done;
}
function localFileOf(runDir) {
  const file = readVideoRun(runDir)?.meta.file;
  return typeof file === "string" && isLocalVideo(file) ? file : void 0;
}
function extractLocalFrames(runDir, file, opts = {}) {
  return extractFrames(runDir, { ...opts, file });
}
var lastLine;
var base2;
var SUBTITLE_TAG;
var VIDEO_FILE;
var init_local = __esm({
  "src/video/local.ts"() {
    "use strict";
    init_brand();
    init_no_write();
    init_align();
    init_frames();
    init_generation();
    init_ladder3();
    init_markdown();
    init_run();
    init_vtt();
    init_whisper();
    init_ytdlp();
    lastLine = (stderr) => stderr.trim().split("\n").pop() ?? "";
    base2 = (tag) => tag.toLowerCase().split(/[-_]/)[0];
    SUBTITLE_TAG = /^[a-z]{2,3}(?:[-_][a-z0-9]{2,8})*(?:\.(?:forced|sdh|cc))?$/i;
    VIDEO_FILE = /\.(?:mp4|m4v|mkv|webm|mov|avi|wmv|flv|ts|mts|m2ts|mpe?g|ogv|3gp|mp3|m4a|ogg|opus|wav|flac|aac)$/i;
  }
});
async function mapLimit(items, limit, fn) {
  const width = typeof limit !== "number" || Number.isNaN(limit) ? 1 : Math.max(1, Math.floor(limit));
  if (items.length <= 1 || width === 1) {
    const out = [];
    for (let i = 0; i < items.length; i++) out.push(await fn(items[i], i));
    return out;
  }
  const results = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(width, items.length) }, async () => {
    for (; ; ) {
      const i = next++;
      if (i >= items.length) return;
      try {
        results[i] = await fn(items[i], i);
      } catch (e) {
        next = items.length;
        throw e;
      }
    }
  });
  await Promise.all(workers);
  return results;
}
var init_pool = __esm({
  "src/pool.ts"() {
    "use strict";
  }
});
function listingUrl(url) {
  const u = new URL(url);
  if (youtubeListKind(url) === "channel" && /^\/(?:@[^/]+|(?:channel|c|user)\/[^/]+)\/?$/.test(u.pathname)) {
    u.pathname = `${u.pathname.replace(/\/$/, "")}/videos`;
  }
  return u.toString();
}
async function listVideos(url, opts = {}) {
  const u = /^https?:\/\//i.test(url) ? url : void 0;
  if (!u || !youtubeListKind(url) && (opts.knownHostsOnly || knownVideo(url)))
    return { error: `not a playlist or channel URL${opts.knownHostsOnly ? " on YouTube" : ""}: ${redactUrls(url)}` };
  const limit = Math.max(1, Math.trunc(opts.limit ?? DEFAULT_LIMIT));
  const r = await runYtdlp(["--flat-playlist", "-J", "--playlist-end", String(limit), "--no-warnings"], {
    run: videoDeps(opts.deps).run,
    url: listingUrl(url),
    timeoutMs: LIST_TIMEOUT_MS,
    signal: opts.signal,
    knownOnly: opts.knownHostsOnly
  });
  if (r.missing) return { error: "install yt-dlp (https://github.com/yt-dlp/yt-dlp) to read videos" };
  if (!r.ok) return { error: classifyYtdlpError(r.stderr, siteOfUrl(url)) };
  try {
    const info = JSON.parse(r.stdout);
    const videos = (info.entries ?? []).flatMap((e) => {
      const id = typeof e.id === "string" ? e.id : "";
      const ie = typeof e.ie_key === "string" ? e.ie_key : "";
      if (!id || e._type === "playlist" || /tab|playlist|channel|user|album|showcase/i.test(ie)) return [];
      const title = str(e.title) ?? id;
      const duration = typeof e.duration === "number" ? { duration: e.duration } : {};
      if (youtubeListKind(url)) {
        const watch = `https://www.youtube.com/watch?v=${id}`;
        return (ie === "" || ie === "Youtube") && youtubeVideoId(watch) ? [{ id, key: id, title, ...duration, url: watch }] : [];
      }
      const entryUrl = [e.url, e.webpage_url].find((v) => typeof v === "string" && /^https?:\/\//i.test(v));
      if (!entryUrl || opts.knownHostsOnly && !knownVideo(entryUrl)) return [];
      const known = knownVideo(entryUrl);
      return [{ id, ...known?.key ? { key: known.key } : {}, title, ...duration, url: known?.url ?? entryUrl }];
    });
    const unique = videos.filter((v, i) => videos.findIndex((w) => w.url === v.url) === i);
    const listTitle = str(info.title);
    return { ...listTitle ? { title: listTitle } : {}, videos: unique.slice(0, limit) };
  } catch {
    return { error: "yt-dlp returned an unreadable listing" };
  }
}
function corpusMarkdown(c, root) {
  const cell2 = (s) => s.replace(/\|/g, "\\|").replace(/\s+/g, " ");
  const rows = c.videos.map(
    (v) => [
      v.label,
      v.id,
      cell2(v.title),
      v.duration !== void 0 ? formatStamp(v.duration) : "",
      v.via ?? "\u2014",
      v.dir ? `${v.id}/TRANSCRIPT.md` : cell2(`not read: ${v.reason ?? "no transcript"}`)
    ].join(" | ")
  );
  const read3 = c.videos.filter((v) => v.dir).length;
  return [
    `# ${c.title ?? "Video corpus"}`,
    "",
    `- Source: ${c.source}`,
    `- Directory: ${root}`,
    `- ${read3} of ${c.videos.length} videos read, ${c.createdAt}`,
    "",
    "| V# | id | title | duration | via | transcript |",
    "|---|---|---|---|---|---|",
    ...rows.map((r) => `| ${r} |`),
    ""
  ].join("\n");
}
async function fetchVideoCorpus(url, root, opts = {}) {
  if (isNoWrite()) return { ok: false, reason: "a corpus is kept on disk, and nothing may be written (NO_WRITE)" };
  const listed = await listVideos(url, { limit: opts.limit, deps: opts.deps, signal: opts.signal, knownHostsOnly: opts.knownHostsOnly });
  if ("error" in listed) return { ok: false, reason: listed.error };
  if (!listed.videos.length) return { ok: false, reason: `no videos listed at ${redactUrls(url)}` };
  let done = 0;
  const videos = await mapLimit(listed.videos, CORPUS_CONCURRENCY, async (v, i) => {
    const r = await readRun(v.url, root, { ...opts });
    opts.onVideo?.(++done, listed.videos.length, r.ok ? r.meta.title : v.title);
    const older = r.ok || r.id || v.key ? void 0 : runOfPage(root, v.url);
    const base3 = {
      label: `V${i + 1}`,
      id: r.id ?? v.key ?? (older ? basename3(older) : v.id),
      title: r.ok ? r.meta.title : v.title,
      ...v.duration !== void 0 ? { duration: v.duration } : {}
    };
    return r.ok ? { ...base3, ...r.meta.duration !== void 0 ? { duration: r.meta.duration } : {}, via: r.meta.via, dir: r.dir, reused: r.reused } : { ...base3, reason: r.reason };
  });
  if (opts.signal?.aborted) return { ok: false, reason: "cancelled" };
  const unread = videos.filter((v) => !v.dir).length;
  const nothingRead = "none of the listed videos had a transcript";
  if (unread === videos.length && ["corpus.json", "CORPUS.md"].some((f) => existsSync6(join9(root, f)))) {
    const there = corpusLabels(root);
    if (!videos.some((v) => there.has(v.id)))
      return {
        ok: false,
        reason: `${nothingRead} (${videos.map((v) => `${v.label}: ${v.reason}`).join("; ")}) \u2014 the corpus already in ${root} names none of them, and is left as it was`
      };
  }
  const corpus = { source: redactUrls(url), ...listed.title ? { title: listed.title } : {}, createdAt: (/* @__PURE__ */ new Date()).toISOString(), videos };
  let path;
  try {
    ensureDir(root);
    writeArtifact(join9(root, "corpus.json"), `${JSON.stringify(corpus, null, 2)}
`);
    path = writeArtifact(join9(root, "CORPUS.md"), corpusMarkdown(corpus, root));
  } catch (e) {
    return { ok: false, reason: `cannot write the corpus in ${root}: ${e.message}` };
  }
  const written = { dir: root, corpus: path, videos, ...listed.title ? { title: listed.title } : {} };
  if (unread === videos.length) return { ok: false, reason: nothingRead, ...written };
  return { ok: true, ...written, unread };
}
var LIST_TIMEOUT_MS;
var DEFAULT_LIMIT;
var CORPUS_CONCURRENCY;
var init_list = __esm({
  "src/video/list.ts"() {
    "use strict";
    init_no_write();
    init_pool();
    init_redact();
    init_ladder3();
    init_markdown();
    init_run();
    init_url2();
    init_ytdlp();
    LIST_TIMEOUT_MS = 12e4;
    DEFAULT_LIMIT = 10;
    CORPUS_CONCURRENCY = 2;
  }
});
var init_video = __esm({
  "src/video.ts"() {
    "use strict";
    init_url2();
    init_ytdlp();
    init_vtt();
    init_whisper();
    init_ladder3();
    init_markdown();
    init_run();
    init_frames();
    init_local();
    init_list();
  }
});
function parseArgs(argv, spec) {
  const commands = new Set(spec.commands);
  const valueFlags = new Set(spec.valueFlags);
  const boolFlags = new Set(spec.boolFlags);
  const scoped = spec.commandFlags?.[argv[0] ?? ""];
  const takes = scoped === void 0 ? void 0 : new Set(scoped);
  if (argv.length === 0) return { kind: "help" };
  if (isHelpWord(argv[0])) return argv[1] !== void 0 && commands.has(argv[1]) ? { kind: "help", command: argv[1] } : { kind: "help" };
  if (isVersionWord(argv[0])) return { kind: "version" };
  const command2 = argv[0];
  if (!commands.has(command2)) {
    throw new UsageError(`unknown command "${command2}" \u2014 run --help for the supported commands`);
  }
  const values = {};
  const bools = /* @__PURE__ */ new Set();
  const positional = [];
  for (let i = 1; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--") {
      positional.push(...argv.slice(i + 1));
      break;
    }
    if (!arg.startsWith("--") && arg !== "-h" && arg !== "-v") {
      if (arg.length > 1 && arg[0] === "-" && !/^-\.?\d/.test(arg)) {
        throw new UsageError(`unknown flag "${arg}" \u2014 flags here are long (--name); put -- before a word that starts with a dash`);
      }
      positional.push(arg);
      continue;
    }
    const eq = arg.indexOf("=");
    const key = eq !== -1 ? arg.slice(2, eq) : arg.slice(2);
    const declared = boolFlags.has(key) || valueFlags.has(key);
    const own = declared && (takes === void 0 || takes.has(key));
    if (!own) {
      if (isHelpWord(arg)) return { kind: "help", command: command2 };
      if (isVersionWord(arg)) return { kind: "version" };
    }
    if (declared && !own) {
      throw new UsageError(`--${key} does not apply to ${command2} \u2014 run \`${command2} --help\` for its options`);
    }
    if (boolFlags.has(key)) {
      if (eq !== -1) throw new UsageError(`--${key} is a boolean flag and takes no value`);
      bools.add(key);
      continue;
    }
    if (!valueFlags.has(key)) {
      throw new UsageError(`unknown flag "--${key}" \u2014 run --help for the supported options`);
    }
    if (eq !== -1) {
      values[key] = arg.slice(eq + 1);
      continue;
    }
    const next = argv[i + 1];
    if (next === void 0 || next.startsWith("--")) {
      throw new UsageError(`missing value for --${key}`);
    }
    values[key] = next;
    i++;
  }
  return { kind: "command", command: command2, positional, values, bools };
}
function isHelpWord(a) {
  return a === "--help" || a === "-h" || a === "help";
}
function isVersionWord(a) {
  return a === "--version" || a === "-v" || a === "version";
}
function argValue(p, name) {
  return p.values[name];
}
function argBool(p, name) {
  return p.bools.has(name);
}
function argInt(p, name, range = {}) {
  const raw = p.values[name];
  if (raw === void 0) return void 0;
  const n = raw.trim() ? Number(raw) : Number.NaN;
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    throw new UsageError(`--${name} expects a whole number, got "${raw}"`);
  }
  const { min, max } = range;
  if (min !== void 0 && n < min || max !== void 0 && n > max) {
    const bound = min !== void 0 && max !== void 0 ? `from ${min} to ${max}` : min !== void 0 ? `of at least ${min}` : `of at most ${max}`;
    throw new UsageError(`--${name} expects a whole number ${bound}, got "${raw}"`);
  }
  return n;
}
function jsonLine(value) {
  return `${JSON.stringify(value, null, 2)}
`;
}
function isInvokedDirectly(argv1 = process.argv[1], cli = brand().cli) {
  if (!argv1) return false;
  return basename4(argv1).replace(/\.(mjs|cjs|js)$/, "") === cli;
}
var EXIT_OK;
var EXIT_FAILURE;
var EXIT_USAGE;
var EXIT_HUMAN;
var UsageError;
var init_cli_kit = __esm({
  "src/cli-kit.ts"() {
    "use strict";
    init_brand();
    init_text();
    EXIT_OK = 0;
    EXIT_FAILURE = 1;
    EXIT_USAGE = 2;
    EXIT_HUMAN = 3;
    UsageError = class extends Error {
      exitCode = EXIT_USAGE;
    };
  }
});
function encodeFrame(opcode, payload, opts = {}) {
  const mask = opts.mask ?? true;
  const len = payload.length;
  const lenBytes = len <= 125 ? 0 : len <= 65535 ? 2 : 8;
  const head = Buffer.alloc(2 + lenBytes + (mask ? 4 : 0));
  head[0] = (opts.fin === false ? 0 : 128) | opcode & 15;
  head[1] = (mask ? 128 : 0) | (lenBytes === 0 ? len : lenBytes === 2 ? 126 : 127);
  if (lenBytes === 2) head.writeUInt16BE(len, 2);
  if (lenBytes === 8) head.writeBigUInt64BE(BigInt(len), 2);
  if (!mask) return Buffer.concat([head, payload]);
  const key = opts.maskKey ?? randomBytes(4);
  key.copy(head, 2 + lenBytes);
  return Buffer.concat([head, unmask(payload, key)]);
}
function unmask(payload, key) {
  const out = Buffer.allocUnsafe(payload.length);
  for (let i = 0; i < payload.length; i++) out[i] = payload[i] ^ key[i & 3];
  return out;
}
async function connectWebSocket(url, opts = {}) {
  const { request } = await import("http");
  return new Promise((resolve10, reject) => {
    let u;
    try {
      u = new URL(url);
    } catch {
      return reject(new Error(`bad WebSocket URL: ${url}`));
    }
    if (u.protocol !== "ws:") return reject(new Error(`only ws:// URLs are supported, got ${u.protocol}//`));
    const key = randomBytes(16).toString("base64");
    const expected = createHash3("sha1").update(key + GUID).digest("base64");
    let settled = false;
    const settle2 = (fn) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn();
    };
    const req = request({
      host: u.hostname.replace(/^\[|\]$/g, ""),
      port: u.port || 80,
      path: u.pathname + u.search,
      headers: { Connection: "Upgrade", Upgrade: "websocket", "Sec-WebSocket-Key": key, "Sec-WebSocket-Version": "13" }
    });
    const timer = setTimeout(
      () => settle2(() => {
        req.destroy();
        reject(new Error(`WebSocket connect timed out after ${opts.connectTimeoutMs ?? 1e4} ms`));
      }),
      opts.connectTimeoutMs ?? 1e4
    );
    req.on("upgrade", (res, socket, head) => {
      if (res.headers["sec-websocket-accept"] !== expected) {
        socket.destroy();
        return settle2(() => reject(new Error("WebSocket handshake failed: bad Accept")));
      }
      settle2(() => resolve10(new WsClient(socket, opts, head)));
    });
    req.on("response", (res) => {
      res.resume();
      settle2(() => reject(new Error(`WebSocket handshake failed: HTTP ${res.statusCode}`)));
    });
    req.on("error", (e) => settle2(() => reject(e)));
    req.end();
  });
}
var GUID;
var DEFAULT_MAX_MESSAGE;
var WsProtocolError;
var FrameParser;
var WsClient;
var init_ws = __esm({
  "src/browser/ws.ts"() {
    "use strict";
    GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
    DEFAULT_MAX_MESSAGE = 64 * 1024 * 1024;
    WsProtocolError = class extends Error {
      constructor(message, code) {
        super(message);
        this.code = code;
        this.name = "WsProtocolError";
      }
      code;
    };
    FrameParser = class {
      chunks = [];
      bytes = 0;
      max;
      constructor(opts = {}) {
        this.max = opts.maxMessageSize ?? DEFAULT_MAX_MESSAGE;
      }
      push(chunk) {
        if (chunk.length) {
          this.chunks.push(chunk);
          this.bytes += chunk.length;
        }
        const frames = [];
        for (; ; ) {
          const frame = this.next();
          if (!frame) return frames;
          frames.push(frame);
        }
      }
      /** Remove the next `n` buffered bytes, joined into one buffer of their own. */
      take(n) {
        const pieces = [];
        for (let left = n; left > 0; ) {
          const c = this.chunks[0];
          if (c.length <= left) {
            pieces.push(c);
            this.chunks.shift();
            left -= c.length;
          } else {
            pieces.push(c.subarray(0, left));
            this.chunks[0] = c.subarray(left);
            left = 0;
          }
        }
        this.bytes -= n;
        return Buffer.concat(pieces, n);
      }
      /** The first chunk, grown to hold at least the first `n` buffered bytes (a header split across chunks). */
      peek(n) {
        if (this.chunks[0].length < n) {
          const head = this.take(n);
          this.chunks.unshift(head);
          this.bytes += n;
        }
        return this.chunks[0];
      }
      next() {
        if (this.bytes < 2) return void 0;
        const b = this.peek(Math.min(this.bytes, 14));
        if (b.length < 2) return void 0;
        const masked = (b[1] & 128) !== 0;
        let len = b[1] & 127;
        let off = 2;
        if (len === 126) {
          if (b.length < 4) return void 0;
          len = b.readUInt16BE(2);
          off = 4;
        } else if (len === 127) {
          if (b.length < 10) return void 0;
          const big = b.readBigUInt64BE(2);
          if (big > BigInt(this.max)) throw new WsProtocolError("message too large", 1009);
          len = Number(big);
          off = 10;
        }
        if (len > this.max) throw new WsProtocolError("message too large", 1009);
        const total = off + (masked ? 4 : 0) + len;
        if (this.bytes < total) return void 0;
        const fin = (b[0] & 128) !== 0;
        const opcode = b[0] & 15;
        const key = masked ? Buffer.from(b.subarray(off, off + 4)) : void 0;
        this.take(off + (masked ? 4 : 0));
        const payload = this.take(len);
        if (key) for (let i = 0; i < payload.length; i++) payload[i] ^= key[i & 3];
        return { fin, opcode, payload };
      }
    };
    WsClient = class extends EventEmitter {
      constructor(socket, opts = {}, head = Buffer.alloc(0)) {
        super();
        this.socket = socket;
        this.max = opts.maxMessageSize ?? DEFAULT_MAX_MESSAGE;
        this.closeTimeoutMs = opts.closeTimeoutMs ?? 2e3;
        this.parser = new FrameParser({ maxMessageSize: this.max });
        socket.on("data", (d) => this.feed(d));
        socket.on("error", (e) => this.fail(e, 1006));
        socket.on("close", () => this.finish(1006, ""));
        socket.pause();
        setImmediate(() => {
          if (head.length) this.feed(head);
          socket.resume();
        });
      }
      socket;
      parser;
      max;
      closeTimeoutMs;
      fragments = [];
      fragmentBytes = 0;
      started = false;
      closing = false;
      done = false;
      send(text) {
        if (this.done || this.closing) throw new Error("WebSocket is not open");
        this.socket.write(encodeFrame(1, Buffer.from(text, "utf8")));
      }
      /** Send a close frame, then wait (bounded) for the peer to answer or hang up. */
      async close(code = 1e3, reason = "") {
        if (this.done) return;
        if (!this.closing) {
          this.closing = true;
          this.writeClose(code, reason);
        }
        await new Promise((resolve10) => {
          const timer = setTimeout(() => {
            this.socket.destroy();
            this.finish(code, reason);
          }, this.closeTimeoutMs);
          this.once("close", () => {
            clearTimeout(timer);
            resolve10();
          });
        });
      }
      /** Drop the socket without a closing handshake. */
      terminate() {
        this.socket.destroy();
        this.finish(1006, "");
      }
      writeClose(code, reason) {
        const payload = Buffer.alloc(2 + Buffer.byteLength(reason));
        payload.writeUInt16BE(code, 0);
        payload.write(reason, 2);
        if (!this.socket.destroyed) this.socket.write(encodeFrame(8, payload));
      }
      feed(chunk) {
        let frames;
        try {
          frames = this.parser.push(chunk);
        } catch (e) {
          this.fail(e, e instanceof WsProtocolError ? e.code : 1002);
          return;
        }
        for (const frame of frames) {
          if (this.done) return;
          let text;
          try {
            text = this.onFrame(frame);
          } catch (e) {
            this.fail(e, e instanceof WsProtocolError ? e.code : 1002);
            return;
          }
          if (text !== void 0) this.deliver(text);
        }
      }
      deliver(text) {
        try {
          this.emit("message", text);
        } catch (e) {
          if (this.listenerCount("error") > 0) this.emit("error", e);
          else
            process.nextTick(() => {
              throw e;
            });
        }
      }
      /** Handle one frame; returns the text of a message it completed. */
      onFrame(f) {
        if (this.done) return;
        switch (f.opcode) {
          case 9:
            if (!this.socket.destroyed) this.socket.write(encodeFrame(10, f.payload));
            return;
          case 10:
            return;
          case 8: {
            const code = f.payload.length >= 2 ? f.payload.readUInt16BE(0) : 1005;
            const reason = f.payload.subarray(2).toString("utf8");
            if (!this.closing) this.writeClose(f.payload.length >= 2 ? code : 1e3, "");
            this.socket.end();
            this.finish(code, reason);
            return;
          }
          case 1:
          case 2:
            if (this.started) throw new WsProtocolError("new data frame inside a fragmented message", 1002);
            this.started = true;
            break;
          case 0:
            if (!this.started) throw new WsProtocolError("unexpected continuation frame", 1002);
            break;
          default:
            throw new WsProtocolError(`unknown opcode ${f.opcode}`, 1002);
        }
        this.fragmentBytes += f.payload.length;
        if (this.fragmentBytes > this.max) throw new WsProtocolError("message too large", 1009);
        this.fragments.push(f.payload);
        if (!f.fin) return;
        const text = Buffer.concat(this.fragments).toString("utf8");
        this.fragments = [];
        this.fragmentBytes = 0;
        this.started = false;
        return text;
      }
      /** Protocol or socket failure: tell the peer why (when we can), surface the error, close. */
      fail(err, code) {
        if (this.done) return;
        if (code !== 1006 && !this.closing) {
          this.closing = true;
          this.writeClose(code, "");
        }
        if (this.listenerCount("error") > 0) this.emit("error", err);
        this.socket.end();
        this.finish(code, err.message);
      }
      finish(code, reason) {
        if (this.done) return;
        this.done = true;
        this.emit("close", { code, reason });
      }
    };
  }
});
var DEFAULT_CALL_TIMEOUT_MS;
var DEFAULT_CONNECT_TIMEOUT_MS;
var CdpError;
var SESSION_GONE;
var isSessionGone;
var defaultConnector;
var bucket;
var CdpClient;
var init_cdp = __esm({
  "src/browser/cdp.ts"() {
    "use strict";
    init_ws();
    DEFAULT_CALL_TIMEOUT_MS = 3e4;
    DEFAULT_CONNECT_TIMEOUT_MS = 1e4;
    CdpError = class extends Error {
      constructor(method, code, message) {
        super(`CDP ${method} failed: ${message}${code ? ` (${code})` : ""}`);
        this.method = method;
        this.code = code;
        this.name = "CdpError";
      }
      method;
      code;
    };
    SESSION_GONE = -32001;
    isSessionGone = (e) => e instanceof CdpError && e.code === SESSION_GONE;
    defaultConnector = (url, { timeoutMs }) => connectWebSocket(url, { connectTimeoutMs: timeoutMs });
    bucket = (sessionId, method) => `${sessionId ?? ""}
${method}`;
    CdpClient = class _CdpClient {
      constructor(ws) {
        this.ws = ws;
        ws.on("message", (text) => this.onMessage(text));
        ws.on("close", () => this.onClosed());
        ws.on("error", () => {
        });
      }
      ws;
      nextId = 0;
      pending = /* @__PURE__ */ new Map();
      handlers = /* @__PURE__ */ new Map();
      closeHandlers = /* @__PURE__ */ new Set();
      isClosed = false;
      static async connect(wsUrl, opts = {}) {
        const connector = opts.transport ?? defaultConnector;
        return new _CdpClient(await connector(wsUrl, { timeoutMs: opts.timeoutMs ?? DEFAULT_CONNECT_TIMEOUT_MS }));
      }
      get closed() {
        return this.isClosed;
      }
      send(method, params, opts = {}) {
        if (this.isClosed) return Promise.reject(new Error(`CDP connection closed (${method})`));
        const id = ++this.nextId;
        const timeoutMs = opts.timeoutMs ?? DEFAULT_CALL_TIMEOUT_MS;
        return new Promise((resolve10, reject) => {
          const timer = setTimeout(() => {
            this.pending.delete(id);
            reject(new Error(`CDP command timed out: ${method} (${timeoutMs} ms)`));
          }, timeoutMs);
          this.pending.set(id, { method, resolve: resolve10, reject, timer });
          try {
            this.ws.send(JSON.stringify({ id, method, params, sessionId: opts.sessionId }));
          } catch (e) {
            clearTimeout(timer);
            this.pending.delete(id);
            reject(e);
          }
        });
      }
      on(method, handler, sessionId) {
        const key = bucket(sessionId, method);
        let set = this.handlers.get(key);
        if (!set) this.handlers.set(key, set = /* @__PURE__ */ new Set());
        set.add(handler);
      }
      off(method, handler, sessionId) {
        const key = bucket(sessionId, method);
        const set = this.handlers.get(key);
        if (!set) return;
        set.delete(handler);
        if (set.size === 0) this.handlers.delete(key);
      }
      /** Resolve with the params of the next matching event; reject on timeout or when the socket closes. */
      once(method, opts = {}) {
        const timeoutMs = opts.timeoutMs ?? DEFAULT_CALL_TIMEOUT_MS;
        return new Promise((resolve10, reject) => {
          const cleanup = () => {
            clearTimeout(timer);
            this.off(method, handler, opts.sessionId);
            this.closeHandlers.delete(onClose);
          };
          const handler = (params) => {
            if (opts.predicate && !opts.predicate(params)) return;
            cleanup();
            resolve10(params);
          };
          const onClose = () => {
            cleanup();
            reject(new Error(`CDP connection closed while waiting for ${method}`));
          };
          const timer = setTimeout(() => {
            cleanup();
            reject(new Error(`Timed out waiting for CDP event ${method} (${timeoutMs} ms)`));
          }, timeoutMs);
          this.on(method, handler, opts.sessionId);
          this.closeHandlers.add(onClose);
          if (this.isClosed) onClose();
        });
      }
      /** A view of this client bound to one session (`Target.attachToTarget({ flatten: true })`). */
      session(sessionId) {
        return {
          sessionId,
          send: (method, params, opts) => this.send(method, params, { ...opts, sessionId }),
          on: (method, handler) => this.on(method, handler, sessionId),
          off: (method, handler) => this.off(method, handler, sessionId),
          once: (method, opts) => this.once(method, { ...opts, sessionId })
        };
      }
      /** Run `handler` once the connection is closed (at once if it already is). Returns its unsubscribe. */
      onClose(handler) {
        if (this.isClosed) {
          handler();
          return () => {
          };
        }
        this.closeHandlers.add(handler);
        return () => void this.closeHandlers.delete(handler);
      }
      /** Close the connection (the browser keeps running). */
      async close() {
        if (this.isClosed) return;
        await this.ws.close();
        this.onClosed();
      }
      onMessage(text) {
        let msg;
        try {
          msg = JSON.parse(text);
        } catch {
          return;
        }
        if (msg === null || typeof msg !== "object") return;
        if (typeof msg.id === "number") {
          const p = this.pending.get(msg.id);
          if (!p) return;
          clearTimeout(p.timer);
          this.pending.delete(msg.id);
          if (msg.error) p.reject(new CdpError(p.method, Number(msg.error.code) || 0, String(msg.error.message ?? "unknown error")));
          else p.resolve(msg.result);
          return;
        }
        if (typeof msg.method !== "string") return;
        const set = this.handlers.get(bucket(msg.sessionId, msg.method));
        if (!set) return;
        for (const h of [...set]) {
          try {
            h(msg.params);
          } catch {
          }
        }
      }
      onClosed() {
        if (this.isClosed) return;
        this.isClosed = true;
        for (const p of this.pending.values()) {
          clearTimeout(p.timer);
          p.reject(new Error(`CDP connection closed (${p.method})`));
        }
        this.pending.clear();
        for (const h of [...this.closeHandlers]) h();
        this.closeHandlers.clear();
      }
    };
  }
});
function challengePage(text) {
  const t = text.trim();
  if (!t || t.length >= CHALLENGE_MAX_CHARS) return void 0;
  const head = t.slice(0, 800);
  return CHALLENGE_PAGES.find(([re]) => re.test(head))?.[1];
}
function looksLikeJunkExtraction(text) {
  const t = text.trim();
  const challenge = challengePage(t);
  if (challenge) return challenge;
  if (t.length >= 2e3) return void 0;
  const head = t.slice(0, 800);
  const hits = JUNK_PATTERNS.filter(([re]) => re.test(head));
  const strong = hits.find(([, , kind]) => kind === "strong");
  if (!strong) return void 0;
  if (hits.length >= 2) return strong[1];
  const prose2 = t.split("\n").filter((l) => l.trim().length >= 60 && !JUNK_PATTERNS.some(([re]) => re.test(l))).length;
  return prose2 < 3 ? strong[1] : void 0;
}
function readFellShort(res) {
  if (REFUSED_STATUS.has(res.status)) return res.status ? `got HTTP ${res.status}` : "got no answer";
  if (res.status < 200 || res.status >= 300) return void 0;
  const junk = looksLikeJunkExtraction(res.text);
  if (junk) return `read a ${junk}`;
  return res.text.trim().length < THIN_READ_CHARS ? "found almost no text" : void 0;
}
var JUNK_PATTERNS;
var CHALLENGE_PAGES;
var CHALLENGE_MAX_CHARS;
var REFUSED_STATUS;
var THIN_READ_CHARS;
var init_junk = __esm({
  "src/junk.ts"() {
    "use strict";
    JUNK_PATTERNS = [
      [/\b(accept|manage)\s+(all\s+)?cookies\b/i, "cookie/consent wall", "strong"],
      [/\bwe use cookies\b/i, "cookie/consent wall", "strong"],
      [/\bcookie (policy|settings|consent|preferences)\b/i, "cookie/consent wall", "weak"],
      [/\b(accept|reject|allow|decline) all\b/i, "cookie/consent wall", "weak"],
      [/\b(please )?enable javascript\b/i, "JavaScript-required shell", "strong"],
      [/\bjavascript is (disabled|required|not enabled)\b/i, "JavaScript-required shell", "strong"],
      [
        /\bverify(ing)? (that )?(you are|you're) (a )?(human|not a (ro)?bot)\b|\bmaking sure (you are|you're) not a (ro)?bot\b|\bare you a (human|robot)\b|\bhuman verification\b/i,
        "anti-bot interstitial",
        "strong"
      ],
      [/\battention required\b.*cloudflare|\bunusual traffic from your (computer )?network\b|\bchecking your browser\b/i, "anti-bot interstitial", "strong"],
      // Akamai's and Cloudflare's denials carry an incident reference; without one
      // the phrase is as likely a permission-error article.
      [/\baccess denied\b[\s\S]{0,300}?(\breference #|\bray id\b|\bpermission to access\b)/i, "anti-bot interstitial", "strong"],
      // Cloudflare's WAF block page. Its "Attention Required!" is the <title>,
      // which extraction drops, so the body's own wording has to carry it.
      [/\bsorry, you have been blocked\b|\byou are unable to access\b[\s\S]{0,300}?\bray id\b/i, "anti-bot interstitial", "strong"],
      [/\baccess denied\b|\benable cookies\b/i, "anti-bot interstitial", "weak"],
      // FR / DE (the locale layer targets non-EN markets)
      [/\bnous utilisons des cookies\b|\baccepter (tous )?les cookies\b|\bactiver javascript\b/i, "cookie/consent wall (fr)", "strong"],
      [/\bwir verwenden cookies\b|\bcookies akzeptieren\b|\bjavascript aktivieren\b/i, "cookie/consent wall (de)", "strong"]
    ];
    CHALLENGE_PAGES = [
      // Anubis (TecharoHQ): its <h1>, and its explanation of itself.
      [/^\W*(?:#+\s*)?making sure you(?:'|’| a)re not a bot\b/i, "anti-bot proof-of-work challenge"],
      [/\bset up anubis to protect (?:the|this) server\b|\bprotected by anubis\b/i, "anti-bot proof-of-work challenge"],
      // Apple's forums interstitial and its kin.
      [/^\W*(?:#+\s*)?security verification in progress\b|\bplease wait while we verify your browser\b/i, "anti-bot interstitial"],
      // A bot-protection block page as a headless browser renders it — lemonde.fr
      // serves Firecrawl Local this one: an apology, then a CAPTCHA.
      [/\ba required part of this site couldn[’']t load\b/i, "anti-bot interstitial"],
      // A CAPTCHA's prompt: Amazon's, the French one on lemonde.fr's block page, the generic one.
      [
        /\benter the characters (?:you see|shown|displayed)(?: (?:below|in the image))?\b|\btype the characters you see in (?:this|the) image\b|\bentrez les caractères affichés dans l[’']image\b/i,
        "CAPTCHA challenge"
      ]
    ];
    CHALLENGE_MAX_CHARS = 4e3;
    REFUSED_STATUS = /* @__PURE__ */ new Set([0, 401, 402, 403, 429, 503]);
    THIN_READ_CHARS = 200;
  }
});
function canShowWindow(platform = process.platform, env2 = process.env) {
  const ci = env2.CI?.trim().toLowerCase();
  if (ci && ci !== "false" && ci !== "0") return false;
  if (platform === "darwin" || platform === "win32") return true;
  return !!(env2.DISPLAY || env2.WAYLAND_DISPLAY);
}
function humanWall(text) {
  const junk = looksLikeJunkExtraction(text);
  if (junk && !junk.startsWith("JavaScript")) return junk;
  const t = text.trim();
  return t && t.length < LOGIN_WALL_MAX && LOGIN_WALL.test(t.slice(0, 800)) ? "login wall" : void 0;
}
var worthRendering;
var LOGIN_WALL;
var LOGIN_WALL_MAX;
var init_mode = __esm({
  "src/browser/mode.ts"() {
    "use strict";
    init_brand();
    init_junk();
    worthRendering = readFellShort;
    LOGIN_WALL = /\b(?:sign|log) ?in (?:to (?:continue|read|view|see|access|keep reading)|or (?:sign up|register|create an account))\b|\byou (?:must|need to|have to) (?:be )?(?:signed|logged) ?in\b|\bplease (?:sign|log) ?in\b/i;
    LOGIN_WALL_MAX = 1500;
  }
});
function humanAskMode(explicit) {
  const m = (explicit ?? env("HUMAN_ASK"))?.trim().toLowerCase();
  return m === "always" || m === "never" ? m : "ask";
}
function humanAskTimeoutMs() {
  return envInt("HUMAN_ASK_TIMEOUT_MS", HUMAN_ASK_TIMEOUT_MS, 1e4, 36e5);
}
async function humanLang(opts = {}) {
  const e = opts.env ?? process.env;
  for (const key of ["LC_ALL", "LC_MESSAGES", "LANG"]) {
    const v = e[key]?.trim();
    if (!v || /^(?:C|POSIX)(?:$|[.@])/i.test(v)) continue;
    return isFrench(v) ? "fr" : "en";
  }
  if ((opts.platform ?? process.platform) === "darwin") {
    const r = await (opts.run ?? shAsync)("defaults", ["read", "-g", "AppleLocale"], { timeoutMs: 5e3 });
    if (r.ok && r.stdout.trim()) return isFrench(r.stdout) ? "fr" : "en";
  }
  return isFrench(opts.defaultLocale ?? Intl.DateTimeFormat().resolvedOptions().locale) ? "fr" : "en";
}
function humanCheckLabel(check, lang = "en") {
  const t = (check ?? "").toLowerCase();
  const fr = lang === "fr";
  if (/captcha/.test(t)) return "CAPTCHA";
  const vendor = /\b(cloudflare|turnstile|datadome|perimeterx|akamai|imperva|arkose)\b/.exec(t)?.[1];
  if (vendor) return fr ? `v\xE9rification ${VENDORS[vendor]}` : `${VENDORS[vendor]} check`;
  if (/\b(?:log|sign) ?-?in\b|\bsignin\b/.test(t)) return fr ? "connexion requise" : "sign-in";
  if (/consent|cookie/.test(t)) return fr ? "bandeau de consentement" : "consent wall";
  return fr ? "v\xE9rification anti-robot" : "human check";
}
function hostOf(url) {
  try {
    return new URL(url).host || url;
  } catch {
    return url;
  }
}
function humanAskText(pages, lang = "en", title = brand().name) {
  const fr = lang === "fr";
  const sites = /* @__PURE__ */ new Map();
  for (const p of pages) {
    const host = hostOf(p.url);
    const site = sites.get(host) ?? { labels: /* @__PURE__ */ new Set(), pages: 0 };
    site.labels.add(humanCheckLabel(p.check, lang));
    site.pages++;
    sites.set(host, site);
  }
  const lines = [...sites].slice(0, SITES_SHOWN).map(([host, s]) => {
    const n2 = s.pages > 1 ? ` (${s.pages} pages)` : "";
    return `\u2022 ${host} \u2014 ${[...s.labels].join(", ")}${n2}`;
  });
  const more = sites.size - SITES_SHOWN;
  if (more > 0) lines.push(fr ? `\u2022 et ${more} autre(s) site(s)` : `\u2022 and ${more} more site(s)`);
  const n = pages.length;
  const head = fr ? n === 1 ? "Une page est bloqu\xE9e par une v\xE9rification humaine :" : `${n} pages sont bloqu\xE9es par une v\xE9rification humaine :` : n === 1 ? "A page is stopped by a human check:" : `${n} pages are stopped by a human check:`;
  const solve = fr ? "R\xE9soudre" : "Solve it";
  const later = fr ? "Plus tard" : "Later";
  const what = fr ? `${solve} : le navigateur passe au premier plan sur chaque page, l'une apr\xE8s l'autre ; passez la v\xE9rification et la suite se fait toute seule.
${later} : rien ne s'affiche, les pages restent de c\xF4t\xE9 pour plus tard.` : `${solve}: the browser comes forward on each page in turn; get past the check there and the rest goes on by itself.
${later}: nothing comes forward; the pages are left for later.`;
  return {
    title,
    message: `${head}
${lines.join("\n")}

${what}`,
    solve,
    later,
    done: (cleared, total) => fr ? `${cleared} page(s) sur ${total} d\xE9bloqu\xE9e(s) \u2014 la suite continue.` : `Got past ${cleared} of ${total} page(s) \u2014 the run goes on.`
  };
}
async function askMac(a) {
  const { text } = a;
  const args = [...MAC_DIALOG.flatMap((l) => ["-e", l]), text.message, text.title, text.later, text.solve, String(a.secs)];
  const r = await a.run("osascript", args, { timeoutMs: a.timeoutMs + GRACE_MS });
  if (r.status === 124) return "no-answer";
  if (r.missing || /-1713\b/.test(r.stderr)) return "unavailable";
  if (!r.ok) return "no-answer";
  const out = r.stdout.trim();
  if (out === text.solve) return "solve";
  if (out === text.later) return "later";
  return "no-answer";
}
async function askLinux(a) {
  const { text } = a;
  if (a.has("zenity")) {
    const r = await a.run(
      "zenity",
      [
        "--question",
        "--no-markup",
        `--title=${text.title}`,
        `--text=${text.message}`,
        `--ok-label=${text.solve}`,
        `--cancel-label=${text.later}`,
        `--timeout=${a.secs}`
      ],
      { timeoutMs: a.timeoutMs + GRACE_MS }
    );
    if (!r.missing) {
      if (r.status === 0) return "solve";
      if (r.status === 1) return "later";
      if (r.status === 5 || r.status === 124) return "no-answer";
    }
  }
  if (a.has("kdialog")) {
    const r = await a.run("kdialog", ["--title", text.title, "--yes-label", text.solve, "--no-label", text.later, "--warningyesno", text.message], {
      timeoutMs: a.timeoutMs
    });
    if (!r.missing) {
      if (r.status === 0) return "solve";
      if (r.status === 1) return "later";
      if (r.status === 124) return "no-answer";
    }
  }
  if (a.has("notify-send")) {
    const r = await a.run(
      "notify-send",
      [
        `--app-name=${text.title}`,
        "--urgency=critical",
        `--expire-time=${a.timeoutMs}`,
        `--action=solve=${text.solve}`,
        `--action=later=${text.later}`,
        "--wait",
        text.title,
        text.message
      ],
      { timeoutMs: a.timeoutMs + GRACE_MS }
    );
    if (r.status === 124) return "no-answer";
    if (r.ok) {
      const out = r.stdout.trim();
      return out === "solve" ? "solve" : out === "later" ? "later" : "no-answer";
    }
  }
  return "unavailable";
}
async function askWindows(a, lang) {
  const { text } = a;
  const legend = lang === "fr" ? `Oui : ${text.solve.toLowerCase()} \xB7 Non : ${text.later.toLowerCase()}` : `Yes: ${text.solve.toLowerCase()} \xB7 No: ${text.later.toLowerCase()}`;
  const r = await a.run("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", WIN_POPUP], {
    timeoutMs: a.timeoutMs + GRACE_MS,
    env: { ...process.env, HUMAN_ASK_TEXT: `${text.message}

${legend}`, HUMAN_ASK_SECS: String(a.secs), HUMAN_ASK_TITLE: text.title }
  });
  if (r.status === 124) return "no-answer";
  if (!r.ok) return "unavailable";
  const out = r.stdout.trim();
  return out === "6" ? "solve" : out === "7" ? "later" : out === "-1" ? "no-answer" : "unavailable";
}
async function askHuman(pages, opts = {}) {
  const platform = opts.platform ?? process.platform;
  const e = opts.env ?? process.env;
  if (!pages.length || !canShowWindow(platform, e)) return "unavailable";
  const run2 = opts.run ?? ((cmd, args, o) => shAsync(cmd, args, o));
  try {
    const lang = opts.lang ?? await humanLang({ platform, env: e, run: run2, ...opts.defaultLocale ? { defaultLocale: opts.defaultLocale } : {} });
    const timeoutMs = opts.timeoutMs ?? humanAskTimeoutMs();
    const asking2 = {
      text: humanAskText(pages, lang, opts.title),
      secs: Math.max(1, Math.round(timeoutMs / 1e3)),
      timeoutMs,
      run: run2,
      has: opts.have ?? have
    };
    if (platform === "darwin") return await askMac(asking2);
    if (platform === "win32") return await askWindows(asking2, lang);
    return await askLinux(asking2);
  } catch {
    return "unavailable";
  }
}
async function notifyHuman(message, opts = {}) {
  const platform = opts.platform ?? process.platform;
  if (!canShowWindow(platform, opts.env ?? process.env)) return false;
  const run2 = opts.run ?? ((cmd, args, o) => shAsync(cmd, args, o));
  const title = opts.title ?? brand().name;
  try {
    if (platform === "darwin") {
      const script = ["on run argv", 'display notification (item 1 of argv) with title (item 2 of argv) sound name "Glass"', "end run"];
      return (await run2("osascript", [...script.flatMap((l) => ["-e", l]), message, title], { timeoutMs: 1e4 })).ok;
    }
    if (platform !== "win32" && (opts.have ?? have)("notify-send")) {
      return (await run2("notify-send", [`--app-name=${title}`, "--expire-time=6000", title, message], { timeoutMs: 1e4 })).ok;
    }
  } catch {
  }
  return false;
}
async function notifyHumanDone(cleared, total, opts = {}) {
  const platform = opts.platform ?? process.platform;
  const e = opts.env ?? process.env;
  if (!canShowWindow(platform, e)) return false;
  const run2 = opts.run ?? ((cmd, args, o) => shAsync(cmd, args, o));
  const lang = opts.lang ?? await humanLang({ platform, env: e, run: run2, ...opts.defaultLocale ? { defaultLocale: opts.defaultLocale } : {} }).catch(() => "en");
  const { lang: _l, defaultLocale: _d, ...rest } = opts;
  return notifyHuman(humanAskText([], lang, opts.title).done(cleared, total), { ...rest, platform, env: e, run: run2 });
}
var HUMAN_ASK_TIMEOUT_MS;
var GRACE_MS;
var isFrench;
var VENDORS;
var SITES_SHOWN;
var MAC_DIALOG;
var WIN_POPUP;
var init_ask = __esm({
  "src/ask.ts"() {
    "use strict";
    init_brand();
    init_mode();
    init_exec2();
    HUMAN_ASK_TIMEOUT_MS = 12e4;
    GRACE_MS = 15e3;
    isFrench = (locale) => /^fr(?:$|[_.@-])/i.test(locale.trim());
    VENDORS = {
      cloudflare: "Cloudflare",
      turnstile: "Cloudflare",
      datadome: "DataDome",
      perimeterx: "PerimeterX",
      akamai: "Akamai",
      imperva: "Imperva",
      arkose: "Arkose"
    };
    SITES_SHOWN = 5;
    MAC_DIALOG = [
      "on run argv",
      // osascript is no app of its own: brought to the front, or the dialog may open behind the window in use.
      "activate",
      "beep",
      "set r to display dialog (item 1 of argv) with title (item 2 of argv) buttons {item 3 of argv, item 4 of argv} default button 2 with icon caution giving up after ((item 5 of argv) as integer)",
      'if gave up of r then return "gave-up"',
      "return button returned of r",
      "end run"
    ];
    WIN_POPUP = "$s = New-Object -ComObject WScript.Shell; [Console]::Out.Write($s.Popup($env:HUMAN_ASK_TEXT, [int]$env:HUMAN_ASK_SECS, $env:HUMAN_ASK_TITLE, 4132))";
  }
});
function isLaunchable(path) {
  try {
    if (!statSync4(path).isFile()) return false;
    if (process.platform !== "win32") accessSync2(path, constants3.X_OK);
    return true;
  } catch {
    return false;
  }
}
function candidates(kind, platform, sys, home) {
  if (platform === "darwin") {
    const app = MAC_APPS[kind];
    return ["/Applications", posix.join(home, "Applications")].map((dir) => posix.join(dir, `${app}.app`, "Contents", "MacOS", app));
  }
  if (platform === "win32") {
    const roots = [sys.ProgramFiles, sys["ProgramFiles(x86)"], sys.LOCALAPPDATA].filter((r) => !!r);
    return roots.map((root) => win32.join(root, WINDOWS_PATHS[kind]));
  }
  const dirs = (sys.PATH ?? "").split(":").filter(Boolean);
  return LINUX_NAMES[kind].flatMap((name) => dirs.map((dir) => posix.join(dir, name)));
}
function kindOf2(path) {
  const name = (path.split(/[\\/]/).pop() ?? "").toLowerCase();
  if (name.includes("brave")) return "brave";
  if (name.includes("edge")) return "edge";
  if (name.includes("chromium")) return "chromium";
  return "chrome";
}
function detectBrowserBinary(opts = {}) {
  const platform = opts.platform ?? process.platform;
  const sys = opts.processEnv ?? process.env;
  const exists = opts.exists ?? isLaunchable;
  const home = opts.home ?? homedir();
  const explicit = opts.env ? opts.env("BROWSER_BIN") : env("BROWSER_BIN");
  if (explicit) {
    const bare32 = !/[\\/]/.test(explicit);
    const win = platform === "win32";
    const names = win && !/\.[a-z0-9]+$/i.test(explicit) ? [explicit, `${explicit}.exe`] : [explicit];
    const options = bare32 ? (sys.PATH ?? (win ? sys.Path : void 0) ?? "").split(win ? ";" : ":").filter(Boolean).flatMap((d) => names.map((n) => (win ? win32 : posix).join(d, n))) : [explicit];
    const found = options.find(exists);
    if (!found) throw new Error(`BROWSER_BIN points at "${explicit}", which is not an executable file`);
    return { kind: kindOf2(found), path: found };
  }
  let only = opts.kind;
  if (!only && !opts.prefer) {
    const asked = (opts.env ? opts.env("BROWSER_KIND") : env("BROWSER_KIND"))?.trim().toLowerCase();
    if (asked && !isBrowserKind(asked)) throw new Error(`${envName("BROWSER_KIND")} is "${asked}", not one of ${ORDER.join(", ")}`);
    if (asked && isBrowserKind(asked)) only = asked;
  }
  const prefer = opts.prefer;
  const kinds = only ? [only] : prefer ? [prefer, ...ORDER.filter((k) => k !== prefer)] : ORDER;
  for (const kind of kinds) {
    const path = candidates(kind, platform, sys, home).find(exists);
    if (path) return { kind, path };
  }
  return null;
}
function ignoresUnpackedExtensions(bin, browserVersion) {
  if (bin.kind !== "chrome" || /for[ _-]?testing|[\\/]chrome-(?:linux|mac|win)[^\\/]*[\\/]/i.test(bin.path)) return false;
  if (browserVersion === void 0) return true;
  const major = /^(?:Headless)?Chrome\/(\d+)\./.exec(browserVersion)?.[1];
  return major !== void 0 && Number(major) >= 137;
}
var ORDER;
var isBrowserKind;
var MAC_APPS;
var LINUX_NAMES;
var WINDOWS_PATHS;
var init_detect = __esm({
  "src/browser/detect.ts"() {
    "use strict";
    init_brand();
    ORDER = ["chrome", "brave", "chromium", "edge"];
    isBrowserKind = (v) => ORDER.includes(v);
    MAC_APPS = {
      chrome: "Google Chrome",
      brave: "Brave Browser",
      chromium: "Chromium",
      edge: "Microsoft Edge"
    };
    LINUX_NAMES = {
      chrome: ["google-chrome", "google-chrome-stable"],
      brave: ["brave-browser"],
      chromium: ["chromium", "chromium-browser"],
      edge: ["microsoft-edge"]
    };
    WINDOWS_PATHS = {
      chrome: "Google\\Chrome\\Application\\chrome.exe",
      brave: "BraveSoftware\\Brave-Browser\\Application\\brave.exe",
      chromium: "Chromium\\Application\\chrome.exe",
      edge: "Microsoft\\Edge\\Application\\msedge.exe"
    };
  }
});
var discovery_exports = {};
__export(discovery_exports, {
  activateTarget: () => activateTarget,
  assertLoopback: () => assertLoopback,
  closeTarget: () => closeTarget,
  dialHost: () => dialHost,
  getVersion: () => getVersion,
  isPortAlive: () => isPortAlive,
  listPages: () => listPages,
  listTargets: () => listTargets,
  loopbackSocketUrl: () => loopbackSocketUrl,
  parseCdpEndpoint: () => parseCdpEndpoint
});
function assertLoopback(host) {
  const bare32 = host.replace(/^\[|\]$/g, "").toLowerCase();
  if (!LOOPBACK.has(bare32)) throw new Error(`refusing non-loopback DevTools host "${host}" (only 127.0.0.1, ::1 and localhost are allowed)`);
  return bare32;
}
function loopbackSocketUrl(wsUrl) {
  let url;
  try {
    url = new URL(wsUrl);
  } catch {
    throw new Error(`invalid DevTools WebSocket URL "${wsUrl}"`);
  }
  if (url.protocol !== "ws:") throw new Error(`refusing DevTools WebSocket URL "${wsUrl}": only ws:// on loopback is dialled`);
  assertLoopback(url.hostname);
  return wsUrl;
}
function parseCdpEndpoint(input) {
  const text = input.trim();
  if (/^\d+$/.test(text)) return { host: "127.0.0.1", port: checkPort(Number(text), input) };
  let url;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `http://${text}`);
  } catch {
    throw new Error(`invalid DevTools endpoint "${input}"`);
  }
  if (!["http:", "https:", "ws:", "wss:"].includes(url.protocol)) throw new Error(`unsupported DevTools endpoint scheme "${url.protocol}" in "${input}"`);
  const host = assertLoopback(url.hostname);
  if (!url.port) throw new Error(`DevTools endpoint "${input}" has no port`);
  const endpoint = { host, port: checkPort(Number(url.port), input) };
  if (url.protocol === "ws:" || url.protocol === "wss:") endpoint.wsUrl = text;
  return endpoint;
}
function checkPort(port, input) {
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error(`invalid port in DevTools endpoint "${input}"`);
  return port;
}
function dialHost(host) {
  const bare32 = assertLoopback(host);
  return bare32 === "localhost" ? "127.0.0.1" : bare32;
}
async function http(method, port, host, path, timeoutMs = REQUEST_TIMEOUT_MS) {
  const { request } = await import("http");
  return new Promise((resolve10, reject) => {
    const req = request({ host: dialHost(host), port, path, method, timeout: timeoutMs }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => resolve10({ status: res.statusCode ?? 0, body: Buffer.concat(chunks).toString("utf8") }));
      res.on("error", reject);
    });
    req.on("timeout", () => req.destroy(new Error(`DevTools request ${method} ${path} timed out after ${timeoutMs} ms`)));
    req.on("error", reject);
    req.end();
  });
}
async function json(method, port, host, path) {
  const { status, body } = await http(method, port, host, path);
  if (status < 200 || status >= 300) throw new Error(`DevTools ${method} ${path} answered HTTP ${status}`);
  try {
    return JSON.parse(body);
  } catch {
    throw new Error(`DevTools ${path} did not return valid JSON`);
  }
}
function getVersion(port, host = "127.0.0.1") {
  return json("GET", port, host, "/json/version");
}
function listTargets(port, host = "127.0.0.1") {
  return json("GET", port, host, "/json/list");
}
async function listPages(port, host = "127.0.0.1") {
  return (await listTargets(port, host)).filter((t) => t.type === "page");
}
async function command(port, host, path) {
  const { status, body } = await http("GET", port, host, path);
  if (status < 200 || status >= 300) throw new Error(`DevTools GET ${path} answered HTTP ${status}`);
  return body;
}
async function closeTarget(port, id, host = "127.0.0.1") {
  await command(port, host, `/json/close/${encodeURIComponent(id)}`);
}
async function activateTarget(port, id, host = "127.0.0.1") {
  await command(port, host, `/json/activate/${encodeURIComponent(id)}`);
}
async function isPortAlive(port, host = "127.0.0.1") {
  try {
    const { status } = await http("GET", port, host, "/json/version", ALIVE_TIMEOUT_MS);
    return status === 200;
  } catch {
    return false;
  }
}
var REQUEST_TIMEOUT_MS;
var ALIVE_TIMEOUT_MS;
var LOOPBACK;
var init_discovery = __esm({
  "src/browser/discovery.ts"() {
    "use strict";
    REQUEST_TIMEOUT_MS = 3e3;
    ALIVE_TIMEOUT_MS = 1e3;
    LOOPBACK = /* @__PURE__ */ new Set(["127.0.0.1", "::1", "localhost"]);
  }
});
function browserHome() {
  return env("BROWSER_DIR") ?? brand().browserDir ?? join10(homedir2(), `.${brand().name}`, "browser");
}
function checkName(name) {
  if (!PROFILE_NAME.test(name) || name === "." || name === "..") {
    throw new UsageError(`invalid profile name ${JSON.stringify(name)} (1-64 of letters, digits, ".", "_", "-")`);
  }
}
function profileDir(name = "default") {
  checkName(name);
  return join10(browserHome(), "profiles", name);
}
function profileKindFile(name = "default") {
  return join10(profileDir(name), `.${brand().name}-kind`);
}
function readProfileKind(name = "default") {
  try {
    const kind = readFileSync9(profileKindFile(name), "utf8").trim();
    return isBrowserKind(kind) ? kind : void 0;
  } catch {
    return void 0;
  }
}
function writeProfileKind(name, kind) {
  ensurePrivateDir(profileDir(name));
  writeFileSync8(profileKindFile(name), `${kind}
`, { mode: 384 });
}
function profileKeychainFile(name = "default") {
  return join10(profileDir(name), `.${brand().name}-keychain`);
}
function hasSystemKeyring(platform = process.platform, home = homedir2(), environment = process.env) {
  if (platform === "darwin") return MAC_KEYCHAINS.some((parts) => existsSync7(join10(home, ...parts)));
  if (platform !== "linux") return true;
  if (environment.DBUS_SESSION_BUS_ADDRESS) return true;
  return !!environment.XDG_RUNTIME_DIR && existsSync7(join10(environment.XDG_RUNTIME_DIR, "bus"));
}
function keyringArgs(name, platform, hasKeyring, home = homedir2()) {
  if (platform === "linux") return hasKeyring ? [] : ["--password-store=basic"];
  if (platform !== "darwin") return [];
  const file = profileKeychainFile(name);
  const flag = ["--use-mock-keychain"];
  if (existsSync7(file)) return flag;
  if (hasKeyring) return [];
  const dir = profileDir(name);
  if (existsSync7(join10(dir, "Local State")) && !realish(dir).startsWith(realish(home) + sep)) {
    throw new UsageError(
      `the profile "${name}" (${dir}) holds logins encrypted with a macOS keychain, and HOME=${home} has none: run with the HOME it was made in, or use another profile (\`--profile\`)`
    );
  }
  writeFileSync8(file, "mock\n", { mode: 384 });
  return flag;
}
function ensurePrivateDir(path) {
  try {
    mkdirSync5(path, { recursive: true, mode: 448 });
  } catch (e) {
    if (e.code !== "EEXIST") throw e;
  }
  const st = lstatSync4(path);
  if (st.isSymbolicLink()) throw new Error(`${path} is a symbolic link`);
  if (!st.isDirectory()) throw new Error(`${path} is not a directory`);
  if (typeof process.getuid === "function" && st.uid !== process.getuid()) {
    throw new Error(`${path} belongs to another user`);
  }
  if (process.platform === "win32") return;
  if (st.mode & 18) throw new Error(`${path} is writable by other users`);
  if (st.mode & 63) chmodSync2(path, 448);
}
function realish(path) {
  const p = resolve4(path);
  try {
    return realpathSync(p);
  } catch {
    const parent = resolve4(p, "..");
    return parent === p ? p : join10(realish(parent), basename5(p));
  }
}
var PROFILE_NAME;
var MAC_KEYCHAINS;
var init_profile = __esm({
  "src/browser/profile.ts"() {
    "use strict";
    init_brand();
    init_cli_kit();
    init_detect();
    PROFILE_NAME = /^[A-Za-z0-9._-]{1,64}$/;
    MAC_KEYCHAINS = [
      ["Library", "Keychains", "login.keychain-db"],
      ["Library", "Keychains", "login.keychain"],
      ["Library", "Preferences", "com.apple.security.plist"]
    ];
  }
});
function checkTargetId(id) {
  if (!/^[A-Za-z0-9_-][A-Za-z0-9_.-]*$/.test(id)) throw new Error(`invalid target id: ${JSON.stringify(id)}`);
  return id;
}
function readJson2(path) {
  try {
    return JSON.parse(readFileSync10(path, "utf8"));
  } catch {
    return null;
  }
}
function writeJson(dir, name, value) {
  ensurePrivateDir(dir);
  writeFileAtomic(join11(dir, name), `${JSON.stringify(value)}
`, FILE_MODE);
}
function readSession(o) {
  const v = readJson2(join11(homeOf(o), "session.json"));
  if (!isObj(v) || v.version !== 1 || typeof v.port !== "number" || typeof v.targetId !== "string") return null;
  return v;
}
function writeSession(s, o) {
  if (isNoWrite()) return;
  writeJson(homeOf(o), "session.json", s);
}
function clearSession(o) {
  if (isNoWrite()) return;
  rmSync5(join11(homeOf(o), "session.json"), { force: true });
}
function clearRefs(targetId, o) {
  const id = targetId === void 0 ? void 0 : checkTargetId(targetId);
  if (isNoWrite()) return;
  const dir = join11(homeOf(o), "refs");
  rmSync5(id === void 0 ? dir : join11(dir, `${id}.json`), { recursive: true, force: true });
}
function clearNetwork(targetId, o) {
  const path = targetId === void 0 ? join11(homeOf(o), "network") : networkFile(targetId, o);
  if (isNoWrite()) return;
  rmSync5(path, { recursive: true, force: true });
}
function pidAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return e.code === "EPERM";
  }
}
function readOrNull(path) {
  try {
    return readFileSync10(path, "utf8");
  } catch {
    return null;
  }
}
function judgeLock(path, staleMs, now) {
  const raw = readOrNull(path);
  return { reason: staleReason(path, raw, staleMs, now), raw };
}
function staleReason(path, raw, staleMs, now) {
  let at;
  let pid;
  try {
    const held = JSON.parse(raw ?? "");
    pid = held.pid;
    at = typeof held.at === "number" ? held.at : Number.NaN;
  } catch {
    at = Number.NaN;
  }
  if (Number.isNaN(at)) {
    try {
      at = statSync6(path).mtimeMs;
    } catch {
      return "gone";
    }
  }
  if (now - at > staleMs) return "old";
  if (typeof pid === "number" && !pidAlive(pid)) return "dead";
  return null;
}
function moveAsideStale(path, judged, token) {
  const aside = `${path}.${token}.stale`;
  try {
    renameSync3(path, aside);
  } catch (e) {
    if (e.code === "ENOENT") return;
    throw e;
  }
  try {
    if (readOrNull(aside) === judged) return;
    try {
      linkSync2(aside, path);
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
    }
  } finally {
    rmSync5(aside, { force: true });
  }
}
function holds(path, token) {
  try {
    const held = JSON.parse(readFileSync10(path, "utf8"));
    return held.pid === process.pid && held.token === token;
  } catch {
    return false;
  }
}
async function withBrowserLock(fn, opts = {}) {
  if (isNoWrite()) return fn();
  const { staleMs = 3e4, waitMs = 1e4, pollMs = 50 } = opts;
  const { now, sleep: sleep2 } = opts.deps ?? realDeps;
  const dir = homeOf(opts);
  ensurePrivateDir(dir);
  const path = join11(dir, "lock");
  const token = randomUUID2();
  const stamp = () => JSON.stringify({ pid: process.pid, at: now(), token });
  const deadline = now() + waitMs;
  for (; ; ) {
    try {
      const fd = openSync(path, "wx", FILE_MODE);
      try {
        writeSync(fd, stamp());
      } finally {
        closeSync(fd);
      }
      break;
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
    }
    const judged = judgeLock(path, staleMs, now());
    if (judged.reason) {
      moveAsideStale(path, judged.raw, token);
      continue;
    }
    if (now() >= deadline) throw new Error(`browser busy: another webindex command holds ${path} (waited ${waitMs} ms)`);
    await sleep2(pollMs);
  }
  const beat = setInterval(
    () => {
      if (!holds(path, token)) return;
      try {
        writeFileAtomic(path, stamp(), FILE_MODE);
      } catch {
      }
    },
    Math.max(1e3, staleMs / 3)
  );
  beat.unref?.();
  try {
    return await fn();
  } finally {
    clearInterval(beat);
    try {
      if (holds(path, token)) unlinkSync2(path);
    } catch {
    }
  }
}
var FILE_MODE;
var homeOf;
var isObj;
var networkFile;
var realDeps;
var init_state = __esm({
  "src/browser/state.ts"() {
    "use strict";
    init_no_write();
    init_profile();
    FILE_MODE = 384;
    homeOf = (o) => o?.home ?? browserHome();
    isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
    networkFile = (targetId, o) => join11(homeOf(o), "network", `${checkTargetId(targetId)}.jsonl`);
    realDeps = {
      now: () => Date.now(),
      sleep: (ms) => new Promise((r) => setTimeout(r, ms))
    };
  }
});
function defaultBrowserDeps() {
  return {
    spawn: (cmd, args, opts) => nodeSpawn(cmd, args, opts),
    fs: { readFile, writeFile, rename, mkdir, rm, stat, open },
    now: () => Date.now(),
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
    connectCdp: (wsUrl) => CdpClient.connect(wsUrl),
    discovery: discovery_exports,
    detectBrowser: (kind) => detectBrowserBinary(kind ? { kind } : {}),
    kill: (pid, signal) => void process.kill(pid, signal),
    alive: pidAlive,
    env: (name) => env(name),
    platform: process.platform,
    hasKeyring: () => hasSystemKeyring(),
    askHuman: (pages) => askHuman(pages),
    notifyHuman: (cleared, total) => notifyHumanDone(cleared, total)
  };
}
function browserDeps(own) {
  return { ...defaultBrowserDeps(), ...own };
}
var init_deps = __esm({
  "src/browser/deps.ts"() {
    "use strict";
    init_ask();
    init_brand();
    init_cdp();
    init_detect();
    init_discovery();
    init_profile();
    init_state();
  }
});
function extensionDirs(raw) {
  const name = envName("BROWSER_EXTENSIONS");
  return (raw ?? "").split(",").map((s) => s.trim()).filter(Boolean).map((dir) => {
    if (!isAbsolute2(dir)) throw new UsageError(`${name} takes absolute paths, not ${JSON.stringify(dir)}`);
    let isDir = false;
    try {
      isDir = statSync7(dir).isDirectory();
    } catch {
    }
    if (!isDir) throw new UsageError(`${name}: no such directory: ${dir}`);
    if (!existsSync9(join12(dir, "manifest.json"))) {
      throw new UsageError(`${name}: ${dir} has no manifest.json \u2014 name the unpacked extension's own folder, the one that holds manifest.json`);
    }
    return dir;
  });
}
function extensionArgs(dirs) {
  if (dirs.length === 0) return [];
  const list = dirs.join(",");
  return [`--load-extension=${list}`, `--disable-extensions-except=${list}`];
}
var unpackedIgnoredNote;
var init_extensions = __esm({
  "src/browser/extensions.ts"() {
    "use strict";
    init_brand();
    init_cli_kit();
    unpackedIgnoredNote = () => `Google Chrome \u2265 137 ignores unpacked extensions \u2014 use Brave (built-in ad/tracker blocking: ${envName("BROWSER_KIND")}=brave), Chromium or Chrome for Testing`;
  }
});
async function resolveEndpoint(opts = {}) {
  const deps = browserDeps(opts.deps);
  const profile = opts.profile ?? "default";
  const headless = opts.headless ?? false;
  if (opts.cdp !== void 0) {
    let host;
    let port;
    try {
      const ep = parseCdpEndpoint(String(opts.cdp));
      host = dialHost(ep.host);
      port = ep.port;
    } catch (e) {
      throw new UsageError(e.message);
    }
    if (!await deps.discovery.isPortAlive(port, host)) throw new Error(`nothing answers DevTools on ${host}:${port}`);
    return { host, port, launchedByUs: false, profile, headless };
  }
  const saved = readSession();
  const usable = saved && (saved.launchedByUs ? opts.profile === void 0 || saved.profile === opts.profile : opts.profile === void 0 && !opts.ownOnly);
  if (saved && usable) {
    const host = saved.host ?? "127.0.0.1";
    const same = saved.wsBrowserUrl ? await isSameBrowser(deps, saved.port, host, saved.wsBrowserUrl) : !saved.launchedByUs && await deps.discovery.isPortAlive(saved.port, host);
    if (same) {
      return {
        host,
        port: saved.port,
        launchedByUs: saved.launchedByUs,
        ...saved.pid !== void 0 ? { pid: saved.pid } : {},
        profile: saved.profile,
        headless: saved.headless
      };
    }
    clearSession();
  }
  return launch(deps, opts.binary, profile, headless, opts.kind, opts.quiet === true);
}
function readWindowSize(deps) {
  const m = /^\s*(\d{3,4})\s*[x,]\s*(\d{3,4})\s*$/i.exec(deps.env("BROWSER_WINDOW") ?? "");
  const clamp = (n) => Math.min(4e3, Math.max(200, n));
  return m ? { width: clamp(Number(m[1])), height: clamp(Number(m[2])) } : { width: 800, height: 600 };
}
function wantedKind(deps, kind, profile) {
  if (kind) return kind;
  const asked = deps.env("BROWSER_KIND")?.trim().toLowerCase();
  if (asked && !isBrowserKind(asked)) throw new UsageError(`${envName("BROWSER_KIND")} is "${asked}", not one of chrome, brave, chromium, edge`);
  return asked && isBrowserKind(asked) ? asked : readProfileKind(profile);
}
async function launch(deps, binary, profile, headless, kind, quiet) {
  const wanted = binary ? void 0 : wantedKind(deps, kind, profile);
  const found = binary ? { kind: kindOf2(binary), path: binary } : deps.detectBrowser(wanted);
  if (!found && wanted) throw new UsageError(`no ${wanted} found: install it, or name its executable with ${envName("BROWSER_BIN")}`);
  if (!found) {
    throw new Error(`no Chrome, Brave, Chromium or Edge found: install one, or set ${envName("BROWSER_BIN")} to the browser's executable`);
  }
  const bin = found.path;
  const dir = profileDir(profile);
  ensurePrivateDir(browserHome());
  ensurePrivateDir(join13(browserHome(), "profiles"));
  ensurePrivateDir(dir);
  const portFile = join13(dir, "DevToolsActivePort");
  const running = await readActivePort(deps, portFile);
  if (running && await isSameBrowser(deps, running.port, "127.0.0.1", running.path)) {
    return { host: "127.0.0.1", port: running.port, launchedByUs: true, profile, headless };
  }
  const owner = readProfileKind(profile);
  if (owner && owner !== found.kind) {
    const named2 = binary !== void 0 || !!deps.env("BROWSER_BIN");
    const hint = named2 ? `; ${envName("BROWSER_BIN")} names a ${found.kind} binary` : `, or ${owner} (\`--browser-kind ${owner}\`)`;
    throw new UsageError(
      `the profile "${profile}" belongs to ${owner} (its logins are encrypted for that browser), not ${found.kind}: use a profile of its own (\`--profile ${found.kind}\`)${hint}`
    );
  }
  const extensions = extensionDirs(deps.env("BROWSER_EXTENSIONS"));
  const dropped = extensions.length > 0 && ignoresUnpackedExtensions(found);
  await deps.fs.rm(portFile, { force: true });
  const args = [
    "--remote-debugging-port=0",
    `--user-data-dir=${dir}`,
    "--no-first-run",
    "--no-default-browser-check",
    ...keyringArgs(profile, deps.platform, deps.hasKeyring()),
    ...dropped ? [] : extensionArgs(extensions)
  ];
  if (headless) args.push("--headless=new", "about:blank");
  else if (quiet && deps.platform === "darwin") args.push(...KEEP_RENDERING, "--no-startup-window");
  else if (quiet) {
    const { width, height } = readWindowSize(deps);
    args.push(...KEEP_RENDERING, `--window-size=${width},${height}`, "about:blank");
  } else args.push(...KEEP_RENDERING, "about:blank");
  const child = deps.spawn(bin, args, { detached: true, stdio: "ignore" });
  let failure2;
  child.on("exit", (code, signal) => {
    const how = code !== null ? `code ${code}` : `signal ${signal}`;
    const hint = code === 0 ? `; is a browser already running on the profile ${dir}?` : "";
    failure2 = `the browser exited before exposing a DevTools port (${how}${hint})`;
  });
  child.on("error", (err) => {
    failure2 = `could not start ${bin}: ${err.message}`;
  });
  child.unref();
  const deadline = deps.now() + STARTUP_TIMEOUT_MS;
  for (; ; ) {
    const active2 = await readActivePort(deps, portFile);
    if (active2 && await isSameBrowser(deps, active2.port, "127.0.0.1", active2.path)) {
      const port = active2.port;
      if (!owner) {
        try {
          writeProfileKind(profile, found.kind);
        } catch {
        }
      }
      const notes = dropped ? [unpackedIgnoredNote()] : [];
      return {
        host: "127.0.0.1",
        port,
        launchedByUs: true,
        spawned: true,
        ...child.pid !== void 0 ? { pid: child.pid } : {},
        profile,
        headless,
        ...notes.length ? { notes } : {}
      };
    }
    if (failure2) throw new Error(failure2);
    if (deps.now() >= deadline) {
      child.kill("SIGTERM");
      throw new Error(`${bin} did not expose a DevTools port within ${STARTUP_TIMEOUT_MS / 1e3} s (no usable ${portFile})`);
    }
    await deps.sleep(POLL_MS);
  }
}
async function readActivePort(deps, file) {
  let text;
  try {
    text = await deps.fs.readFile(file, "utf8");
  } catch {
    return void 0;
  }
  const [first = "", second = ""] = text.split("\n");
  const port = Number(first.trim());
  const path = second.trim();
  if (!Number.isInteger(port) || port < 1 || port > 65535 || !path) return void 0;
  return { port, path };
}
function socketPath(urlOrPath) {
  try {
    return new URL(urlOrPath).pathname;
  } catch {
    return urlOrPath;
  }
}
async function isSameBrowser(deps, port, host, wsBrowserUrl) {
  try {
    const { webSocketDebuggerUrl } = await deps.discovery.getVersion(port, host);
    return socketPath(webSocketDebuggerUrl) === socketPath(wsBrowserUrl);
  } catch {
    return false;
  }
}
var STARTUP_TIMEOUT_MS;
var POLL_MS;
var KEEP_RENDERING;
var init_launch = __esm({
  "src/browser/launch.ts"() {
    "use strict";
    init_brand();
    init_cli_kit();
    init_deps();
    init_detect();
    init_discovery();
    init_extensions();
    init_profile();
    init_state();
    STARTUP_TIMEOUT_MS = 2e4;
    POLL_MS = 100;
    KEEP_RENDERING = ["--disable-backgrounding-occluded-windows", "--disable-renderer-backgrounding", "--disable-background-timer-throttling"];
  }
});
function cleanTabs(v) {
  const out = {};
  if (typeof v !== "object" || v === null) return out;
  for (const [id, targetId] of Object.entries(v)) if (TAB_ID.test(id) && typeof targetId === "string") out[id] = targetId;
  return out;
}
function syncTabs(map, pages) {
  const live = new Set(pages.map((p) => p.id));
  let high = 0;
  const out = {};
  const kept = /* @__PURE__ */ new Set();
  for (const [id, targetId] of Object.entries(map)) {
    high = Math.max(high, tabNumber(id));
    if (live.has(targetId) && !kept.has(targetId)) {
      out[id] = targetId;
      kept.add(targetId);
    }
  }
  const unseen = pages.map((p) => p.id).filter((id) => !kept.has(id));
  for (const id of unseen.sort()) out[`t${++high}`] = id;
  return out;
}
function pick(tabs, id) {
  const tab = tabs.find((t) => t.id === id || t.targetId === id);
  if (!tab) throw new Error(`no tab ${id}: list the tabs to see their ids`);
  return tab;
}
function tabList(map, pages, current2) {
  const byId = new Map(pages.map((p) => [p.id, p]));
  return Object.entries(map).sort(([a], [b]) => tabNumber(a) - tabNumber(b)).map(([id, targetId]) => {
    const p = byId.get(targetId);
    return { id, targetId, url: p?.url ?? "", title: p?.title ?? "", active: targetId === current2 };
  });
}
function assertOpenableUrl(url) {
  const u = url.trim();
  let ok = /^about:blank$/i.test(u) || u.startsWith("#");
  if (!ok) {
    try {
      ok = /^https?:$/.test(new URL(u).protocol);
    } catch {
    }
  }
  if (!ok) throw new UsageError(`only http(s) URLs (and about:blank) can be opened \u2014 use \`${brand().cli} extract <path>\` for local files`);
  assertOnline(u);
}
function assertOnline(url) {
  const offline = offlineRefusal(url);
  if (offline) throw new UsageError(offline);
}
async function createTarget(cdp, opts = {}) {
  const params = { url: "about:blank", ...opts.background ? { background: true } : {}, ...opts.window ? { newWindow: true, ...opts.window } : {} };
  const { targetId } = await cdp.send("Target.createTarget", params);
  return targetId;
}
function screenArea(v) {
  const a = v;
  const ok = (n) => typeof n === "number" && Number.isFinite(n);
  return a && ok(a.left) && ok(a.top) && ok(a.width) && ok(a.height) && a.width > 0 && a.height > 0 ? a : void 0;
}
async function windowOf(cdp, targetId) {
  const got = await cdp.send("Browser.getWindowForTarget", { targetId }).catch(() => void 0);
  return typeof got?.windowId === "number" && got.bounds ? { windowId: got.windowId, bounds: got.bounds } : void 0;
}
async function setBounds(cdp, windowId, bounds) {
  await cdp.send("Browser.setWindowBounds", { windowId, bounds: { windowState: "normal" } });
  await cdp.send("Browser.setWindowBounds", { windowId, bounds });
}
async function tuckAway(cdp, targetId, size) {
  try {
    const win = await windowOf(cdp, targetId);
    if (!win) return;
    const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
    let area;
    try {
      const got = await cdp.session(sessionId).send("Runtime.evaluate", { expression: SCREEN_AREA, returnByValue: true }, { timeoutMs: STATUS_TIMEOUT_MS });
      area = screenArea(got.result?.value);
    } finally {
      await cdp.send("Target.detachFromTarget", { sessionId }).catch(() => {
      });
    }
    if (!area) return;
    const width = Math.min(size.width, area.width);
    const height = Math.min(size.height, area.height);
    await setBounds(cdp, win.windowId, { left: area.left + area.width - width, top: area.top + area.height - height, width, height });
  } catch {
  }
}
async function attachPage(cdp, targetId) {
  const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
  const page = cdp.session(sessionId);
  const o = { timeoutMs: ATTACH_TIMEOUT_MS };
  try {
    await Promise.all([
      page.send("Page.enable", void 0, o),
      page.send("Runtime.enable", void 0, o),
      page.send("DOM.enable", void 0, o),
      page.send("Page.setLifecycleEventsEnabled", { enabled: true }, o)
    ]);
  } catch (e) {
    if (e instanceof CdpError || cdp.closed) throw e;
    throw new Error(
      `the tab does not answer; most likely a JavaScript dialog the page opened between commands \u2014 answer it in the window, or \`${brand().cli} browser close\``
    );
  }
  return sessionId;
}
async function closeLaunched(cdp, pid, deps) {
  try {
    await cdp.send("Browser.close", void 0, { timeoutMs: BROWSER_CLOSE_TIMEOUT_MS });
  } catch {
    if (cdp.closed || pid === void 0) return;
    try {
      deps.kill(pid, "SIGTERM");
    } catch {
    }
  }
}
function forget(targetIds, all) {
  clearSession();
  if (all) {
    clearRefs();
    clearNetwork();
    return;
  }
  for (const id of new Set(targetIds)) {
    clearRefs(id);
    clearNetwork(id);
  }
}
async function openBrowserSession(opts = {}) {
  if (opts.url !== void 0) assertOpenableUrl(opts.url);
  const deps = browserDeps(opts.deps);
  const endpoint = await resolveEndpoint({ ...opts, deps, quiet: opts.quiet ?? opts.scratch === true });
  const saved = readSession();
  const same = saved !== null && saved.port === endpoint.port && (saved.host ?? "127.0.0.1") === endpoint.host ? saved : null;
  const { webSocketDebuggerUrl } = await deps.discovery.getVersion(endpoint.port, endpoint.host);
  const cdp = await deps.connectCdp(loopbackSocketUrl(webSocketDebuggerUrl));
  let created;
  try {
    const pages = await deps.discovery.listPages(endpoint.port, endpoint.host);
    let targetId;
    if (opts.scratch && !endpoint.headless) {
      const size = readWindowSize(deps);
      let holder = pages[0]?.id;
      const fresh = holder === void 0 && endpoint.launchedByUs;
      if (fresh) holder = await createTarget(cdp, { background: true, window: size });
      if (holder !== void 0 && (fresh || endpoint.spawned)) await tuckAway(cdp, holder, size);
      targetId = created = await createTarget(cdp, { background: true });
    } else if (opts.newTab || opts.scratch) targetId = created = await createTarget(cdp);
    else if (same && pages.some((p) => p.id === same.targetId)) targetId = same.targetId;
    else targetId = pages[0]?.id ?? await createTarget(cdp);
    const sessionId = await attachPage(cdp, targetId);
    const session = new BrowserSession(cdp, endpoint, webSocketDebuggerUrl, deps, targetId, sessionId, cleanTabs(same?.tabs), opts.scratch);
    if (!opts.scratch) await session.listTabs();
    if (opts.url !== void 0) await session.navigate(opts.url);
    return session;
  } catch (e) {
    if (created !== void 0) await deps.discovery.closeTarget(endpoint.port, created, endpoint.host).catch(() => {
    });
    await cdp.close();
    throw e;
  }
}
var NAVIGATION_TIMEOUT_MS;
var BROWSER_CLOSE_TIMEOUT_MS;
var STATUS_TIMEOUT_MS;
var ATTACH_TIMEOUT_MS;
var TAB_ID;
var HUMAN_WINDOW;
var LIFECYCLE;
var NavigationTimeoutError;
var committedIn;
var stillLoading;
var tabNumber;
var SCREEN_AREA;
var BrowserSession;
var init_session = __esm({
  "src/browser/session.ts"() {
    "use strict";
    init_brand();
    init_cache_mode();
    init_cli_kit();
    init_cdp();
    init_deps();
    init_discovery();
    init_launch();
    init_profile();
    init_state();
    NAVIGATION_TIMEOUT_MS = 3e4;
    BROWSER_CLOSE_TIMEOUT_MS = 5e3;
    STATUS_TIMEOUT_MS = 2e3;
    ATTACH_TIMEOUT_MS = 5e3;
    TAB_ID = /^t([1-9]\d*)$/;
    HUMAN_WINDOW = { width: 1100, height: 860 };
    LIFECYCLE = { load: "load", domcontentloaded: "DOMContentLoaded" };
    NavigationTimeoutError = class extends Error {
    };
    committedIn = (frameId, isNew) => (e) => e.frameId === frameId && isNew(e.loaderId) && (e.kind === "commit" || e.kind === "lifecycle" && e.name !== "init");
    stillLoading = (timeoutMs) => `still loading after ${timeoutMs} ms \u2014 take a snapshot or \`${brand().cli} browser wait --load\``;
    tabNumber = (id) => Number(TAB_ID.exec(id)?.[1] ?? 0);
    SCREEN_AREA = "({ left: screen.availLeft, top: screen.availTop, width: screen.availWidth, height: screen.availHeight })";
    BrowserSession = class {
      /** @internal use openBrowserSession */
      constructor(cdp, endpoint, wsBrowserUrl, deps, targetId, sessionId, tabs, scratch = false) {
        this.cdp = cdp;
        this.endpoint = endpoint;
        this.wsBrowserUrl = wsBrowserUrl;
        this.deps = deps;
        this.scratch = scratch;
        this.current = { targetId, sessionId, page: cdp.session(sessionId) };
        this.tabs = tabs;
      }
      cdp;
      endpoint;
      wsBrowserUrl;
      deps;
      scratch;
      tabs;
      current;
      /** Targets closed by this session that /json/list may still report for a moment. */
      closed = /* @__PURE__ */ new Set();
      /** Dialog listeners, each bound to the current tab's session and moved with it. */
      dialogListeners = /* @__PURE__ */ new Map();
      ended = false;
      get port() {
        return this.endpoint.port;
      }
      get host() {
        return this.endpoint.host;
      }
      get launchedByUs() {
        return this.endpoint.launchedByUs;
      }
      /** Whether opening this session started the browser (not a reuse of one already running). */
      get spawned() {
        return this.endpoint.spawned === true;
      }
      /** The browser-level socket URL: its path names this run of the browser and no other. */
      get browserSocket() {
        return this.wsBrowserUrl;
      }
      get pid() {
        return this.endpoint.pid;
      }
      get profile() {
        return this.endpoint.profile;
      }
      get headless() {
        return this.endpoint.headless;
      }
      /**
       * Bring this session's tab to the front for a person: its window at a size
       * one can work in (the reads keep it small, in a corner), the tab shown, the
       * browser activated. Resolves with what puts the window back as it was. Best
       * effort, all of it: a window that cannot be resized is still brought up.
       */
      async showToHuman() {
        let restore = async () => {
        };
        const win = await windowOf(this.cdp, this.targetId);
        if (win) {
          try {
            const got = await this.page.send(
              "Runtime.evaluate",
              { expression: SCREEN_AREA, returnByValue: true },
              { timeoutMs: STATUS_TIMEOUT_MS }
            );
            const area = screenArea(got.result?.value);
            const { width = 0, height = 0 } = win.bounds;
            if (area && (width < HUMAN_WINDOW.width || height < HUMAN_WINDOW.height)) {
              const w = Math.min(Math.max(width, HUMAN_WINDOW.width), area.width);
              const h = Math.min(Math.max(height, HUMAN_WINDOW.height), area.height);
              await setBounds(this.cdp, win.windowId, {
                left: area.left + Math.round((area.width - w) / 2),
                top: area.top + Math.round((area.height - h) / 2),
                width: w,
                height: h
              });
              const { windowState, ...was } = win.bounds;
              restore = async () => {
                await setBounds(this.cdp, win.windowId, was).catch(() => {
                });
                if (windowState && windowState !== "normal")
                  await this.cdp.send("Browser.setWindowBounds", { windowId: win.windowId, bounds: { windowState } }).catch(() => {
                  });
              };
            }
          } catch {
          }
        }
        await this.deps.discovery.activateTarget(this.port, this.targetId, this.host).catch(() => {
        });
        return restore;
      }
      /** What the launch had to say (extensions the browser will not load), once: the next call gets nothing. */
      takeNotes() {
        const notes = this.endpoint.notes ?? [];
        this.endpoint.notes = void 0;
        return notes;
      }
      get targetId() {
        return this.current.targetId;
      }
      get sessionId() {
        return this.current.sessionId;
      }
      /** The current tab's flat session. It changes with selectTab/newTab/closeTab: read it, do not keep it. */
      get page() {
        return this.current.page;
      }
      /** Write session.json (port, ownership, current tab, tab ids). A no-op once shut down, and for a scratch tab. */
      save() {
        if (this.ended || this.scratch) return;
        const { host, port, pid, launchedByUs, profile, headless } = this.endpoint;
        writeSession({
          version: 1,
          ...host !== "127.0.0.1" ? { host } : {},
          port,
          wsBrowserUrl: this.wsBrowserUrl,
          ...pid !== void 0 ? { pid } : {},
          launchedByUs,
          profile,
          headless,
          targetId: this.targetId,
          tabs: this.tabs,
          updatedAt: this.deps.now()
        });
      }
      // --- page --------------------------------------------------------------------
      async frame() {
        const { frameTree } = await this.page.send("Page.getFrameTree");
        return frameTree.frame;
      }
      async currentUrl() {
        const f = await this.frame();
        return f.url + (f.urlFragment ?? "");
      }
      async loaderId() {
        return (await this.frame()).loaderId;
      }
      async title() {
        const { targetInfo } = await this.cdp.send("Target.getTargetInfo", { targetId: this.targetId });
        return targetInfo.title ?? "";
      }
      /** The document's HTTP status from the Navigation Timing entry; undefined when the page does not say. */
      async responseStatus() {
        try {
          const r = await this.page.send(
            "Runtime.evaluate",
            { expression: "performance.getEntriesByType('navigation')[0]?.responseStatus", returnByValue: true },
            { timeoutMs: STATUS_TIMEOUT_MS }
          );
          const v = r.result?.value;
          return typeof v === "number" && v > 0 ? v : void 0;
        } catch {
          return void 0;
        }
      }
      async loaded() {
        const f = await this.frame();
        const status = await this.responseStatus();
        return { url: f.url + (f.urlFragment ?? ""), loaderId: f.loaderId, ...status !== void 0 ? { status } : {} };
      }
      /**
       * Start recording navigation events BEFORE the command that causes them: the
       * browser may report the new document's lifecycle before it answers the
       * command itself, and an event listened for too late never comes again.
       */
      watch() {
        const page = this.page;
        const seen = [];
        let wake;
        let closed = false;
        let gone = false;
        let leaving = false;
        let cancelled = false;
        const push = (e) => {
          seen.push(e);
          wake?.();
        };
        const handlers = [
          ["Page.lifecycleEvent", (p) => push({ kind: "lifecycle", frameId: p.frameId, loaderId: p.loaderId, name: p.name })],
          ["Page.navigatedWithinDocument", (p) => push({ kind: "same-document", frameId: p.frameId })],
          // A page restored from the back/forward cache fires no lifecycle event. Any other is a new
          // document committing: in the main frame, what a navigation that has not loaded yet has got to.
          [
            "Page.frameNavigated",
            (p) => {
              if (p.type === "BackForwardCacheRestore") push({ kind: "bfcache", frameId: p.frame?.id, loaderId: p.frame?.loaderId });
              else if (p.frame && !p.frame.parentId) push({ kind: "commit", frameId: p.frame.id, loaderId: p.frame.loaderId });
            }
          ],
          ["Page.javascriptDialogOpening", (p) => leaving = p?.type === "beforeunload"],
          [
            "Page.javascriptDialogClosed",
            (p) => {
              if (leaving && p?.result === false) {
                cancelled = true;
                wake?.();
              }
              leaving = false;
            }
          ]
        ];
        for (const [method, h] of handlers) page.on(method, h);
        const offClose = this.cdp.onClose(() => {
          closed = true;
          wake?.();
        });
        const onDetached = (p) => {
          if (p?.sessionId !== page.sessionId) return;
          gone = true;
          wake?.();
        };
        this.cdp.on("Target.detachedFromTarget", onDetached);
        return {
          stop: () => {
            this.cdp.off("Target.detachedFromTarget", onDetached);
            for (const [method, h] of handlers) page.off(method, h);
            offClose();
          },
          /** Whether such an event has come, whatever was waited for. */
          saw: (match) => seen.some(match),
          until: (match, timeoutMs, what, cancelledWhat) => new Promise((resolve10, reject) => {
            const timer = setTimeout(() => {
              wake = void 0;
              reject(new NavigationTimeoutError(`${what} within ${timeoutMs} ms`));
            }, timeoutMs);
            wake = () => {
              const hit = seen.find(match);
              if (hit) resolve10(hit);
              else if (cancelled) reject(new Error(`${cancelledWhat} was cancelled: the page asked to confirm leaving it (beforeunload), and that was declined`));
              else if (closed) reject(new Error("the browser connection closed while waiting for the page to load"));
              else if (gone) reject(new CdpError("Page.navigate", SESSION_GONE, "the tab went away while the page was loading"));
              else return;
              clearTimeout(timer);
              wake = void 0;
            };
            wake();
          })
        };
      }
      /**
       * Load `url` in the current tab and wait for the new document's `load` (or
       * `DOMContentLoaded`, or nothing). The tab's refs are cleared: they named
       * nodes of the document that is going away. A navigation the browser refuses
       * (`errorText`: DNS failure, refused connection…) rejects, and so does one
       * that did not even commit in time. One that committed but has not loaded
       * (a cold server, a render-blocking script that holds even DOMContentLoaded)
       * is the page now, still loading: it resolves, with a `note`.
       */
      async navigate(given, opts = {}) {
        assertOpenableUrl(given);
        const url = given.trim().startsWith("#") ? new URL(given.trim(), await this.currentUrl()).href : given;
        const waitUntil = opts.waitUntil ?? "load";
        const timeoutMs = opts.timeoutMs ?? NAVIGATION_TIMEOUT_MS;
        const nav = this.watch();
        try {
          const r = await this.page.send("Page.navigate", { url }, { timeoutMs });
          if (r.errorText) throw new Error(`navigation to ${url} failed: ${r.errorText}`);
          if (!r.loaderId) {
            const f = await this.frame();
            return { url: f.url + (f.urlFragment ?? ""), loaderId: f.loaderId };
          }
          clearRefs(this.targetId);
          if (waitUntil === "none") return { url, loaderId: r.loaderId };
          const name = LIFECYCLE[waitUntil];
          try {
            await nav.until(
              (e) => e.kind === "lifecycle" && e.name === name && e.loaderId === r.loaderId,
              timeoutMs,
              `navigation to ${url} did not reach ${name}`,
              `navigation to ${url}`
            );
          } catch (e) {
            if (!(e instanceof NavigationTimeoutError) || !nav.saw(committedIn(r.frameId, (l) => l === r.loaderId))) throw e;
            return { ...await this.loaded(), note: stillLoading(timeoutMs) };
          }
          return await this.loaded();
        } finally {
          nav.stop();
        }
      }
      /**
       * Run a history move or a reload and wait until the main frame shows another
       * document (or the same one, scrolled). One that committed but has not loaded
       * in time resolves with a `note`, as in navigate.
       */
      async settle(what, trigger, timeoutMs = NAVIGATION_TIMEOUT_MS) {
        const before = await this.frame();
        const nav = this.watch();
        try {
          await trigger(timeoutMs);
          const isNew = (l) => l !== before.loaderId;
          let hit;
          try {
            hit = await nav.until(
              (e) => e.frameId === before.id && (e.kind === "same-document" || e.kind === "bfcache" || e.kind === "lifecycle" && e.name === "load" && isNew(e.loaderId)),
              timeoutMs,
              `${what} did not reach load`,
              what
            );
          } catch (e) {
            if (!(e instanceof NavigationTimeoutError) || !nav.saw(committedIn(before.id, isNew))) throw e;
            clearRefs(this.targetId);
            return { ...await this.loaded(), note: stillLoading(timeoutMs) };
          }
          if (hit.kind !== "same-document") clearRefs(this.targetId);
          return await this.loaded();
        } finally {
          nav.stop();
        }
      }
      async history(step, timeoutMs) {
        const h = await this.page.send("Page.getNavigationHistory");
        const entry = h.entries[h.currentIndex + step];
        if (!entry) throw new Error(step < 0 ? "no previous page in this tab's history" : "no next page in this tab's history");
        assertOnline(entry.url ?? "");
        return this.settle(
          step < 0 ? "going back" : "going forward",
          (t) => this.page.send("Page.navigateToHistoryEntry", { entryId: entry.id }, { timeoutMs: t }),
          timeoutMs
        );
      }
      back(opts = {}) {
        return this.history(-1, opts.timeoutMs);
      }
      forward(opts = {}) {
        return this.history(1, opts.timeoutMs);
      }
      async reload(opts = {}) {
        if (cacheMode().offline) assertOnline(await this.currentUrl());
        return this.settle("reloading", (t) => this.page.send("Page.reload", void 0, { timeoutMs: t }), opts.timeoutMs);
      }
      // --- tabs --------------------------------------------------------------------
      /** The browser's tabs with their stable short ids; the map is refreshed and saved. */
      async listTabs() {
        const pages = (await this.deps.discovery.listPages(this.port, this.host)).filter((p) => !this.closed.has(p.id));
        this.tabs = syncTabs(this.tabs, pages);
        this.save();
        return tabList(this.tabs, pages, this.targetId);
      }
      /**
       * Hear the JavaScript dialogs of whichever tab is current, across tab
       * switches, each with the page session that can answer it. Returns its unsubscribe.
       */
      onDialog(listener) {
        this.hookDialogs(listener, this.page);
        return () => {
          const h = this.dialogListeners.get(listener);
          if (h) this.page.off("Page.javascriptDialogOpening", h);
          this.dialogListeners.delete(listener);
        };
      }
      hookDialogs(listener, page) {
        const h = (p) => listener({ type: String(p?.type ?? "alert"), message: String(p?.message ?? ""), ...typeof p?.url === "string" ? { url: p.url } : {} }, page);
        page.on("Page.javascriptDialogOpening", h);
        this.dialogListeners.set(listener, h);
      }
      /** Move this session onto another tab: attach to it, let go of the old one, bring it to the front. */
      async switchTo(targetId) {
        const old = this.current.sessionId;
        const sessionId = await attachPage(this.cdp, targetId);
        const oldPage = this.current.page;
        this.current = { targetId, sessionId, page: this.cdp.session(sessionId) };
        for (const [listener, h] of [...this.dialogListeners]) {
          oldPage.off("Page.javascriptDialogOpening", h);
          this.hookDialogs(listener, this.current.page);
        }
        await this.cdp.send("Target.detachFromTarget", { sessionId: old }).catch(() => {
        });
        await this.deps.discovery.activateTarget(this.port, targetId, this.host);
        this.save();
      }
      /**
       * Pick up a scratch tab whose session the browser dropped (isSessionGone): the
       * same tab when it is still there, else a blank new one. Returns whether it
       * holds a page already.
       */
      async reattach() {
        const pages = await this.deps.discovery.listPages(this.port, this.host);
        const same = pages.find((p) => p.id === this.targetId);
        const targetId = same ? this.targetId : await createTarget(this.cdp, { background: !this.headless });
        this.current = { ...this.current, targetId };
        const sessionId = await attachPage(this.cdp, targetId);
        this.current = { targetId, sessionId, page: this.cdp.session(sessionId) };
        return same !== void 0 && same.url !== "" && same.url !== "about:blank";
      }
      async selectTab(id) {
        const tab = pick(await this.listTabs(), id);
        await this.switchTo(tab.targetId);
        return { ...tab, active: true };
      }
      /** Open a tab, make it current and, given a url, load it. */
      async newTab(url, opts = {}) {
        if (url !== void 0) assertOpenableUrl(url);
        const targetId = await createTarget(this.cdp);
        try {
          await this.switchTo(targetId);
        } catch (e) {
          await this.deps.discovery.closeTarget(this.port, targetId, this.host).catch(() => {
          });
          throw e;
        }
        if (url !== void 0) await this.navigate(url, opts);
        return pick(await this.listTabs(), targetId);
      }
      /**
       * Close a tab and forget its refs and network log. Closing the current tab
       * moves to another one first; closing the last opens a blank one, since a
       * browser left with no tab may quit.
       */
      async closeTab(id) {
        const tabs = await this.listTabs();
        const tab = pick(tabs, id);
        if (tab.targetId === this.targetId) {
          const next = tabs.find((t) => t.targetId !== tab.targetId);
          await this.switchTo(next ? next.targetId : await createTarget(this.cdp));
        }
        await this.deps.discovery.closeTarget(this.port, tab.targetId, this.host);
        this.closed.add(tab.targetId);
        clearRefs(tab.targetId);
        clearNetwork(tab.targetId);
        await this.listTabs();
      }
      // --- lifetime ------------------------------------------------------------------
      /** Close the socket only. The browser and its tabs keep running; the next call reconnects. */
      async detach() {
        await this.cdp.close();
      }
      /**
       * End the session. A browser we launched is closed (`Browser.close`, then
       * SIGTERM to its pid if it refuses); one we attached to is left running. Either
       * way session.json and our tabs' refs and network logs go (every tab's with `all`).
       */
      async shutdown(opts = {}) {
        this.ended = true;
        if (this.launchedByUs) await closeLaunched(this.cdp, this.pid, this.deps);
        await this.cdp.close();
        forget([this.targetId, ...Object.values(this.tabs)], opts.all);
      }
      async status() {
        const tabs = await this.listTabs();
        const cur = tabs.find((t) => t.active);
        return {
          alive: true,
          port: this.port,
          launchedByUs: this.launchedByUs,
          profile: this.profile,
          headless: this.headless,
          targetId: this.targetId,
          url: cur?.url ?? "",
          title: cur?.title ?? "",
          tabs
        };
      }
    };
  }
});
var maxAttempts;
var defaultRetryMs;
var RETRY_AFTER_CAP_MS;
var PERMANENT_CODES;
var PERMANENT_MESSAGE;
var init_retry = __esm({
  "src/retry.ts"() {
    "use strict";
    init_brand();
    maxAttempts = () => envInt("MAX_ATTEMPTS", 2, 1, 5);
    defaultRetryMs = () => envInt("RETRY_MS", 600, 0, 5e3);
    RETRY_AFTER_CAP_MS = 5e3;
    PERMANENT_CODES = /* @__PURE__ */ new Set([
      "ENOTFOUND",
      "ERR_INVALID_URL",
      "ERR_TLS_CERT_ALTNAME_INVALID",
      "CERT_HAS_EXPIRED",
      "DEPTH_ZERO_SELF_SIGNED_CERT",
      "SELF_SIGNED_CERT_IN_CHAIN",
      "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
      "UNABLE_TO_GET_ISSUER_CERT_LOCALLY"
    ]);
    PERMANENT_MESSAGE = /redirect count exceeded|scheme must be|unknown scheme|bad port|invalid url|failed to parse url/i;
  }
});
function fragmentText(html) {
  return decodeEntities(html.replace(TAG_RE, (tag) => INLINE_TAGS.has(tagName(tag)) ? "" : " ").replace(LOOSE_TAG_RE, " "));
}
function spanAttr(attrs, name) {
  const n = Number.parseInt(attrs.get(name) ?? "", 10);
  if (name === "rowspan" && n === 0) return MAX_ROWSPAN;
  return Number.isFinite(n) && n >= 1 ? Math.min(n, name === "colspan" ? MAX_COLSPAN : MAX_ROWSPAN) : 1;
}
function expand(rows) {
  const grid = rows.map(() => []);
  let slots = 0;
  let groupEnd = 0;
  for (let r = 0; r < rows.length; r++) {
    while (groupEnd <= r || groupEnd < rows.length && rows[groupEnd].group === rows[r].group) groupEnd++;
    const out = grid[r];
    let c = 0;
    for (const cell2 of rows[r].cells) {
      while (out[c] !== void 0) c++;
      const down = Math.min(cell2.rowspan, groupEnd - r);
      slots += down * cell2.colspan;
      if (slots > MAX_SLOTS) return void 0;
      for (let j = 0; j < down; j++) for (let i = 0; i < cell2.colspan; i++) grid[r + j][c + i] = cell2.text;
      c += cell2.colspan;
    }
  }
  const width = grid.reduce((w, row) => Math.max(w, row.length), 0);
  if (width * grid.length > MAX_SLOTS) return void 0;
  return grid.map((row) => Array.from({ length: width }, (_, i) => row[i] ?? ""));
}
function extractTables(html) {
  const src = dropElements(html, NOT_RENDERED, RAW_TEXT_ELEMENTS);
  const tag = new RegExp(`<(/?)(table|caption|thead|tbody|tfoot|tr|td|th)(?=[\\s/>])${TAG_REST}`, "gi");
  const done = [];
  const stack = [];
  let order = 0;
  let last = 0;
  let buried = 0;
  let m;
  while (m = tag.exec(src)) {
    const top = stack[stack.length - 1];
    if (top) top.text(src.slice(last, m.index));
    last = tag.lastIndex;
    const closing = m[1] === "/";
    const name = m[2].toLowerCase();
    if (top && (buried || name === "table" && !closing && stack.length >= MAX_DEPTH)) {
      if (name === "table") buried += closing ? -1 : 1;
      top.text(" ");
      continue;
    }
    if (name === "table") {
      if (!closing) stack.push(new OpenTable(order++));
      else if (top) closeTable(stack, done);
      continue;
    }
    if (!top) continue;
    if (name === "td" || name === "th") {
      if (closing) top.endCell();
      else top.startCell(name === "th", htmlAttributes(m[0]));
    } else if (name === "tr") {
      top.endRow();
      if (!closing) top.startRow();
    } else if (name === "caption") {
      top.endRow();
      top.inCaption = !closing;
    } else {
      top.groupBoundary(name === "thead" && !closing);
    }
  }
  while (stack.length) closeTable(stack, done);
  return done.sort((a, b) => a.order - b.order).map((d) => d.table);
}
function closeTable(stack, done) {
  const t = stack.pop();
  t.endRow();
  const caption = collapse(t.caption.join(""));
  const table = buildTable(t.rows, caption);
  if (table) done.push({ order: t.order, table });
  const flat2 = [caption, ...t.rows.flatMap((r) => r.cells.map((c) => c.text))].filter(Boolean).join(" ");
  stack[stack.length - 1]?.nested(flat2);
}
function buildTable(all, caption) {
  const rows = all.filter((r) => r.cells.length);
  if (!rows.length) return void 0;
  const grid = expand(all)?.filter((_, i) => all[i].cells.length);
  if (!grid) return void 0;
  let headers = [];
  let body = grid;
  if (rows.some((r) => r.head)) {
    const head = grid.filter((_, i) => rows[i].head);
    headers = head[0].map((_, c) => [...new Set(head.map((r) => r[c]).filter(Boolean))].join(" "));
    body = grid.filter((_, i) => !rows[i].head);
  } else if (isHeaderRow(rows[0].cells)) {
    headers = grid[0];
    body = grid.slice(1);
  }
  if (!body.length) return void 0;
  return { ...caption ? { caption } : {}, headers, rows: body };
}
function isHeaderRow(cells) {
  return cells.some((c) => c.header) && cells.every((c) => c.header || !c.text);
}
function tableToMarkdown(table) {
  const width = table.rows.reduce((w, r) => Math.max(w, r.length), Math.max(table.headers.length, 1));
  const esc4 = (s) => s.replace(/\|/g, "\\|");
  const line = (cells) => `| ${Array.from({ length: width }, (_, i) => esc4(cells[i] ?? "")).join(" | ")} |`;
  const out = [];
  if (table.caption) out.push(`**${table.caption}**`, "");
  out.push(line(table.headers.length ? table.headers : Array.from({ length: width }, () => "")));
  out.push(`|${" --- |".repeat(width)}`);
  for (const row of table.rows) out.push(line(row));
  return out.join("\n");
}
var collapse;
var MAX_COLSPAN;
var MAX_ROWSPAN;
var MAX_SLOTS;
var NOT_RENDERED;
var MAX_DEPTH;
var OpenTable;
var init_tables = __esm({
  "src/tables.ts"() {
    "use strict";
    init_entities();
    init_html();
    collapse = (s) => s.replace(/\s+/g, " ").trim();
    MAX_COLSPAN = 100;
    MAX_ROWSPAN = 65534;
    MAX_SLOTS = 1e6;
    NOT_RENDERED = ["script", "style", "template", "svg", "select", "datalist"];
    MAX_DEPTH = 8;
    OpenTable = class {
      constructor(order) {
        this.order = order;
      }
      order;
      rows = [];
      caption = [];
      inCaption = false;
      inHead = false;
      group = 0;
      /** How many of the next rows a rowspan above still covers. */
      covered = 0;
      row;
      cell;
      /** Text between two table tags: it belongs to the open cell, else the caption. */
      text(fragment) {
        if (this.cell) this.cell.parts.push(fragmentText(fragment));
        else if (this.inCaption) this.caption.push(fragmentText(fragment));
      }
      /** A nested table's text, already clean, joins the cell that holds it. */
      nested(text) {
        this.cell?.parts.push(` ${text} `);
      }
      startRow() {
        this.inCaption = false;
        this.row = { cells: [], head: this.inHead, group: this.group };
      }
      /** The tag of a row group, opening or closing: the open row ends, and so does every rowspan. */
      groupBoundary(inHead) {
        this.endRow();
        this.inHead = inHead;
        this.group++;
        this.covered = 0;
      }
      startCell(header2, attrs) {
        this.endCell();
        if (!this.row) this.startRow();
        this.cell = { parts: [], header: header2, colspan: spanAttr(attrs, "colspan"), rowspan: spanAttr(attrs, "rowspan") };
      }
      endCell() {
        if (!this.cell || !this.row) return;
        const { parts, header: header2, colspan, rowspan } = this.cell;
        this.row.cells.push({ text: collapse(parts.join("")), header: header2, colspan, rowspan });
        this.cell = void 0;
      }
      endRow() {
        this.endCell();
        if (this.row && (this.row.cells.length || this.covered > 0)) {
          this.rows.push(this.row);
          this.covered = this.row.cells.reduce((n, c) => Math.max(n, c.rowspan), this.covered) - 1;
        }
        this.row = void 0;
      }
    };
  }
});
function markdownAgainst(html, base3, fullPage) {
  const src = withoutNul(html);
  const hidden = fullPage ? HIDDEN_ELEMENTS : [...HIDDEN_ELEMENTS, ...CHROME_ELEMENTS];
  let s = dropElements(src, hidden, RAW_TEXT_ELEMENTS);
  if (!fullPage) s = dropInlineControls(dropLanguageSelectors(dropLandmarks(s, CHROME_ROLES)));
  const tables = /* @__PURE__ */ new Map();
  if (TABLE_OPEN.test(s)) for (const r of balancedRegions(s, "table", () => true)) tables.set(r.from, r);
  const w = new Writer();
  const tag = new RegExp(TAG_RE.source, "g");
  const headingEdge = new RegExp(HEADING_EDGE.source, "gi");
  let preUnclosed = false;
  let headingEnd = -1;
  const divs = [];
  let divOverflow = 0;
  let prevAEnd = -1;
  let last = 0;
  let m;
  while (m = tag.exec(s)) {
    if (m.index > last) w.text(s.slice(last, m.index));
    last = tag.lastIndex;
    const t = m[0];
    const closing = t[1] === "/";
    const name = tagName(t);
    const adjacentLinks = name === "a" && !closing && m.index === prevAEnd;
    prevAEnd = closing && (name === "a" || m.index === prevAEnd && INLINE_TAGS.has(name)) ? tag.lastIndex : -1;
    if (!name) continue;
    if (name === "div") {
      if (closing) {
        if (divOverflow) divOverflow--;
        else divs.pop();
      } else if (divs.length < MAX_BLOCK_DEPTH * 4) divs.push(t);
      else divOverflow++;
    }
    const heading = /^h[1-6]$/.test(name) ? Number(name[1]) : 0;
    if (w.heading) {
      if (heading) {
        w.flush();
        headingEnd = -1;
        if (closing) continue;
      } else if (BLOCK_TAGS.has(name) || name === "br" || name === "hr") {
        if (headingEnd >= 0 && m.index < headingEnd) {
          w.space();
          continue;
        }
        w.flush();
        headingEnd = -1;
      }
    }
    if (heading) {
      w.flush();
      if (closing) continue;
      w.heading = heading;
      headingEdge.lastIndex = tag.lastIndex;
      const edge = headingEdge.exec(s);
      headingEnd = edge && edge[0][1] === "/" ? edge.index : -1;
      continue;
    }
    if (name === "pre" && !closing && !preUnclosed) {
      const close = closeTagRe("pre");
      close.lastIndex = tag.lastIndex;
      const c = close.exec(s);
      if (c) {
        w.flush();
        w.codeBlock(s.slice(tag.lastIndex, c.index), codeLanguage(t, s.slice(tag.lastIndex, c.index), divs));
        last = tag.lastIndex = c.index + c[0].length;
        continue;
      }
      preUnclosed = true;
    }
    if (name === "table" && !closing) {
      const region = tables.get(m.index);
      const table = region && !isLayoutTable(t, s, region) ? extractTables(s.slice(region.from, region.to))[0] : void 0;
      if (region && table) {
        w.flush();
        const escaped = {
          ...table.caption ? { caption: escapeText(table.caption) } : {},
          headers: table.headers.map((cell2) => escapeText(cell2)),
          rows: table.rows.map((row) => row.map((cell2) => escapeText(cell2)))
        };
        w.block(tableToMarkdown(escaped).split("\n"));
        last = tag.lastIndex = region.to;
        continue;
      }
    }
    switch (name) {
      case "ul":
      case "ol":
        w.flush();
        if (closing) w.closeList();
        else w.openList(name === "ol", listStart(t));
        continue;
      case "li":
        w.flush();
        if (closing) w.closeItem();
        else w.openItem();
        continue;
      case "blockquote":
        w.flush();
        if (closing) w.closeQuote();
        else w.openQuote();
        continue;
      case "hr":
        w.flush();
        w.rule();
        continue;
      case "br":
        w.hardBreak();
        continue;
      case "img":
        w.image(htmlAttributes(t), base3);
        continue;
    }
    const kind = INLINE_KIND[name];
    if (kind) {
      if (closing) {
        w.close(kind);
        continue;
      }
      if (adjacentLinks) w.space();
      if (kind === "a") {
        w.close("a");
        const href2 = htmlAttributes(t).get("href");
        w.open("a", linkTarget(href2, base3), href2?.trimStart().startsWith("#"));
      } else w.open(kind);
      continue;
    }
    if (BLOCK_TAGS.has(name)) w.flush();
    else if (!INLINE_TAGS.has(name)) w.space();
  }
  if (last < s.length) w.text(s.slice(last));
  return w.finish();
}
function withoutNul(html) {
  return html.includes(NUL) ? html.split(NUL).join("\uFFFD") : html;
}
function writeEmphasis(s) {
  if (!MARK.test(s)) return s;
  const texts = [];
  const runs = [];
  const open2 = [];
  let from = 0;
  for (const m of s.matchAll(MARKS_G)) {
    if (m.index > from || !runs.length) {
      texts.push(s.slice(from, m.index));
      runs.push([]);
    }
    from = m.index + 1;
    const run2 = runs[runs.length - 1];
    const kind = m[0] <= MARKS.em[1] ? "em" : "strong";
    if (m[0] === MARKS[kind][0]) {
      const last = run2[run2.length - 1];
      if (last && !last.opens && last.kind === kind) {
        run2.pop();
        open2.push(last.other);
        continue;
      }
      const mark = { kind, opens: true };
      open2.push(mark);
      run2.push(mark);
    } else {
      const other = open2.pop();
      const mark = { kind, opens: false, other };
      other.other = mark;
      run2.push(mark);
    }
  }
  texts.push(s.slice(from));
  for (const [i, run2] of runs.entries()) place(run2, texts, i);
  let out = "";
  for (const [i, text] of texts.entries()) {
    const marks = (runs[i] ?? []).map((m) => m.dropped ? "" : m.kind === "em" ? "*" : "**").join("");
    const image = !marks && runs[i] && texts[i + 1].startsWith("[") && /(?:^|[^\\])!$/.test(text.slice(-2));
    out += (image ? `${text.slice(0, -1)}\\!` : text) + marks;
  }
  return out;
}
function place(run2, texts, i) {
  const drop = (marks) => {
    for (const m of marks) m.dropped = m.other.dropped = true;
  };
  const left = (opens2) => run2.filter((m) => !m.dropped && m.opens === opens2);
  if (left(false).length && left(true).length && (kindAt(texts[i], -1) !== kindAt(texts[i + 1], 1) || run2.length > 2)) {
    drop(run2.filter((m) => m.kind === "em"));
    if (left(false).length) drop(left(true));
  }
  const closes = left(false).length > 0;
  if (closes === left(true).length > 0) return;
  const inner = closes ? texts[i] : texts[i + 1];
  if (kindAt(inner, closes ? -1 : 1) !== "punct" || kindAt(closes ? texts[i + 1] : texts[i], closes ? 1 : -1) !== "word") return;
  const moved = movedOut(inner, closes);
  if (moved === void 0) {
    drop(left(!closes));
    return;
  }
  if (closes) {
    texts[i] = inner.slice(0, inner.length - moved);
    texts[i + 1] = inner.slice(inner.length - moved) + texts[i + 1];
  } else {
    texts[i] += inner.slice(0, moved);
    texts[i + 1] = inner.slice(moved);
  }
}
function kindAt(text, side) {
  const c = side === 1 ? String.fromCodePoint(text.codePointAt(0) ?? 32) : /[\s\S][\udc00-\udfff]?$/.exec(text.slice(-2))?.[0] ?? " ";
  return /^\s/.test(c) ? "space" : PUNCT.test(c) ? "punct" : "word";
}
function movedOut(text, atEnd) {
  const units = text.match(UNIT);
  if (atEnd) units.reverse();
  const link = text.includes("](") || text.includes("![");
  let n = 0;
  for (const u of units) {
    if (u.length === 1 && ("`[]".includes(u) || link && "()!".includes(u))) return void 0;
    if (!/^\s/.test(u) && !PUNCT.test(u)) return n;
    n += u.length;
  }
  return void 0;
}
function wrapInline(f, core, inHeading) {
  switch (f.kind) {
    case "em":
    case "strong":
      return MARKS[f.kind][0] + core + MARKS[f.kind][1];
    case "code": {
      const code = core.replace(/\s+/g, " ");
      const ticks = "`".repeat(longestRun(code, "`") + 1);
      const pad2 = code[0] === "`" || code[code.length - 1] === "`" ? " " : "";
      return `${ticks}${pad2}${code}${pad2}${ticks}`;
    }
    default:
      if (inHeading && PERMALINK_TEXT.test(core.replace(MARKS_G, ""))) return "";
      if (inHeading && f.self) return core;
      return `[${core.replace(/\n{2,}/g, "\n")}](${destination(f.href)})`;
  }
}
function escapeText(s, edges) {
  let out = s.replace(ALWAYS_SYNTAX, "\\$&").replace(EDGE_UNDERSCORE, "\\_").replace(HTML_LIKE, "\\<").replace(ENTITY_LIKE, "\\&").replace(STRIKE, "\\~");
  if (edges?.after) out = out.replace(OPEN_END, "\\$&");
  if (edges?.before && out[0] === "~") out = `\\${out}`;
  return out;
}
function escapeLineStart(line) {
  const c = line[0];
  if (c === "#") return /^#{1,6}(?:\s|$)/.test(line) ? `\\${line}` : line;
  if (c === ">") return `\\${line}`;
  if (c === "-" || c === "+" || c === "=") return /^[-+=](?:\s|$)/.test(line) || /^(?:[-=]\s*)+$/.test(line) ? `\\${line}` : line;
  const ordered = /^(\d{1,9})[.)](?=\s|$)/.exec(line);
  return ordered ? `${ordered[1]}\\${line.slice(ordered[1].length)}` : line;
}
function longestRun(s, ch) {
  let best = 0;
  let run2 = 0;
  for (let i = 0; i < s.length; i++) {
    run2 = s[i] === ch ? run2 + 1 : 0;
    if (run2 > best) best = run2;
  }
  return best;
}
function linkTarget(raw, base3) {
  const href2 = raw === void 0 ? "" : afterControls(decodeEntities(raw).replace(/[\t\n\r]/g, "")).trim();
  if (!href2 || UNFOLLOWABLE.test(href2)) return void 0;
  try {
    const url = new URL(href2, base3);
    return UNFOLLOWABLE.test(url.protocol) ? void 0 : url.href;
  } catch {
    return base3 === void 0 ? href2 : void 0;
  }
}
function afterControls(s) {
  let i = 0;
  while (i < s.length && s.charCodeAt(i) <= 32) i++;
  return s.slice(i);
}
function destination(url) {
  const d = url.replace(/[ <>\\]/g, (c) => encodeURIComponent(c));
  let depth = 0;
  for (const c of d) {
    if (c === "(") depth++;
    else if (c === ")" && --depth < 0) break;
  }
  return depth === 0 ? d : d.replace(/[()]/g, "\\$&");
}
function documentBaseUrl(html, pageUrl) {
  if (!/<base[\s/>]/i.test(html)) return pageUrl;
  for (const m of dropElements(html, ["script", "style", "template"], RAW_TEXT_ELEMENTS).matchAll(BASE_TAG)) {
    const href2 = htmlAttributes(m[0]).get("href");
    if (href2 === void 0) continue;
    try {
      const base3 = new URL(decodeEntities(href2).trim(), pageUrl);
      return base3.protocol === "data:" || base3.protocol === "javascript:" ? pageUrl : base3.href;
    } catch {
      return pageUrl;
    }
  }
  return pageUrl;
}
function codeLanguage(pre, inner, divs) {
  const code = /^\s*(<code(?=[\s/>])[^<>]*>)/i.exec(inner)?.[1];
  for (const t of [pre, code, divs[divs.length - 1], divs[divs.length - 2]]) {
    if (!t) continue;
    const lang = LANGUAGE_CLASS.exec(htmlAttributes(t).get("class") ?? "")?.[1]?.toLowerCase();
    if (lang && !NO_LANGUAGE.has(lang)) return lang;
  }
  return "";
}
function isLayoutTable(open2, html, region) {
  if (/^(?:presentation|none)$/i.test(htmlAttributes(open2).get("role")?.trim() ?? "")) return true;
  const inner = new RegExp(LAYOUT_INSIDE.source, "gi");
  inner.lastIndex = region.start;
  const next = inner.exec(html);
  return next !== null && next.index < region.end;
}
function listStart(open2) {
  const n = Number.parseInt(htmlAttributes(open2).get("start") ?? "", 10);
  return Number.isFinite(n) && n >= 0 && n < 1e9 ? n : 1;
}
var NUL;
var TABLE_OPEN;
var HEADING_EDGE;
var MAX_BLOCK_DEPTH;
var MAX_INLINE_DEPTH;
var INLINE_KIND;
var Writer;
var MARKS;
var MARK;
var MARKS_G;
var PUNCT;
var UNIT;
var PERMALINK_TEXT;
var HTML_SPACE;
var ALWAYS_SYNTAX;
var EDGE_UNDERSCORE;
var HTML_LIKE;
var ENTITY_LIKE;
var STRIKE;
var OPEN_END;
var UNFOLLOWABLE;
var BASE_TAG;
var LANGUAGE_CLASS;
var NO_LANGUAGE;
var LAYOUT_INSIDE;
var init_markdown2 = __esm({
  "src/markdown.ts"() {
    "use strict";
    init_entities();
    init_html();
    init_tables();
    NUL = "\0";
    TABLE_OPEN = /<table[\s/>]/i;
    HEADING_EDGE = /<\/h[1-6]\s*>|<h[1-6](?=[\s/>])/;
    MAX_BLOCK_DEPTH = 24;
    MAX_INLINE_DEPTH = 16;
    INLINE_KIND = {
      a: "a",
      em: "em",
      i: "em",
      strong: "strong",
      b: "strong",
      code: "code",
      kbd: "code",
      samp: "code",
      tt: "code"
    };
    Writer = class {
      heading = 0;
      lines = [];
      blocks = [];
      blockOverflow = 0;
      parts = [];
      frames = [];
      pendingSpace = false;
      needBlank = false;
      /** The list closed last: its container's depth, its kind, and how many lines were written by then. */
      closedList;
      /** The code span just written, which one that touches it joins: two fences side by side are neither's. */
      code;
      text(raw) {
        const decoded2 = decodeEntities(raw.includes("<") ? raw.replace(LOOSE_TAG_RE, " ") : raw).replace(HTML_SPACE, " ").replace(MARKS_G, "");
        if (!decoded2) return;
        const core = decoded2.trim();
        const lead = !decoded2.startsWith(core);
        const trail = !decoded2.endsWith(core);
        if (lead || !core) this.space();
        if (core) this.push(this.inCode() ? core : escapeText(core, { before: this.joinsBefore(!lead), after: !trail }));
        if (core && trail) this.space();
      }
      space() {
        if (this.parts.length) this.pendingSpace = true;
      }
      hardBreak() {
        if (this.heading || this.inCode()) this.space();
        else if (this.parts.length) {
          this.parts.push("\n");
          this.pendingSpace = false;
        }
      }
      open(kind, href2, self) {
        if (this.frames.length >= MAX_INLINE_DEPTH) return;
        const inert = kind === "a" && href2 === void 0 || this.inCode() || kind !== "a" && this.frames.some((f) => f.kind === kind);
        this.frames.push({ kind, start: this.parts.length, ...href2 !== void 0 ? { href: href2 } : {}, ...self ? { self } : {}, ...inert ? { inert } : {} });
      }
      /** Close the innermost open `kind`, and whatever opened inside it and never closed. */
      close(kind) {
        let i = this.frames.length - 1;
        while (i >= 0 && this.frames[i].kind !== kind) i--;
        if (i < 0) return;
        while (this.frames.length > i) this.wrap(this.frames.pop());
      }
      image(attrs, base3) {
        const candidates2 = [attrs.get("src"), attrs.get("data-src"), attrs.get("data-original"), attrs.get("srcset")?.trim().split(/\s+/)[0]];
        const src = candidates2.map((c) => linkTarget(c, base3)).find((u) => u !== void 0);
        const pixel = ["width", "height"].some((d) => /^[01]$/.test(attrs.get(d)?.trim() ?? ""));
        if (!src || pixel || this.inCode()) {
          this.space();
          return;
        }
        const alt = decodeEntities(attrs.get("alt") ?? "").replace(HTML_SPACE, " ").trim();
        this.push(`![${escapeText(alt)}](${destination(src)})`);
      }
      codeBlock(inner, lang) {
        const body = decodeEntities(inner.replace(/<br\s*\/?>/gi, "\n").replace(LOOSE_TAG_RE, "")).replace(/\r\n?/g, "\n").replace(/^\n/, "").trimEnd();
        if (!body.trim()) return;
        const fence = "`".repeat(Math.max(3, longestRun(body, "`") + 1));
        this.block([fence + lang, ...body.split("\n"), fence]);
      }
      rule() {
        this.block(["***"]);
      }
      openList(ordered, start) {
        const top = this.blocks[this.blocks.length - 1];
        if (top?.kind === "list" && top.items && this.blocks.length + 1 < MAX_BLOCK_DEPTH) this.blocks.push({ kind: "item", marker: top.last, first: false });
        if (!this.room()) return;
        const item = this.blocks[this.blocks.length - 1];
        if (item?.kind === "item" && !item.first && (!ordered || start === 1)) this.needBlank = false;
        const prev = this.closedList;
        const alt = prev !== void 0 && prev.depth === this.blocks.length && prev.ordered === ordered && prev.lines === this.lines.length && !prev.alt;
        this.blocks.push({ kind: "list", ordered, alt, next: start, items: 0, last: "" });
      }
      closeList() {
        if (this.blockOverflow) {
          this.blockOverflow--;
          return;
        }
        const i = this.nearest("list");
        if (i < 0) return;
        const { ordered, alt } = this.blocks[i];
        this.closedList = { depth: i, ordered, alt, lines: this.lines.length };
        this.blocks.length = i;
        this.needBlank = true;
      }
      openItem() {
        if (this.blockOverflow) {
          this.blockOverflow++;
          return;
        }
        let list = this.nearest("list");
        if (list >= 0) this.blocks.length = list + 1;
        else {
          if (!this.room()) return;
          this.blocks.push({ kind: "list", ordered: false, alt: false, next: 1, items: 0, last: "" });
          list = this.blocks.length - 1;
        }
        if (!this.room()) return;
        const owner = this.blocks[list];
        const marker = owner.ordered ? `${owner.next++}${owner.alt ? ")" : "."} ` : owner.alt ? "+ " : "- ";
        owner.last = marker;
        this.blocks.push({ kind: "item", marker, first: true });
        if (owner.items++) this.needBlank = false;
      }
      closeItem() {
        if (this.blockOverflow) {
          this.blockOverflow--;
          return;
        }
        for (let i = this.blocks.length - 1; i >= 0; i--) {
          const kind = this.blocks[i].kind;
          if (kind === "list") return;
          if (kind === "item") {
            this.blocks.length = i;
            return;
          }
        }
      }
      openQuote() {
        if (this.room()) this.blocks.push({ kind: "quote", first: true });
      }
      closeQuote() {
        if (this.blockOverflow) {
          this.blockOverflow--;
          return;
        }
        const i = this.nearest("quote");
        if (i < 0) return;
        this.blocks.length = i;
        this.needBlank = true;
      }
      /**
       * End the paragraph or heading in progress and write it out. The inline
       * elements still open close over the text so far and reopen for what
       * follows, so a link wrapped round a heading and a paragraph — a card —
       * links both.
       */
      flush() {
        const open2 = this.frames.map((f) => ({ ...f }));
        while (this.frames.length) this.wrap(this.frames.pop());
        const text = writeEmphasis(this.parts.join(""));
        this.parts = [];
        this.code = void 0;
        this.pendingSpace = false;
        this.frames = open2.map((f) => ({ ...f, start: 0 }));
        const level = this.heading;
        this.heading = 0;
        if (level) {
          const title = text.replace(/\s+/g, " ").trim();
          if (title) this.block([`${"#".repeat(level)} ${title.replace(/(^|\s)(#+)$/, "$1\\$2")}`]);
          return;
        }
        let para = [];
        for (const raw of `${text}

`.split("\n")) {
          const line = raw.trim();
          if (line) {
            para.push(escapeLineStart(line));
            continue;
          }
          if (!para.length) continue;
          this.block(para.map((l, i) => i < para.length - 1 ? `${l}  ` : l));
          para = [];
        }
      }
      /** Write finished lines under the open blocks' prefixes, a blank line before them where one is due. */
      block(content) {
        if (!content.length) return;
        if (this.needBlank && this.lines.length) this.lines.push(this.prefix(false).trimEnd());
        for (const line of content) {
          const prefix = this.prefix(true);
          this.lines.push(line ? prefix + line : prefix.trimEnd());
        }
        this.needBlank = true;
      }
      finish() {
        this.flush();
        return this.lines.join("\n").trimEnd();
      }
      push(markdown) {
        if (this.pendingSpace) this.parts.push(" ");
        this.pendingSpace = false;
        this.parts.push(markdown);
      }
      inCode() {
        return this.frames.some((f) => f.kind === "code");
      }
      /**
       * Whether text pushed next will stand straight after something other than
       * a space or a line start: the text before it, when `touching` it, or the
       * marker of an emphasis or link that opens where it starts (the marker goes
       * in when the element closes, and moves the element's leading space outside).
       */
      joinsBefore(touching) {
        const last = this.parts[this.parts.length - 1];
        if (touching && !this.pendingSpace && last !== void 0 && last !== "\n") return true;
        return this.frames.some((f) => !f.inert && f.start === this.parts.length);
      }
      /** Replace an element's text with its Markdown, its outer whitespace kept outside it. */
      wrap(f) {
        if (f.inert) return;
        const trailing = this.pendingSpace;
        this.pendingSpace = false;
        const content = this.parts.splice(f.start).join("");
        let core = content.trim();
        const lead = content.slice(0, content.length - content.trimStart().length);
        const trail = content.slice(content.trimEnd().length);
        this.whitespace(lead);
        if (core) {
          if (f.kind === "code") {
            const before = this.code;
            if (before && !this.pendingSpace && before.at === this.parts.length - 1 && (this.frames[this.frames.length - 1]?.start ?? 0) <= before.at) {
              core = before.core + core;
              this.parts.pop();
            }
            this.code = { at: this.parts.length + Number(this.pendingSpace), core };
          } else if (this.code && this.code.at >= f.start) this.code = void 0;
          const markdown = wrapInline(f, core, this.heading > 0);
          const last = this.parts.length - 1;
          if (f.kind === "a" && markdown && !this.pendingSpace && this.parts[last]?.endsWith("!")) this.parts[last] = `${this.parts[last].slice(0, -1)}\\!`;
          this.push(markdown);
        }
        this.whitespace(trail);
        if (trailing) this.space();
      }
      whitespace(ws) {
        if (ws.includes("\n")) {
          if (this.parts.length) this.parts.push("\n");
          this.pendingSpace = false;
        } else if (ws) this.space();
      }
      prefix(consume) {
        let p = "";
        for (const b of this.blocks) {
          if (b.kind === "quote") {
            if (consume || !b.first) p += "> ";
            if (consume) b.first = false;
          } else if (b.kind === "item") {
            p += b.first && consume ? b.marker : " ".repeat(b.marker.length);
            if (consume) b.first = false;
          }
        }
        return p;
      }
      nearest(kind) {
        for (let i = this.blocks.length - 1; i >= 0; i--) if (this.blocks[i].kind === kind) return i;
        return -1;
      }
      /** Whether one more block may nest; past the bound it is counted instead, and its close uncounted. */
      room() {
        if (this.blocks.length < MAX_BLOCK_DEPTH) return true;
        this.blockOverflow++;
        return false;
      }
    };
    MARKS = { em: ["\uFDD0", "\uFDD1"], strong: ["\uFDD2", "\uFDD3"] };
    MARK = /[\ufdd0-\ufdd3]/;
    MARKS_G = /[\ufdd0-\ufdd3]/g;
    PUNCT = /[\p{P}\p{S}]/u;
    UNIT = /\\[!-/:-@[-`{-~]|[\s\S]/gu;
    PERMALINK_TEXT = /^(?:¶|#|§|🔗)$/u;
    HTML_SPACE = /[ \t\n\r\f]+/g;
    ALWAYS_SYNTAX = /[\\`*[\]]/g;
    EDGE_UNDERSCORE = /(?<![\p{L}\p{N}])_|_(?![\p{L}\p{N}])/gu;
    HTML_LIKE = /<(?=[a-zA-Z/!?])/g;
    ENTITY_LIKE = /&(?=#?[a-zA-Z0-9]+;)/g;
    STRIKE = /~(?=~)|(?<=[^\t\n\f\r\p{Zs}])~/gu;
    OPEN_END = /(?:<|&#?[a-zA-Z0-9]*)$/;
    UNFOLLOWABLE = /^(?:javascript|vbscript|data):/i;
    BASE_TAG = new RegExp(`<base(?=[\\s/>])${TAG_REST}`, "gi");
    LANGUAGE_CLASS = /(?:^|\s)(?:(?:language|lang|highlight(?:-source)?)-|brush:\s*)([\w+#.-]+)/i;
    NO_LANGUAGE = /* @__PURE__ */ new Set(["none", "nohighlight", "plaintext"]);
    LAYOUT_INSIDE = /<(?:table|pre)[\s/>]/;
  }
});
var LANG_COUNTRY;
var SCRIPT_COUNTRY;
var REGION_ALIASES;
var DDG_LANG_ALIASES;
var DDG_KL;
var NO_REGION;
var init_locale = __esm({
  "src/locale.ts"() {
    "use strict";
    LANG_COUNTRY = {
      en: "us",
      pt: "br",
      ja: "jp",
      zh: "cn",
      ko: "kr",
      sv: "se",
      da: "dk",
      cs: "cz",
      el: "gr",
      nb: "no",
      // Bokmål → Norway
      nn: "no",
      // Nynorsk → Norway
      uk: "ua",
      // Ukrainian language → Ukraine
      ar: "sa",
      he: "il",
      hi: "in",
      et: "ee",
      vi: "vn",
      ms: "my",
      fa: "ir",
      ca: "es",
      sl: "si",
      sr: "rs",
      tl: "ph",
      fil: "ph",
      ga: "ie",
      cy: "gb",
      eu: "es",
      gl: "es",
      sq: "al",
      bs: "ba",
      be: "by",
      ka: "ge",
      hy: "am",
      kk: "kz",
      af: "za",
      sw: "ke",
      ur: "pk",
      bn: "bd",
      ta: "in",
      te: "in",
      mr: "in",
      ne: "np",
      si: "lk",
      km: "kh",
      lo: "la",
      lb: "lu"
    };
    SCRIPT_COUNTRY = {
      "zh-hant": "tw",
      "zh-hans": "cn"
    };
    REGION_ALIASES = {
      gb: "uk",
      en: "us",
      "419": "xl",
      si: "sl"
    };
    DDG_LANG_ALIASES = {
      nb: "no",
      // Bokmål
      nn: "no",
      // Nynorsk
      ja: "jp",
      ko: "kr",
      fil: "tl"
    };
    DDG_KL = {
      ar: "xa-ar",
      ca: "ct-ca",
      "zh-tw": "tw-tzh",
      "zh-hk": "hk-tzh",
      "es-us": "ue-es"
    };
    NO_REGION = "wt";
  }
});
function add(out, cond, e) {
  if (cond) out.push(e);
}
function genericEvidence(h, sig) {
  const out = [];
  const inTitle = GENERIC_PHRASES.find((p) => h.title.includes(p));
  add(out, inTitle, { signal: `title mentions "${inTitle}"` });
  if (h.text.length < PHRASE_TEXT_MAX) {
    const inText2 = GENERIC_PHRASES.find((p) => h.text.includes(p));
    add(out, inText2, { signal: `text mentions "${inText2}"` });
  }
  add(out, frameHas(h, "captcha"), { signal: "captcha frame", widget: true });
  add(out, sig.status !== void 0 && BLOCKED_STATUS.has(sig.status) && sig.status !== 503 && h.text.trim().length < LITTLE_TEXT, {
    signal: `status ${sig.status} with almost no text`,
    interstitial: true
  });
  return out;
}
function classifyChallenge(sig) {
  const text = norm((sig.text ?? "").slice(0, 4096));
  const h = {
    title: norm(sig.title),
    text,
    urls: [...sig.frameUrls ?? [], ...sig.scriptUrls ?? []].map(norm),
    frames: (sig.frameUrls ?? []).map(norm),
    scripts: (sig.scriptUrls ?? []).map(norm),
    cookies: (sig.cookieNames ?? []).map(norm),
    selectors: (sig.selectors ?? []).map(norm)
  };
  const statusBlocked = sig.status !== void 0 && BLOCKED_STATUS.has(sig.status);
  const littleText = sig.text !== void 0 && sig.text.trim().length < LITTLE_TEXT;
  const finish = (kind, ev2) => ({
    kind,
    // An empty page makes a block of what is not a widget or a tag; a widget or a tag needs a blocked status.
    blocking: statusBlocked || ev2.some((e) => e.interstitial || littleText && !e.weak && !e.widget),
    signals: ev2.map((e) => e.signal)
  });
  for (const [kind, rule] of VENDORS2) {
    const ev2 = rule(h);
    if (ev2.some((e) => !e.weak) || ev2.length > 0 && statusBlocked) return finish(kind, ev2);
  }
  const ev = genericEvidence(h, sig);
  return ev.length > 0 ? finish("generic", ev) : null;
}
function frameUrls(node, out = []) {
  if (!node) return out;
  if (node.frame?.url) out.push(node.frame.url);
  for (const c of node.childFrames ?? []) frameUrls(c, out);
  return out;
}
async function probeChallenge(session) {
  try {
    const r = await session.page.send(
      "Runtime.evaluate",
      { expression: PROBE, returnByValue: true },
      { timeoutMs: PROBE_TIMEOUT_MS2 }
    );
    const v = r.result?.value;
    if (typeof v !== "object" || v === null) return { ok: false };
    const p = v;
    let tree = [];
    try {
      tree = frameUrls((await session.page.send("Page.getFrameTree")).frameTree);
    } catch {
    }
    const challenge = classifyChallenge({
      url: typeof p.url === "string" ? p.url : "",
      title: typeof p.title === "string" ? p.title : "",
      text: typeof p.text === "string" ? p.text : void 0,
      frameUrls: [...strings(p.iframeSrcs), ...tree],
      scriptUrls: strings(p.scriptUrls),
      cookieNames: strings(p.cookieNames),
      selectors: strings(p.selectors),
      status: typeof p.status === "number" ? p.status : void 0
    });
    return { ok: true, challenge };
  } catch (e) {
    return isSessionGone(e) ? { ok: false, gone: e } : { ok: false };
  }
}
async function detectChallenge(session) {
  const probe = await probeChallenge(session);
  return probe.ok ? probe.challenge : null;
}
var CHALLENGE_SELECTORS;
var LITTLE_TEXT;
var PHRASE_TEXT_MAX;
var BLOCKED_STATUS;
var norm;
var urlHas;
var frameHas;
var scriptHas;
var selHas;
var datadome;
var CF_TITLES;
var isCfTitle;
var CF_ORCHESTRATE;
var cloudflare;
var perimeterx;
var akamai;
var imperva;
var arkose;
var hcaptcha;
var recaptcha;
var VENDORS2;
var GENERIC_PHRASES;
var PROBE_TIMEOUT_MS2;
var PROBE;
var strings;
var init_challenge = __esm({
  "src/browser/challenge.ts"() {
    "use strict";
    init_cdp();
    CHALLENGE_SELECTORS = [
      "#challenge-form",
      ".cf-turnstile",
      ".g-recaptcha",
      ".h-captcha",
      "#px-captcha",
      'iframe[src*="datadome"]',
      "#sec-if-cpt-container"
    ];
    LITTLE_TEXT = 200;
    PHRASE_TEXT_MAX = 1500;
    BLOCKED_STATUS = /* @__PURE__ */ new Set([403, 429, 503]);
    norm = (s) => s.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").replace(/[‘’]/g, "'").toLowerCase();
    urlHas = (h, needle) => h.urls.find((u) => u.includes(needle));
    frameHas = (h, needle) => h.frames.find((u) => u.includes(needle));
    scriptHas = (h, needle) => h.scripts.find((u) => u.includes(needle));
    selHas = (h, needle) => h.selectors.some((s) => s.includes(needle));
    datadome = (h) => {
      const out = [];
      const frame = frameHas(h, "captcha-delivery.com");
      add(out, frame, { signal: "captcha-delivery.com", interstitial: true });
      add(out, scriptHas(h, "captcha-delivery.com"), { signal: "captcha-delivery.com script", weak: true });
      add(out, selHas(h, "datadome"), { signal: "datadome frame" });
      add(out, h.cookies.includes("datadome"), { signal: "datadome cookie", weak: true });
      add(out, urlHas(h, "datadome.co"), { signal: "datadome.co script", weak: true });
      return out;
    };
    CF_TITLES = new Set(
      [
        "just a moment",
        "un instant",
        "nur einen moment",
        "einen moment",
        "un momento",
        "um momento",
        "een moment geduld",
        "ett ogonblick",
        "\u043E\u0434\u0438\u043D \u043C\u043E\u043C\u0435\u043D\u0442",
        "bir dakika lutfen",
        "\u3057\u3070\u3089\u304F\u304A\u5F85\u3061\u304F\u3060\u3055\u3044",
        "\u8BF7\u7A0D\u5019",
        "\u8ACB\u7A0D\u5019",
        "\uC7A0\uC2DC\uB9CC \uAE30\uB2E4\uB9AC\uC2ED\uC2DC\uC624",
        "tunggu sebentar"
      ].map(norm)
    );
    isCfTitle = (title, text) => {
      const bare32 = title.replace(/\s*(?:\.{3}|…)$/, "");
      return CF_TITLES.has(bare32) && (bare32 !== title || text.length < PHRASE_TEXT_MAX);
    };
    CF_ORCHESTRATE = /\/cdn-cgi\/challenge-platform\/(?:h\/[a-z]\/)?orchestrate\//;
    cloudflare = (h) => {
      const out = [];
      const t = h.title.trim();
      add(out, isCfTitle(t, h.text) || t.includes("attention required! | cloudflare"), {
        signal: `title "${h.title.trim()}"`,
        interstitial: true
      });
      add(out, selHas(h, "#challenge-form"), { signal: "#challenge-form", interstitial: true });
      add(out, urlHas(h, "cf-chl") || urlHas(h, "__cf_chl"), { signal: "cf-chl", interstitial: true });
      const platform = h.urls.filter((u) => u.includes("/cdn-cgi/challenge-platform/") && !u.includes("turnstile"));
      add(
        out,
        platform.some((u) => CF_ORCHESTRATE.test(u)),
        { signal: "/cdn-cgi/challenge-platform/ orchestrate", interstitial: true }
      );
      add(
        out,
        platform.some((u) => !CF_ORCHESTRATE.test(u)),
        { signal: "/cdn-cgi/challenge-platform/", weak: true }
      );
      add(
        out,
        h.cookies.some((c) => c.startsWith("cf-chl") || c.startsWith("__cf_chl")),
        { signal: "cf-chl cookie", weak: true }
      );
      add(out, selHas(h, ".cf-turnstile"), { signal: ".cf-turnstile", widget: true });
      add(out, frameHas(h, "challenges.cloudflare.com"), { signal: "challenges.cloudflare.com frame", widget: true });
      add(out, scriptHas(h, "challenges.cloudflare.com"), { signal: "challenges.cloudflare.com script", weak: true });
      return out;
    };
    perimeterx = (h) => {
      const out = [];
      add(out, selHas(h, "px-captcha"), { signal: "#px-captcha", interstitial: true });
      add(out, h.text.includes("press & hold") || h.text.includes("appuyez et maintenez"), { signal: "Press & Hold", interstitial: true });
      add(out, urlHas(h, "captcha.px-cdn.net"), { signal: "captcha.px-cdn.net", widget: true });
      const tag = urlHas(h, "px-cdn.net") ?? urlHas(h, "px-cloud.net");
      add(out, tag, { signal: "px script", weak: true });
      add(
        out,
        h.cookies.some((c) => c === "_px3" || c === "_pxvid" || c === "_pxhd"),
        { signal: "_px cookie", weak: true }
      );
      return out;
    };
    akamai = (h) => {
      const out = [];
      add(out, h.title.includes("access denied") && h.text.includes("reference #"), { signal: "Access Denied + Reference #", interstitial: true });
      add(out, urlHas(h, "sec-if-cpt") || selHas(h, "sec-if-cpt") || selHas(h, "sec-cpt"), { signal: "sec-if-cpt", interstitial: true });
      add(out, urlHas(h, "edgesuite.net") || h.text.includes("edgesuite.net"), { signal: "edgesuite.net" });
      add(out, h.cookies.includes("sec_cpt"), { signal: "sec_cpt cookie", weak: true });
      return out;
    };
    imperva = (h) => {
      const out = [];
      add(out, h.text.includes("incapsula incident id"), { signal: "Incapsula incident ID", interstitial: true });
      add(out, urlHas(h, "_incapsula_resource") || h.text.includes("_incapsula_resource"), { signal: "_Incapsula_Resource", weak: true });
      add(
        out,
        h.cookies.some((c) => c.startsWith("incap_ses")),
        { signal: "incap_ses cookie", weak: true }
      );
      return out;
    };
    arkose = (h) => {
      const out = [];
      const f = frameHas(h, "arkoselabs.com") ?? frameHas(h, "funcaptcha");
      add(out, f, { signal: f?.includes("funcaptcha") ? "funcaptcha" : "arkoselabs.com", widget: true });
      add(out, scriptHas(h, "arkoselabs.com") ?? scriptHas(h, "funcaptcha"), { signal: "arkose script", weak: true });
      return out;
    };
    hcaptcha = (h) => {
      const out = [];
      add(out, frameHas(h, "hcaptcha.com"), { signal: "hcaptcha.com frame", widget: true });
      add(out, scriptHas(h, "hcaptcha.com"), { signal: "hcaptcha.com script", weak: true });
      add(out, selHas(h, ".h-captcha"), { signal: ".h-captcha", widget: true });
      return out;
    };
    recaptcha = (h) => {
      const out = [];
      add(out, frameHas(h, "google.com/recaptcha") || frameHas(h, "recaptcha.net"), { signal: "recaptcha frame", widget: true });
      add(out, scriptHas(h, "google.com/recaptcha") || scriptHas(h, "recaptcha.net"), { signal: "recaptcha script", weak: true });
      add(out, selHas(h, ".g-recaptcha"), { signal: ".g-recaptcha", widget: true });
      return out;
    };
    VENDORS2 = [
      ["datadome", datadome],
      ["cloudflare", cloudflare],
      ["perimeterx", perimeterx],
      ["akamai", akamai],
      ["imperva", imperva],
      ["arkose", arkose],
      ["hcaptcha", hcaptcha],
      ["recaptcha", recaptcha]
    ];
    GENERIC_PHRASES = [
      "captcha",
      "are you a robot",
      "are you human",
      "verify you are human",
      "verify you're human",
      "unusual traffic",
      "checking your browser",
      "verifiez que vous etes humain",
      "je ne suis pas un robot"
    ];
    PROBE_TIMEOUT_MS2 = 3e3;
    PROBE = `(() => {
  const sel = ${JSON.stringify(CHALLENGE_SELECTORS)}.filter((s) => { try { return !!document.querySelector(s); } catch { return false; } });
  const nav = performance.getEntriesByType("navigation")[0];
  return {
    url: location.href,
    title: document.title || "",
    text: (document.body ? document.body.innerText : "").slice(0, 4096),
    scriptUrls: Array.from(document.scripts, (s) => s.src).filter(Boolean),
    iframeSrcs: Array.from(document.querySelectorAll("iframe"), (f) => f.src).filter(Boolean),
    cookieNames: (() => { try { return document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter(Boolean); } catch (e) { return []; } })(),
    selectors: sel,
    status: nav && nav.responseStatus > 0 ? nav.responseStatus : undefined,
  };
})()`;
    strings = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  }
});
function sentences(text) {
  const out = [];
  for (const line of text.split("\n")) {
    const links = line.includes("](") && ONLY_LINKS.test(line.replace(LEAD, ""));
    const flat2 = line.replace(LINK, "$1").replace(/[*_`]{1,3}/g, "").replace(/[’ʼ]/g, "'").replace(/\s+/g, " ");
    for (const s of flat2.split(/(?<=[.!?…])\s+|(?<=[。！？])/)) {
      const t = s.replace(LEAD, "").replace(HOST_FIRST, "").trim();
      if (/[\p{L}\p{N}]/u.test(t)) out.push({ text: t, links });
    }
  }
  return out;
}
function speaks(text, voice, share = 1) {
  const t = text.trim();
  if (!t || t.length > MAX_CHARS) return false;
  let said = 0;
  let other = 0;
  for (const s of sentences(t)) {
    if (!TITLED.test(s.text) && tries(voice.says, s.text)) said += s.text.length;
    else if (!s.links && !BARE_HOST.test(s.text) && !tries(voice.goesWith, s.text)) other += s.text.length;
  }
  return said > 0 && other <= said * share;
}
function standIn(text, signs = {}) {
  const title = (signs.title ?? "").split(/\s+[|·–—-]\s+/).map((t) => t.trim());
  const told = (voice) => speaks(text, voice, title.some((t) => t && !TITLED.test(t) && tries(voice.says, t)) ? TITLE_SHARE : 1);
  const first = sentences(text.slice(0, MAX_CHARS));
  if (told(SIGN_IN) && (signs.password || signs.door || ASKS_SECRET.test(text) || first.some((s) => tries(COME_IN_TO_READ, s.text))))
    return { kind: "sign-in", status: 0, what: "a sign-in page" };
  if (told(DEAD)) return { kind: "dead", status: statusIn(text), what: "an error page: there is no such page" };
  const refused = told(REFUSED);
  const toolSpeaks = speaks(text, TOOL) || text.trim().length <= TOOL_MAX_CHARS && first[0] !== void 0 && !/^\s*#/.test(text) && /[.:!)]$/.test(first[0].text) && !TITLED.test(first[0].text) && tries(TOOL.says, first[0].text);
  if (refused || toolSpeaks) {
    const status = statusIn(text);
    if (status === 404 || status === 410) return { kind: "dead", status, what: "an error: there is no such page" };
    if (status === 401) return { kind: "sign-in", status, what: "an error: it asks for an account" };
    if (status === 402) return { kind: "paywall", status, what: "an error: it is paid for" };
    const later = status === 408 || status === 429 || status >= 500 || /\btim(?:ed|e) ?-?out\b|unavailable|overloaded|econn|enotfound|eai_again/i.test(text.slice(0, 600));
    return { ...later ? {} : { kind: "refused" }, status, what: refused ? "an error page" : "its own failure to read it" };
  }
  if (speaks(text, SHELL)) return { status: 0, what: "a page that asks for JavaScript or cookies" };
  return void 0;
}
var MAX_CHARS;
var opens;
var LEAD;
var LINK;
var ONLY_LINKS;
var HOST_FIRST;
var TITLED;
var BARE_HOST;
var bare;
var tries;
var HUMAN;
var CHECK;
var isCheckSpeaking;
var PLACE;
var ACCOUNT;
var SECRET2;
var COME_IN;
var SIGN_IN;
var ASKS_SECRET;
var COME_IN_TO_READ;
var DEAD;
var REASON;
var REFUSED;
var REACH;
var TARGET;
var TOOL;
var TOOL_MAX_CHARS;
var SHELL;
var TITLE_SHARE;
var statusIn;
var init_stand_in = __esm({
  "src/stand-in.ts"() {
    "use strict";
    MAX_CHARS = 4e3;
    opens = (...patterns) => new RegExp(`^(?:${patterns.join("|")})`, "i");
    LEAD = /^[\s#*_|]+/;
    LINK = /!?\[([^[\]]*)\]\([^()\s]*\)/g;
    ONLY_LINKS = /^(?:[-+•·|,/\s]|\d+\.\s|!?\[[^[\]]*\]\([^()\s]*\))+$/;
    HOST_FIRST = new RegExp("^[\\w-]+(?:\\.[\\w-]+)+ (?=\\p{Lu})", "u");
    TITLED = /[:—–-] ?(?:how|what|why|when|who|comment|pourquoi|quand|wie|warum|como|por que)\b/i;
    BARE_HOST = /^(?:https?:\/\/)?[\w-]+(?:\.[\w-]+)+\/?$/;
    bare = (s) => s.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "");
    tries = (re, s) => !!re && (re.test(s) || re.test(bare(s)));
    HUMAN = "(?:an? )?(?:human|person|robot|bot|real)";
    CHECK = {
      says: opens(
        `(?:please |to continue,? |let's )*(?:verify|confirm|prove)(?: that)? (?:you are|you're|you aren't|your)(?: not)? ?(?:${HUMAN}|identity|browser)`,
        `(?:in order to .{1,30}, )?(?:we|[\\w.-]+\\.\\w+|this (?:site|website)) (?:just |first |now )*(?:needs?|has|have|wants?|must)(?: to)? (?:verify|confirm|check|be sure|make sure|ensure|review)\\b.*(?:\\b${HUMAN}\\b|your (?:browser|connection))`,
        "verifying (?:that )?(?:you|your|the|if)\\b",
        "checking (?:your|if|that|whether|the)\\b",
        `(?:making|ensuring|we're making) (?:sure )?(?:that )?you(?:'re| a?re)? not a (?:ro)?bot`,
        `are you (?:really )?${HUMAN}\\W*$`,
        "i(?:'m| am) (?:not a robot|a? ?human)",
        "(?:human|security|browser|bot|robot|captcha|anti-bot) (?:check|verification|challenge)(?: (?:in progress|required|needed))?\\W*$",
        "(?:additional )?(?:security )?(?:check|verification) (?:is )?required",
        "(?:please )?(?:complete|solve|solving|pass|finish) (?:the|this|a|an)\\b.*(?:action|challenge|captcha|check|verification|puzzle)",
        "press (?:&|and) hold(?: the button)?(?: to (?:confirm|verify|prove|continue).*)?\\W*$",
        "(?:please )?(?:enter|type|retype) the (?:characters|letters|text|words|code) (?:you see|shown|displayed|below|in the image|above)",
        "please enable js and disable any ad ?blocker",
        "(?:our|the) (?:systems?|network) (?:has|have) detected unusual",
        "(?:we've|we have|we) (?:detected|noticed) (?:some )?(?:unusual|suspicious|automated)",
        "(?:unusual|suspicious|automated) (?:traffic|activity|requests?) (?:from|detected)",
        "(?:you are|you're) seeing this (?:page )?because the administrator of this website has set up",
        "attention required! \\| cloudflare",
        "this (?:page|website|site|step|check|challenge) (?:checks to see|verifies|is checking|uses a security service|is displayed while)\\b",
        "a required part of this site couldn't load",
        "pardon our interruption",
        // The titles its script writes for Cloudflare's own page, with their ellipsis.
        "(?:just a moment|one moment,? please|un instant|nur einen moment|un momento|um momento)\\s?(?:\\.{3}|\u2026)$",
        // French, German, Spanish, Italian, Portuguese.
        "(?:veuillez )?(?:verifie[zr]|confirme[zr]|prouve[zr]) que vous (?:etes|n'etes)",
        "(?:je ne suis pas un robot|etes-vous un (?:humain|robot)|verification (?:de securite|que vous|humaine))",
        "(?:[\\w.-]+\\.\\w+ doit|nous devons|nous voulons) (?:verifier|nous assurer)|verification (?:de votre navigateur|en cours)",
        "entrez les caracteres affiches",
        "(?:bitte )?(?:bestatigen|beweisen) sie,? (?:bitte )?,?dass sie",
        "(?:uberprufung|wir uberprufen|ihr browser wird)\\b.*(?:mensch|browser|sicherheit)",
        "(?:por favor,? )?(?:verifi(?:que|car|ca)|confirme|demuestre) que (?:usted |voce )?(?:no )?(?:es|eres|e|nao e)\\b",
        "verifica(?:re)? (?:di essere|che sei)",
        // Japanese, Chinese, Korean.
        ".{0,12}\u4EBA\u9593\u3067\u3042\u308B\u3053\u3068\u3092",
        "\u8BF7(?:\u9A8C\u8BC1|\u786E\u8BA4|\u5B8C\u6210).{0,6}(?:\u771F\u4EBA|\u9A8C\u8BC1)",
        "\u8ACB(?:\u9A57\u8B49|\u78BA\u8A8D|\u5B8C\u6210).{0,6}(?:\u4EBA\u985E|\u771F\u4EBA|\u9A57\u8B49)",
        ".{0,8}(?:\uC0AC\uB78C\uC778\uC9C0|\uB85C\uBD07\uC774 \uC544\uB2D9\uB2C8\uB2E4)"
      ),
      goesWith: opens(
        "(?:just a |one )?moment\\b",
        "(?:please )?(?:wait|stand by|be patient)\\b",
        "loading|calculating|redirecting|success\\W*$",
        "attention required",
        "(?:please )?(?:enable|turn on|allow|disable)\\b.*(?:javascript|js|cookies|jshelter|blocker|plugin|extension)",
        "javascript|cookies (?:are|must)",
        "(?:sadly, )?(?:you|your browser)\\b.*(?:javascript|cookies|redirect|requested content)",
        "(?:in order to|to) (?:continue|proceed|regain access|access|protect|prevent|discuss|do this)",
        "(?:cloudflare )?(?:ray|incident|request|event|block|support|reference|session|error|ref)(?: (?:id|code|number|no\\.)\\b|\\s*[:#])",
        "(?:your |client )?ip(?: address)?\\s*[:#]",
        "(?:performance|security|protected|powered|secured)(?: (?:&|and) security)? by\\b",
        "ddos protection|bot (?:protection|management)|access (?:is )?(?:temporarily )?restricted",
        "(?:the|this|your) (?:process|check|verification|request|requests|access|block|page|traffic|website|browser|computer)\\b.*(?:automatic|automated|seconds|robot|\\bbots?\\b|malicious|expire|redirect|restricted|anubis version|blocked)",
        "why (?:did|do|am|is|have|was) (?:i|this|you)\\b|what (?:can|should) i do",
        "if (?:you|this|the)\\b.*(?:connection|network|administrator|human|persist|problem|continue|again|robot|bot|javascript|page)",
        "access to this (?:page|site) has been denied|this requires javascript|begin\\W*$",
        "as you were browsing|there are a few reasons|you've disabled|you're a power user|a third-party browser plug-?in",
        "in the meantime|completing the captcha|sometimes you may",
        "(?:please )?(?:try again|refresh|reload|contact|go back|email|click|tap|tick|check the box|slide|drag)\\b",
        "learn more|privacy|terms|cookies?(?: policy| settings)?\\W*$|(?:\xA9|copyright)|need help|help\\W*$|contact us\\W*$|log in|sign in|create account",
        // Anubis explaining itself.
        "this can and does cause downtime|anubis (?:is a compromise|uses a proof-of-work scheme)|the idea is that at individual scales",
        "ultimately, this is a (?:placeholder|hack)|please note that anubis|mascot design|protected by anubis|this website is running anubis"
      )
    };
    isCheckSpeaking = (text, beside = "nothing") => speaks(text, CHECK, beside === "nothing" ? 1 : 2);
    PLACE = "(?:page|url|link|address|site|website|article|document|file|content|resource|request)";
    ACCOUNT = "(?:e-?mail|user ?name|user id|login|identifiant|adresse e-?mail|benutzername|usuario|correo(?: electronico)?|phone)(?:(?: address)?(?: or (?:e-?mail|user ?name|phone)(?: address| number)?)?)?";
    SECRET2 = "(?:password|pass ?code|mot de passe|passwort|kennwort|contrasena|senha|parola d'ordine)";
    COME_IN = "(?:sign|log) ?(?:in|on)|se connecter|connexion|connectez-vous|identifiez-vous|anmelden|einloggen|iniciar sesion|inicia sesion|accedi|entrar";
    SIGN_IN = {
      says: opens(
        `(?:please )?(?:${COME_IN})(?: (?:here|now|below|first|required|page))?\\W*$`,
        `(?:please )?(?:${COME_IN}),? (?:to|with|using|or|a|pour|avec|um|mit|para|con)\\b`,
        `(?:you (?:must|need to|have to)|please|members? (?:must|only)) (?:be )?(?:sign|log)(?:ged)? ?in\\b`,
        `${ACCOUNT}\\s*[*:]*$`,
        `(?:enter |your |votre |ihr |su |tu )*${SECRET2}\\s*[*:]*$`,
        "(?:forgot(?:ten)?|lost|reset)\\b.*(?:password|username)|mot de passe oublie|passwort vergessen|(?:olvidaste|has olvidado|olvido)\\b"
      ),
      goesWith: opens(
        "(?:remember me|keep me (?:signed|logged) in|stay signed in|show(?: password)?|rester connecte|angemeldet bleiben)",
        "(?:new (?:here|to)|don't have an account|no account|not a member|need an account|already have|create (?:an? )?(?:new )?account|register|sign up|join)\\b",
        "(?:continue|sign in|log in) with\\b|or\\W*$|ou\\W*$|oder\\W*$",
        "(?:by (?:signing|logging|continuing|clicking))\\b|this site is protected by|(?:privacy|terms|help|contact|cookies?|home|welcome(?: back)?)\\b.{0,30}$|(?:\xA9|copyright)",
        "creer un compte|s'inscrire|konto erstellen|registrieren|crear (?:una )?cuenta|registrate"
      )
    };
    ASKS_SECRET = new RegExp(`(?:^|\\n)[\\s#*_]*(?:(?:enter|your|votre|ihr|su|tu) )*${SECRET2}\\s*[*:]*\\s*(?:\\n|$)`, "i");
    COME_IN_TO_READ = opens(
      `(?:you (?:must|need to|have to)|please|members? (?:must|only)) (?:be )?(?:sign|log)(?:ged)? ?in\\b`,
      `(?:please )?(?:${COME_IN}),? (?:to|pour|um|para)\\b.*(?:continu|read|view|access|see|proceed|lire|acced|lesen|leer|ver)`
    );
    DEAD = {
      says: opens(
        "(?:oops|whoops|sorry|error|http|status)?[\\s!,.:-]*(?:error )?(?:code )?(?:404|410)(?: error)?(?:[\\s:.,!\u2014\u2013-]+(?:error|not found|gone|page not found|file not found|oops)[\\s\\S]{0,20})?\\W*$",
        `(?:oops|whoops|sorry)?[\\s!,.:-]*(?:${PLACE} )?(?:not found|gone)(?: \\(?(?:404|410)\\)?)?\\W*$`,
        `(?:oops|whoops|sorry|unfortunately)?[\\s!,.:-]*(?:but )?(?:the|this|that) (?:requested )?${PLACE}\\b.{0,80}?(?:(?:could not|couldn't|can't|cannot|can not|was not|wasn't) (?:be )?found|(?:does not|doesn't|no longer) exists?|(?:is|has been|was|may have been) (?:no longer available|removed|deleted|moved))(?: (?:on|at|or|from) .{0,60})?\\W*$`,
        `(?:oops|whoops|sorry|unfortunately)?[\\s!,.:-]*(?:but )?we (?:can't|cannot|couldn't|could not|can not) find (?:the|that|this|a) ${PLACE}`,
        "page (?:introuvable|non trouvee)|(?:la|cette) page\\b.{0,60}(?:n'existe pas|n'existe plus|introuvable)|erreur 404",
        "seite (?:wurde )?nicht gefunden|die (?:angeforderte )?seite\\b.{0,60}(?:nicht gefunden|existiert nicht)|fehler 404",
        "pagina no encontrada|la pagina\\b.{0,60}no (?:existe|se encuentra)|pagina non trovata|pagina nao encontrada"
      ),
      goesWith: opens(
        "(?:oops|whoops|sorry|uh-oh)\\W*$",
        "(?:it|the (?:page|link|url|address))\\b.*(?:moved|removed|deleted|renamed|mistyped|incorrect|broken|expired)",
        "(?:please )?(?:check|try|go|return|back|visit|use|search|head|take me|start)\\b",
        "(?:if you|perhaps|maybe|you (?:may|can|might))\\b.*(?:page|url|address|link|search|home|typed|mistyped)",
        "additionally, a 404|nginx|apache|microsoft-iis|cloudflare|(?:\xA9|copyright)|home(?:page)?\\W*$|contact(?: us)?\\W*$|error\\W*$"
      )
    };
    REASON = "(?:unauthorized|forbidden|access denied|blocked|payment required|too many requests|(?:internal )?server error|bad gateway|(?:service )?(?:temporarily )?unavailable|gateway time-?out|bad request|method not allowed|unavailable for legal reasons)";
    REFUSED = {
      says: opens(
        `(?:error |http |status |code )*(?:4\\d\\d|5\\d\\d)?[\\s:\u2014\u2013-]*${REASON}\\W*$`,
        "(?:error |http |status |code )+[45]\\d\\d\\W*$",
        "(?:access|permission) (?:to this (?:page|site|resource) )?(?:is |has been |was )?denied",
        "(?:you don't|you do not) have (?:permission|access|authorization)\\b",
        "(?:sorry, )?you (?:have been|are|were) (?:blocked|unable to access|denied|banned)",
        "(?:your|this|the) (?:access|request|ip(?: address)?|connection) (?:to .{1,60} )?(?:was|has been|is|could not be) (?:blocked|denied|refused|rejected|forbidden|satisfied)",
        "(?:the|this) (?:site|server|website|service|page) (?:is (?:temporarily |currently )?(?:unavailable|down|overloaded)|(?:encountered|returned) an? .{0,20}error)",
        "acces (?:refuse|interdit)|zugriff verweigert|acceso denegado"
      ),
      goesWith: opens(
        "(?:cloudflare )?(?:ray|incident|request|event|block|support|reference|error|ref)(?: (?:id|code|number|no\\.)\\b|\\s*[:#])",
        "(?:your |client )?ip(?: address)?\\s*[:#]|https?:\\/\\/errors\\.edgesuite\\.net",
        "why (?:have|was|am) i\\b|what can i do|this website is using a security service|the action you just performed|there are several actions",
        "you can (?:email|contact)|please (?:include|try|contact|check|wait|come back)|try again|(?:performance|security)\\b.* by\\b",
        "nginx|apache|varnish|cloudflare|openresty|(?:\xA9|copyright)|generated by cloudfront|(?:if|we can't connect)\\b.*(?:server|again|later|administrator|owner)"
      )
    };
    REACH = "(?:fetch|access|retrieve|open|read|load|browse|get|view|visit|reach|connect to|scrape|download|crawl)(?:ing)?";
    TARGET = `(?:.{0,40}\\b${PLACE}s?\\b|it\\b|https?:\\/\\/)`;
    TOOL = {
      says: opens(
        `(?:(?:i'm |i am |we're |we are )?(?:very |so )?sorry,?(?: but)? |unfortunately,? |i apologi[sz]e,?(?: but)? |it (?:seems|looks like|appears)(?: that)? )*(?:i|we)(?:'m| am|'re| are| was| were)? (?:currently )?(?:unable|not able|can't|cannot|couldn't|could not|can not|failed|wasn't able|weren't able|do not have|don't have)(?: to| the ability to| access to)?(?: directly| successfully)? (?:${REACH}|web|internet)?\\s?${TARGET}`,
        `(?:error|failed|unable|failure|could not|couldn't|cannot|can't)[\\s:]+(?:to |while |when |during )?(?:${REACH})\\b`,
        "(?:the )?(?:fetch|request|navigation|page load|tool call|webfetch|connection)(?: to .{1,80})? (?:failed|was blocked|was refused|was denied|timed out|errored|returned (?:an? )?(?:error|http|status|[45]\\d\\d)|has been blocked)",
        "(?:the )?(?:site|page|server|website|url|link)\\b.{0,60}(?:returned|responded with|gave|answered with) (?:an? )?(?:http |error |status |code )*(?:error|[45]\\d\\d)",
        "(?:request|error|fetch|http)\\b.{0,20}(?:failed with )?status(?: code)?:? [45]\\d\\d",
        "(?:typeerror: )?fetch failed|(?:net::)?err_[a-z_]+|(?:error: )?(?:get|read|connect)[a-z]* e(?:notfound|connrefused|connreset|timedout|ai_again)",
        "(?:operation|request|navigation)? ?tim(?:ed|e) ?-?out\\b"
      ),
      goesWith: opens(
        "(?:this|it|that) (?:may|might|could|is likely|is probably|appears|seems|is|usually|typically)\\b",
        "(?:would|could|can|do) you\\b|(?:you|if you)\\b.*(?:paste|copy|share|try|visit|open|provide|browser|directly|url)|let me know|please\\b|(?:i can|i could|i'd) (?:help|try|still)|alternatively",
        "(?:the )?(?:site|page|server|website|url|link|request|error|reason|status)\\b.*(?:block|bot|robots|login|sign|denied|refus|restrict|unavailable|403|404|401|429|50\\d|captcha|paywall)"
      )
    };
    TOOL_MAX_CHARS = 800;
    SHELL = {
      says: opens(
        "(?:please |you need to |you must )?(?:enable|turn on|activate) (?:javascript|js|cookies)\\b",
        "(?:sorry, )?(?:this|our|the) (?:app|application|site|website|page)\\b.{0,60}(?:requires|needs|without|doesn't work|does not work|won't work)\\b.{0,20}(?:javascript|cookies)",
        "(?:it (?:looks|seems) like |we've detected that )?(?:javascript|cookies) (?:is|are|must be|has been) (?:disabled|required|not enabled|enabled|turned off)",
        "(?:we're sorry but )?\\S+ doesn't work properly without javascript",
        "your browser (?:does not|doesn't) (?:support|accept|have) (?:javascript|cookies)"
      ),
      goesWith: opens("(?:please )?(?:enable|reload|refresh|wait|try|continue|click)\\b|loading|to continue|(?:\xA9|copyright)|if (?:you|this)\\b")
    };
    TITLE_SHARE = 8;
    statusIn = (text) => Number(/(?<![\d.])(4\d\d|5\d\d)(?![\d.,]*\d)/.exec(text.slice(0, 600))?.[1] ?? 0);
  }
});
var CHALLENGE_URLS;
var GOOGLE_HOST;
var GOOGLE_GATE;
var init_challenge_url = __esm({
  "src/challenge-url.ts"() {
    "use strict";
    CHALLENGE_URLS = [
      [/\/apology_objects?\//i, "akamai"],
      // fda.gov and other Akamai-fronted sites: abuse-detection-apology.html
      [/\/abuse[-_]detection\b/i, "generic"],
      [/\/verify[-_]human\//i, "generic"],
      // developer.apple.com/forums/verify-human/verify.html
      [/\/cdn-cgi\/challenge-platform\//i, "cloudflare"],
      [/[?&]__cf_chl_\w*=/i, "cloudflare"],
      [/\/\.within\.website\/x\/cmd\/anubis\//i, "anubis"],
      [/\/\.well-known\/sgcaptcha\b/i, "generic"],
      // SiteGround
      [/\/_incapsula_resource\b/i, "imperva"],
      [/\/distil_r_(?:captcha|blocked)\b/i, "generic"],
      // Distil
      [/\/px\/captcha(?:-v\d+)?\//i, "perimeterx"],
      // skyscanner.fr/sttc/px/captcha-v2/index.html
      // A gate at the site's root; anywhere deeper (/wiki/CAPTCHA) it is a topic.
      [/^\/(?:captcha|bot[-_]?check|are[-_]you[-_](?:a[-_])?(?:human|robot))(?:\/|\.html?\b|$|\?)/i, "generic"]
    ];
    GOOGLE_HOST = /(?:^|\.)google\.[a-z]{2,3}(?:\.[a-z]{2})?$/i;
    GOOGLE_GATE = /^\/(?:sorry|sgsync)(?:\/|\?|$)/i;
  }
});
function asksForAHuman(c) {
  return c.blocking && !c.signals.every((s) => /^status \d+ with almost no text$|^Access Denied \+ Reference #$|^edgesuite\.net$/.test(s));
}
function provenByMarkup(signals) {
  return signals.some((s) => !WORDED.test(s) && !TAGGED.test(s));
}
var CHALLENGE_HEADERS;
var SCAN_CHARS;
var PAGE_TEXT;
var INLINE;
var GATE_PHRASE;
var asksTheVisitor;
var TYPED_INPUT;
var WORDED;
var TAGGED;
var DENIED;
var init_human_check = __esm({
  "src/human-check.ts"() {
    "use strict";
    init_challenge();
    init_html();
    init_entities();
    init_junk();
    init_stand_in();
    init_challenge_url();
    CHALLENGE_HEADERS = [
      ["cf-mitigated", /^challenge$/i, "cloudflare"],
      ["x-vercel-mitigated", /^challenge$/i, "vercel"],
      ["x-amzn-waf-action", /^(?:challenge|captcha)$/i, "aws-waf"]
    ];
    SCAN_CHARS = 262144;
    PAGE_TEXT = 1500;
    INLINE = [
      [/\b_cf_chl_opt\s*=/, "cloudflare", "_cf_chl_opt"],
      [/\/cdn-cgi\/challenge-platform\/(?:h\/[a-z]\/)?orchestrate\//, "cloudflare", "challenge-platform orchestrate"],
      [/\bcaptcha-delivery\.com\b/, "datadome", "captcha-delivery.com"],
      [/\bgokuProps\s*=/, "aws-waf", "gokuProps"],
      [/\/\.well-known\/vercel\/security\//, "vercel", "vercel security checkpoint"]
    ];
    GATE_PHRASE = /\b(?:verify(?:ing)?|confirm|prove) (?:that )?(?:you are|you're) (?:a )?human\b|\bverifying you are human\b|\bare you (?:a )?(?:human|robot)\b|\bchecking your browser\b|\bverif(?:iez|ier|ication) que vous etes (?:un )?humain\b|\bbestatigen sie, dass sie ein mensch sind\b|\bverifi(?:que|car|ca) que (?:usted )?(?:es|eres) (?:un )?humano\b|人間であることを(?:確認|検証)|请(?:验证|确认)您是真人|請(?:驗證|確認)您是(?:人類|真人)/i;
    asksTheVisitor = (text) => GATE_PHRASE.test(text) || GATE_PHRASE.test(text.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), ""));
    TYPED_INPUT = /* @__PURE__ */ new Set(["", "text", "email", "password", "search", "tel", "url", "number"]);
    WORDED = /^title "| mentions "|^Press & Hold$|^Incapsula incident ID$|^edgesuite\.net$/;
    TAGGED = /^\/cdn-cgi\/challenge-platform\/$| (?:script|cookie)$|^_Incapsula_Resource$/;
    DENIED = /\bsorry, you have been blocked\b|\byou are unable to access\b/i;
  }
});
function signInPage(asked, res) {
  const from = parsed2(asked);
  const to = parsed2(res.url);
  if (!from || !to || isDoor(from)) return void 0;
  const refused = res.status >= 400 && res.status < 500 && res.status !== 404 && res.status !== 410 && !TRANSIENT.has(res.status);
  const password = PASSWORD_FIELD.test(res.body ?? "");
  const door = isDoor(to) || password && SIGN_IN_WORD.test(to.pathname) && !readsLong(res.body) && standIn(htmlToText(res.body), { password, door: true })?.kind === "sign-in";
  const signals = [door ? "sign-in address" : "", password ? "password field" : ""].filter(Boolean);
  const form = () => password && !readsLong(res.body ?? "");
  if (door ? refused || SIGN_IN_HOST.test(to.hostname) || form() : refused && password)
    return { kind: "sign-in", status: res.status, finalUrl: res.url, signals };
  return void 0;
}
var TRANSIENT;
var paidNote;
var DOOR;
var SIGN_IN_PATH;
var SIGN_IN_WORD;
var SIGN_IN_HOST;
var PASSWORD_FIELD;
var SIGN_IN_PAGE_MAX;
var readsLong;
var parsed2;
var isDoor;
var signInNote;
var NEVER_REGISTERED;
var REGISTRY_TIMEOUT_MS;
var KEPT;
var answers;
var init_obstacle = __esm({
  "src/obstacle.ts"() {
    "use strict";
    init_fetch();
    init_html();
    init_stand_in();
    TRANSIENT = /* @__PURE__ */ new Set([408, 425, 429]);
    paidNote = (url) => `${url} declares itself paid content, so this text may be only the part shown before its paywall.`;
    DOOR = "(?:log-?in|log-?on|sign-?in|sign-?on|sso|connexion|anmelden|idp|saml2?|oauth2?|authenticate|authorize)";
    SIGN_IN_PATH = new RegExp(`/(?:[a-z0-9]{1,12}[-_.])?${DOOR}(?:[-_.](?:page|form|required|redirect|start|gate))?(?:\\.[a-z]{2,5})?(?:/|$)`, "i");
    SIGN_IN_WORD = new RegExp(`[/_.-]${DOOR}(?:[/_.-]|$)`, "i");
    SIGN_IN_HOST = /^(?:accounts|auth|cas|idp|login|signin|sso)\./i;
    PASSWORD_FIELD = /<input\b[^<>]*\btype\s*=\s*["']?password\b/i;
    SIGN_IN_PAGE_MAX = 5e3;
    readsLong = (html) => html.length > SIGN_IN_PAGE_MAX && collapsedLength(dropElements(html, METADATA_HIDDEN), 0, void 0, true) > SIGN_IN_PAGE_MAX;
    parsed2 = (u) => {
      try {
        return new URL(u);
      } catch {
        return void 0;
      }
    };
    isDoor = (u) => SIGN_IN_HOST.test(u.hostname) || SIGN_IN_PATH.test(u.pathname);
    signInNote = (asked, finalUrl) => `${asked} led to a sign-in page (${finalUrl}): this is that page's text, not the one asked for.`;
    NEVER_REGISTERED = /^10\.5555\//;
    REGISTRY_TIMEOUT_MS = 5e3;
    KEPT = 500;
    answers = /* @__PURE__ */ new Map();
  }
});
var HTML_START;
var init_host_page = __esm({
  "src/host-page.ts"() {
    "use strict";
    init_fetch();
    init_human_check();
    init_html();
    init_obstacle();
    init_shared();
    init_stand_in();
    init_trim();
    init_url();
    HTML_START = /^\s*<(?:!doctype\s+html\b|html\b|head\b|body\b|article\b|main\b)/i;
  }
});
var DEFAULT_TTL_MS;
var namedCacheDir;
var ROUTE;
var TEXT_VARIANTS;
var MARKDOWN_VARIANTS;
var PLAIN2;
var sameFormat;
var PDF_CACHE_NS;
var DOC_CACHE_NS;
var VIDEO_CACHE_NS;
var HOST_CACHE_NS;
var DOCUMENT_NAMESPACES;
var WRITTEN_NAMESPACES;
var hashBody;
var ensured;
var announced;
var wouldRescue;
var wouldRender;
var WRITER_TMP;
var ORPHAN_GRACE_MS;
var init_cache = __esm({
  "src/cache.ts"() {
    "use strict";
    init_cache_mode();
    init_fetch();
    init_doc();
    init_video();
    init_firecrawl();
    init_host_page();
    init_html();
    init_obstacle();
    init_stand_in();
    init_url();
    init_no_write();
    init_private_dir();
    init_redact();
    init_brand();
    init_mode();
    init_junk();
    init_cache_mode();
    DEFAULT_TTL_MS = 24 * 60 * 60 * 1e3;
    namedCacheDir = () => env("CACHE_DIR") ?? brand().cacheDir;
    ROUTE = /^[^#]*(#(?:[!/]|(?!:~:)[^=&#]+=).*)$/s;
    TEXT_VARIANTS = ["", "consent", "full"];
    MARKDOWN_VARIANTS = ["md", "consent-md", "full-md"];
    PLAIN2 = [""];
    sameFormat = (variant) => MARKDOWN_VARIANTS.includes(variant) ? MARKDOWN_VARIANTS : TEXT_VARIANTS;
    PDF_CACHE_NS = "pdf";
    DOC_CACHE_NS = "doc";
    VIDEO_CACHE_NS = "video";
    HOST_CACHE_NS = "host";
    DOCUMENT_NAMESPACES = [PDF_CACHE_NS, DOC_CACHE_NS, VIDEO_CACHE_NS, "pdf-inspector", "pdftotext", "anydoc", "ocr"];
    WRITTEN_NAMESPACES = ["native", "firecrawl", "browser", ...DOCUMENT_NAMESPACES, HOST_CACHE_NS];
    hashBody = (text) => createHash4("sha256").update(text).digest("hex").slice(0, 16);
    ensured = /* @__PURE__ */ new Set();
    announced = /* @__PURE__ */ new Set();
    wouldRescue = (entry) => !entry.firecrawlTried && !entry.documentType && (entry.extractor ?? "native") === "native" && readFellShort(entry) !== void 0;
    wouldRender = (entry) => !entry.browserTried && !entry.documentType && ["native", "firecrawl"].includes(entry.extractor ?? "native") && worthRendering(entry) !== void 0;
    WRITER_TMP = /\.\d+\.\d+\.tmp$/;
    ORPHAN_GRACE_MS = 10 * 60 * 1e3;
  }
});
var FIRECRAWL_IMAGE_TAG;
var FIRECRAWL_IMAGE_DIGEST;
var FIRECRAWL_PLAYWRIGHT_DIGEST;
var FIRECRAWL_POSTGRES_DIGEST;
var FIRECRAWL_LOCAL_VERSION;
var init_firecrawl_pins = __esm({
  "src/firecrawl-pins.ts"() {
    "use strict";
    FIRECRAWL_IMAGE_TAG = "2.11.984";
    FIRECRAWL_IMAGE_DIGEST = "sha256:5623387f26458d55a15963feb3f40198f617cdfc0353918ab5060fe4dc9b432e";
    FIRECRAWL_PLAYWRIGHT_DIGEST = "sha256:937fd57c1f093a2117d40ce0493bee4c9743ecc37f79564653b67425750903d6";
    FIRECRAWL_POSTGRES_DIGEST = "sha256:c2e33ff3b8d462800132cb4d9d00ea0069fb046784a85b471293931386b35fc5";
    FIRECRAWL_LOCAL_VERSION = "0.1.1";
  }
});
function embedModel() {
  return env("EMBED_MODEL") ?? "nomic-embed-text";
}
var COMPOSE_YAML;
var SEARXNG_SETTINGS_YAML;
var FIRECRAWL_ENV;
var DEFAULT_PULL_TIMEOUT_MS;
var UP_TIMEOUT_MS;
var DOWN_TIMEOUT_MS;
var PS_TIMEOUT_MS;
var MODEL_PULL_TIMEOUT_MS;
var DAEMON_PROBE_TIMEOUT_MS;
var STACKS;
var STACK_SERVICES;
var SERVICE_PROFILES;
var LOCAL_BIN;
var LOCAL_PORT;
var LOCAL_BASE;
var LOCAL_UP_TIMEOUT_MS;
var LOCAL_STOP_WAIT_MS;
var AUTOSTART_RETRY_MS;
var AUTOSTART_WAIT_MS;
var AUTOSTART_POLL_MS;
var CLAIM_STALE_MS;
var UPKEEP_RETRY_MS;
var UPDATE_RETRY_MS;
var UPDATE_STALE_MS;
var UPDATE_TIMEOUT_MS;
var VERSION_TIMEOUT_MS;
var VERSION_RE;
var installedMemo;
var UPDATE_SCRIPT;
var PROBE_SCRIPT;
var init_stack = __esm({
  "src/stack.ts"() {
    "use strict";
    init_brand();
    init_cache();
    init_cache_mode();
    init_firecrawl();
    init_firecrawl_pins();
    COMPOSE_YAML = `# Optional, fully-local, no-API-key stack for a semantic mode, web
# search and content extraction. Start it with \`{{CLI}} semantic up\` (or
# \`docker compose --profile all up -d\`). The published bundle stays
# dependency-free \u2014 it only speaks HTTP to these containers on localhost;
# nothing here is required for Tier-1 retrieval.
#
# Profiles let you start subsets:
#   --profile semantic  \u2192 qdrant + ollama (vector search)
#   --profile search    \u2192 searxng (web discovery)
#   --profile all       \u2192 everything above
#   --profile extract   \u2192 firecrawl (content cleaning; \`{{CLI}} firecrawl up\`)
# \u2500\u2500 One stack, however many tools use it \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
# Any tool needing SearXNG or Firecrawl binds the SAME host ports. Run two from
# separate compose projects and only one can ever be up: the second fails with
# "port is already allocated", after leaving its sidecars running.
#
# So this file uses one fixed project name, one set of container names and one
# set of volumes. A second tool bringing the stack up is a no-op against the
# containers already running, and the whole thing costs one machine's worth of
# RAM rather than one per tool.
#
# WARNING: any tool shipping its own copy of these service blocks must keep them
# byte-identical. Docker compares the RESOLVED config, so a divergence makes an
# up from one recreate the other's running containers.

name: skills

services:
  # Vector database \u2014 Apache-2.0, self-hosted, no key.
  qdrant:
    image: qdrant/qdrant:v1.18.2
    container_name: skills-qdrant
    ports:
      - "127.0.0.1:6333:6333"
    volumes:
      - qdrant:/qdrant/storage
    restart: unless-stopped
    profiles: ["semantic", "all"]
    healthcheck:
      # The image ships no curl/wget \u2014 probe the REST port over bash's /dev/tcp.
      test: ["CMD-SHELL", "bash -c ':> /dev/tcp/127.0.0.1/6333' || exit 1"]
      interval: 30s
      timeout: 5s
      retries: 3
      start_period: 15s

  # Local embedding server \u2014 no key, no data leaves the machine. Pull the model
  # once: \`docker compose exec ollama ollama pull nomic-embed-text\`
  # (\`{{CLI}} semantic up\` does this for you).
  ollama:
    image: ollama/ollama:0.30.7
    container_name: skills-ollama
    ports:
      - "127.0.0.1:11434:11434"
    volumes:
      - ollama:/root/.ollama
    restart: unless-stopped
    profiles: ["semantic", "all"]
    healthcheck:
      test: ["CMD", "ollama", "list"]
      interval: 30s
      timeout: 5s
      retries: 3
      start_period: 15s

  # Self-hosted metasearch for keyless web discovery. JSON output is enabled in
  # docker/searxng/settings.yml so the engine can be queried programmatically.
  # Also backs Firecrawl's keyless /search through SEARXNG_ENDPOINT.
  searxng:
    image: searxng/searxng:2026.6.11-a1490676e
    container_name: skills-searxng
    ports:
      - "127.0.0.1:8888:8080"
    environment:
      - SEARXNG_BASE_URL=http://localhost:8888/
      # The image's entrypoint runs as root and, by default, chowns its config
      # mount to its own user (uid 977) \u2014 on Linux that is the host directory,
      # which then belongs to someone else, cannot even be read back, and the
      # stack refuses to be driven from it. Told not to, it only warns.
      - FORCE_OWNERSHIP=false
    volumes:
      # Read-only: the settings are this binary's, verified before every docker
      # call, and nothing in the container may change them \u2014 not the chown
      # above, nor the settings.yml.new it drops beside a file older than its
      # own template.
      - ./docker/searxng:/etc/searxng:ro
    restart: unless-stopped
    profiles: ["search", "all"]
    healthcheck:
      # busybox wget is in the image; /healthz answers on the container port.
      test: ["CMD-SHELL", "wget -qO- http://localhost:8080/healthz || exit 1"]
      interval: 30s
      timeout: 5s
      retries: 3
      start_period: 15s

  # Self-hosted Firecrawl \u2014 keyless content cleaning. Fetches a page with a real
  # browser and returns main-content markdown, which beats the built-in regex
  # HTML stripper on nav/cookie chrome and is the only way JS-rendered pages
  # yield any text at all. Keyless because USE_DB_AUTHENTICATION=false; see
  # docker/firecrawl/firecrawl.env for the tunables.
  #
  # Deliberately NOT in the "all" profile: it is ~3 GB of images and 5
  # containers, and \`{{CLI}} semantic up\` must stay cheap.
  #
  #   docker compose --profile search --profile extract up -d --wait
  firecrawl:
    image: ghcr.io/firecrawl/firecrawl:${FIRECRAWL_IMAGE_TAG}@${FIRECRAWL_IMAGE_DIGEST}
    container_name: skills-firecrawl
    ports:
      - "127.0.0.1:3002:3002"
    env_file:
      - ./docker/firecrawl/firecrawl.env
    environment:
      # Wiring lives here; tunables live in the env file above.
      - HOST=0.0.0.0
      - PORT=3002
      - ENV=local
      - REDIS_URL=redis://firecrawl-redis:6379
      - REDIS_RATE_LIMIT_URL=redis://firecrawl-redis:6379
      - PLAYWRIGHT_MICROSERVICE_URL=http://firecrawl-playwright:3000/scrape
      - POSTGRES_HOST=firecrawl-postgres
      - NUQ_RABBITMQ_URL=amqp://firecrawl-rabbitmq:5672
      # Keeps /search keyless by delegating to the searxng service above.
      # Unreachable when the \`search\` profile is down \u2014 Firecrawl then falls
      # back to DuckDuckGo on its own.
      - SEARXNG_ENDPOINT=http://searxng:8080
    command: node dist/src/harness.js --start-docker
    depends_on:
      firecrawl-redis:
        condition: service_started
      firecrawl-playwright:
        condition: service_started
      firecrawl-postgres:
        condition: service_started
      firecrawl-rabbitmq:
        condition: service_healthy
    restart: unless-stopped
    profiles: ["extract"]
    # The image ships no curl/wget, but it is a Node image \u2014 probe with node.
    healthcheck:
      test: ["CMD", "node", "-e", "fetch('http://127.0.0.1:3002/').then(r=>process.exit(r.status<500?0:1)).catch(()=>process.exit(1))"]
      interval: 15s
      timeout: 5s
      retries: 10
      start_period: 60s
    # Trimmed for a 16 GB laptop; upstream asks for 4 CPU / 8 GB. Measured at
    # 2.3 GB steady under 5 concurrent scrapes, so 3 GB was too tight a cap \u2014
    # MAX_RAM=0.8 in the env file makes Firecrawl self-throttle at ~3.2 GB
    # (through 2.10; 2.11 no longer reads it, and this cap is what bounds it).
    cpus: 2.0
    mem_limit: 4g
    memswap_limit: 4g

  # Headless-browser sidecar \u2014 this is what makes JS-rendered pages extractable.
  firecrawl-playwright:
    image: ghcr.io/firecrawl/playwright-service:latest@${FIRECRAWL_PLAYWRIGHT_DIGEST}
    container_name: skills-firecrawl-playwright
    environment:
      - PORT=3000
      - BLOCK_MEDIA=true
      - MAX_CONCURRENT_PAGES=4
    restart: unless-stopped
    profiles: ["extract"]
    cpus: 1.5
    mem_limit: 2g
    memswap_limit: 2g
    tmpfs:
      - /tmp/.cache:noexec,nosuid,size=512m

  firecrawl-redis:
    image: redis:alpine
    container_name: skills-firecrawl-redis
    command: redis-server --bind 0.0.0.0
    restart: unless-stopped
    profiles: ["extract"]

  firecrawl-rabbitmq:
    image: rabbitmq:3-management
    container_name: skills-firecrawl-rabbitmq
    restart: unless-stopped
    profiles: ["extract"]
    healthcheck:
      test: ["CMD", "rabbitmq-diagnostics", "-q", "check_running"]
      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 20s

  firecrawl-postgres:
    image: ghcr.io/firecrawl/nuq-postgres:latest@${FIRECRAWL_POSTGRES_DIGEST}
    container_name: skills-firecrawl-postgres
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=postgres
      - POSTGRES_DB=postgres
    volumes:
      - firecrawl_pg:/var/lib/postgresql/data
    restart: unless-stopped
    profiles: ["extract"]

volumes:
  qdrant:
  ollama:
  firecrawl_pg:
`;
    SEARXNG_SETTINGS_YAML = `# Minimal SearXNG config for keyless, self-hosted web discovery. The important
# bit is enabling the JSON output format so the CLI can query it
# programmatically (\`/search?format=json\`) \u2014 most PUBLIC instances disable it,
# which is why a local one ships here.
#
# The service names and ports below are deliberately stable, so several tools on
# one machine share a single container rather than each starting their own.
use_default_settings: true

server:
  # Override with a real random secret if you expose this beyond localhost.
  secret_key: "searxng-local-dev-change-me"
  # The limiter/bot-detection middleware answers 403 to format=json requests.
  limiter: false
  image_proxy: false

search:
  safe_search: 0
  autocomplete: ""
  formats:
    - html
    - json
`;
    FIRECRAWL_ENV = `# Tunables for the self-hosted Firecrawl stack (docker compose --profile extract).
# Wiring (hostnames, ports, SEARXNG_ENDPOINT) lives in docker-compose.yml and
# overrides anything set here.

# THIS is what makes the API keyless through 2.10. Turning it on would require a
# Supabase project; there is no reason to for a localhost stack. 2.11 dropped
# the setting: its open-source build has no authentication to turn on.
USE_DB_AUTHENTICATION=false

# Firecrawl's Rust PDF extractor, which is OFF by default upstream. Without it
# Firecrawl falls back to pdf-parse (JS) for PDFs. Still keyless: this is the
# local Rust path, not the MinerU / Fire PDF routes, which need API credentials.
# Reached as a rung of the PDF ladder when the built-in reader finds no text.
PDF_RUST_EXTRACT_ENABLE=true

# Postgres credentials for the bundled nuq-postgres container. It is not
# published on a host port, so these never leave the compose network.
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=postgres
POSTGRES_PORT=5432

# Admin queue dashboard at http://localhost:3002/admin/CHANGEME/queues
BULL_AUTH_KEY=CHANGEME

# Concurrency, trimmed for a laptop. Upstream defaults are 8/5/5/10 and assume
# a 4-CPU / 8-GB box; these keep the stack near ~4 GB total. Read through 2.10
# only, like MAX_CPU / MAX_RAM below: 2.11 runs NUQ_WORKER_COUNT scrape workers
# (5 by default) and is bounded by the container's cpus / mem_limit.
NUM_WORKERS_PER_QUEUE=2
MAX_CONCURRENT_JOBS=3
BROWSER_POOL_SIZE=2
CRAWL_CONCURRENT_REQUESTS=4

# Back off before the host runs out of headroom.
MAX_CPU=0.8
MAX_RAM=0.8

LOGGING_LEVEL=info
`;
    DEFAULT_PULL_TIMEOUT_MS = 12e5;
    UP_TIMEOUT_MS = 3e5;
    DOWN_TIMEOUT_MS = 12e4;
    PS_TIMEOUT_MS = 3e4;
    MODEL_PULL_TIMEOUT_MS = 6e5;
    DAEMON_PROBE_TIMEOUT_MS = 15e3;
    STACKS = {
      searxng: {
        profiles: ["search"],
        summary: "SearXNG is up (:8888) \u2014 keyless discovery, JSON API enabled.",
        ports: [[8888, "SearXNG", "SEARXNG"]]
      },
      firecrawl: {
        profiles: ["search", "extract"],
        summary: "Firecrawl is up (:3002 \xB7 playwright \xB7 redis \xB7 rabbitmq \xB7 postgres), with SearXNG behind it.",
        ports: [
          [8888, "SearXNG", "SEARXNG"],
          [3002, "Firecrawl", "FIRECRAWL"]
        ],
        postUp: () => [
          "  keyless: USE_DB_AUTHENTICATION=false \u2014 no API key is sent or needed.",
          "  effect:  pages are now cleaned by a real browser; --firecrawl off opts out."
        ]
      },
      semantic: {
        profiles: ["semantic"],
        summary: "Qdrant (:6333) and Ollama (:11434) are up.",
        ports: [
          [6333, "Qdrant", "QDRANT"],
          [11434, "Ollama", "OLLAMA"]
        ],
        postUp: (file, run2) => {
          const model = embedModel();
          const pull = run2("docker", ["compose", "-f", file, "exec", "-T", "ollama", "ollama", "pull", model], { timeoutMs: MODEL_PULL_TIMEOUT_MS, capture: true });
          return [pull.ok ? `  model:   ${model} ready` : `  model:   pull it yourself: docker compose -f ${file} exec ollama ollama pull ${model}`];
        }
      },
      all: {
        profiles: ["all", "extract"],
        summary: "The whole stack is up (Qdrant \xB7 Ollama \xB7 SearXNG \xB7 Firecrawl).",
        ports: [
          [6333, "Qdrant", "QDRANT"],
          [11434, "Ollama", "OLLAMA"],
          [8888, "SearXNG", "SEARXNG"],
          [3002, "Firecrawl", "FIRECRAWL"]
        ],
        postUp: (file, run2) => STACKS.semantic.postUp(file, run2)
      }
    };
    STACK_SERVICES = Object.keys(STACKS);
    SERVICE_PROFILES = Object.fromEntries(Object.entries(STACKS).map(([k, v]) => [k, v.profiles]));
    LOCAL_BIN = "firecrawl-local";
    LOCAL_PORT = 3002;
    LOCAL_BASE = `http://127.0.0.1:${LOCAL_PORT}`;
    LOCAL_UP_TIMEOUT_MS = 2e4;
    LOCAL_STOP_WAIT_MS = 5e3;
    AUTOSTART_RETRY_MS = 3e4;
    AUTOSTART_WAIT_MS = 3e3;
    AUTOSTART_POLL_MS = 100;
    CLAIM_STALE_MS = 1e4;
    UPKEEP_RETRY_MS = 3e4;
    UPDATE_RETRY_MS = 24 * 60 * 60 * 1e3;
    UPDATE_STALE_MS = 30 * 60 * 1e3;
    UPDATE_TIMEOUT_MS = 25 * 60 * 1e3;
    VERSION_TIMEOUT_MS = 1e4;
    VERSION_RE = /(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?/;
    installedMemo = /* @__PURE__ */ new Map();
    UPDATE_SCRIPT = `
const { spawnSync } = require("node:child_process");
const { rmSync, writeFileSync } = require("node:fs");
const [cargo, version, statePath, lockPath, timeoutMs] = process.argv.slice(1);
const at = Date.now();
const args = ["install", "firecrawl-local", "--version", version, "--locked"];
console.log("[" + new Date(at).toISOString() + "] " + cargo + " " + args.join(" "));
const r = spawnSync(cargo, args, { stdio: "inherit", timeout: Number(timeoutMs) });
const ok = !r.error && r.status === 0;
console.log("[" + new Date().toISOString() + "] " + (ok ? "installed firecrawl-local " + version : "failed: " + (r.error ? r.error.message : "exit " + r.status)));
try { writeFileSync(statePath, JSON.stringify({ version, at, ok }) + "\\n", { mode: 0o600 }); } catch {}
rmSync(lockPath, { force: true });
`;
    PROBE_SCRIPT = `
const url = process.argv[1];
const end = Date.now() + Number(process.argv[2]);
const bearer = process.env.STACK_PROBE_BEARER;
(async () => {
  for (;;) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 2000);
    try {
      const res = await fetch(url, { signal: ctrl.signal, headers: bearer ? { authorization: "Bearer " + bearer } : {} });
      const body = (await res.text()).slice(0, 4096);
      process.stdout.write(JSON.stringify({ status: res.status, contentType: res.headers.get("content-type"), body }));
      return;
    } catch {
    } finally {
      clearTimeout(t);
    }
    if (Date.now() >= end) return;
    await new Promise((r) => setTimeout(r, 250));
  }
})();
`;
  }
});
var FIRECRAWL_DEFAULT_BASE;
var PROBE_TIMEOUT_MS3;
var PROBE_BODY_BYTES;
var SCRAPE_TIMEOUT_MS;
var SEARCH_TIMEOUT_MS;
var SERVER_MARGIN_MS;
var SCRAPE_MAX_AGE_MS;
var PROBE_DOWN_TTL_MS;
var ProbeMemo;
var probeCache;
var engineCache;
var CRAWL_POLL_MS;
var CRAWL_STATUS_MAX_BYTES;
var CRAWL_START_TIMEOUT_MS;
var CRAWL_CANCEL_TIMEOUT_MS;
var prefixCache;
var OPTIONAL_SCRAPE_KEYS;
var refusedScrapeKeys;
var init_firecrawl = __esm({
  "src/firecrawl.ts"() {
    "use strict";
    init_brand();
    init_cache_mode();
    init_fetch();
    init_locale();
    init_stack();
    init_trim();
    FIRECRAWL_DEFAULT_BASE = "http://localhost:3002";
    PROBE_TIMEOUT_MS3 = 2e3;
    PROBE_BODY_BYTES = 4096;
    SCRAPE_TIMEOUT_MS = 45e3;
    SEARCH_TIMEOUT_MS = 3e4;
    SERVER_MARGIN_MS = { scrape: 5e3, search: 2e3 };
    SCRAPE_MAX_AGE_MS = 24 * 60 * 60 * 1e3;
    PROBE_DOWN_TTL_MS = 3e4;
    ProbeMemo = class {
      entries = /* @__PURE__ */ new Map();
      /** The verdict for `key`, probing when there is none or a "down" one expired. */
      get(key, probe) {
        const hit = this.entries.get(key);
        if (hit && (hit.downAt === void 0 || Date.now() - hit.downAt < PROBE_DOWN_TTL_MS)) return hit.verdict;
        const entry = { verdict: probe() };
        void entry.verdict.then((up) => {
          if (!up) entry.downAt = Date.now();
        });
        this.entries.set(key, entry);
        return entry.verdict;
      }
      /**
       * Drop `key`'s verdict if it is a settled "down", so the next `get` probes
       * again. An "up" one, or one still being probed, is kept: of many callers
       * that saw the same "down", the first to forget it starts the new probe and
       * the rest share it.
       */
      forgetDown(key) {
        if (this.entries.get(key)?.downAt !== void 0) this.entries.delete(key);
      }
      markDown(key) {
        this.entries.set(key, { verdict: Promise.resolve(false), downAt: Date.now() });
      }
      clear() {
        this.entries.clear();
      }
    };
    probeCache = new ProbeMemo();
    engineCache = /* @__PURE__ */ new Map();
    CRAWL_POLL_MS = 250;
    CRAWL_STATUS_MAX_BYTES = 256 * 1024 * 1024;
    CRAWL_START_TIMEOUT_MS = 15e3;
    CRAWL_CANCEL_TIMEOUT_MS = 5e3;
    prefixCache = /* @__PURE__ */ new Map();
    OPTIONAL_SCRAPE_KEYS = /* @__PURE__ */ new Set(["maxAge"]);
    refusedScrapeKeys = /* @__PURE__ */ new Map();
  }
});
var LABEL_MAX;
var DESTINATION_MAX;
var LITERAL_OPEN;
var LITERAL_CLOSE;
var AUTOLINK;
var INLINE_HTML;
var HTML_COMMENT_END;
var ASCII_PUNCT;
var STAR_EMPHASIS;
var UNDERSCORE_EMPHASIS;
var STRIKE2;
var LITERALS;
var FENCE;
var ATX;
var ATX_CLOSE2;
var SETEXT;
var THEMATIC_BREAK;
var REFERENCE_DEFINITION;
var BLOCKQUOTE;
var LIST_MARKER;
var TASK_BOX;
var TABLE_DELIMITER;
var FRONT_MATTER_LINE;
var SKIP_LABEL;
var NAV_HEADING;
var NAV_FILLER;
var NAV_WORD_MAX;
var bare2;
var init_markdown_text = __esm({
  "src/markdown-text.ts"() {
    "use strict";
    init_entities();
    LABEL_MAX = 2e3;
    DESTINATION_MAX = 8e3;
    LITERAL_OPEN = "\uE000";
    LITERAL_CLOSE = "\uE001";
    AUTOLINK = /^<([a-z][a-z0-9+.-]{1,31}:[^<>\s]*)>/i;
    INLINE_HTML = /^<\/?[A-Za-z][A-Za-z0-9-]*(?:\s[^<>]*)?\/?>/;
    HTML_COMMENT_END = "-->";
    ASCII_PUNCT = /[!-/:-@[-`{-~]/;
    STAR_EMPHASIS = /(?<![\\*])\*{1,3}(?=[^\s*])|(?<=[^\s*])\*{1,3}(?!\*)/g;
    UNDERSCORE_EMPHASIS = /(?<![\p{L}\p{N}_])_{1,3}(?=[^\s_])|(?<=[^\s_])_{1,3}(?![\p{L}\p{N}_])/gu;
    STRIKE2 = /~~(?=\S)|(?<=\S)~~/g;
    LITERALS = /\uE000(\d+)\uE001/g;
    FENCE = /^ {0,3}(`{3,}|~{3,})/;
    ATX = /^ {0,3}(#{1,6})(?:[ \t]+|$)(.*)$/;
    ATX_CLOSE2 = /[ \t]+#+[ \t]*$/;
    SETEXT = /^ {0,3}(=+|-+)[ \t]*$/;
    THEMATIC_BREAK = /^ {0,3}(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$/;
    REFERENCE_DEFINITION = /^ {0,3}\[[^\]]+\]:[ \t]*\S+/;
    BLOCKQUOTE = /^ {0,3}>[ \t]?/;
    LIST_MARKER = /^[ \t]*(?:[-*+]|\d{1,9}[.)])(?:[ \t]+|$)/;
    TASK_BOX = /^\[[ xX]\][ \t]+/;
    TABLE_DELIMITER = /^[ \t]*(?:\|[ \t]*)?:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*(?:\|[ \t]*)?$/;
    FRONT_MATTER_LINE = /^(?:[\w-]+:(?:[ \t].*)?|[ \t]+\S.*|- .*)?$/;
    SKIP_LABEL = /^(?:(?:skip|jump)(?: directly)? to (?:the )?(?:main |page |primary )?(?:content|navigation|nav|search|menu|footer|main)(?: content)?|skip navigation|skip to main|(?:aller|passer|accéder) (?:directement )?au (?:contenu|menu)(?: principal)?|(?:direkt )?zum inhalt(?: springen)?|(?:saltar|ir) al contenido(?: principal)?)$/i;
    NAV_HEADING = /^ {0,3}#{1,6}[ \t]+(?:site |main |primary )?navigation(?: menu)?[ \t]*#*[ \t]*$/i;
    NAV_FILLER = /^[\s|·•»›/>–—-]*$/;
    NAV_WORD_MAX = 24;
    bare2 = (line) => line.replace(LIST_MARKER, "").trim();
  }
});
var KINDS;
var WWW_ALIASED;
var init_forge_host = __esm({
  "src/forge-host.ts"() {
    "use strict";
    init_brand();
    KINDS = /* @__PURE__ */ new Set(["github", "gitlab", "gitea"]);
    WWW_ALIASED = /* @__PURE__ */ new Set(["github.com", "gitlab.com", "codeberg.org", "bitbucket.org"]);
  }
});
var MIN_USEFUL_CHARS;
var LOCAL_WALLS;
var WALL_MAX_CHARS;
var ADDRESSES_READER;
var ADDRESSES_READER_DE;
var IMPERATIVE;
var init_walls = __esm({
  "src/walls.ts"() {
    "use strict";
    init_junk();
    init_challenge_url();
    MIN_USEFUL_CHARS = 300;
    LOCAL_WALLS = [
      [/\bcookies? (must|need to|have to|should) be (enabled|turned on|allowed)\b/i, "cookie wall"],
      [/\benable cookies (for|on|in)\b[\s\S]{0,160}?\b(reload|refresh|continue)\b/i, "cookie wall"],
      [/\b(your browser|this browser) (does not|doesn't) (accept|support) cookies\b/i, "cookie wall"],
      [/\bwe value your privacy\b[\s\S]{0,600}?\b(accept|agree|consent)\b/i, "cookie/consent wall"],
      [/\b(accept|allow) all cookies\b[\s\S]{0,400}?\b(reject|decline|manage|settings|preferences)\b/i, "cookie/consent wall"],
      [/\b(please )?(enable|turn on) javascript\b[\s\S]{0,120}?\b(to continue|to proceed|and reload|and refresh|to view|to use)\b/i, "JavaScript-required shell"],
      [/\byou need to enable javascript to run this app\b/i, "JavaScript-required shell"],
      [/\bpour continuer,? (veuillez )?activer (les cookies|javascript)\b|\bles cookies doivent être activés\b/i, "cookie wall (fr)"]
    ];
    WALL_MAX_CHARS = 2e3;
    ADDRESSES_READER = /\b(you|your|yours|vous|votre|vos)\b/i;
    ADDRESSES_READER_DE = /\b(Sie|Ihr|Ihre|Ihnen)\b/;
    IMPERATIVE = /^\W*(please\s+)?(accept|allow|agree|enable|turn on|reload|refresh|click|tap|continue|manage|reject|decline|sign in|log in|subscribe|veuillez|acceptez|activez|cliquez|continuer)\b/i;
  }
});
function parseJsonLd(raw) {
  try {
    return JSON.parse(raw);
  } catch {
  }
  const lenient = raw.replace(/^\s*(?:\/\*\s*<!\[CDATA\[\s*\*\/|\/\/\s*<!\[CDATA\[|<!\[CDATA\[)/, "").replace(/(?:\/\*\s*\]\]>\s*\*\/|\/\/\s*\]\]>|\]\]>)\s*$/, "").replace(/\s+/g, " ").replace(/,(\s*[}\]])/g, "$1");
  try {
    return JSON.parse(lenient);
  } catch {
    return void 0;
  }
}
function nestsDeeper(v, max) {
  const stack = [[v, 0]];
  while (stack.length) {
    const [x, depth] = stack.pop();
    if (!x || typeof x !== "object") continue;
    if (depth >= max) return true;
    for (const y of Array.isArray(x) ? x : Object.values(x)) if (y && typeof y === "object") stack.push([y, depth + 1]);
  }
  return false;
}
function flattenJsonLd(v, out) {
  if (Array.isArray(v)) for (const x of v) flattenJsonLd(x, out);
  else if (v && typeof v === "object" && Array.isArray(v["@graph"])) {
    for (const x of v["@graph"]) out.push(x);
  } else out.push(v);
}
function extractJsonLd(html) {
  const out = [];
  const open2 = new RegExp(`<!--|${openTag("script").source}`, "gi");
  const close = closeTagRe("script");
  let commentsClose = true;
  let m;
  while (m = open2.exec(html)) {
    if (m[0] === "<!--") {
      const end = commentsClose ? html.indexOf("-->", m.index + 2) : -1;
      if (end < 0) commentsClose = false;
      else open2.lastIndex = end + 3;
      continue;
    }
    close.lastIndex = open2.lastIndex;
    const c = close.exec(html);
    if (!c) break;
    const type = (htmlAttributes(m[0]).get("type") ?? "").split(";")[0].trim().toLowerCase();
    if (type === "application/ld+json") {
      const raw = html.slice(open2.lastIndex, c.index).replace(/^\s*<!--/, "").replace(/-->\s*$/, "").trim();
      const parsed3 = raw ? parseJsonLd(raw) : void 0;
      if (parsed3 !== void 0 && !nestsDeeper(parsed3, MAX_JSONLD_DEPTH)) flattenJsonLd(parsed3, out);
    }
    open2.lastIndex = c.index + c[0].length;
  }
  return out;
}
function declaresPaidContent(html) {
  if (!html.includes("isAccessibleForFree")) return false;
  return extractJsonLd(html).some((node) => {
    if (!isNode(node)) return false;
    const { "@type": type, isAccessibleForFree: free } = node;
    if (free !== false && !/^(?:https?:\/\/schema\.org\/)?false$/i.test(typeof free === "string" ? free.trim() : "")) return false;
    return (Array.isArray(type) ? type : [type]).some((t) => typeof t === "string" && PAGE_TYPE.test(t));
  });
}
function allStrings(v) {
  if (typeof v === "string") return v.trim() ? [v.trim()] : [];
  if (Array.isArray(v)) return v.flatMap(allStrings);
  return [];
}
var openTag;
var MAX_JSONLD_DEPTH;
var PAGE_TYPE;
var isNode;
var CHROME_TYPES;
var PAGE_TYPES;
var WORK_TYPES;
var WORK_SUFFIX;
var isWork;
var typesOf;
var MAX_AUTHORS;
var init_structured = __esm({
  "src/structured.ts"() {
    "use strict";
    init_entities();
    init_html();
    openTag = (name) => new RegExp(`<${name}(?=[\\s/>])${TAG_REST}`, "gi");
    MAX_JSONLD_DEPTH = 32;
    PAGE_TYPE = /(?:Article|Posting|Report|Page|CreativeWork|Review|Recipe)$/;
    isNode = (v) => !!v && typeof v === "object" && !Array.isArray(v);
    CHROME_TYPES = /* @__PURE__ */ new Set([
      "Organization",
      "Corporation",
      "NewsMediaOrganization",
      "WebSite",
      "BreadcrumbList",
      "ListItem",
      "SiteNavigationElement",
      "WPHeader",
      "WPFooter",
      "WPSideBar",
      "WPAdBlock",
      "Person",
      "ImageObject",
      "SearchAction",
      "ContactPoint",
      "PostalAddress"
    ]);
    PAGE_TYPES = /* @__PURE__ */ new Set([
      "WebPage",
      "ItemPage",
      "AboutPage",
      "CollectionPage",
      "ContactPage",
      "ProfilePage",
      "SearchResultsPage",
      "CheckoutPage",
      "QAPage",
      "FAQPage",
      "MedicalWebPage"
    ]);
    WORK_TYPES = /* @__PURE__ */ new Set([
      "CreativeWork",
      "Blog",
      "Book",
      "Chapter",
      "Course",
      "Dataset",
      "Game",
      "Guide",
      "HowTo",
      "Legislation",
      "Movie",
      "MusicAlbum",
      "Question",
      "Recipe",
      "Report",
      "SoftwareSourceCode",
      "Thesis",
      "VideoGame",
      "VideoObject",
      "AudioObject"
    ]);
    WORK_SUFFIX = /(?:Article|Posting|Event|Review|Product|Application|Episode|Series|Recording)$/;
    isWork = (t) => WORK_TYPES.has(t) || WORK_SUFFIX.test(t);
    typesOf = (n) => allStrings(n["@type"]).map((t) => t.slice(Math.max(t.lastIndexOf("/"), t.lastIndexOf(":")) + 1));
    MAX_AUTHORS = 1e4;
  }
});
function preSlotIndex(line) {
  if (line.length < 3 || line[0] !== NUL2 || line[line.length - 1] !== NUL2) return void 0;
  const i = Number(line.slice(1, -1));
  return Number.isInteger(i) ? i : void 0;
}
function restoreInlinePre(line, blocks) {
  const parts = line.split(NUL2);
  let out = parts[0];
  for (let i = 1; i < parts.length; i += 2) {
    const code = (blocks[Number(parts[i])] ?? "").replace(/\s+/g, " ").trim();
    out += ` ${code} ${parts[i + 1] ?? ""}`;
  }
  return out.replace(/ {2,}/g, " ").trim();
}
function setAsidePre(html, blocks) {
  const open2 = new RegExp(`<pre(?=[\\s/>])${TAG_REST}`, "gi");
  const close = closeTagRe("pre");
  let out = "";
  let last = 0;
  let m;
  while (m = open2.exec(html)) {
    close.lastIndex = open2.lastIndex;
    const c = close.exec(html);
    if (!c) break;
    const inner = html.slice(open2.lastIndex, c.index);
    const text = decodeEntities(inner.replace(/<br\s*\/?>/gi, "\n").replace(LOOSE_TAG_RE, "")).replace(/\r\n?/g, "\n").replace(/^\n/, "").trimEnd();
    blocks.push(text);
    out += html.slice(last, m.index) + PRE_SLOT(blocks.length - 1);
    last = open2.lastIndex = c.index + c[0].length;
  }
  return last === 0 ? html : out + html.slice(last);
}
function flattenHeadings(html) {
  let out = "";
  let last = 0;
  let m;
  HEADING_OPEN.lastIndex = 0;
  while (m = HEADING_OPEN.exec(html)) {
    HEADING_BOUNDARY.lastIndex = HEADING_OPEN.lastIndex;
    const b = HEADING_BOUNDARY.exec(html);
    if (!b) break;
    if (b[0][1] !== "/") continue;
    const text = html.slice(HEADING_OPEN.lastIndex, b.index).replace(PERMALINK, "").replace(TAG_RE, (tag) => INLINE_TAGS.has(tagName(tag)) ? "" : " ").replace(/\s+/g, " ").trim();
    out += html.slice(last, m.index) + (text ? `
${"#".repeat(Number(m[1]))} ${text}
` : "\n");
    last = HEADING_OPEN.lastIndex = b.index + b[0].length;
  }
  return last === 0 ? html : out + html.slice(last);
}
function htmlToText(html, opts = {}) {
  const hidden = opts.fullPage ? HIDDEN_ELEMENTS : [...HIDDEN_ELEMENTS, ...CHROME_ELEMENTS];
  let s = dropElements(html.includes(NUL2) ? html.split(NUL2).join("\uFFFD") : html, hidden, RAW_TEXT_ELEMENTS);
  if (!opts.fullPage) s = dropInlineControls(dropLanguageSelectors(dropLandmarks(s, CHROME_ROLES)));
  const pre = [];
  s = setAsidePre(s, pre).replace(/[\r\n]+/g, " ").replace(PRE_SLOT_INLINE, (slot) => `
${slot}
`);
  s = flattenHeadings(s);
  let prevAEnd = -1;
  s = s.replace(TAG_RE, (tag, at) => {
    const closing = tag[1] === "/";
    const name = tagName(tag);
    const adjacentLinks = name === "a" && !closing && at === prevAEnd;
    prevAEnd = closing && (name === "a" || at === prevAEnd && INLINE_TAGS.has(name)) ? at + tag.length : -1;
    if (/^h[1-6]$/.test(name)) {
      return closing ? "\n" : "\n" + "#".repeat(Number(name[1])) + " ";
    }
    if (BLOCK_TAGS.has(name) || name === "br" || name === "hr") return "\n";
    if (INLINE_TAGS.has(name)) return adjacentLinks ? " " : "";
    return " ";
  });
  s = s.replace(LOOSE_TAG_RE, " ");
  s = decodeEntities(s);
  s = s.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n");
  return s.split("\n").map((l) => {
    const t = l.trim();
    const slot = preSlotIndex(t);
    if (slot !== void 0) return pre[slot] ?? t;
    return t.includes(NUL2) ? restoreInlinePre(t, pre) : t;
  }).filter((l) => l.length > 0).join("\n");
}
function pageTitleIn(clean3) {
  return firstElementText(clean3, "title") ?? metaContent(clean3, ["og:title", "twitter:title"]) ?? firstElementText(clean3, "h1");
}
function absoluteCanonical(href2, base3) {
  if (!href2) return void 0;
  try {
    const u = new URL(href2, base3);
    return u.protocol === "http:" || u.protocol === "https:" ? u.href : void 0;
  } catch {
    return void 0;
  }
}
function isContentContainer(open2) {
  const attrs = htmlAttributes(open2);
  for (const token of `${attrs.get("id") ?? ""} ${attrs.get("class") ?? ""}`.toLowerCase().split(/\s+/)) {
    if (token === "markdown-body") return true;
    const words3 = token.split(/\W+/);
    if (words3.some((w) => CONTENT_WORDS.has(w)) && !words3.some((w) => CHROME_WORDS.has(w))) return true;
  }
  return false;
}
function blockKind(open2) {
  const tag = /^<([a-zA-Z][a-zA-Z0-9-]*)/.exec(open2)?.[1]?.toLowerCase() ?? "";
  const firstClass = (htmlAttributes(open2).get("class") ?? "").trim().split(/\s+/)[0];
  return `${tag} ${firstClass.replace(/\d+/g, "0")}`;
}
function textProfile(html) {
  const at = [];
  const len = [];
  const link = [];
  const prose2 = [];
  let inA = false;
  let inP = false;
  let total = 0;
  let linked = 0;
  let para = 0;
  let last = 0;
  for (const m of html.matchAll(LOOSE_TAG_RE)) {
    const n = collapsedLength(html, last, m.index);
    total += n;
    if (inA) linked += n;
    else if (inP) para += n;
    at.push(m.index);
    len.push(total);
    link.push(linked);
    prose2.push(para);
    last = m.index + m[0].length;
    const name = tagName(m[0]);
    const closing = m[0][1] === "/";
    if (name === "a") inA = !closing;
    else if (name === "p") inP = !closing;
    else if (!closing && CLOSES_P.has(name)) inP = false;
  }
  const index = (pos) => {
    let lo = 0;
    let hi = at.length - 1;
    while (lo < hi) {
      const mid = lo + hi + 1 >> 1;
      if (at[mid] <= pos) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  };
  return (from, to) => {
    if (!at.length) return { len: 0, link: 0, prose: 0 };
    const i = index(from);
    const j = index(to);
    return { len: len[j] - len[i], link: link[j] - link[i], prose: prose2[j] - prose2[i] };
  };
}
function headlineProse(clean3, stats, lists, minProse) {
  const firstAtOrAfter = (pos) => {
    let lo = 0;
    let hi = lists.length;
    while (lo < hi) {
      const mid = lo + hi >> 1;
      if (lists[mid].from < pos) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const inList = (pos) => {
    const k = firstAtOrAfter(pos + 1) - 1;
    return k >= 0 && pos < lists[k].to;
  };
  const h1 = [...clean3.matchAll(/<h1(?=[\s/>])/gi)].map((m) => m.index).find((pos) => !inList(pos));
  if (h1 === void 0) return void 0;
  const ancestors = ["div", "section", "article", "main"].flatMap((tag) => balancedRegions(clean3, tag, () => true)).filter((r) => r.start <= h1 && h1 < r.end).sort((a, b) => a.end - a.start - (b.end - b.start));
  const cum = [{ len: 0, link: 0, prose: 0 }];
  for (const r of lists) {
    const s = stats(r.from, r.to);
    const p = cum[cum.length - 1];
    cum.push({ len: p.len + s.len, link: p.link + s.link, prose: p.prose + s.prose });
  }
  const measure = (r) => {
    const i2 = firstAtOrAfter(r.start);
    const j2 = Math.max(i2, firstAtOrAfter(r.end));
    const s = stats(r.start, r.end);
    const cut2 = { len: cum[j2].len - cum[i2].len, link: cum[j2].link - cum[i2].link, prose: cum[j2].prose - cum[i2].prose };
    return { region: r, i: i2, j: j2, cut: cut2.len, len: s.len - cut2.len, link: s.link - cut2.link, prose: s.prose - cut2.prose };
  };
  let best;
  for (const r of ancestors) {
    const m = measure(r);
    if (m.prose < minProse || m.prose < m.cut || isLinkList(m)) continue;
    if (!best || m.prose >= best.prose * 1.3) best = m;
  }
  if (!best) return void 0;
  const { region, i, j } = best;
  let out = "";
  let last = region.start;
  for (const r of lists.slice(i, j)) {
    out += `${clean3.slice(last, r.from)} `;
    last = r.to;
  }
  return { html: out + clean3.slice(last, region.end), region };
}
function leavesMostOut(clean3, kept, stats, factor) {
  let own = 0;
  let outside = stats(0, clean3.length).prose;
  for (const r of kept) {
    const s = stats(r.start, r.end);
    own += s.len - s.link;
    outside -= s.prose;
  }
  const limit = Math.max(MIN_PROSE, own * factor);
  if (outside <= limit) return false;
  const named2 = (open2) => {
    const attrs = htmlAttributes(open2);
    return SIDE_WORDS.test(`${attrs.get("id") ?? ""} ${attrs.get("class") ?? ""}`);
  };
  const side = [
    ...SIDE_TAGS.flatMap((tag) => balancedRegions(clean3, tag, () => true)),
    ...["div", "section", "ol", "ul"].flatMap((tag) => balancedRegions(clean3, tag, named2))
  ].sort((a, b) => a.start - b.start);
  let reach = -1;
  let next = 0;
  for (const r of side) {
    if (r.start < reach) continue;
    while (next < kept.length && kept[next].end <= r.start) next++;
    if (next < kept.length && kept[next].start < r.end) continue;
    reach = r.end;
    outside -= stats(r.start, r.end).prose;
    if (outside <= limit) return false;
  }
  return true;
}
function contentStart(clean3, main2, stats) {
  const h1 = /<h1(?=[\s/>])/i.exec(clean3.slice(main2.start, main2.end));
  if (!h1) return main2.start;
  const at = main2.start + h1.index;
  const article = balancedRegions(clean3, "article", () => true).filter((r) => r.from >= main2.start && r.start <= at && at < r.end).sort((a, b) => a.from - b.from)[0];
  if (!article || stats(article.start, article.end).len * 2 < stats(main2.start, main2.end).len) return main2.start;
  const before = clean3.slice(main2.start, article.from);
  if (/<h[1-6](?=[\s/>])/i.test(before)) return main2.start;
  const regions = (attribute, isOne) => [...elementsWith(before, attribute)].flatMap((tag) => balancedRegions(before, tag, isOne));
  const inside = (panels, at2) => panels.some((r) => r.from <= at2 && at2 < r.end);
  const closed = regions(new RegExp(CLOSED, "gi"), (open2) => CLOSED.test(open2));
  const notice = [...before.matchAll(LOOSE_TAG_RE)].find((m) => NOTICE.test(m[0]) && !inside(closed, m.index));
  const ids = new Set([...clean3.matchAll(OPENS)].map((m) => m[1]));
  const opened = ids.size ? regions(/\sid\s*=/gi, (open2) => ids.has(htmlAttributes(open2).get("id"))) : [];
  const said = (block, enough) => [...before.matchAll(block)].find((m) => {
    const { len, link } = stats(main2.start + m.index, main2.start + m.index + m[0].length);
    if (link * 2 >= len || inside(closed, m.index) || inside(opened, m.index)) return false;
    return len >= enough || SENTENCE_END2.test(decodeEntities(m[1].replace(LOOSE_TAG_RE, "")).trim());
  });
  const kept = [notice, said(TEXT_DIV, Number.POSITIVE_INFINITY), said(TEXT_P, PARAGRAPH)];
  return Math.min(article.from, ...kept.flatMap((m) => m ? [main2.start + m.index] : []));
}
function mainContent(html) {
  const rendered = dropElements(html, ["script", "style", "template", "svg"]);
  const { html: clean3, leftOut } = dropHidden(rendered);
  const from = (html2, ...regions) => {
    const held = leftOut.filter((x) => regions.some((r) => x.at >= r.start && x.at <= r.end));
    return { html: html2, hidden: { parts: held.length, chars: held.reduce((n, x) => n + x.chars, 0) } };
  };
  const whole2 = from(clean3 === rendered ? html : clean3, { start: 0, end: clean3.length });
  const roleMainTags = /* @__PURE__ */ new Set(["main", ...elementsWith(clean3, ROLE_MAIN_ANY)]);
  const stats = textProfile(clean3);
  const tiers = [
    { tags: [...roleMainTags], isCandidate: (open2) => /^<main[\s/>]/i.test(open2) || ROLE_MAIN.test(open2), most: Number.POSITIVE_INFINITY },
    { tags: ["article"], isCandidate: () => true, most: 3 },
    { tags: ["div", "section"], isCandidate: isContentContainer, most: 1 }
  ];
  for (const tier of tiers) {
    const regions = tier.tags.flatMap((tag) => balancedRegions(clean3, tag, tier.isCandidate)).sort((a, b) => a.start - b.start);
    if (!regions.length) continue;
    const outer = [];
    let reach = -1;
    for (const r of regions) {
      if (r.start < reach) continue;
      reach = r.end;
      outer.push({ ...r, len: visibleLength(clean3.slice(r.start, r.end)) });
    }
    let best = outer[0];
    for (const r of outer) if (r.len > best.len) best = r;
    const linkList = (r) => isLinkList(stats(r.start, r.end));
    const kind = blockKind(best.open);
    const bestIsList = linkList(best);
    const kept = outer.filter((r) => r === best || blockKind(r.open) === kind && (bestIsList || !linkList(r)));
    if (bestIsList) {
      const listProse = kept.reduce((n, r) => n + stats(r.start, r.end).prose, 0);
      const prose2 = headlineProse(clean3, stats, outer.filter(linkList), Math.max(MIN_PROSE, listProse + 1));
      if (prose2 !== void 0) return from(prose2.html, prose2.region);
    }
    const keptLen = kept.reduce((n, r) => n + r.len, 0);
    if (keptLen < 500 && keptLen < visibleLength(clean3) * 0.3) return whole2;
    if (Number.isFinite(tier.most) && leavesMostOut(clean3, kept, stats, tier.most)) return whole2;
    if (kept.length === 1) {
      const start = Number.isFinite(tier.most) ? best.start : contentStart(clean3, best, stats);
      return from(clean3.slice(start, best.end), { start, end: best.end });
    }
    return from(kept.map((r) => `<div>${clean3.slice(r.start, r.end)}</div>`).join("\n"), ...kept);
  }
  return whole2;
}
function extractFromHtml(html, finalUrl, opts = {}) {
  const markdown = opts.format === "markdown";
  const { html: main2, hidden } = opts.fullPage ? { html, hidden: void 0 } : mainContent(html);
  const stripped = markdown ? markdownAgainst(main2, documentBaseUrl(html, finalUrl), opts.fullPage) : htmlToText(main2, opts);
  const consent = opts.stripConsent && !opts.fullPage ? stripConsentBoilerplate(stripped, { markdown }) : { text: stripped, dropped: 0 };
  const clean3 = dropElements(html, METADATA_HIDDEN);
  const title = pageTitleIn(clean3);
  const description = metaDescriptionOf(clean3);
  return {
    text: dropTagCharacters(consent.text),
    consentDropped: consent.dropped,
    ...hidden?.parts ? { hiddenDropped: hidden } : {},
    title: title && dropTagCharacters(title),
    canonical: absoluteCanonical(canonicalHref(clean3), finalUrl),
    metaDescription: description && dropTagCharacters(description),
    ...declaresPaidContent(html) ? { paywalled: true } : {},
    ...opts.keepHtml ? { html } : {}
  };
}
function stripConsentBoilerplate(text, opts = {}) {
  if (opts.markdown) return stripConsentMarkdown(text);
  let dropped = 0;
  const kept = text.split("\n").filter((line) => {
    const isBanner = isConsentLine(line.trim());
    if (isBanner) dropped++;
    return !isBanner;
  });
  return { text: kept.join("\n"), dropped };
}
function isConsentLine(t) {
  const hits = CONSENT_PATTERNS.reduce((n, re) => n + (re.test(t) ? 1 : 0), 0);
  return BUTTON_LABEL.test(t) || hits >= 1 && t.length <= BUTTON_LENGTH && (hits >= 2 || CONSENT_ACTIONS.some((re) => re.test(t))) || hits >= 1 && t.length < NOTICE_LENGTH && BANNER_VOICE.test(t);
}
function visibleText(line) {
  return line.replace(MD_LINE_START, "").replace(MD_DESTINATION, "]").replace(MD_MARKUP, "").trim();
}
function stripConsentMarkdown(text) {
  let dropped = 0;
  let fence = "";
  const kept = [];
  for (const line of text.split("\n")) {
    const f = MD_FENCE.exec(line);
    if (fence) {
      if (f && f[1][0] === fence[0] && f[1].length >= fence.length && !f[2].trim()) fence = "";
      kept.push(line);
      continue;
    }
    if (f) fence = f[1];
    else if (!line.trim()) {
      if (kept.length && kept[kept.length - 1].trim()) kept.push(line);
      continue;
    } else if (!/^[\s>]*\|/.test(line) && isConsentLine(visibleText(line))) {
      dropped++;
      continue;
    }
    kept.push(line);
  }
  while (kept.length && !kept[kept.length - 1].trim()) kept.pop();
  return { text: kept.join("\n"), dropped };
}
function metaDescriptionOf(html) {
  let og;
  for (const match of html.matchAll(new RegExp(`<meta(?=[\\s/>])${TAG_REST}`, "gi"))) {
    const attrs = htmlAttributes(match[0]);
    const value = attrs.get("content")?.replace(/\s+/g, " ").trim();
    if (!value) continue;
    if (attrs.get("name")?.toLowerCase() === "description") return decodeEntities(value);
    if (attrs.get("property")?.toLowerCase() === "og:description" && og === void 0) og = decodeEntities(value);
  }
  return og;
}
var DEFAULT_BROWSER_UA;
var WIKIMEDIA_HOST;
var RETRY_STATUS;
var defaultTimeoutMs2;
var mimeOf;
var namesDocument;
var CREDENTIAL_HEADERS;
var carriesCredential;
var notOffline;
var INLINE_FORMAT;
var INLINE_FORMAT_TAG;
var NUL2;
var PRE_SLOT;
var PRE_SLOT_INLINE;
var HEADING_OPEN;
var HEADING_BOUNDARY;
var PERMALINK;
var visibleLength;
var ROLE_MAIN;
var ROLE_MAIN_ANY;
var CONTENT_WORDS;
var CHROME_WORDS;
var CLOSES_P;
var isLinkList;
var MIN_PROSE;
var SIDE_TAGS;
var SIDE_WORDS;
var NOTICE;
var CLOSED;
var OPENS;
var TEXT_DIV;
var TEXT_P;
var SENTENCE_END2;
var PARAGRAPH;
var PDF_URL_RE;
var PDF_ROUTE_RE;
var NON_PDF_TAIL_RE;
var PDF_FETCH_OPTS;
var DOC_FETCH_OPTS;
var PURE_VIDEO_HOSTS;
var HTML_TYPE_RE;
var NON_TEXT_TYPE_RE;
var DEAD_LINK_STATUS;
var CONSENT_PATTERNS;
var CONSENT_ACTIONS;
var BANNER_VOICE;
var BUTTON_LABEL;
var BUTTON_LENGTH;
var NOTICE_LENGTH;
var MD_FENCE;
var MD_LINE_START;
var MD_DESTINATION;
var MD_MARKUP;
var PROSE_END;
var init_fetch = __esm({
  "src/fetch.ts"() {
    "use strict";
    init_brand();
    init_cache_mode();
    init_charset();
    init_entities();
    init_html();
    init_mime();
    init_retry();
    init_text();
    init_markdown2();
    init_pdf();
    init_doc();
    init_firecrawl();
    init_markdown_text();
    init_forge_host();
    init_human_check();
    init_video();
    init_mode();
    init_junk();
    init_challenge_url();
    init_walls();
    init_obstacle();
    init_shared();
    init_redact();
    init_structured();
    init_trim();
    DEFAULT_BROWSER_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";
    WIKIMEDIA_HOST = /(?:^|\.)(?:wikipedia|wikimedia|wiktionary|wikidata|wikibooks|wikinews|wikiquote|wikisource|wikiversity|wikivoyage|mediawiki|wikifunctions)\.org$/i;
    RETRY_STATUS = /* @__PURE__ */ new Set([429, 503, 502, 504]);
    defaultTimeoutMs2 = () => envInt("TIMEOUT_MS", 2e4, 1e3, 3e5);
    mimeOf = (contentType) => contentType.split(";")[0].trim().toLowerCase();
    namesDocument = (filename) => filename !== void 0 && (PDF_URL_RE.test(filename) || docFormatForUrl(filename) !== void 0);
    CREDENTIAL_HEADERS = ["authorization", "cookie", "proxy-authorization", "x-api-key", "api-key", "private-token", "x-auth-token"];
    carriesCredential = (headers) => CREDENTIAL_HEADERS.some((h) => headers[h] !== void 0);
    notOffline = async (url) => offlineRefusal(url) === void 0;
    INLINE_FORMAT = /* @__PURE__ */ new Set([...INLINE_TAGS, "br", "scp"]);
    INLINE_FORMAT_TAG = /<(\/?)([a-zA-Z][\w.-]*(?::[\w.-]+)?)(?=[\s/>])([^<>]*)>/g;
    NUL2 = "\0";
    PRE_SLOT = (i) => `
${NUL2}${i}${NUL2}
`;
    PRE_SLOT_INLINE = new RegExp(`${NUL2}\\d+${NUL2}`, "g");
    HEADING_OPEN = new RegExp(`<h([1-6])(?=[\\s/>])${TAG_REST}`, "gi");
    HEADING_BOUNDARY = /<\/h[1-6]\s*>|<h[1-6](?=[\s/>])/gi;
    PERMALINK = /<a\b[^<>]*>\s*(?:(?:¶|#|§|🔗|&para;|&#182;|&#x[bB]6;|&sect;)\s*)?<\/a\s*>/gi;
    visibleLength = (h) => collapsedLength(h, 0, h.length, true);
    ROLE_MAIN = /\srole\s*=\s*["']?main(?=["'\s/>])/i;
    ROLE_MAIN_ANY = new RegExp(ROLE_MAIN.source, "gi");
    CONTENT_WORDS = /* @__PURE__ */ new Set(["content", "article", "post", "entry", "story", "main", "prose"]);
    CHROME_WORDS = /* @__PURE__ */ new Set([
      "nav",
      "navbar",
      "navigation",
      "menu",
      "header",
      "footer",
      "sidebar",
      "breadcrumb",
      "breadcrumbs",
      "banner",
      "cookie",
      "consent",
      "comment",
      "comments",
      // The plurals only: they name the block that holds them. One "post reply" is a post of a thread.
      "replies",
      "responses",
      "related",
      "share",
      "social",
      "toolbar",
      "widget",
      "meta",
      "ad",
      "ads",
      "promo"
    ]);
    CLOSES_P = /* @__PURE__ */ new Set([
      "address",
      "article",
      "aside",
      "blockquote",
      "div",
      "dl",
      "fieldset",
      "figure",
      "footer",
      "form",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "header",
      "hr",
      "main",
      "nav",
      "ol",
      "pre",
      "section",
      "table",
      "ul"
    ]);
    isLinkList = (s) => s.len > 0 && s.link > s.len * 0.5;
    MIN_PROSE = 200;
    SIDE_TAGS = ["aside", "nav", "header", "footer", "form", "dialog"];
    SIDE_WORDS = /comment|repl(?:y|ies)|respon[ds]|discuss|review|related|sidebar|footer|cookie|consent|banner|promo|newsletter/i;
    NOTICE = /\srole\s*=\s*["']?(?:alert|note)(?=["'\s/>])|\sclass\s*=\s*["'][^"']*\b(?:alert|notice|admonition|callout)\b/i;
    CLOSED = /\saria-hidden\s*=\s*["']?true(?=["'\s/>])/i;
    OPENS = /\s(?:aria-controls|data-(?:bs-)?target|popovertarget|commandfor)\s*=\s*["']?#?([\w:.-]+)/gi;
    TEXT_DIV = /<div(?=[\s>])[^<>]*>([^<]*(?:<(?!\/?(?:p|div|ul|ol|table|form|section)(?=[\s/>]))[^<]*)*)<\/div\s*>/gi;
    TEXT_P = new RegExp(`<p(?=[\\s>])[^<>]*>([^<]*(?:<(?!/?(?:p|li|dt|dd|td|th|${[...CLOSES_P].join("|")})(?=[\\s/>]))[^<]*)*)`, "gi");
    SENTENCE_END2 = /[.!?\u2026\u3002][)"'\u00BB\u201D\u2019]*$/;
    PARAGRAPH = 40;
    PDF_URL_RE = /\.pdf($|[?#])/i;
    PDF_ROUTE_RE = /\/pdf\/[^/?#]+($|[?#])/i;
    NON_PDF_TAIL_RE = /\.(html?|php|aspx?|jsp|json|xml|txt|md|csv)($|[?#])/i;
    PDF_FETCH_OPTS = { accept: "application/pdf,*/*", binary: true, maxBytes: 16 * 1024 * 1024 };
    DOC_FETCH_OPTS = { accept: "*/*", binary: true, maxBytes: 16 * 1024 * 1024 };
    PURE_VIDEO_HOSTS = /* @__PURE__ */ new Set(["youtube", "vimeo", "dailymotion"]);
    HTML_TYPE_RE = /^(?:text\/html|application\/xhtml\+xml)$/;
    NON_TEXT_TYPE_RE = /^(?:image\/(?!svg\+xml$)|audio\/|video\/|font\/|model\/|application\/(?:gzip|x-gzip|x-tar|x-bzip2|x-xz|x-7z-compressed|x-rar-compressed|vnd\.rar|java-archive|wasm|x-msdownload|vnd\.android\.package-archive|x-shockwave-flash|ogg)$)/;
    DEAD_LINK_STATUS = /* @__PURE__ */ new Set([404, 410, 451, 403]);
    CONSENT_PATTERNS = [
      /\bcookies?\b/i,
      /\bconsent\b/i,
      /\bgdpr\b/i,
      /\bccpa\b/i,
      /accept all\b/i,
      /reject all\b/i,
      /manage (?:preferences|choices|cookies|settings)/i,
      /privacy (?:policy|preferences|choices)/i,
      /tracking technolog/i,
      /advertising partners/i,
      /legitimate interest/i,
      // FR / DE: the locale layer targets those markets, and their consent
      // managers (Didomi, Usercentrics, OneTrust) speak the local language.
      /\bconsentement\b/i,
      /\brgpd\b/i,
      /\beinwilligung\b/i,
      /\bdsgvo\b/i
    ];
    CONSENT_ACTIONS = [
      /\b(?:accept|reject|decline|agree|allow|manage|preferences|settings|choices)\b/i,
      /\b(?:opt[ -]out|we use cookies|this (?:site|website) uses cookies|by continuing)\b/i,
      /\b(?:learn more|privacy policy|cookie policy)\b/i
    ];
    BANNER_VOICE = /\b(?:we|us|our)\b[^.]{0,60}?\b(?:cookies?|partners|consent|tracking)\b|\bby (?:clicking|continuing|using|browsing)\b|\bthis (?:site|website) uses cookies\b|\bnous (?:utilisons|et nos partenaires)\b|\ben cliquant sur\b|\bwir (?:verwenden|nutzen|setzen|und unsere partner)\b|\bmit (?:dem )?klick auf\b/i;
    BUTTON_LABEL = /^(?:tout (?:accepter|refuser)|(?:accepter|refuser) tout|accepter et (?:fermer|continuer)|continuer sans accepter|(?:param[ée]trer|g[ée]rer|personnaliser|accepter|refuser) (?:les|mes) cookies|alle (?:cookies )?(?:akzeptieren|ablehnen)|nur (?:notwendige|essenzielle)(?: cookies)?|cookie-einstellungen|einstellungen verwalten|akzeptieren und schlie(?:ß|ss)en)$/i;
    BUTTON_LENGTH = 40;
    NOTICE_LENGTH = 400;
    MD_FENCE = /^[\s>]*(`{3,}|~{3,})(.*)$/;
    MD_LINE_START = /^[\s>]*(?:(?:[-+*]|\d{1,9}[.)])\s+)?(?:#{1,6}\s+)?/;
    MD_DESTINATION = /\]\((?:[^()\s\\]|\\.|\([^()\s]*\))*\)/g;
    MD_MARKUP = /\\(?=[!-/:-@[-`{-~])|!?\[|\]|\*+|`+/g;
    PROSE_END = /[.!?…:;]["'”’»)\]]*(?:\[[^\]\s]{1,12}\])*$/;
  }
});
var CONSENT_SELECTORS;
var BARE_TEXT_MAX;
var CONTROL_TAGS;
var CONTROL_ROLES;
var HELPERS;
var OVERLAYS_SOURCE;
var OVERLAY_ROOT_SOURCE;
var DESCRIBE_SOURCE;
var OVERLAY_INFO_SOURCE;
var READ_DOCUMENT;
var init_overlay = __esm({
  "src/browser/overlay.ts"() {
    "use strict";
    CONSENT_SELECTORS = [
      // OneTrust
      "#onetrust-consent-sdk",
      "#onetrust-banner-sdk",
      "#onetrust-pc-sdk",
      // Didomi
      "#didomi-host",
      "#didomi-notice",
      'div[class^="didomi-"]',
      // Sourcepoint
      '[id^="sp_message_container"]',
      // Quantcast Choice
      ".qc-cmp2-container",
      "#qc-cmp2-container",
      // Cookiebot
      "#CybotCookiebotDialog",
      "#CybotCookiebotDialogBodyUnderlay",
      // Usercentrics
      "#usercentrics-root",
      "#usercentrics-cmp-ui",
      // TrustArc
      "#truste-consent-track",
      "#consent_blackbar",
      'div[class^="truste_"]',
      // consentmanager.net, Commanders Act, Axeptio, Iubenda, Complianz, CookieYes, Osano, Borlabs, Google Funding Choices
      "#cmpbox",
      "#cmpbox2",
      "#tc-privacy-wrapper",
      "#axeptio_overlay",
      "#iubenda-cs-banner",
      "#cmplz-cookiebanner-container",
      ".cky-consent-container",
      ".osano-cm-window",
      "#BorlabsCookieBox",
      ".fc-consent-root",
      // The IAB TCF / GPP locator frames
      'iframe[name="__tcfapiLocator"]',
      'iframe[name="__cmpLocator"]',
      'iframe[name="__gppLocator"]'
    ];
    BARE_TEXT_MAX = 40;
    CONTROL_TAGS = ["A", "BUTTON", "INPUT", "SELECT", "TEXTAREA", "IFRAME", "SUMMARY", "DETAILS"];
    CONTROL_ROLES = [
      "button",
      "link",
      "checkbox",
      "radio",
      "switch",
      "tab",
      "menuitem",
      "menuitemcheckbox",
      "menuitemradio",
      "option",
      "textbox",
      "searchbox",
      "combobox",
      "slider",
      "spinbutton"
    ];
    HELPERS = `const up = (n) => n.parentElement || (n.parentNode && n.parentNode.host) || n.host || null;
  const body = document.body;
  const roleOf = (el) => String((el.getAttribute && el.getAttribute("role")) || "").toLowerCase();
  const isDialog = (el) =>
    roleOf(el) === "dialog" ||
    roleOf(el) === "alertdialog" ||
    (!!el.getAttribute && el.getAttribute("aria-modal") === "true") ||
    (String(el.tagName || "").toUpperCase() === "DIALOG" && el.open === true);
  const CONSENT = ${JSON.stringify(CONSENT_SELECTORS.join(", "))};
  const isConsent = (el) => {
    try {
      return !!el.matches && el.matches(CONSENT);
    } catch (e) {
      return false;
    }
  };
  const CONTROL_TAGS = ${JSON.stringify(CONTROL_TAGS)};
  const CONTROL_ROLES = ${JSON.stringify(CONTROL_ROLES)};
  /** Something to act on: a native control, a control role, a focusable (tabindex >= 0) or editable element. */
  const isControl = (el) => {
    const attr = (n) => (el.getAttribute ? el.getAttribute(n) : null);
    const tag = String(el.tagName || "").toUpperCase();
    if (tag === "A") return attr("href") !== null;
    if (tag === "INPUT") return String(attr("type") || "").toLowerCase() !== "hidden";
    if (CONTROL_TAGS.indexOf(tag) >= 0 || CONTROL_ROLES.indexOf(roleOf(el)) >= 0) return true;
    const tab = attr("tabindex");
    if (tab !== null && tab !== "" && Number(tab) >= 0) return true;
    const edit = attr("contenteditable");
    return edit === "" || edit === "true" || edit === "plaintext-only";
  };
  const textLength = (n) => String((typeof n.innerText === "string" ? n.innerText : n.textContent) || "").replace(/\\s+/g, " ").trim().length;
  /**
   * Nothing to answer in it: no control, itself or inside (open shadow roots
   * included), and under ${BARE_TEXT_MAX} characters of text. An ad slot holding
   * an image is one; a cookie wall, a login dialog, a notice to read are not.
   * Never bare: a consent vendor's container (its buttons may be plain divs),
   * nor anything holding a custom element with no open shadow root (a closed
   * one hides its text and controls from here).
   */
  const bare = (el) => {
    let text = textLength(el);
    const stack = [el];
    for (let seen = 0; stack.length > 0; seen++) {
      // Too big to look through: whatever it is, it is no empty layer.
      if (text >= ${BARE_TEXT_MAX} || seen > 5000) return false;
      const n = stack.pop();
      if (n.nodeType === 1 && (isControl(n) || isConsent(n))) return false;
      if (n.nodeType === 1 && String(n.tagName || "").indexOf("-") >= 0 && !n.shadowRoot) return false;
      for (const k of Array.from(n.children || [])) stack.push(k);
      if (n.shadowRoot) {
        for (const k of Array.from(n.shadowRoot.children || [])) {
          text += textLength(k);
          stack.push(k);
        }
      }
    }
    return text < ${BARE_TEXT_MAX};
  };
  /** Fixed or sticky, itself or an ancestor up to the body: what a click's covering node belongs to. */
  const pinned = (el) => {
    for (let n = el; n && n.nodeType === 1 && n !== body && n !== document.documentElement; n = up(n)) {
      const p = getComputedStyle(n).position;
      if (p === "fixed" || p === "sticky") return true;
    }
    return false;
  };`;
    OVERLAYS_SOURCE = `function findOverlays() {
  ${HELPERS}
  const found = [];
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (!body || !(vw > 0) || !(vh > 0)) return found;
  const isMain = (el) => String(el.tagName || "").toUpperCase() === "MAIN" || roleOf(el) === "main";
  const holdsMain = (el) => isMain(el) || Array.prototype.some.call(el.querySelectorAll("*"), isMain);
  const textOf = (el) => String(el.textContent || "").length;
  const pageText = textOf(body);
  const fixed = (el) => {
    for (let n = el; n && n.nodeType === 1 && n !== body && n !== document.documentElement; n = up(n)) if (getComputedStyle(n).position === "fixed") return true;
    return false;
  };
  /** Out of the flow of the page, itself or an ancestor: what can be over something. */
  const floating = (el) => {
    for (let n = el; n && n.nodeType === 1 && n !== body && n !== document.documentElement; n = up(n)) {
      const p = getComputedStyle(n).position;
      if (p === "fixed" || p === "absolute") return true;
    }
    return false;
  };
  const hiddenUp = (el) => {
    for (let n = el; n && n.nodeType === 1; n = up(n)) {
      if (n.getAttribute && (n.getAttribute("aria-hidden") === "true" || n.getAttribute("inert") !== null)) return true;
      const cs = getComputedStyle(n);
      if (cs.display === "none" || Number(cs.opacity) === 0) return true;
    }
    return false;
  };
  const shown = (el) => {
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.visibility === "collapse") return false;
    const r = el.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0) || r.right <= 0 || r.bottom <= 0 || r.left >= vw || r.top >= vh) return false;
    return !hiddenUp(el);
  };
  /** The part of the viewport the element covers, or null when it is under 30%. */
  const area = (el) => {
    const r = el.getBoundingClientRect();
    const left = Math.max(r.left, 0);
    const top = Math.max(r.top, 0);
    const w = Math.min(r.right, vw) - left;
    const h = Math.min(r.bottom, vh) - top;
    return w > 0 && h > 0 && w * h >= 0.3 * vw * vh ? { left, top, w, h } : null;
  };
  const covers = (el, a) => {
    // A side column is no overlay: one is wide, or strictly across the middle of the screen.
    const middle = a.left < vw / 2 && a.left + a.w > vw / 2 && a.top < vh / 2 && a.top + a.h > vh / 2;
    if (a.w < 0.6 * vw && !middle) return false;
    const root = el.getRootNode ? el.getRootNode() : document;
    const at = (root && root.elementFromPoint ? root : document).elementFromPoint(a.left + a.w / 2, a.top + a.h / 2);
    for (let n = at; n; n = up(n)) if (n === el) return true;
    return false;
  };
  const kids = (n) => Array.from((n && n.children) || []);
  const visit = (el, inShell) => {
    let shell = inShell;
    let take = false;
    const role = roleOf(el);
    if (isConsent(el)) take = shown(el) && !holdsMain(el);
    else if (isDialog(el)) take = floating(el) && shown(el) && !holdsMain(el);
    else if (!inShell && role !== "presentation" && role !== "none") {
      const a = area(el);
      if (a && fixed(el) && shown(el) && covers(el, a)) {
        if (holdsMain(el) || (pageText > 0 && textOf(el) > 0.6 * pageText)) shell = true;
        else take = true;
      }
    }
    // An overlay is taken whole: what is inside it is its own. A bare one is none, nor is anything inside it.
    if (take && bare(el)) return;
    if (take) {
      found.push(el);
      return;
    }
    for (const k of kids(el)) visit(k, shell);
    if (el.shadowRoot) for (const k of kids(el.shadowRoot)) visit(k, shell);
  };
  for (const k of kids(body)) visit(k, false);
  return found.slice(0, 5);
}`;
    OVERLAY_ROOT_SOURCE = `function overlayRoot() {
  ${HELPERS}
  const overlays = (${OVERLAYS_SOURCE})();
  for (let n = this; n; n = up(n)) if (overlays.indexOf(n) >= 0) return n;
  let outer = null;
  for (let n = this; n && n !== body && n !== document.documentElement; n = up(n)) {
    if (n.nodeType !== 1) continue;
    if (isDialog(n)) return n;
    if (pinned(n) && !pinned(up(n) || body)) outer = n;
  }
  return outer;
}`;
    DESCRIBE_SOURCE = `const describe = (el) => {
    const tag = String(el.tagName || "").toLowerCase();
    const attr = (n) => (el.getAttribute ? el.getAttribute(n) : null);
    const role = attr("role");
    const type = tag === "input" ? attr("type") : null;
    const text = String(el.innerText || el.textContent || "").replace(/\\s+/g, " ").trim();
    const shown = text.length > 60 ? text.slice(0, 57) + "..." : text;
    return "<" + tag + (el.id ? "#" + el.id : "") + (role ? ' role="' + role + '"' : "") + (type ? ' type="' + type + '"' : "") + ">" + (shown ? ' "' + shown + '"' : "");
  };`;
    OVERLAY_INFO_SOURCE = `function overlayInfo() {
  ${HELPERS}
  ${DESCRIBE_SOURCE}
  const overlays = (${OVERLAYS_SOURCE})();
  return { what: describe(this), overlay: (overlays.indexOf(this) >= 0 || isDialog(this) || isConsent(this)) && !bare(this) };
}`;
    READ_DOCUMENT = `(() => {
  const findOverlays = ${OVERLAYS_SOURCE};
  const root = document.documentElement;
  if (!root) return { html: "", url: location.href };
  const mark = "data-overlay-" + Math.random().toString(36).slice(2, 10);
  let overlays = [];
  let html = "";
  try {
    try {
      overlays = findOverlays();
    } catch (e) {}
    for (const el of overlays) if (el.getRootNode && el.getRootNode() === document) el.setAttribute(mark, "");
    html = root.outerHTML;
  } finally {
    for (const el of overlays) if (el.removeAttribute) el.removeAttribute(mark);
  }
  let parsed;
  try {
    parsed = new DOMParser().parseFromString(html, "text/html");
  } catch (e) {
    return { html, url: location.href };
  }
  const drop = ["[" + mark + "]", '[role="dialog"]', '[role="alertdialog"]', '[aria-modal="true"]', "dialog", ${CONSENT_SELECTORS.map((s) => JSON.stringify(s)).join(", ")}];
  const keep = (el) =>
    el === parsed.body || el === parsed.documentElement || el.tagName === "MAIN" || el.getAttribute("role") === "main" || !!el.querySelector("main, [role=main]");
  for (const sel of drop) {
    let els = [];
    try {
      els = Array.from(parsed.querySelectorAll(sel));
    } catch (e) {}
    for (const el of els) if (!keep(el)) el.remove();
  }
  // Told apart from the markup: the form of a sign-in page may be one of the dialogs taken out.
  return { html: parsed.documentElement.outerHTML, url: location.href, password: !!document.querySelector('input[type="password" i]') };
})()`;
  }
});
function timeoutText(c, elapsedMs) {
  if ("text" in c) return `text ${JSON.stringify(c.text)} did not appear after ${elapsedMs} ms`;
  if ("gone" in c) return `text ${JSON.stringify(c.gone)} is still on the page after ${elapsedMs} ms`;
  if ("selector" in c) return `no element matches ${JSON.stringify(c.selector)} after ${elapsedMs} ms`;
  if ("url" in c) return `the url did not match ${JSON.stringify(c.url)} after ${elapsedMs} ms`;
  if ("load" in c) return `the page did not finish loading after ${elapsedMs} ms`;
  if ("idle" in c) return `the network did not go idle after ${elapsedMs} ms`;
  if ("clear" in c)
    return `the challenge is still there after ${elapsedMs} ms \u2014 a human must solve it in the browser window (\`${brand().cli} browser open <url>\` shows it), then run wait --clear again`;
  return `timed out after ${elapsedMs} ms`;
}
async function watchNetwork(page) {
  const inflight3 = /* @__PURE__ */ new Set();
  const handlers = [
    ["Network.requestWillBeSent", (p) => inflight3.add(String(p.requestId))],
    ["Network.loadingFinished", (p) => inflight3.delete(String(p.requestId))],
    ["Network.loadingFailed", (p) => inflight3.delete(String(p.requestId))]
  ];
  for (const [m, h] of handlers) page.on(m, h);
  await page.send("Network.enable").catch(() => {
  });
  return {
    count: () => inflight3.size,
    stop: () => {
      for (const [m, h] of handlers) page.off(m, h);
    }
  };
}
async function evaluate(page, expression) {
  try {
    const r = await page.send("Runtime.evaluate", { expression, returnByValue: true }, { timeoutMs: EVAL_TIMEOUT_MS });
    return r.result?.value;
  } catch (e) {
    if (isSessionGone(e)) throw e;
    return void 0;
  }
}
function urlMatcher(pattern) {
  const re = /^\/(.+)\/([a-z]*)$/.exec(pattern);
  if (re) {
    try {
      new RegExp(re[1], re[2]);
      const ctx = createContext({ src: re[1], flags: re[2], u: "" });
      const test = new Script("new RegExp(src, flags).test(u)");
      return (u) => {
        ctx.u = u;
        try {
          return test.runInContext(ctx, { timeout: REGEX_BUDGET_MS }) === true;
        } catch {
          throw new Error(`the /regex/ given to wait --url took too long on ${u.slice(0, 200)}: simplify it`);
        }
      };
    } catch (e) {
      if (e.message.includes("took too long")) throw e;
    }
  }
  if (pattern.includes("*")) {
    const rx = new RegExp(
      `^${pattern.split("*").map((s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*")}$`
    );
    return (u) => rx.test(u);
  }
  return (u) => u.includes(pattern);
}
function checker(page, cond, now, net) {
  const hasText = (t) => evaluate(page, `(document.body ? document.body.innerText : "").includes(${JSON.stringify(t)})`);
  if ("text" in cond) return async () => await hasText(cond.text) === true;
  if ("gone" in cond) return async () => await hasText(cond.gone) === false;
  if ("selector" in cond) {
    const sel = JSON.stringify(cond.selector);
    return async () => await evaluate(
      page,
      `(() => { try { const el = document.querySelector(${sel}); return !!el && el.getClientRects().length > 0; } catch { return false; } })()`
    ) === true;
  }
  if ("url" in cond) {
    const match = urlMatcher(cond.url);
    return async () => {
      const href2 = await evaluate(page, "location.href");
      return typeof href2 === "string" && match(href2);
    };
  }
  if ("load" in cond) return async () => await evaluate(page, 'document.readyState === "complete"') === true;
  if ("idle" in cond) {
    let quietSince;
    return async () => {
      if ((net?.count() ?? 0) > 0) {
        quietSince = void 0;
        return false;
      }
      quietSince ??= now();
      return now() - quietSince >= IDLE_MS;
    };
  }
  let streak = 0;
  return async () => {
    const probe = await probeChallenge({ page });
    if (!probe.ok && probe.gone) throw probe.gone;
    streak = probe.ok && !probe.challenge?.blocking ? streak + 1 : 0;
    return streak >= 2;
  };
}
async function waitFor(session, cond, opts = {}) {
  const present = KEYS.filter((k) => k in cond);
  if (present.length !== 1) throw new TypeError(`invalid wait condition ${JSON.stringify(cond)}: give exactly one of ${KEYS.join(", ")}`);
  const { now, sleep: sleep2 } = browserDeps(opts.deps);
  const start = now();
  const live = () => {
    if (opts.signal?.aborted) throw new WaitCancelledError();
  };
  if ("ms" in cond) {
    for (let left = cond.ms; ; left = cond.ms - (now() - start)) {
      live();
      if (left <= 0) break;
      await sleep2(Math.min(POLL_MS2, left));
    }
    return { waitedMs: now() - start, matched: "ms" };
  }
  const timeoutMs = opts.timeoutMs ?? ("clear" in cond ? CLEAR_TIMEOUT_MS : DEFAULT_TIMEOUT_MS3);
  const net = "idle" in cond ? await watchNetwork(session.page) : void 0;
  try {
    const check = checker(session.page, cond, now, net);
    for (; ; ) {
      live();
      if (await check()) return { waitedMs: now() - start, matched: present[0] };
      const elapsed = now() - start;
      if (elapsed >= timeoutMs) throw new WaitTimeoutError(cond, elapsed);
      await sleep2(Math.min(POLL_MS2, timeoutMs - elapsed));
    }
  } finally {
    net?.stop();
  }
}
var WaitTimeoutError;
var WaitCancelledError;
var POLL_MS2;
var DEFAULT_TIMEOUT_MS3;
var CLEAR_TIMEOUT_MS;
var EVAL_TIMEOUT_MS;
var IDLE_MS;
var REGEX_BUDGET_MS;
var KEYS;
var init_wait = __esm({
  "src/browser/wait.ts"() {
    "use strict";
    init_brand();
    init_cdp();
    init_challenge();
    init_deps();
    WaitTimeoutError = class extends Error {
      constructor(condition, elapsedMs) {
        super(timeoutText(condition, elapsedMs));
        this.condition = condition;
        this.elapsedMs = elapsedMs;
        this.name = "WaitTimeoutError";
      }
      condition;
      elapsedMs;
    };
    WaitCancelledError = class extends Error {
      constructor() {
        super("the wait was cancelled");
        this.name = "WaitCancelledError";
      }
    };
    POLL_MS2 = 250;
    DEFAULT_TIMEOUT_MS3 = 3e4;
    CLEAR_TIMEOUT_MS = 3e5;
    EVAL_TIMEOUT_MS = 2e3;
    IDLE_MS = 500;
    REGEX_BUDGET_MS = 200;
    KEYS = ["text", "gone", "selector", "url", "load", "idle", "ms", "clear"];
  }
});
var read_exports = {};
__export(read_exports, {
  closeBrowserReads: () => closeBrowserReads,
  forgetHumanAnswer: () => forgetHumanAnswer,
  readRenderedPage: () => readRenderedPage
});
function pump() {
  for (let next = queue[0]; next && active < next.limit; next = queue[0]) {
    queue.shift();
    active++;
    next.go();
  }
}
async function acquire(limit, signal, cancelled) {
  if (queue.length === 0 && active < limit) active++;
  else {
    await new Promise((resolve10, reject) => {
      const onAbort = () => {
        queue.splice(queue.indexOf(waiter), 1);
        reject(cancelled());
      };
      const waiter = {
        limit,
        go: () => {
          signal?.removeEventListener("abort", onAbort);
          resolve10();
        }
      };
      signal?.addEventListener("abort", onAbort, { once: true });
      queue.push(waiter);
    });
  }
  return () => {
    active--;
    pump();
  };
}
function track(p) {
  inflight.add(p);
  const done = () => inflight.delete(p);
  p.then(done, done);
  return p;
}
async function closeBrowserReads(opts = {}) {
  try {
    if (inflight.size > 0) {
      let timer;
      const bound = new Promise((r) => {
        timer = setTimeout(r, opts.waitMs ?? DRAIN_MS);
        timer.unref?.();
      });
      await Promise.race([Promise.allSettled([...inflight]), bound]);
      clearTimeout(timer);
    }
    const ours = launched;
    launched = void 0;
    if (!ours) return { closed: false };
    const deps = opts.deps ? browserDeps({ ...ours.deps, ...opts.deps }) : ours.deps;
    if (!await isSameBrowser(deps, ours.port, ours.host, ours.wsBrowserUrl)) return { closed: false };
    const saved = readSession();
    if (saved?.wsBrowserUrl && socketPath(saved.wsBrowserUrl) === socketPath(ours.wsBrowserUrl)) return { closed: false };
    let cdp;
    try {
      cdp = await deps.connectCdp(loopbackSocketUrl(ours.wsBrowserUrl));
    } catch {
      if (ours.pid === void 0) return { closed: false };
      deps.kill(ours.pid, "SIGTERM");
      return { closed: true };
    }
    try {
      await closeLaunched(cdp, ours.pid, deps);
    } finally {
      await cdp.close();
    }
    return { closed: true };
  } catch {
    return { closed: false };
  }
}
async function render(url, opts, deps, timeoutMs, run2) {
  const { cdp, profile, headless, binary } = opts;
  const session = await withBrowserLock(
    async () => {
      if (run2.stopped) throw new Error("stopped");
      return openBrowserSession({ cdp, profile, headless, binary, deps, scratch: true, ownOnly: true });
    },
    { deps }
  );
  run2.session = session;
  if (session.spawned) {
    const { host, port, pid, browserSocket } = session;
    launched = { host, port, wsBrowserUrl: browserSocket, ...pid !== void 0 ? { pid } : {}, deps };
  }
  let status;
  let mime;
  let mainFrame;
  const onResponse = (p) => {
    if (p.type !== "Document" || p.frameId !== mainFrame || typeof p.response?.status !== "number") return;
    status = p.response.status;
    mime = typeof p.response.mimeType === "string" ? p.response.mimeType : void 0;
  };
  let handed = false;
  const attempt = async (loaded) => {
    const page = session.page;
    if (run2.stopped) throw new Error("stopped");
    mainFrame = (await page.send("Page.getFrameTree")).frameTree.frame.id;
    page.on("Network.responseReceived", onResponse);
    await page.send("Network.enable");
    await page.send("Page.setDownloadBehavior", { behavior: "deny" }).catch((e) => {
      throw new Error(`could not refuse downloads in the reading tab (${e.message}), so ${url} was not loaded`);
    });
    let nav = { url };
    if (loaded)
      await waitFor(session, { load: true }, { timeoutMs: Math.min(AFTER_WALL_LOAD_MS, timeoutMs / 3), deps }).catch((e) => {
        if (isSessionGone(e)) throw e;
      });
    else nav = await session.navigate(url, { waitUntil: "load", timeoutMs });
    if (mime && !WEB_PAGE.test(mime)) throw new Error(`${url} is not a web page but ${mime}`);
    if (opts.waitUntil !== "load") {
      const idleMs = opts.waitUntil === "idle" ? timeoutMs / 2 : Math.min(IDLE_CAP_MS, timeoutMs);
      await waitFor(session, { idle: true }, { timeoutMs: idleMs, deps }).catch(() => {
      });
    }
    const statusNow = () => status ?? nav.status ?? 200;
    const code = statusNow();
    const take = async () => {
      const got = await page.send(
        "Runtime.evaluate",
        { expression: opts.fullPage ? WHOLE_DOCUMENT : READ_DOCUMENT, returnByValue: true },
        { timeoutMs }
      );
      const finalUrl = typeof got.result?.value?.url === "string" ? got.result.value.url : nav.url;
      const html = typeof got.result?.value?.html === "string" ? got.result.value.html : "";
      const read3 = extractFromHtml(html, finalUrl, opts);
      const field = got.result?.value?.password === true ? '<input type="password">' : "";
      const door2 = signInPage(url, { url: finalUrl, status: statusNow(), body: html + field });
      const note = [door2 && signInNote(url, finalUrl), hiddenNote(read3.hiddenDropped)].filter(Boolean).join(" ");
      return { ...read3, finalUrl, status: statusNow(), extractor: "browser", ...door2 ? { obstacle: door2 } : {}, ...note ? { note } : {} };
    };
    const seen = await detectChallenge(session);
    const first = await take();
    const quoted = !!seen && code < 400 && !provenByMarkup(seen.signals) && !!first.text.trim() && !isCheckSpeaking(`${first.title ?? ""}
${first.text}`);
    const challenge = quoted ? null : seen;
    const blocked = (c) => ({
      text: "",
      finalUrl: first.finalUrl,
      status: code >= 400 ? code : 403,
      extractor: "browser",
      ...asksForAHuman(c) ? { humanCheck: { by: c.kind, finalUrl: first.finalUrl, status: code >= 400 ? code : 403, signals: c.signals } } : {},
      note: `${c.kind} challenge \u2014 open it with \`${brand().cli} browser open ${url}\` and let the human solve it`
    });
    const asIs = challenge?.blocking ? blocked(challenge) : first;
    if (!opts.human) return asIs;
    const door = first.obstacle?.kind === "sign-in" ? "sign-in page" : void 0;
    const found = challenge?.blocking ? `${challenge.kind} challenge` : humanWall(first.text) ?? door;
    const past = (r, note) => ({
      ...r,
      status: r.status >= 400 ? 200 : r.status,
      ...note ? { note } : {},
      handoff: "cleared"
    });
    if (!found) return handed ? past(first) : first;
    if (handed && !loaded) return { ...asIs, note: [asIs.note, "Its tab was closed before anyone got past it."].filter(Boolean).join(" "), handoff: "timeout" };
    const wall = `${/^[aeiou]/i.test(found) ? "an" : "a"} ${found}`;
    const nobody = session.headless ? "the browser runs headless" : canShowWindow(deps.platform) ? void 0 : "no window can be shown here";
    if (nobody) return { ...asIs, note: [asIs.note, `It needs a human, and ${nobody}.`].filter(Boolean).join(" "), handoff: "no-window" };
    const human = opts.human === true ? {} : opts.human;
    const asks = askFirst(human, deps);
    const answer = asks === "never" ? "never" : asks === "ask" ? await answerFor(url, found, deps) : "unavailable";
    if (answer === "never" || answer === "later" || answer === "no-answer") {
      const why = answer === "never" ? `It needs a human, and handoffs are off (${envName("HUMAN_ASK")}=never).` : answer === "later" ? "It needs a human, who chose to get past it later." : "It needs a human, and nobody answered the question whether to bring it forward.";
      return { ...asIs, note: [asIs.note, why].filter(Boolean).join(" "), handoff: "declined" };
    }
    handed = true;
    const cleared = await handOff(session, url, wall, !!challenge?.blocking, human, deps, take, opts.signal);
    if (answer === "solve" && !cleared) answered = { answer: "no-answer", at: deps.now() };
    if (answer === "solve" && cleared) await deps.notifyHuman(1, 1).catch(() => false);
    if (cleared) return past(cleared, [cleared.note, `Read after a human got past ${wall}.`].filter(Boolean).join(" "));
    const secs = Math.round((human.timeoutMs ?? humanTimeoutMs()) / 1e3);
    return { ...asIs, note: [asIs.note, `Nobody got past it within ${secs} s.`].filter(Boolean).join(" "), handoff: "timeout" };
  };
  try {
    try {
      return await attempt(false);
    } catch (e) {
      if (!isSessionGone(e) || run2.stopped) throw e;
    }
    try {
      return await attempt(await session.reattach());
    } catch (e) {
      if (!isSessionGone(e)) throw e;
      throw new Error("the page closed or replaced its own tab while it loaded, twice");
    }
  } finally {
    await deps.discovery.closeTarget(session.port, session.targetId, session.host).catch(() => {
    });
    await session.detach();
  }
}
function askFirst(human, deps) {
  if (human.ask === false) return "hand";
  if (human.ask === true) return "ask";
  const mode2 = humanAskMode(deps.env("HUMAN_ASK") ?? "ask");
  return mode2 === "always" ? "hand" : mode2;
}
function answerFor(url, check, deps) {
  if (answered && deps.now() - answered.at < ANSWER_HOLDS_MS) return Promise.resolve(answered.answer);
  asking ??= deps.askHuman([{ url, check }]).catch(() => "unavailable").then((answer) => {
    answered = { answer, at: deps.now() };
    asking = void 0;
    return answer;
  });
  return asking;
}
function forgetHumanAnswer() {
  answered = void 0;
  asking = void 0;
}
async function handOff(session, url, wall, challenged, human, deps, take, signal) {
  const tell = human.tell ?? ((m) => void process.stderr.write(`${m}
`));
  const timeoutMs = human.timeoutMs ?? humanTimeoutMs();
  const start = deps.now();
  const left = () => timeoutMs - (deps.now() - start);
  const { cli, name } = brand();
  const restore = await session.showToHuman();
  tell(
    `${cli}: ${url} is behind ${wall}. It is open in the ${name} browser window (its own profile, not your browser): get past it there and the read goes on by itself \u2014 waiting up to ${Math.round(timeoutMs / 1e3)} s.`
  );
  try {
    if (challenged) await waitFor(session, { clear: true }, { timeoutMs, deps, ...signal ? { signal } : {} });
    for (; ; ) {
      await waitFor(session, { load: true }, { timeoutMs: Math.max(1, Math.min(AFTER_WALL_LOAD_MS, left())), deps }).catch(() => {
      });
      const challenge = await detectChallenge(session);
      if (!challenge?.blocking) {
        const r = await take();
        if (!humanWall(r.text) && r.obstacle?.kind !== "sign-in") {
          tell(`${cli}: got past it \u2014 read ${url}.`);
          return r;
        }
      }
      if (left() <= 0) break;
      if (signal?.aborted) throw new Error(`reading ${url} in the browser was cancelled`);
      await deps.sleep(Math.min(WALL_POLL_MS, left()));
    }
  } catch (e) {
    if (!(e instanceof WaitTimeoutError)) throw e;
  } finally {
    await restore();
  }
  tell(`${cli}: ${url} is still behind ${wall} after ${Math.round(timeoutMs / 1e3)} s \u2014 read without it.`);
  return void 0;
}
function readRenderedPage(url, opts = {}) {
  return track(read(url, opts));
}
async function read(url, opts) {
  const cancelled = () => new Error(`reading ${url} in the browser was cancelled`);
  const { signal } = opts;
  if (signal?.aborted) throw cancelled();
  const offline = offlineRefusal(url);
  if (offline) throw new Error(offline);
  const deps = browserDeps(opts.deps);
  const timeoutMs = opts.timeoutMs ?? envInt("BROWSER_TIMEOUT_MS", 3e4, 5e3, 3e5);
  const human = opts.human === true ? {} : opts.human || void 0;
  const humanMs = human ? (human.timeoutMs ?? humanTimeoutMs()) + (askFirst(human, deps) === "ask" ? humanAskTimeoutMs() + ASK_GRACE_MS : 0) : 0;
  const release = await acquire(envInt("BROWSER_CONCURRENCY", 1, 1, 4), signal, cancelled);
  if (signal?.aborted) {
    release();
    throw cancelled();
  }
  const run2 = { stopped: false };
  const work = track(render(url, opts, deps, timeoutMs, run2));
  work.then(release, release);
  let stop;
  const cut2 = new Promise((_, reject) => {
    stop = reject;
  });
  const budgetMs = humanMs ? 2 * timeoutMs + humanMs : timeoutMs;
  const timer = setTimeout(() => stop(new Error(`reading ${url} in the browser did not finish within ${budgetMs} ms`)), budgetMs);
  const onAbort = () => stop(cancelled());
  signal?.addEventListener("abort", onAbort, { once: true });
  try {
    return await Promise.race([work, cut2]);
  } catch (e) {
    run2.stopped = true;
    work.catch(() => {
    });
    await run2.session?.detach();
    throw e;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }
}
var IDLE_CAP_MS;
var WEB_PAGE;
var HUMAN_TIMEOUT_MS;
var humanTimeoutMs;
var WALL_POLL_MS;
var AFTER_WALL_LOAD_MS;
var active;
var queue;
var DRAIN_MS;
var launched;
var inflight;
var WHOLE_DOCUMENT;
var ANSWER_HOLDS_MS;
var ASK_GRACE_MS;
var answered;
var asking;
var init_read = __esm({
  "src/browser/read.ts"() {
    "use strict";
    init_ask();
    init_brand();
    init_cache_mode();
    init_fetch();
    init_html();
    init_cdp();
    init_challenge();
    init_human_check();
    init_obstacle();
    init_stand_in();
    init_deps();
    init_launch();
    init_discovery();
    init_mode();
    init_overlay();
    init_session();
    init_state();
    init_wait();
    IDLE_CAP_MS = 3e3;
    WEB_PAGE = /^(?:text\/html|application\/xhtml\+xml)$/i;
    HUMAN_TIMEOUT_MS = 3e5;
    humanTimeoutMs = () => envInt("HUMAN_TIMEOUT_MS", HUMAN_TIMEOUT_MS, 1e4, 36e5);
    WALL_POLL_MS = 1e3;
    AFTER_WALL_LOAD_MS = 1e4;
    active = 0;
    queue = [];
    DRAIN_MS = 5e3;
    inflight = /* @__PURE__ */ new Set();
    WHOLE_DOCUMENT = "({ html: document.documentElement ? document.documentElement.outerHTML : '', url: location.href })";
    ANSWER_HOLDS_MS = 6e5;
    ASK_GRACE_MS = 15e3;
  }
});
var ENGINE_VERSION = "1.43.5";
init_brand();
init_pdf();
init_doc();
init_video();
init_redact();
init_session();
init_read();
init_cli_kit();
init_cdp();
init_overlay();
init_state();
init_challenge();
init_mode();
init_detect();
init_profile();
init_ask();
init_brand();
init_cache_mode();
init_fetch();
init_html();
init_exec();
init_walls();
var OPENCODE_PERMISSIONS = JSON.stringify({
  permission: { "*": "deny", bash: "deny", edit: "deny", write: "deny", execute: "deny", task: "deny", webfetch: "allow", websearch: "allow" }
});
init_exec();
init_fetch();
init_markdown2();
init_markdown_text();
init_firecrawl();
init_text();
init_qualified();
init_url();
init_rank();
init_walls();
init_human_check();
init_obstacle();
init_host_page();
init_locale();
init_exec2();
init_brand();
init_cache_mode();
init_exec2();
init_forge_host();
init_private_dir();
init_text();
init_shared();
var STALE_STAGING_MS = 24 * 60 * 60 * 1e3;
init_brand();
init_cache_mode();
init_exec2();
init_fetch();
init_forge_host();
init_retry();
init_text();
init_trim();
init_shared();
var MAX_BODY_BYTES = 4 * 1024 * 1024;
init_fetch();
init_trim();
var NPM_TIME_TAIL_FIRST_BYTES = 256 * 1024;
var NPM_TIME_TAIL_BYTES = 2 * 1024 * 1024;
init_charset();
init_brand();
init_fetch();
var ROBOTS_TTL_MS = 24 * 60 * 60 * 1e3;
var UNREACHABLE_TTL_MS = 5 * 60 * 1e3;
init_structured();
init_charset();
init_fetch();
init_html();
init_trim();
var HTML_ELEMENTS = /* @__PURE__ */ new Set([...BLOCK_TAGS, ...INLINE_TAGS, "br", "hr", "img", "h1", "h2", "h3", "h4", "h5", "h6"]);
var SITEMAP_MAX_BYTES = 50 * 1024 * 1024;
var gunzipAsync = promisify(gunzip);
init_brand();
init_cache_mode();
init_fetch();
init_locale();
init_url();
init_shared();
var INLINE_TAG = /<\/?(?:a|abbr|b|bdi|bdo|cite|code|em|i|kbd|mark|q|s|samp|small|span|strong|sub|sup|time|u|var|wbr)\b[^<>]*>/gi;
function stripTags(s) {
  return decodeEntities(s.replace(INLINE_TAG, "").replace(/<[^<>]*>/g, " ")).replace(/\s+/g, " ").trim();
}
function ddgRedirectTarget(href2) {
  const uddg = /[?&]uddg=([^&]+)/.exec(href2);
  if (uddg) {
    try {
      return decodeURIComponent(uddg[1]);
    } catch {
    }
  }
  return href2.startsWith("//") ? `https:${href2}` : href2;
}
var attrPattern = (name) => new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'<>=\`]+))`, "i");
var HREF_ATTR = attrPattern("href");
var CLASS_ATTR = attrPattern("class");
var NAME_ATTR = attrPattern("name");
var TYPE_ATTR = attrPattern("type");
var VALUE_ATTR = attrPattern("value");
function attr2(attrs, re) {
  const m = re.exec(attrs);
  return m ? decodeEntities(m[1] ?? m[2] ?? m[3] ?? "") : void 0;
}
function hasClass(attrs, cls) {
  return (attr2(attrs, CLASS_ATTR) ?? "").split(/\s+/).includes(cls);
}
function hostIs(url, domain) {
  try {
    const host = new URL(url).hostname;
    return host === domain || host.endsWith(`.${domain}`);
  } catch {
    return false;
  }
}
var OPEN_A = /<a\b([^<>]*)>/gi;
var element = (tag, cls) => ({ open: new RegExp(`<${tag}\\b([^<>]*)>`, "gi"), close: new RegExp(`</${tag}\\s*>`, "i"), cls });
function parseBlocks(body, limit, shape) {
  const anchors = [];
  for (const m of body.matchAll(OPEN_A)) {
    if (hasClass(m[1], shape.anchor)) anchors.push({ start: m.index, end: m.index + m[0].length, attrs: m[1] });
  }
  const found = [];
  for (let i = 0; i < anchors.length && found.length < limit; i++) {
    const a = anchors[i];
    const block = body.slice(a.end, anchors[i + 1]?.start ?? body.length);
    const close = /<\/a\s*>/i.exec(block);
    const href2 = attr2(a.attrs, HREF_ATTR);
    if (!close || !href2) continue;
    const url = shape.resolve(href2);
    if (!url) continue;
    const rest = block.slice(close.index + close[0].length);
    found.push({ url, title: stripTags(block.slice(0, close.index)) || url, snippet: elementText(rest, shape.snippet) });
  }
  return found;
}
function elementText(html, el) {
  for (const m of html.matchAll(el.open)) {
    if (!hasClass(m[1], el.cls)) continue;
    const inner = html.slice(m.index + m[0].length);
    const end = el.close.exec(inner);
    return end ? stripTags(inner.slice(0, end.index)) : "";
  }
  return "";
}
function ddgDestination(href2) {
  const url = ddgRedirectTarget(href2);
  if (!/^https?:\/\//i.test(url)) return void 0;
  const unwrapped = url !== (href2.startsWith("//") ? `https:${href2}` : href2);
  return unwrapped || !hostIs(url, "duckduckgo.com") ? url : void 0;
}
function parseDdgHtml(body, limit = 50) {
  return parseBlocks(body, limit, { anchor: "result__a", snippet: element("a", "result__snippet"), resolve: ddgDestination });
}
function parseDdgLite(body, limit = 50) {
  return parseBlocks(body, limit, { anchor: "result-link", snippet: element("td", "result-snippet"), resolve: ddgDestination });
}
function parseMojeek(body, limit = 50) {
  return parseBlocks(body, limit, {
    anchor: "title",
    snippet: element("p", "s"),
    // Mojeek links its results directly, so its own links are the ones on its
    // own host. Its blog, or a page ABOUT Mojeek, is a result like any other.
    resolve: (h) => {
      const url = h.startsWith("//") ? `https:${h}` : h;
      return /^https?:\/\//i.test(url) && !/^https?:\/\/(?:www\.)?mojeek\.com(?:[:/?#]|$)/i.test(url) ? url : void 0;
    }
  });
}
var OPEN_FORM = /<form\b[^<>]*>/gi;
var INPUT = /<input\b([^<>]*)>/gi;
function ddgNextForm(body) {
  const forms = [...body.matchAll(OPEN_FORM)];
  for (let i = 0; i < forms.length; i++) {
    const chunk = body.slice(forms[i].index + forms[i][0].length, forms[i + 1]?.index ?? body.length);
    const end = chunk.search(/<\/form\s*>/i);
    const fields = {};
    let next = false;
    for (const m of (end < 0 ? chunk : chunk.slice(0, end)).matchAll(INPUT)) {
      const value = attr2(m[1], VALUE_ATTR) ?? "";
      if (attr2(m[1], TYPE_ATTR)?.toLowerCase() === "submit") next ||= /^\s*next\b/i.test(value);
      else {
        const name = attr2(m[1], NAME_ATTR);
        if (name) fields[name] = value;
      }
    }
    if (next) return fields;
  }
  return void 0;
}
function ddgNext(endpoint) {
  return (body, q, kl, p) => {
    const form = ddgNextForm(body);
    if (!form) return null;
    return `${endpoint}?${new URLSearchParams({ ...form, q, kl, s: form.s || String((p + 1) * 10) })}`;
  };
}
function mojeekLocaleParams(locale) {
  if (!locale) return "";
  const lang = `&lb=${encodeURIComponent(locale.lang)}&lbb=100`;
  return locale.region === "WT" ? lang : `${lang}&rb=${encodeURIComponent(locale.region)}&rbb=10`;
}
var SPECS = {
  // Page one only: every later page is the one the previous page's own Next
  // form names (see ddgNextForm).
  ddg: {
    label: "DuckDuckGo",
    url: (q, _p, kl) => `https://html.duckduckgo.com/html/?q=${encodeURIComponent(q)}&kl=${encodeURIComponent(kl)}`,
    parse: parseDdgHtml,
    next: ddgNext("https://html.duckduckgo.com/html/")
  },
  ddglite: {
    label: "DuckDuckGo Lite",
    url: (q, _p, kl) => `https://lite.duckduckgo.com/lite/?q=${encodeURIComponent(q)}&kl=${encodeURIComponent(kl)}`,
    parse: parseDdgLite,
    next: ddgNext("https://lite.duckduckgo.com/lite/")
  },
  // Mojeek's `s` is the 1-BASED index of the first result, 10 per page — so
  // page 2 starts at 11, not 10. Its own crawler and index, which is why it is
  // worth asking at all: it surfaces pages the DDG family does not have.
  mojeek: {
    label: "Mojeek",
    url: (q, p, _kl, locale) => `https://www.mojeek.com/search?q=${encodeURIComponent(q)}${p > 0 ? `&s=${p * 10 + 1}` : ""}${mojeekLocaleParams(locale)}`,
    parse: parseMojeek
  }
};
init_brand();
init_cache_mode();
init_fetch();
init_firecrawl();
init_locale();
init_trim();
init_url();
init_shared();
var probeCache2 = new ProbeMemo();
init_stack();
init_firecrawl_pins();
init_pool();
init_run_lock();
init_cache();
init_no_write();
init_no_write();
init_fetch();
var FINGERPRINT_MAX_BYTES = 64 * 1024 * 1024;
init_tables();
init_brand();
init_cache_mode();
init_fetch();
init_pool();
init_html();
init_markdown2();
init_text();
init_url();
init_firecrawl();
var LINK_TAG_RE = new RegExp(`<(a|area)(?=[\\s/>])${TAG_REST}`, "gi");
init_brand();
init_fetch();
init_pool();
init_stack();
init_trim();
var MIN_ANSWER_BYTES = 4 * 1024 * 1024;
var ANSWER_BYTES_PER_VECTOR = 128 * 1024;
init_brand();
init_fetch();
init_rank();
init_trim();
init_shared();
function* bracketTokens(text) {
  let i = text.indexOf("[");
  let close = -1;
  let newline = -1;
  while (i >= 0) {
    if (close < i) close = text.indexOf("]", i + 1);
    if (close < 0) return;
    if (newline < i) newline = (text.indexOf("\n", i) + 1 || text.length + 1) - 1;
    if (newline < close) {
      i = text.indexOf("[", newline);
      continue;
    }
    if (close === i + 1 || text[close + 1] === "(") {
      i = text.indexOf("[", close + 1);
      continue;
    }
    yield { index: i, end: close + 1, inner: text.slice(i + 1, close) };
    i = text.indexOf("[", close + 1);
  }
}
var chomp = (line) => line.endsWith("\r") ? line.slice(0, -1) : line;
function stripHtmlComments(text) {
  const lastClose = text.lastIndexOf("-->");
  if (lastClose < 0 || !text.includes("<!--")) return text;
  let out = "";
  let kept = 0;
  let fence;
  let eol = -1;
  let blank = true;
  for (let at = 0; at < text.length; ) {
    if (at > eol) {
      const newline = text.indexOf("\n", at);
      eol = newline < 0 ? text.length : newline;
    }
    const next = blank ? fenceAfter(text.slice(at, eol), fence) : fence;
    const comment = fence || next ? -1 : commentIn(text, at, eol, lastClose);
    if (comment >= 0) {
      const end = text.indexOf("-->", comment + 4) + 3;
      out += text.slice(kept, comment) + text.slice(comment, end).replace(/[^\n]/g, " ");
      blank = end > eol || blank && text.slice(at, comment).trim() === "";
      kept = at = end;
      continue;
    }
    fence = next;
    at = eol + 1;
    blank = true;
  }
  return out + text.slice(kept);
}
function commentIn(text, from, to, lastClose) {
  const line = text.slice(from, to);
  if (!line.includes("<!--")) return -1;
  const token = /`+|<!--/g;
  const single = /* @__PURE__ */ new Set();
  let m;
  while (m = token.exec(line)) {
    if (m[0] === "<!--") return from + m.index + 4 <= lastClose ? from + m.index : -1;
    const n = m[0].length;
    if (single.has(n)) continue;
    const runs = /`+/g;
    runs.lastIndex = token.lastIndex;
    let r = runs.exec(line);
    while (r && r[0].length !== n) r = runs.exec(line);
    if (r) token.lastIndex = runs.lastIndex;
    else single.add(n);
  }
  return -1;
}
function stripInlineCode(line) {
  if (!line.includes("`")) return line;
  const runs = [...line.matchAll(/`+|\n/g)].map((m) => ({ at: m.index, len: m[0] === "\n" ? 0 : m[0].length }));
  const closes = new Array(runs.length).fill(-1);
  let ahead = /* @__PURE__ */ new Map();
  for (let i = runs.length - 1; i >= 0; i--) {
    const { len } = runs[i];
    if (len === 0) {
      ahead = /* @__PURE__ */ new Map();
      continue;
    }
    closes[i] = ahead.get(len) ?? -1;
    ahead.set(len, i);
  }
  let out = "";
  let from = 0;
  for (let i = 0; i < runs.length; i++) {
    const j = closes[i];
    if (j < 0) continue;
    out += `${line.slice(from, runs[i].at)} `;
    from = runs[j].at + runs[j].len;
    i = j;
  }
  return out + line.slice(from);
}
function codeMask(lines) {
  let open2;
  return lines.map((line) => {
    const before = open2;
    open2 = fenceAfter(line, open2);
    return before !== void 0 || open2 !== void 0;
  });
}
var isHeadingOrRule = (t) => /^#{1,6}\s/.test(t) || /^([-*_])\1{2,}$/.test(t);
var isTableSeparator = (line) => /\|/.test(line) && /^[\s:|-]+$/.test(line.trim()) && /-/.test(line);
var isTableRow = (line) => /\|/.test(line.trim()) && !isTableSeparator(line);
var isListItem = (line) => /^\s*([-*+]|\d+\.)\s+\S/.test(line);
var isReferenceDefinition = (line) => /^ {0,3}\[[^\]\n]+\]:[ \t]*(?:<[^>\n]*>|\S+)(?:[ \t]+(?:"[^"\n]*"|'[^'\n]*'|\([^)\n]*\)))?[ \t]*$/.test(line);
function tableCells2(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim()).join(" ");
}
function extractClaimUnits(text, opts = {}) {
  const lines = stripHtmlComments(text).split("\n").map(chomp);
  const code = codeMask(lines);
  const extra = opts.exclude ? opts.exclude(lines) : [];
  const skip = (i2) => code[i2] === true || extra[i2] === true;
  const quoteMode = opts.blockquotes ?? "unit";
  const skipHeader = opts.skipTableHeader !== false;
  const stored = (raw) => opts.keepInlineCode ? raw : stripInlineCode(raw);
  const units = [];
  let prose2 = [];
  let section;
  const tag = (u) => section === void 0 ? u : { ...u, section };
  const flush2 = () => {
    if (prose2.some((l) => stripInlineCode(l).trim())) units.push(tag({ kind: "text", text: prose2.join(" ") }));
    prose2 = [];
  };
  let i = 0;
  while (i < lines.length) {
    if (skip(i)) {
      flush2();
      i++;
      continue;
    }
    const raw = lines[i];
    const line = stripInlineCode(raw);
    const t = line.trim();
    if (!prose2.length && isReferenceDefinition(raw)) {
      i++;
      continue;
    }
    if (raw.trim() === "" || isHeadingOrRule(t) || isTableSeparator(line)) {
      flush2();
      if (/^#{1,6}\s/.test(t)) section = opts.sectionTag?.(t);
      i++;
      continue;
    }
    if (isTableRow(line)) {
      flush2();
      const next = i + 1 < lines.length && !skip(i + 1) ? stripInlineCode(lines[i + 1]) : "";
      if (!(skipHeader && isTableSeparator(next))) units.push(tag({ kind: "text", text: tableCells2(stored(raw)) }));
      i++;
      continue;
    }
    if (/^\s*>/.test(line)) {
      if (quoteMode === "prose") {
        const dequoted = stored(raw).replace(/^\s*>\s?/, "").trim();
        if (dequoted) prose2.push(dequoted);
        i++;
        continue;
      }
      flush2();
      const quoted = [];
      while (i < lines.length && !skip(i)) {
        if (!/^\s*>/.test(stripInlineCode(lines[i]))) break;
        const dq = stored(lines[i]).replace(/^\s*>\s?/, "").trim();
        if (dq) quoted.push(dq);
        i++;
      }
      if (quoted.length) units.push(tag({ kind: "text", text: quoted.join(" ") }));
      continue;
    }
    if (isListItem(line)) {
      flush2();
      const items = [];
      while (i < lines.length && !skip(i)) {
        const rawL = lines[i];
        const l = stripInlineCode(rawL);
        const tt = l.trim();
        if (rawL.trim() === "" || isHeadingOrRule(tt) || isTableSeparator(l) || isTableRow(l)) break;
        if (isListItem(l))
          items.push(
            stored(rawL).replace(/^\s*([-*+]|\d+\.)\s+/, "").trim()
          );
        else if (items.length) items[items.length - 1] += ` ${stored(rawL).trim()}`;
        else items.push(stored(rawL).trim());
        i++;
      }
      units.push(tag({ kind: "list", items }));
      continue;
    }
    if (t || opts.keepInlineCode) prose2.push(stored(raw));
    i++;
  }
  flush2();
  return units;
}
function unitTexts(unit) {
  return unit.kind === "text" ? [unit.text] : unit.items;
}
function citationTokensIn(text, isCitation) {
  const masked = stripInlineCode(text);
  const out = [];
  for (const m of bracketTokens(masked)) {
    for (const tok of citationsInBracket(m.inner, isCitation)) if (!out.includes(tok)) out.push(tok);
  }
  return out;
}
function citationsInBracket(inner, isCitation) {
  const tok = inner.trim();
  const unwrapped = tok.startsWith("[") ? tok.slice(1).trim() : tok;
  const parts = unwrapped.split(/[,;]/).map((p) => p.trim());
  if (parts.length > 1 && parts.every((p) => isCitation(p))) return parts;
  if (isCitation(tok)) return [tok];
  return unwrapped !== tok && isCitation(unwrapped) ? [unwrapped] : [];
}
function collectCitations(text, isCitation, opts = {}) {
  const grounding = [];
  for (const unit of extractClaimUnits(text, opts)) {
    for (const part of unitTexts(unit)) {
      for (const tok of citationTokensIn(part, isCitation)) if (!grounding.includes(tok)) grounding.push(tok);
    }
  }
  const all = [];
  for (const m of bracketTokens(text)) {
    for (const tok of citationsInBracket(m.inner, isCitation)) if (!all.includes(tok)) all.push(tok);
  }
  return { grounding, inertOnly: all.filter((t) => !grounding.includes(t)) };
}
var UNIT2 = String.raw`(?:[%\u2030$\u00A3\u20AC]|\u00B0[CF]?|(?:years?|months?|weeks?|days?|hours?|minutes?|seconds?|kg|mg|\u03BCg|\u00B5g|ng|g|t|mL|ml|cl|dl|L|l|mmol|mol|kPa|Pa|mm\s?Hg|mm|cm|km|m|min|h|s|kJ|J|kcal|kWh|kW|W|N|V|A|Hz|million|billion|euros?|dollars?|pounds?)[\u00B2\u00B3]?(?![\p{L}\p{N}]))(?:\s?(?:\/|per\s)\s?[\p{L}\d]{1,10})?`;
var STATED_AFTER = new RegExp(
  String.raw`^\s{0,3}${UNIT2}\s{0,3}(?:[=\u2248]|[+*\u00F7\u2212\u00D7x](?!\s?10[\^\u2070\u00B9\u00B2\u00B3\u2074-\u207B])(?:[^=;,.\n]|[.,]\d){1,40}=)`,
  "u"
);
var STATED_BEFORE = new RegExp(String.raw`\d\s{0,3}${UNIT2}\s{0,3}[=\u2248]\s{0,3}$`, "u");
init_brand();
init_no_write();
init_brand();
init_cli_kit();
var PROTOCOL_VERSIONS = ["2024-11-05", "2025-03-26", "2025-06-18", "2025-11-25"];
var LATEST_PROTOCOL = PROTOCOL_VERSIONS[PROTOCOL_VERSIONS.length - 1];
init_brand();
init_redact();
init_brand();
init_brand();
var MAX_BODY_BYTES2 = 4 * 1024 * 1024;
var DRAIN_LIMIT = MAX_BODY_BYTES2 * 8;

// src/engine.ts
configure({
  name: "ultrawatch",
  envPrefix: "ULTRAWATCH",
  cli: "ultrawatch",
  contactUrl: "https://github.com/maxgfr/ultrawatch"
});

// src/check.ts
var CLAIM_MIN_WORDS = 6;
var SENTENCE_MIN_WORDS = 3;
var STATEMENT_END = /[.!…。！]["'”’»)\]*_]*$/u;
var QUOTE_MIN_WORDS = 4;
var SLACK_S = 5;
var STAMP2 = /^V(\d+) ((?:\d+:)?\d{1,2}:\d{2})$/;
var META = /^(?:V(\d+) )?M$/;
function isVideoCitation(token) {
  return STAMP2.test(token) || META.test(token);
}
function normalizeCitations(answer) {
  return answer.replace(/\[([^\]\n]+)\](\([^)\s]*\))?/g, (whole, inner, link) => {
    const parts = inner.split(/[;,]/).map((p) => p.trim());
    let video;
    const out = [];
    for (const p of parts) {
      const m = STAMP2.exec(p) ?? META.exec(p);
      if (m) {
        video = m[1] !== void 0 ? `V${m[1]}` : video;
        out.push(p);
      } else if (video && STAMP2.test(`${video} ${p}`)) out.push(`${video} ${p}`);
      else return whole;
    }
    return link !== void 0 || out.join("; ") !== inner ? `[${out.join("; ")}]` : whole;
  });
}
var runKey = (meta) => meta.key ?? meta.id;
var readJson3 = (path) => {
  try {
    return JSON.parse(readFileSync2(path, "utf8"));
  } catch {
    return void 0;
  }
};
function checked(label, dir) {
  const run2 = readVideoRun(dir);
  if (!run2) return { label, unread: `no run in ${dir}` };
  const frames = readJson3(join2(dir, "frames.json"));
  return {
    label,
    meta: run2.meta,
    segments: run2.segments,
    ...Array.isArray(frames) ? { frames: frames.map((f) => Number(f.time)).filter(Number.isFinite) } : {}
  };
}
function unreadRun(dir) {
  const run2 = resolve5(dir);
  return unreadInCorpus(dirname3(run2)).get(basename6(run2));
}
function videosOf(dir, videos) {
  const out = /* @__PURE__ */ new Map();
  const gone = unreadInCorpus(dir);
  const read2 = (label, id) => {
    const unread = gone.get(id);
    return unread === void 0 ? checked(label, join2(dir, id)) : { label, unread };
  };
  if (videos?.length) {
    videos.forEach((id, i) => out.set(`V${i + 1}`, read2(`V${i + 1}`, id)));
    return out;
  }
  if (readVideoRun(dir)) {
    const unread = unreadRun(dir);
    return /* @__PURE__ */ new Map([["V1", unread === void 0 ? checked("V1", dir) : { label: "V1", unread }]]);
  }
  if (existsSync(join2(dir, "corpus.json"))) {
    const corpus = readJson3(join2(dir, "corpus.json"));
    if (!Array.isArray(corpus?.videos)) return { error: `${join2(dir, "corpus.json")} is not a readable corpus \u2014 run \`ultrawatch list\` again` };
    for (const v of corpus.videos) {
      if (typeof v.label !== "string" || typeof v.id !== "string") continue;
      const c = read2(v.label, v.id);
      out.set(v.label, c.unread ? { label: v.label, unread: typeof v.reason === "string" ? v.reason : "not read" } : c);
    }
    return out;
  }
  const runs = listVideoRuns(dir);
  if (runs.length === 1) return /* @__PURE__ */ new Map([["V1", checked("V1", runs[0].dir)]]);
  if (runs.length > 1) {
    return {
      error: `${dir} holds ${runs.length} videos and no corpus \u2014 pass --videos <id,id,\u2026> to say which is V1, V2\u2026 (${runs.map((r) => runKey(r.meta)).join(", ")})`
    };
  }
  return { error: `${dir} is neither a video run (meta.json, segments.json) nor a corpus (corpus.json)` };
}
var NOTE_KINDS = /* @__PURE__ */ new Set(["short-uncited", "inert", "meta-only", "on-screen-quote"]);
var words = (t) => t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
var prose = (t) => /^\s*\[[^\]]*\]\([^)]*\)\s*$/.test(t) ? "" : t.replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[[^\]]*\]/g, " ");
var SOURCES_HEADING = /^#{1,6}\s+(?:sources?|references?|citations?|liens?|références?|bibliograph\w*)\b/i;
function closingSourcesMask(lines) {
  const mask = lines.map(() => false);
  const headings = lines.map((l, i) => /^#{1,6}\s/.test(l.trim()) ? i : -1).filter((i) => i >= 0);
  const last = headings[headings.length - 1];
  if (last !== void 0 && SOURCES_HEADING.test(lines[last].trim())) for (let i = last; i < lines.length; i++) mask[i] = true;
  return mask;
}
function lineFinder(lines) {
  const flat = lines.map(
    (l) => l.replace(/`/g, "").replace(/^\s*(?:[-*+]|\d+\.|>)\s+/, "").replace(/\|/g, " ").replace(/\s+/g, " ").trim()
  );
  let cursor = 0;
  return (text) => {
    const probe = text.replace(/`/g, "").replace(/\s+/g, " ").trim().slice(0, 30);
    if (!probe) return void 0;
    for (const from of [cursor, 0]) {
      for (let i = from; i < flat.length; i++) {
        const l = flat[i];
        if (l && (l.includes(probe) || l.length >= 10 && probe.startsWith(l.slice(0, 30)))) {
          cursor = i + 1;
          return i + 1;
        }
      }
    }
    return void 0;
  };
}
function checkAnswer(dir, rawAnswer, opts = {}) {
  const videos = videosOf(dir, opts.videos);
  if ("error" in videos) return videos;
  const answer = normalizeCitations(rawAnswer);
  const lines = answer.split(/\r?\n/);
  const lineOf = lineFinder(lines);
  const problems = [];
  const unitOpts = { exclude: closingSourcesMask };
  const units = extractClaimUnits(answer, unitOpts);
  let claims = 0;
  const cited = /* @__PURE__ */ new Set();
  for (const unit of units) {
    for (const text of unitTexts(unit)) {
      const tokens = citationTokensIn(text, isVideoCitation);
      const line = lineOf(text);
      for (const t of tokens) cited.add(t);
      const length = words(prose(text));
      const quote = text.length > 70 ? `${text.slice(0, 67)}\u2026` : text;
      if (length >= CLAIM_MIN_WORDS) {
        claims++;
        if (!tokens.length) problems.push({ line, kind: "uncited", message: `uncited claim \u2014 "${quote}"` });
        else if (tokens.every((t) => META.test(t)))
          problems.push({
            line,
            kind: "meta-only",
            message: `grounded only by the header [M] \u2014 fine for a title, a date or a duration, not for what the video says: "${quote}"`
          });
      } else if (!tokens.length && length >= SENTENCE_MIN_WORDS && STATEMENT_END.test(text.trim()))
        problems.push({ line, kind: "short-uncited", message: `no citation on a short sentence \u2014 cite it if it says something about the video: "${quote}"` });
      for (const tok of tokens) problems.push(...judge(tok, videos, line));
      problems.push(...judgeQuotes(text, tokens, videos, line));
    }
  }
  if (!claims) problems.push({ kind: "empty", message: "the answer makes no claim to check \u2014 nothing outside headings, code and a closing sources list" });
  const { inertOnly } = collectCitations(answer, isVideoCitation, unitOpts);
  for (const tok of inertOnly) problems.push({ kind: "inert", message: `[${tok}] appears only in code or in a sources list, where it grounds no claim` });
  problems.sort((a, b) => (a.line ?? Number.MAX_SAFE_INTEGER) - (b.line ?? Number.MAX_SAFE_INTEGER));
  return { claims, citations: cited.size, videos: videos.size, problems };
}
var saidAt = (s, t) => t >= Math.floor(s.start) - SLACK_S && t <= s.end + SLACK_S;
var shownAt = (v, t) => (v.frames ?? []).some((f) => Math.abs(Math.floor(f) - t) <= SLACK_S);
var bare3 = (t) => t.normalize("NFKC").toLowerCase().replace(/['’‘`]/g, "").replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
var ASIDE = /\([^()]*\)|\[[^[\]]*\]/g;
var QUOTED = /"([^"]+)"|“([^”]+)”|„([^“”]+)[“”]|«([^»]+)»/g;
function saying(v, parts, t) {
  let text = " ";
  const spans = (v.segments ?? []).map((seg) => {
    const from = text.length;
    const said = bare3(seg.text.replace(ASIDE, " "));
    if (said) text += `${said} `;
    return { seg, from, to: text.length };
  });
  const places = parts.map((p) => {
    const at = [];
    for (let i = text.indexOf(` ${p} `); i >= 0; i = text.indexOf(` ${p} `, i + 1)) at.push([i + 1, i + 1 + p.length]);
    return at;
  });
  if (places.some((p) => !p.length)) return void 0;
  const over = ([from, to]) => spans.filter((s) => s.from < to && s.to > from).map((s) => s.seg);
  const ordered = (i, at) => {
    let from = at[0];
    for (let k = i - 1; k >= 0; k--) {
      const before = places[k].filter(([, to2]) => to2 < from).at(-1);
      if (!before) return false;
      from = before[0];
    }
    let to = at[1];
    for (let k = i + 1; k < places.length; k++) {
      const after = places[k].find(([start]) => start > to);
      if (!after) return false;
      to = after[1];
    }
    return true;
  };
  let first;
  for (const [i, at] of places.entries())
    for (const place2 of at) {
      if (!ordered(i, place2)) continue;
      const segments = over(place2);
      if (segments.some((s) => saidAt(s, t))) return { segments, near: true };
      first ??= segments;
    }
  return first ? { segments: first, near: false } : "scattered";
}
function judgeQuotes(text, tokens, videos, line) {
  const cited = tokens.flatMap((tok) => {
    const m = STAMP2.exec(tok);
    const v = m && videos.get(`V${m[1]}`);
    const t = m && stampSeconds(m[2]);
    return v && !v.unread && typeof t === "number" ? [{ v, t }] : [];
  });
  if (!cited.length) return [];
  const problems = [];
  for (const m of text.matchAll(QUOTED)) {
    const quote = (m[1] ?? m[2] ?? m[3] ?? m[4]).trim();
    const parts = quote.replace(ASIDE, "\u2026").split(/…|\.{3}/).map(bare3).filter(Boolean);
    if (words(parts.join(" ")) < QUOTE_MIN_WORDS) continue;
    const titles = cited.flatMap(({ v }) => [v.meta?.title, ...(v.meta?.chapters ?? []).map((c) => c.title)]).map((t) => ` ${bare3(t ?? "")} `);
    if (titles.some((t) => t.includes(` ${parts.join(" ")} `))) continue;
    const heard = cited.map(({ v, t }) => ({ v, said: saying(v, parts, t) }));
    const found = heard.flatMap(({ v, said }) => said && said !== "scattered" ? [{ v, ...said }] : []);
    if (found.some((f) => f.near)) continue;
    const short = quote.length > 70 ? `${quote.slice(0, 67)}\u2026` : quote;
    if (found.length)
      problems.push({
        line,
        kind: "misquoted",
        message: `"${short}" is said at [${found[0].v.label} ${formatStamp(found[0].segments[0].start)}], not around the stamp cited`
      });
    else if (heard.some((h) => h.said === "scattered"))
      problems.push({
        line,
        kind: "misquoted",
        message: `"${short}" joins words the video does not say in that order \u2014 quote them in the order they are said, or separately`
      });
    else if (cited.some(({ v, t }) => shownAt(v, t)))
      problems.push({ line, kind: "on-screen-quote", message: `"${short}" is not in the transcript \u2014 fine only if it is read off the frame at that stamp` });
    else
      problems.push({
        line,
        kind: "misquoted",
        message: `"${short}" is not what ${[...new Set(cited.map(({ v }) => v.label))].join(" or ")} says \u2014 quote its transcript word for word, or paraphrase without quotation marks (a translation is not a quote)`
      });
  }
  return problems;
}
function judge(tok, videos, line) {
  const stamp = STAMP2.exec(tok);
  const metaVideo = META.exec(tok)?.[1];
  const label = stamp ? `V${stamp[1]}` : metaVideo ? `V${metaVideo}` : "V1";
  if (!stamp && !metaVideo && videos.size > 1) return [];
  const v = videos.get(label);
  if (!v) return [{ line, kind: "unknown-video", message: `[${tok}] \u2014 ${label} is not in this run (it holds ${[...videos.keys()].join(", ")})` }];
  if (v.unread) return [{ line, kind: "unread-video", message: `[${tok}] \u2014 ${label} was never read (${v.unread}), so it grounds nothing` }];
  if (!stamp) return [];
  const t = stampSeconds(stamp[2]);
  if (t === void 0) return [{ line, kind: "bad-stamp", message: `[${tok}] \u2014 ${stamp[2]} is not a time \u2014 seconds, and minutes past an hour, run to 59` }];
  const duration = v.meta?.duration;
  if (duration !== void 0 && t > duration + 1) return [{ line, kind: "past-end", message: `[${tok}] \u2014 ${label} is only ${formatStamp(duration)} long` }];
  const said = (v.segments ?? []).some((s) => saidAt(s, t));
  if (said || shownAt(v, t)) return [];
  return [{ line, kind: "no-segment", message: `[${tok}] \u2014 nothing is said or shown in ${label} around ${stamp[2]} (\xB1${SLACK_S} s)` }];
}

// src/html.ts
import { existsSync as existsSync10, readFileSync as readFileSync11 } from "fs";
import { dirname as dirname4, isAbsolute, join as join14, relative, sep as sep2 } from "path";
import { pathToFileURL as pathToFileURL2 } from "url";

// src/overview.ts
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var words2 = (s) => s.split(/\s+/).filter(Boolean).length;
function citedSeconds(md) {
  const out = [];
  for (const m of md.matchAll(/\[((?:V\d+|M)\b[^\]]*)\]/g)) {
    let video = "";
    for (const part of m[1].split(/[;,]/)) {
      const p = /^\s*(?:(V\d+)\s+)?(\d{1,2}(?::\d{2}){1,2})\s*$/.exec(part);
      const v = /^\s*(V\d+)/.exec(part)?.[1];
      if (v) video = v;
      if (!p) continue;
      const t = stampSeconds(p[2]);
      if (t !== void 0 && (!video || video === "V1")) out.push(t);
    }
  }
  return out;
}
function summarySections(md) {
  const out = [];
  let cur;
  const close = () => {
    if (cur) out.push({ title: cur.title, stamps: citedSeconds(cur.lines.join("\n")) });
  };
  for (const line of md.split(/\r\n?|\n/)) {
    const h = /^##\s+(.*)$/.exec(line);
    if (h) {
      close();
      cur = { title: h[1].replace(/\s*\[[^\]]*\]/g, "").trim(), lines: [] };
    } else cur?.lines.push(line);
  }
  close();
  return out;
}
var median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};
function videoParts(duration, chapters, summary) {
  if (!(duration > 0)) return [];
  if (chapters.length) {
    const cs = [...chapters].sort((a, b) => a.start - b.start);
    return cs.map((c, i) => ({ title: c.title, start: c.start, end: cs[i + 1]?.start ?? duration }));
  }
  if (!summary) return [];
  const kept = [];
  for (const s of summarySections(summary)) {
    const st = s.stamps.filter((t) => t <= duration);
    if (st.length < 2) continue;
    const lo = Math.min(...st);
    const hi = Math.max(...st);
    if (hi - lo > duration * 0.5) continue;
    const mid = median(st);
    const prev = kept[kept.length - 1];
    if (prev && mid <= prev.mid) continue;
    kept.push({ title: s.title, start: Math.max(lo, prev ? prev.start + 1 : 0), mid });
  }
  if (kept.length < 2) return [];
  kept[0].start = 0;
  return kept.map((k, i) => ({ title: k.title, start: k.start, end: kept[i + 1]?.start ?? duration }));
}
function speechRate(segments, duration, bins = 120) {
  const n = Math.max(1, Math.min(bins, Math.ceil(duration / 30)));
  const width = duration / n;
  const count = new Array(n).fill(0);
  for (const s of segments) {
    const w = words2(s.text);
    const a = Math.max(0, s.start);
    const b = Math.min(duration, Math.max(s.end, a + 0.01));
    for (let i = Math.floor(a / width); i < n && i * width < b; i++) {
      const overlap = Math.min(b, (i + 1) * width) - Math.max(a, i * width);
      if (overlap > 0) count[i] += w * overlap / (b - a);
    }
  }
  return { width, rate: count.map((c) => c * 60 / width) };
}
var seekAttr = (t) => `data-t="${Math.floor(t)}"`;
var pct = (x, d) => `${(x / d * 100).toFixed(3)}%`;
var minutes = (s) => Math.round(s / 60);
function overviewHtml(o, L) {
  const { duration, segments } = o;
  if (!(duration > 0) || !segments.length) return "";
  const parts = videoParts(duration, o.chapters, o.summary);
  const cited = o.summary ? [...new Set(citedSeconds(o.summary).filter((t) => t <= duration))].sort((a, b) => a - b) : [];
  const spoken = segments.reduce((n, s) => n + words2(s.text), 0);
  const tiles = [
    [formatStamp(duration), L.duration],
    parts.length ? [String(parts.length), L.parts] : void 0,
    cited.length ? [String(cited.length), L.cited] : void 0,
    [spoken.toLocaleString(L.locale), L.words],
    [String(Math.round(spoken / (duration / 60))), `${L.rate} (${L.perMin})`]
  ].filter((t) => !!t);
  const out = [`<section class="overview viz" aria-label="${esc(L.overview)}">`, `<h2 class="kicker">${esc(L.overview)}</h2>`];
  out.push(
    `<div class="tiles">${tiles.map(([v, k]) => `<div class="tile"><span class="v">${esc(v)}</span><span class="k">${esc(k)}</span></div>`).join("")}</div>`
  );
  out.push(`<figure class="chart"><figcaption><strong>${esc(L.outline)}</strong> <span>${esc(L.outlineNote)}</span></figcaption>`);
  out.push(`<div class="strip" role="group" aria-label="${esc(L.outline)}">`);
  if (parts.length)
    parts.forEach((p, i) => {
      const tip = `${i + 1}. ${p.title} \u2014 ${formatStamp(p.start)}\u2013${formatStamp(p.end)} \xB7 ${minutes(p.end - p.start)} ${L.min}`;
      out.push(
        `<button type="button" class="seg-part stamp-like" ${seekAttr(p.start)} style="left:${pct(p.start, duration)};width:${pct(p.end - p.start, duration)}" data-tip="${esc(tip)}" aria-label="${esc(tip)}"><span>${i + 1}</span></button>`
      );
    });
  else out.push(`<span class="seg-part whole" style="left:0;width:100%"></span>`);
  out.push(`<span class="playhead" hidden></span></div>`);
  if (cited.length)
    out.push(
      `<div class="rug" aria-hidden="true">${cited.map((t) => `<button type="button" tabindex="-1" class="tick stamp-like" ${seekAttr(t)} style="left:${pct(t, duration)}" data-tip="${formatStamp(t)}"></button>`).join("")}</div>`
    );
  const ticks = axisTicks(duration);
  out.push(`<div class="axis">${ticks.map((t) => `<span style="left:${pct(t, duration)}">${formatStamp(t)}</span>`).join("")}</div></figure>`);
  if (parts.length) {
    const longest = Math.max(...parts.map((p) => p.end - p.start));
    out.push(`<figure class="chart"><figcaption><strong>${esc(L.partLength)}</strong></figcaption><ol class="bars">`);
    parts.forEach((p, i) => {
      const len = p.end - p.start;
      const tip = `${p.title} \u2014 ${formatStamp(p.start)} \xB7 ${minutes(len)} ${L.min}`;
      out.push(
        `<li><button type="button" class="bar-row stamp-like" ${seekAttr(p.start)} data-tip="${esc(tip)}"><span class="bl"><b>${i + 1}</b> ${esc(p.title)}</span><span class="bt"><span class="bf" style="width:${pct(len, longest)}"></span><span class="bv">${minutes(len)} ${L.min}</span></span></button></li>`
      );
    });
    out.push("</ol>");
    out.push(
      `<details class="table-view"><summary>${esc(L.table)}</summary><table><thead><tr><th>#</th><th>${esc(L.part)}</th><th>${esc(L.start)}</th><th>${esc(L.length)}</th></tr></thead><tbody>${parts.map(
        (p, i) => `<tr><td>${i + 1}</td><td>${esc(p.title)}</td><td><button type="button" class="stamp" ${seekAttr(p.start)}>${formatStamp(p.start)}</button></td><td>${minutes(p.end - p.start)} ${L.min}</td></tr>`
      ).join("")}</tbody></table></details></figure>`
    );
  }
  const { width, rate } = speechRate(segments, duration);
  const top = Math.max(60, Math.ceil(Math.max(...rate) / 50) * 50);
  const W = 1e3;
  const H = 120;
  const x = (i) => (i + 0.5) / rate.length * W;
  const y = (v) => H - v / top * H;
  const line = rate.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const area = `${line}L${x(rate.length - 1).toFixed(1)},${H}L${x(0).toFixed(1)},${H}Z`;
  const avg = spoken / (duration / 60);
  out.push(
    `<figure class="chart rate" data-unit="${esc(L.perMin)}" data-bin="${width}" data-rates="${rate.map((r) => Math.round(r)).join(",")}"><figcaption><strong>${esc(L.speech)}</strong> <span>${esc(L.speechNote)}</span></figcaption>`,
    `<div class="plot"><div class="yaxis"><span style="top:0">${top}</span><span style="top:50%">${top / 2}</span><span style="top:100%">0</span></div>`,
    `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(L.speech)}"><line class="grid" x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}"/><line class="grid" x1="0" x2="${W}" y1="0" y2="0"/><path class="area" d="${area}"/><path class="line" d="${line}"/><line class="avg" x1="0" x2="${W}" y1="${y(avg).toFixed(1)}" y2="${y(avg).toFixed(1)}"/><line class="cross" x1="0" x2="0" y1="0" y2="${H}" visibility="hidden"/></svg>`,
    `</div><div class="axis">${ticks.map((t) => `<span style="left:${pct(t, duration)}">${formatStamp(t)}</span>`).join("")}</div></figure>`
  );
  out.push("</section>");
  return out.join("\n");
}
function axisTicks(duration) {
  const steps = [30, 60, 120, 300, 600, 900, 1800, 3600];
  const step = steps.find((s) => duration / s <= 7) ?? 3600;
  const out = [];
  for (let t = 0; t <= duration - step * 0.4; t += step) out.push(t);
  return out;
}
var OVERVIEW_CSS = `
.overview{border-bottom:1px solid var(--line);padding-bottom:1.25rem;margin-bottom:1rem}
.viz{--series:#2a78d6;--series-soft:rgba(42,120,214,.16);--grid:#e4e0d8}
@media (prefers-color-scheme:dark){.viz{--series:#3987e5;--series-soft:rgba(57,135,229,.22);--grid:#2d2b27}}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(7.5rem,1fr));gap:.5rem;margin:.25rem 0 1.25rem}
.tile{background:var(--soft);border-radius:8px;padding:.6rem .75rem;display:flex;flex-direction:column;gap:.1rem}
.tile .v{font-size:1.35rem;font-weight:650;font-variant-numeric:tabular-nums;line-height:1.2}
.tile .k{font-size:.78rem;color:var(--muted)}
.chart{margin:0 0 1.5rem}
.chart figcaption{font-size:.9rem;margin-bottom:.5rem}.chart figcaption span{color:var(--muted);font-size:.82rem}
.strip{position:relative;height:30px}
.seg-part{position:absolute;top:0;height:100%;border:0;padding:0;background:var(--series);border-radius:4px;cursor:pointer;color:#fff;font:600 .72rem/1 ui-sans-serif,system-ui,sans-serif;box-shadow:0 0 0 1px var(--bg);overflow:hidden;opacity:.82}
.seg-part:hover,.seg-part:focus-visible,.seg-part.on{opacity:1;outline:none;box-shadow:0 0 0 1px var(--bg),0 0 0 3px var(--series)}
.seg-part.whole{background:var(--series-soft);cursor:default}
.playhead{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--fg);border-radius:1px;pointer-events:none}
.rug{position:relative;height:12px;margin-top:3px}
.tick{position:absolute;top:0;width:2px;height:10px;margin-left:-1px;padding:0;border:0;border-radius:1px;background:var(--accent);opacity:.55;cursor:pointer}.tick:hover{opacity:1}
.tick::before{content:"";position:absolute;inset:-4px -4px}
.axis{position:relative;height:1.1rem;margin-top:.2rem;font:.7rem/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--muted)}
.axis span{position:absolute;transform:translateX(-50%);white-space:nowrap}.axis span:first-child{transform:none}
.bars{list-style:none;margin:0;padding:0;display:grid;gap:2px}
.bar-row{display:grid;grid-template-columns:minmax(9rem,38%) 1fr;gap:.75rem;align-items:center;width:100%;padding:.2rem .25rem;border:0;background:none;color:var(--fg);font:inherit;font-size:.84rem;text-align:left;cursor:pointer;border-radius:4px}
.bar-row:hover,.bar-row:focus-visible,.bar-row.on{background:var(--soft);outline:none}
.bl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bl b{display:inline-block;min-width:1.6em;text-align:right;color:var(--muted);font-weight:600;font-variant-numeric:tabular-nums;margin-right:.35rem}
.bt{display:flex;align-items:center;gap:.4rem;min-width:0}
.bf{height:12px;background:var(--series);border-radius:0 4px 4px 0;min-width:2px}
.bv{font-size:.75rem;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}
.table-view{margin-top:.5rem;font-size:.82rem}.table-view summary{cursor:pointer;color:var(--muted)}
.plot{position:relative;padding-left:2.2rem}
.plot svg{display:block;width:100%;height:120px;overflow:visible;cursor:crosshair}
.yaxis{position:absolute;left:0;top:0;bottom:0;width:2rem;font:.68rem/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--muted)}
.yaxis span{position:absolute;right:.3rem;transform:translateY(-50%)}
.rate .axis{margin-left:2.2rem}
.grid{stroke:var(--grid);stroke-width:1;vector-effect:non-scaling-stroke}
.area{fill:var(--series-soft)}
.line{fill:none;stroke:var(--series);stroke-width:2;vector-effect:non-scaling-stroke;stroke-linejoin:round}
.avg{stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4;vector-effect:non-scaling-stroke}
.cross{stroke:var(--fg);stroke-width:1;vector-effect:non-scaling-stroke}
.tip{position:fixed;z-index:10;pointer-events:none;background:var(--fg);color:var(--bg);font-size:.78rem;line-height:1.35;padding:.35rem .5rem;border-radius:6px;max-width:22rem;box-shadow:0 4px 14px rgba(0,0,0,.18)}
`;
var OVERVIEW_SCRIPT = `(() => {
const tip = document.createElement("div");
tip.className = "tip"; tip.hidden = true; document.body.append(tip);
const fmt = (t) => { t = Math.max(0, Math.floor(t)); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60, p = (n) => String(n).padStart(2, "0"); return h ? h + ":" + p(m) + ":" + p(s) : p(m) + ":" + p(s); };
function show(text, x, y) { tip.textContent = text; tip.hidden = false; const r = tip.getBoundingClientRect(); tip.style.left = Math.min(window.innerWidth - r.width - 8, x + 12) + "px"; tip.style.top = Math.max(8, y - r.height - 10) + "px"; }
document.addEventListener("pointermove", (e) => { const el = e.target.closest?.("[data-tip]"); if (el) show(el.dataset.tip, e.clientX, e.clientY); else if (!e.target.closest?.(".rate svg")) tip.hidden = true; });
document.addEventListener("focusin", (e) => { const el = e.target.closest?.("[data-tip]"); if (el) { const r = el.getBoundingClientRect(); show(el.dataset.tip, r.left, r.top); } });
document.addEventListener("focusout", () => { tip.hidden = true; });
const rate = document.querySelector(".rate");
if (rate) {
  const svg = rate.querySelector("svg"), cross = svg.querySelector(".cross"), bin = Number(rate.dataset.bin), rates = rate.dataset.rates.split(",").map(Number);
  const at = (e) => { const r = svg.getBoundingClientRect(); return Math.min(rates.length - 1, Math.max(0, Math.floor((e.clientX - r.left) / r.width * rates.length))); };
  svg.addEventListener("pointermove", (e) => { const i = at(e), x = (i + 0.5) / rates.length * 1000; cross.setAttribute("x1", x); cross.setAttribute("x2", x); cross.setAttribute("visibility", "visible"); show(fmt(i * bin) + "\u2013" + fmt((i + 1) * bin) + " \xB7 " + rates[i] + " " + rate.dataset.unit, e.clientX, e.clientY); });
  svg.addEventListener("pointerleave", () => { cross.setAttribute("visibility", "hidden"); tip.hidden = true; });
  svg.addEventListener("click", (e) => { const b = document.createElement("button"); b.className = "stamp"; b.dataset.t = Math.floor(at(e) * bin); b.hidden = true; document.body.append(b); b.click(); b.remove(); });
}
const strip = document.querySelector(".strip"), head = strip?.querySelector(".playhead"), total = Number(document.body.dataset.duration);
const parts = [...document.querySelectorAll(".seg-part[data-t]")], rows = [...document.querySelectorAll(".bar-row")];
function follow(t) {
  if (!head || !(total > 0)) return;
  head.hidden = false; head.style.left = (t / total * 100) + "%";
  let k = -1; parts.forEach((p, i) => { if (Number(p.dataset.t) <= t + 0.5) k = i; });
  parts.forEach((p, i) => p.classList.toggle("on", i === k)); rows.forEach((r, i) => r.classList.toggle("on", i === k));
}
document.addEventListener("uw:time", (e) => follow(e.detail));
})();`;

// src/player.ts
var esc2 = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var SPEED = { min: 0.5, max: 4, step: 0.25 };
var YOUTUBE_MAX_SPEED = 2;
function playerHtml(o, L) {
  const { file, youtubeId: yt } = o;
  if (!file && !yt) return { kind: "link", html: `<p><a id="player" href="${esc2(o.pageUrl)}" target="_blank" rel="noopener">${esc2(L.open)}</a></p>` };
  const kind = file ? "video" : "youtube";
  const sources = file && yt ? `<div class="seg-ctl" role="group" aria-label="${esc2(L.sourceGroup)}"><button type="button" data-src="file" aria-pressed="true">${esc2(L.local)}</button><button type="button" data-src="youtube" aria-pressed="false">${esc2(L.youtube)}</button></div>` : "";
  const speeds = `<div class="speed"><label for="rate">${esc2(L.speed)}</label><input type="range" id="rate" min="${SPEED.min}" max="${SPEED.max}" step="${SPEED.step}" value="1"><output id="rate-v" for="rate">1\xD7</output><button type="button" id="rate-reset" hidden>1\xD7</button></div>`;
  const html = `<div class="uwp" data-kind="${kind}"${yt ? ` data-yt="${yt}"` : ""} data-page="${esc2(o.pageUrl)}" data-decimal="${esc2(L.decimal)}" data-ytmax="${esc2(L.ytMax)}">
<div class="screen">${file ? `<video id="video" controls preload="metadata" src="${esc2(file)}"></video>` : ""}${yt ? `<div class="frame" id="ytbox"${file ? " hidden" : ""}></div><p class="ytnote" hidden>${L.ytFromDisk} <a href="${esc2(o.pageUrl)}" target="_blank" rel="noopener">${esc2(L.onSite)}</a></p>` : ""}</div>
<div class="pbar">${sources}${speeds}</div>
</div>`;
  return { kind, html };
}
var PLAYER_CSS = `
.uwp .screen{position:relative}
.uwp [hidden]{display:none!important}
.uwp video,.uwp .frame{width:100%;border-radius:8px;background:#000;display:block}
.uwp .frame{aspect-ratio:16/9}.uwp .frame iframe{width:100%;height:100%;border:0;border-radius:8px;display:block}
.ytnote{aspect-ratio:16/9;margin:0;display:flex;flex-direction:column;justify-content:center;gap:.5rem;padding:1.5rem;border-radius:8px;background:var(--soft);font-size:.9rem;line-height:1.5}
.ytnote[hidden]{display:none}
.ytnote code{font-size:.85em}
.pbar{display:flex;flex-wrap:wrap;gap:.5rem 1rem;align-items:center;justify-content:space-between;margin-top:.5rem}
.seg-ctl{display:inline-flex;align-items:center;gap:2px;font-size:.8rem}
.seg-ctl span{color:var(--muted);margin-right:.35rem}
.seg-ctl button{font:inherit;font-variant-numeric:tabular-nums;color:var(--fg);background:var(--soft);border:1px solid var(--line);padding:.22rem .5rem;cursor:pointer}
.seg-ctl button:first-of-type{border-radius:6px 0 0 6px}.seg-ctl button:last-of-type{border-radius:0 6px 6px 0}
.seg-ctl button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--bg)}
.seg-ctl button:disabled{opacity:.4;cursor:not-allowed}
.seg-ctl button:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.speed{display:flex;align-items:center;gap:.5rem;font-size:.8rem;flex:1;min-width:13rem;max-width:20rem}
.speed label{color:var(--muted)}
.speed input{flex:1;accent-color:var(--accent);cursor:pointer;min-width:6rem}
.speed output{font-variant-numeric:tabular-nums;font-weight:600;min-width:2.8em;text-align:right}
#rate-reset{font:inherit;color:var(--accent);background:none;border:1px solid var(--line);border-radius:6px;padding:.1rem .4rem;cursor:pointer}
`;
var PLAYER_SCRIPT = `(() => {
const box = document.querySelector(".uwp");
const link = document.getElementById("player");
const pageUrl = box ? box.dataset.page : link ? link.href : "";
const at = (t) => { try { const u = new URL(pageUrl); u.searchParams.set("t", Math.floor(t) + "s"); return u.toString(); } catch { return pageUrl; } };
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const emit = (t) => document.dispatchEvent(new CustomEvent("uw:time", { detail: t }));
if (!box) { window.uwPlayer = { seek: (t) => window.open(at(t), "_blank", "noopener"), time: () => 0 }; return; }
const video = document.getElementById("video");
const ytBox = document.getElementById("ytbox");
const note = box.querySelector(".ytnote");
const yt = box.dataset.yt;
const fromDisk = location.protocol === "file:";
const slider = document.getElementById("rate"), shown = document.getElementById("rate-v"), reset = document.getElementById("rate-reset");
const fmt = (r) => String(r).replace(".", box.dataset.decimal) + "\xD7";
const srcs = [...box.querySelectorAll("[data-src]")];
let mode = video ? (yt && store.get("uw:src") === "youtube" ? "youtube" : "file") : "youtube";
let rate = Math.min(${SPEED.max}, Math.max(${SPEED.min}, Number(store.get("uw:rate")) || 1));
let iframe, ready = false, ytTime = 0, pending = null;
const send = (func, args = []) => iframe && iframe.contentWindow && iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func, args, id: 1, channel: "widget" }), "*");
function mount(start) {
  if (fromDisk) { ytBox.hidden = true; note.hidden = false; return; }
  note.hidden = true; ytBox.hidden = false;
  if (iframe) return;
  iframe = document.createElement("iframe");
  iframe.title = "YouTube";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  iframe.src = "https://www.youtube-nocookie.com/embed/" + yt + "?enablejsapi=1&playsinline=1&rel=0&origin=" + encodeURIComponent(location.origin) + (start ? "&start=" + Math.floor(start) : "");
  iframe.addEventListener("load", () => iframe.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*"));
  ytBox.append(iframe);
}
window.addEventListener("message", (e) => {
  if (!iframe || e.source !== iframe.contentWindow) return;
  let d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch { return; }
  if (!d) return;
  if (!ready && (d.event === "onReady" || d.event === "initialDelivery")) {
    ready = true;
    send("setPlaybackRate", [Math.min(rate, ${YOUTUBE_MAX_SPEED})]);
    if (pending !== null) { send("seekTo", [pending, true]); send("playVideo"); pending = null; }
  }
  if (d.info && typeof d.info.currentTime === "number") { ytTime = d.info.currentTime; if (mode === "youtube") emit(ytTime); }
});
if (video) video.addEventListener("timeupdate", () => { if (mode === "file") emit(video.currentTime); });
function paint() {
  srcs.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.src === mode)));
  // YouTube stops at 2\xD7: the slider ends there while it plays, and the local speed comes back after.
  const max = mode === "youtube" ? ${YOUTUBE_MAX_SPEED} : ${SPEED.max}, r = Math.min(rate, max);
  slider.max = String(max); slider.value = String(r);
  slider.title = mode === "youtube" ? box.dataset.ytmax : "";
  slider.setAttribute("aria-valuetext", fmt(r));
  shown.textContent = fmt(r); reset.hidden = r === 1;
}
function setRate(r) {
  rate = r; store.set("uw:rate", String(r));
  if (video && mode === "file") video.playbackRate = r;
  if (ready) send("setPlaybackRate", [Math.min(r, ${YOUTUBE_MAX_SPEED})]);
  paint();
}
function setMode(m) {
  if (m === mode) return;
  const t = time();
  mode = m; store.set("uw:src", m);
  if (m === "youtube") { if (video) { video.pause(); video.hidden = true; } pending = t; mount(t); if (ready) { send("seekTo", [t, true]); pending = null; } }
  else { send("pauseVideo"); ytBox.hidden = true; note.hidden = true; video.hidden = false; video.currentTime = t; video.playbackRate = rate; }
  paint();
}
function time() { return mode === "youtube" ? ytTime : video ? video.currentTime : 0; }
function seek(t) {
  if (mode === "file") { video.currentTime = t; video.play().catch(() => {}); }
  else if (fromDisk) { window.open(at(t), "_blank", "noopener"); }
  else if (ready) { send("seekTo", [t, true]); send("playVideo"); }
  else { pending = t; mount(t); }
  emit(t);
}
slider.addEventListener("input", () => setRate(Number(slider.value)));
reset.addEventListener("click", () => setRate(1));
box.addEventListener("click", (e) => {
  const s = e.target.closest("[data-src]"); if (s) setMode(s.dataset.src);
});
if (video) { video.playbackRate = rate; video.addEventListener("ratechange", () => { if (mode === "file" && video.playbackRate !== rate) { rate = video.playbackRate; store.set("uw:rate", String(rate)); paint(); } }); }
if (mode === "youtube") { if (video) video.hidden = true; mount(0); }
paint();
window.uwPlayer = { seek, time };
})();`;

// src/html.ts
var LABELS = {
  en: {
    summary: "Summary",
    chapters: "Chapters",
    frames: "Frames",
    transcript: "Transcript",
    search: "Search the video\u2026",
    searchAria: "Search the transcript",
    follow: "follow playback",
    source: "source",
    open: "Open the video",
    noPlay: "Won't play?",
    onSite: "Watch on YouTube",
    at: "Frame at",
    whisper: "local whisper transcription",
    passage: "passage",
    passages: "passages",
    overview: "Overview",
    duration: "duration",
    parts: "parts",
    cited: "moments cited",
    words: "words spoken",
    rate: "speech rate",
    perMin: "words/min",
    outline: "Outline",
    outlineNote: "each part of the video, and below it the moments the summary cites \u2014 click to jump there",
    partLength: "Length of each part",
    speech: "Speech rate",
    speechNote: "words per minute across the video; the dashed line is the average, dips are pauses or inaudible passages",
    table: "Show as a table",
    part: "Part",
    start: "Start",
    length: "Length",
    min: "min",
    locale: "en-US",
    details: "Details",
    point: "point",
    points: "points",
    expandAll: "Expand all",
    collapseAll: "Collapse all",
    local: "Local file",
    youtube: "YouTube",
    speed: "Speed",
    sourceGroup: "Video source",
    ytFromDisk: "YouTube does not play in a page opened from disk (its error 153). Run <code>ultrawatch serve</code> in this folder and open the page from the address it prints, or:",
    ytMax: "YouTube stops at 2\xD7: use the local file",
    decimal: "."
  },
  fr: {
    summary: "R\xE9sum\xE9",
    chapters: "Chapitres",
    frames: "Images",
    transcript: "Transcript",
    search: "Chercher dans la vid\xE9o\u2026",
    searchAria: "Chercher dans le transcript",
    follow: "suivre la lecture",
    source: "source",
    open: "Ouvrir la vid\xE9o",
    noPlay: "Ne se lit pas ?",
    onSite: "Voir sur YouTube",
    at: "Image \xE0",
    whisper: "transcription whisper locale",
    passage: "passage",
    passages: "passages",
    overview: "Vue d'ensemble",
    duration: "dur\xE9e",
    parts: "parties",
    cited: "moments cit\xE9s",
    words: "mots prononc\xE9s",
    rate: "d\xE9bit",
    perMin: "mots/min",
    outline: "D\xE9roul\xE9",
    outlineNote: "chaque partie de la vid\xE9o, et dessous les moments cit\xE9s par le r\xE9sum\xE9 \u2014 cliquez pour y aller",
    partLength: "Dur\xE9e de chaque partie",
    speech: "D\xE9bit de parole",
    speechNote: "mots par minute au fil de la vid\xE9o ; le pointill\xE9 est la moyenne, les creux sont des pauses ou des passages inaudibles",
    table: "Voir en tableau",
    part: "Partie",
    start: "D\xE9but",
    length: "Dur\xE9e",
    min: "min",
    locale: "fr-FR",
    details: "D\xE9tails",
    point: "point",
    points: "points",
    expandAll: "Tout d\xE9plier",
    collapseAll: "Tout replier",
    local: "Fichier local",
    youtube: "YouTube",
    speed: "Vitesse",
    sourceGroup: "Source de la vid\xE9o",
    ytFromDisk: "YouTube refuse de jouer dans une page ouverte depuis le disque (son erreur 153). Lancez <code>ultrawatch serve</code> dans ce dossier et ouvrez la page \xE0 l'adresse affich\xE9e, ou :",
    ytMax: "YouTube s'arr\xEAte \xE0 2\xD7 : passez au fichier local",
    decimal: ","
  }
};
var esc3 = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var seek = (t, label) => `<button type="button" class="stamp" data-t="${Math.floor(t)}">${esc3(label)}</button>`;
function inline(raw) {
  const codes = [];
  let s = esc3(raw).replace(/`([^`]+)`/g, (_, c) => `\uE000${codes.push(c) - 1}\uE000`);
  s = s.replace(/(\s?)\[((?:V\d+|M)\b[^\]]*)\](?:\((https?:[^)\s]+)\))?/g, (_, space, body) => {
    let video = "";
    const parts = body.split(/[;,]/).map((part) => {
      const m = /^\s*(?:(V\d+)\s+)?(M|\d{1,2}(?::\d{2}){1,2})\s*$/.exec(part);
      if (!m) return esc3(part.trim());
      video = m[1] ?? video;
      if (m[2] === "M") return "";
      const t = stampSeconds(m[2]);
      if (t === void 0 || video && video !== "V1") return `${video ? `${video} ` : ""}${m[2]}`;
      return seek(t, m[2]);
    });
    const shown = parts.filter(Boolean);
    return shown.length ? `${space}<span class="cite">${shown.join(" ")}</span>` : "";
  });
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>").replace(/(^|\W)_([^_\s][^_]*)_(?=\W|$)/g, "$1<em>$2</em>");
  return s.replace(/\uE000(\d+)\uE000/g, (_, i) => `<code>${codes[Number(i)]}</code>`);
}
function markdownToHtml(md, toc = []) {
  const out = [];
  const lines = md.replace(/\r\n?/g, "\n").split("\n");
  let para = [];
  let list;
  let quote = [];
  const flush2 = () => {
    if (para.length) out.push(`<p>${inline(para.join(" "))}</p>`);
    para = [];
    if (list) out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${list.tag}>`);
    list = void 0;
    if (quote.length) out.push(`<blockquote>${markdownToHtml(quote.join("\n"), []).html}</blockquote>`);
    quote = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    const li = /^\s*(?:([-*+])|(\d+)[.)])\s+(.*)$/.exec(line);
    if (!line.trim()) flush2();
    else if (h) {
      flush2();
      const level = h[1].length;
      const id = `s${toc.length + 1}`;
      toc.push({ id, title: h[2].replace(/\[[^\]]*\]/g, "").trim(), level });
      out.push(`<h${level + 1} id="${id}">${inline(h[2])}</h${level + 1}>`);
    } else if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) {
      flush2();
      out.push("<hr>");
    } else if (/^\s*\|.*\|\s*$/.test(line) && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1] ?? "")) {
      flush2();
      const cells = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(line);
      i++;
      const rows = [];
      while (i + 1 < lines.length && /^\s*\|.*\|\s*$/.test(lines[i + 1])) rows.push(cells(lines[++i]));
      out.push(
        `<table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
      );
    } else if (/^\s*>/.test(line)) {
      if (para.length || list) flush2();
      quote.push(line.replace(/^\s*>\s?/, ""));
    } else if (li) {
      const tag = li[1] ? "ul" : "ol";
      if (para.length || quote.length || list && list.tag !== tag) flush2();
      list ??= { tag, items: [] };
      list.items.push(li[3]);
    } else if (list && /^\s+\S/.test(line)) list.items[list.items.length - 1] += ` ${line.trim()}`;
    else {
      if (list || quote.length) flush2();
      para.push(line.trim());
    }
  }
  flush2();
  return { html: out.join("\n"), toc };
}
function summaryToHtml(md, L) {
  const toc = [];
  const chunks = [[]];
  for (const line of md.replace(/\r\n?/g, "\n").split("\n")) {
    if (/^##\s/.test(line)) chunks.push([]);
    chunks[chunks.length - 1].push(line);
  }
  const out = [markdownToHtml(chunks[0].join("\n"), toc).html];
  for (const chunk of chunks.slice(1)) {
    const [heading, ...body] = chunk;
    let i = 0;
    while (i < body.length && !body[i].trim()) i++;
    let j = i;
    while (j < body.length && /^\s*>/.test(body[j])) j++;
    const rest = body.slice(j).join("\n").trim();
    const head = markdownToHtml(heading, toc).html;
    if (j === i || !rest) {
      out.push(`<section class="part">${head}${markdownToHtml(body.join("\n"), toc).html}</section>`);
      continue;
    }
    const brief = markdownToHtml(body.slice(i, j).join("\n"), toc).html.replace("<blockquote>", '<blockquote class="brief">');
    const n = rest.split("\n").filter((l) => /^\s*(?:[-*+]|\d+[.)])\s+/.test(l)).length || rest.split(/\n\s*\n/).length;
    out.push(
      `<section class="part">${head}${brief}<details class="points"><summary>${esc3(L.details)} \xB7 ${n} ${esc3(n === 1 ? L.point : L.points)}</summary>${markdownToHtml(rest, toc).html}</details></section>`
    );
  }
  return { html: out.join("\n"), toc };
}
function readFrames(runDir) {
  try {
    const raw = JSON.parse(readFileSync11(join14(runDir, "frames.json"), "utf8"));
    return Array.isArray(raw) ? raw.filter((f) => typeof f.file === "string" && Number.isFinite(f.time)) : [];
  } catch {
    return [];
  }
}
function href(target, pageDir) {
  const rel = relative(pageDir, target);
  if (!rel.startsWith("..") && !isAbsolute(rel)) return rel.split(sep2).map(encodeURIComponent).join("/");
  return pathToFileURL2(target).href;
}
function player(meta, pageDir, L) {
  const file = meta.file && existsSync10(meta.file) ? meta.file : void 0;
  return playerHtml({ file: file && href(file, pageDir), youtubeId: youtubeVideoId(meta.webpageUrl), pageUrl: meta.webpageUrl }, L);
}
var PAGE_MARK = '<meta name="generator" content="ultrawatch">';
var isOurPage = (text) => text.startsWith("<!DOCTYPE html>\n<html ") && text.split("</head>")[0].includes(PAGE_MARK);
function segmentsOf(markdown, duration) {
  const at = [...markdown.matchAll(/^\[((?:\d+:)?\d{2}:\d{2})\] (.*)$/gm)].map((m) => ({ start: stampSeconds(m[1]) ?? 0, text: m[2] }));
  return at.map((s, i) => ({ ...s, end: at[i + 1]?.start ?? Math.max(s.start, duration ?? s.start) }));
}
function runHtml(runDir, opts, fresh) {
  const run2 = fresh ?? readVideoRun(runDir);
  if (!run2) return { error: `no video run in ${runDir} \u2014 fetch the video first` };
  const meta = { ...run2.meta, webpageUrl: redactUrls(run2.meta.webpageUrl) };
  const segments = run2.segments;
  const pageDir = dirname4(opts.to);
  const frames = opts.frames ? readFrames(runDir) : [];
  const chapters = [...meta.chapters ?? []].sort((a, b) => a.start - b.start);
  const lang = (opts.lang ?? meta.lang ?? meta.language ?? "en").toLowerCase().split(/[-_]/)[0];
  const L = lang === "fr" ? LABELS.fr : LABELS.en;
  const p = player(meta, pageDir, L);
  const answer = opts.summary && redactUrls(opts.summary);
  const summary = answer ? summaryToHtml(answer.replace(/^\s*#\s[^\n]*\n/, ""), L) : void 0;
  const overview = overviewHtml({ duration: meta.duration ?? Math.max(0, ...segments.map((s) => s.end)), segments, chapters, summary: answer }, L);
  const facts = [
    meta.channel,
    meta.uploadDate,
    meta.duration !== void 0 ? formatStamp(meta.duration) : void 0,
    meta.via === "whisper" ? L.whisper : meta.via
  ].filter(Boolean);
  const body = [];
  let c = -1;
  let f = 0;
  for (const s of segments) {
    while (c + 1 < chapters.length && chapters[c + 1].start <= s.start + 0.5) {
      c++;
      body.push(`<h3 class="chapter" id="c${c}">${seek(chapters[c].start, formatStamp(chapters[c].start))} ${esc3(chapters[c].title)}</h3>`);
    }
    const shots = [];
    while (f < frames.length && frames[f].time < s.end + 0.5) {
      const fr = frames[f++];
      shots.push(
        `<figure>${seek(fr.time, fr.stamp)}<img loading="lazy" src="${esc3(href(join14(runDir, fr.file), pageDir))}" alt="${L.at} ${fr.stamp}"></figure>`
      );
    }
    body.push(
      `<p class="seg" data-start="${s.start}" data-end="${s.end}">${seek(s.start, formatStamp(s.start))} <span>${esc3(s.text)}</span></p>${shots.length ? `<div class="shots">${shots.join("")}</div>` : ""}`
    );
  }
  const nav = [
    summary?.toc.length ? `<h2>${L.summary}</h2><ol class="toc">${summary.toc.filter((t) => t.level <= 2).map((t) => `<li><a href="#${t.id}">${esc3(t.title)}</a></li>`).join("")}</ol>` : "",
    chapters.length ? `<h2>${L.chapters}</h2><ol class="toc">${chapters.map((ch, i) => `<li>${seek(ch.start, formatStamp(ch.start))} <a href="#c${i}">${esc3(ch.title)}</a></li>`).join("")}</ol>` : "",
    frames.length ? `<h2>${L.frames} (${frames.length})</h2><div class="thumbs">${frames.map(
      (fr) => `<button type="button" class="stamp thumb" data-t="${Math.floor(fr.time)}" title="${fr.stamp}"><img loading="lazy" src="${esc3(href(join14(runDir, fr.file), pageDir))}" alt="${fr.stamp}"></button>`
    ).join("")}</div>` : ""
  ].join("");
  const html = `<!DOCTYPE html>
<html lang="${esc3(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${PAGE_MARK}
<title>${esc3(meta.title)}</title>
<style>${CSS}${PLAYER_CSS}${OVERVIEW_CSS}</style>
</head>
<body data-duration="${meta.duration ?? ""}" data-player="${p.kind}" data-page="${esc3(meta.webpageUrl)}" data-passage="${L.passage}" data-passages="${L.passages}">
<header class="top">
  <h1>${esc3(meta.title)}</h1>
  <p class="facts">${facts.map((x) => esc3(String(x))).join(" \xB7 ")} \xB7 <a href="${esc3(meta.webpageUrl)}" target="_blank" rel="noopener">${L.source}</a></p>
</header>
<div class="layout">
  <aside class="side">
    <div class="player">${p.html}</div>
    <nav>${nav}</nav>
  </aside>
  <main>
    ${overview}
    ${summary ? `<section class="summary"><div class="sbar"><h2 class="kicker">${L.summary}</h2>${summary.html.includes('class="points"') ? `<button type="button" id="unfold" data-open="${esc3(L.expandAll)}" data-close="${esc3(L.collapseAll)}">${esc3(L.expandAll)}</button>` : ""}</div>${summary.html}</section>` : ""}
    <section class="transcript">
      <div class="tbar"><h2 class="kicker">${L.transcript}</h2><input id="q" type="search" placeholder="${L.search}" aria-label="${L.searchAria}"><label><input id="follow" type="checkbox"${opts.follow ? " checked" : ""}> ${L.follow}</label><span id="count"></span></div>
      ${body.join("\n")}
    </section>
  </main>
</div>
<script>${PLAYER_SCRIPT}</script>
<script>${SCRIPT}</script>
<script>${OVERVIEW_SCRIPT}</script>
</body>
</html>
`;
  return { html };
}
var SCRIPT = `(() => {
const segs = [...document.querySelectorAll(".seg")];
const follow = document.getElementById("follow");
// A click seeks the player and marks the passage; it never moves the page.
function go(t) {
  window.uwPlayer.seek(t);
  mark(t, false);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest(".stamp, .stamp-like");
  if (b) { e.preventDefault(); go(Number(b.dataset.t)); }
});
let current;
function mark(t, scroll) {
  const s = segs.findLast ? segs.findLast((x) => Number(x.dataset.start) <= t + 0.5) : segs.filter((x) => Number(x.dataset.start) <= t + 0.5).pop();
  if (!s || s === current) return;
  current?.classList.remove("now");
  s.classList.add("now");
  current = s;
  if (scroll && follow.checked && !document.getElementById("q").value) s.scrollIntoView({ block: "center", behavior: "smooth" });
}
// Only "follow playback", off unless the reader ticks it (or --follow), scrolls with the video.
document.addEventListener("uw:time", (e) => mark(e.detail, follow.checked));
// Ticking it brings the passage being played into view at once, not at the next one.
follow.addEventListener("change", () => { if (follow.checked && current) { current.classList.remove("now"); current = undefined; mark(window.uwPlayer.time(), true); } });
const unfold = document.getElementById("unfold");
unfold?.addEventListener("click", () => {
  const all = [...document.querySelectorAll(".summary details.points")];
  const open = !all.every((d) => d.open);
  all.forEach((d) => (d.open = open));
  unfold.textContent = open ? unfold.dataset.close : unfold.dataset.open;
});
const q = document.getElementById("q");
const count = document.getElementById("count");
const fold = (s) => s.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase();
q.addEventListener("input", () => {
  const v = fold(q.value.trim());
  let n = 0;
  for (const s of segs) {
    const hit = !v || fold(s.textContent).includes(v);
    s.hidden = !hit;
    if (s.nextElementSibling?.classList.contains("shots")) s.nextElementSibling.hidden = !hit;
    if (hit && v) n++;
  }
  document.querySelectorAll(".chapter").forEach((h) => (h.hidden = !!v));
  count.textContent = v ? n + " " + (n === 1 ? document.body.dataset.passage : document.body.dataset.passages) : "";
});
})();`;
var CSS = `
:root{--bg:#fbfaf7;--fg:#1d1c1a;--muted:#6b675f;--line:#e4e0d8;--accent:#b4441b;--soft:#f3efe6;--now:#fff1c2;color-scheme:light dark}
@media (prefers-color-scheme:dark){:root{--bg:#161513;--fg:#ebe7df;--muted:#a19b90;--line:#2d2b27;--accent:#ef8a5b;--soft:#201f1c;--now:#3a3218}}
*{box-sizing:border-box}
html{scroll-padding-top:5rem}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:var(--accent)}
.top{padding:1.5rem clamp(1rem,3vw,2.5rem) 1rem;border-bottom:1px solid var(--line)}
h1{font-size:clamp(1.3rem,2.4vw,1.9rem);line-height:1.25;margin:0 0 .35rem;max-width:60ch;text-wrap:balance}
.facts{margin:0;color:var(--muted);font-size:.9rem}
.layout{display:grid;grid-template-columns:minmax(320px,38%) 1fr;gap:clamp(1rem,3vw,2.5rem);padding:1.25rem clamp(1rem,3vw,2.5rem) 4rem}
.side{position:sticky;top:1rem;align-self:start;max-height:calc(100vh - 2rem);overflow:auto;padding-right:.25rem}
video,.frame{width:100%;border-radius:8px;background:#000;display:block}
.frame{aspect-ratio:16/9}.frame iframe{width:100%;height:100%;border:0;border-radius:8px}
.fallback{font-size:.8rem;color:var(--muted);margin:.35rem 0 0}
nav h2,.kicker{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:1.5rem 0 .5rem;font-weight:600}
.toc{margin:0;padding-left:2rem;font-size:.92rem}.toc li{margin:.2rem 0}
.toc a{color:var(--fg);text-decoration:none}.toc a:hover{color:var(--accent)}
.thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:.4rem}
.thumb{padding:0;border:0;background:none;cursor:pointer;border-radius:4px;overflow:hidden}
.thumb img{width:100%;display:block;aspect-ratio:16/9;object-fit:cover;transition:opacity .15s}.thumb:hover img{opacity:.75}
main{min-width:0;max-width:75ch}
.summary{border-bottom:1px solid var(--line);padding-bottom:1.5rem;margin-bottom:1rem}
.summary h2,.summary h3,.summary h4{line-height:1.3;margin:1.6rem 0 .5rem;text-wrap:balance}
.summary h2{font-size:1.3rem}.summary h3{font-size:1.1rem}.summary h4{font-size:1rem}
.summary li{margin:.35rem 0}
.sbar{display:flex;align-items:center;justify-content:space-between;gap:1rem}
#unfold{font:inherit;font-size:.82rem;color:var(--accent);background:none;border:1px solid var(--line);border-radius:6px;padding:.25rem .6rem;cursor:pointer}#unfold:hover{border-color:var(--accent)}
.part{margin-top:.5rem}
.brief{margin:.5rem 0 .4rem}
.points{margin:0 0 .75rem}
.points>summary{cursor:pointer;color:var(--muted);font-size:.85rem;padding:.2rem 0;list-style-position:inside}
.points>summary:hover{color:var(--accent)}
.points[open]>summary{margin-bottom:.25rem}
blockquote{margin:1.25rem 0;padding:.5rem 1rem;border-left:3px solid var(--accent);background:var(--soft);border-radius:0 6px 6px 0}blockquote>:first-child{margin-top:0}blockquote>:last-child{margin-bottom:0}
table{border-collapse:collapse;width:100%;font-size:.92rem;margin:1rem 0}th,td{border-bottom:1px solid var(--line);padding:.4rem .5rem;text-align:left;vertical-align:top}
code{background:var(--soft);padding:.05rem .3rem;border-radius:3px;font-size:.88em}
hr{border:0;border-top:1px solid var(--line);margin:1.5rem 0}
.cite{white-space:nowrap}
.stamp{font:600 .78rem/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--accent);background:var(--soft);border:1px solid var(--line);border-radius:4px;padding:.18rem .35rem;cursor:pointer;vertical-align:.08em}
.stamp:hover{border-color:var(--accent)}.stamp:focus-visible,.thumb:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.tbar{position:sticky;top:0;z-index:1;background:var(--bg);display:flex;flex-wrap:wrap;align-items:center;gap:.5rem 1rem;padding:.5rem 0;border-bottom:1px solid var(--line)}
.tbar .kicker{margin:0}
#q{flex:1;min-width:12rem;font:inherit;padding:.4rem .6rem;border:1px solid var(--line);border-radius:6px;background:var(--soft);color:var(--fg)}
.tbar label,#count{font-size:.85rem;color:var(--muted)}
.chapter{font-size:1.05rem;margin:1.75rem 0 .5rem}
.seg{margin:.5rem 0;padding:.35rem .5rem;border-radius:6px;transition:background .2s}
.seg.now{background:var(--now)}
.shots{display:flex;gap:.5rem;overflow-x:auto;margin:.25rem 0 .75rem .5rem}
.shots figure{margin:0;flex:0 0 min(320px,80%);position:relative}
.shots img{width:100%;border-radius:6px;display:block}
.shots .stamp{position:absolute;top:.4rem;left:.4rem}
@media (max-width:860px){.layout{grid-template-columns:1fr}.side{position:static;max-height:none}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
`;

// src/serve.ts
import { createReadStream, readdirSync as readdirSync8, statSync as statSync8 } from "fs";
import { createServer } from "http";
import { extname as extname2, join as join15, relative as relative2, resolve as resolve6, sep as sep3 } from "path";
import { pipeline } from "stream";
var TYPES = {
  ".html": "text/html; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webm": "video/webm",
  ".mp4": "video/mp4",
  ".m4v": "video/mp4",
  ".mov": "video/quicktime",
  ".mkv": "video/x-matroska",
  ".vtt": "text/vtt; charset=utf-8"
};
function servedPath(root, urlPath) {
  let path;
  try {
    path = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  } catch {
    return void 0;
  }
  if (path.includes("\0")) return void 0;
  const target = resolve6(root, `.${path.startsWith("/") ? path : `/${path}`}`);
  const rel = relative2(root, target);
  return rel.startsWith("..") || rel.split(sep3).includes("..") ? void 0 : target;
}
function send(res, path, status, head, range) {
  const file = createReadStream(path, range);
  file.once("error", () => {
    if (!res.headersSent) res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" }).end("cannot be read");
  });
  file.once("open", () => {
    res.writeHead(status, head);
    pipeline(file, res, () => {
    });
  });
}
function serve(dir, port = 0) {
  const root = resolve6(dir);
  const server = createServer((req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    let path = servedPath(root, req.url ?? "/");
    let st;
    try {
      if (path) st = statSync8(path);
      if (path && st?.isDirectory()) {
        const index = join15(path, "index.html");
        st = statSync8(index);
        path = index;
      }
    } catch {
      st = void 0;
    }
    if (!path || !st?.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("not found");
      return;
    }
    const type = TYPES[extname2(path).toLowerCase()] ?? "application/octet-stream";
    const size = st.size;
    const head = { "Content-Type": type, "Accept-Ranges": "bytes", "Cache-Control": "no-cache" };
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? "");
    if (range && (range[1] || range[2])) {
      let start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
      let end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
      if (!range[1]) end = size - 1;
      if (start > end || start >= size) {
        res.writeHead(416, { "Content-Range": `bytes */${size}` }).end();
        return;
      }
      start = Math.max(0, start);
      end = Math.min(end, size - 1);
      const part = { ...head, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": end - start + 1 };
      if (req.method === "HEAD") res.writeHead(206, part).end();
      else send(res, path, 206, part, { start, end });
      return;
    }
    const whole = { ...head, "Content-Length": size };
    if (req.method === "HEAD") res.writeHead(200, whole).end();
    else send(res, path, 200, whole);
  });
  return new Promise((done, fail2) => {
    server.once("error", fail2);
    server.listen(port, "127.0.0.1", () => {
      const addr = server.address();
      const p = typeof addr === "object" && addr ? addr.port : port;
      done({ server, url: `http://127.0.0.1:${p}/` });
    });
  });
}
function pagesIn(dir) {
  const root = resolve6(dir);
  const out = [];
  const scan = (d, depth) => {
    let names;
    try {
      names = readdirSync8(d);
    } catch {
      return;
    }
    for (const n of names.sort()) {
      if (n.startsWith(".")) continue;
      const p = join15(d, n);
      if (n.endsWith(".html")) out.push(relative2(root, p).split(sep3).map(encodeURIComponent).join("/"));
      else if (depth < 1) {
        try {
          if (statSync8(p).isDirectory()) scan(p, depth + 1);
        } catch {
        }
      }
    }
  };
  scan(root, 0);
  return out;
}

// src/version.ts
var VERSION = "1.9.2";

// src/cli.ts
var HELP = `ultrawatch v${VERSION} (webindex ${ENGINE_VERSION})
Watch videos for an agent \u2014 YouTube, Vimeo, Dailymotion and anything yt-dlp
reads: a video, a playlist or a channel turned into
timestamped transcripts and on-screen frames, kept on disk, searchable, and
checked \u2014 every claim cites a [V# mm:ss] stamp that exists. Local and keyless.

USAGE
  ultrawatch fetch <url|file> [--out <dir>] [--lang <tag>] [--refresh] [--json]
  ultrawatch search <query> [--out <dir>] [--limit <n>] [--videos <id,id,\u2026>] [--json]
  ultrawatch frames <url|file|id|dir> [--effort low|med|high] [--out <dir>] [--lang <tag>] [--json]
  ultrawatch list <playlist|channel> [--limit <n>] [--out <dir>] [--lang <tag>] [--refresh] [--json]
  ultrawatch check <run> <answer.md> [--videos <id,id,\u2026>] [--json]
  ultrawatch html <url|file|id|dir> [--summary <answer.md>] [--to <page.html>] [--frames] [--follow] [--out <dir>] [--json]
  ultrawatch serve [dir] [--port <n>]
  ultrawatch doctor [--json]
  ultrawatch version

COMMANDS
  fetch    Read one video into <dir>/<id>/: TRANSCRIPT.md (header, a heading
           per chapter, a [mm:ss] stamp per paragraph), segments.json and
           meta.json. Manual subtitles, else the video's own auto-captions
           (never a machine translation), else a local whisper transcription.
           A video already on disk is reused without touching the site;
           --refresh reads it again, --lang picks the subtitle language.
           A video file already on disk is read in place: a sidecar
           <name>.<lang>.vtt, else local whisper (--lang sets its language);
           a yt-dlp name ending in [<id>] keys the run by that YouTube id.
  search   Rank ~45 s passages of every video under the directory \u2014 or of a
           corpus, labelled V1\u2026Vn \u2014 against a question: each with its stamp,
           chapter and a link that opens the video there. For follow-up
           questions, without reading the video again. Hits are labelled as
           an answer cites them: V1 for a single video, V1\u2026Vn in a corpus or
           in the order --videos gives.
  frames   What is on screen: a frame at every scene change and chapter start,
           near-duplicates dropped, at most 20/50/100 by --effort (med), in
           <id>/frames/, with FRAMES.md pairing each with what was said from
           5 s before to 10 s after. Needs ffmpeg. A run read from a local
           file takes its frames from that file, with no download.
  list     Read the first --limit videos (default 10) of a playlist or channel,
           two at a time, and write CORPUS.md naming them V1\u2026Vn. --json
           counts the ones not read (unread) and says ok: false when that is
           all of them. A video this list could not read grounds no answer and
           no search, even if an earlier list had read it.
  check    Check an answer against its run: every claim of six words or more
           cites [V# mm:ss] (or [M] for the header's facts), every V# exists
           and was read, every stamp falls inside the video and on something
           said or shown (\xB15 s of a segment or a kept frame), and words in
           quotation marks (four or more) are the video's own, in the order
           they were said when an ellipsis joins them. <run> is a
           video's directory, a corpus, or a directory of videos fetched one
           by one with --videos naming V1, V2\u2026 in order. Exits 1 with a
           line-by-line report otherwise; an answer with no claim fails too. A
           shorter sentence (three to five words) without a citation is noted.
  html     One self-contained page to watch and understand a video: the
           player \u2014 the local file when the run was read from disk, YouTube's
           embed, or both with a switch \u2014 with a speed slider from 0.5\xD7 to 4\xD7 (YouTube
           stops at 2\xD7); an overview \u2014 key figures, the outline as a timeline
           with the cited moments, the length of each part, the speech rate
           over time; --summary rendered section by section, each one's
           "In short" shown and its points folded beneath, every [V1 mm:ss] a
           button that seeks the player; the chapters and the whole
           transcript, searchable, the passage being played marked. --frames
           adds the frames 'frames' kept. Nothing scrolls on its own: --follow
           starts with "follow playback" ticked. Written to --to, else
           <id>/index.html; an existing file there is replaced only when it is
           a page ultrawatch wrote. Opened from disk it fetches nothing; YouTube's
           player needs it served ('serve').
  serve    The pages in [dir] (default: here) over http://127.0.0.1:<port>,
           this machine only, read-only, until Ctrl-C. Needed for the YouTube
           player, which refuses a page opened from disk; the local file
           plays either way.
  doctor   yt-dlp (and how old it is), ffmpeg, uvx, the whisper model, the
           transcript rungs, and where runs are kept.

The directory is --out, else ULTRAWATCH_VIDEO_DIR, else <tmp>/ultrawatch-<uid>/video.

ENVIRONMENT
  ULTRAWATCH_VIDEO_DIR      where runs are kept
  ULTRAWATCH_VIDEO_ENGINES  the transcript rungs, in order: manual-subs,auto-subs,whisper, or none
  ULTRAWATCH_WHISPER_MODEL, ULTRAWATCH_WHISPER_MAX, ULTRAWATCH_WHISPER_TIMEOUT_MS
                            whisper's model (small), videos per process (3), one video's budget (1800000)
  ULTRAWATCH_YTDLP_ARGS     extra yt-dlp flags on every call: browser cookies, a proxy
  ULTRAWATCH_NO_WRITE       write nothing: fetch and html print, frames and list refuse

The signature, token or password in a video's address is masked in everything
printed and in the page. An option a command does not take is refused (exit 2).

Nothing here needs an API key. yt-dlp is required; ffmpeg and uv (uvx) unlock
frames and whisper.`;
var VALUE_FLAGS = ["out", "lang", "limit", "effort", "videos", "summary", "to", "port"];
var BOOL_FLAGS = ["json", "refresh", "follow", "frames"];
var COMMANDS = ["fetch", "search", "frames", "list", "check", "html", "serve", "doctor"];
var COMMAND_FLAGS = {
  fetch: ["out", "lang", "refresh", "json"],
  search: ["out", "limit", "videos", "json"],
  frames: ["effort", "out", "lang", "json"],
  list: ["limit", "out", "lang", "refresh", "json"],
  check: ["videos", "json"],
  html: ["summary", "to", "frames", "follow", "out", "lang", "json"],
  serve: ["port"],
  doctor: ["json"]
};
var SPEC = { commands: COMMANDS, valueFlags: VALUE_FLAGS, boolFlags: BOOL_FLAGS, commandFlags: COMMAND_FLAGS };
var YTDLP_STALE_DAYS = 60;
var print = (text) => void process.stdout.write(redactUrls(text));
async function flush() {
  while (process.stdout.writableLength) await new Promise((done) => setTimeout(done, 5));
}
function fail(msg, code = EXIT_FAILURE) {
  process.stderr.write(redactUrls(`ultrawatch: ${msg}
`));
  process.exit(code);
}
function videoList(args) {
  const raw = argValue(args, "videos");
  if (raw === void 0) return void 0;
  const ids = raw.split(",").map((s) => s.trim()).filter(Boolean);
  if (!ids.length || ids.some((id) => !/^[\w.-]{1,120}$/.test(id) || id.startsWith(".")))
    usage(`--videos takes run keys \u2014 YouTube ids, or site-id like vimeo-76979871 \u2014 separated by commas, not "${raw}"`);
  return ids;
}
function citeLabels(root, videos) {
  if (videos) return new Map(videos.map((id, i) => [id, `V${i + 1}`]));
  if (existsSync11(join16(root, "corpus.json"))) return void 0;
  const runs = listVideoRuns(root);
  return runs.length === 1 ? /* @__PURE__ */ new Map([[runKey(runs[0].meta), "V1"]]) : void 0;
}
function nothingFound(root, query, labels = corpusLabels(root)) {
  const alone = readVideoRun(root);
  const unread = unreadInCorpus(root);
  const metas = (alone ? [alone.meta] : listVideoRuns(root).map((r) => r.meta)).filter((m) => !unread.has(runKey(m)));
  if (unread.size) {
    const why = [...unread].map(([id, reason]) => `${labels.get(id) ?? id}: ${reason}`).join("; ");
    return `nothing in the ${plural2(metas.length, "video")} read under ${root} matches "${query}", and the last \`list\` could not read ${plural2(unread.size, "video")} (${why})`;
  }
  if (!metas.length) return `nothing under ${root} matches "${query}" \u2014 \`ultrawatch fetch <url>\` reads a video first`;
  const spoken = [...new Set(metas.map((m) => m.track ?? m.language).filter(Boolean))].join(", ");
  return `nothing in the ${plural2(metas.length, "video")} read under ${root} matches "${query}" \u2014 search is by word: try the video's own words${spoken ? ` (${spoken})` : ""}, or read TRANSCRIPT.md; it may simply not say`;
}
function usage(msg) {
  return fail(msg, EXIT_USAGE);
}
var plural2 = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
function assertOurPage(to) {
  const st = statSync9(to, { throwIfNoEntry: false });
  if (!st || st.isFile() && !st.size || !st.isFile() && !st.isDirectory()) return;
  if (st.isDirectory()) fail(`${to} is a directory \u2014 name the page: --to ${join16(to, "page.html")}`);
  if (!isOurPage(readFileSync12(to).subarray(0, 1024).toString()))
    fail(`${to} exists and is not a page ultrawatch wrote: nothing was changed \u2014 pick another --to, or remove it first`);
}
function arity(args) {
  if (args.command === "search") return Number.POSITIVE_INFINITY;
  if (args.command === "check") return 2;
  if (args.command === "doctor") return 0;
  return 1;
}
async function run(args) {
  const cmd = args.command;
  const root = videoRoot(argValue(args, "out"));
  const asJson = argBool(args, "json");
  if (cmd === "fetch") {
    const url = args.positional[0];
    if (!url) usage("usage: ultrawatch fetch <url|file> [--out <dir>] [--lang <tag>] [--refresh] [--json]");
    const fetchOpts = { refresh: argBool(args, "refresh"), lang: argValue(args, "lang") };
    const r = isLocalVideo(url) ? await fetchLocalRun(url, root, fetchOpts) : await fetchVideoRun(url, root, fetchOpts);
    if (!r.ok) {
      if (asJson) print(jsonLine(r));
      fail(`no transcript for ${url}: ${r.reason}`);
    }
    if (asJson) print(jsonLine({ ...r, title: r.meta.title, via: r.meta.via, duration: r.meta.duration }));
    else if (isNoWrite()) print(r.markdown ?? readFileSync12(r.transcript, "utf8"));
    else {
      const m = r.meta;
      const facts = [m.channel, m.duration !== void 0 ? formatStamp(m.duration) : void 0, m.via, plural2(r.segments, "segment")].filter(Boolean).join(" \xB7 ");
      print(`${r.transcript}
  ${m.title} \u2014 ${facts}${r.reused ? " (already on disk)" : ""}
`);
    }
    return;
  }
  if (cmd === "search") {
    const query = args.positional.join(" ").trim();
    if (!query) usage("usage: ultrawatch search <query> [--out <dir>] [--limit <n>] [--json]");
    const limit = argInt(args, "limit", { min: 1 }) ?? 10;
    const labels = citeLabels(root, videoList(args));
    const unread = readVideoRun(root) ? unreadRun(root) : void 0;
    const hits = unread === void 0 ? searchVideoRuns(root, query, { limit, labels }) : [];
    if (asJson) print(jsonLine({ dir: root, query, hits }));
    else for (const h of hits) print(`[${h.label} ${h.stamp}] ${h.title}${h.chapter ? ` \u2014 ${h.chapter}` : ""}
  ${h.url}
  ${h.text}

`);
    if (unread !== void 0) fail(`the last \`list\` could not read this video (${unread}): what an earlier one read was not searched`);
    if (!hits.length) fail(nothingFound(root, query, labels));
    return;
  }
  if (cmd === "frames") {
    const target = args.positional[0];
    if (!target) usage("usage: ultrawatch frames <url|file|id|dir> [--effort low|med|high] [--out <dir>] [--json]");
    const effort = argValue(args, "effort") ?? "med";
    if (!(effort in FRAME_EFFORT)) usage(`--effort must be low, med or high, not "${effort}"`);
    let runDir;
    let signed;
    if (isLocalVideo(target)) {
      const r2 = await fetchLocalRun(target, root, { lang: argValue(args, "lang") });
      if (!r2.ok) fail(`no transcript for ${target}: ${r2.reason}`);
      runDir = r2.dir;
    } else if (/^https?:\/\//i.test(target)) {
      const r2 = await fetchVideoRun(target, root, { lang: argValue(args, "lang") });
      if (!r2.ok) fail(`no transcript for ${target}: ${r2.reason}`);
      runDir = r2.dir;
      if (r2.meta.signed) signed = target;
    } else runDir = existsSync11(join16(root, target, "meta.json")) ? join16(root, target) : resolve7(target);
    const localFile = localFileOf(runDir);
    const r = localFile ? await extractLocalFrames(runDir, localFile, { effort }) : await extractFrames(runDir, { effort, url: signed });
    if (!r.ok) {
      if (asJson) print(jsonLine(r));
      fail(r.reason);
    }
    if (asJson) print(jsonLine(r));
    else
      print(
        `${r.markdown}
  ${plural2(r.frames.length, "frame")} in ${r.dir} (${plural2(r.candidates, "candidate")}, ${plural2(r.duplicates, "near-duplicate")} dropped, effort ${r.effort})
`
      );
    return;
  }
  if (cmd === "list") {
    const url = args.positional[0];
    if (!url) usage("usage: ultrawatch list <playlist|channel> [--limit <n>] [--out <dir>] [--refresh] [--json]");
    const r = await fetchVideoCorpus(url, root, {
      limit: argInt(args, "limit", { min: 1 }) ?? 10,
      refresh: argBool(args, "refresh"),
      lang: argValue(args, "lang"),
      onVideo: (done, total, title) => process.stderr.write(`  [${done}/${total}] ${title}
`)
    });
    if (asJson) print(jsonLine(r.videos ? { ...r, unread: r.videos.filter((v) => !v.dir).length } : r));
    else if (r.videos)
      print(
        `${r.corpus}
${r.videos.map((v) => `  ${v.label.padEnd(4)}${v.dir ? `${(v.via ?? "").padEnd(12)}${v.title}` : `not read \u2014 ${v.reason}`}`).join("\n")}
`
      );
    await flush();
    if (!r.ok) fail(r.reason);
    return;
  }
  if (cmd === "check") {
    const [dir, file] = args.positional;
    if (!dir || !file) usage("usage: ultrawatch check <run> <answer.md> [--videos <id,id,\u2026>] [--json]");
    const videos = videoList(args);
    let answer;
    try {
      answer = readFileSync12(file, "utf8");
    } catch {
      return fail(`cannot read ${file}`);
    }
    const r = checkAnswer(resolve7(dir), answer, { videos });
    if ("error" in r) fail(r.error);
    const failing = r.problems.filter((p) => !NOTE_KINDS.has(p.kind));
    if (asJson) print(jsonLine({ ok: failing.length === 0, ...r }));
    else {
      const head = `${plural2(r.claims, "claim")}, ${plural2(r.citations, "citation")}, ${plural2(r.videos, "video")}`;
      if (!failing.length) print(`ultrawatch check: OK \u2014 ${head}
`);
      else print(`ultrawatch check: ${plural2(failing.length, "problem")} in ${file} (${head})
`);
      for (const p of r.problems) print(`  ${p.line ? `line ${p.line}` : "note"}: ${p.message}
`);
    }
    await flush();
    if (failing.length) process.exit(EXIT_FAILURE);
    return;
  }
  if (cmd === "html") {
    const target = args.positional[0];
    if (!target) usage("usage: ultrawatch html <url|file|id|dir> [--summary <answer.md>] [--to <page.html>] [--frames] [--follow] [--out <dir>] [--json]");
    const summaryFile = argValue(args, "summary");
    let summary;
    if (summaryFile !== void 0) {
      try {
        summary = readFileSync12(summaryFile, "utf8");
      } catch {
        fail(`cannot read ${summaryFile}`);
      }
    }
    const toFlag = argValue(args, "to");
    if (toFlag !== void 0 && !isNoWrite()) assertOurPage(resolve7(toFlag));
    let runDir;
    let fresh;
    if (isLocalVideo(target) || /^https?:\/\//i.test(target)) {
      const read2 = isLocalVideo(target) ? fetchLocalRun : fetchVideoRun;
      const r2 = await read2(target, root, { lang: argValue(args, "lang") });
      if (!r2.ok) fail(`no transcript for ${target}: ${r2.reason}`);
      runDir = r2.dir;
      if (isNoWrite() && !r2.reused) fresh = { meta: r2.meta, segments: segmentsOf(r2.markdown ?? "", r2.meta.duration) };
    } else runDir = existsSync11(join16(root, target, "meta.json")) ? join16(root, target) : resolve7(target);
    const to = resolve7(toFlag ?? join16(runDir, "index.html"));
    const opts = { summary, to, lang: argValue(args, "lang"), follow: argBool(args, "follow"), frames: argBool(args, "frames") };
    const r = runHtml(runDir, opts, fresh);
    if ("error" in r) fail(r.error);
    if (isNoWrite()) {
      print(r.html);
      return;
    }
    assertOurPage(to);
    try {
      const old = statSync9(to, { throwIfNoEntry: false });
      if (old && !old.isFile()) writeFileSync(to, r.html);
      else writeFileAtomic(old ? realpathSync2(to) : to, r.html, old ? old.mode & 511 : void 0);
    } catch (e) {
      fail(`cannot write ${to}: ${e.message}`);
    }
    print(asJson ? jsonLine({ ok: true, dir: runDir, html: to }) : `${to}
`);
    return;
  }
  if (cmd === "serve") {
    const dir = resolve7(args.positional[0] ?? ".");
    const port = argInt(args, "port", { min: 0 }) ?? 8765;
    let url;
    try {
      ({ url } = await serve(dir, port));
    } catch (e) {
      return fail(`cannot serve ${dir} on port ${port}: ${e.message} \u2014 try --port <n>`);
    }
    const pages = pagesIn(dir);
    print(`${url}  (${dir}, Ctrl-C to stop)
${pages.map((p) => `  ${url}${p}`).join("\n")}${pages.length ? "\n" : ""}`);
    await new Promise(() => {
    });
    return;
  }
  if (cmd === "doctor") {
    const report = await doctorReport();
    if (asJson) print(jsonLine(report));
    else {
      const { ytdlp } = report;
      const found = "version" in ytdlp ? ytdlp : void 0;
      const age = found?.ageDays !== void 0 ? ` (${found.ageDays} days old${found.stale ? " \u2014 update it: `yt-dlp -U`, or your package manager" : ""})` : "";
      print(
        [
          `ultrawatch ${VERSION} (webindex ${ENGINE_VERSION})`,
          `  yt-dlp      ${found ? `${found.version}${age}` : "not installed \u2014 required: https://github.com/yt-dlp/yt-dlp"}`,
          `  ffmpeg      ${report.ffmpeg ? "installed" : "not installed \u2014 frames and whisper need it"}`,
          `  uvx         ${report.uvx ? "installed" : "not installed \u2014 whisper needs it (https://docs.astral.sh/uv/)"}`,
          `  whisper     model ${report.whisperModel}${report.ffmpeg && report.uvx ? "" : " (unavailable)"}`,
          `  rungs       ${report.rungs.map((r) => r.enabled ? r.id : `${r.id} (off: ${envName("VIDEO_ENGINES")})`).join(" \u2192 ")}`,
          `  videos      ${report.videoDir}`,
          ""
        ].join("\n")
      );
    }
    if (!("version" in report.ytdlp)) process.exit(EXIT_FAILURE);
    return;
  }
}
async function doctorReport(tools = {}) {
  const has = tools.has ?? have;
  const ytdlp = await ytdlpVersionAge(tools.run);
  const rungs = enabledTranscribers();
  return {
    version: VERSION,
    engine: ENGINE_VERSION,
    ytdlp: ytdlp ? { ...ytdlp, stale: (ytdlp.ageDays ?? 0) > YTDLP_STALE_DAYS } : { state: "not installed" },
    ffmpeg: has("ffmpeg"),
    uvx: has("uvx"),
    whisperModel: whisperModel(),
    rungs: VIDEO_TRANSCRIBERS.map((id) => ({ id, enabled: rungs.includes(id) })),
    videoDir: videoRoot()
  };
}
async function main(argv) {
  let parsed3;
  try {
    parsed3 = parseArgs(argv, SPEC);
  } catch (e) {
    return usage(e.message);
  }
  if (parsed3.kind === "help") {
    print(`${HELP}
`);
    return;
  }
  if (parsed3.kind === "version") {
    print(`${VERSION}
`);
    return;
  }
  const args = parsed3;
  if (args.positional.length > arity(args)) usage(`unexpected argument "${args.positional[arity(args)]}" \u2014 run \`ultrawatch --help\``);
  try {
    await run(args);
  } catch (e) {
    if (e instanceof UsageError) usage(e.message);
    throw e;
  }
}
function isStartedFile() {
  try {
    return !!process.argv[1] && pathToFileURL3(realpathSync2(process.argv[1])).href === import.meta.url;
  } catch {
    return false;
  }
}
if (isInvokedDirectly() || isStartedFile()) {
  for (const stream of [process.stdout, process.stderr]) {
    stream.on("error", (e) => {
      if (e.code === "EPIPE") process.exit(EXIT_OK);
      throw e;
    });
  }
  main(process.argv.slice(2)).catch((e) => fail(e.message));
}
export {
  BOOL_FLAGS,
  COMMANDS,
  COMMAND_FLAGS,
  HELP,
  VALUE_FLAGS,
  doctorReport,
  main
};
