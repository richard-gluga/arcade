var Cc = 0, ul = 1, Pc = 2;
var Zs = 1, ho = 2, dn = 3, Sn = 0, Ae = 1, Ne = 2, on = 0, ti = 1, $s = 2, dl = 3, fl = 4, Ic = 5, Bn = 100, Lc = 101, Dc = 102, Uc = 103, Fc = 104,
 Nc = 200, Bc = 201, Oc = 202, kc = 203, Fr = 204, Nr = 205, zc = 206, Hc = 207, Gc = 208, Vc = 209, Wc = 210, Xc = 211, Yc = 212, qc = 213,
 Zc = 214, uo = 0, fo = 1, po = 2, ei = 3, mo = 4, go = 5, xo = 6, _o = 7, pl = 0, $c = 1, Jc = 2, En = 0, yo = 1, vo = 2, Mo = 3, Yi = 4, So = 5,
 bo = 6, To = 7;
var ml = 300, di = 301, fi = 302, Eo = 303, wo = 304, Js = 306, ni = 1e3, Nn = 1001, Br = 1002, Ze = 1003, Kc = 1004;
var Ks = 1005;
var nn = 1006, Ao = 1007;
var Vn = 1008;
var an = 1009, gl = 1010, xl = 1011, qi = 1012, Ro = 1013, Wn = 1014, fn = 1015, $e = 1016, Co = 1017, Po = 1018, Zi = 1020, _l = 35902, yl = 35899,
 vl = 1021, Ml = 1022, Je = 1023, Ui = 1026, $i = 1027, Sl = 1028, Io = 1029, bl = 1030, Lo = 1031;
var Do = 1033, Qs = 33776, js = 33777, tr = 33778, er = 33779, Uo = 35840, Fo = 35841, No = 35842, Bo = 35843, Oo = 36196, ko = 37492, zo = 37496,
 Ho = 37808, Go = 37809, Vo = 37810, Wo = 37811, Xo = 37812, Yo = 37813, qo = 37814, Zo = 37815, $o = 37816, Jo = 37817, Ko = 37818, Qo = 37819,
 jo = 37820, ta = 37821, ea = 36492, na = 36494, ia = 36495, sa = 36283, ra = 36284, oa = 36285, aa = 36286;
var xs = 2300, Or = 2301, Ur = 2302, Qa = 2400, ja = 2401, tl = 2402;
var Qc = 3200, jc = 3201;
var Tl = 0, th = 1, wn = "", Se = "srgb", ii = "srgb-linear", _s = "linear", te = "srgb";
var Qn = 7680;
var el = 519, eh = 512, nh = 513, ih = 514, El = 515, sh = 516, rh = 517, oh = 518, ah = 519, nl = 35044;
var wl = "300 es", en = 2e3, ys = 2001;
var bn = class {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    let n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  hasEventListener(t, e) {
    let n = this._listeners;
    return n === void 0 ? false : n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    let n = this._listeners;
    if (n === void 0) return;
    let s = n[t];
    if (s !== void 0) {
      let r = s.indexOf(e);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    let e = this._listeners;
    if (e === void 0) return;
    let n = e[t.type];
    if (n !== void 0) {
      t.target = this;
      let s = n.slice(0);
      for (let r = 0, o = s.length; r < o; r++) s[r].call(this, t);
      t.target = null;
    }
  }
}, Re = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15",
 "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d",
 "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45",
 "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d",
 "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75",
 "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d",
 "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5",
 "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd",
 "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5",
 "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed",
 "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
var Ta = Math.PI / 180, kr = 180 / Math.PI;
function Ji() {
  let i26 = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Re[i26 & 255] + Re[i26 >> 8 & 255] + Re[i26 >> 16 & 255] + Re[i26 >> 24 & 255] + "-" + Re[t & 255] + Re[t >> 8 & 255] + "-" + Re[t >> 16 & 15 | 64] + Re[t >> 24 & 255] + "-" + Re[e & 63 | 128] + Re[e >> 8 & 255] + "-" + Re[e >> 16 & 255] + Re[e >> 24 & 255] + Re[n & 255] + Re[n >> 8 & 255] + Re[n >> 16 & 255] + Re[n >> 24 & 255]).toLowerCase();
}
function Jt(i26, t, e) {
  return Math.max(t, Math.min(e, i26));
}
function nu(i26, t) {
  return (i26 % t + t) % t;
}
function Ea(i26, t, e) {
  return (1 - e) * i26 + e * t;
}
function ls(i26, t) {
  switch (t.constructor) {
    case Float32Array:
      return i26;
    case Uint32Array:
      return i26 / 4294967295;
    case Uint16Array:
      return i26 / 65535;
    case Uint8Array:
      return i26 / 255;
    case Int32Array:
      return Math.max(i26 / 2147483647, -1);
    case Int16Array:
      return Math.max(i26 / 32767, -1);
    case Int8Array:
      return Math.max(i26 / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Ue(i26, t) {
  switch (t.constructor) {
    case Float32Array:
      return i26;
    case Uint32Array:
      return Math.round(i26 * 4294967295);
    case Uint16Array:
      return Math.round(i26 * 65535);
    case Uint8Array:
      return Math.round(i26 * 255);
    case Int32Array:
      return Math.round(i26 * 2147483647);
    case Int16Array:
      return Math.round(i26 * 32767);
    case Int8Array:
      return Math.round(i26 * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var ht = class i {
  constructor(t = 0, e = 0) {
    i.prototype.isVector2 = true, this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    let e = this.x, n = this.y, s = t.elements;
    return this.x = s[0] * e + s[3] * n + s[6], this.y = s[1] * e + s[4] * n + s[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Jt(this.x, t.x, e.x), this.y = Jt(this.y, t.y, e.y), this;
  }
  clampScalar(t, e) {
    return this.x = Jt(this.x, t, e), this.y = Jt(this.y, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Jt(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    let e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    let n = this.dot(t) / e;
    return Math.acos(Jt(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    let e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    let n = Math.cos(e), s = Math.sin(e), r = this.x - t.x, o = this.y - t.y;
    return this.x = r * n - o * s + t.x, this.y = r * s + o * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, sn = class {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    this.isQuaternion = true, this._x = t, this._y = e, this._z = n, this._w = s;
  }
  static slerpFlat(t, e, n, s, r, o, a) {
    let c = n[s + 0], l = n[s + 1], h = n[s + 2], d = n[s + 3], m = r[o + 0], g = r[o + 1], y = r[o + 2], S = r[o + 3];
    if (a === 0) {
      t[e + 0] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = d;
      return;
    }
    if (a === 1) {
      t[e + 0] = m, t[e + 1] = g, t[e + 2] = y, t[e + 3] = S;
      return;
    }
    if (d !== S || c !== m || l !== g || h !== y) {
      let p = 1 - a, u = c * m + l * g + h * y + d * S, E = u >= 0 ? 1 : -1, v = 1 - u * u;
      if (v > Number.EPSILON) {
        let C = Math.sqrt(v), I = Math.atan2(C, u * E);
        p = Math.sin(p * I) / C, a = Math.sin(a * I) / C;
      }
      let M = a * E;
      if (c = c * p + m * M, l = l * p + g * M, h = h * p + y * M, d = d * p + S * M, p === 1 - a) {
        let C = 1 / Math.sqrt(c * c + l * l + h * h + d * d);
        c *= C, l *= C, h *= C, d *= C;
      }
    }
    t[e] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = d;
  }
  static multiplyQuaternionsFlat(t, e, n, s, r, o) {
    let a = n[s], c = n[s + 1], l = n[s + 2], h = n[s + 3], d = r[o], m = r[o + 1], g = r[o + 2], y = r[o + 3];
    return t[e] = a * y + h * d + c * g - l * m, t[e + 1] = c * y + h * m + l * d - a * g, t[e + 2] = l * y + h * g + a * m - c * d, t[e + 3] = h * y - a * d - c * m - l * g,
 t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, n, s) {
    return this._x = t, this._y = e, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = true) {
    let n = t._x, s = t._y, r = t._z, o = t._order, a = Math.cos, c = Math.sin, l = a(n / 2), h = a(s / 2), d = a(r / 2), m = c(n / 2), g = c(s / 2),
 y = c(r / 2);
    switch (o) {
      case "XYZ":
        this._x = m * h * d + l * g * y, this._y = l * g * d - m * h * y, this._z = l * h * y + m * g * d, this._w = l * h * d - m * g * y;
        break;
      case "YXZ":
        this._x = m * h * d + l * g * y, this._y = l * g * d - m * h * y, this._z = l * h * y - m * g * d, this._w = l * h * d + m * g * y;
        break;
      case "ZXY":
        this._x = m * h * d - l * g * y, this._y = l * g * d + m * h * y, this._z = l * h * y + m * g * d, this._w = l * h * d - m * g * y;
        break;
      case "ZYX":
        this._x = m * h * d - l * g * y, this._y = l * g * d + m * h * y, this._z = l * h * y - m * g * d, this._w = l * h * d + m * g * y;
        break;
      case "YZX":
        this._x = m * h * d + l * g * y, this._y = l * g * d + m * h * y, this._z = l * h * y - m * g * d, this._w = l * h * d - m * g * y;
        break;
      case "XZY":
        this._x = m * h * d - l * g * y, this._y = l * g * d - m * h * y, this._z = l * h * y + m * g * d, this._w = l * h * d + m * g * y;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return e === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    let n = e / 2, s = Math.sin(n);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    let e = t.elements, n = e[0], s = e[4], r = e[8], o = e[1], a = e[5], c = e[9], l = e[2], h = e[6], d = e[10], m = n + a + d;
    if (m > 0) {
      let g = 0.5 / Math.sqrt(m + 1);
      this._w = 0.25 / g, this._x = (h - c) * g, this._y = (r - l) * g, this._z = (o - s) * g;
    } else if (n > a && n > d) {
      let g = 2 * Math.sqrt(1 + n - a - d);
      this._w = (h - c) / g, this._x = 0.25 * g, this._y = (s + o) / g, this._z = (r + l) / g;
    } else if (a > d) {
      let g = 2 * Math.sqrt(1 + a - n - d);
      this._w = (r - l) / g, this._x = (s + o) / g, this._y = 0.25 * g, this._z = (c + h) / g;
    } else {
      let g = 2 * Math.sqrt(1 + d - n - a);
      this._w = (o - s) / g, this._x = (r + l) / g, this._y = (c + h) / g, this._z = 0.25 * g;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < 1e-8 ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z,
 this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n),
 this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Jt(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    let n = this.angleTo(t);
    if (n === 0) return this;
    let s = Math.min(1, e / n);
    return this.slerp(t, s), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t,
 this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    let n = t._x, s = t._y, r = t._z, o = t._w, a = e._x, c = e._y, l = e._z, h = e._w;
    return this._x = n * h + o * a + s * l - r * c, this._y = s * h + o * c + r * a - n * l, this._z = r * h + o * l + n * c - s * a, this._w = o * h - n * a - s * c - r * l,
 this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    let n = this._x, s = this._y, r = this._z, o = this._w, a = o * t._w + n * t._x + s * t._y + r * t._z;
    if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1) return this._w = o, this._x = n,
 this._y = s, this._z = r, this;
    let c = 1 - a * a;
    if (c <= Number.EPSILON) {
      let g = 1 - e;
      return this._w = g * o + e * this._w, this._x = g * n + e * this._x, this._y = g * s + e * this._y, this._z = g * r + e * this._z, this.normalize(),
 this;
    }
    let l = Math.sqrt(c), h = Math.atan2(l, a), d = Math.sin((1 - e) * h) / l, m = Math.sin(e * h) / l;
    return this._w = o * d + this._w * m, this._x = n * d + this._x * m, this._y = s * d + this._y * m, this._z = r * d + this._z * m, this._onChangeCallback(),
 this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    let t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(s * Math.sin(t), s * Math.cos(t), r * Math.sin(e), r * Math.cos(e));
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}, k = class i2 {
  constructor(t = 0, e = 0, n = 0) {
    i2.prototype.isVector3 = true, this.x = t, this.y = e, this.z = n;
  }
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(ic.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(ic.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    let e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * s, this.y = r[1] * e + r[4] * n + r[7] * s, this.z = r[2] * e + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    let e = this.x, n = this.y, s = this.z, r = t.elements, o = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * o, this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * o, this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * o,
 this;
  }
  applyQuaternion(t) {
    let e = this.x, n = this.y, s = this.z, r = t.x, o = t.y, a = t.z, c = t.w, l = 2 * (o * s - a * n), h = 2 * (a * e - r * s), d = 2 * (r * n - o * e);
    return this.x = e + c * l + o * d - a * h, this.y = n + c * h + a * l - r * d, this.z = s + c * d + r * h - o * l, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    let e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * s, this.y = r[1] * e + r[5] * n + r[9] * s, this.z = r[2] * e + r[6] * n + r[10] * s, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Jt(this.x, t.x, e.x), this.y = Jt(this.y, t.y, e.y), this.z = Jt(this.z, t.z, e.z), this;
  }
  clampScalar(t, e) {
    return this.x = Jt(this.x, t, e), this.y = Jt(this.y, t, e), this.z = Jt(this.z, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Jt(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    let n = t.x, s = t.y, r = t.z, o = e.x, a = e.y, c = e.z;
    return this.x = s * c - r * a, this.y = r * o - n * c, this.z = n * a - s * o, this;
  }
  projectOnVector(t) {
    let e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    let n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return wa.copy(this).projectOnVector(t), this.sub(wa);
  }
  reflect(t) {
    return this.sub(wa.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    let e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    let n = this.dot(t) / e;
    return Math.acos(Jt(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    let e = this.x - t.x, n = this.y - t.y, s = this.z - t.z;
    return e * e + n * n + s * s;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    let s = Math.sin(e) * t;
    return this.x = s * Math.sin(n), this.y = Math.cos(e) * t, this.z = s * Math.cos(n), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    let e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    let e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = s, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    let t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, n = Math.sqrt(1 - e * e);
    return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}, wa = new k(), ic = new sn(), qt = class i3 {
  constructor(t, e, n, s, r, o, a, c, l) {
    i3.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, s, r, o, a, c, l);
  }
  set(t, e, n, s, r, o, a, c, l) {
    let h = this.elements;
    return h[0] = t, h[1] = s, h[2] = a, h[3] = e, h[4] = r, h[5] = c, h[6] = n, h[7] = o, h[8] = l, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(t) {
    let e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    let e = t.elements;
    return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    let n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[3], c = n[6], l = n[1], h = n[4], d = n[7], m = n[2], g = n[5], y = n[8],
 S = s[0], p = s[3], u = s[6], E = s[1], v = s[4], M = s[7], C = s[2], I = s[5], f = s[8];
    return r[0] = o * S + a * E + c * C, r[3] = o * p + a * v + c * I, r[6] = o * u + a * M + c * f, r[1] = l * S + h * E + d * C, r[4] = l * p + h * v + d * I,
 r[7] = l * u + h * M + d * f, r[2] = m * S + g * E + y * C, r[5] = m * p + g * v + y * I, r[8] = m * u + g * M + y * f, this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], c = t[6], l = t[7], h = t[8];
    return e * o * h - e * a * l - n * r * h + n * a * c + s * r * l - s * o * c;
  }
  invert() {
    let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], c = t[6], l = t[7], h = t[8], d = h * o - a * l, m = a * c - h * r,
 g = l * r - o * c, y = e * d + n * m + s * g;
    if (y === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let S = 1 / y;
    return t[0] = d * S, t[1] = (s * l - h * n) * S, t[2] = (a * n - s * o) * S, t[3] = m * S, t[4] = (h * e - s * c) * S, t[5] = (s * r - a * e) * S,
 t[6] = g * S, t[7] = (n * c - l * e) * S, t[8] = (o * e - n * r) * S, this;
  }
  transpose() {
    let t, e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    let e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, n, s, r, o, a) {
    let c = Math.cos(r), l = Math.sin(r);
    return this.set(n * c, n * l, -n * (c * o + l * a) + o + t, -s * l, s * c, -s * (-l * o + c * a) + a + e, 0, 0, 1), this;
  }
  scale(t, e) {
    return this.premultiply(Aa.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(Aa.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(Aa.makeTranslation(t, e)), this;
  }
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this;
  }
  makeRotation(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, -n, 0, n, e, 0, 0, 0, 1), this;
  }
  makeScale(t, e) {
    return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this;
  }
  equals(t) {
    let e = this.elements, n = t.elements;
    for (let s = 0; s < 9; s++) if (e[s] !== n[s]) return false;
    return true;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    let n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7],
 t[e + 8] = n[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}, Aa = new qt();
function Al(i26) {
  for (let t = i26.length - 1; t >= 0; --t) if (i26[t] >= 65535) return true;
  return false;
}
function vs(i26) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i26);
}
function lh() {
  let i26 = vs("canvas");
  return i26.style.display = "block", i26;
}
var sc = {};
function Fi(i26) {
  i26 in sc || (sc[i26] = true, console.warn(i26));
}
function ch(i26, t, e) {
  return new Promise(function(n, s) {
    function r() {
      switch (i26.clientWaitSync(t, i26.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i26.WAIT_FAILED:
          s();
          break;
        case i26.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
var rc = new qt().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), oc = new qt().set(3.2409699,
 -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function iu() {
  let i26 = { enabled: true, workingColorSpace: ii, spaces: {}, convert: function(s, r, o) {
    return this.enabled === false || r === o || !r || !o || (this.spaces[r].transfer === te && (s.r = Mn(s.r), s.g = Mn(s.g), s.b = Mn(s.b)),
 this.spaces[r].primaries !== this.spaces[o].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === te && (s.r = Di(s.r),
 s.g = Di(s.g), s.b = Di(s.b))), s;
  }, workingToColorSpace: function(s, r) {
    return this.convert(s, this.workingColorSpace, r);
  }, colorSpaceToWorking: function(s, r) {
    return this.convert(s, r, this.workingColorSpace);
  }, getPrimaries: function(s) {
    return this.spaces[s].primaries;
  }, getTransfer: function(s) {
    return s === wn ? _s : this.spaces[s].transfer;
  }, getToneMappingMode: function(s) {
    return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(s, r = this.workingColorSpace) {
    return s.fromArray(this.spaces[r].luminanceCoefficients);
  }, define: function(s) {
    Object.assign(this.spaces, s);
  }, _getMatrix: function(s, r, o) {
    return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ);
  }, _getDrawingBufferColorSpace: function(s) {
    return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(s = this.workingColorSpace) {
    return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
  }, fromWorkingColorSpace: function(s, r) {
    return Fi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i26.workingToColorSpace(s, r);
  }, toWorkingColorSpace: function(s, r) {
    return Fi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i26.colorSpaceToWorking(s, r);
  } }, t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], e = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i26.define({ [ii]: { primaries: t, whitePoint: n, transfer: _s, toXYZ: rc, fromXYZ: oc, luminanceCoefficients: e, workingColorSpaceConfig: {
 unpackColorSpace: Se }, outputColorSpaceConfig: { drawingBufferColorSpace: Se } }, [Se]: { primaries: t, whitePoint: n, transfer: te, toXYZ: rc,
 fromXYZ: oc, luminanceCoefficients: e, outputColorSpaceConfig: { drawingBufferColorSpace: Se } } }), i26;
}
var Qt = iu();
function Mn(i26) {
  return i26 < 0.04045 ? i26 * 0.0773993808 : Math.pow(i26 * 0.9478672986 + 0.0521327014, 2.4);
}
function Di(i26) {
  return i26 < 31308e-7 ? i26 * 12.92 : 1.055 * Math.pow(i26, 0.41666) - 0.055;
}
var Mi, zr = class {
  static getDataURL(t, e = "image/png") {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
    let n;
    if (t instanceof HTMLCanvasElement) n = t;
    else {
      Mi === void 0 && (Mi = vs("canvas")), Mi.width = t.width, Mi.height = t.height;
      let s = Mi.getContext("2d");
      t instanceof ImageData ? s.putImageData(t, 0, 0) : s.drawImage(t, 0, 0, t.width, t.height), n = Mi;
    }
    return n.toDataURL(e);
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {

      let e = vs("canvas");
      e.width = t.width, e.height = t.height;
      let n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      let s = n.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let o = 0; o < r.length; o++) r[o] = Mn(r[o] / 255) * 255;
      return n.putImageData(s, 0, 0), e;
    } else if (t.data) {
      let e = t.data.slice(0);
      for (let n = 0; n < e.length; n++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(Mn(e[n] / 255) * 255) : e[n] = Mn(e[n]);
      return { data: e, width: t.width, height: t.height };
    } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}, su = 0, Ni = class {
  constructor(t = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: su++ }), this.uuid = Ji(), this.data = t, this.dataReady = true, this.version = 0;
  }
  getSize(t) {
    let e = this.data;
    return typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement ? t.set(e.videoWidth, e.videoHeight, 0) : e instanceof VideoFrame ? t.set(e.displayHeight,
 e.displayWidth, 0) : e !== null ? t.set(e.width, e.height, e.depth || 0) : t.set(0, 0, 0), t;
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
    let n = { uuid: this.uuid, url: "" }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let o = 0, a = s.length; o < a; o++) s[o].isDataTexture ? r.push(Ra(s[o].image)) : r.push(Ra(s[o]));
      } else r = Ra(s);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
};
function Ra(i26) {
  return typeof HTMLImageElement < "u" && i26 instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i26 instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i26 instanceof ImageBitmap ? zr.getDataURL(i26) : i26.data ? {
 data: Array.from(i26.data), width: i26.width, height: i26.height, type: i26.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."),
 {});
}
var ru = 0, Ca = new k(), Fe = class i4 extends bn {
  constructor(t = i4.DEFAULT_IMAGE, e = i4.DEFAULT_MAPPING, n = Nn, s = Nn, r = nn, o = Vn, a = Je, c = an, l = i4.DEFAULT_ANISOTROPY, h = wn) {

    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: ru++ }), this.uuid = Ji(), this.name = "", this.source = new Ni(t),
 this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = o, this.anisotropy = l,
 this.format = a, this.internalFormat = null, this.type = c, this.offset = new ht(0, 0), this.repeat = new ht(1, 1), this.center = new ht(0,
 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new qt(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true,
 this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null,
 this.isRenderTargetTexture = false, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0;
  }
  get width() {
    return this.source.getSize(Ca).x;
  }
  get height() {
    return this.source.getSize(Ca).y;
  }
  get depth() {
    return this.source.getSize(Ca).z;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel,
 this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format,
 this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center),
 this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps,
 this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace,
 this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.isArrayTexture = t.isArrayTexture, this.userData = JSON.parse(JSON.stringify(t.userData)),
 this.needsUpdate = true, this;
  }
  setValues(t) {
    for (let e in t) {
      let n = t[e];
      if (n === void 0) {
        console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);
        continue;
      }
      let s = this[e];
      if (s === void 0) {
        console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);
        continue;
      }
      s && n && s.isVector2 && n.isVector2 || s && n && s.isVector3 && n.isVector3 || s && n && s.isMatrix3 && n.isMatrix3 ? s.copy(n) : this[e] = n;
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
    let n = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(t).uuid,
 mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x,
 this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type,
 colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps,
 premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== ml) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
      case ni:
        t.x = t.x - Math.floor(t.x);
        break;
      case Nn:
        t.x = t.x < 0 ? 0 : 1;
        break;
      case Br:
        Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
        break;
    }
    if (t.y < 0 || t.y > 1) switch (this.wrapT) {
      case ni:
        t.y = t.y - Math.floor(t.y);
        break;
      case Nn:
        t.y = t.y < 0 ? 0 : 1;
        break;
      case Br:
        Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
        break;
    }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(t) {
    t === true && this.pmremVersion++;
  }
};
Fe.DEFAULT_IMAGE = null;
Fe.DEFAULT_MAPPING = ml;
Fe.DEFAULT_ANISOTROPY = 1;
var ne = class i5 {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    i5.prototype.isVector4 = true, this.x = t, this.y = e, this.z = n, this.w = s;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, s) {
    return this.x = t, this.y = e, this.z = n, this.w = s, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    let e = this.x, n = this.y, s = this.z, r = this.w, o = t.elements;
    return this.x = o[0] * e + o[4] * n + o[8] * s + o[12] * r, this.y = o[1] * e + o[5] * n + o[9] * s + o[13] * r, this.z = o[2] * e + o[6] * n + o[10] * s + o[14] * r,
 this.w = o[3] * e + o[7] * n + o[11] * s + o[15] * r, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    let e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, s, r, c = t.elements, l = c[0], h = c[4], d = c[8], m = c[1], g = c[5], y = c[9], S = c[2], p = c[6], u = c[10];
    if (Math.abs(h - m) < 0.01 && Math.abs(d - S) < 0.01 && Math.abs(y - p) < 0.01) {
      if (Math.abs(h + m) < 0.1 && Math.abs(d + S) < 0.1 && Math.abs(y + p) < 0.1 && Math.abs(l + g + u - 3) < 0.1) return this.set(1, 0, 0,
 0), this;
      e = Math.PI;
      let v = (l + 1) / 2, M = (g + 1) / 2, C = (u + 1) / 2, I = (h + m) / 4, f = (d + S) / 4, B = (y + p) / 4;
      return v > M && v > C ? v < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(v), s = I / n, r = f / n) : M > C ? M < 0.01 ? (n = 0.707106781,
 s = 0, r = 0.707106781) : (s = Math.sqrt(M), n = I / s, r = B / s) : C < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(C),
 n = f / r, s = B / r), this.set(n, s, r, e), this;
    }
    let E = Math.sqrt((p - y) * (p - y) + (d - S) * (d - S) + (m - h) * (m - h));
    return Math.abs(E) < 1e-3 && (E = 1), this.x = (p - y) / E, this.y = (d - S) / E, this.z = (m - h) / E, this.w = Math.acos((l + g + u - 1) / 2),
 this;
  }
  setFromMatrixPosition(t) {
    let e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Jt(this.x, t.x, e.x), this.y = Jt(this.y, t.y, e.y), this.z = Jt(this.z, t.z, e.z), this.w = Jt(this.w, t.w, e.w), this;
  }
  clampScalar(t, e) {
    return this.x = Jt(this.x, t, e), this.y = Jt(this.y, t, e), this.z = Jt(this.z, t, e), this.w = Jt(this.w, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Jt(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}, Hr = class extends bn {
  constructor(t = 1, e = 1, n = {}) {
    super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: nn, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true,
 resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false }, n), this.isRenderTarget = true, this.width = t,
 this.height = e, this.depth = n.depth, this.scissor = new ne(0, 0, t, e), this.scissorTest = false, this.viewport = new ne(0, 0, t, e);
    let s = { width: t, height: e, depth: n.depth }, r = new Fe(s);
    this.textures = [];
    let o = n.count;
    for (let a = 0; a < o; a++) this.textures[a] = r.clone(), this.textures[a].isRenderTargetTexture = true, this.textures[a].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer,
 this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples,
 this.multiview = n.multiview;
  }
  _setTextureOptions(t = {}) {
    let e = { minFilter: nn, generateMipmaps: false, flipY: false, internalFormat: null };
    t.mapping !== void 0 && (e.mapping = t.mapping), t.wrapS !== void 0 && (e.wrapS = t.wrapS), t.wrapT !== void 0 && (e.wrapT = t.wrapT), t.wrapR !== void 0 && (e.wrapR = t.wrapR),
 t.magFilter !== void 0 && (e.magFilter = t.magFilter), t.minFilter !== void 0 && (e.minFilter = t.minFilter), t.format !== void 0 && (e.format = t.format),
 t.type !== void 0 && (e.type = t.type), t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy), t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace),
 t.flipY !== void 0 && (e.flipY = t.flipY), t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps), t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat);
    for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(e);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  set depthTexture(t) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), t !== null && (t.renderTarget = this), this._depthTexture = t;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(t, e, n = 1) {
    if (this.width !== t || this.height !== e || this.depth !== n) {
      this.width = t, this.height = e, this.depth = n;
      for (let s = 0, r = this.textures.length; s < r; s++) this.textures[s].image.width = t, this.textures[s].image.height = e, this.textures[s].image.depth = n,
 this.textures[s].isArrayTexture = this.textures[s].image.depth > 1;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport),
 this.textures.length = 0;
    for (let e = 0, n = t.textures.length; e < n; e++) {
      this.textures[e] = t.textures[e].clone(), this.textures[e].isRenderTargetTexture = true, this.textures[e].renderTarget = this;
      let s = Object.assign({}, t.textures[e].image);
      this.textures[e].source = new Ni(s);
    }
    return this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer,
 t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, Pe = class extends Hr {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = true;
  }
}, Ms = class extends Fe {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = Ze, this.minFilter = Ze,
 this.wrapR = Nn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
};
var Gr = class extends Fe {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = Ze, this.minFilter = Ze,
 this.wrapR = Nn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var On = class {
  constructor(t = new k(1 / 0, 1 / 0, 1 / 0), e = new k(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3) this.expandByPoint(Qe.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++) this.expandByPoint(Qe.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    let n = Qe.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  setFromObject(t, e = false) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = false) {
    t.updateWorldMatrix(false, false);
    let n = t.geometry;
    if (n !== void 0) {
      let r = n.getAttribute("position");
      if (e === true && r !== void 0 && t.isInstancedMesh !== true) for (let o = 0, a = r.count; o < a; o++) t.isMesh === true ? t.getVertexPosition(o,
 Qe) : Qe.fromBufferAttribute(r, o), Qe.applyMatrix4(t.matrixWorld), this.expandByPoint(Qe);
      else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), ur.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(),
 ur.copy(n.boundingBox)), ur.applyMatrix4(t.matrixWorld), this.union(ur);
    }
    let s = t.children;
    for (let r = 0, o = s.length; r < o; r++) this.expandByObject(s[r], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, Qe), Qe.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x),
 t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y),
 t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z),
 e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty()) return false;
    this.getCenter(cs), dr.subVectors(this.max, cs), Si.subVectors(t.a, cs), bi.subVectors(t.b, cs), Ti.subVectors(t.c, cs), Cn.subVectors(bi,
 Si), Pn.subVectors(Ti, bi), Zn.subVectors(Si, Ti);
    let e = [0, -Cn.z, Cn.y, 0, -Pn.z, Pn.y, 0, -Zn.z, Zn.y, Cn.z, 0, -Cn.x, Pn.z, 0, -Pn.x, Zn.z, 0, -Zn.x, -Cn.y, Cn.x, 0, -Pn.y, Pn.x, 0,
 -Zn.y, Zn.x, 0];
    return !Pa(e, Si, bi, Ti, dr) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Pa(e, Si, bi, Ti, dr)) ? false : (fr.crossVectors(Cn, Pn), e = [fr.x,
 fr.y, fr.z], Pa(e, Si, bi, Ti, dr));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, Qe).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(Qe).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (gn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), gn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t),
 gn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), gn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), gn[4].set(this.max.x,
 this.min.y, this.min.z).applyMatrix4(t), gn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), gn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t),
 gn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(gn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(t) {
    return this.min.fromArray(t.min), this.max.fromArray(t.max), this;
  }
}, gn = [new k(), new k(), new k(), new k(), new k(), new k(), new k(), new k()], Qe = new k(), ur = new On(), Si = new k(), bi = new k(), Ti = new k(),
 Cn = new k(), Pn = new k(), Zn = new k(), cs = new k(), dr = new k(), fr = new k(), $n = new k();
function Pa(i26, t, e, n, s) {
  for (let r = 0, o = i26.length - 3; r <= o; r += 3) {
    $n.fromArray(i26, r);
    let a = s.x * Math.abs($n.x) + s.y * Math.abs($n.y) + s.z * Math.abs($n.z), c = t.dot($n), l = e.dot($n), h = n.dot($n);
    if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > a) return false;
  }
  return true;
}
var ou = new On(), hs = new k(), Ia = new k(), si = class {
  constructor(t = new k(), e = -1) {
    this.isSphere = true, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    let n = this.center;
    e !== void 0 ? n.copy(e) : ou.setFromPoints(t).getCenter(n);
    let s = 0;
    for (let r = 0, o = t.length; r < o; r++) s = Math.max(s, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(s), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    let e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    let n = this.center.distanceToSquared(t);
    return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this;
    hs.subVectors(t, this.center);
    let e = hs.lengthSq();
    if (e > this.radius * this.radius) {
      let n = Math.sqrt(e), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(hs, s / n), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === true ? this.radius = Math.max(this.radius,
 t.radius) : (Ia.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(hs.copy(t.center).add(Ia)), this.expandByPoint(hs.copy(t.center).sub(Ia))),
 this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(t) {
    return this.radius = t.radius, this.center.fromArray(t.center), this;
  }
}, xn = new k(), La = new k(), pr = new k(), In = new k(), Da = new k(), mr = new k(), Ua = new k(), Ss = class {
  constructor(t = new k(), e = new k(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, xn)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    let n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    let e = xn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (xn.copy(this.origin).addScaledVector(this.direction, e), xn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, s) {
    La.copy(t).add(e).multiplyScalar(0.5), pr.copy(e).sub(t).normalize(), In.copy(this.origin).sub(La);
    let r = t.distanceTo(e) * 0.5, o = -this.direction.dot(pr), a = In.dot(this.direction), c = -In.dot(pr), l = In.lengthSq(), h = Math.abs(1 - o * o),
 d, m, g, y;
    if (h > 0) if (d = o * c - a, m = o * a - c, y = r * h, d >= 0) if (m >= -y) if (m <= y) {
      let S = 1 / h;
      d *= S, m *= S, g = d * (d + o * m + 2 * a) + m * (o * d + m + 2 * c) + l;
    } else m = r, d = Math.max(0, -(o * m + a)), g = -d * d + m * (m + 2 * c) + l;
    else m = -r, d = Math.max(0, -(o * m + a)), g = -d * d + m * (m + 2 * c) + l;
    else m <= -y ? (d = Math.max(0, -(-o * r + a)), m = d > 0 ? -r : Math.min(Math.max(-r, -c), r), g = -d * d + m * (m + 2 * c) + l) : m <= y ? (d = 0,
 m = Math.min(Math.max(-r, -c), r), g = m * (m + 2 * c) + l) : (d = Math.max(0, -(o * r + a)), m = d > 0 ? r : Math.min(Math.max(-r, -c), r),
 g = -d * d + m * (m + 2 * c) + l);
    else m = o > 0 ? -r : r, d = Math.max(0, -(o * m + a)), g = -d * d + m * (m + 2 * c) + l;
    return n && n.copy(this.origin).addScaledVector(this.direction, d), s && s.copy(La).addScaledVector(pr, m), g;
  }
  intersectSphere(t, e) {
    xn.subVectors(t.center, this.origin);
    let n = xn.dot(this.direction), s = xn.dot(xn) - n * n, r = t.radius * t.radius;
    if (s > r) return null;
    let o = Math.sqrt(r - s), a = n - o, c = n + o;
    return c < 0 ? null : a < 0 ? this.at(c, e) : this.at(a, e);
  }
  intersectsSphere(t) {
    return t.radius < 0 ? false : this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    let e = t.normal.dot(this.direction);
    if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    let n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    let n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    let e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, s, r, o, a, c, l = 1 / this.direction.x, h = 1 / this.direction.y, d = 1 / this.direction.z, m = this.origin;
    return l >= 0 ? (n = (t.min.x - m.x) * l, s = (t.max.x - m.x) * l) : (n = (t.max.x - m.x) * l, s = (t.min.x - m.x) * l), h >= 0 ? (r = (t.min.y - m.y) * h,
 o = (t.max.y - m.y) * h) : (r = (t.max.y - m.y) * h, o = (t.min.y - m.y) * h), n > o || r > s || ((r > n || isNaN(n)) && (n = r), (o < s || isNaN(s)) && (s = o),
 d >= 0 ? (a = (t.min.z - m.z) * d, c = (t.max.z - m.z) * d) : (a = (t.max.z - m.z) * d, c = (t.min.z - m.z) * d), n > c || a > s) || ((a > n || n !== n) && (n = a),
 (c < s || s !== s) && (s = c), s < 0) ? null : this.at(n >= 0 ? n : s, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, xn) !== null;
  }
  intersectTriangle(t, e, n, s, r) {
    Da.subVectors(e, t), mr.subVectors(n, t), Ua.crossVectors(Da, mr);
    let o = this.direction.dot(Ua), a;
    if (o > 0) {
      if (s) return null;
      a = 1;
    } else if (o < 0) a = -1, o = -o;
    else return null;
    In.subVectors(this.origin, t);
    let c = a * this.direction.dot(mr.crossVectors(In, mr));
    if (c < 0) return null;
    let l = a * this.direction.dot(Da.cross(In));
    if (l < 0 || c + l > o) return null;
    let h = -a * In.dot(Ua);
    return h < 0 ? null : this.at(h / o, r);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, ce = class i6 {
  constructor(t, e, n, s, r, o, a, c, l, h, d, m, g, y, S, p) {
    i6.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, s, r,
 o, a, c, l, h, d, m, g, y, S, p);
  }
  set(t, e, n, s, r, o, a, c, l, h, d, m, g, y, S, p) {
    let u = this.elements;
    return u[0] = t, u[4] = e, u[8] = n, u[12] = s, u[1] = r, u[5] = o, u[9] = a, u[13] = c, u[2] = l, u[6] = h, u[10] = d, u[14] = m, u[3] = g,
 u[7] = y, u[11] = S, u[15] = p, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new i6().fromArray(this.elements);
  }
  copy(t) {
    let e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9],
 e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  copyPosition(t) {
    let e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  setFromMatrix3(t) {
    let e = t.elements;
    return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, n) {
    return this.set(t.x, e.x, n.x, 0, t.y, e.y, n.y, 0, t.z, e.z, n.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(t) {
    let e = this.elements, n = t.elements, s = 1 / Ei.setFromMatrixColumn(t, 0).length(), r = 1 / Ei.setFromMatrixColumn(t, 1).length(), o = 1 / Ei.setFromMatrixColumn(t,
 2).length();
    return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * o,
 e[9] = n[9] * o, e[10] = n[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    let e = this.elements, n = t.x, s = t.y, r = t.z, o = Math.cos(n), a = Math.sin(n), c = Math.cos(s), l = Math.sin(s), h = Math.cos(r), d = Math.sin(r);
    if (t.order === "XYZ") {
      let m = o * h, g = o * d, y = a * h, S = a * d;
      e[0] = c * h, e[4] = -c * d, e[8] = l, e[1] = g + y * l, e[5] = m - S * l, e[9] = -a * c, e[2] = S - m * l, e[6] = y + g * l, e[10] = o * c;
    } else if (t.order === "YXZ") {
      let m = c * h, g = c * d, y = l * h, S = l * d;
      e[0] = m + S * a, e[4] = y * a - g, e[8] = o * l, e[1] = o * d, e[5] = o * h, e[9] = -a, e[2] = g * a - y, e[6] = S + m * a, e[10] = o * c;
    } else if (t.order === "ZXY") {
      let m = c * h, g = c * d, y = l * h, S = l * d;
      e[0] = m - S * a, e[4] = -o * d, e[8] = y + g * a, e[1] = g + y * a, e[5] = o * h, e[9] = S - m * a, e[2] = -o * l, e[6] = a, e[10] = o * c;
    } else if (t.order === "ZYX") {
      let m = o * h, g = o * d, y = a * h, S = a * d;
      e[0] = c * h, e[4] = y * l - g, e[8] = m * l + S, e[1] = c * d, e[5] = S * l + m, e[9] = g * l - y, e[2] = -l, e[6] = a * c, e[10] = o * c;
    } else if (t.order === "YZX") {
      let m = o * c, g = o * l, y = a * c, S = a * l;
      e[0] = c * h, e[4] = S - m * d, e[8] = y * d + g, e[1] = d, e[5] = o * h, e[9] = -a * h, e[2] = -l * h, e[6] = g * d + y, e[10] = m - S * d;
    } else if (t.order === "XZY") {
      let m = o * c, g = o * l, y = a * c, S = a * l;
      e[0] = c * h, e[4] = -d, e[8] = l * h, e[1] = m * d + S, e[5] = o * h, e[9] = g * d - y, e[2] = y * d - g, e[6] = a * h, e[10] = S * d + m;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(au, t, lu);
  }
  lookAt(t, e, n) {
    let s = this.elements;
    return ke.subVectors(t, e), ke.lengthSq() === 0 && (ke.z = 1), ke.normalize(), Ln.crossVectors(n, ke), Ln.lengthSq() === 0 && (Math.abs(n.z) === 1 ? ke.x += 1e-4 : ke.z += 1e-4,
 ke.normalize(), Ln.crossVectors(n, ke)), Ln.normalize(), gr.crossVectors(ke, Ln), s[0] = Ln.x, s[4] = gr.x, s[8] = ke.x, s[1] = Ln.y, s[5] = gr.y,
 s[9] = ke.y, s[2] = Ln.z, s[6] = gr.z, s[10] = ke.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    let n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[4], c = n[8], l = n[12], h = n[1], d = n[5], m = n[9], g = n[13],
 y = n[2], S = n[6], p = n[10], u = n[14], E = n[3], v = n[7], M = n[11], C = n[15], I = s[0], f = s[4], B = s[8], A = s[12], w = s[1], _ = s[5],
 x = s[9], P = s[13], b = s[2], F = s[6], O = s[10], D = s[14], U = s[3], X = s[7], Q = s[11], st = s[15];
    return r[0] = o * I + a * w + c * b + l * U, r[4] = o * f + a * _ + c * F + l * X, r[8] = o * B + a * x + c * O + l * Q, r[12] = o * A + a * P + c * D + l * st,
 r[1] = h * I + d * w + m * b + g * U, r[5] = h * f + d * _ + m * F + g * X, r[9] = h * B + d * x + m * O + g * Q, r[13] = h * A + d * P + m * D + g * st,
 r[2] = y * I + S * w + p * b + u * U, r[6] = y * f + S * _ + p * F + u * X, r[10] = y * B + S * x + p * O + u * Q, r[14] = y * A + S * P + p * D + u * st,
 r[3] = E * I + v * w + M * b + C * U, r[7] = E * f + v * _ + M * F + C * X, r[11] = E * B + v * x + M * O + C * Q, r[15] = E * A + v * P + M * D + C * st,
 this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t,
 e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], o = t[1], a = t[5], c = t[9], l = t[13], h = t[2], d = t[6], m = t[10], g = t[14],
 y = t[3], S = t[7], p = t[11], u = t[15];
    return y * (+r * c * d - s * l * d - r * a * m + n * l * m + s * a * g - n * c * g) + S * (+e * c * g - e * l * m + r * o * m - s * o * g + s * l * h - r * c * h) + p * (+e * l * d - e * a * g - r * o * d + n * o * g + r * a * h - n * l * h) + u * (-s * a * h - e * c * d + e * a * m + s * o * d - n * o * m + n * c * h);
  }
  transpose() {
    let t = this.elements, e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e,
 e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    let s = this.elements;
    return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = e, s[14] = n), this;
  }
  invert() {
    let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], c = t[6], l = t[7], h = t[8], d = t[9], m = t[10], g = t[11],
 y = t[12], S = t[13], p = t[14], u = t[15], E = d * p * l - S * m * l + S * c * g - a * p * g - d * c * u + a * m * u, v = y * m * l - h * p * l - y * c * g + o * p * g + h * c * u - o * m * u,
 M = h * S * l - y * d * l + y * a * g - o * S * g - h * a * u + o * d * u, C = y * d * c - h * S * c - y * a * m + o * S * m + h * a * p - o * d * p,
 I = e * E + n * v + s * M + r * C;
    if (I === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let f = 1 / I;
    return t[0] = E * f, t[1] = (S * m * r - d * p * r - S * s * g + n * p * g + d * s * u - n * m * u) * f, t[2] = (a * p * r - S * c * r + S * s * l - n * p * l - a * s * u + n * c * u) * f,
 t[3] = (d * c * r - a * m * r - d * s * l + n * m * l + a * s * g - n * c * g) * f, t[4] = v * f, t[5] = (h * p * r - y * m * r + y * s * g - e * p * g - h * s * u + e * m * u) * f,
 t[6] = (y * c * r - o * p * r - y * s * l + e * p * l + o * s * u - e * c * u) * f, t[7] = (o * m * r - h * c * r + h * s * l - e * m * l - o * s * g + e * c * g) * f,
 t[8] = M * f, t[9] = (y * d * r - h * S * r - y * n * g + e * S * g + h * n * u - e * d * u) * f, t[10] = (o * S * r - y * a * r + y * n * l - e * S * l - o * n * u + e * a * u) * f,
 t[11] = (h * a * r - o * d * r - h * n * l + e * d * l + o * n * g - e * a * g) * f, t[12] = C * f, t[13] = (h * S * s - y * d * s + y * n * m - e * S * m - h * n * p + e * d * p) * f,
 t[14] = (y * a * s - o * S * s - y * n * c + e * S * c + o * n * p - e * a * p) * f, t[15] = (o * d * s - h * a * s + h * n * c - e * d * c - o * n * m + e * a * m) * f,
 this;
  }
  scale(t) {
    let e = this.elements, n = t.x, s = t.y, r = t.z;
    return e[0] *= n, e[4] *= s, e[8] *= r, e[1] *= n, e[5] *= s, e[9] *= r, e[2] *= n, e[6] *= s, e[10] *= r, e[3] *= n, e[7] *= s, e[11] *= r,
 this;
  }
  getMaxScaleOnAxis() {
    let t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, s));
  }
  makeTranslation(t, e, n) {
    return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0,
 0, 1), this;
  }
  makeRotationX(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(t, e) {
    let n = Math.cos(e), s = Math.sin(e), r = 1 - n, o = t.x, a = t.y, c = t.z, l = r * o, h = r * a;
    return this.set(l * o + n, l * a - s * c, l * c + s * a, 0, l * a + s * c, h * a + n, h * c - s * o, 0, l * c - s * a, h * c + s * o, r * c * c + n,
 0, 0, 0, 0, 1), this;
  }
  makeScale(t, e, n) {
    return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(t, e, n, s, r, o) {
    return this.set(1, n, r, 0, t, 1, o, 0, e, s, 1, 0, 0, 0, 0, 1), this;
  }
  compose(t, e, n) {
    let s = this.elements, r = e._x, o = e._y, a = e._z, c = e._w, l = r + r, h = o + o, d = a + a, m = r * l, g = r * h, y = r * d, S = o * h,
 p = o * d, u = a * d, E = c * l, v = c * h, M = c * d, C = n.x, I = n.y, f = n.z;
    return s[0] = (1 - (S + u)) * C, s[1] = (g + M) * C, s[2] = (y - v) * C, s[3] = 0, s[4] = (g - M) * I, s[5] = (1 - (m + u)) * I, s[6] = (p + E) * I,
 s[7] = 0, s[8] = (y + v) * f, s[9] = (p - E) * f, s[10] = (1 - (m + S)) * f, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, e, n) {
    let s = this.elements, r = Ei.set(s[0], s[1], s[2]).length(), o = Ei.set(s[4], s[5], s[6]).length(), a = Ei.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], je.copy(this);
    let l = 1 / r, h = 1 / o, d = 1 / a;
    return je.elements[0] *= l, je.elements[1] *= l, je.elements[2] *= l, je.elements[4] *= h, je.elements[5] *= h, je.elements[6] *= h, je.elements[8] *= d,
 je.elements[9] *= d, je.elements[10] *= d, e.setFromRotationMatrix(je), n.x = r, n.y = o, n.z = a, this;
  }
  makePerspective(t, e, n, s, r, o, a = en, c = false) {
    let l = this.elements, h = 2 * r / (e - t), d = 2 * r / (n - s), m = (e + t) / (e - t), g = (n + s) / (n - s), y, S;
    if (c) y = r / (o - r), S = o * r / (o - r);
    else if (a === en) y = -(o + r) / (o - r), S = -2 * o * r / (o - r);
    else if (a === ys) y = -o / (o - r), S = -o * r / (o - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return l[0] = h, l[4] = 0, l[8] = m, l[12] = 0, l[1] = 0, l[5] = d, l[9] = g, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = y, l[14] = S, l[3] = 0,
 l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, s, r, o, a = en, c = false) {
    let l = this.elements, h = 2 / (e - t), d = 2 / (n - s), m = -(e + t) / (e - t), g = -(n + s) / (n - s), y, S;
    if (c) y = 1 / (o - r), S = o / (o - r);
    else if (a === en) y = -2 / (o - r), S = -(o + r) / (o - r);
    else if (a === ys) y = -1 / (o - r), S = -r / (o - r);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return l[0] = h, l[4] = 0, l[8] = 0, l[12] = m, l[1] = 0, l[5] = d, l[9] = 0, l[13] = g, l[2] = 0, l[6] = 0, l[10] = y, l[14] = S, l[3] = 0,
 l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(t) {
    let e = this.elements, n = t.elements;
    for (let s = 0; s < 16; s++) if (e[s] !== n[s]) return false;
    return true;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    let n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7],
 t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15],
 t;
  }
}, Ei = new k(), je = new ce(), au = new k(0, 0, 0), lu = new k(1, 1, 1), Ln = new k(), gr = new k(), ke = new k(), ac = new ce(), lc = new sn(),
 rn = class i7 {
  constructor(t = 0, e = 0, n = 0, s = i7.DEFAULT_ORDER) {
    this.isEuler = true, this._x = t, this._y = e, this._z = n, this._order = s;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, n, s = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = true) {
    let s = t.elements, r = s[0], o = s[4], a = s[8], c = s[1], l = s[5], h = s[9], d = s[2], m = s[6], g = s[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Jt(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, g), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(m,
 l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Jt(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, g), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-d,
 r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Jt(m, -1, 1)), Math.abs(m) < 0.9999999 ? (this._y = Math.atan2(-d, g), this._z = Math.atan2(-o, l)) : (this._y = 0,
 this._z = Math.atan2(c, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Jt(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._x = Math.atan2(m, g), this._z = Math.atan2(c, r)) : (this._x = 0,
 this._z = Math.atan2(-o, l));
        break;
      case "YZX":
        this._z = Math.asin(Jt(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-h, l), this._y = Math.atan2(-d, r)) : (this._x = 0,
 this._y = Math.atan2(a, g));
        break;
      case "XZY":
        this._z = Math.asin(-Jt(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(m, l), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-h,
 g), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return ac.makeRotationFromQuaternion(t), this.setFromRotationMatrix(ac, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return lc.setFromEuler(this), this.setFromQuaternion(lc, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
};
rn.DEFAULT_ORDER = "XYZ";
var bs = class {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}, cu = 0, cc = new k(), wi = new sn(), _n = new ce(), xr = new k(), us = new k(), hu = new k(), uu = new sn(), hc = new k(1, 0, 0), uc = new k(0,
 1, 0), dc = new k(0, 0, 1), fc = { type: "added" }, du = { type: "removed" }, Ai = { type: "childadded", child: null }, Fa = { type: "childremoved",
 child: null }, we = class i8 extends bn {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: cu++ }), this.uuid = Ji(), this.name = "", this.type = "Object3D",
 this.parent = null, this.children = [], this.up = i8.DEFAULT_UP.clone();
    let t = new k(), e = new rn(), n = new sn(), s = new k(1, 1, 1);
    function r() {
      n.setFromEuler(e, false);
    }
    function o() {
      e.setFromQuaternion(n, void 0, false);
    }
    e._onChange(r), n._onChange(o), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: t }, rotation: {
 configurable: true, enumerable: true, value: e }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true,
 enumerable: true, value: s }, modelViewMatrix: { value: new ce() }, normalMatrix: { value: new qt() } }), this.matrix = new ce(), this.matrixWorld = new ce(),
 this.matrixAutoUpdate = i8.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = i8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false,
 this.layers = new bs(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0,
 this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, true);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return wi.setFromAxisAngle(t, e), this.quaternion.multiply(wi), this;
  }
  rotateOnWorldAxis(t, e) {
    return wi.setFromAxisAngle(t, e), this.quaternion.premultiply(wi), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(hc, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(uc, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(dc, t);
  }
  translateOnAxis(t, e) {
    return cc.copy(t).applyQuaternion(this.quaternion), this.position.add(cc.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(hc, t);
  }
  translateY(t) {
    return this.translateOnAxis(uc, t);
  }
  translateZ(t) {
    return this.translateOnAxis(dc, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(_n.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? xr.copy(t) : xr.set(t, e, n);
    let s = this.parent;
    this.updateWorldMatrix(true, false), us.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? _n.lookAt(us, xr, this.up) : _n.lookAt(xr,
 us, this.up), this.quaternion.setFromRotationMatrix(_n), s && (_n.extractRotation(s.matrixWorld), wi.setFromRotationMatrix(_n), this.quaternion.premultiply(wi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(),
 t.parent = this, this.children.push(t), t.dispatchEvent(fc), Ai.child = t, this.dispatchEvent(Ai), Ai.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",
 t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    let e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(du), Fa.child = t, this.dispatchEvent(Fa), Fa.child = null),
 this;
  }
  removeFromParent() {
    let t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(true, false), _n.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(true, false),
 _n.multiply(t.parent.matrixWorld)), t.applyMatrix4(_n), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(false,
 true), t.dispatchEvent(fc), Ai.child = t, this.dispatchEvent(Ai), Ai.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      let o = this.children[n].getObjectByProperty(t, e);
      if (o !== void 0) return o;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    let s = this.children;
    for (let r = 0, o = s.length; r < o; r++) s[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(true, false), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(us, t, hu), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(us, uu, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(true, false);
    let e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    let e = this.children;
    for (let n = 0, s = e.length; n < s; n++) e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === false) return;
    t(this);
    let e = this.children;
    for (let n = 0, s = e.length; n < s; n++) e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    let e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
 this.matrix)), this.matrixWorldNeedsUpdate = false, t = true);
    let e = this.children;
    for (let n = 0, s = e.length; n < s; n++) e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    let n = this.parent;
    if (t === true && n !== null && n.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
 this.matrix)), e === true) {
      let s = this.children;
      for (let r = 0, o = s.length; r < o; r++) s[r].updateWorldMatrix(false, true);
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string", n = {};
    e && (t = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = {
 version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    let s = {};
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === true && (s.castShadow = true), this.receiveShadow === true && (s.receiveShadow = true),
 this.visible === false && (s.visible = false), this.frustumCulled === false && (s.frustumCulled = false), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder),
 Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(),
 this.matrixAutoUpdate === false && (s.matrixAutoUpdate = false), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(),
 this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled,
 s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.geometryInfo = this._geometryInfo.map((a) => ({
 ...a, boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0, boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0 })),
 s.instanceInfo = this._instanceInfo.map((a) => ({ ...a })), s.availableInstanceIds = this._availableInstanceIds.slice(), s.availableGeometryIds = this._availableGeometryIds.slice(),
 s.nextIndexStart = this._nextIndexStart, s.nextVertexStart = this._nextVertexStart, s.geometryCount = this._geometryCount, s.maxInstanceCount = this._maxInstanceCount,
 s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(t),
 s.indirectTexture = this._indirectTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()),
 this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));
    function r(a, c) {
      return a[c.uuid] === void 0 && (a[c.uuid] = c.toJSON(t)), c.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)),
 this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
      let a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        let c = a.shapes;
        if (Array.isArray(c)) for (let l = 0, h = c.length; l < h; l++) {
          let d = c[l];
          r(t.shapes, d);
        }
        else r(t.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons,
 this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let a = [];
      for (let c = 0, l = this.material.length; c < l; c++) a.push(r(t.materials, this.material[c]));
      s.material = a;
    } else s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let a = 0; a < this.children.length; a++) s.children.push(this.children[a].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        let c = this.animations[a];
        s.animations.push(r(t.animations, c));
      }
    }
    if (e) {
      let a = o(t.geometries), c = o(t.materials), l = o(t.textures), h = o(t.images), d = o(t.shapes), m = o(t.skeletons), g = o(t.animations),
 y = o(t.nodes);
      a.length > 0 && (n.geometries = a), c.length > 0 && (n.materials = c), l.length > 0 && (n.textures = l), h.length > 0 && (n.images = h),
 d.length > 0 && (n.shapes = d), m.length > 0 && (n.skeletons = m), g.length > 0 && (n.animations = g), y.length > 0 && (n.nodes = y);
    }
    return n.object = s, n;
    function o(a) {
      let c = [];
      for (let l in a) {
        let h = a[l];
        delete h.metadata, c.push(h);
      }
      return c;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = true) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion),
 this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate,
 this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow,
 this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(),
 this.userData = JSON.parse(JSON.stringify(t.userData)), e === true) for (let n = 0; n < t.children.length; n++) {
      let s = t.children[n];
      this.add(s.clone());
    }
    return this;
  }
};
we.DEFAULT_UP = new k(0, 1, 0);
we.DEFAULT_MATRIX_AUTO_UPDATE = true;
we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var tn = new k(), yn = new k(), Na = new k(), vn = new k(), Ri = new k(), Ci = new k(), pc = new k(), Ba = new k(), Oa = new k(), ka = new k(),
 za = new ne(), Ha = new ne(), Ga = new ne(), Fn = class i9 {
  constructor(t = new k(), e = new k(), n = new k()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, s) {
    s.subVectors(n, e), tn.subVectors(t, e), s.cross(tn);
    let r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  static getBarycoord(t, e, n, s, r) {
    tn.subVectors(s, e), yn.subVectors(n, e), Na.subVectors(t, e);
    let o = tn.dot(tn), a = tn.dot(yn), c = tn.dot(Na), l = yn.dot(yn), h = yn.dot(Na), d = o * l - a * a;
    if (d === 0) return r.set(0, 0, 0), null;
    let m = 1 / d, g = (l * c - a * h) * m, y = (o * h - a * c) * m;
    return r.set(1 - g - y, y, g);
  }
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, vn) === null ? false : vn.x >= 0 && vn.y >= 0 && vn.x + vn.y <= 1;
  }
  static getInterpolation(t, e, n, s, r, o, a, c) {
    return this.getBarycoord(t, e, n, s, vn) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0),
 c.addScaledVector(r, vn.x), c.addScaledVector(o, vn.y), c.addScaledVector(a, vn.z), c);
  }
  static getInterpolatedAttribute(t, e, n, s, r, o) {
    return za.setScalar(0), Ha.setScalar(0), Ga.setScalar(0), za.fromBufferAttribute(t, e), Ha.fromBufferAttribute(t, n), Ga.fromBufferAttribute(t,
 s), o.setScalar(0), o.addScaledVector(za, r.x), o.addScaledVector(Ha, r.y), o.addScaledVector(Ga, r.z), o;
  }
  static isFrontFacing(t, e, n, s) {
    return tn.subVectors(n, e), yn.subVectors(t, e), tn.cross(yn).dot(s) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, s) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this;
  }
  setFromAttributeAndIndices(t, e, n, s) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return tn.subVectors(this.c, this.b), yn.subVectors(this.a, this.b), tn.cross(yn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return i9.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return i9.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, s, r) {
    return i9.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  containsPoint(t) {
    return i9.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return i9.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    let n = this.a, s = this.b, r = this.c, o, a;
    Ri.subVectors(s, n), Ci.subVectors(r, n), Ba.subVectors(t, n);
    let c = Ri.dot(Ba), l = Ci.dot(Ba);
    if (c <= 0 && l <= 0) return e.copy(n);
    Oa.subVectors(t, s);
    let h = Ri.dot(Oa), d = Ci.dot(Oa);
    if (h >= 0 && d <= h) return e.copy(s);
    let m = c * d - h * l;
    if (m <= 0 && c >= 0 && h <= 0) return o = c / (c - h), e.copy(n).addScaledVector(Ri, o);
    ka.subVectors(t, r);
    let g = Ri.dot(ka), y = Ci.dot(ka);
    if (y >= 0 && g <= y) return e.copy(r);
    let S = g * l - c * y;
    if (S <= 0 && l >= 0 && y <= 0) return a = l / (l - y), e.copy(n).addScaledVector(Ci, a);
    let p = h * y - g * d;
    if (p <= 0 && d - h >= 0 && g - y >= 0) return pc.subVectors(r, s), a = (d - h) / (d - h + (g - y)), e.copy(s).addScaledVector(pc, a);
    let u = 1 / (p + S + m);
    return o = S * u, a = m * u, e.copy(n).addScaledVector(Ri, o).addScaledVector(Ci, a);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}, hh = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244,
 black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352,
 chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723,
 darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999,
 darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495,
 darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265,
 dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671,
 gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740,
 indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885,
 lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323,
 lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753,
 lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322,
 mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154,
 mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685,
 navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130,
 palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035,
 plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187,
 salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061,
 slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888,
 tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 },
 Dn = { h: 0, s: 0, l: 0 }, _r = { h: 0, s: 0, l: 0 };
function Va(i26, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i26 + (t - i26) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i26 + (t - i26) * 6 * (2 / 3 - e) : i26;
}
var Nt = class {
  constructor(t, e, n) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      let s = t;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = Se) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, Qt.colorSpaceToWorking(this,
 e), this;
  }
  setRGB(t, e, n, s = Qt.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, Qt.colorSpaceToWorking(this, s), this;
  }
  setHSL(t, e, n, s = Qt.workingColorSpace) {
    if (t = nu(t, 1), e = Jt(e, 0, 1), n = Jt(n, 0, 1), e === 0) this.r = this.g = this.b = n;
    else {
      let r = n <= 0.5 ? n * (1 + e) : n + e - n * e, o = 2 * n - r;
      this.r = Va(o, r, t + 1 / 3), this.g = Va(o, r, t), this.b = Va(o, r, t - 1 / 3);
    }
    return Qt.colorSpaceToWorking(this, s), this;
  }
  setStyle(t, e = Se) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r, o = s[1], a = s[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1],
 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e);
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1],
 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360,
 parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e);
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      let r = s[1], o = r.length;
      if (o === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e);
      if (o === 6) return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0) return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Se) {
    let n = hh[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Mn(t.r), this.g = Mn(t.g), this.b = Mn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = Di(t.r), this.g = Di(t.g), this.b = Di(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Se) {
    return Qt.workingToColorSpace(Ce.copy(this), t), Math.round(Jt(Ce.r * 255, 0, 255)) * 65536 + Math.round(Jt(Ce.g * 255, 0, 255)) * 256 + Math.round(Jt(Ce.b * 255,
 0, 255));
  }
  getHexString(t = Se) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = Qt.workingColorSpace) {
    Qt.workingToColorSpace(Ce.copy(this), e);
    let n = Ce.r, s = Ce.g, r = Ce.b, o = Math.max(n, s, r), a = Math.min(n, s, r), c, l, h = (a + o) / 2;
    if (a === o) c = 0, l = 0;
    else {
      let d = o - a;
      switch (l = h <= 0.5 ? d / (o + a) : d / (2 - o - a), o) {
        case n:
          c = (s - r) / d + (s < r ? 6 : 0);
          break;
        case s:
          c = (r - n) / d + 2;
          break;
        case r:
          c = (n - s) / d + 4;
          break;
      }
      c /= 6;
    }
    return t.h = c, t.s = l, t.l = h, t;
  }
  getRGB(t, e = Qt.workingColorSpace) {
    return Qt.workingToColorSpace(Ce.copy(this), e), t.r = Ce.r, t.g = Ce.g, t.b = Ce.b, t;
  }
  getStyle(t = Se) {
    Qt.workingToColorSpace(Ce.copy(this), t);
    let e = Ce.r, n = Ce.g, s = Ce.b;
    return t !== Se ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(Dn), this.setHSL(Dn.h + t, Dn.s + e, Dn.l + n);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  lerpHSL(t, e) {
    this.getHSL(Dn), t.getHSL(_r);
    let n = Ea(Dn.h, _r.h, e), s = Ea(Dn.s, _r.s, e), r = Ea(Dn.l, _r.l, e);
    return this.setHSL(n, s, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    let e = this.r, n = this.g, s = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * s, this.g = r[1] * e + r[4] * n + r[7] * s, this.b = r[2] * e + r[5] * n + r[8] * s, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}, Ce = new Nt();
Nt.NAMES = hh;
var fu = 0, Tn = class extends bn {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: fu++ }), this.uuid = Ji(), this.name = "", this.type = "Material",
 this.blending = ti, this.side = Sn, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Fr,
 this.blendDst = Nr, this.blendEquation = Bn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Nt(0,
 0, 0), this.blendAlpha = 0, this.depthFunc = ei, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = el,
 this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Qn, this.stencilZFail = Qn, this.stencilZPass = Qn, this.stencilWrite = false,
 this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null,
 this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false,
 this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {
}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0) for (let e in t) {
      let n = t[e];
      if (n === void 0) {
        console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
        continue;
      }
      let s = this[e];
      if (s === void 0) {
        console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
        continue;
      }
      s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[e] = n;
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    e && (t = { textures: {}, images: {} });
    let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()),
 this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen),
 this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness),
 this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity),
 this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity),
 this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess),
 this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness),
 this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid),
 this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()),
 this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(t).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid),
 this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR),
 this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid),
 this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid),
 this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation),
 this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid),
 this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid),
 this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid,
 n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale),
 this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()),
 this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale,
 n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid),
 this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid),
 this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid),
 this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid,
 this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()),
 this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
 this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid),
 this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid),
 this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid),
 this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()),
 this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation),
 this.blending !== ti && (n.blending = this.blending), this.side !== Sn && (n.side = this.side), this.vertexColors === true && (n.vertexColors = true),
 this.opacity < 1 && (n.opacity = this.opacity), this.transparent === true && (n.transparent = true), this.blendSrc !== Fr && (n.blendSrc = this.blendSrc),
 this.blendDst !== Nr && (n.blendDst = this.blendDst), this.blendEquation !== Bn && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
 this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha),
 this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
 this.depthFunc !== ei && (n.depthFunc = this.depthFunc), this.depthTest === false && (n.depthTest = this.depthTest), this.depthWrite === false && (n.depthWrite = this.depthWrite),
 this.colorWrite === false && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask),
 this.stencilFunc !== el && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask),
 this.stencilFail !== Qn && (n.stencilFail = this.stencilFail), this.stencilZFail !== Qn && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== Qn && (n.stencilZPass = this.stencilZPass),
 this.stencilWrite === true && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation),
 this.polygonOffset === true && (n.polygonOffset = true), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor),
 this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth),
 this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale),
 this.dithering === true && (n.dithering = true), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === true && (n.alphaHash = true),
 this.alphaToCoverage === true && (n.alphaToCoverage = true), this.premultipliedAlpha === true && (n.premultipliedAlpha = true), this.forceSinglePass === true && (n.forceSinglePass = true),
 this.wireframe === true && (n.wireframe = true), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap),
 this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === true && (n.flatShading = true), this.visible === false && (n.visible = false),
 this.toneMapped === false && (n.toneMapped = false), this.fog === false && (n.fog = false), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function s(r) {
      let o = [];
      for (let a in r) {
        let c = r[a];
        delete c.metadata, o.push(c);
      }
      return o;
    }
    if (e) {
      let r = s(t.textures), o = s(t.images);
      r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent,
 this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha,
 this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc,
 this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc,
 this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail,
 this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    let e = t.clippingPlanes, n = null;
    if (e !== null) {
      let s = e.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r) n[r] = e[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide,
 this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor,
 this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage,
 this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped,
 this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
}, fe = class extends Tn {
  constructor(t) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new Nt(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new rn(),
 this.combine = pl, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
 this.wireframeLinejoin = "round", this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity,
 this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap,
 this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio,
 this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin,
 this.fog = t.fog, this;
  }
};
var ge = new k(), yr = new ht(), pu = 0, Ee = class {
  constructor(t, e, n = false) {
    if (Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: pu++ }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0,
 this.normalized = n, this.usage = nl, this.updateRanges = [], this.gpuType = fn, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized,
 this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let s = 0, r = this.itemSize; s < r; s++) this.array[t + s] = e.array[n + s];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2) for (let e = 0, n = this.count; e < n; e++) yr.fromBufferAttribute(this, e), yr.applyMatrix3(t), this.setXY(e, yr.x,
 yr.y);
    else if (this.itemSize === 3) for (let e = 0, n = this.count; e < n; e++) ge.fromBufferAttribute(this, e), ge.applyMatrix3(t), this.setXYZ(e,
 ge.x, ge.y, ge.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++) ge.fromBufferAttribute(this, e), ge.applyMatrix4(t), this.setXYZ(e, ge.x, ge.y, ge.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++) ge.fromBufferAttribute(this, e), ge.applyNormalMatrix(t), this.setXYZ(e, ge.x, ge.y, ge.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++) ge.fromBufferAttribute(this, e), ge.transformDirection(t), this.setXYZ(e, ge.x, ge.y, ge.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = ls(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = Ue(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = ls(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = Ue(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = ls(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = Ue(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = ls(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = Ue(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = ls(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = Ue(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = Ue(e, this.array), n = Ue(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n,
 this;
  }
  setXYZ(t, e, n, s) {
    return t *= this.itemSize, this.normalized && (e = Ue(e, this.array), n = Ue(n, this.array), s = Ue(s, this.array)), this.array[t + 0] = e,
 this.array[t + 1] = n, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t *= this.itemSize, this.normalized && (e = Ue(e, this.array), n = Ue(n, this.array), s = Ue(s, this.array), r = Ue(r, this.array)),
 this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this.array[t + 3] = r, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let t = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (t.name = this.name), this.usage !== nl && (t.usage = this.usage), t;
  }
};
var Ts = class extends Ee {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
};
var Es = class extends Ee {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
};
var re = class extends Ee {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}, mu = 0, qe = new ce(), Wa = new we(), Pi = new k(), ze = new On(), ds = new On(), Me = new k(), be = class i10 extends bn {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: mu++ }), this.uuid = Ji(), this.name = "", this.type = "BufferGeometry",
 this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [],
 this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Al(t) ? Es : Ts)(t, 1) : this.index = t, this;
  }
  setIndirect(t) {
    return this.indirect = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({ start: t, count: e, materialIndex: n });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    let e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = true);
    let n = this.attributes.normal;
    if (n !== void 0) {
      let r = new qt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = true;
    }
    let s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(),
 this;
  }
  applyQuaternion(t) {
    return qe.makeRotationFromQuaternion(t), this.applyMatrix4(qe), this;
  }
  rotateX(t) {
    return qe.makeRotationX(t), this.applyMatrix4(qe), this;
  }
  rotateY(t) {
    return qe.makeRotationY(t), this.applyMatrix4(qe), this;
  }
  rotateZ(t) {
    return qe.makeRotationZ(t), this.applyMatrix4(qe), this;
  }
  translate(t, e, n) {
    return qe.makeTranslation(t, e, n), this.applyMatrix4(qe), this;
  }
  scale(t, e, n) {
    return qe.makeScale(t, e, n), this.applyMatrix4(qe), this;
  }
  lookAt(t) {
    return Wa.lookAt(t), Wa.updateMatrix(), this.applyMatrix4(Wa.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Pi).negate(), this.translate(Pi.x, Pi.y, Pi.z), this;
  }
  setFromPoints(t) {
    let e = this.getAttribute("position");
    if (e === void 0) {
      let n = [];
      for (let s = 0, r = t.length; s < r; s++) {
        let o = t[s];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new re(n, 3));
    } else {
      let n = Math.min(t.length, e.count);
      for (let s = 0; s < n; s++) {
        let r = t[s];
        e.setXYZ(s, r.x, r.y, r.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),
 e.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new On());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new k(-1 / 0,
 -1 / 0, -1 / 0), new k(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e) for (let n = 0, s = e.length; n < s; n++) {
        let r = e[n];
        ze.setFromBufferAttribute(r), this.morphTargetsRelative ? (Me.addVectors(this.boundingBox.min, ze.min), this.boundingBox.expandByPoint(Me),
 Me.addVectors(this.boundingBox.max, ze.max), this.boundingBox.expandByPoint(Me)) : (this.boundingBox.expandByPoint(ze.min), this.boundingBox.expandByPoint(ze.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
 this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new si());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new k(),
 1 / 0);
      return;
    }
    if (t) {
      let n = this.boundingSphere.center;
      if (ze.setFromBufferAttribute(t), e) for (let r = 0, o = e.length; r < o; r++) {
        let a = e[r];
        ds.setFromBufferAttribute(a), this.morphTargetsRelative ? (Me.addVectors(ze.min, ds.min), ze.expandByPoint(Me), Me.addVectors(ze.max,
 ds.max), ze.expandByPoint(Me)) : (ze.expandByPoint(ds.min), ze.expandByPoint(ds.max));
      }
      ze.getCenter(n);
      let s = 0;
      for (let r = 0, o = t.count; r < o; r++) Me.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(Me));
      if (e) for (let r = 0, o = e.length; r < o; r++) {
        let a = e[r], c = this.morphTargetsRelative;
        for (let l = 0, h = a.count; l < h; l++) Me.fromBufferAttribute(a, l), c && (Pi.fromBufferAttribute(t, l), Me.add(Pi)), s = Math.max(s,
 n.distanceToSquared(Me));
      }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
 this);
    }
  }
  computeTangents() {
    let t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    let n = e.position, s = e.normal, r = e.uv;
    this.hasAttribute("tangent") === false && this.setAttribute("tangent", new Ee(new Float32Array(4 * n.count), 4));
    let o = this.getAttribute("tangent"), a = [], c = [];
    for (let B = 0; B < n.count; B++) a[B] = new k(), c[B] = new k();
    let l = new k(), h = new k(), d = new k(), m = new ht(), g = new ht(), y = new ht(), S = new k(), p = new k();
    function u(B, A, w) {
      l.fromBufferAttribute(n, B), h.fromBufferAttribute(n, A), d.fromBufferAttribute(n, w), m.fromBufferAttribute(r, B), g.fromBufferAttribute(r,
 A), y.fromBufferAttribute(r, w), h.sub(l), d.sub(l), g.sub(m), y.sub(m);
      let _ = 1 / (g.x * y.y - y.x * g.y);
      isFinite(_) && (S.copy(h).multiplyScalar(y.y).addScaledVector(d, -g.y).multiplyScalar(_), p.copy(d).multiplyScalar(g.x).addScaledVector(h,
 -y.x).multiplyScalar(_), a[B].add(S), a[A].add(S), a[w].add(S), c[B].add(p), c[A].add(p), c[w].add(p));
    }
    let E = this.groups;
    E.length === 0 && (E = [{ start: 0, count: t.count }]);
    for (let B = 0, A = E.length; B < A; ++B) {
      let w = E[B], _ = w.start, x = w.count;
      for (let P = _, b = _ + x; P < b; P += 3) u(t.getX(P + 0), t.getX(P + 1), t.getX(P + 2));
    }
    let v = new k(), M = new k(), C = new k(), I = new k();
    function f(B) {
      C.fromBufferAttribute(s, B), I.copy(C);
      let A = a[B];
      v.copy(A), v.sub(C.multiplyScalar(C.dot(A))).normalize(), M.crossVectors(I, A);
      let _ = M.dot(c[B]) < 0 ? -1 : 1;
      o.setXYZW(B, v.x, v.y, v.z, _);
    }
    for (let B = 0, A = E.length; B < A; ++B) {
      let w = E[B], _ = w.start, x = w.count;
      for (let P = _, b = _ + x; P < b; P += 3) f(t.getX(P + 0)), f(t.getX(P + 1)), f(t.getX(P + 2));
    }
  }
  computeVertexNormals() {
    let t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0) n = new Ee(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else for (let m = 0, g = n.count; m < g; m++) n.setXYZ(m, 0, 0, 0);
      let s = new k(), r = new k(), o = new k(), a = new k(), c = new k(), l = new k(), h = new k(), d = new k();
      if (t) for (let m = 0, g = t.count; m < g; m += 3) {
        let y = t.getX(m + 0), S = t.getX(m + 1), p = t.getX(m + 2);
        s.fromBufferAttribute(e, y), r.fromBufferAttribute(e, S), o.fromBufferAttribute(e, p), h.subVectors(o, r), d.subVectors(s, r), h.cross(d),
 a.fromBufferAttribute(n, y), c.fromBufferAttribute(n, S), l.fromBufferAttribute(n, p), a.add(h), c.add(h), l.add(h), n.setXYZ(y, a.x, a.y, a.z),
 n.setXYZ(S, c.x, c.y, c.z), n.setXYZ(p, l.x, l.y, l.z);
      }
      else for (let m = 0, g = e.count; m < g; m += 3) s.fromBufferAttribute(e, m + 0), r.fromBufferAttribute(e, m + 1), o.fromBufferAttribute(e,
 m + 2), h.subVectors(o, r), d.subVectors(s, r), h.cross(d), n.setXYZ(m + 0, h.x, h.y, h.z), n.setXYZ(m + 1, h.x, h.y, h.z), n.setXYZ(m + 2,
 h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++) Me.fromBufferAttribute(t, e), Me.normalize(), t.setXYZ(e, Me.x, Me.y, Me.z);
  }
  toNonIndexed() {
    function t(a, c) {
      let l = a.array, h = a.itemSize, d = a.normalized, m = new l.constructor(c.length * h), g = 0, y = 0;
      for (let S = 0, p = c.length; S < p; S++) {
        a.isInterleavedBufferAttribute ? g = c[S] * a.data.stride + a.offset : g = c[S] * h;
        for (let u = 0; u < h; u++) m[y++] = l[g++];
      }
      return new Ee(m, h, d);
    }
    if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let e = new i10(), n = this.index.array, s = this.attributes;
    for (let a in s) {
      let c = s[a], l = t(c, n);
      e.setAttribute(a, l);
    }
    let r = this.morphAttributes;
    for (let a in r) {
      let c = [], l = r[a];
      for (let h = 0, d = l.length; h < d; h++) {
        let m = l[h], g = t(m, n);
        c.push(g);
      }
      e.morphAttributes[a] = c;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    let o = this.groups;
    for (let a = 0, c = o.length; a < c; a++) {
      let l = o[a];
      e.addGroup(l.start, l.count, l.materialIndex);
    }
    return e;
  }
  toJSON() {
    let t = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData),
 this.parameters !== void 0) {
      let c = this.parameters;
      for (let l in c) c[l] !== void 0 && (t[l] = c[l]);
      return t;
    }
    t.data = { attributes: {} };
    let e = this.index;
    e !== null && (t.data.index = { type: e.array.constructor.name, array: Array.prototype.slice.call(e.array) });
    let n = this.attributes;
    for (let c in n) {
      let l = n[c];
      t.data.attributes[c] = l.toJSON(t.data);
    }
    let s = {}, r = false;
    for (let c in this.morphAttributes) {
      let l = this.morphAttributes[c], h = [];
      for (let d = 0, m = l.length; d < m; d++) {
        let g = l[d];
        h.push(g.toJSON(t.data));
      }
      h.length > 0 && (s[c] = h, r = true);
    }
    r && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
    let o = this.groups;
    o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
    let a = this.boundingSphere;
    return a !== null && (t.data.boundingSphere = a.toJSON()), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    let e = {};
    this.name = t.name;
    let n = t.index;
    n !== null && this.setIndex(n.clone());
    let s = t.attributes;
    for (let l in s) {
      let h = s[l];
      this.setAttribute(l, h.clone(e));
    }
    let r = t.morphAttributes;
    for (let l in r) {
      let h = [], d = r[l];
      for (let m = 0, g = d.length; m < g; m++) h.push(d[m].clone(e));
      this.morphAttributes[l] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    let o = t.groups;
    for (let l = 0, h = o.length; l < h; l++) {
      let d = o[l];
      this.addGroup(d.start, d.count, d.materialIndex);
    }
    let a = t.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    let c = t.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count,
 this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, mc = new ce(), Jn = new Ss(), vr = new si(), gc = new k(), Mr = new k(), Sr = new k(), br = new k(), Xa = new k(), Tr = new k(), xc = new k(),
 Er = new k(), nt = class extends we {
  constructor(t = new be(), e = new fe()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0,
 this.count = 1, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({
}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      let s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          let a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    let n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, o = n.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    let a = this.morphTargetInfluences;
    if (r && a) {
      Tr.set(0, 0, 0);
      for (let c = 0, l = r.length; c < l; c++) {
        let h = a[c], d = r[c];
        h !== 0 && (Xa.fromBufferAttribute(d, t), o ? Tr.addScaledVector(Xa, h) : Tr.addScaledVector(Xa.sub(e), h));
      }
      e.add(Tr);
    }
    return e;
  }
  raycast(t, e) {
    let n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), vr.copy(n.boundingSphere), vr.applyMatrix4(r), Jn.copy(t.ray).recast(t.near),
 !(vr.containsPoint(Jn.origin) === false && (Jn.intersectSphere(vr, gc) === null || Jn.origin.distanceToSquared(gc) > (t.far - t.near) ** 2)) && (mc.copy(r).invert(),
 Jn.copy(t.ray).applyMatrix4(mc), !(n.boundingBox !== null && Jn.intersectsBox(n.boundingBox) === false) && this._computeIntersections(t, e,
 Jn)));
  }
  _computeIntersections(t, e, n) {
    let s, r = this.geometry, o = this.material, a = r.index, c = r.attributes.position, l = r.attributes.uv, h = r.attributes.uv1, d = r.attributes.normal,
 m = r.groups, g = r.drawRange;
    if (a !== null) if (Array.isArray(o)) for (let y = 0, S = m.length; y < S; y++) {
      let p = m[y], u = o[p.materialIndex], E = Math.max(p.start, g.start), v = Math.min(a.count, Math.min(p.start + p.count, g.start + g.count));
      for (let M = E, C = v; M < C; M += 3) {
        let I = a.getX(M), f = a.getX(M + 1), B = a.getX(M + 2);
        s = wr(this, u, t, n, l, h, d, I, f, B), s && (s.faceIndex = Math.floor(M / 3), s.face.materialIndex = p.materialIndex, e.push(s));
      }
    }
    else {
      let y = Math.max(0, g.start), S = Math.min(a.count, g.start + g.count);
      for (let p = y, u = S; p < u; p += 3) {
        let E = a.getX(p), v = a.getX(p + 1), M = a.getX(p + 2);
        s = wr(this, o, t, n, l, h, d, E, v, M), s && (s.faceIndex = Math.floor(p / 3), e.push(s));
      }
    }
    else if (c !== void 0) if (Array.isArray(o)) for (let y = 0, S = m.length; y < S; y++) {
      let p = m[y], u = o[p.materialIndex], E = Math.max(p.start, g.start), v = Math.min(c.count, Math.min(p.start + p.count, g.start + g.count));
      for (let M = E, C = v; M < C; M += 3) {
        let I = M, f = M + 1, B = M + 2;
        s = wr(this, u, t, n, l, h, d, I, f, B), s && (s.faceIndex = Math.floor(M / 3), s.face.materialIndex = p.materialIndex, e.push(s));
      }
    }
    else {
      let y = Math.max(0, g.start), S = Math.min(c.count, g.start + g.count);
      for (let p = y, u = S; p < u; p += 3) {
        let E = p, v = p + 1, M = p + 2;
        s = wr(this, o, t, n, l, h, d, E, v, M), s && (s.faceIndex = Math.floor(p / 3), e.push(s));
      }
    }
  }
};
function gu(i26, t, e, n, s, r, o, a) {
  let c;
  if (t.side === Ae ? c = n.intersectTriangle(o, r, s, true, a) : c = n.intersectTriangle(s, r, o, t.side === Sn, a), c === null) return null;
  Er.copy(a), Er.applyMatrix4(i26.matrixWorld);
  let l = e.ray.origin.distanceTo(Er);
  return l < e.near || l > e.far ? null : { distance: l, point: Er.clone(), object: i26 };
}
function wr(i26, t, e, n, s, r, o, a, c, l) {
  i26.getVertexPosition(a, Mr), i26.getVertexPosition(c, Sr), i26.getVertexPosition(l, br);
  let h = gu(i26, t, e, n, Mr, Sr, br, xc);
  if (h) {
    let d = new k();
    Fn.getBarycoord(xc, Mr, Sr, br, d), s && (h.uv = Fn.getInterpolatedAttribute(s, a, c, l, d, new ht())), r && (h.uv1 = Fn.getInterpolatedAttribute(r,
 a, c, l, d, new ht())), o && (h.normal = Fn.getInterpolatedAttribute(o, a, c, l, d, new k()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    let m = { a, b: c, c: l, normal: new k(), materialIndex: 0 };
    Fn.getNormal(Mr, Sr, br, m.normal), h.face = m, h.barycoord = d;
  }
  return h;
}
var hn = class i11 extends be {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: t, height: e, depth: n, widthSegments: s, heightSegments: r, depthSegments: o };
    let a = this;
    s = Math.floor(s), r = Math.floor(r), o = Math.floor(o);
    let c = [], l = [], h = [], d = [], m = 0, g = 0;
    y("z", "y", "x", -1, -1, n, e, t, o, r, 0), y("z", "y", "x", 1, -1, n, e, -t, o, r, 1), y("x", "z", "y", 1, 1, t, n, e, s, o, 2), y("x",
 "z", "y", 1, -1, t, n, -e, s, o, 3), y("x", "y", "z", 1, -1, t, e, n, s, r, 4), y("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(c),
 this.setAttribute("position", new re(l, 3)), this.setAttribute("normal", new re(h, 3)), this.setAttribute("uv", new re(d, 2));
    function y(S, p, u, E, v, M, C, I, f, B, A) {
      let w = M / f, _ = C / B, x = M / 2, P = C / 2, b = I / 2, F = f + 1, O = B + 1, D = 0, U = 0, X = new k();
      for (let Q = 0; Q < O; Q++) {
        let st = Q * _ - P;
        for (let Mt = 0; Mt < F; Mt++) {
          let bt = Mt * w - x;
          X[S] = bt * E, X[p] = st * v, X[u] = b, l.push(X.x, X.y, X.z), X[S] = 0, X[p] = 0, X[u] = I > 0 ? 1 : -1, h.push(X.x, X.y, X.z), d.push(Mt / f),
 d.push(1 - Q / B), D += 1;
        }
      }
      for (let Q = 0; Q < B; Q++) for (let st = 0; st < f; st++) {
        let Mt = m + st + F * Q, bt = m + st + F * (Q + 1), Tt = m + (st + 1) + F * (Q + 1), Rt = m + (st + 1) + F * Q;
        c.push(Mt, bt, Rt), c.push(bt, Tt, Rt), U += 6;
      }
      a.addGroup(g, U, A), g += U, m += D;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i11(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
};
function pi(i26) {
  let t = {};
  for (let e in i26) {
    t[e] = {};
    for (let n in i26[e]) {
      let s = i26[e][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),
 t[e][n] = null) : t[e][n] = s.clone() : Array.isArray(s) ? t[e][n] = s.slice() : t[e][n] = s;
    }
  }
  return t;
}
function Ie(i26) {
  let t = {};
  for (let e = 0; e < i26.length; e++) {
    let n = pi(i26[e]);
    for (let s in n) t[s] = n[s];
  }
  return t;
}
function xu(i26) {
  let t = [];
  for (let e = 0; e < i26.length; e++) t.push(i26[e].clone());
  return t;
}
function Rl(i26) {
  let t = i26.getRenderTarget();
  return t === null ? i26.outputColorSpace : t.isXRRenderTarget === true ? t.texture.colorSpace : Qt.workingColorSpace;
}
var An = { clone: pi, merge: Ie }, _u = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, yu = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, xe = class extends Tn {
  constructor(t) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = _u,
 this.fragmentShader = yu, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false,
 this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1,
 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = pi(t.uniforms), this.uniformsGroups = xu(t.uniformsGroups),
 this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog,
 this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (let s in this.uniforms) {
      let o = this.uniforms[s].value;
      o && o.isTexture ? e.uniforms[s] = { type: "t", value: o.toJSON(t).uuid } : o && o.isColor ? e.uniforms[s] = { type: "c", value: o.getHex() } : o && o.isVector2 ? e.uniforms[s] = {
 type: "v2", value: o.toArray() } : o && o.isVector3 ? e.uniforms[s] = { type: "v3", value: o.toArray() } : o && o.isVector4 ? e.uniforms[s] = {
 type: "v4", value: o.toArray() } : o && o.isMatrix3 ? e.uniforms[s] = { type: "m3", value: o.toArray() } : o && o.isMatrix4 ? e.uniforms[s] = {
 type: "m4", value: o.toArray() } : e.uniforms[s] = { value: o };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader,
 e.lights = this.lights, e.clipping = this.clipping;
    let n = {};
    for (let s in this.extensions) this.extensions[s] === true && (n[s] = true);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}, ws = class extends we {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new ce(), this.projectionMatrix = new ce(), this.projectionMatrixInverse = new ce(),
 this.coordinateSystem = en, this._reversedDepth = false;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse),
 this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, Un = new k(), _c = new ht(), yc = new ht(), Te = class extends ws {
  constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = s, this.focus = 10,
 this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect,
 this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  setFocalLength(t) {
    let e = 0.5 * this.getFilmHeight() / t;
    this.fov = kr * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let t = Math.tan(Ta * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return kr * 2 * Math.atan(Math.tan(Ta * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(t, e, n) {
    Un.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(Un.x, Un.y).multiplyScalar(-t / Un.z), Un.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
 n.set(Un.x, Un.y).multiplyScalar(-t / Un.z);
  }
  getViewSize(t, e) {
    return this.getViewBounds(t, _c, yc), e.subVectors(yc, _c);
  }
  setViewOffset(t, e, n, s, r, o) {
    this.aspect = t / e, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
 this.view.enabled = true, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r,
 this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = this.near, e = t * Math.tan(Ta * 0.5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -0.5 * s, o = this.view;
    if (this.view !== null && this.view.enabled) {
      let c = o.fullWidth, l = o.fullHeight;
      r += o.offsetX * s / c, e -= o.offsetY * n / l, s *= o.width / c, n *= o.height / l;
    }
    let a = this.filmOffset;
    a !== 0 && (r += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem,
 this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus,
 e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset,
 e;
  }
}, Ii = -90, Li = 1, Vr = class extends we {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let s = new Te(Ii, Li, t, e);
    s.layers = this.layers, this.add(s);
    let r = new Te(Ii, Li, t, e);
    r.layers = this.layers, this.add(r);
    let o = new Te(Ii, Li, t, e);
    o.layers = this.layers, this.add(o);
    let a = new Te(Ii, Li, t, e);
    a.layers = this.layers, this.add(a);
    let c = new Te(Ii, Li, t, e);
    c.layers = this.layers, this.add(c);
    let l = new Te(Ii, Li, t, e);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    let t = this.coordinateSystem, e = this.children.concat(), [n, s, r, o, a, c] = e;
    for (let l of e) this.remove(l);
    if (t === en) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), o.up.set(0,
 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (t === ys) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), o.up.set(0,
 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (let l of e) this.add(l), l.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    let [r, o, a, c, l, h] = this.children, d = t.getRenderTarget(), m = t.getActiveCubeFace(), g = t.getActiveMipmapLevel(), y = t.xr.enabled;
    t.xr.enabled = false;
    let S = n.texture.generateMipmaps;
    n.texture.generateMipmaps = false, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, o), t.setRenderTarget(n,
 2, s), t.render(e, a), t.setRenderTarget(n, 3, s), t.render(e, c), t.setRenderTarget(n, 4, s), t.render(e, l), n.texture.generateMipmaps = S,
 t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(d, m, g), t.xr.enabled = y, n.texture.needsPMREMUpdate = true;
  }
}, As = class extends Fe {
  constructor(t = [], e = di, n, s, r, o, a, c, l, h) {
    super(t, e, n, s, r, o, a, c, l, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}, Wr = class extends Pe {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = true;
    let n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new As(s), this._setTextureOptions(e), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter,
 this.texture.magFilter = e.magFilter;
    let n = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, s = new hn(5, 5, 5), r = new xe({ name: "CubemapFromEquirect", uniforms: pi(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader,
 side: Ae, blending: on });
    r.uniforms.tEquirect.value = e;
    let o = new nt(s, r), a = e.minFilter;
    return e.minFilter === Vn && (e.minFilter = nn), new Vr(1, 10, this).update(t, o), e.minFilter = a, o.geometry.dispose(), o.material.dispose(),
 this;
  }
  clear(t, e = true, n = true, s = true) {
    let r = t.getRenderTarget();
    for (let o = 0; o < 6; o++) t.setRenderTarget(this, o), t.clear(e, n, s);
    t.setRenderTarget(r);
  }
}, me = class extends we {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}, vu = { type: "move" }, Bi = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new me(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {
}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new me(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false,
 this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new k(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new k()),
 this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new me(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false,
 this._grip.linearVelocity = new k(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new k()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t),
 this;
  }
  connect(t) {
    if (t && t.hand) {
      let e = this._hand;
      if (e) for (let n of t.hand.values()) this._getHandJoint(e, n);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false),
 this._hand !== null && (this._hand.visible = false), this;
  }
  update(t, e, n) {
    let s = null, r = null, o = null, a = this._targetRay, c = this._grip, l = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (l && t.hand) {
        o = true;
        for (let S of t.hand.values()) {
          let p = e.getJointPose(S, n), u = this._getHandJoint(l, S);
          p !== null && (u.matrix.fromArray(p.transform.matrix), u.matrix.decompose(u.position, u.rotation, u.scale), u.matrixWorldNeedsUpdate = true,
 u.jointRadius = p.radius), u.visible = p !== null;
        }
        let h = l.joints["index-finger-tip"], d = l.joints["thumb-tip"], m = h.position.distanceTo(d.position), g = 0.02, y = 5e-3;
        l.inputState.pinching && m > g + y ? (l.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: t.handedness,
 target: this })) : !l.inputState.pinching && m <= g - y && (l.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: t.handedness,
 target: this }));
      } else c !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (c.matrix.fromArray(r.transform.matrix), c.matrix.decompose(c.position,
 c.rotation, c.scale), c.matrixWorldNeedsUpdate = true, r.linearVelocity ? (c.hasLinearVelocity = true, c.linearVelocity.copy(r.linearVelocity)) : c.hasLinearVelocity = false,
 r.angularVelocity ? (c.hasAngularVelocity = true, c.angularVelocity.copy(r.angularVelocity)) : c.hasAngularVelocity = false));
      a !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (a.matrix.fromArray(s.transform.matrix),
 a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = true, s.linearVelocity ? (a.hasLinearVelocity = true, a.linearVelocity.copy(s.linearVelocity)) : a.hasLinearVelocity = false,
 s.angularVelocity ? (a.hasAngularVelocity = true, a.angularVelocity.copy(s.angularVelocity)) : a.hasAngularVelocity = false, this.dispatchEvent(vu)));
    }
    return a !== null && (a.visible = s !== null), c !== null && (c.visible = r !== null), l !== null && (l.visible = o !== null), this;
  }
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      let n = new me();
      n.matrixAutoUpdate = false, n.visible = false, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}, Rs = class i12 {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = true, this.name = "", this.color = new Nt(t), this.density = e;
  }
  clone() {
    return new i12(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
};
var Oi = class extends we {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0,
 this.backgroundIntensity = 1, this.backgroundRotation = new rn(), this.environmentIntensity = 1, this.environmentRotation = new rn(), this.overrideMaterial = null,
 typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()),
 t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity,
 this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation),
 t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness),
 this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(),
 this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(),
 e;
  }
};
var Ya = new k(), Mu = new k(), Su = new qt(), cn = class {
  constructor(t = new k(1, 0, 0), e = 0) {
    this.isPlane = true, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, s) {
    return this.normal.set(t, e, n), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    let s = Ya.subVectors(n, e).cross(Mu.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    let t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    let n = t.delta(Ya), s = this.normal.dot(n);
    if (s === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    let r = -(t.start.dot(this.normal) + this.constant) / s;
    return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
  }
  intersectsLine(t) {
    let e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    let n = e || Su.getNormalMatrix(t), s = this.coplanarPoint(Ya).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, Kn = new si(), bu = new ht(0.5, 0.5), Ar = new k(), ki = class {
  constructor(t = new cn(), e = new cn(), n = new cn(), s = new cn(), r = new cn(), o = new cn()) {
    this.planes = [t, e, n, s, r, o];
  }
  set(t, e, n, s, r, o) {
    let a = this.planes;
    return a[0].copy(t), a[1].copy(e), a[2].copy(n), a[3].copy(s), a[4].copy(r), a[5].copy(o), this;
  }
  copy(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = en, n = false) {
    let s = this.planes, r = t.elements, o = r[0], a = r[1], c = r[2], l = r[3], h = r[4], d = r[5], m = r[6], g = r[7], y = r[8], S = r[9],
 p = r[10], u = r[11], E = r[12], v = r[13], M = r[14], C = r[15];
    if (s[0].setComponents(l - o, g - h, u - y, C - E).normalize(), s[1].setComponents(l + o, g + h, u + y, C + E).normalize(), s[2].setComponents(l + a,
 g + d, u + S, C + v).normalize(), s[3].setComponents(l - a, g - d, u - S, C - v).normalize(), n) s[4].setComponents(c, m, p, M).normalize(),
 s[5].setComponents(l - c, g - m, u - p, C - M).normalize();
    else if (s[4].setComponents(l - c, g - m, u - p, C - M).normalize(), e === en) s[5].setComponents(l + c, g + m, u + p, C + M).normalize();
    else if (e === ys) s[5].setComponents(c, m, p, M).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      let e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(Kn);
  }
  intersectsSprite(t) {
    Kn.center.set(0, 0, 0);
    let e = bu.distanceTo(t.center);
    return Kn.radius = 0.7071067811865476 + e, Kn.applyMatrix4(t.matrixWorld), this.intersectsSphere(Kn);
  }
  intersectsSphere(t) {
    let e = this.planes, n = t.center, s = -t.radius;
    for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(n) < s) return false;
    return true;
  }
  intersectsBox(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) {
      let s = e[n];
      if (Ar.x = s.normal.x > 0 ? t.max.x : t.min.x, Ar.y = s.normal.y > 0 ? t.max.y : t.min.y, Ar.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(Ar) < 0) return false;
    }
    return true;
  }
  containsPoint(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var zi = class extends Tn {
  constructor(t) {
    super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new Nt(16777215), this.map = null, this.alphaMap = null,
 this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation,
 this.fog = t.fog, this;
  }
}, vc = new ce(), il = new Ss(), Rr = new si(), Cr = new k(), Cs = class extends we {
  constructor(t = new be(), e = new zi()) {
    super(), this.isPoints = true, this.type = "Points", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0,
 this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    let n = this.geometry, s = this.matrixWorld, r = t.params.Points.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Rr.copy(n.boundingSphere), Rr.applyMatrix4(s), Rr.radius += r, t.ray.intersectsSphere(Rr) === false) return;
    vc.copy(s).invert(), il.copy(t.ray).applyMatrix4(vc);
    let a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = a * a, l = n.index, d = n.attributes.position;
    if (l !== null) {
      let m = Math.max(0, o.start), g = Math.min(l.count, o.start + o.count);
      for (let y = m, S = g; y < S; y++) {
        let p = l.getX(y);
        Cr.fromBufferAttribute(d, p), Mc(Cr, p, c, s, t, e, this);
      }
    } else {
      let m = Math.max(0, o.start), g = Math.min(d.count, o.start + o.count);
      for (let y = m, S = g; y < S; y++) Cr.fromBufferAttribute(d, y), Mc(Cr, y, c, s, t, e, this);
    }
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      let s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          let a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
};
function Mc(i26, t, e, n, s, r, o) {
  let a = il.distanceSqToPoint(i26);
  if (a < e) {
    let c = new k();
    il.closestPointToPoint(i26, c), c.applyMatrix4(n);
    let l = s.ray.origin.distanceTo(c);
    if (l < s.near || l > s.far) return;
    r.push({ distance: l, distanceToRay: Math.sqrt(a), point: c, index: t, face: null, faceIndex: null, barycoord: null, object: o });
  }
}
var ri = class extends Fe {
  constructor(t, e, n, s, r, o, a, c, l) {
    super(t, e, n, s, r, o, a, c, l), this.isCanvasTexture = true, this.needsUpdate = true;
  }
}, Ps = class extends Fe {
  constructor(t, e, n = Wn, s, r, o, a = Ze, c = Ze, l, h = Ui, d = 1) {
    if (h !== Ui && h !== $i) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    let m = { width: t, height: e, depth: d };
    super(m, s, r, o, a, c, h, n, l), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.source = new Ni(Object.assign({}, t.image)), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}, Is = class extends Fe {
  constructor(t = null) {
    super(), this.sourceTexture = t, this.isExternalTexture = true;
  }
  copy(t) {
    return super.copy(t), this.sourceTexture = t.sourceTexture, this;
  }
};
var Hi = class i13 extends be {
  constructor(t = 1, e = 32, n = 0, s = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = { radius: t, segments: e, thetaStart: n, thetaLength: s }, e = Math.max(3, e);
    let r = [], o = [], a = [], c = [], l = new k(), h = new ht();
    o.push(0, 0, 0), a.push(0, 0, 1), c.push(0.5, 0.5);
    for (let d = 0, m = 3; d <= e; d++, m += 3) {
      let g = n + d / e * s;
      l.x = t * Math.cos(g), l.y = t * Math.sin(g), o.push(l.x, l.y, l.z), a.push(0, 0, 1), h.x = (o[m] / t + 1) / 2, h.y = (o[m + 1] / t + 1) / 2,
 c.push(h.x, h.y);
    }
    for (let d = 1; d <= e; d++) r.push(d, d + 1, 0);
    this.setIndex(r), this.setAttribute("position", new re(o, 3)), this.setAttribute("normal", new re(a, 3)), this.setAttribute("uv", new re(c,
 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i13(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}, un = class i14 extends be {
  constructor(t = 1, e = 1, n = 1, s = 32, r = 1, o = false, a = 0, c = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: t, radiusBottom: e, height: n, radialSegments: s, heightSegments: r,
 openEnded: o, thetaStart: a, thetaLength: c };
    let l = this;
    s = Math.floor(s), r = Math.floor(r);
    let h = [], d = [], m = [], g = [], y = 0, S = [], p = n / 2, u = 0;
    E(), o === false && (t > 0 && v(true), e > 0 && v(false)), this.setIndex(h), this.setAttribute("position", new re(d, 3)), this.setAttribute("normal",
 new re(m, 3)), this.setAttribute("uv", new re(g, 2));
    function E() {
      let M = new k(), C = new k(), I = 0, f = (e - t) / n;
      for (let B = 0; B <= r; B++) {
        let A = [], w = B / r, _ = w * (e - t) + t;
        for (let x = 0; x <= s; x++) {
          let P = x / s, b = P * c + a, F = Math.sin(b), O = Math.cos(b);
          C.x = _ * F, C.y = -w * n + p, C.z = _ * O, d.push(C.x, C.y, C.z), M.set(F, f, O).normalize(), m.push(M.x, M.y, M.z), g.push(P, 1 - w),
 A.push(y++);
        }
        S.push(A);
      }
      for (let B = 0; B < s; B++) for (let A = 0; A < r; A++) {
        let w = S[A][B], _ = S[A + 1][B], x = S[A + 1][B + 1], P = S[A][B + 1];
        (t > 0 || A !== 0) && (h.push(w, _, P), I += 3), (e > 0 || A !== r - 1) && (h.push(_, x, P), I += 3);
      }
      l.addGroup(u, I, 0), u += I;
    }
    function v(M) {
      let C = y, I = new ht(), f = new k(), B = 0, A = M === true ? t : e, w = M === true ? 1 : -1;
      for (let x = 1; x <= s; x++) d.push(0, p * w, 0), m.push(0, w, 0), g.push(0.5, 0.5), y++;
      let _ = y;
      for (let x = 0; x <= s; x++) {
        let b = x / s * c + a, F = Math.cos(b), O = Math.sin(b);
        f.x = A * O, f.y = p * w, f.z = A * F, d.push(f.x, f.y, f.z), m.push(0, w, 0), I.x = F * 0.5 + 0.5, I.y = O * 0.5 * w + 0.5, g.push(I.x,
 I.y), y++;
      }
      for (let x = 0; x < s; x++) {
        let P = C + x, b = _ + x;
        M === true ? h.push(b, b + 1, P) : h.push(b + 1, b, P), B += 3;
      }
      l.addGroup(u, B, M === true ? 1 : 2), u += B;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i14(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}, kn = class i15 extends un {
  constructor(t = 1, e = 1, n = 32, s = 1, r = false, o = 0, a = Math.PI * 2) {
    super(0, t, e, n, s, r, o, a), this.type = "ConeGeometry", this.parameters = { radius: t, height: e, radialSegments: n, heightSegments: s,
 openEnded: r, thetaStart: o, thetaLength: a };
  }
  static fromJSON(t) {
    return new i15(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}, Ls = class i16 extends be {
  constructor(t = [], e = [], n = 1, s = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: t, indices: e, radius: n, detail: s };
    let r = [], o = [];
    a(s), l(n), h(), this.setAttribute("position", new re(r, 3)), this.setAttribute("normal", new re(r.slice(), 3)), this.setAttribute("uv",
 new re(o, 2)), s === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function a(E) {
      let v = new k(), M = new k(), C = new k();
      for (let I = 0; I < e.length; I += 3) g(e[I + 0], v), g(e[I + 1], M), g(e[I + 2], C), c(v, M, C, E);
    }
    function c(E, v, M, C) {
      let I = C + 1, f = [];
      for (let B = 0; B <= I; B++) {
        f[B] = [];
        let A = E.clone().lerp(M, B / I), w = v.clone().lerp(M, B / I), _ = I - B;
        for (let x = 0; x <= _; x++) x === 0 && B === I ? f[B][x] = A : f[B][x] = A.clone().lerp(w, x / _);
      }
      for (let B = 0; B < I; B++) for (let A = 0; A < 2 * (I - B) - 1; A++) {
        let w = Math.floor(A / 2);
        A % 2 === 0 ? (m(f[B][w + 1]), m(f[B + 1][w]), m(f[B][w])) : (m(f[B][w + 1]), m(f[B + 1][w + 1]), m(f[B + 1][w]));
      }
    }
    function l(E) {
      let v = new k();
      for (let M = 0; M < r.length; M += 3) v.x = r[M + 0], v.y = r[M + 1], v.z = r[M + 2], v.normalize().multiplyScalar(E), r[M + 0] = v.x,
 r[M + 1] = v.y, r[M + 2] = v.z;
    }
    function h() {
      let E = new k();
      for (let v = 0; v < r.length; v += 3) {
        E.x = r[v + 0], E.y = r[v + 1], E.z = r[v + 2];
        let M = p(E) / 2 / Math.PI + 0.5, C = u(E) / Math.PI + 0.5;
        o.push(M, 1 - C);
      }
      y(), d();
    }
    function d() {
      for (let E = 0; E < o.length; E += 6) {
        let v = o[E + 0], M = o[E + 2], C = o[E + 4], I = Math.max(v, M, C), f = Math.min(v, M, C);
        I > 0.9 && f < 0.1 && (v < 0.2 && (o[E + 0] += 1), M < 0.2 && (o[E + 2] += 1), C < 0.2 && (o[E + 4] += 1));
      }
    }
    function m(E) {
      r.push(E.x, E.y, E.z);
    }
    function g(E, v) {
      let M = E * 3;
      v.x = t[M + 0], v.y = t[M + 1], v.z = t[M + 2];
    }
    function y() {
      let E = new k(), v = new k(), M = new k(), C = new k(), I = new ht(), f = new ht(), B = new ht();
      for (let A = 0, w = 0; A < r.length; A += 9, w += 6) {
        E.set(r[A + 0], r[A + 1], r[A + 2]), v.set(r[A + 3], r[A + 4], r[A + 5]), M.set(r[A + 6], r[A + 7], r[A + 8]), I.set(o[w + 0], o[w + 1]),
 f.set(o[w + 2], o[w + 3]), B.set(o[w + 4], o[w + 5]), C.copy(E).add(v).add(M).divideScalar(3);
        let _ = p(C);
        S(I, w + 0, E, _), S(f, w + 2, v, _), S(B, w + 4, M, _);
      }
    }
    function S(E, v, M, C) {
      C < 0 && E.x === 1 && (o[v] = E.x - 1), M.x === 0 && M.z === 0 && (o[v] = C / 2 / Math.PI + 0.5);
    }
    function p(E) {
      return Math.atan2(E.z, -E.x);
    }
    function u(E) {
      return Math.atan2(-E.y, Math.sqrt(E.x * E.x + E.z * E.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i16(t.vertices, t.indices, t.radius, t.details);
  }
}, Ds = class i17 extends Ls {
  constructor(t = 1, e = 0) {
    let n = (1 + Math.sqrt(5)) / 2, s = 1 / n, r = [-1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -s,
 -n, 0, -s, n, 0, s, -n, 0, s, n, -s, -n, 0, -s, n, 0, s, -n, 0, s, n, 0, -n, 0, -s, n, 0, -s, -n, 0, s, n, 0, s], o = [3, 11, 7, 3, 7, 15, 3,
 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2,
 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19,
 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9];
    super(r, o, t, e), this.type = "DodecahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new i17(t.radius, t.detail);
  }
};
var He = class {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = false, this.cacheArcLengths = null;
  }
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.");
  }
  getPointAt(t, e) {
    let n = this.getUtoTmapping(t);
    return this.getPoint(n, e);
  }
  getPoints(t = 5) {
    let e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
    return e;
  }
  getSpacedPoints(t = 5) {
    let e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPointAt(n / t));
    return e;
  }
  getLength() {
    let t = this.getLengths();
    return t[t.length - 1];
  }
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = false;
    let e = [], n, s = this.getPoint(0), r = 0;
    e.push(0);
    for (let o = 1; o <= t; o++) n = this.getPoint(o / t), r += n.distanceTo(s), e.push(r), s = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(t, e = null) {
    let n = this.getLengths(), s = 0, r = n.length, o;
    e ? o = e : o = t * n[r - 1];
    let a = 0, c = r - 1, l;
    for (; a <= c; ) if (s = Math.floor(a + (c - a) / 2), l = n[s] - o, l < 0) a = s + 1;
    else if (l > 0) c = s - 1;
    else {
      c = s;
      break;
    }
    if (s = c, n[s] === o) return s / (r - 1);
    let h = n[s], m = n[s + 1] - h, g = (o - h) / m;
    return (s + g) / (r - 1);
  }
  getTangent(t, e) {
    let s = t - 1e-4, r = t + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    let o = this.getPoint(s), a = this.getPoint(r), c = e || (o.isVector2 ? new ht() : new k());
    return c.copy(a).sub(o).normalize(), c;
  }
  getTangentAt(t, e) {
    let n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e = false) {
    let n = new k(), s = [], r = [], o = [], a = new k(), c = new ce();
    for (let g = 0; g <= t; g++) {
      let y = g / t;
      s[g] = this.getTangentAt(y, new k());
    }
    r[0] = new k(), o[0] = new k();
    let l = Number.MAX_VALUE, h = Math.abs(s[0].x), d = Math.abs(s[0].y), m = Math.abs(s[0].z);
    h <= l && (l = h, n.set(1, 0, 0)), d <= l && (l = d, n.set(0, 1, 0)), m <= l && n.set(0, 0, 1), a.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0],
 a), o[0].crossVectors(s[0], r[0]);
    for (let g = 1; g <= t; g++) {
      if (r[g] = r[g - 1].clone(), o[g] = o[g - 1].clone(), a.crossVectors(s[g - 1], s[g]), a.length() > Number.EPSILON) {
        a.normalize();
        let y = Math.acos(Jt(s[g - 1].dot(s[g]), -1, 1));
        r[g].applyMatrix4(c.makeRotationAxis(a, y));
      }
      o[g].crossVectors(s[g], r[g]);
    }
    if (e === true) {
      let g = Math.acos(Jt(r[0].dot(r[t]), -1, 1));
      g /= t, s[0].dot(a.crossVectors(r[0], r[t])) > 0 && (g = -g);
      for (let y = 1; y <= t; y++) r[y].applyMatrix4(c.makeRotationAxis(s[y], g * y)), o[y].crossVectors(s[y], r[y]);
    }
    return { tangents: s, normals: r, binormals: o };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
  toJSON() {
    let t = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
}, Gi = class extends He {
  constructor(t = 0, e = 0, n = 1, s = 1, r = 0, o = Math.PI * 2, a = false, c = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = s, this.aStartAngle = r,
 this.aEndAngle = o, this.aClockwise = a, this.aRotation = c;
  }
  getPoint(t, e = new ht()) {
    let n = e, s = Math.PI * 2, r = this.aEndAngle - this.aStartAngle, o = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (o ? r = 0 : r = s), this.aClockwise === true && !o && (r === s ? r = -s : r = r - s);
    let a = this.aStartAngle + t * r, c = this.aX + this.xRadius * Math.cos(a), l = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      let h = Math.cos(this.aRotation), d = Math.sin(this.aRotation), m = c - this.aX, g = l - this.aY;
      c = m * h - g * d + this.aX, l = m * d + g * h + this.aY;
    }
    return n.set(c, l);
  }
  copy(t) {
    return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle,
 this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle,
 t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle,
 this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
}, Xr = class extends Gi {
  constructor(t, e, n, s, r, o) {
    super(t, e, n, n, s, r, o), this.isArcCurve = true, this.type = "ArcCurve";
  }
};
function Cl() {
  let i26 = 0, t = 0, e = 0, n = 0;
  function s(r, o, a, c) {
    i26 = r, t = a, e = -3 * r + 3 * o - 2 * a - c, n = 2 * r - 2 * o + a + c;
  }
  return { initCatmullRom: function(r, o, a, c, l) {
    s(o, a, l * (a - r), l * (c - o));
  }, initNonuniformCatmullRom: function(r, o, a, c, l, h, d) {
    let m = (o - r) / l - (a - r) / (l + h) + (a - o) / h, g = (a - o) / h - (c - o) / (h + d) + (c - a) / d;
    m *= h, g *= h, s(o, a, m, g);
  }, calc: function(r) {
    let o = r * r, a = o * r;
    return i26 + t * r + e * o + n * a;
  } };
}
var Pr = new k(), qa = new Cl(), Za = new Cl(), $a = new Cl(), Yr = class extends He {
  constructor(t = [], e = false, n = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = s;
  }
  getPoint(t, e = new k()) {
    let n = e, s = this.points, r = s.length, o = (r - (this.closed ? 0 : 1)) * t, a = Math.floor(o), c = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / r) + 1) * r : c === 0 && a === r - 1 && (a = r - 2, c = 1);
    let l, h;
    this.closed || a > 0 ? l = s[(a - 1) % r] : (Pr.subVectors(s[0], s[1]).add(s[0]), l = Pr);
    let d = s[a % r], m = s[(a + 1) % r];
    if (this.closed || a + 2 < r ? h = s[(a + 2) % r] : (Pr.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = Pr), this.curveType === "centripetal" || this.curveType === "chordal") {

      let g = this.curveType === "chordal" ? 0.5 : 0.25, y = Math.pow(l.distanceToSquared(d), g), S = Math.pow(d.distanceToSquared(m), g), p = Math.pow(m.distanceToSquared(h),
 g);
      S < 1e-4 && (S = 1), y < 1e-4 && (y = S), p < 1e-4 && (p = S), qa.initNonuniformCatmullRom(l.x, d.x, m.x, h.x, y, S, p), Za.initNonuniformCatmullRom(l.y,
 d.y, m.y, h.y, y, S, p), $a.initNonuniformCatmullRom(l.z, d.z, m.z, h.z, y, S, p);
    } else this.curveType === "catmullrom" && (qa.initCatmullRom(l.x, d.x, m.x, h.x, this.tension), Za.initCatmullRom(l.y, d.y, m.y, h.y, this.tension),
 $a.initCatmullRom(l.z, d.z, m.z, h.z, this.tension));
    return n.set(qa.calc(c), Za.calc(c), $a.calc(c)), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let s = t.points[e];
      this.points.push(s.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    let t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      let s = this.points[e];
      t.points.push(s.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let s = t.points[e];
      this.points.push(new k().fromArray(s));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
};
function Sc(i26, t, e, n, s) {
  let r = (n - t) * 0.5, o = (s - e) * 0.5, a = i26 * i26, c = i26 * a;
  return (2 * e - 2 * n + r + o) * c + (-3 * e + 3 * n - 2 * r - o) * a + r * i26 + e;
}
function Tu(i26, t) {
  let e = 1 - i26;
  return e * e * t;
}
function Eu(i26, t) {
  return 2 * (1 - i26) * i26 * t;
}
function wu(i26, t) {
  return i26 * i26 * t;
}
function ms(i26, t, e, n) {
  return Tu(i26, t) + Eu(i26, e) + wu(i26, n);
}
function Au(i26, t) {
  let e = 1 - i26;
  return e * e * e * t;
}
function Ru(i26, t) {
  let e = 1 - i26;
  return 3 * e * e * i26 * t;
}
function Cu(i26, t) {
  return 3 * (1 - i26) * i26 * i26 * t;
}
function Pu(i26, t) {
  return i26 * i26 * i26 * t;
}
function gs(i26, t, e, n, s) {
  return Au(i26, t) + Ru(i26, e) + Cu(i26, n) + Pu(i26, s);
}
var Us = class extends He {
  constructor(t = new ht(), e = new ht(), n = new ht(), s = new ht()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new ht()) {
    let n = e, s = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(gs(t, s.x, r.x, o.x, a.x), gs(t, s.y, r.y, o.y, a.y)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}, qr = class extends He {
  constructor(t = new k(), e = new k(), n = new k(), s = new k()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new k()) {
    let n = e, s = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(gs(t, s.x, r.x, o.x, a.x), gs(t, s.y, r.y, o.y, a.y), gs(t, s.z, r.z, o.z, a.z)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}, Fs = class extends He {
  constructor(t = new ht(), e = new ht()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new ht()) {
    let n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new ht()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}, Zr = class extends He {
  constructor(t = new k(), e = new k()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new k()) {
    let n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new k()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}, Ns = class extends He {
  constructor(t = new ht(), e = new ht(), n = new ht()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new ht()) {
    let n = e, s = this.v0, r = this.v1, o = this.v2;
    return n.set(ms(t, s.x, r.x, o.x), ms(t, s.y, r.y, o.y)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}, $r = class extends He {
  constructor(t = new k(), e = new k(), n = new k()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new k()) {
    let n = e, s = this.v0, r = this.v1, o = this.v2;
    return n.set(ms(t, s.x, r.x, o.x), ms(t, s.y, r.y, o.y), ms(t, s.z, r.z, o.z)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}, Bs = class extends He {
  constructor(t = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new ht()) {
    let n = e, s = this.points, r = (s.length - 1) * t, o = Math.floor(r), a = r - o, c = s[o === 0 ? o : o - 1], l = s[o], h = s[o > s.length - 2 ? s.length - 1 : o + 1],
 d = s[o > s.length - 3 ? s.length - 1 : o + 2];
    return n.set(Sc(a, c.x, l.x, h.x, d.x), Sc(a, c.y, l.y, h.y, d.y)), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let s = t.points[e];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    let t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      let s = this.points[e];
      t.points.push(s.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let s = t.points[e];
      this.points.push(new ht().fromArray(s));
    }
    return this;
  }
}, sl = Object.freeze({ __proto__: null, ArcCurve: Xr, CatmullRomCurve3: Yr, CubicBezierCurve: Us, CubicBezierCurve3: qr, EllipseCurve: Gi, LineCurve: Fs,
 LineCurve3: Zr, QuadraticBezierCurve: Ns, QuadraticBezierCurve3: $r, SplineCurve: Bs }), Jr = class extends He {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = false;
  }
  add(t) {
    this.curves.push(t);
  }
  closePath() {
    let t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1);
    if (!t.equals(e)) {
      let n = t.isVector2 === true ? "LineCurve" : "LineCurve3";
      this.curves.push(new sl[n](e, t));
    }
    return this;
  }
  getPoint(t, e) {
    let n = t * this.getLength(), s = this.getCurveLengths(), r = 0;
    for (; r < s.length; ) {
      if (s[r] >= n) {
        let o = s[r] - n, a = this.curves[r], c = a.getLength(), l = c === 0 ? 0 : 1 - o / c;
        return a.getPointAt(l, e);
      }
      r++;
    }
    return null;
  }
  getLength() {
    let t = this.getCurveLengths();
    return t[t.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
    let t = [], e = 0;
    for (let n = 0, s = this.curves.length; n < s; n++) e += this.curves[n].getLength(), t.push(e);
    return this.cacheLengths = t, t;
  }
  getSpacedPoints(t = 40) {
    let e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
    return this.autoClose && e.push(e[0]), e;
  }
  getPoints(t = 12) {
    let e = [], n;
    for (let s = 0, r = this.curves; s < r.length; s++) {
      let o = r[s], a = o.isEllipseCurve ? t * 2 : o.isLineCurve || o.isLineCurve3 ? 1 : o.isSplineCurve ? t * o.points.length : t, c = o.getPoints(a);
      for (let l = 0; l < c.length; l++) {
        let h = c[l];
        n && n.equals(h) || (e.push(h), n = h);
      }
    }
    return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e;
  }
  copy(t) {
    super.copy(t), this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      let s = t.curves[e];
      this.curves.push(s.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    let t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, n = this.curves.length; e < n; e++) {
      let s = this.curves[e];
      t.curves.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      let s = t.curves[e];
      this.curves.push(new sl[s.type]().fromJSON(s));
    }
    return this;
  }
}, Os = class extends Jr {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new ht(), t && this.setFromPoints(t);
  }
  setFromPoints(t) {
    this.moveTo(t[0].x, t[0].y);
    for (let e = 1, n = t.length; e < n; e++) this.lineTo(t[e].x, t[e].y);
    return this;
  }
  moveTo(t, e) {
    return this.currentPoint.set(t, e), this;
  }
  lineTo(t, e) {
    let n = new Fs(this.currentPoint.clone(), new ht(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, s) {
    let r = new Ns(this.currentPoint.clone(), new ht(t, e), new ht(n, s));
    return this.curves.push(r), this.currentPoint.set(n, s), this;
  }
  bezierCurveTo(t, e, n, s, r, o) {
    let a = new Us(this.currentPoint.clone(), new ht(t, e), new ht(n, s), new ht(r, o));
    return this.curves.push(a), this.currentPoint.set(r, o), this;
  }
  splineThru(t) {
    let e = [this.currentPoint.clone()].concat(t), n = new Bs(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, s, r, o) {
    let a = this.currentPoint.x, c = this.currentPoint.y;
    return this.absarc(t + a, e + c, n, s, r, o), this;
  }
  absarc(t, e, n, s, r, o) {
    return this.absellipse(t, e, n, n, s, r, o), this;
  }
  ellipse(t, e, n, s, r, o, a, c) {
    let l = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + l, e + h, n, s, r, o, a, c), this;
  }
  absellipse(t, e, n, s, r, o, a, c) {
    let l = new Gi(t, e, n, s, r, o, a, c);
    if (this.curves.length > 0) {
      let d = l.getPoint(0);
      d.equals(this.currentPoint) || this.lineTo(d.x, d.y);
    }
    this.curves.push(l);
    let h = l.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(t) {
    return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.currentPoint = this.currentPoint.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
  }
}, oi = class extends Os {
  constructor(t) {
    super(t), this.uuid = Ji(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(t) {
    let e = [];
    for (let n = 0, s = this.holes.length; n < s; n++) e[n] = this.holes[n].getPoints(t);
    return e;
  }
  extractPoints(t) {
    return { shape: this.getPoints(t), holes: this.getPointsHoles(t) };
  }
  copy(t) {
    super.copy(t), this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      let s = t.holes[e];
      this.holes.push(s.clone());
    }
    return this;
  }
  toJSON() {
    let t = super.toJSON();
    t.uuid = this.uuid, t.holes = [];
    for (let e = 0, n = this.holes.length; e < n; e++) {
      let s = this.holes[e];
      t.holes.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      let s = t.holes[e];
      this.holes.push(new Os().fromJSON(s));
    }
    return this;
  }
};
function Iu(i26, t, e = 2) {
  let n = t && t.length, s = n ? t[0] * e : i26.length, r = uh(i26, 0, s, e, true), o = [];
  if (!r || r.next === r.prev) return o;
  let a, c, l;
  if (n && (r = Nu(i26, t, r, e)), i26.length > 80 * e) {
    a = 1 / 0, c = 1 / 0;
    let h = -1 / 0, d = -1 / 0;
    for (let m = e; m < s; m += e) {
      let g = i26[m], y = i26[m + 1];
      g < a && (a = g), y < c && (c = y), g > h && (h = g), y > d && (d = y);
    }
    l = Math.max(h - a, d - c), l = l !== 0 ? 32767 / l : 0;
  }
  return ks(r, o, e, a, c, l, 0), o;
}
function uh(i26, t, e, n, s) {
  let r;
  if (s === qu(i26, t, e, n) > 0) for (let o = t; o < e; o += n) r = bc(o / n | 0, i26[o], i26[o + 1], r);
  else for (let o = e - n; o >= t; o -= n) r = bc(o / n | 0, i26[o], i26[o + 1], r);
  return r && Vi(r, r.next) && (Hs(r), r = r.next), r;
}
function ai(i26, t) {
  if (!i26) return i26;
  t || (t = i26);
  let e = i26, n;
  do
    if (n = false, !e.steiner && (Vi(e, e.next) || de(e.prev, e, e.next) === 0)) {
      if (Hs(e), e = t = e.prev, e === e.next) break;
      n = true;
    } else e = e.next;
  while (n || e !== t);
  return t;
}
function ks(i26, t, e, n, s, r, o) {
  if (!i26) return;
  !o && r && Hu(i26, n, s, r);
  let a = i26;
  for (; i26.prev !== i26.next; ) {
    let c = i26.prev, l = i26.next;
    if (r ? Du(i26, n, s, r) : Lu(i26)) {
      t.push(c.i, i26.i, l.i), Hs(i26), i26 = l.next, a = l.next;
      continue;
    }
    if (i26 = l, i26 === a) {
      o ? o === 1 ? (i26 = Uu(ai(i26), t), ks(i26, t, e, n, s, r, 2)) : o === 2 && Fu(i26, t, e, n, s, r) : ks(ai(i26), t, e, n, s, r, 1);
      break;
    }
  }
}
function Lu(i26) {
  let t = i26.prev, e = i26, n = i26.next;
  if (de(t, e, n) >= 0) return false;
  let s = t.x, r = e.x, o = n.x, a = t.y, c = e.y, l = n.y, h = Math.min(s, r, o), d = Math.min(a, c, l), m = Math.max(s, r, o), g = Math.max(a,
 c, l), y = n.next;
  for (; y !== t; ) {
    if (y.x >= h && y.x <= m && y.y >= d && y.y <= g && ps(s, a, r, c, o, l, y.x, y.y) && de(y.prev, y, y.next) >= 0) return false;
    y = y.next;
  }
  return true;
}
function Du(i26, t, e, n) {
  let s = i26.prev, r = i26, o = i26.next;
  if (de(s, r, o) >= 0) return false;
  let a = s.x, c = r.x, l = o.x, h = s.y, d = r.y, m = o.y, g = Math.min(a, c, l), y = Math.min(h, d, m), S = Math.max(a, c, l), p = Math.max(h,
 d, m), u = rl(g, y, t, e, n), E = rl(S, p, t, e, n), v = i26.prevZ, M = i26.nextZ;
  for (; v && v.z >= u && M && M.z <= E; ) {
    if (v.x >= g && v.x <= S && v.y >= y && v.y <= p && v !== s && v !== o && ps(a, h, c, d, l, m, v.x, v.y) && de(v.prev, v, v.next) >= 0 || (v = v.prevZ,
 M.x >= g && M.x <= S && M.y >= y && M.y <= p && M !== s && M !== o && ps(a, h, c, d, l, m, M.x, M.y) && de(M.prev, M, M.next) >= 0)) return false;
    M = M.nextZ;
  }
  for (; v && v.z >= u; ) {
    if (v.x >= g && v.x <= S && v.y >= y && v.y <= p && v !== s && v !== o && ps(a, h, c, d, l, m, v.x, v.y) && de(v.prev, v, v.next) >= 0) return false;
    v = v.prevZ;
  }
  for (; M && M.z <= E; ) {
    if (M.x >= g && M.x <= S && M.y >= y && M.y <= p && M !== s && M !== o && ps(a, h, c, d, l, m, M.x, M.y) && de(M.prev, M, M.next) >= 0) return false;
    M = M.nextZ;
  }
  return true;
}
function Uu(i26, t) {
  let e = i26;
  do {
    let n = e.prev, s = e.next.next;
    !Vi(n, s) && fh(n, e, e.next, s) && zs(n, s) && zs(s, n) && (t.push(n.i, e.i, s.i), Hs(e), Hs(e.next), e = i26 = s), e = e.next;
  } while (e !== i26);
  return ai(e);
}
function Fu(i26, t, e, n, s, r) {
  let o = i26;
  do {
    let a = o.next.next;
    for (; a !== o.prev; ) {
      if (o.i !== a.i && Wu(o, a)) {
        let c = ph(o, a);
        o = ai(o, o.next), c = ai(c, c.next), ks(o, t, e, n, s, r, 0), ks(c, t, e, n, s, r, 0);
        return;
      }
      a = a.next;
    }
    o = o.next;
  } while (o !== i26);
}
function Nu(i26, t, e, n) {
  let s = [];
  for (let r = 0, o = t.length; r < o; r++) {
    let a = t[r] * n, c = r < o - 1 ? t[r + 1] * n : i26.length, l = uh(i26, a, c, n, false);
    l === l.next && (l.steiner = true), s.push(Vu(l));
  }
  s.sort(Bu);
  for (let r = 0; r < s.length; r++) e = Ou(s[r], e);
  return e;
}
function Bu(i26, t) {
  let e = i26.x - t.x;
  if (e === 0 && (e = i26.y - t.y, e === 0)) {
    let n = (i26.next.y - i26.y) / (i26.next.x - i26.x), s = (t.next.y - t.y) / (t.next.x - t.x);
    e = n - s;
  }
  return e;
}
function Ou(i26, t) {
  let e = ku(i26, t);
  if (!e) return t;
  let n = ph(e, i26);
  return ai(n, n.next), ai(e, e.next);
}
function ku(i26, t) {
  let e = t, n = i26.x, s = i26.y, r = -1 / 0, o;
  if (Vi(i26, e)) return e;
  do {
    if (Vi(i26, e.next)) return e.next;
    if (s <= e.y && s >= e.next.y && e.next.y !== e.y) {
      let d = e.x + (s - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (d <= n && d > r && (r = d, o = e.x < e.next.x ? e : e.next, d === n)) return o;
    }
    e = e.next;
  } while (e !== t);
  if (!o) return null;
  let a = o, c = o.x, l = o.y, h = 1 / 0;
  e = o;
  do {
    if (n >= e.x && e.x >= c && n !== e.x && dh(s < l ? n : r, s, c, l, s < l ? r : n, s, e.x, e.y)) {
      let d = Math.abs(s - e.y) / (n - e.x);
      zs(e, i26) && (d < h || d === h && (e.x > o.x || e.x === o.x && zu(o, e))) && (o = e, h = d);
    }
    e = e.next;
  } while (e !== a);
  return o;
}
function zu(i26, t) {
  return de(i26.prev, i26, t.prev) < 0 && de(t.next, i26, i26.next) < 0;
}
function Hu(i26, t, e, n) {
  let s = i26;
  do
    s.z === 0 && (s.z = rl(s.x, s.y, t, e, n)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
  while (s !== i26);
  s.prevZ.nextZ = null, s.prevZ = null, Gu(s);
}
function Gu(i26) {
  let t, e = 1;
  do {
    let n = i26, s;
    i26 = null;
    let r = null;
    for (t = 0; n; ) {
      t++;
      let o = n, a = 0;
      for (let l = 0; l < e && (a++, o = o.nextZ, !!o); l++) ;
      let c = e;
      for (; a > 0 || c > 0 && o; ) a !== 0 && (c === 0 || !o || n.z <= o.z) ? (s = n, n = n.nextZ, a--) : (s = o, o = o.nextZ, c--), r ? r.nextZ = s : i26 = s,
 s.prevZ = r, r = s;
      n = o;
    }
    r.nextZ = null, e *= 2;
  } while (t > 1);
  return i26;
}
function rl(i26, t, e, n, s) {
  return i26 = (i26 - e) * s | 0, t = (t - n) * s | 0, i26 = (i26 | i26 << 8) & 16711935, i26 = (i26 | i26 << 4) & 252645135, i26 = (i26 | i26 << 2) & 858993459,
 i26 = (i26 | i26 << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765,
 i26 | t << 1;
}
function Vu(i26) {
  let t = i26, e = i26;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== i26);
  return e;
}
function dh(i26, t, e, n, s, r, o, a) {
  return (s - o) * (t - a) >= (i26 - o) * (r - a) && (i26 - o) * (n - a) >= (e - o) * (t - a) && (e - o) * (r - a) >= (s - o) * (n - a);
}
function ps(i26, t, e, n, s, r, o, a) {
  return !(i26 === o && t === a) && dh(i26, t, e, n, s, r, o, a);
}
function Wu(i26, t) {
  return i26.next.i !== t.i && i26.prev.i !== t.i && !Xu(i26, t) && (zs(i26, t) && zs(t, i26) && Yu(i26, t) && (de(i26.prev, i26, t.prev) || de(i26,
 t.prev, t)) || Vi(i26, t) && de(i26.prev, i26, i26.next) > 0 && de(t.prev, t, t.next) > 0);
}
function de(i26, t, e) {
  return (t.y - i26.y) * (e.x - t.x) - (t.x - i26.x) * (e.y - t.y);
}
function Vi(i26, t) {
  return i26.x === t.x && i26.y === t.y;
}
function fh(i26, t, e, n) {
  let s = Lr(de(i26, t, e)), r = Lr(de(i26, t, n)), o = Lr(de(e, n, i26)), a = Lr(de(e, n, t));
  return !!(s !== r && o !== a || s === 0 && Ir(i26, e, t) || r === 0 && Ir(i26, n, t) || o === 0 && Ir(e, i26, n) || a === 0 && Ir(e, t, n));
}
function Ir(i26, t, e) {
  return t.x <= Math.max(i26.x, e.x) && t.x >= Math.min(i26.x, e.x) && t.y <= Math.max(i26.y, e.y) && t.y >= Math.min(i26.y, e.y);
}
function Lr(i26) {
  return i26 > 0 ? 1 : i26 < 0 ? -1 : 0;
}
function Xu(i26, t) {
  let e = i26;
  do {
    if (e.i !== i26.i && e.next.i !== i26.i && e.i !== t.i && e.next.i !== t.i && fh(e, e.next, i26, t)) return true;
    e = e.next;
  } while (e !== i26);
  return false;
}
function zs(i26, t) {
  return de(i26.prev, i26, i26.next) < 0 ? de(i26, t, i26.next) >= 0 && de(i26, i26.prev, t) >= 0 : de(i26, t, i26.prev) < 0 || de(i26, i26.next,
 t) < 0;
}
function Yu(i26, t) {
  let e = i26, n = false, s = (i26.x + t.x) / 2, r = (i26.y + t.y) / 2;
  do
    e.y > r != e.next.y > r && e.next.y !== e.y && s < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next;
  while (e !== i26);
  return n;
}
function ph(i26, t) {
  let e = ol(i26.i, i26.x, i26.y), n = ol(t.i, t.x, t.y), s = i26.next, r = t.prev;
  return i26.next = t, t.prev = i26, e.next = s, s.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n;
}
function bc(i26, t, e, n) {
  let s = ol(i26, t, e);
  return n ? (s.next = n.next, s.prev = n, n.next.prev = s, n.next = s) : (s.prev = s, s.next = s), s;
}
function Hs(i26) {
  i26.next.prev = i26.prev, i26.prev.next = i26.next, i26.prevZ && (i26.prevZ.nextZ = i26.nextZ), i26.nextZ && (i26.nextZ.prevZ = i26.prevZ);
}
function ol(i26, t, e) {
  return { i: i26, x: t, y: e, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
}
function qu(i26, t, e, n) {
  let s = 0;
  for (let r = t, o = e - n; r < e; r += n) s += (i26[o] - i26[r]) * (i26[r + 1] + i26[o + 1]), o = r;
  return s;
}
var al = class {
  static triangulate(t, e, n = 2) {
    return Iu(t, e, n);
  }
}, jn = class i18 {
  static area(t) {
    let e = t.length, n = 0;
    for (let s = e - 1, r = 0; r < e; s = r++) n += t[s].x * t[r].y - t[r].x * t[s].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return i18.area(t) < 0;
  }
  static triangulateShape(t, e) {
    let n = [], s = [], r = [];
    Tc(t), Ec(n, t);
    let o = t.length;
    e.forEach(Tc);
    for (let c = 0; c < e.length; c++) s.push(o), o += e[c].length, Ec(n, e[c]);
    let a = al.triangulate(n, s);
    for (let c = 0; c < a.length; c += 3) r.push(a.slice(c, c + 3));
    return r;
  }
};
function Tc(i26) {
  let t = i26.length;
  t > 2 && i26[t - 1].equals(i26[0]) && i26.pop();
}
function Ec(i26, t) {
  for (let e = 0; e < t.length; e++) i26.push(t[e].x), i26.push(t[e].y);
}
var Wi = class i19 extends be {
  constructor(t = new oi([new ht(0.5, 0.5), new ht(-0.5, 0.5), new ht(-0.5, -0.5), new ht(0.5, -0.5)]), e = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: t, options: e }, t = Array.isArray(t) ? t : [t];
    let n = this, s = [], r = [];
    for (let a = 0, c = t.length; a < c; a++) {
      let l = t[a];
      o(l);
    }
    this.setAttribute("position", new re(s, 3)), this.setAttribute("uv", new re(r, 2)), this.computeVertexNormals();
    function o(a) {
      let c = [], l = e.curveSegments !== void 0 ? e.curveSegments : 12, h = e.steps !== void 0 ? e.steps : 1, d = e.depth !== void 0 ? e.depth : 1,
 m = e.bevelEnabled !== void 0 ? e.bevelEnabled : true, g = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2, y = e.bevelSize !== void 0 ? e.bevelSize : g - 0.1,
 S = e.bevelOffset !== void 0 ? e.bevelOffset : 0, p = e.bevelSegments !== void 0 ? e.bevelSegments : 3, u = e.extrudePath, E = e.UVGenerator !== void 0 ? e.UVGenerator : Zu,
 v, M = false, C, I, f, B;
      u && (v = u.getSpacedPoints(h), M = true, m = false, C = u.computeFrenetFrames(h, false), I = new k(), f = new k(), B = new k()), m || (p = 0,
 g = 0, y = 0, S = 0);
      let A = a.extractPoints(l), w = A.shape, _ = A.holes;
      if (!jn.isClockWise(w)) {
        w = w.reverse();
        for (let J = 0, j = _.length; J < j; J++) {
          let tt = _[J];
          jn.isClockWise(tt) && (_[J] = tt.reverse());
        }
      }
      function P(J) {
        let tt = 10000000000000001e-36, q = J[0];
        for (let gt = 1; gt <= J.length; gt++) {
          let at = gt % J.length, mt = J[at], Xt = mt.x - q.x, Wt = mt.y - q.y, L = Xt * Xt + Wt * Wt, T = Math.max(Math.abs(mt.x), Math.abs(mt.y),
 Math.abs(q.x), Math.abs(q.y)), V = tt * T * T;
          if (L <= V) {
            J.splice(at, 1), gt--;
            continue;
          }
          q = mt;
        }
      }
      P(w), _.forEach(P);
      let b = _.length, F = w;
      for (let J = 0; J < b; J++) {
        let j = _[J];
        w = w.concat(j);
      }
      function O(J, j, tt) {
        return j || console.error("THREE.ExtrudeGeometry: vec does not exist"), J.clone().addScaledVector(j, tt);
      }
      let D = w.length;
      function U(J, j, tt) {
        let q, gt, at, mt = J.x - j.x, Xt = J.y - j.y, Wt = tt.x - J.x, L = tt.y - J.y, T = mt * mt + Xt * Xt, V = mt * L - Xt * Wt;
        if (Math.abs(V) > Number.EPSILON) {
          let Z = Math.sqrt(T), rt = Math.sqrt(Wt * Wt + L * L), K = j.x - Xt / Z, Ut = j.y + mt / Z, xt = tt.x - L / rt, It = tt.y + Wt / rt,
 Lt = ((xt - K) * L - (It - Ut) * Wt) / (mt * L - Xt * Wt);
          q = K + mt * Lt - J.x, gt = Ut + Xt * Lt - J.y;
          let ut = q * q + gt * gt;
          if (ut <= 2) return new ht(q, gt);
          at = Math.sqrt(ut / 2);
        } else {
          let Z = false;
          mt > Number.EPSILON ? Wt > Number.EPSILON && (Z = true) : mt < -Number.EPSILON ? Wt < -Number.EPSILON && (Z = true) : Math.sign(Xt) === Math.sign(L) && (Z = true),
 Z ? (q = -Xt, gt = mt, at = Math.sqrt(T)) : (q = mt, gt = Xt, at = Math.sqrt(T / 2));
        }
        return new ht(q / at, gt / at);
      }
      let X = [];
      for (let J = 0, j = F.length, tt = j - 1, q = J + 1; J < j; J++, tt++, q++) tt === j && (tt = 0), q === j && (q = 0), X[J] = U(F[J], F[tt],
 F[q]);
      let Q = [], st, Mt = X.concat();
      for (let J = 0, j = b; J < j; J++) {
        let tt = _[J];
        st = [];
        for (let q = 0, gt = tt.length, at = gt - 1, mt = q + 1; q < gt; q++, at++, mt++) at === gt && (at = 0), mt === gt && (mt = 0), st[q] = U(tt[q],
 tt[at], tt[mt]);
        Q.push(st), Mt = Mt.concat(st);
      }
      let bt;
      if (p === 0) bt = jn.triangulateShape(F, _);
      else {
        let J = [], j = [];
        for (let tt = 0; tt < p; tt++) {
          let q = tt / p, gt = g * Math.cos(q * Math.PI / 2), at = y * Math.sin(q * Math.PI / 2) + S;
          for (let mt = 0, Xt = F.length; mt < Xt; mt++) {
            let Wt = O(F[mt], X[mt], at);
            ct(Wt.x, Wt.y, -gt), q === 0 && J.push(Wt);
          }
          for (let mt = 0, Xt = b; mt < Xt; mt++) {
            let Wt = _[mt];
            st = Q[mt];
            let L = [];
            for (let T = 0, V = Wt.length; T < V; T++) {
              let Z = O(Wt[T], st[T], at);
              ct(Z.x, Z.y, -gt), q === 0 && L.push(Z);
            }
            q === 0 && j.push(L);
          }
        }
        bt = jn.triangulateShape(J, j);
      }
      let Tt = bt.length, Rt = y + S;
      for (let J = 0; J < D; J++) {
        let j = m ? O(w[J], Mt[J], Rt) : w[J];
        M ? (f.copy(C.normals[0]).multiplyScalar(j.x), I.copy(C.binormals[0]).multiplyScalar(j.y), B.copy(v[0]).add(f).add(I), ct(B.x, B.y, B.z)) : ct(j.x,
 j.y, 0);
      }
      for (let J = 1; J <= h; J++) for (let j = 0; j < D; j++) {
        let tt = m ? O(w[j], Mt[j], Rt) : w[j];
        M ? (f.copy(C.normals[J]).multiplyScalar(tt.x), I.copy(C.binormals[J]).multiplyScalar(tt.y), B.copy(v[J]).add(f).add(I), ct(B.x, B.y,
 B.z)) : ct(tt.x, tt.y, d / h * J);
      }
      for (let J = p - 1; J >= 0; J--) {
        let j = J / p, tt = g * Math.cos(j * Math.PI / 2), q = y * Math.sin(j * Math.PI / 2) + S;
        for (let gt = 0, at = F.length; gt < at; gt++) {
          let mt = O(F[gt], X[gt], q);
          ct(mt.x, mt.y, d + tt);
        }
        for (let gt = 0, at = _.length; gt < at; gt++) {
          let mt = _[gt];
          st = Q[gt];
          for (let Xt = 0, Wt = mt.length; Xt < Wt; Xt++) {
            let L = O(mt[Xt], st[Xt], q);
            M ? ct(L.x, L.y + v[h - 1].y, v[h - 1].x + tt) : ct(L.x, L.y, d + tt);
          }
        }
      }
      $(), et();
      function $() {
        let J = s.length / 3;
        if (m) {
          let j = 0, tt = D * j;
          for (let q = 0; q < Tt; q++) {
            let gt = bt[q];
            ot(gt[2] + tt, gt[1] + tt, gt[0] + tt);
          }
          j = h + p * 2, tt = D * j;
          for (let q = 0; q < Tt; q++) {
            let gt = bt[q];
            ot(gt[0] + tt, gt[1] + tt, gt[2] + tt);
          }
        } else {
          for (let j = 0; j < Tt; j++) {
            let tt = bt[j];
            ot(tt[2], tt[1], tt[0]);
          }
          for (let j = 0; j < Tt; j++) {
            let tt = bt[j];
            ot(tt[0] + D * h, tt[1] + D * h, tt[2] + D * h);
          }
        }
        n.addGroup(J, s.length / 3 - J, 0);
      }
      function et() {
        let J = s.length / 3, j = 0;
        lt(F, j), j += F.length;
        for (let tt = 0, q = _.length; tt < q; tt++) {
          let gt = _[tt];
          lt(gt, j), j += gt.length;
        }
        n.addGroup(J, s.length / 3 - J, 1);
      }
      function lt(J, j) {
        let tt = J.length;
        for (; --tt >= 0; ) {
          let q = tt, gt = tt - 1;
          gt < 0 && (gt = J.length - 1);
          for (let at = 0, mt = h + p * 2; at < mt; at++) {
            let Xt = D * at, Wt = D * (at + 1), L = j + q + Xt, T = j + gt + Xt, V = j + gt + Wt, Z = j + q + Wt;
            wt(L, T, V, Z);
          }
        }
      }
      function ct(J, j, tt) {
        c.push(J), c.push(j), c.push(tt);
      }
      function ot(J, j, tt) {
        Ht(J), Ht(j), Ht(tt);
        let q = s.length / 3, gt = E.generateTopUV(n, s, q - 3, q - 2, q - 1);
        N(gt[0]), N(gt[1]), N(gt[2]);
      }
      function wt(J, j, tt, q) {
        Ht(J), Ht(j), Ht(q), Ht(j), Ht(tt), Ht(q);
        let gt = s.length / 3, at = E.generateSideWallUV(n, s, gt - 6, gt - 3, gt - 2, gt - 1);
        N(at[0]), N(at[1]), N(at[3]), N(at[1]), N(at[2]), N(at[3]);
      }
      function Ht(J) {
        s.push(c[J * 3 + 0]), s.push(c[J * 3 + 1]), s.push(c[J * 3 + 2]);
      }
      function N(J) {
        r.push(J.x), r.push(J.y);
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    let t = super.toJSON(), e = this.parameters.shapes, n = this.parameters.options;
    return $u(e, n, t);
  }
  static fromJSON(t, e) {
    let n = [];
    for (let r = 0, o = t.shapes.length; r < o; r++) {
      let a = e[t.shapes[r]];
      n.push(a);
    }
    let s = t.options.extrudePath;
    return s !== void 0 && (t.options.extrudePath = new sl[s.type]().fromJSON(s)), new i19(n, t.options);
  }
}, Zu = { generateTopUV: function(i26, t, e, n, s) {
  let r = t[e * 3], o = t[e * 3 + 1], a = t[n * 3], c = t[n * 3 + 1], l = t[s * 3], h = t[s * 3 + 1];
  return [new ht(r, o), new ht(a, c), new ht(l, h)];
}, generateSideWallUV: function(i26, t, e, n, s, r) {
  let o = t[e * 3], a = t[e * 3 + 1], c = t[e * 3 + 2], l = t[n * 3], h = t[n * 3 + 1], d = t[n * 3 + 2], m = t[s * 3], g = t[s * 3 + 1], y = t[s * 3 + 2],
 S = t[r * 3], p = t[r * 3 + 1], u = t[r * 3 + 2];
  return Math.abs(a - h) < Math.abs(o - l) ? [new ht(o, 1 - c), new ht(l, 1 - d), new ht(m, 1 - y), new ht(S, 1 - u)] : [new ht(a, 1 - c), new ht(h,
 1 - d), new ht(g, 1 - y), new ht(p, 1 - u)];
} };
function $u(i26, t, e) {
  if (e.shapes = [], Array.isArray(i26)) for (let n = 0, s = i26.length; n < s; n++) {
    let r = i26[n];
    e.shapes.push(r.uuid);
  }
  else e.shapes.push(i26.uuid);
  return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e;
}
var Gs = class i20 extends Ls {
  constructor(t = 1, e = 0) {
    let n = (1 + Math.sqrt(5)) / 2, s = [-1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, 0, 0, -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, n, 0, -1, n, 0, 1, -n,
 0, -1, -n, 0, 1], r = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3,
 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
    super(s, r, t, e), this.type = "IcosahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new i20(t.radius, t.detail);
  }
};
var Ge = class i21 extends be {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: t, height: e, widthSegments: n, heightSegments: s };
    let r = t / 2, o = e / 2, a = Math.floor(n), c = Math.floor(s), l = a + 1, h = c + 1, d = t / a, m = e / c, g = [], y = [], S = [], p = [];
    for (let u = 0; u < h; u++) {
      let E = u * m - o;
      for (let v = 0; v < l; v++) {
        let M = v * d - r;
        y.push(M, -E, 0), S.push(0, 0, 1), p.push(v / a), p.push(1 - u / c);
      }
    }
    for (let u = 0; u < c; u++) for (let E = 0; E < a; E++) {
      let v = E + l * u, M = E + l * (u + 1), C = E + 1 + l * (u + 1), I = E + 1 + l * u;
      g.push(v, M, I), g.push(M, C, I);
    }
    this.setIndex(g), this.setAttribute("position", new re(y, 3)), this.setAttribute("normal", new re(S, 3)), this.setAttribute("uv", new re(p,
 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i21(t.width, t.height, t.widthSegments, t.heightSegments);
  }
};
var li = class i22 extends be {
  constructor(t = 1, e = 32, n = 16, s = 0, r = Math.PI * 2, o = 0, a = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: t, widthSegments: e, heightSegments: n, phiStart: s, phiLength: r, thetaStart: o,
 thetaLength: a }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    let c = Math.min(o + a, Math.PI), l = 0, h = [], d = new k(), m = new k(), g = [], y = [], S = [], p = [];
    for (let u = 0; u <= n; u++) {
      let E = [], v = u / n, M = 0;
      u === 0 && o === 0 ? M = 0.5 / e : u === n && c === Math.PI && (M = -0.5 / e);
      for (let C = 0; C <= e; C++) {
        let I = C / e;
        d.x = -t * Math.cos(s + I * r) * Math.sin(o + v * a), d.y = t * Math.cos(o + v * a), d.z = t * Math.sin(s + I * r) * Math.sin(o + v * a),
 y.push(d.x, d.y, d.z), m.copy(d).normalize(), S.push(m.x, m.y, m.z), p.push(I + M, 1 - v), E.push(l++);
      }
      h.push(E);
    }
    for (let u = 0; u < n; u++) for (let E = 0; E < e; E++) {
      let v = h[u][E + 1], M = h[u][E], C = h[u + 1][E], I = h[u + 1][E + 1];
      (u !== 0 || o > 0) && g.push(v, M, I), (u !== n - 1 || c < Math.PI) && g.push(M, C, I);
    }
    this.setIndex(g), this.setAttribute("position", new re(y, 3)), this.setAttribute("normal", new re(S, 3)), this.setAttribute("uv", new re(p,
 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i22(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
};
var Vs = class extends xe {
  constructor(t) {
    super(t), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
  }
}, kt = class extends Tn {
  constructor(t) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new Nt(16777215),
 this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1,
 this.emissive = new Nt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null,
 this.normalMapType = Tl, this.normalScale = new ht(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0,
 this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new rn(), this.envMapIntensity = 1,
 this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false,
 this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness,
 this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity,
 this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale,
 this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap,
 this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap,
 this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe,
 this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading,
 this.fog = t.fog, this;
  }
}, zn = class extends kt {
  constructor(t) {
    super(), this.isMeshPhysicalMaterial = true, this.defines = { STANDARD: "", PHYSICAL: "" }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0,
 this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new ht(1,
 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", { get: function() {
      return Jt(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
    }, set: function(e) {
      this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
    } }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null,
 this.sheenColor = new Nt(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null,
 this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new Nt(1, 1, 1), this.specularIntensity = 1,
 this.specularIntensityMap = null, this.specularColor = new Nt(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0,
 this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t);
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(t) {
    this._anisotropy > 0 != t > 0 && this.version++, this._anisotropy = t;
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(t) {
    this._clearcoat > 0 != t > 0 && this.version++, this._clearcoat = t;
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(t) {
    this._iridescence > 0 != t > 0 && this.version++, this._iridescence = t;
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(t) {
    this._dispersion > 0 != t > 0 && this.version++, this._dispersion = t;
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(t) {
    this._sheen > 0 != t > 0 && this.version++, this._sheen = t;
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(t) {
    this._transmission > 0 != t > 0 && this.version++, this._transmission = t;
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropy = t.anisotropy, this.anisotropyRotation = t.anisotropyRotation,
 this.anisotropyMap = t.anisotropyMap, this.clearcoat = t.clearcoat, this.clearcoatMap = t.clearcoatMap, this.clearcoatRoughness = t.clearcoatRoughness,
 this.clearcoatRoughnessMap = t.clearcoatRoughnessMap, this.clearcoatNormalMap = t.clearcoatNormalMap, this.clearcoatNormalScale.copy(t.clearcoatNormalScale),
 this.dispersion = t.dispersion, this.ior = t.ior, this.iridescence = t.iridescence, this.iridescenceMap = t.iridescenceMap, this.iridescenceIOR = t.iridescenceIOR,
 this.iridescenceThicknessRange = [...t.iridescenceThicknessRange], this.iridescenceThicknessMap = t.iridescenceThicknessMap, this.sheen = t.sheen,
 this.sheenColor.copy(t.sheenColor), this.sheenColorMap = t.sheenColorMap, this.sheenRoughness = t.sheenRoughness, this.sheenRoughnessMap = t.sheenRoughnessMap,
 this.transmission = t.transmission, this.transmissionMap = t.transmissionMap, this.thickness = t.thickness, this.thicknessMap = t.thicknessMap,
 this.attenuationDistance = t.attenuationDistance, this.attenuationColor.copy(t.attenuationColor), this.specularIntensity = t.specularIntensity,
 this.specularIntensityMap = t.specularIntensityMap, this.specularColor.copy(t.specularColor), this.specularColorMap = t.specularColorMap, this;
  }
};
var Kr = class extends Tn {
  constructor(t) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = Qc, this.map = null, this.alphaMap = null,
 this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap,
 this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth,
 this;
  }
}, Qr = class extends Tn {
  constructor(t) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale,
 this.displacementBias = t.displacementBias, this;
  }
};
function Dr(i26, t) {
  return !i26 || i26.constructor === t ? i26 : typeof t.BYTES_PER_ELEMENT == "number" ? new t(i26) : Array.prototype.slice.call(i26);
}
function Ju(i26) {
  return ArrayBuffer.isView(i26) && !(i26 instanceof DataView);
}
var ci = class {
  constructor(t, e, n, s) {
    this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = s !== void 0 ? s : new e.constructor(n), this.sampleValues = e, this.valueSize = n,
 this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(t) {
    let e = this.parameterPositions, n = this._cachedIndex, s = e[n], r = e[n - 1];
    n: {
      t: {
        let o;
        e: {
          i: if (!(t < s)) {
            for (let a = n + 2; ; ) {
              if (s === void 0) {
                if (t < r) break i;
                return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
              }
              if (n === a) break;
              if (r = s, s = e[++n], t < s) break t;
            }
            o = e.length;
            break e;
          }
          if (!(t >= r)) {
            let a = e[1];
            t < a && (n = 2, r = a);
            for (let c = n - 2; ; ) {
              if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (n === c) break;
              if (s = r, r = e[--n - 1], t >= r) break t;
            }
            o = n, n = 0;
            break e;
          }
          break n;
        }
        for (; n < o; ) {
          let a = n + o >>> 1;
          t < e[a] ? o = a : n = a + 1;
        }
        if (s = e[n], r = e[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (s === void 0) return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
      }
      this._cachedIndex = n, this.intervalChanged_(n, r, s);
    }
    return this.interpolate_(n, r, t, s);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(t) {
    let e = this.resultBuffer, n = this.sampleValues, s = this.valueSize, r = t * s;
    for (let o = 0; o !== s; ++o) e[o] = n[r + o];
    return e;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {
  }
}, jr = class extends ci {
  constructor(t, e, n, s) {
    super(t, e, n, s), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
 endingStart: Qa, endingEnd: Qa };
  }
  intervalChanged_(t, e, n) {
    let s = this.parameterPositions, r = t - 2, o = t + 1, a = s[r], c = s[o];
    if (a === void 0) switch (this.getSettings_().endingStart) {
      case ja:
        r = t, a = 2 * e - n;
        break;
      case tl:
        r = s.length - 2, a = e + s[r] - s[r + 1];
        break;
      default:
        r = t, a = n;
    }
    if (c === void 0) switch (this.getSettings_().endingEnd) {
      case ja:
        o = t, c = 2 * n - e;
        break;
      case tl:
        o = 1, c = n + s[1] - s[0];
        break;
      default:
        o = t - 1, c = e;
    }
    let l = (n - e) * 0.5, h = this.valueSize;
    this._weightPrev = l / (e - a), this._weightNext = l / (c - n), this._offsetPrev = r * h, this._offsetNext = o * h;
  }
  interpolate_(t, e, n, s) {
    let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, c = t * a, l = c - a, h = this._offsetPrev, d = this._offsetNext, m = this._weightPrev,
 g = this._weightNext, y = (n - e) / (s - e), S = y * y, p = S * y, u = -m * p + 2 * m * S - m * y, E = (1 + m) * p + (-1.5 - 2 * m) * S + (-0.5 + m) * y + 1,
 v = (-1 - g) * p + (1.5 + g) * S + 0.5 * y, M = g * p - g * S;
    for (let C = 0; C !== a; ++C) r[C] = u * o[h + C] + E * o[l + C] + v * o[c + C] + M * o[d + C];
    return r;
  }
}, to = class extends ci {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  interpolate_(t, e, n, s) {
    let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, c = t * a, l = c - a, h = (n - e) / (s - e), d = 1 - h;
    for (let m = 0; m !== a; ++m) r[m] = o[l + m] * d + o[c + m] * h;
    return r;
  }
}, eo = class extends ci {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  interpolate_(t) {
    return this.copySampleValue_(t - 1);
  }
}, Ve = class {
  constructor(t, e, n, s) {
    if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
    this.name = t, this.times = Dr(e, this.TimeBufferType), this.values = Dr(n, this.ValueBufferType), this.setInterpolation(s || this.DefaultInterpolation);
  }
  static toJSON(t) {
    let e = t.constructor, n;
    if (e.toJSON !== this.toJSON) n = e.toJSON(t);
    else {
      n = { name: t.name, times: Dr(t.times, Array), values: Dr(t.values, Array) };
      let s = t.getInterpolation();
      s !== t.DefaultInterpolation && (n.interpolation = s);
    }
    return n.type = t.ValueTypeName, n;
  }
  InterpolantFactoryMethodDiscrete(t) {
    return new eo(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodLinear(t) {
    return new to(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodSmooth(t) {
    return new jr(this.times, this.values, this.getValueSize(), t);
  }
  setInterpolation(t) {
    let e;
    switch (t) {
      case xs:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case Or:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case Ur:
        e = this.InterpolantFactoryMethodSmooth;
        break;
    }
    if (e === void 0) {
      let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0) if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
      else throw new Error(n);
      return console.warn("THREE.KeyframeTrack:", n), this;
    }
    return this.createInterpolant = e, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return xs;
      case this.InterpolantFactoryMethodLinear:
        return Or;
      case this.InterpolantFactoryMethodSmooth:
        return Ur;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(t) {
    if (t !== 0) {
      let e = this.times;
      for (let n = 0, s = e.length; n !== s; ++n) e[n] += t;
    }
    return this;
  }
  scale(t) {
    if (t !== 1) {
      let e = this.times;
      for (let n = 0, s = e.length; n !== s; ++n) e[n] *= t;
    }
    return this;
  }
  trim(t, e) {
    let n = this.times, s = n.length, r = 0, o = s - 1;
    for (; r !== s && n[r] < t; ) ++r;
    for (; o !== -1 && n[o] > e; ) --o;
    if (++o, r !== 0 || o !== s) {
      r >= o && (o = Math.max(o, 1), r = o - 1);
      let a = this.getValueSize();
      this.times = n.slice(r, o), this.values = this.values.slice(r * a, o * a);
    }
    return this;
  }
  validate() {
    let t = true, e = this.getValueSize();
    e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t = false);
    let n = this.times, s = this.values, r = n.length;
    r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t = false);
    let o = null;
    for (let a = 0; a !== r; a++) {
      let c = n[a];
      if (typeof c == "number" && isNaN(c)) {
        console.error("THREE.KeyframeTrack: Time is not a valid number.", this, a, c), t = false;
        break;
      }
      if (o !== null && o > c) {
        console.error("THREE.KeyframeTrack: Out of order keys.", this, a, c, o), t = false;
        break;
      }
      o = c;
    }
    if (s !== void 0 && Ju(s)) for (let a = 0, c = s.length; a !== c; ++a) {
      let l = s[a];
      if (isNaN(l)) {
        console.error("THREE.KeyframeTrack: Value is not a valid number.", this, a, l), t = false;
        break;
      }
    }
    return t;
  }
  optimize() {
    let t = this.times.slice(), e = this.values.slice(), n = this.getValueSize(), s = this.getInterpolation() === Ur, r = t.length - 1, o = 1;
    for (let a = 1; a < r; ++a) {
      let c = false, l = t[a], h = t[a + 1];
      if (l !== h && (a !== 1 || l !== t[0])) if (s) c = true;
      else {
        let d = a * n, m = d - n, g = d + n;
        for (let y = 0; y !== n; ++y) {
          let S = e[d + y];
          if (S !== e[m + y] || S !== e[g + y]) {
            c = true;
            break;
          }
        }
      }
      if (c) {
        if (a !== o) {
          t[o] = t[a];
          let d = a * n, m = o * n;
          for (let g = 0; g !== n; ++g) e[m + g] = e[d + g];
        }
        ++o;
      }
    }
    if (r > 0) {
      t[o] = t[r];
      for (let a = r * n, c = o * n, l = 0; l !== n; ++l) e[c + l] = e[a + l];
      ++o;
    }
    return o !== t.length ? (this.times = t.slice(0, o), this.values = e.slice(0, o * n)) : (this.times = t, this.values = e), this;
  }
  clone() {
    let t = this.times.slice(), e = this.values.slice(), n = this.constructor, s = new n(this.name, t, e);
    return s.createInterpolant = this.createInterpolant, s;
  }
};
Ve.prototype.ValueTypeName = "";
Ve.prototype.TimeBufferType = Float32Array;
Ve.prototype.ValueBufferType = Float32Array;
Ve.prototype.DefaultInterpolation = Or;
var Hn = class extends Ve {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
Hn.prototype.ValueTypeName = "bool";
Hn.prototype.ValueBufferType = Array;
Hn.prototype.DefaultInterpolation = xs;
Hn.prototype.InterpolantFactoryMethodLinear = void 0;
Hn.prototype.InterpolantFactoryMethodSmooth = void 0;
var no = class extends Ve {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
no.prototype.ValueTypeName = "color";
var io = class extends Ve {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
io.prototype.ValueTypeName = "number";
var so = class extends ci {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  interpolate_(t, e, n, s) {
    let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, c = (n - e) / (s - e), l = t * a;
    for (let h = l + a; l !== h; l += 4) sn.slerpFlat(r, 0, o, l - a, o, l, c);
    return r;
  }
}, Ws = class extends Ve {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  InterpolantFactoryMethodLinear(t) {
    return new so(this.times, this.values, this.getValueSize(), t);
  }
};
Ws.prototype.ValueTypeName = "quaternion";
Ws.prototype.InterpolantFactoryMethodSmooth = void 0;
var Gn = class extends Ve {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
Gn.prototype.ValueTypeName = "string";
Gn.prototype.ValueBufferType = Array;
Gn.prototype.DefaultInterpolation = xs;
Gn.prototype.InterpolantFactoryMethodLinear = void 0;
Gn.prototype.InterpolantFactoryMethodSmooth = void 0;
var ro = class extends Ve {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
ro.prototype.ValueTypeName = "vector";
var oo = class {
  constructor(t, e, n) {
    let s = this, r = false, o = 0, a = 0, c, l = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.abortController = new AbortController(), this.itemStart = function(h) {

      a++, r === false && s.onStart !== void 0 && s.onStart(h, o, a), r = true;
    }, this.itemEnd = function(h) {
      o++, s.onProgress !== void 0 && s.onProgress(h, o, a), o === a && (r = false, s.onLoad !== void 0 && s.onLoad());
    }, this.itemError = function(h) {
      s.onError !== void 0 && s.onError(h);
    }, this.resolveURL = function(h) {
      return c ? c(h) : h;
    }, this.setURLModifier = function(h) {
      return c = h, this;
    }, this.addHandler = function(h, d) {
      return l.push(h, d), this;
    }, this.removeHandler = function(h) {
      let d = l.indexOf(h);
      return d !== -1 && l.splice(d, 2), this;
    }, this.getHandler = function(h) {
      for (let d = 0, m = l.length; d < m; d += 2) {
        let g = l[d], y = l[d + 1];
        if (g.global && (g.lastIndex = 0), g.test(h)) return y;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this.abortController = new AbortController(), this;
    };
  }
}, mh = new oo(), ao = class {
  constructor(t) {
    this.manager = t !== void 0 ? t : mh, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "",
 this.requestHeader = {};
  }
  load() {
  }
  loadAsync(t, e) {
    let n = this;
    return new Promise(function(s, r) {
      n.load(t, s, e, r);
    });
  }
  parse() {
  }
  setCrossOrigin(t) {
    return this.crossOrigin = t, this;
  }
  setWithCredentials(t) {
    return this.withCredentials = t, this;
  }
  setPath(t) {
    return this.path = t, this;
  }
  setResourcePath(t) {
    return this.resourcePath = t, this;
  }
  setRequestHeader(t) {
    return this.requestHeader = t, this;
  }
  abort() {
    return this;
  }
};
ao.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var Xi = class extends we {
  constructor(t, e = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new Nt(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()),
 this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay),
 this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid),
 e;
  }
}, Xs = class extends Xi {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(we.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Nt(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}, Ja = new ce(), wc = new k(), Ac = new k(), lo = class {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new ht(512,
 512), this.mapType = an, this.map = null, this.mapPass = null, this.matrix = new ce(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new ki(),
 this._frameExtents = new ht(1, 1), this._viewportCount = 1, this._viewports = [new ne(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    let e = this.camera, n = this.matrix;
    wc.setFromMatrixPosition(t.matrixWorld), e.position.copy(wc), Ac.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(Ac), e.updateMatrixWorld(),
 Ja.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Ja, e.coordinateSystem, e.reversedDepth),
 e.reversedDepth ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0,
 0, 1), n.multiply(Ja);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.autoUpdate = t.autoUpdate,
 this.needsUpdate = t.needsUpdate, this.normalBias = t.normalBias, this.blurSamples = t.blurSamples, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    let t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias),
 this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(false).object,
 delete t.camera.matrix, t;
  }
};
var Rc = new ce(), fs = new k(), Ka = new k(), ll = class extends lo {
  constructor() {
    super(new Te(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new ht(4, 2), this._viewportCount = 6, this._viewports = [new ne(2,
 1, 1, 1), new ne(0, 1, 1, 1), new ne(3, 1, 1, 1), new ne(1, 1, 1, 1), new ne(3, 0, 1, 1), new ne(1, 0, 1, 1)], this._cubeDirections = [new k(1,
 0, 0), new k(-1, 0, 0), new k(0, 0, 1), new k(0, 0, -1), new k(0, 1, 0), new k(0, -1, 0)], this._cubeUps = [new k(0, 1, 0), new k(0, 1, 0),
 new k(0, 1, 0), new k(0, 1, 0), new k(0, 0, 1), new k(0, 0, -1)];
  }
  updateMatrices(t, e = 0) {
    let n = this.camera, s = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), fs.setFromMatrixPosition(t.matrixWorld), n.position.copy(fs), Ka.copy(n.position),
 Ka.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Ka), n.updateMatrixWorld(), s.makeTranslation(-fs.x, -fs.y, -fs.z), Rc.multiplyMatrices(n.projectionMatrix,
 n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Rc, n.coordinateSystem, n.reversedDepth);
  }
}, Ys = class extends Xi {
  constructor(t, e, n = 0, s = 2) {
    super(t, e), this.isPointLight = true, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new ll();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(t) {
    this.intensity = t / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this;
  }
}, hi = class extends ws {
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e,
 this.top = n, this.bottom = s, this.near = r, this.far = o, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far,
 this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, s, r, o) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true,
 this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o,
 this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2,
 r = n - t, o = n + t, a = s + e, c = s - e;
    if (this.view !== null && this.view.enabled) {
      let l = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += l * this.view.offsetX, o = r + l * this.view.width, a -= h * this.view.offsetY, c = a - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, o, a, c, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom,
 e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}, cl = class extends lo {
  constructor() {
    super(new hi(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}, ui = class extends Xi {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(we.DEFAULT_UP), this.updateMatrix(), this.target = new we(),
 this.shadow = new cl();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
};
var co = class extends Te {
  constructor(t = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = t;
  }
}, qs = class {
  constructor(t = true) {
    this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = false;
  }
  start() {
    this.startTime = performance.now(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = true;
  }
  stop() {
    this.getElapsedTime(), this.running = false, this.autoStart = false;
  }
  getElapsedTime() {
    return this.getDelta(), this.elapsedTime;
  }
  getDelta() {
    let t = 0;
    if (this.autoStart && !this.running) return this.start(), 0;
    if (this.running) {
      let e = performance.now();
      t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
    }
    return t;
  }
};
var Pl = "\\[\\]\\.:\\/", Ku = new RegExp("[" + Pl + "]", "g"), Il = "[^" + Pl + "]", Qu = "[^" + Pl.replace("\\.", "") + "]", ju = /((?:WC+[\/:])*)/.source.replace("WC",
 Il), td = /(WCOD+)?/.source.replace("WCOD", Qu), ed = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Il), nd = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC",
 Il), id = new RegExp("^" + ju + td + ed + nd + "$"), sd = ["material", "materials", "bones", "map"], hl = class {
  constructor(t, e, n) {
    let s = n || le.parseTrackName(e);
    this._targetGroup = t, this._bindings = t.subscribe_(e, s);
  }
  getValue(t, e) {
    this.bind();
    let n = this._targetGroup.nCachedObjects_, s = this._bindings[n];
    s !== void 0 && s.getValue(t, e);
  }
  setValue(t, e) {
    let n = this._bindings;
    for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s) n[s].setValue(t, e);
  }
  bind() {
    let t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].bind();
  }
  unbind() {
    let t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].unbind();
  }
}, le = class i23 {
  constructor(t, e, n) {
    this.path = e, this.parsedPath = n || i23.parseTrackName(e), this.node = i23.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound,
 this.setValue = this._setValue_unbound;
  }
  static create(t, e, n) {
    return t && t.isAnimationObjectGroup ? new i23.Composite(t, e, n) : new i23(t, e, n);
  }
  static sanitizeNodeName(t) {
    return t.replace(/\s/g, "_").replace(Ku, "");
  }
  static parseTrackName(t) {
    let e = id.exec(t);
    if (e === null) throw new Error("PropertyBinding: Cannot parse trackName: " + t);
    let n = { nodeName: e[2], objectName: e[3], objectIndex: e[4], propertyName: e[5], propertyIndex: e[6] }, s = n.nodeName && n.nodeName.lastIndexOf(".");
    if (s !== void 0 && s !== -1) {
      let r = n.nodeName.substring(s + 1);
      sd.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, s), n.objectName = r);
    }
    if (n.propertyName === null || n.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t);
    return n;
  }
  static findNode(t, e) {
    if (e === void 0 || e === "" || e === "." || e === -1 || e === t.name || e === t.uuid) return t;
    if (t.skeleton) {
      let n = t.skeleton.getBoneByName(e);
      if (n !== void 0) return n;
    }
    if (t.children) {
      let n = function(r) {
        for (let o = 0; o < r.length; o++) {
          let a = r[o];
          if (a.name === e || a.uuid === e) return a;
          let c = n(a.children);
          if (c) return c;
        }
        return null;
      }, s = n(t.children);
      if (s) return s;
    }
    return null;
  }
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  _getValue_direct(t, e) {
    t[e] = this.targetObject[this.propertyName];
  }
  _getValue_array(t, e) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) t[e++] = n[s];
  }
  _getValue_arrayElement(t, e) {
    t[e] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(t, e) {
    this.resolvedProperty.toArray(t, e);
  }
  _setValue_direct(t, e) {
    this.targetObject[this.propertyName] = t[e];
  }
  _setValue_direct_setNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.needsUpdate = true;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_array(t, e) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
  }
  _setValue_array_setNeedsUpdate(t, e) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_arrayElement(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e];
  }
  _setValue_arrayElement_setNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.needsUpdate = true;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_fromArray(t, e) {
    this.resolvedProperty.fromArray(t, e);
  }
  _setValue_fromArray_setNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.needsUpdate = true;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _getValue_unbound(t, e) {
    this.bind(), this.getValue(t, e);
  }
  _setValue_unbound(t, e) {
    this.bind(), this.setValue(t, e);
  }
  bind() {
    let t = this.node, e = this.parsedPath, n = e.objectName, s = e.propertyName, r = e.propertyIndex;
    if (t || (t = i23.findNode(this.rootNode, e.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable,
 !t) {
      console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
      return;
    }
    if (n) {
      let l = e.objectIndex;
      switch (n) {
        case "materials":
          if (!t.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.materials) {
            console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            return;
          }
          t = t.material.materials;
          break;
        case "bones":
          if (!t.skeleton) {
            console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          t = t.skeleton.bones;
          for (let h = 0; h < t.length; h++) if (t[h].name === l) {
            l = h;
            break;
          }
          break;
        case "map":
          if ("map" in t) {
            t = t.map;
            break;
          }
          if (!t.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.map) {
            console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            return;
          }
          t = t.material.map;
          break;
        default:
          if (t[n] === void 0) {
            console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          t = t[n];
      }
      if (l !== void 0) {
        if (t[l] === void 0) {
          console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
          return;
        }
        t = t[l];
      }
    }
    let o = t[s];
    if (o === void 0) {
      let l = e.nodeName;
      console.error("THREE.PropertyBinding: Trying to update property for track: " + l + "." + s + " but it wasn't found.", t);
      return;
    }
    let a = this.Versioning.None;
    this.targetObject = t, t.isMaterial === true ? a = this.Versioning.NeedsUpdate : t.isObject3D === true && (a = this.Versioning.MatrixWorldNeedsUpdate);
    let c = this.BindingType.Direct;
    if (r !== void 0) {
      if (s === "morphTargetInfluences") {
        if (!t.geometry) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          return;
        }
        if (!t.geometry.morphAttributes) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
 this);
          return;
        }
        t.morphTargetDictionary[r] !== void 0 && (r = t.morphTargetDictionary[r]);
      }
      c = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = r;
    } else o.fromArray !== void 0 && o.toArray !== void 0 ? (c = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (c = this.BindingType.EntireArray,
 this.resolvedProperty = o) : this.propertyName = s;
    this.getValue = this.GetterByBindingType[c], this.setValue = this.SetterByBindingTypeAndVersioning[c][a];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
le.Composite = hl;
le.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
le.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
le.prototype.GetterByBindingType = [le.prototype._getValue_direct, le.prototype._getValue_array, le.prototype._getValue_arrayElement, le.prototype._getValue_toArray];
le.prototype.SetterByBindingTypeAndVersioning = [[le.prototype._setValue_direct, le.prototype._setValue_direct_setNeedsUpdate, le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],
 [le.prototype._setValue_array, le.prototype._setValue_array_setNeedsUpdate, le.prototype._setValue_array_setMatrixWorldNeedsUpdate], [le.prototype._setValue_arrayElement,
 le.prototype._setValue_arrayElement_setNeedsUpdate, le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [le.prototype._setValue_fromArray,
 le.prototype._setValue_fromArray_setNeedsUpdate, le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var Wg = new Float32Array(1);
function Ll(i26, t, e, n) {
  let s = rd(n);
  switch (e) {
    case vl:
      return i26 * t;
    case Sl:
      return i26 * t / s.components * s.byteLength;
    case Io:
      return i26 * t / s.components * s.byteLength;
    case bl:
      return i26 * t * 2 / s.components * s.byteLength;
    case Lo:
      return i26 * t * 2 / s.components * s.byteLength;
    case Ml:
      return i26 * t * 3 / s.components * s.byteLength;
    case Je:
      return i26 * t * 4 / s.components * s.byteLength;
    case Do:
      return i26 * t * 4 / s.components * s.byteLength;
    case Qs:
    case js:
      return Math.floor((i26 + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case tr:
    case er:
      return Math.floor((i26 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Fo:
    case Bo:
      return Math.max(i26, 16) * Math.max(t, 8) / 4;
    case Uo:
    case No:
      return Math.max(i26, 8) * Math.max(t, 8) / 2;
    case Oo:
    case ko:
      return Math.floor((i26 + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case zo:
      return Math.floor((i26 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Ho:
      return Math.floor((i26 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Go:
      return Math.floor((i26 + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case Vo:
      return Math.floor((i26 + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case Wo:
      return Math.floor((i26 + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case Xo:
      return Math.floor((i26 + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case Yo:
      return Math.floor((i26 + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case qo:
      return Math.floor((i26 + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case Zo:
      return Math.floor((i26 + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case $o:
      return Math.floor((i26 + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case Jo:
      return Math.floor((i26 + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case Ko:
      return Math.floor((i26 + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case Qo:
      return Math.floor((i26 + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case jo:
      return Math.floor((i26 + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case ta:
      return Math.floor((i26 + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case ea:
    case na:
    case ia:
      return Math.ceil(i26 / 4) * Math.ceil(t / 4) * 16;
    case sa:
    case ra:
      return Math.ceil(i26 / 4) * Math.ceil(t / 4) * 8;
    case oa:
    case aa:
      return Math.ceil(i26 / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function rd(i26) {
  switch (i26) {
    case an:
    case gl:
      return { byteLength: 1, components: 1 };
    case qi:
    case xl:
    case $e:
      return { byteLength: 2, components: 1 };
    case Co:
    case Po:
      return { byteLength: 2, components: 4 };
    case Wn:
    case Ro:
    case fn:
      return { byteLength: 4, components: 1 };
    case _l:
    case yl:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i26}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "180" } }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");
function kh() {
  let i26 = null, t = false, e = null, n = null;
  function s(r, o) {
    e(r, o), n = i26.requestAnimationFrame(s);
  }
  return { start: function() {
    t !== true && e !== null && (n = i26.requestAnimationFrame(s), t = true);
  }, stop: function() {
    i26.cancelAnimationFrame(n), t = false;
  }, setAnimationLoop: function(r) {
    e = r;
  }, setContext: function(r) {
    i26 = r;
  } };
}
function ad(i26) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(a, c) {
    let l = a.array, h = a.usage, d = l.byteLength, m = i26.createBuffer();
    i26.bindBuffer(c, m), i26.bufferData(c, l, h), a.onUploadCallback();
    let g;
    if (l instanceof Float32Array) g = i26.FLOAT;
    else if (typeof Float16Array < "u" && l instanceof Float16Array) g = i26.HALF_FLOAT;
    else if (l instanceof Uint16Array) a.isFloat16BufferAttribute ? g = i26.HALF_FLOAT : g = i26.UNSIGNED_SHORT;
    else if (l instanceof Int16Array) g = i26.SHORT;
    else if (l instanceof Uint32Array) g = i26.UNSIGNED_INT;
    else if (l instanceof Int32Array) g = i26.INT;
    else if (l instanceof Int8Array) g = i26.BYTE;
    else if (l instanceof Uint8Array) g = i26.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray) g = i26.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
    return { buffer: m, type: g, bytesPerElement: l.BYTES_PER_ELEMENT, version: a.version, size: d };
  }
  function n(a, c, l) {
    let h = c.array, d = c.updateRanges;
    if (i26.bindBuffer(l, a), d.length === 0) i26.bufferSubData(l, 0, h);
    else {
      d.sort((g, y) => g.start - y.start);
      let m = 0;
      for (let g = 1; g < d.length; g++) {
        let y = d[m], S = d[g];
        S.start <= y.start + y.count + 1 ? y.count = Math.max(y.count, S.start + S.count - y.start) : (++m, d[m] = S);
      }
      d.length = m + 1;
      for (let g = 0, y = d.length; g < y; g++) {
        let S = d[g];
        i26.bufferSubData(l, S.start * h.BYTES_PER_ELEMENT, h, S.start, S.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function s(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), t.get(a);
  }
  function r(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    let c = t.get(a);
    c && (i26.deleteBuffer(c.buffer), t.delete(a));
  }
  function o(a, c) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      let h = t.get(a);
      (!h || h.version < a.version) && t.set(a, { buffer: a.buffer, type: a.type, bytesPerElement: a.elementSize, version: a.version });
      return;
    }
    let l = t.get(a);
    if (l === void 0) t.set(a, e(a, c));
    else if (l.version < a.version) {
      if (l.size !== a.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(l.buffer, a, c), l.version = a.version;
    }
  }
  return { get: s, remove: r, update: o };
}
var ld = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, cd = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, hd = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, ud = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, dd = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, fd = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, pd = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, md = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, gd = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, xd = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, _d = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, yd = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, vd = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Md = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Sd = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, bd = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Td = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Ed = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, wd = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Ad = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Rd = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Cd = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Pd = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, Id = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Ld = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, Dd = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Ud = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Fd = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Nd = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Bd = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Od = "gl_FragColor = linearToOutputTexel( gl_FragColor );", kd = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, zd = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, Hd = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Gd = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Vd = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Wd = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, Xd = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Yd = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, qd = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Zd = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, $d = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, Jd = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Kd = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Qd = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, jd = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, tf = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, ef = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, nf = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, sf = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, rf = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, of = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, af = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, lf = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, cf = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, hf = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, uf = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, df = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, ff = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, pf = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, mf = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, gf = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, xf = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, _f = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, yf = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, vf = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Mf = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Sf = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, bf = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Tf = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Ef = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, wf = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Af = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Rf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Cf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Pf = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, If = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Lf = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Df = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Uf = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Ff = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Nf = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Bf = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, Of = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, kf = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, zf = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Hf = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Gf = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Vf = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Wf = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, Xf = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, Yf = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, qf = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Zf = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, $f = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, Jf = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Kf = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, Qf = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, jf = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, tp = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, ep = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, np = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, ip = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, sp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, rp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, op = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, ap = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, lp = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, cp = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, hp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, up = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, dp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, fp = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, pp = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, mp = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, gp = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, xp = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, _p = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, yp = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, vp = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Mp = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Sp = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, bp = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Tp = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Ep = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, wp = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Ap = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Rp = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Cp = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, Pp = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Ip = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Lp = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Dp = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Up = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Fp = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Np = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Bp = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Op = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, kp = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, zp = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Hp = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, $t = { alphahash_fragment: ld, alphahash_pars_fragment: cd, alphamap_fragment: hd, alphamap_pars_fragment: ud, alphatest_fragment: dd, alphatest_pars_fragment: fd,
 aomap_fragment: pd, aomap_pars_fragment: md, batching_pars_vertex: gd, batching_vertex: xd, begin_vertex: _d, beginnormal_vertex: yd, bsdfs: vd,
 iridescence_fragment: Md, bumpmap_pars_fragment: Sd, clipping_planes_fragment: bd, clipping_planes_pars_fragment: Td, clipping_planes_pars_vertex: Ed,
 clipping_planes_vertex: wd, color_fragment: Ad, color_pars_fragment: Rd, color_pars_vertex: Cd, color_vertex: Pd, common: Id, cube_uv_reflection_fragment: Ld,
 defaultnormal_vertex: Dd, displacementmap_pars_vertex: Ud, displacementmap_vertex: Fd, emissivemap_fragment: Nd, emissivemap_pars_fragment: Bd,
 colorspace_fragment: Od, colorspace_pars_fragment: kd, envmap_fragment: zd, envmap_common_pars_fragment: Hd, envmap_pars_fragment: Gd, envmap_pars_vertex: Vd,
 envmap_physical_pars_fragment: tf, envmap_vertex: Wd, fog_vertex: Xd, fog_pars_vertex: Yd, fog_fragment: qd, fog_pars_fragment: Zd, gradientmap_pars_fragment: $d,
 lightmap_pars_fragment: Jd, lights_lambert_fragment: Kd, lights_lambert_pars_fragment: Qd, lights_pars_begin: jd, lights_toon_fragment: ef,
 lights_toon_pars_fragment: nf, lights_phong_fragment: sf, lights_phong_pars_fragment: rf, lights_physical_fragment: of, lights_physical_pars_fragment: af,
 lights_fragment_begin: lf, lights_fragment_maps: cf, lights_fragment_end: hf, logdepthbuf_fragment: uf, logdepthbuf_pars_fragment: df, logdepthbuf_pars_vertex: ff,
 logdepthbuf_vertex: pf, map_fragment: mf, map_pars_fragment: gf, map_particle_fragment: xf, map_particle_pars_fragment: _f, metalnessmap_fragment: yf,
 metalnessmap_pars_fragment: vf, morphinstance_vertex: Mf, morphcolor_vertex: Sf, morphnormal_vertex: bf, morphtarget_pars_vertex: Tf, morphtarget_vertex: Ef,
 normal_fragment_begin: wf, normal_fragment_maps: Af, normal_pars_fragment: Rf, normal_pars_vertex: Cf, normal_vertex: Pf, normalmap_pars_fragment: If,
 clearcoat_normal_fragment_begin: Lf, clearcoat_normal_fragment_maps: Df, clearcoat_pars_fragment: Uf, iridescence_pars_fragment: Ff, opaque_fragment: Nf,
 packing: Bf, premultiplied_alpha_fragment: Of, project_vertex: kf, dithering_fragment: zf, dithering_pars_fragment: Hf, roughnessmap_fragment: Gf,
 roughnessmap_pars_fragment: Vf, shadowmap_pars_fragment: Wf, shadowmap_pars_vertex: Xf, shadowmap_vertex: Yf, shadowmask_pars_fragment: qf,
 skinbase_vertex: Zf, skinning_pars_vertex: $f, skinning_vertex: Jf, skinnormal_vertex: Kf, specularmap_fragment: Qf, specularmap_pars_fragment: jf,
 tonemapping_fragment: tp, tonemapping_pars_fragment: ep, transmission_fragment: np, transmission_pars_fragment: ip, uv_pars_fragment: sp, uv_pars_vertex: rp,
 uv_vertex: op, worldpos_vertex: ap, background_vert: lp, background_frag: cp, backgroundCube_vert: hp, backgroundCube_frag: up, cube_vert: dp,
 cube_frag: fp, depth_vert: pp, depth_frag: mp, distanceRGBA_vert: gp, distanceRGBA_frag: xp, equirect_vert: _p, equirect_frag: yp, linedashed_vert: vp,
 linedashed_frag: Mp, meshbasic_vert: Sp, meshbasic_frag: bp, meshlambert_vert: Tp, meshlambert_frag: Ep, meshmatcap_vert: wp, meshmatcap_frag: Ap,
 meshnormal_vert: Rp, meshnormal_frag: Cp, meshphong_vert: Pp, meshphong_frag: Ip, meshphysical_vert: Lp, meshphysical_frag: Dp, meshtoon_vert: Up,
 meshtoon_frag: Fp, points_vert: Np, points_frag: Bp, shadow_vert: Op, shadow_frag: kp, sprite_vert: zp, sprite_frag: Hp }, yt = { common: {
 diffuse: { value: new Nt(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new qt() }, alphaMap: { value: null },
 alphaMapTransform: { value: new qt() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new qt() } },
 envmap: { envMap: { value: null }, envMapRotation: { value: new qt() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 },
 refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new qt() } }, lightmap: {
 lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new qt() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: {
 value: new qt() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new qt() }, normalScale: {
 value: new ht(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new qt() }, displacementScale: {
 value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new qt() } }, metalnessmap: {
 metalnessMap: { value: null }, metalnessMapTransform: { value: new qt() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: {
 value: new qt() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 },
 fogColor: { value: new Nt(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [],
 properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {
}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [],
 properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [],
 properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] },
 spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {
} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {
}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [],
 properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {
}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new Nt(16777215) }, opacity: { value: 1 }, size: {
 value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new qt() }, alphaTest: { value: 0 },
 uvTransform: { value: new qt() } }, sprite: { diffuse: { value: new Nt(16777215) }, opacity: { value: 1 }, center: { value: new ht(0.5, 0.5) },
 rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new qt() }, alphaMap: { value: null }, alphaMapTransform: { value: new qt() },
 alphaTest: { value: 0 } } }, pn = { basic: { uniforms: Ie([yt.common, yt.specularmap, yt.envmap, yt.aomap, yt.lightmap, yt.fog]), vertexShader: $t.meshbasic_vert,
 fragmentShader: $t.meshbasic_frag }, lambert: { uniforms: Ie([yt.common, yt.specularmap, yt.envmap, yt.aomap, yt.lightmap, yt.emissivemap, yt.bumpmap,
 yt.normalmap, yt.displacementmap, yt.fog, yt.lights, { emissive: { value: new Nt(0) } }]), vertexShader: $t.meshlambert_vert, fragmentShader: $t.meshlambert_frag },
 phong: { uniforms: Ie([yt.common, yt.specularmap, yt.envmap, yt.aomap, yt.lightmap, yt.emissivemap, yt.bumpmap, yt.normalmap, yt.displacementmap,
 yt.fog, yt.lights, { emissive: { value: new Nt(0) }, specular: { value: new Nt(1118481) }, shininess: { value: 30 } }]), vertexShader: $t.meshphong_vert,
 fragmentShader: $t.meshphong_frag }, standard: { uniforms: Ie([yt.common, yt.envmap, yt.aomap, yt.lightmap, yt.emissivemap, yt.bumpmap, yt.normalmap,
 yt.displacementmap, yt.roughnessmap, yt.metalnessmap, yt.fog, yt.lights, { emissive: { value: new Nt(0) }, roughness: { value: 1 }, metalness: {
 value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: $t.meshphysical_vert, fragmentShader: $t.meshphysical_frag }, toon: { uniforms: Ie([yt.common,
 yt.aomap, yt.lightmap, yt.emissivemap, yt.bumpmap, yt.normalmap, yt.displacementmap, yt.gradientmap, yt.fog, yt.lights, { emissive: { value: new Nt(0) } }]),
 vertexShader: $t.meshtoon_vert, fragmentShader: $t.meshtoon_frag }, matcap: { uniforms: Ie([yt.common, yt.bumpmap, yt.normalmap, yt.displacementmap,
 yt.fog, { matcap: { value: null } }]), vertexShader: $t.meshmatcap_vert, fragmentShader: $t.meshmatcap_frag }, points: { uniforms: Ie([yt.points,
 yt.fog]), vertexShader: $t.points_vert, fragmentShader: $t.points_frag }, dashed: { uniforms: Ie([yt.common, yt.fog, { scale: { value: 1 },
 dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: $t.linedashed_vert, fragmentShader: $t.linedashed_frag }, depth: { uniforms: Ie([yt.common,
 yt.displacementmap]), vertexShader: $t.depth_vert, fragmentShader: $t.depth_frag }, normal: { uniforms: Ie([yt.common, yt.bumpmap, yt.normalmap,
 yt.displacementmap, { opacity: { value: 1 } }]), vertexShader: $t.meshnormal_vert, fragmentShader: $t.meshnormal_frag }, sprite: { uniforms: Ie([yt.sprite,
 yt.fog]), vertexShader: $t.sprite_vert, fragmentShader: $t.sprite_frag }, background: { uniforms: { uvTransform: { value: new qt() }, t2D: {
 value: null }, backgroundIntensity: { value: 1 } }, vertexShader: $t.background_vert, fragmentShader: $t.background_frag }, backgroundCube: {
 uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: {
 value: new qt() } }, vertexShader: $t.backgroundCube_vert, fragmentShader: $t.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null },
 tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: $t.cube_vert, fragmentShader: $t.cube_frag }, equirect: { uniforms: { tEquirect: {
 value: null } }, vertexShader: $t.equirect_vert, fragmentShader: $t.equirect_frag }, distanceRGBA: { uniforms: Ie([yt.common, yt.displacementmap,
 { referencePosition: { value: new k() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: $t.distanceRGBA_vert, fragmentShader: $t.distanceRGBA_frag },
 shadow: { uniforms: Ie([yt.lights, yt.fog, { color: { value: new Nt(0) }, opacity: { value: 1 } }]), vertexShader: $t.shadow_vert, fragmentShader: $t.shadow_frag } };
pn.physical = { uniforms: Ie([pn.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new qt() },
 clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new qt() }, clearcoatNormalScale: { value: new ht(1, 1) }, clearcoatRoughness: {
 value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new qt() }, dispersion: { value: 0 }, iridescence: {
 value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new qt() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: {
 value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new qt() },
 sheen: { value: 0 }, sheenColor: { value: new Nt(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new qt() }, sheenRoughness: {
 value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new qt() }, transmission: { value: 0 }, transmissionMap: {
 value: null }, transmissionMapTransform: { value: new qt() }, transmissionSamplerSize: { value: new ht() }, transmissionSamplerMap: { value: null },
 thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new qt() }, attenuationDistance: { value: 0 }, attenuationColor: {
 value: new Nt(0) }, specularColor: { value: new Nt(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new qt() },
 specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new qt() }, anisotropyVector: {
 value: new ht() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new qt() } }]), vertexShader: $t.meshphysical_vert, fragmentShader: $t.meshphysical_frag };
var la = { r: 0, b: 0, g: 0 }, mi = new rn(), Gp = new ce();
function Vp(i26, t, e, n, s, r, o) {
  let a = new Nt(0), c = r === true ? 0 : 1, l, h, d = null, m = 0, g = null;
  function y(v) {
    let M = v.isScene === true ? v.background : null;
    return M && M.isTexture && (M = (v.backgroundBlurriness > 0 ? e : t).get(M)), M;
  }
  function S(v) {
    let M = false, C = y(v);
    C === null ? u(a, c) : C && C.isColor && (u(C, 1), M = true);
    let I = i26.xr.getEnvironmentBlendMode();
    I === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : I === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (i26.autoClear || M) && (n.buffers.depth.setTest(true),
 n.buffers.depth.setMask(true), n.buffers.color.setMask(true), i26.clear(i26.autoClearColor, i26.autoClearDepth, i26.autoClearStencil));
  }
  function p(v, M) {
    let C = y(M);
    C && (C.isCubeTexture || C.mapping === Js) ? (h === void 0 && (h = new nt(new hn(1, 1, 1), new xe({ name: "BackgroundCubeMaterial", uniforms: pi(pn.backgroundCube.uniforms),
 vertexShader: pn.backgroundCube.vertexShader, fragmentShader: pn.backgroundCube.fragmentShader, side: Ae, depthTest: false, depthWrite: false,
 fog: false, allowOverride: false })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(I,
 f, B) {
      this.matrixWorld.copyPosition(B.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), s.update(h)), mi.copy(M.backgroundRotation), mi.x *= -1, mi.y *= -1, mi.z *= -1, C.isCubeTexture && C.isRenderTargetTexture === false && (mi.y *= -1,
 mi.z *= -1), h.material.uniforms.envMap.value = C, h.material.uniforms.flipEnvMap.value = C.isCubeTexture && C.isRenderTargetTexture === false ? -1 : 1,
 h.material.uniforms.backgroundBlurriness.value = M.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = M.backgroundIntensity,
 h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gp.makeRotationFromEuler(mi)), h.material.toneMapped = Qt.getTransfer(C.colorSpace) !== te,
 (d !== C || m !== C.version || g !== i26.toneMapping) && (h.material.needsUpdate = true, d = C, m = C.version, g = i26.toneMapping), h.layers.enableAll(),
 v.unshift(h, h.geometry, h.material, 0, 0, null)) : C && C.isTexture && (l === void 0 && (l = new nt(new Ge(2, 2), new xe({ name: "BackgroundMaterial",
 uniforms: pi(pn.background.uniforms), vertexShader: pn.background.vertexShader, fragmentShader: pn.background.fragmentShader, side: Sn, depthTest: false,
 depthWrite: false, fog: false, allowOverride: false })), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", { get: function() {

      return this.uniforms.t2D.value;
    } }), s.update(l)), l.material.uniforms.t2D.value = C, l.material.uniforms.backgroundIntensity.value = M.backgroundIntensity, l.material.toneMapped = Qt.getTransfer(C.colorSpace) !== te,
 C.matrixAutoUpdate === true && C.updateMatrix(), l.material.uniforms.uvTransform.value.copy(C.matrix), (d !== C || m !== C.version || g !== i26.toneMapping) && (l.material.needsUpdate = true,
 d = C, m = C.version, g = i26.toneMapping), l.layers.enableAll(), v.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function u(v, M) {
    v.getRGB(la, Rl(i26)), n.buffers.color.setClear(la.r, la.g, la.b, M, o);
  }
  function E() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose(), h = void 0), l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0);
  }
  return { getClearColor: function() {
    return a;
  }, setClearColor: function(v, M = 1) {
    a.set(v), c = M, u(a, c);
  }, getClearAlpha: function() {
    return c;
  }, setClearAlpha: function(v) {
    c = v, u(a, c);
  }, render: S, addToRenderList: p, dispose: E };
}
function Wp(i26, t) {
  let e = i26.getParameter(i26.MAX_VERTEX_ATTRIBS), n = {}, s = m(null), r = s, o = false;
  function a(w, _, x, P, b) {
    let F = false, O = d(P, x, _);
    r !== O && (r = O, l(r.object)), F = g(w, P, x, b), F && y(w, P, x, b), b !== null && t.update(b, i26.ELEMENT_ARRAY_BUFFER), (F || o) && (o = false,
 M(w, _, x, P), b !== null && i26.bindBuffer(i26.ELEMENT_ARRAY_BUFFER, t.get(b).buffer));
  }
  function c() {
    return i26.createVertexArray();
  }
  function l(w) {
    return i26.bindVertexArray(w);
  }
  function h(w) {
    return i26.deleteVertexArray(w);
  }
  function d(w, _, x) {
    let P = x.wireframe === true, b = n[w.id];
    b === void 0 && (b = {}, n[w.id] = b);
    let F = b[_.id];
    F === void 0 && (F = {}, b[_.id] = F);
    let O = F[P];
    return O === void 0 && (O = m(c()), F[P] = O), O;
  }
  function m(w) {
    let _ = [], x = [], P = [];
    for (let b = 0; b < e; b++) _[b] = 0, x[b] = 0, P[b] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: _, enabledAttributes: x, attributeDivisors: P, object: w, attributes: {
}, index: null };
  }
  function g(w, _, x, P) {
    let b = r.attributes, F = _.attributes, O = 0, D = x.getAttributes();
    for (let U in D) if (D[U].location >= 0) {
      let Q = b[U], st = F[U];
      if (st === void 0 && (U === "instanceMatrix" && w.instanceMatrix && (st = w.instanceMatrix), U === "instanceColor" && w.instanceColor && (st = w.instanceColor)),
 Q === void 0 || Q.attribute !== st || st && Q.data !== st.data) return true;
      O++;
    }
    return r.attributesNum !== O || r.index !== P;
  }
  function y(w, _, x, P) {
    let b = {}, F = _.attributes, O = 0, D = x.getAttributes();
    for (let U in D) if (D[U].location >= 0) {
      let Q = F[U];
      Q === void 0 && (U === "instanceMatrix" && w.instanceMatrix && (Q = w.instanceMatrix), U === "instanceColor" && w.instanceColor && (Q = w.instanceColor));
      let st = {};
      st.attribute = Q, Q && Q.data && (st.data = Q.data), b[U] = st, O++;
    }
    r.attributes = b, r.attributesNum = O, r.index = P;
  }
  function S() {
    let w = r.newAttributes;
    for (let _ = 0, x = w.length; _ < x; _++) w[_] = 0;
  }
  function p(w) {
    u(w, 0);
  }
  function u(w, _) {
    let x = r.newAttributes, P = r.enabledAttributes, b = r.attributeDivisors;
    x[w] = 1, P[w] === 0 && (i26.enableVertexAttribArray(w), P[w] = 1), b[w] !== _ && (i26.vertexAttribDivisor(w, _), b[w] = _);
  }
  function E() {
    let w = r.newAttributes, _ = r.enabledAttributes;
    for (let x = 0, P = _.length; x < P; x++) _[x] !== w[x] && (i26.disableVertexAttribArray(x), _[x] = 0);
  }
  function v(w, _, x, P, b, F, O) {
    O === true ? i26.vertexAttribIPointer(w, _, x, b, F) : i26.vertexAttribPointer(w, _, x, P, b, F);
  }
  function M(w, _, x, P) {
    S();
    let b = P.attributes, F = x.getAttributes(), O = _.defaultAttributeValues;
    for (let D in F) {
      let U = F[D];
      if (U.location >= 0) {
        let X = b[D];
        if (X === void 0 && (D === "instanceMatrix" && w.instanceMatrix && (X = w.instanceMatrix), D === "instanceColor" && w.instanceColor && (X = w.instanceColor)),
 X !== void 0) {
          let Q = X.normalized, st = X.itemSize, Mt = t.get(X);
          if (Mt === void 0) continue;
          let bt = Mt.buffer, Tt = Mt.type, Rt = Mt.bytesPerElement, $ = Tt === i26.INT || Tt === i26.UNSIGNED_INT || X.gpuType === Ro;
          if (X.isInterleavedBufferAttribute) {
            let et = X.data, lt = et.stride, ct = X.offset;
            if (et.isInstancedInterleavedBuffer) {
              for (let ot = 0; ot < U.locationSize; ot++) u(U.location + ot, et.meshPerAttribute);
              w.isInstancedMesh !== true && P._maxInstanceCount === void 0 && (P._maxInstanceCount = et.meshPerAttribute * et.count);
            } else for (let ot = 0; ot < U.locationSize; ot++) p(U.location + ot);
            i26.bindBuffer(i26.ARRAY_BUFFER, bt);
            for (let ot = 0; ot < U.locationSize; ot++) v(U.location + ot, st / U.locationSize, Tt, Q, lt * Rt, (ct + st / U.locationSize * ot) * Rt,
 $);
          } else {
            if (X.isInstancedBufferAttribute) {
              for (let et = 0; et < U.locationSize; et++) u(U.location + et, X.meshPerAttribute);
              w.isInstancedMesh !== true && P._maxInstanceCount === void 0 && (P._maxInstanceCount = X.meshPerAttribute * X.count);
            } else for (let et = 0; et < U.locationSize; et++) p(U.location + et);
            i26.bindBuffer(i26.ARRAY_BUFFER, bt);
            for (let et = 0; et < U.locationSize; et++) v(U.location + et, st / U.locationSize, Tt, Q, st * Rt, st / U.locationSize * et * Rt,
 $);
          }
        } else if (O !== void 0) {
          let Q = O[D];
          if (Q !== void 0) switch (Q.length) {
            case 2:
              i26.vertexAttrib2fv(U.location, Q);
              break;
            case 3:
              i26.vertexAttrib3fv(U.location, Q);
              break;
            case 4:
              i26.vertexAttrib4fv(U.location, Q);
              break;
            default:
              i26.vertexAttrib1fv(U.location, Q);
          }
        }
      }
    }
    E();
  }
  function C() {
    B();
    for (let w in n) {
      let _ = n[w];
      for (let x in _) {
        let P = _[x];
        for (let b in P) h(P[b].object), delete P[b];
        delete _[x];
      }
      delete n[w];
    }
  }
  function I(w) {
    if (n[w.id] === void 0) return;
    let _ = n[w.id];
    for (let x in _) {
      let P = _[x];
      for (let b in P) h(P[b].object), delete P[b];
      delete _[x];
    }
    delete n[w.id];
  }
  function f(w) {
    for (let _ in n) {
      let x = n[_];
      if (x[w.id] === void 0) continue;
      let P = x[w.id];
      for (let b in P) h(P[b].object), delete P[b];
      delete x[w.id];
    }
  }
  function B() {
    A(), o = true, r !== s && (r = s, l(r.object));
  }
  function A() {
    s.geometry = null, s.program = null, s.wireframe = false;
  }
  return { setup: a, reset: B, resetDefaultState: A, dispose: C, releaseStatesOfGeometry: I, releaseStatesOfProgram: f, initAttributes: S, enableAttribute: p,
 disableUnusedAttributes: E };
}
function Xp(i26, t, e) {
  let n;
  function s(l) {
    n = l;
  }
  function r(l, h) {
    i26.drawArrays(n, l, h), e.update(h, n, 1);
  }
  function o(l, h, d) {
    d !== 0 && (i26.drawArraysInstanced(n, l, h, d), e.update(h, n, d));
  }
  function a(l, h, d) {
    if (d === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, h, 0, d);
    let g = 0;
    for (let y = 0; y < d; y++) g += h[y];
    e.update(g, n, 1);
  }
  function c(l, h, d, m) {
    if (d === 0) return;
    let g = t.get("WEBGL_multi_draw");
    if (g === null) for (let y = 0; y < l.length; y++) o(l[y], h[y], m[y]);
    else {
      g.multiDrawArraysInstancedWEBGL(n, l, 0, h, 0, m, 0, d);
      let y = 0;
      for (let S = 0; S < d; S++) y += h[S] * m[S];
      e.update(y, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = c;
}
function Yp(i26, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === true) {
      let f = t.get("EXT_texture_filter_anisotropic");
      s = i26.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function o(f) {
    return !(f !== Je && n.convert(f) !== i26.getParameter(i26.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(f) {
    let B = f === $e && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(f !== an && n.convert(f) !== i26.getParameter(i26.IMPLEMENTATION_COLOR_READ_TYPE) && f !== fn && !B);
  }
  function c(f) {
    if (f === "highp") {
      if (i26.getShaderPrecisionFormat(i26.VERTEX_SHADER, i26.HIGH_FLOAT).precision > 0 && i26.getShaderPrecisionFormat(i26.FRAGMENT_SHADER,
 i26.HIGH_FLOAT).precision > 0) return "highp";
      f = "mediump";
    }
    return f === "mediump" && i26.getShaderPrecisionFormat(i26.VERTEX_SHADER, i26.MEDIUM_FLOAT).precision > 0 && i26.getShaderPrecisionFormat(i26.FRAGMENT_SHADER,
 i26.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = e.precision !== void 0 ? e.precision : "highp", h = c(l);
  h !== l && (console.warn("THREE.WebGLRenderer:", l, "not supported, using", h, "instead."), l = h);
  let d = e.logarithmicDepthBuffer === true, m = e.reversedDepthBuffer === true && t.has("EXT_clip_control"), g = i26.getParameter(i26.MAX_TEXTURE_IMAGE_UNITS),
 y = i26.getParameter(i26.MAX_VERTEX_TEXTURE_IMAGE_UNITS), S = i26.getParameter(i26.MAX_TEXTURE_SIZE), p = i26.getParameter(i26.MAX_CUBE_MAP_TEXTURE_SIZE),
 u = i26.getParameter(i26.MAX_VERTEX_ATTRIBS), E = i26.getParameter(i26.MAX_VERTEX_UNIFORM_VECTORS), v = i26.getParameter(i26.MAX_VARYING_VECTORS),
 M = i26.getParameter(i26.MAX_FRAGMENT_UNIFORM_VECTORS), C = y > 0, I = i26.getParameter(i26.MAX_SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: c, textureFormatReadable: o, textureTypeReadable: a, precision: l, logarithmicDepthBuffer: d,
 reversedDepthBuffer: m, maxTextures: g, maxVertexTextures: y, maxTextureSize: S, maxCubemapSize: p, maxAttributes: u, maxVertexUniforms: E,
 maxVaryings: v, maxFragmentUniforms: M, vertexTextures: C, maxSamples: I };
}
function qp(i26) {
  let t = this, e = null, n = 0, s = false, r = false, o = new cn(), a = new qt(), c = { value: null, needsUpdate: false };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(d, m) {
    let g = d.length !== 0 || m || n !== 0 || s;
    return s = m, n = d.length, g;
  }, this.beginShadows = function() {
    r = true, h(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(d, m) {
    e = h(d, m, 0);
  }, this.setState = function(d, m, g) {
    let y = d.clippingPlanes, S = d.clipIntersection, p = d.clipShadows, u = i26.get(d);
    if (!s || y === null || y.length === 0 || r && !p) r ? h(null) : l();
    else {
      let E = r ? 0 : n, v = E * 4, M = u.clippingState || null;
      c.value = M, M = h(y, m, v, g);
      for (let C = 0; C !== v; ++C) M[C] = e[C];
      u.clippingState = M, this.numIntersection = S ? this.numPlanes : 0, this.numPlanes += E;
    }
  };
  function l() {
    c.value !== e && (c.value = e, c.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(d, m, g, y) {
    let S = d !== null ? d.length : 0, p = null;
    if (S !== 0) {
      if (p = c.value, y !== true || p === null) {
        let u = g + S * 4, E = m.matrixWorldInverse;
        a.getNormalMatrix(E), (p === null || p.length < u) && (p = new Float32Array(u));
        for (let v = 0, M = g; v !== S; ++v, M += 4) o.copy(d[v]).applyMatrix4(E, a), o.normal.toArray(p, M), p[M + 3] = o.constant;
      }
      c.value = p, c.needsUpdate = true;
    }
    return t.numPlanes = S, t.numIntersection = 0, p;
  }
}
function Zp(i26) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(o, a) {
    return a === Eo ? o.mapping = di : a === wo && (o.mapping = fi), o;
  }
  function n(o) {
    if (o && o.isTexture) {
      let a = o.mapping;
      if (a === Eo || a === wo) if (t.has(o)) {
        let c = t.get(o).texture;
        return e(c, o.mapping);
      } else {
        let c = o.image;
        if (c && c.height > 0) {
          let l = new Wr(c.height);
          return l.fromEquirectangularTexture(i26, o), t.set(o, l), o.addEventListener("dispose", s), e(l.texture, o.mapping);
        } else return null;
      }
    }
    return o;
  }
  function s(o) {
    let a = o.target;
    a.removeEventListener("dispose", s);
    let c = t.get(a);
    c !== void 0 && (t.delete(a), c.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: n, dispose: r };
}
var Qi = 4, gh = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], _i = 20, Dl = new hi(), xh = new Nt(), Ul = null, Fl = 0, Nl = 0, Bl = false, xi = (1 + Math.sqrt(5)) / 2,
 Ki = 1 / xi, _h = [new k(-xi, Ki, 0), new k(xi, Ki, 0), new k(-Ki, 0, xi), new k(Ki, 0, xi), new k(0, xi, -Ki), new k(0, xi, Ki), new k(-1,
 1, -1), new k(1, 1, -1), new k(-1, 1, 1), new k(1, 1, 1)], $p = new k(), ts = class {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [],
 this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  fromScene(t, e = 0, n = 0.1, s = 100, r = {}) {
    let { size: o = 256, position: a = $p } = r;
    Ul = this._renderer.getRenderTarget(), Fl = this._renderer.getActiveCubeFace(), Nl = this._renderer.getActiveMipmapLevel(), Bl = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false, this._setSize(o);
    let c = this._allocateTargets();
    return c.depthBuffer = true, this._sceneToCubeUV(t, n, s, c, a), e > 0 && this._blur(c, 0, 0, e), this._applyPMREM(c), this._cleanup(c),
 c;
  }
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Mh(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = vh(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++) this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(Ul, Fl, Nl), this._renderer.xr.enabled = Bl, t.scissorTest = false, ca(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === di || t.mapping === fi ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4),
 Ul = this._renderer.getRenderTarget(), Fl = this._renderer.getActiveCubeFace(), Nl = this._renderer.getActiveMipmapLevel(), Bl = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false;
    let n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    let t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = { magFilter: nn, minFilter: nn, generateMipmaps: false, type: $e,
 format: Je, colorSpace: ii, depthBuffer: false }, s = yh(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = yh(t, e, n);
      let { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Jp(r)), this._blurMaterial = Kp(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    let e = new nt(this._lodPlanes[0], t);
    this._renderer.compile(e, Dl);
  }
  _sceneToCubeUV(t, e, n, s, r) {
    let c = new Te(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], d = this._renderer, m = d.autoClear, g = d.toneMapping;
    d.getClearColor(xh), d.toneMapping = En, d.autoClear = false, d.state.buffers.depth.getReversed() && (d.setRenderTarget(s), d.clearDepth(),
 d.setRenderTarget(null));
    let S = new fe({ name: "PMREM.Background", side: Ae, depthWrite: false, depthTest: false }), p = new nt(new hn(), S), u = false, E = t.background;
    E ? E.isColor && (S.color.copy(E), t.background = null, u = true) : (S.color.copy(xh), u = true);
    for (let v = 0; v < 6; v++) {
      let M = v % 3;
      M === 0 ? (c.up.set(0, l[v], 0), c.position.set(r.x, r.y, r.z), c.lookAt(r.x + h[v], r.y, r.z)) : M === 1 ? (c.up.set(0, 0, l[v]), c.position.set(r.x,
 r.y, r.z), c.lookAt(r.x, r.y + h[v], r.z)) : (c.up.set(0, l[v], 0), c.position.set(r.x, r.y, r.z), c.lookAt(r.x, r.y, r.z + h[v]));
      let C = this._cubeSize;
      ca(s, M * C, v > 2 ? C : 0, C, C), d.setRenderTarget(s), u && d.render(p, c), d.render(t, c);
    }
    p.geometry.dispose(), p.material.dispose(), d.toneMapping = g, d.autoClear = m, t.background = E;
  }
  _textureToCubeUV(t, e) {
    let n = this._renderer, s = t.mapping === di || t.mapping === fi;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = Mh()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = vh());
    let r = s ? this._cubemapMaterial : this._equirectMaterial, o = new nt(this._lodPlanes[0], r), a = r.uniforms;
    a.envMap.value = t;
    let c = this._cubeSize;
    ca(e, 0, 0, 3 * c, 2 * c), n.setRenderTarget(e), n.render(o, Dl);
  }
  _applyPMREM(t) {
    let e = this._renderer, n = e.autoClear;
    e.autoClear = false;
    let s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      let o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), a = _h[(s - r - 1) % _h.length];
      this._blur(t, r - 1, r, o, a);
    }
    e.autoClear = n;
  }
  _blur(t, e, n, s, r) {
    let o = this._pingPongRenderTarget;
    this._halfBlur(t, o, e, n, s, "latitudinal", r), this._halfBlur(o, t, n, n, s, "longitudinal", r);
  }
  _halfBlur(t, e, n, s, r, o, a) {
    let c = this._renderer, l = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
    let h = 3, d = new nt(this._lodPlanes[s], l), m = l.uniforms, g = this._sizeLods[n] - 1, y = isFinite(r) ? Math.PI / (2 * g) : 2 * Math.PI / (2 * _i - 1),
 S = r / y, p = isFinite(r) ? 1 + Math.floor(h * S) : _i;
    p > _i && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${_i}`);
    let u = [], E = 0;
    for (let f = 0; f < _i; ++f) {
      let B = f / S, A = Math.exp(-B * B / 2);
      u.push(A), f === 0 ? E += A : f < p && (E += 2 * A);
    }
    for (let f = 0; f < u.length; f++) u[f] = u[f] / E;
    m.envMap.value = t.texture, m.samples.value = p, m.weights.value = u, m.latitudinal.value = o === "latitudinal", a && (m.poleAxis.value = a);
    let { _lodMax: v } = this;
    m.dTheta.value = y, m.mipInt.value = v - n;
    let M = this._sizeLods[s], C = 3 * M * (s > v - Qi ? s - v + Qi : 0), I = 4 * (this._cubeSize - M);
    ca(e, C, I, 3 * M, 2 * M), c.setRenderTarget(e), c.render(d, Dl);
  }
};
function Jp(i26) {
  let t = [], e = [], n = [], s = i26, r = i26 - Qi + 1 + gh.length;
  for (let o = 0; o < r; o++) {
    let a = Math.pow(2, s);
    e.push(a);
    let c = 1 / a;
    o > i26 - Qi ? c = gh[o - i26 + Qi - 1] : o === 0 && (c = 0), n.push(c);
    let l = 1 / (a - 2), h = -l, d = 1 + l, m = [h, h, d, h, d, d, h, h, d, d, h, d], g = 6, y = 6, S = 3, p = 2, u = 1, E = new Float32Array(S * y * g),
 v = new Float32Array(p * y * g), M = new Float32Array(u * y * g);
    for (let I = 0; I < g; I++) {
      let f = I % 3 * 2 / 3 - 1, B = I > 2 ? 0 : -1, A = [f, B, 0, f + 2 / 3, B, 0, f + 2 / 3, B + 1, 0, f, B, 0, f + 2 / 3, B + 1, 0, f, B + 1,
 0];
      E.set(A, S * y * I), v.set(m, p * y * I);
      let w = [I, I, I, I, I, I];
      M.set(w, u * y * I);
    }
    let C = new be();
    C.setAttribute("position", new Ee(E, S)), C.setAttribute("uv", new Ee(v, p)), C.setAttribute("faceIndex", new Ee(M, u)), t.push(C), s > Qi && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function yh(i26, t, e) {
  let n = new Pe(i26, t, e);
  return n.texture.mapping = Js, n.texture.name = "PMREM.cubeUv", n.scissorTest = true, n;
}
function ca(i26, t, e, n, s) {
  i26.viewport.set(t, e, n, s), i26.scissor.set(t, e, n, s);
}
function Kp(i26, t, e) {
  let n = new Float32Array(_i), s = new k(0, 1, 0);
  return new xe({ name: "SphericalGaussianBlur", defines: { n: _i, CUBEUV_TEXEL_WIDTH: 1 / t, CUBEUV_TEXEL_HEIGHT: 1 / e, CUBEUV_MAX_MIP: `${i26}.0` },
 uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: {
 value: 0 }, poleAxis: { value: s } }, vertexShader: ql(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`, blending: on, depthTest: false, depthWrite: false });
}
function vh() {
  return new xe({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: ql(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`, blending: on, depthTest: false, depthWrite: false });
}
function Mh() {
  return new xe({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: ql(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: on, depthTest: false, depthWrite: false });
}
function ql() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function Qp(i26) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(a) {
    if (a && a.isTexture) {
      let c = a.mapping, l = c === Eo || c === wo, h = c === di || c === fi;
      if (l || h) {
        let d = t.get(a), m = d !== void 0 ? d.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== m) return e === null && (e = new ts(i26)), d = l ? e.fromEquirectangular(a, d) : e.fromCubemap(a,
 d), d.texture.pmremVersion = a.pmremVersion, t.set(a, d), d.texture;
        if (d !== void 0) return d.texture;
        {
          let g = a.image;
          return l && g && g.height > 0 || h && g && s(g) ? (e === null && (e = new ts(i26)), d = l ? e.fromEquirectangular(a) : e.fromCubemap(a),
 d.texture.pmremVersion = a.pmremVersion, t.set(a, d), a.addEventListener("dispose", r), d.texture) : null;
        }
      }
    }
    return a;
  }
  function s(a) {
    let c = 0, l = 6;
    for (let h = 0; h < l; h++) a[h] !== void 0 && c++;
    return c === l;
  }
  function r(a) {
    let c = a.target;
    c.removeEventListener("dispose", r);
    let l = t.get(c);
    l !== void 0 && (t.delete(c), l.dispose());
  }
  function o() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return { get: n, dispose: o };
}
function jp(i26) {
  let t = {};
  function e(n) {
    if (t[n] !== void 0) return t[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i26.getExtension("WEBGL_depth_texture") || i26.getExtension("MOZ_WEBGL_depth_texture") || i26.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i26.getExtension("EXT_texture_filter_anisotropic") || i26.getExtension("MOZ_EXT_texture_filter_anisotropic") || i26.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i26.getExtension("WEBGL_compressed_texture_s3tc") || i26.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i26.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i26.getExtension("WEBGL_compressed_texture_pvrtc") || i26.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i26.getExtension(n);
    }
    return t[n] = s, s;
  }
  return { has: function(n) {
    return e(n) !== null;
  }, init: function() {
    e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"),
 e("WEBGL_render_shared_exponent");
  }, get: function(n) {
    let s = e(n);
    return s === null && Fi("THREE.WebGLRenderer: " + n + " extension not supported."), s;
  } };
}
function tm(i26, t, e, n) {
  let s = {}, r = /* @__PURE__ */ new WeakMap();
  function o(d) {
    let m = d.target;
    m.index !== null && t.remove(m.index);
    for (let y in m.attributes) t.remove(m.attributes[y]);
    m.removeEventListener("dispose", o), delete s[m.id];
    let g = r.get(m);
    g && (t.remove(g), r.delete(m)), n.releaseStatesOfGeometry(m), m.isInstancedBufferGeometry === true && delete m._maxInstanceCount, e.memory.geometries--;
  }
  function a(d, m) {
    return s[m.id] === true || (m.addEventListener("dispose", o), s[m.id] = true, e.memory.geometries++), m;
  }
  function c(d) {
    let m = d.attributes;
    for (let g in m) t.update(m[g], i26.ARRAY_BUFFER);
  }
  function l(d) {
    let m = [], g = d.index, y = d.attributes.position, S = 0;
    if (g !== null) {
      let E = g.array;
      S = g.version;
      for (let v = 0, M = E.length; v < M; v += 3) {
        let C = E[v + 0], I = E[v + 1], f = E[v + 2];
        m.push(C, I, I, f, f, C);
      }
    } else if (y !== void 0) {
      let E = y.array;
      S = y.version;
      for (let v = 0, M = E.length / 3 - 1; v < M; v += 3) {
        let C = v + 0, I = v + 1, f = v + 2;
        m.push(C, I, I, f, f, C);
      }
    } else return;
    let p = new (Al(m) ? Es : Ts)(m, 1);
    p.version = S;
    let u = r.get(d);
    u && t.remove(u), r.set(d, p);
  }
  function h(d) {
    let m = r.get(d);
    if (m) {
      let g = d.index;
      g !== null && m.version < g.version && l(d);
    } else l(d);
    return r.get(d);
  }
  return { get: a, update: c, getWireframeAttribute: h };
}
function em(i26, t, e) {
  let n;
  function s(m) {
    n = m;
  }
  let r, o;
  function a(m) {
    r = m.type, o = m.bytesPerElement;
  }
  function c(m, g) {
    i26.drawElements(n, g, r, m * o), e.update(g, n, 1);
  }
  function l(m, g, y) {
    y !== 0 && (i26.drawElementsInstanced(n, g, r, m * o, y), e.update(g, n, y));
  }
  function h(m, g, y) {
    if (y === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, g, 0, r, m, 0, y);
    let p = 0;
    for (let u = 0; u < y; u++) p += g[u];
    e.update(p, n, 1);
  }
  function d(m, g, y, S) {
    if (y === 0) return;
    let p = t.get("WEBGL_multi_draw");
    if (p === null) for (let u = 0; u < m.length; u++) l(m[u] / o, g[u], S[u]);
    else {
      p.multiDrawElementsInstancedWEBGL(n, g, 0, r, m, 0, S, 0, y);
      let u = 0;
      for (let E = 0; E < y; E++) u += g[E] * S[E];
      e.update(u, n, 1);
    }
  }
  this.setMode = s, this.setIndex = a, this.render = c, this.renderInstances = l, this.renderMultiDraw = h, this.renderMultiDrawInstances = d;
}
function nm(i26) {
  let t = { geometries: 0, textures: 0 }, e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, o, a) {
    switch (e.calls++, o) {
      case i26.TRIANGLES:
        e.triangles += a * (r / 3);
        break;
      case i26.LINES:
        e.lines += a * (r / 2);
        break;
      case i26.LINE_STRIP:
        e.lines += a * (r - 1);
        break;
      case i26.LINE_LOOP:
        e.lines += a * r;
        break;
      case i26.POINTS:
        e.points += a * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function s() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return { memory: t, render: e, programs: null, autoReset: true, reset: s, update: n };
}
function im(i26, t, e) {
  let n = /* @__PURE__ */ new WeakMap(), s = new ne();
  function r(o, a, c) {
    let l = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, d = h !== void 0 ? h.length : 0,
 m = n.get(a);
    if (m === void 0 || m.count !== d) {
      let A = function() {
        f.dispose(), n.delete(a), a.removeEventListener("dispose", A);
      };
      m !== void 0 && m.texture.dispose();
      let g = a.morphAttributes.position !== void 0, y = a.morphAttributes.normal !== void 0, S = a.morphAttributes.color !== void 0, p = a.morphAttributes.position || [],
 u = a.morphAttributes.normal || [], E = a.morphAttributes.color || [], v = 0;
      g === true && (v = 1), y === true && (v = 2), S === true && (v = 3);
      let M = a.attributes.position.count * v, C = 1;
      M > t.maxTextureSize && (C = Math.ceil(M / t.maxTextureSize), M = t.maxTextureSize);
      let I = new Float32Array(M * C * 4 * d), f = new Ms(I, M, C, d);
      f.type = fn, f.needsUpdate = true;
      let B = v * 4;
      for (let w = 0; w < d; w++) {
        let _ = p[w], x = u[w], P = E[w], b = M * C * 4 * w;
        for (let F = 0; F < _.count; F++) {
          let O = F * B;
          g === true && (s.fromBufferAttribute(_, F), I[b + O + 0] = s.x, I[b + O + 1] = s.y, I[b + O + 2] = s.z, I[b + O + 3] = 0), y === true && (s.fromBufferAttribute(x,
 F), I[b + O + 4] = s.x, I[b + O + 5] = s.y, I[b + O + 6] = s.z, I[b + O + 7] = 0), S === true && (s.fromBufferAttribute(P, F), I[b + O + 8] = s.x,
 I[b + O + 9] = s.y, I[b + O + 10] = s.z, I[b + O + 11] = P.itemSize === 4 ? s.w : 1);
        }
      }
      m = { count: d, texture: f, size: new ht(M, C) }, n.set(a, m), a.addEventListener("dispose", A);
    }
    if (o.isInstancedMesh === true && o.morphTexture !== null) c.getUniforms().setValue(i26, "morphTexture", o.morphTexture, e);
    else {
      let g = 0;
      for (let S = 0; S < l.length; S++) g += l[S];
      let y = a.morphTargetsRelative ? 1 : 1 - g;
      c.getUniforms().setValue(i26, "morphTargetBaseInfluence", y), c.getUniforms().setValue(i26, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(i26, "morphTargetsTexture", m.texture, e), c.getUniforms().setValue(i26, "morphTargetsTextureSize", m.size);
  }
  return { update: r };
}
function sm(i26, t, e, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(c) {
    let l = n.render.frame, h = c.geometry, d = t.get(c, h);
    if (s.get(d) !== l && (t.update(d), s.set(d, l)), c.isInstancedMesh && (c.hasEventListener("dispose", a) === false && c.addEventListener("dispose",
 a), s.get(c) !== l && (e.update(c.instanceMatrix, i26.ARRAY_BUFFER), c.instanceColor !== null && e.update(c.instanceColor, i26.ARRAY_BUFFER),
 s.set(c, l))), c.isSkinnedMesh) {
      let m = c.skeleton;
      s.get(m) !== l && (m.update(), s.set(m, l));
    }
    return d;
  }
  function o() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function a(c) {
    let l = c.target;
    l.removeEventListener("dispose", a), e.remove(l.instanceMatrix), l.instanceColor !== null && e.remove(l.instanceColor);
  }
  return { update: r, dispose: o };
}
var zh = new Fe(), Sh = new Ps(1, 1), Hh = new Ms(), Gh = new Gr(), Vh = new As(), bh = [], Th = [], Eh = new Float32Array(16), wh = new Float32Array(9),
 Ah = new Float32Array(4);
function es(i26, t, e) {
  let n = i26[0];
  if (n <= 0 || n > 0) return i26;
  let s = t * e, r = bh[s];
  if (r === void 0 && (r = new Float32Array(s), bh[s] = r), t !== 0) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== t; ++o) a += e, i26[o].toArray(r, a);
  }
  return r;
}
function ye(i26, t) {
  if (i26.length !== t.length) return false;
  for (let e = 0, n = i26.length; e < n; e++) if (i26[e] !== t[e]) return false;
  return true;
}
function ve(i26, t) {
  for (let e = 0, n = t.length; e < n; e++) i26[e] = t[e];
}
function da(i26, t) {
  let e = Th[t];
  e === void 0 && (e = new Int32Array(t), Th[t] = e);
  for (let n = 0; n !== t; ++n) e[n] = i26.allocateTextureUnit();
  return e;
}
function rm(i26, t) {
  let e = this.cache;
  e[0] !== t && (i26.uniform1f(this.addr, t), e[0] = t);
}
function om(i26, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i26.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ye(e, t)) return;
    i26.uniform2fv(this.addr, t), ve(e, t);
  }
}
function am(i26, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i26.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0) (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i26.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g,
 e[2] = t.b);
  else {
    if (ye(e, t)) return;
    i26.uniform3fv(this.addr, t), ve(e, t);
  }
}
function lm(i26, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i26.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x,
 e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ye(e, t)) return;
    i26.uniform4fv(this.addr, t), ve(e, t);
  }
}
function cm(i26, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ye(e, t)) return;
    i26.uniformMatrix2fv(this.addr, false, t), ve(e, t);
  } else {
    if (ye(e, n)) return;
    Ah.set(n), i26.uniformMatrix2fv(this.addr, false, Ah), ve(e, n);
  }
}
function hm(i26, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ye(e, t)) return;
    i26.uniformMatrix3fv(this.addr, false, t), ve(e, t);
  } else {
    if (ye(e, n)) return;
    wh.set(n), i26.uniformMatrix3fv(this.addr, false, wh), ve(e, n);
  }
}
function um(i26, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ye(e, t)) return;
    i26.uniformMatrix4fv(this.addr, false, t), ve(e, t);
  } else {
    if (ye(e, n)) return;
    Eh.set(n), i26.uniformMatrix4fv(this.addr, false, Eh), ve(e, n);
  }
}
function dm(i26, t) {
  let e = this.cache;
  e[0] !== t && (i26.uniform1i(this.addr, t), e[0] = t);
}
function fm(i26, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i26.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ye(e, t)) return;
    i26.uniform2iv(this.addr, t), ve(e, t);
  }
}
function pm(i26, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i26.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ye(e, t)) return;
    i26.uniform3iv(this.addr, t), ve(e, t);
  }
}
function mm(i26, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i26.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x,
 e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ye(e, t)) return;
    i26.uniform4iv(this.addr, t), ve(e, t);
  }
}
function gm(i26, t) {
  let e = this.cache;
  e[0] !== t && (i26.uniform1ui(this.addr, t), e[0] = t);
}
function xm(i26, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i26.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ye(e, t)) return;
    i26.uniform2uiv(this.addr, t), ve(e, t);
  }
}
function _m(i26, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i26.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ye(e, t)) return;
    i26.uniform3uiv(this.addr, t), ve(e, t);
  }
}
function ym(i26, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i26.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x,
 e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ye(e, t)) return;
    i26.uniform4uiv(this.addr, t), ve(e, t);
  }
}
function vm(i26, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i26.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i26.SAMPLER_2D_SHADOW ? (Sh.compareFunction = El, r = Sh) : r = zh, e.setTexture2D(t || r, s);
}
function Mm(i26, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i26.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || Gh, s);
}
function Sm(i26, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i26.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || Vh, s);
}
function bm(i26, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i26.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || Hh, s);
}
function Tm(i26) {
  switch (i26) {
    case 5126:
      return rm;
    case 35664:
      return om;
    case 35665:
      return am;
    case 35666:
      return lm;
    case 35674:
      return cm;
    case 35675:
      return hm;
    case 35676:
      return um;
    case 5124:
    case 35670:
      return dm;
    case 35667:
    case 35671:
      return fm;
    case 35668:
    case 35672:
      return pm;
    case 35669:
    case 35673:
      return mm;
    case 5125:
      return gm;
    case 36294:
      return xm;
    case 36295:
      return _m;
    case 36296:
      return ym;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return vm;
    case 35679:
    case 36299:
    case 36307:
      return Mm;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Sm;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return bm;
  }
}
function Em(i26, t) {
  i26.uniform1fv(this.addr, t);
}
function wm(i26, t) {
  let e = es(t, this.size, 2);
  i26.uniform2fv(this.addr, e);
}
function Am(i26, t) {
  let e = es(t, this.size, 3);
  i26.uniform3fv(this.addr, e);
}
function Rm(i26, t) {
  let e = es(t, this.size, 4);
  i26.uniform4fv(this.addr, e);
}
function Cm(i26, t) {
  let e = es(t, this.size, 4);
  i26.uniformMatrix2fv(this.addr, false, e);
}
function Pm(i26, t) {
  let e = es(t, this.size, 9);
  i26.uniformMatrix3fv(this.addr, false, e);
}
function Im(i26, t) {
  let e = es(t, this.size, 16);
  i26.uniformMatrix4fv(this.addr, false, e);
}
function Lm(i26, t) {
  i26.uniform1iv(this.addr, t);
}
function Dm(i26, t) {
  i26.uniform2iv(this.addr, t);
}
function Um(i26, t) {
  i26.uniform3iv(this.addr, t);
}
function Fm(i26, t) {
  i26.uniform4iv(this.addr, t);
}
function Nm(i26, t) {
  i26.uniform1uiv(this.addr, t);
}
function Bm(i26, t) {
  i26.uniform2uiv(this.addr, t);
}
function Om(i26, t) {
  i26.uniform3uiv(this.addr, t);
}
function km(i26, t) {
  i26.uniform4uiv(this.addr, t);
}
function zm(i26, t, e) {
  let n = this.cache, s = t.length, r = da(e, s);
  ye(n, r) || (i26.uniform1iv(this.addr, r), ve(n, r));
  for (let o = 0; o !== s; ++o) e.setTexture2D(t[o] || zh, r[o]);
}
function Hm(i26, t, e) {
  let n = this.cache, s = t.length, r = da(e, s);
  ye(n, r) || (i26.uniform1iv(this.addr, r), ve(n, r));
  for (let o = 0; o !== s; ++o) e.setTexture3D(t[o] || Gh, r[o]);
}
function Gm(i26, t, e) {
  let n = this.cache, s = t.length, r = da(e, s);
  ye(n, r) || (i26.uniform1iv(this.addr, r), ve(n, r));
  for (let o = 0; o !== s; ++o) e.setTextureCube(t[o] || Vh, r[o]);
}
function Vm(i26, t, e) {
  let n = this.cache, s = t.length, r = da(e, s);
  ye(n, r) || (i26.uniform1iv(this.addr, r), ve(n, r));
  for (let o = 0; o !== s; ++o) e.setTexture2DArray(t[o] || Hh, r[o]);
}
function Wm(i26) {
  switch (i26) {
    case 5126:
      return Em;
    case 35664:
      return wm;
    case 35665:
      return Am;
    case 35666:
      return Rm;
    case 35674:
      return Cm;
    case 35675:
      return Pm;
    case 35676:
      return Im;
    case 5124:
    case 35670:
      return Lm;
    case 35667:
    case 35671:
      return Dm;
    case 35668:
    case 35672:
      return Um;
    case 35669:
    case 35673:
      return Fm;
    case 5125:
      return Nm;
    case 36294:
      return Bm;
    case 36295:
      return Om;
    case 36296:
      return km;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return zm;
    case 35679:
    case 36299:
    case 36307:
      return Hm;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Gm;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Vm;
  }
}
var kl = class {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Tm(e.type);
  }
}, zl = class {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Wm(e.type);
  }
}, Hl = class {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    let s = this.seq;
    for (let r = 0, o = s.length; r !== o; ++r) {
      let a = s[r];
      a.setValue(t, e[a.id], n);
    }
  }
}, Ol = /(\w+)(\])?(\[|\.)?/g;
function Rh(i26, t) {
  i26.seq.push(t), i26.map[t.id] = t;
}
function Xm(i26, t, e) {
  let n = i26.name, s = n.length;
  for (Ol.lastIndex = 0; ; ) {
    let r = Ol.exec(n), o = Ol.lastIndex, a = r[1], c = r[2] === "]", l = r[3];
    if (c && (a = a | 0), l === void 0 || l === "[" && o + 2 === s) {
      Rh(e, l === void 0 ? new kl(a, i26, t) : new zl(a, i26, t));
      break;
    } else {
      let d = e.map[a];
      d === void 0 && (d = new Hl(a), Rh(e, d)), e = d;
    }
  }
}
var ji = class {
  constructor(t, e) {
    this.seq = [], this.map = {};
    let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      let r = t.getActiveUniform(e, s), o = t.getUniformLocation(e, r.name);
      Xm(r, o, this);
    }
  }
  setValue(t, e, n, s) {
    let r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    let s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, o = e.length; r !== o; ++r) {
      let a = e[r], c = n[a.id];
      c.needsUpdate !== false && a.setValue(t, c.value, s);
    }
  }
  static seqWithValue(t, e) {
    let n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      let o = t[s];
      o.id in e && n.push(o);
    }
    return n;
  }
};
function Ch(i26, t, e) {
  let n = i26.createShader(t);
  return i26.shaderSource(n, e), i26.compileShader(n), n;
}
var Ym = 37297, qm = 0;
function Zm(i26, t) {
  let e = i26.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let o = s; o < r; o++) {
    let a = o + 1;
    n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
  }
  return n.join(`
`);
}
var Ph = new qt();
function $m(i26) {
  Qt._getMatrix(Ph, Qt.workingColorSpace, i26);
  let t = `mat3( ${Ph.elements.map((e) => e.toFixed(4))} )`;
  switch (Qt.getTransfer(i26)) {
    case _s:
      return [t, "LinearTransferOETF"];
    case te:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i26), [t, "LinearTransferOETF"];
  }
}
function Ih(i26, t, e) {
  let n = i26.getShaderParameter(t, i26.COMPILE_STATUS), r = (i26.getShaderInfoLog(t) || "").trim();
  if (n && r === "") return "";
  let o = /ERROR: 0:(\d+)/.exec(r);
  if (o) {
    let a = parseInt(o[1]);
    return e.toUpperCase() + `

` + r + `

` + Zm(i26.getShaderSource(t), a);
  } else return r;
}
function Jm(i26, t) {
  let e = $m(t);
  return [`vec4 ${i26}( vec4 value ) {`, `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`, "}"].join(`
`);
}
function Km(i26, t) {
  let e;
  switch (t) {
    case yo:
      e = "Linear";
      break;
    case vo:
      e = "Reinhard";
      break;
    case Mo:
      e = "Cineon";
      break;
    case Yi:
      e = "ACESFilmic";
      break;
    case bo:
      e = "AgX";
      break;
    case To:
      e = "Neutral";
      break;
    case So:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + i26 + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
var ha = new k();
function Qm() {
  Qt.getLuminanceCoefficients(ha);
  let i26 = ha.x.toFixed(4), t = ha.y.toFixed(4), e = ha.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i26}, ${t}, ${e} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function jm(i26) {
  return [i26.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i26.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(nr).join(`
`);
}
function tg(i26) {
  let t = [];
  for (let e in i26) {
    let n = i26[e];
    n !== false && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function eg(i26, t) {
  let e = {}, n = i26.getProgramParameter(t, i26.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    let r = i26.getActiveAttrib(t, s), o = r.name, a = 1;
    r.type === i26.FLOAT_MAT2 && (a = 2), r.type === i26.FLOAT_MAT3 && (a = 3), r.type === i26.FLOAT_MAT4 && (a = 4), e[o] = { type: r.type,
 location: i26.getAttribLocation(t, o), locationSize: a };
  }
  return e;
}
function nr(i26) {
  return i26 !== "";
}
function Lh(i26, t) {
  let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i26.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,
 e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
 t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,
 t.numPointLightShadows);
}
function Dh(i26, t) {
  return i26.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var ng = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Gl(i26) {
  return i26.replace(ng, sg);
}
var ig = /* @__PURE__ */ new Map();
function sg(i26, t) {
  let e = $t[t];
  if (e === void 0) {
    let n = ig.get(t);
    if (n !== void 0) e = $t[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else throw new Error("Can not resolve #include <" + t + ">");
  }
  return Gl(e);
}
var rg = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Uh(i26) {
  return i26.replace(rg, og);
}
function og(i26, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++) s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Fh(i26) {
  let t = `precision ${i26.precision} float;
	precision ${i26.precision} int;
	precision ${i26.precision} sampler2D;
	precision ${i26.precision} samplerCube;
	precision ${i26.precision} sampler3D;
	precision ${i26.precision} sampler2DArray;
	precision ${i26.precision} sampler2DShadow;
	precision ${i26.precision} samplerCubeShadow;
	precision ${i26.precision} sampler2DArrayShadow;
	precision ${i26.precision} isampler2D;
	precision ${i26.precision} isampler3D;
	precision ${i26.precision} isamplerCube;
	precision ${i26.precision} isampler2DArray;
	precision ${i26.precision} usampler2D;
	precision ${i26.precision} usampler3D;
	precision ${i26.precision} usamplerCube;
	precision ${i26.precision} usampler2DArray;
	`;
  return i26.precision === "highp" ? t += `
#define HIGH_PRECISION` : i26.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : i26.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function ag(i26) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i26.shadowMapType === Zs ? t = "SHADOWMAP_TYPE_PCF" : i26.shadowMapType === ho ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i26.shadowMapType === dn && (t = "SHADOWMAP_TYPE_VSM"),
 t;
}
function lg(i26) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i26.envMap) switch (i26.envMapMode) {
    case di:
    case fi:
      t = "ENVMAP_TYPE_CUBE";
      break;
    case Js:
      t = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return t;
}
function cg(i26) {
  let t = "ENVMAP_MODE_REFLECTION";
  return i26.envMap && i26.envMapMode === fi && (t = "ENVMAP_MODE_REFRACTION"), t;
}
function hg(i26) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i26.envMap) switch (i26.combine) {
    case pl:
      t = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case $c:
      t = "ENVMAP_BLENDING_MIX";
      break;
    case Jc:
      t = "ENVMAP_BLENDING_ADD";
      break;
  }
  return t;
}
function ug(i26) {
  let t = i26.envMapCubeUVHeight;
  if (t === null) return null;
  let e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function dg(i26, t, e, n) {
  let s = i26.getContext(), r = e.defines, o = e.vertexShader, a = e.fragmentShader, c = ag(e), l = lg(e), h = cg(e), d = hg(e), m = ug(e), g = jm(e),
 y = tg(r), S = s.createProgram(), p, u, E = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (p = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y].filter(nr).join(`
`), p.length > 0 && (p += `
`), u = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y].filter(nr).join(`
`), u.length > 0 && (u += `
`)) : (p = [Fh(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y, e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
 e.batching ? "#define USE_BATCHING" : "", e.batchingColor ? "#define USE_BATCHING_COLOR" : "", e.instancing ? "#define USE_INSTANCING" : "",
 e.instancingColor ? "#define USE_INSTANCING_COLOR" : "", e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", e.useFog && e.fog ? "#define USE_FOG" : "",
 e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.map ? "#define USE_MAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + h : "",
 e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "",
 e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
 e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
 e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
 e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "",
 e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
 e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.transmission ? "#define USE_TRANSMISSION" : "",
 e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
 e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.mapUv ? "#define MAP_UV " + e.mapUv : "", e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
 e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "", e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "", e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
 e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "", e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "", e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
 e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "", e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
 e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "", e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
 e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "", e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "",
 e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "", e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "",
 e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "", e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
 e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "", e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
 e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "", e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
 e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "", e.vertexTangents && e.flatShading === false ? "#define USE_TANGENT" : "",
 e.vertexColors ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "",
 e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.skinning ? "#define USE_SKINNING" : "",
 e.morphTargets ? "#define USE_MORPHTARGETS" : "", e.morphNormals && e.flatShading === false ? "#define USE_MORPHNORMALS" : "", e.morphColors ? "#define USE_MORPHCOLORS" : "",
 e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
 e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + c : "",
 e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
 e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;",
 "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING",
 "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH",
 "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1",
 "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT",
 "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;",
 "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(nr).join(`
`), u = [Fh(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y, e.useFog && e.fog ? "#define USE_FOG" : "",
 e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", e.map ? "#define USE_MAP" : "", e.matcap ? "#define USE_MATCAP" : "",
 e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + l : "", e.envMap ? "#define " + h : "", e.envMap ? "#define " + d : "", m ? "#define CUBEUV_TEXEL_WIDTH " + m.texelWidth : "",
 m ? "#define CUBEUV_TEXEL_HEIGHT " + m.texelHeight : "", m ? "#define CUBEUV_MAX_MIP " + m.maxMip + ".0" : "", e.lightMap ? "#define USE_LIGHTMAP" : "",
 e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
 e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "",
 e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoat ? "#define USE_CLEARCOAT" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
 e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.dispersion ? "#define USE_DISPERSION" : "",
 e.iridescence ? "#define USE_IRIDESCENCE" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
 e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
 e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "",
 e.alphaTest ? "#define USE_ALPHATEST" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.sheen ? "#define USE_SHEEN" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
 e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
 e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.vertexTangents && e.flatShading === false ? "#define USE_TANGENT" : "", e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "",
 e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "",
 e.pointsUvs ? "#define USE_POINTS_UV" : "", e.gradientMap ? "#define USE_GRADIENTMAP" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.doubleSided ? "#define DOUBLE_SIDED" : "",
 e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + c : "", e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
 e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
 e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;",
 "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", e.toneMapping !== En ? "#define TONE_MAPPING" : "", e.toneMapping !== En ? $t.tonemapping_pars_fragment : "",
 e.toneMapping !== En ? Km("toneMapping", e.toneMapping) : "", e.dithering ? "#define DITHERING" : "", e.opaque ? "#define OPAQUE" : "", $t.colorspace_pars_fragment,
 Jm("linearToOutputTexel", e.outputColorSpace), Qm(), e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "", `
`].filter(nr).join(`
`)), o = Gl(o), o = Lh(o, e), o = Dh(o, e), a = Gl(a), a = Lh(a, e), a = Dh(a, e), o = Uh(o), a = Uh(a), e.isRawShaderMaterial !== true && (E = `#version 300 es
`, p = [g, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + p, u = ["#define varying in", e.glslVersion === wl ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", e.glslVersion === wl ? "" : "#define gl_FragColor pc_fragColor",
 "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod",
 "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad",
 "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + u);
  let v = E + p + o, M = E + u + a, C = Ch(s, s.VERTEX_SHADER, v), I = Ch(s, s.FRAGMENT_SHADER, M);
  s.attachShader(S, C), s.attachShader(S, I), e.index0AttributeName !== void 0 ? s.bindAttribLocation(S, 0, e.index0AttributeName) : e.morphTargets === true && s.bindAttribLocation(S,
 0, "position"), s.linkProgram(S);
  function f(_) {
    if (i26.debug.checkShaderErrors) {
      let x = s.getProgramInfoLog(S) || "", P = s.getShaderInfoLog(C) || "", b = s.getShaderInfoLog(I) || "", F = x.trim(), O = P.trim(), D = b.trim(),
 U = true, X = true;
      if (s.getProgramParameter(S, s.LINK_STATUS) === false) if (U = false, typeof i26.debug.onShaderError == "function") i26.debug.onShaderError(s,
 S, C, I);
      else {
        let Q = Ih(s, C, "vertex"), st = Ih(s, I, "fragment");
        console.error("THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(S, s.VALIDATE_STATUS) + `

Material Name: ` + _.name + `
Material Type: ` + _.type + `

Program Info Log: ` + F + `
` + Q + `
` + st);
      }
      else F !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", F) : (O === "" || D === "") && (X = false);
      X && (_.diagnostics = { runnable: U, programLog: F, vertexShader: { log: O, prefix: p }, fragmentShader: { log: D, prefix: u } });
    }
    s.deleteShader(C), s.deleteShader(I), B = new ji(s, S), A = eg(s, S);
  }
  let B;
  this.getUniforms = function() {
    return B === void 0 && f(this), B;
  };
  let A;
  this.getAttributes = function() {
    return A === void 0 && f(this), A;
  };
  let w = e.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return w === false && (w = s.getProgramParameter(S, Ym)), w;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(S), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = qm++, this.cacheKey = t, this.usedTimes = 1, this.program = S, this.vertexShader = C,
 this.fragmentShader = I, this;
}
var fg = 0, Vl = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    let e = t.vertexShader, n = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(n), o = this._getShaderCacheForMaterial(t);
    return o.has(s) === false && (o.add(s), s.usedTimes++), o.has(r) === false && (o.add(r), r.usedTimes++), this;
  }
  remove(t) {
    let e = this.materialCache.get(t);
    for (let n of e) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    let e = this.materialCache, n = e.get(t);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), e.set(t, n)), n;
  }
  _getShaderStage(t) {
    let e = this.shaderCache, n = e.get(t);
    return n === void 0 && (n = new Wl(t), e.set(t, n)), n;
  }
}, Wl = class {
  constructor(t) {
    this.id = fg++, this.code = t, this.usedTimes = 0;
  }
};
function pg(i26, t, e, n, s, r, o) {
  let a = new bs(), c = new Vl(), l = /* @__PURE__ */ new Set(), h = [], d = s.logarithmicDepthBuffer, m = s.vertexTextures, g = s.precision,
 y = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert",
 MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap",
 LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function S(A) {
    return l.add(A), A === 0 ? "uv" : `uv${A}`;
  }
  function p(A, w, _, x, P) {
    let b = x.fog, F = P.geometry, O = A.isMeshStandardMaterial ? x.environment : null, D = (A.isMeshStandardMaterial ? e : t).get(A.envMap || O),
 U = D && D.mapping === Js ? D.image.height : null, X = y[A.type];
    A.precision !== null && (g = s.getMaxPrecision(A.precision), g !== A.precision && console.warn("THREE.WebGLProgram.getParameters:", A.precision,
 "not supported, using", g, "instead."));
    let Q = F.morphAttributes.position || F.morphAttributes.normal || F.morphAttributes.color, st = Q !== void 0 ? Q.length : 0, Mt = 0;
    F.morphAttributes.position !== void 0 && (Mt = 1), F.morphAttributes.normal !== void 0 && (Mt = 2), F.morphAttributes.color !== void 0 && (Mt = 3);
    let bt, Tt, Rt, $;
    if (X) {
      let ee = pn[X];
      bt = ee.vertexShader, Tt = ee.fragmentShader;
    } else bt = A.vertexShader, Tt = A.fragmentShader, c.update(A), Rt = c.getVertexShaderID(A), $ = c.getFragmentShaderID(A);
    let et = i26.getRenderTarget(), lt = i26.state.buffers.depth.getReversed(), ct = P.isInstancedMesh === true, ot = P.isBatchedMesh === true,
 wt = !!A.map, Ht = !!A.matcap, N = !!D, J = !!A.aoMap, j = !!A.lightMap, tt = !!A.bumpMap, q = !!A.normalMap, gt = !!A.displacementMap, at = !!A.emissiveMap,
 mt = !!A.metalnessMap, Xt = !!A.roughnessMap, Wt = A.anisotropy > 0, L = A.clearcoat > 0, T = A.dispersion > 0, V = A.iridescence > 0, Z = A.sheen > 0,
 rt = A.transmission > 0, K = Wt && !!A.anisotropyMap, Ut = L && !!A.clearcoatMap, xt = L && !!A.clearcoatNormalMap, It = L && !!A.clearcoatRoughnessMap,
 Lt = V && !!A.iridescenceMap, ut = V && !!A.iridescenceThicknessMap, Et = Z && !!A.sheenColorMap, Gt = Z && !!A.sheenRoughnessMap, Ft = !!A.specularMap,
 vt = !!A.specularColorMap, Zt = !!A.specularIntensityMap, z = rt && !!A.transmissionMap, pt = rt && !!A.thicknessMap, _t = !!A.gradientMap,
 Ct = !!A.alphaMap, dt = A.alphaTest > 0, it = !!A.alphaHash, Dt = !!A.extensions, Yt = En;
    A.toneMapped && (et === null || et.isXRRenderTarget === true) && (Yt = i26.toneMapping);
    let oe = { shaderID: X, shaderType: A.type, shaderName: A.name, vertexShader: bt, fragmentShader: Tt, defines: A.defines, customVertexShaderID: Rt,
 customFragmentShaderID: $, isRawShaderMaterial: A.isRawShaderMaterial === true, glslVersion: A.glslVersion, precision: g, batching: ot, batchingColor: ot && P._colorsTexture !== null,
 instancing: ct, instancingColor: ct && P.instanceColor !== null, instancingMorph: ct && P.morphTexture !== null, supportsVertexTextures: m,
 outputColorSpace: et === null ? i26.outputColorSpace : et.isXRRenderTarget === true ? et.texture.colorSpace : ii, alphaToCoverage: !!A.alphaToCoverage,
 map: wt, matcap: Ht, envMap: N, envMapMode: N && D.mapping, envMapCubeUVHeight: U, aoMap: J, lightMap: j, bumpMap: tt, normalMap: q, displacementMap: m && gt,
 emissiveMap: at, normalMapObjectSpace: q && A.normalMapType === th, normalMapTangentSpace: q && A.normalMapType === Tl, metalnessMap: mt, roughnessMap: Xt,
 anisotropy: Wt, anisotropyMap: K, clearcoat: L, clearcoatMap: Ut, clearcoatNormalMap: xt, clearcoatRoughnessMap: It, dispersion: T, iridescence: V,
 iridescenceMap: Lt, iridescenceThicknessMap: ut, sheen: Z, sheenColorMap: Et, sheenRoughnessMap: Gt, specularMap: Ft, specularColorMap: vt,
 specularIntensityMap: Zt, transmission: rt, transmissionMap: z, thicknessMap: pt, gradientMap: _t, opaque: A.transparent === false && A.blending === ti && A.alphaToCoverage === false,
 alphaMap: Ct, alphaTest: dt, alphaHash: it, combine: A.combine, mapUv: wt && S(A.map.channel), aoMapUv: J && S(A.aoMap.channel), lightMapUv: j && S(A.lightMap.channel),
 bumpMapUv: tt && S(A.bumpMap.channel), normalMapUv: q && S(A.normalMap.channel), displacementMapUv: gt && S(A.displacementMap.channel), emissiveMapUv: at && S(A.emissiveMap.channel),
 metalnessMapUv: mt && S(A.metalnessMap.channel), roughnessMapUv: Xt && S(A.roughnessMap.channel), anisotropyMapUv: K && S(A.anisotropyMap.channel),
 clearcoatMapUv: Ut && S(A.clearcoatMap.channel), clearcoatNormalMapUv: xt && S(A.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: It && S(A.clearcoatRoughnessMap.channel),
 iridescenceMapUv: Lt && S(A.iridescenceMap.channel), iridescenceThicknessMapUv: ut && S(A.iridescenceThicknessMap.channel), sheenColorMapUv: Et && S(A.sheenColorMap.channel),
 sheenRoughnessMapUv: Gt && S(A.sheenRoughnessMap.channel), specularMapUv: Ft && S(A.specularMap.channel), specularColorMapUv: vt && S(A.specularColorMap.channel),
 specularIntensityMapUv: Zt && S(A.specularIntensityMap.channel), transmissionMapUv: z && S(A.transmissionMap.channel), thicknessMapUv: pt && S(A.thicknessMap.channel),
 alphaMapUv: Ct && S(A.alphaMap.channel), vertexTangents: !!F.attributes.tangent && (q || Wt), vertexColors: A.vertexColors, vertexAlphas: A.vertexColors === true && !!F.attributes.color && F.attributes.color.itemSize === 4,
 pointsUvs: P.isPoints === true && !!F.attributes.uv && (wt || Ct), fog: !!b, useFog: A.fog === true, fogExp2: !!b && b.isFogExp2, flatShading: A.flatShading === true && A.wireframe === false,
 sizeAttenuation: A.sizeAttenuation === true, logarithmicDepthBuffer: d, reversedDepthBuffer: lt, skinning: P.isSkinnedMesh === true, morphTargets: F.morphAttributes.position !== void 0,
 morphNormals: F.morphAttributes.normal !== void 0, morphColors: F.morphAttributes.color !== void 0, morphTargetsCount: st, morphTextureStride: Mt,
 numDirLights: w.directional.length, numPointLights: w.point.length, numSpotLights: w.spot.length, numSpotLightMaps: w.spotLightMap.length, numRectAreaLights: w.rectArea.length,
 numHemiLights: w.hemi.length, numDirLightShadows: w.directionalShadowMap.length, numPointLightShadows: w.pointShadowMap.length, numSpotLightShadows: w.spotShadowMap.length,
 numSpotLightShadowsWithMaps: w.numSpotLightShadowsWithMaps, numLightProbes: w.numLightProbes, numClippingPlanes: o.numPlanes, numClipIntersection: o.numIntersection,
 dithering: A.dithering, shadowMapEnabled: i26.shadowMap.enabled && _.length > 0, shadowMapType: i26.shadowMap.type, toneMapping: Yt, decodeVideoTexture: wt && A.map.isVideoTexture === true && Qt.getTransfer(A.map.colorSpace) === te,
 decodeVideoTextureEmissive: at && A.emissiveMap.isVideoTexture === true && Qt.getTransfer(A.emissiveMap.colorSpace) === te, premultipliedAlpha: A.premultipliedAlpha,
 doubleSided: A.side === Ne, flipSided: A.side === Ae, useDepthPacking: A.depthPacking >= 0, depthPacking: A.depthPacking || 0, index0AttributeName: A.index0AttributeName,
 extensionClipCullDistance: Dt && A.extensions.clipCullDistance === true && n.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Dt && A.extensions.multiDraw === true || ot) && n.has("WEBGL_multi_draw"),
 rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"), customProgramCacheKey: A.customProgramCacheKey() };
    return oe.vertexUv1s = l.has(1), oe.vertexUv2s = l.has(2), oe.vertexUv3s = l.has(3), l.clear(), oe;
  }
  function u(A) {
    let w = [];
    if (A.shaderID ? w.push(A.shaderID) : (w.push(A.customVertexShaderID), w.push(A.customFragmentShaderID)), A.defines !== void 0) for (let _ in A.defines) w.push(_),
 w.push(A.defines[_]);
    return A.isRawShaderMaterial === false && (E(w, A), v(w, A), w.push(i26.outputColorSpace)), w.push(A.customProgramCacheKey), w.join();
  }
  function E(A, w) {
    A.push(w.precision), A.push(w.outputColorSpace), A.push(w.envMapMode), A.push(w.envMapCubeUVHeight), A.push(w.mapUv), A.push(w.alphaMapUv),
 A.push(w.lightMapUv), A.push(w.aoMapUv), A.push(w.bumpMapUv), A.push(w.normalMapUv), A.push(w.displacementMapUv), A.push(w.emissiveMapUv), A.push(w.metalnessMapUv),
 A.push(w.roughnessMapUv), A.push(w.anisotropyMapUv), A.push(w.clearcoatMapUv), A.push(w.clearcoatNormalMapUv), A.push(w.clearcoatRoughnessMapUv),
 A.push(w.iridescenceMapUv), A.push(w.iridescenceThicknessMapUv), A.push(w.sheenColorMapUv), A.push(w.sheenRoughnessMapUv), A.push(w.specularMapUv),
 A.push(w.specularColorMapUv), A.push(w.specularIntensityMapUv), A.push(w.transmissionMapUv), A.push(w.thicknessMapUv), A.push(w.combine), A.push(w.fogExp2),
 A.push(w.sizeAttenuation), A.push(w.morphTargetsCount), A.push(w.morphAttributeCount), A.push(w.numDirLights), A.push(w.numPointLights), A.push(w.numSpotLights),
 A.push(w.numSpotLightMaps), A.push(w.numHemiLights), A.push(w.numRectAreaLights), A.push(w.numDirLightShadows), A.push(w.numPointLightShadows),
 A.push(w.numSpotLightShadows), A.push(w.numSpotLightShadowsWithMaps), A.push(w.numLightProbes), A.push(w.shadowMapType), A.push(w.toneMapping),
 A.push(w.numClippingPlanes), A.push(w.numClipIntersection), A.push(w.depthPacking);
  }
  function v(A, w) {
    a.disableAll(), w.supportsVertexTextures && a.enable(0), w.instancing && a.enable(1), w.instancingColor && a.enable(2), w.instancingMorph && a.enable(3),
 w.matcap && a.enable(4), w.envMap && a.enable(5), w.normalMapObjectSpace && a.enable(6), w.normalMapTangentSpace && a.enable(7), w.clearcoat && a.enable(8),
 w.iridescence && a.enable(9), w.alphaTest && a.enable(10), w.vertexColors && a.enable(11), w.vertexAlphas && a.enable(12), w.vertexUv1s && a.enable(13),
 w.vertexUv2s && a.enable(14), w.vertexUv3s && a.enable(15), w.vertexTangents && a.enable(16), w.anisotropy && a.enable(17), w.alphaHash && a.enable(18),
 w.batching && a.enable(19), w.dispersion && a.enable(20), w.batchingColor && a.enable(21), w.gradientMap && a.enable(22), A.push(a.mask), a.disableAll(),
 w.fog && a.enable(0), w.useFog && a.enable(1), w.flatShading && a.enable(2), w.logarithmicDepthBuffer && a.enable(3), w.reversedDepthBuffer && a.enable(4),
 w.skinning && a.enable(5), w.morphTargets && a.enable(6), w.morphNormals && a.enable(7), w.morphColors && a.enable(8), w.premultipliedAlpha && a.enable(9),
 w.shadowMapEnabled && a.enable(10), w.doubleSided && a.enable(11), w.flipSided && a.enable(12), w.useDepthPacking && a.enable(13), w.dithering && a.enable(14),
 w.transmission && a.enable(15), w.sheen && a.enable(16), w.opaque && a.enable(17), w.pointsUvs && a.enable(18), w.decodeVideoTexture && a.enable(19),
 w.decodeVideoTextureEmissive && a.enable(20), w.alphaToCoverage && a.enable(21), A.push(a.mask);
  }
  function M(A) {
    let w = y[A.type], _;
    if (w) {
      let x = pn[w];
      _ = An.clone(x.uniforms);
    } else _ = A.uniforms;
    return _;
  }
  function C(A, w) {
    let _;
    for (let x = 0, P = h.length; x < P; x++) {
      let b = h[x];
      if (b.cacheKey === w) {
        _ = b, ++_.usedTimes;
        break;
      }
    }
    return _ === void 0 && (_ = new dg(i26, w, A, r), h.push(_)), _;
  }
  function I(A) {
    if (--A.usedTimes === 0) {
      let w = h.indexOf(A);
      h[w] = h[h.length - 1], h.pop(), A.destroy();
    }
  }
  function f(A) {
    c.remove(A);
  }
  function B() {
    c.dispose();
  }
  return { getParameters: p, getProgramCacheKey: u, getUniforms: M, acquireProgram: C, releaseProgram: I, releaseShaderCache: f, programs: h,
 dispose: B };
}
function mg() {
  let i26 = /* @__PURE__ */ new WeakMap();
  function t(o) {
    return i26.has(o);
  }
  function e(o) {
    let a = i26.get(o);
    return a === void 0 && (a = {}, i26.set(o, a)), a;
  }
  function n(o) {
    i26.delete(o);
  }
  function s(o, a, c) {
    i26.get(o)[a] = c;
  }
  function r() {
    i26 = /* @__PURE__ */ new WeakMap();
  }
  return { has: t, get: e, remove: n, update: s, dispose: r };
}
function gg(i26, t) {
  return i26.groupOrder !== t.groupOrder ? i26.groupOrder - t.groupOrder : i26.renderOrder !== t.renderOrder ? i26.renderOrder - t.renderOrder : i26.material.id !== t.material.id ? i26.material.id - t.material.id : i26.z !== t.z ? i26.z - t.z : i26.id - t.id;
}
function Nh(i26, t) {
  return i26.groupOrder !== t.groupOrder ? i26.groupOrder - t.groupOrder : i26.renderOrder !== t.renderOrder ? i26.renderOrder - t.renderOrder : i26.z !== t.z ? t.z - i26.z : i26.id - t.id;
}
function Bh() {
  let i26 = [], t = 0, e = [], n = [], s = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, s.length = 0;
  }
  function o(d, m, g, y, S, p) {
    let u = i26[t];
    return u === void 0 ? (u = { id: d.id, object: d, geometry: m, material: g, groupOrder: y, renderOrder: d.renderOrder, z: S, group: p },
 i26[t] = u) : (u.id = d.id, u.object = d, u.geometry = m, u.material = g, u.groupOrder = y, u.renderOrder = d.renderOrder, u.z = S, u.group = p),
 t++, u;
  }
  function a(d, m, g, y, S, p) {
    let u = o(d, m, g, y, S, p);
    g.transmission > 0 ? n.push(u) : g.transparent === true ? s.push(u) : e.push(u);
  }
  function c(d, m, g, y, S, p) {
    let u = o(d, m, g, y, S, p);
    g.transmission > 0 ? n.unshift(u) : g.transparent === true ? s.unshift(u) : e.unshift(u);
  }
  function l(d, m) {
    e.length > 1 && e.sort(d || gg), n.length > 1 && n.sort(m || Nh), s.length > 1 && s.sort(m || Nh);
  }
  function h() {
    for (let d = t, m = i26.length; d < m; d++) {
      let g = i26[d];
      if (g.id === null) break;
      g.id = null, g.object = null, g.geometry = null, g.material = null, g.group = null;
    }
  }
  return { opaque: e, transmissive: n, transparent: s, init: r, push: a, unshift: c, finish: h, sort: l };
}
function xg() {
  let i26 = /* @__PURE__ */ new WeakMap();
  function t(n, s) {
    let r = i26.get(n), o;
    return r === void 0 ? (o = new Bh(), i26.set(n, [o])) : s >= r.length ? (o = new Bh(), r.push(o)) : o = r[s], o;
  }
  function e() {
    i26 = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: e };
}
function _g() {
  let i26 = {};
  return { get: function(t) {
    if (i26[t.id] !== void 0) return i26[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { direction: new k(), color: new Nt() };
        break;
      case "SpotLight":
        e = { position: new k(), direction: new k(), color: new Nt(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        e = { position: new k(), color: new Nt(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        e = { direction: new k(), skyColor: new Nt(), groundColor: new Nt() };
        break;
      case "RectAreaLight":
        e = { color: new Nt(), position: new k(), halfWidth: new k(), halfHeight: new k() };
        break;
    }
    return i26[t.id] = e, e;
  } };
}
function yg() {
  let i26 = {};
  return { get: function(t) {
    if (i26[t.id] !== void 0) return i26[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ht() };
        break;
      case "SpotLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ht() };
        break;
      case "PointLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ht(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return i26[t.id] = e, e;
  } };
}
var vg = 0;
function Mg(i26, t) {
  return (t.castShadow ? 2 : 0) - (i26.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i26.map ? 1 : 0);
}
function Sg(i26) {
  let t = new _g(), e = yg(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1,
 numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [],
 directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [],
 spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [],
 hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let l = 0; l < 9; l++) n.probe.push(new k());
  let s = new k(), r = new ce(), o = new ce();
  function a(l) {
    let h = 0, d = 0, m = 0;
    for (let A = 0; A < 9; A++) n.probe[A].set(0, 0, 0);
    let g = 0, y = 0, S = 0, p = 0, u = 0, E = 0, v = 0, M = 0, C = 0, I = 0, f = 0;
    l.sort(Mg);
    for (let A = 0, w = l.length; A < w; A++) {
      let _ = l[A], x = _.color, P = _.intensity, b = _.distance, F = _.shadow && _.shadow.map ? _.shadow.map.texture : null;
      if (_.isAmbientLight) h += x.r * P, d += x.g * P, m += x.b * P;
      else if (_.isLightProbe) {
        for (let O = 0; O < 9; O++) n.probe[O].addScaledVector(_.sh.coefficients[O], P);
        f++;
      } else if (_.isDirectionalLight) {
        let O = t.get(_);
        if (O.color.copy(_.color).multiplyScalar(_.intensity), _.castShadow) {
          let D = _.shadow, U = e.get(_);
          U.shadowIntensity = D.intensity, U.shadowBias = D.bias, U.shadowNormalBias = D.normalBias, U.shadowRadius = D.radius, U.shadowMapSize = D.mapSize,
 n.directionalShadow[g] = U, n.directionalShadowMap[g] = F, n.directionalShadowMatrix[g] = _.shadow.matrix, E++;
        }
        n.directional[g] = O, g++;
      } else if (_.isSpotLight) {
        let O = t.get(_);
        O.position.setFromMatrixPosition(_.matrixWorld), O.color.copy(x).multiplyScalar(P), O.distance = b, O.coneCos = Math.cos(_.angle), O.penumbraCos = Math.cos(_.angle * (1 - _.penumbra)),
 O.decay = _.decay, n.spot[S] = O;
        let D = _.shadow;
        if (_.map && (n.spotLightMap[C] = _.map, C++, D.updateMatrices(_), _.castShadow && I++), n.spotLightMatrix[S] = D.matrix, _.castShadow) {

          let U = e.get(_);
          U.shadowIntensity = D.intensity, U.shadowBias = D.bias, U.shadowNormalBias = D.normalBias, U.shadowRadius = D.radius, U.shadowMapSize = D.mapSize,
 n.spotShadow[S] = U, n.spotShadowMap[S] = F, M++;
        }
        S++;
      } else if (_.isRectAreaLight) {
        let O = t.get(_);
        O.color.copy(x).multiplyScalar(P), O.halfWidth.set(_.width * 0.5, 0, 0), O.halfHeight.set(0, _.height * 0.5, 0), n.rectArea[p] = O, p++;
      } else if (_.isPointLight) {
        let O = t.get(_);
        if (O.color.copy(_.color).multiplyScalar(_.intensity), O.distance = _.distance, O.decay = _.decay, _.castShadow) {
          let D = _.shadow, U = e.get(_);
          U.shadowIntensity = D.intensity, U.shadowBias = D.bias, U.shadowNormalBias = D.normalBias, U.shadowRadius = D.radius, U.shadowMapSize = D.mapSize,
 U.shadowCameraNear = D.camera.near, U.shadowCameraFar = D.camera.far, n.pointShadow[y] = U, n.pointShadowMap[y] = F, n.pointShadowMatrix[y] = _.shadow.matrix,
 v++;
        }
        n.point[y] = O, y++;
      } else if (_.isHemisphereLight) {
        let O = t.get(_);
        O.skyColor.copy(_.color).multiplyScalar(P), O.groundColor.copy(_.groundColor).multiplyScalar(P), n.hemi[u] = O, u++;
      }
    }
    p > 0 && (i26.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = yt.LTC_FLOAT_1, n.rectAreaLTC2 = yt.LTC_FLOAT_2) : (n.rectAreaLTC1 = yt.LTC_HALF_1,
 n.rectAreaLTC2 = yt.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = d, n.ambient[2] = m;
    let B = n.hash;
    (B.directionalLength !== g || B.pointLength !== y || B.spotLength !== S || B.rectAreaLength !== p || B.hemiLength !== u || B.numDirectionalShadows !== E || B.numPointShadows !== v || B.numSpotShadows !== M || B.numSpotMaps !== C || B.numLightProbes !== f) && (n.directional.length = g,
 n.spot.length = S, n.rectArea.length = p, n.point.length = y, n.hemi.length = u, n.directionalShadow.length = E, n.directionalShadowMap.length = E,
 n.pointShadow.length = v, n.pointShadowMap.length = v, n.spotShadow.length = M, n.spotShadowMap.length = M, n.directionalShadowMatrix.length = E,
 n.pointShadowMatrix.length = v, n.spotLightMatrix.length = M + C - I, n.spotLightMap.length = C, n.numSpotLightShadowsWithMaps = I, n.numLightProbes = f,
 B.directionalLength = g, B.pointLength = y, B.spotLength = S, B.rectAreaLength = p, B.hemiLength = u, B.numDirectionalShadows = E, B.numPointShadows = v,
 B.numSpotShadows = M, B.numSpotMaps = C, B.numLightProbes = f, n.version = vg++);
  }
  function c(l, h) {
    let d = 0, m = 0, g = 0, y = 0, S = 0, p = h.matrixWorldInverse;
    for (let u = 0, E = l.length; u < E; u++) {
      let v = l[u];
      if (v.isDirectionalLight) {
        let M = n.directional[d];
        M.direction.setFromMatrixPosition(v.matrixWorld), s.setFromMatrixPosition(v.target.matrixWorld), M.direction.sub(s), M.direction.transformDirection(p),
 d++;
      } else if (v.isSpotLight) {
        let M = n.spot[g];
        M.position.setFromMatrixPosition(v.matrixWorld), M.position.applyMatrix4(p), M.direction.setFromMatrixPosition(v.matrixWorld), s.setFromMatrixPosition(v.target.matrixWorld),
 M.direction.sub(s), M.direction.transformDirection(p), g++;
      } else if (v.isRectAreaLight) {
        let M = n.rectArea[y];
        M.position.setFromMatrixPosition(v.matrixWorld), M.position.applyMatrix4(p), o.identity(), r.copy(v.matrixWorld), r.premultiply(p), o.extractRotation(r),
 M.halfWidth.set(v.width * 0.5, 0, 0), M.halfHeight.set(0, v.height * 0.5, 0), M.halfWidth.applyMatrix4(o), M.halfHeight.applyMatrix4(o), y++;
      } else if (v.isPointLight) {
        let M = n.point[m];
        M.position.setFromMatrixPosition(v.matrixWorld), M.position.applyMatrix4(p), m++;
      } else if (v.isHemisphereLight) {
        let M = n.hemi[S];
        M.direction.setFromMatrixPosition(v.matrixWorld), M.direction.transformDirection(p), S++;
      }
    }
  }
  return { setup: a, setupView: c, state: n };
}
function Oh(i26) {
  let t = new Sg(i26), e = [], n = [];
  function s(h) {
    l.camera = h, e.length = 0, n.length = 0;
  }
  function r(h) {
    e.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function a() {
    t.setup(e);
  }
  function c(h) {
    t.setupView(e, h);
  }
  let l = { lightsArray: e, shadowsArray: n, camera: null, lights: t, transmissionRenderTarget: {} };
  return { init: s, state: l, setupLights: a, setupLightsView: c, pushLight: r, pushShadow: o };
}
function bg(i26) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(s, r = 0) {
    let o = t.get(s), a;
    return o === void 0 ? (a = new Oh(i26), t.set(s, [a])) : r >= o.length ? (a = new Oh(i26), o.push(a)) : a = o[r], a;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: n };
}
var Tg = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Eg = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function wg(i26, t, e) {
  let n = new ki(), s = new ht(), r = new ht(), o = new ne(), a = new Kr({ depthPacking: jc }), c = new Qr(), l = {}, h = e.maxTextureSize, d = {
 [Sn]: Ae, [Ae]: Sn, [Ne]: Ne }, m = new xe({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new ht() },
 radius: { value: 4 } }, vertexShader: Tg, fragmentShader: Eg }), g = m.clone();
  g.defines.HORIZONTAL_PASS = 1;
  let y = new be();
  y.setAttribute("position", new Ee(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let S = new nt(y, m), p = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = Zs;
  let u = this.type;
  this.render = function(I, f, B) {
    if (p.enabled === false || p.autoUpdate === false && p.needsUpdate === false || I.length === 0) return;
    let A = i26.getRenderTarget(), w = i26.getActiveCubeFace(), _ = i26.getActiveMipmapLevel(), x = i26.state;
    x.setBlending(on), x.buffers.depth.getReversed() === true ? x.buffers.color.setClear(0, 0, 0, 0) : x.buffers.color.setClear(1, 1, 1, 1),
 x.buffers.depth.setTest(true), x.setScissorTest(false);
    let P = u !== dn && this.type === dn, b = u === dn && this.type !== dn;
    for (let F = 0, O = I.length; F < O; F++) {
      let D = I[F], U = D.shadow;
      if (U === void 0) {
        console.warn("THREE.WebGLShadowMap:", D, "has no shadow.");
        continue;
      }
      if (U.autoUpdate === false && U.needsUpdate === false) continue;
      s.copy(U.mapSize);
      let X = U.getFrameExtents();
      if (s.multiply(X), r.copy(U.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / X.x), s.x = r.x * X.x, U.mapSize.x = r.x),
 s.y > h && (r.y = Math.floor(h / X.y), s.y = r.y * X.y, U.mapSize.y = r.y)), U.map === null || P === true || b === true) {
        let st = this.type !== dn ? { minFilter: Ze, magFilter: Ze } : {};
        U.map !== null && U.map.dispose(), U.map = new Pe(s.x, s.y, st), U.map.texture.name = D.name + ".shadowMap", U.camera.updateProjectionMatrix();
      }
      i26.setRenderTarget(U.map), i26.clear();
      let Q = U.getViewportCount();
      for (let st = 0; st < Q; st++) {
        let Mt = U.getViewport(st);
        o.set(r.x * Mt.x, r.y * Mt.y, r.x * Mt.z, r.y * Mt.w), x.viewport(o), U.updateMatrices(D, st), n = U.getFrustum(), M(f, B, U.camera,
 D, this.type);
      }
      U.isPointLightShadow !== true && this.type === dn && E(U, B), U.needsUpdate = false;
    }
    u = this.type, p.needsUpdate = false, i26.setRenderTarget(A, w, _);
  };
  function E(I, f) {
    let B = t.update(S);
    m.defines.VSM_SAMPLES !== I.blurSamples && (m.defines.VSM_SAMPLES = I.blurSamples, g.defines.VSM_SAMPLES = I.blurSamples, m.needsUpdate = true,
 g.needsUpdate = true), I.mapPass === null && (I.mapPass = new Pe(s.x, s.y)), m.uniforms.shadow_pass.value = I.map.texture, m.uniforms.resolution.value = I.mapSize,
 m.uniforms.radius.value = I.radius, i26.setRenderTarget(I.mapPass), i26.clear(), i26.renderBufferDirect(f, null, B, m, S, null), g.uniforms.shadow_pass.value = I.mapPass.texture,
 g.uniforms.resolution.value = I.mapSize, g.uniforms.radius.value = I.radius, i26.setRenderTarget(I.map), i26.clear(), i26.renderBufferDirect(f,
 null, B, g, S, null);
  }
  function v(I, f, B, A) {
    let w = null, _ = B.isPointLight === true ? I.customDistanceMaterial : I.customDepthMaterial;
    if (_ !== void 0) w = _;
    else if (w = B.isPointLight === true ? c : a, i26.localClippingEnabled && f.clipShadows === true && Array.isArray(f.clippingPlanes) && f.clippingPlanes.length !== 0 || f.displacementMap && f.displacementScale !== 0 || f.alphaMap && f.alphaTest > 0 || f.map && f.alphaTest > 0 || f.alphaToCoverage === true) {

      let x = w.uuid, P = f.uuid, b = l[x];
      b === void 0 && (b = {}, l[x] = b);
      let F = b[P];
      F === void 0 && (F = w.clone(), b[P] = F, f.addEventListener("dispose", C)), w = F;
    }
    if (w.visible = f.visible, w.wireframe = f.wireframe, A === dn ? w.side = f.shadowSide !== null ? f.shadowSide : f.side : w.side = f.shadowSide !== null ? f.shadowSide : d[f.side],
 w.alphaMap = f.alphaMap, w.alphaTest = f.alphaToCoverage === true ? 0.5 : f.alphaTest, w.map = f.map, w.clipShadows = f.clipShadows, w.clippingPlanes = f.clippingPlanes,
 w.clipIntersection = f.clipIntersection, w.displacementMap = f.displacementMap, w.displacementScale = f.displacementScale, w.displacementBias = f.displacementBias,
 w.wireframeLinewidth = f.wireframeLinewidth, w.linewidth = f.linewidth, B.isPointLight === true && w.isMeshDistanceMaterial === true) {
      let x = i26.properties.get(w);
      x.light = B;
    }
    return w;
  }
  function M(I, f, B, A, w) {
    if (I.visible === false) return;
    if (I.layers.test(f.layers) && (I.isMesh || I.isLine || I.isPoints) && (I.castShadow || I.receiveShadow && w === dn) && (!I.frustumCulled || n.intersectsObject(I))) {

      I.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse, I.matrixWorld);
      let P = t.update(I), b = I.material;
      if (Array.isArray(b)) {
        let F = P.groups;
        for (let O = 0, D = F.length; O < D; O++) {
          let U = F[O], X = b[U.materialIndex];
          if (X && X.visible) {
            let Q = v(I, X, A, w);
            I.onBeforeShadow(i26, I, f, B, P, Q, U), i26.renderBufferDirect(B, null, P, Q, I, U), I.onAfterShadow(i26, I, f, B, P, Q, U);
          }
        }
      } else if (b.visible) {
        let F = v(I, b, A, w);
        I.onBeforeShadow(i26, I, f, B, P, F, null), i26.renderBufferDirect(B, null, P, F, I, null), I.onAfterShadow(i26, I, f, B, P, F, null);
      }
    }
    let x = I.children;
    for (let P = 0, b = x.length; P < b; P++) M(x[P], f, B, A, w);
  }
  function C(I) {
    I.target.removeEventListener("dispose", C);
    for (let B in l) {
      let A = l[B], w = I.target.uuid;
      w in A && (A[w].dispose(), delete A[w]);
    }
  }
}
var Ag = { [uo]: fo, [po]: xo, [mo]: _o, [ei]: go, [fo]: uo, [xo]: po, [_o]: mo, [go]: ei };
function Rg(i26, t) {
  function e() {
    let z = false, pt = new ne(), _t = null, Ct = new ne(0, 0, 0, 0);
    return { setMask: function(dt) {
      _t !== dt && !z && (i26.colorMask(dt, dt, dt, dt), _t = dt);
    }, setLocked: function(dt) {
      z = dt;
    }, setClear: function(dt, it, Dt, Yt, oe) {
      oe === true && (dt *= Yt, it *= Yt, Dt *= Yt), pt.set(dt, it, Dt, Yt), Ct.equals(pt) === false && (i26.clearColor(dt, it, Dt, Yt), Ct.copy(pt));
    }, reset: function() {
      z = false, _t = null, Ct.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let z = false, pt = false, _t = null, Ct = null, dt = null;
    return { setReversed: function(it) {
      if (pt !== it) {
        let Dt = t.get("EXT_clip_control");
        it ? Dt.clipControlEXT(Dt.LOWER_LEFT_EXT, Dt.ZERO_TO_ONE_EXT) : Dt.clipControlEXT(Dt.LOWER_LEFT_EXT, Dt.NEGATIVE_ONE_TO_ONE_EXT), pt = it;
        let Yt = dt;
        dt = null, this.setClear(Yt);
      }
    }, getReversed: function() {
      return pt;
    }, setTest: function(it) {
      it ? et(i26.DEPTH_TEST) : lt(i26.DEPTH_TEST);
    }, setMask: function(it) {
      _t !== it && !z && (i26.depthMask(it), _t = it);
    }, setFunc: function(it) {
      if (pt && (it = Ag[it]), Ct !== it) {
        switch (it) {
          case uo:
            i26.depthFunc(i26.NEVER);
            break;
          case fo:
            i26.depthFunc(i26.ALWAYS);
            break;
          case po:
            i26.depthFunc(i26.LESS);
            break;
          case ei:
            i26.depthFunc(i26.LEQUAL);
            break;
          case mo:
            i26.depthFunc(i26.EQUAL);
            break;
          case go:
            i26.depthFunc(i26.GEQUAL);
            break;
          case xo:
            i26.depthFunc(i26.GREATER);
            break;
          case _o:
            i26.depthFunc(i26.NOTEQUAL);
            break;
          default:
            i26.depthFunc(i26.LEQUAL);
        }
        Ct = it;
      }
    }, setLocked: function(it) {
      z = it;
    }, setClear: function(it) {
      dt !== it && (pt && (it = 1 - it), i26.clearDepth(it), dt = it);
    }, reset: function() {
      z = false, _t = null, Ct = null, dt = null, pt = false;
    } };
  }
  function s() {
    let z = false, pt = null, _t = null, Ct = null, dt = null, it = null, Dt = null, Yt = null, oe = null;
    return { setTest: function(ee) {
      z || (ee ? et(i26.STENCIL_TEST) : lt(i26.STENCIL_TEST));
    }, setMask: function(ee) {
      pt !== ee && !z && (i26.stencilMask(ee), pt = ee);
    }, setFunc: function(ee, mn, ln) {
      (_t !== ee || Ct !== mn || dt !== ln) && (i26.stencilFunc(ee, mn, ln), _t = ee, Ct = mn, dt = ln);
    }, setOp: function(ee, mn, ln) {
      (it !== ee || Dt !== mn || Yt !== ln) && (i26.stencilOp(ee, mn, ln), it = ee, Dt = mn, Yt = ln);
    }, setLocked: function(ee) {
      z = ee;
    }, setClear: function(ee) {
      oe !== ee && (i26.clearStencil(ee), oe = ee);
    }, reset: function() {
      z = false, pt = null, _t = null, Ct = null, dt = null, it = null, Dt = null, Yt = null, oe = null;
    } };
  }
  let r = new e(), o = new n(), a = new s(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), h = {}, d = {}, m = /* @__PURE__ */ new WeakMap(),
 g = [], y = null, S = false, p = null, u = null, E = null, v = null, M = null, C = null, I = null, f = new Nt(0, 0, 0), B = 0, A = false, w = null,
 _ = null, x = null, P = null, b = null, F = i26.getParameter(i26.MAX_COMBINED_TEXTURE_IMAGE_UNITS), O = false, D = 0, U = i26.getParameter(i26.VERSION);
  U.indexOf("WebGL") !== -1 ? (D = parseFloat(/^WebGL (\d)/.exec(U)[1]), O = D >= 1) : U.indexOf("OpenGL ES") !== -1 && (D = parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),
 O = D >= 2);
  let X = null, Q = {}, st = i26.getParameter(i26.SCISSOR_BOX), Mt = i26.getParameter(i26.VIEWPORT), bt = new ne().fromArray(st), Tt = new ne().fromArray(Mt);
  function Rt(z, pt, _t, Ct) {
    let dt = new Uint8Array(4), it = i26.createTexture();
    i26.bindTexture(z, it), i26.texParameteri(z, i26.TEXTURE_MIN_FILTER, i26.NEAREST), i26.texParameteri(z, i26.TEXTURE_MAG_FILTER, i26.NEAREST);
    for (let Dt = 0; Dt < _t; Dt++) z === i26.TEXTURE_3D || z === i26.TEXTURE_2D_ARRAY ? i26.texImage3D(pt, 0, i26.RGBA, 1, 1, Ct, 0, i26.RGBA,
 i26.UNSIGNED_BYTE, dt) : i26.texImage2D(pt + Dt, 0, i26.RGBA, 1, 1, 0, i26.RGBA, i26.UNSIGNED_BYTE, dt);
    return it;
  }
  let $ = {};
  $[i26.TEXTURE_2D] = Rt(i26.TEXTURE_2D, i26.TEXTURE_2D, 1), $[i26.TEXTURE_CUBE_MAP] = Rt(i26.TEXTURE_CUBE_MAP, i26.TEXTURE_CUBE_MAP_POSITIVE_X,
 6), $[i26.TEXTURE_2D_ARRAY] = Rt(i26.TEXTURE_2D_ARRAY, i26.TEXTURE_2D_ARRAY, 1, 1), $[i26.TEXTURE_3D] = Rt(i26.TEXTURE_3D, i26.TEXTURE_3D, 1,
 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), et(i26.DEPTH_TEST), o.setFunc(ei), tt(false), q(ul), et(i26.CULL_FACE), J(on);
  function et(z) {
    h[z] !== true && (i26.enable(z), h[z] = true);
  }
  function lt(z) {
    h[z] !== false && (i26.disable(z), h[z] = false);
  }
  function ct(z, pt) {
    return d[z] !== pt ? (i26.bindFramebuffer(z, pt), d[z] = pt, z === i26.DRAW_FRAMEBUFFER && (d[i26.FRAMEBUFFER] = pt), z === i26.FRAMEBUFFER && (d[i26.DRAW_FRAMEBUFFER] = pt),
 true) : false;
  }
  function ot(z, pt) {
    let _t = g, Ct = false;
    if (z) {
      _t = m.get(pt), _t === void 0 && (_t = [], m.set(pt, _t));
      let dt = z.textures;
      if (_t.length !== dt.length || _t[0] !== i26.COLOR_ATTACHMENT0) {
        for (let it = 0, Dt = dt.length; it < Dt; it++) _t[it] = i26.COLOR_ATTACHMENT0 + it;
        _t.length = dt.length, Ct = true;
      }
    } else _t[0] !== i26.BACK && (_t[0] = i26.BACK, Ct = true);
    Ct && i26.drawBuffers(_t);
  }
  function wt(z) {
    return y !== z ? (i26.useProgram(z), y = z, true) : false;
  }
  let Ht = { [Bn]: i26.FUNC_ADD, [Lc]: i26.FUNC_SUBTRACT, [Dc]: i26.FUNC_REVERSE_SUBTRACT };
  Ht[Uc] = i26.MIN, Ht[Fc] = i26.MAX;
  let N = { [Nc]: i26.ZERO, [Bc]: i26.ONE, [Oc]: i26.SRC_COLOR, [Fr]: i26.SRC_ALPHA, [Wc]: i26.SRC_ALPHA_SATURATE, [Gc]: i26.DST_COLOR, [zc]: i26.DST_ALPHA,
 [kc]: i26.ONE_MINUS_SRC_COLOR, [Nr]: i26.ONE_MINUS_SRC_ALPHA, [Vc]: i26.ONE_MINUS_DST_COLOR, [Hc]: i26.ONE_MINUS_DST_ALPHA, [Xc]: i26.CONSTANT_COLOR,
 [Yc]: i26.ONE_MINUS_CONSTANT_COLOR, [qc]: i26.CONSTANT_ALPHA, [Zc]: i26.ONE_MINUS_CONSTANT_ALPHA };
  function J(z, pt, _t, Ct, dt, it, Dt, Yt, oe, ee) {
    if (z === on) {
      S === true && (lt(i26.BLEND), S = false);
      return;
    }
    if (S === false && (et(i26.BLEND), S = true), z !== Ic) {
      if (z !== p || ee !== A) {
        if ((u !== Bn || M !== Bn) && (i26.blendEquation(i26.FUNC_ADD), u = Bn, M = Bn), ee) switch (z) {
          case ti:
            i26.blendFuncSeparate(i26.ONE, i26.ONE_MINUS_SRC_ALPHA, i26.ONE, i26.ONE_MINUS_SRC_ALPHA);
            break;
          case $s:
            i26.blendFunc(i26.ONE, i26.ONE);
            break;
          case dl:
            i26.blendFuncSeparate(i26.ZERO, i26.ONE_MINUS_SRC_COLOR, i26.ZERO, i26.ONE);
            break;
          case fl:
            i26.blendFuncSeparate(i26.DST_COLOR, i26.ONE_MINUS_SRC_ALPHA, i26.ZERO, i26.ONE);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", z);
            break;
        }
        else switch (z) {
          case ti:
            i26.blendFuncSeparate(i26.SRC_ALPHA, i26.ONE_MINUS_SRC_ALPHA, i26.ONE, i26.ONE_MINUS_SRC_ALPHA);
            break;
          case $s:
            i26.blendFuncSeparate(i26.SRC_ALPHA, i26.ONE, i26.ONE, i26.ONE);
            break;
          case dl:
            console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case fl:
            console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", z);
            break;
        }
        E = null, v = null, C = null, I = null, f.set(0, 0, 0), B = 0, p = z, A = ee;
      }
      return;
    }
    dt = dt || pt, it = it || _t, Dt = Dt || Ct, (pt !== u || dt !== M) && (i26.blendEquationSeparate(Ht[pt], Ht[dt]), u = pt, M = dt), (_t !== E || Ct !== v || it !== C || Dt !== I) && (i26.blendFuncSeparate(N[_t],
 N[Ct], N[it], N[Dt]), E = _t, v = Ct, C = it, I = Dt), (Yt.equals(f) === false || oe !== B) && (i26.blendColor(Yt.r, Yt.g, Yt.b, oe), f.copy(Yt),
 B = oe), p = z, A = false;
  }
  function j(z, pt) {
    z.side === Ne ? lt(i26.CULL_FACE) : et(i26.CULL_FACE);
    let _t = z.side === Ae;
    pt && (_t = !_t), tt(_t), z.blending === ti && z.transparent === false ? J(on) : J(z.blending, z.blendEquation, z.blendSrc, z.blendDst, z.blendEquationAlpha,
 z.blendSrcAlpha, z.blendDstAlpha, z.blendColor, z.blendAlpha, z.premultipliedAlpha), o.setFunc(z.depthFunc), o.setTest(z.depthTest), o.setMask(z.depthWrite),
 r.setMask(z.colorWrite);
    let Ct = z.stencilWrite;
    a.setTest(Ct), Ct && (a.setMask(z.stencilWriteMask), a.setFunc(z.stencilFunc, z.stencilRef, z.stencilFuncMask), a.setOp(z.stencilFail, z.stencilZFail,
 z.stencilZPass)), at(z.polygonOffset, z.polygonOffsetFactor, z.polygonOffsetUnits), z.alphaToCoverage === true ? et(i26.SAMPLE_ALPHA_TO_COVERAGE) : lt(i26.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function tt(z) {
    w !== z && (z ? i26.frontFace(i26.CW) : i26.frontFace(i26.CCW), w = z);
  }
  function q(z) {
    z !== Cc ? (et(i26.CULL_FACE), z !== _ && (z === ul ? i26.cullFace(i26.BACK) : z === Pc ? i26.cullFace(i26.FRONT) : i26.cullFace(i26.FRONT_AND_BACK))) : lt(i26.CULL_FACE),
 _ = z;
  }
  function gt(z) {
    z !== x && (O && i26.lineWidth(z), x = z);
  }
  function at(z, pt, _t) {
    z ? (et(i26.POLYGON_OFFSET_FILL), (P !== pt || b !== _t) && (i26.polygonOffset(pt, _t), P = pt, b = _t)) : lt(i26.POLYGON_OFFSET_FILL);
  }
  function mt(z) {
    z ? et(i26.SCISSOR_TEST) : lt(i26.SCISSOR_TEST);
  }
  function Xt(z) {
    z === void 0 && (z = i26.TEXTURE0 + F - 1), X !== z && (i26.activeTexture(z), X = z);
  }
  function Wt(z, pt, _t) {
    _t === void 0 && (X === null ? _t = i26.TEXTURE0 + F - 1 : _t = X);
    let Ct = Q[_t];
    Ct === void 0 && (Ct = { type: void 0, texture: void 0 }, Q[_t] = Ct), (Ct.type !== z || Ct.texture !== pt) && (X !== _t && (i26.activeTexture(_t),
 X = _t), i26.bindTexture(z, pt || $[z]), Ct.type = z, Ct.texture = pt);
  }
  function L() {
    let z = Q[X];
    z !== void 0 && z.type !== void 0 && (i26.bindTexture(z.type, null), z.type = void 0, z.texture = void 0);
  }
  function T() {
    try {
      i26.compressedTexImage2D(...arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function V() {
    try {
      i26.compressedTexImage3D(...arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function Z() {
    try {
      i26.texSubImage2D(...arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function rt() {
    try {
      i26.texSubImage3D(...arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function K() {
    try {
      i26.compressedTexSubImage2D(...arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function Ut() {
    try {
      i26.compressedTexSubImage3D(...arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function xt() {
    try {
      i26.texStorage2D(...arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function It() {
    try {
      i26.texStorage3D(...arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function Lt() {
    try {
      i26.texImage2D(...arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function ut() {
    try {
      i26.texImage3D(...arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function Et(z) {
    bt.equals(z) === false && (i26.scissor(z.x, z.y, z.z, z.w), bt.copy(z));
  }
  function Gt(z) {
    Tt.equals(z) === false && (i26.viewport(z.x, z.y, z.z, z.w), Tt.copy(z));
  }
  function Ft(z, pt) {
    let _t = l.get(pt);
    _t === void 0 && (_t = /* @__PURE__ */ new WeakMap(), l.set(pt, _t));
    let Ct = _t.get(z);
    Ct === void 0 && (Ct = i26.getUniformBlockIndex(pt, z.name), _t.set(z, Ct));
  }
  function vt(z, pt) {
    let Ct = l.get(pt).get(z);
    c.get(pt) !== Ct && (i26.uniformBlockBinding(pt, Ct, z.__bindingPointIndex), c.set(pt, Ct));
  }
  function Zt() {
    i26.disable(i26.BLEND), i26.disable(i26.CULL_FACE), i26.disable(i26.DEPTH_TEST), i26.disable(i26.POLYGON_OFFSET_FILL), i26.disable(i26.SCISSOR_TEST),
 i26.disable(i26.STENCIL_TEST), i26.disable(i26.SAMPLE_ALPHA_TO_COVERAGE), i26.blendEquation(i26.FUNC_ADD), i26.blendFunc(i26.ONE, i26.ZERO),
 i26.blendFuncSeparate(i26.ONE, i26.ZERO, i26.ONE, i26.ZERO), i26.blendColor(0, 0, 0, 0), i26.colorMask(true, true, true, true), i26.clearColor(0,
 0, 0, 0), i26.depthMask(true), i26.depthFunc(i26.LESS), o.setReversed(false), i26.clearDepth(1), i26.stencilMask(4294967295), i26.stencilFunc(i26.ALWAYS,
 0, 4294967295), i26.stencilOp(i26.KEEP, i26.KEEP, i26.KEEP), i26.clearStencil(0), i26.cullFace(i26.BACK), i26.frontFace(i26.CCW), i26.polygonOffset(0,
 0), i26.activeTexture(i26.TEXTURE0), i26.bindFramebuffer(i26.FRAMEBUFFER, null), i26.bindFramebuffer(i26.DRAW_FRAMEBUFFER, null), i26.bindFramebuffer(i26.READ_FRAMEBUFFER,
 null), i26.useProgram(null), i26.lineWidth(1), i26.scissor(0, 0, i26.canvas.width, i26.canvas.height), i26.viewport(0, 0, i26.canvas.width,
 i26.canvas.height), h = {}, X = null, Q = {}, d = {}, m = /* @__PURE__ */ new WeakMap(), g = [], y = null, S = false, p = null, u = null, E = null,
 v = null, M = null, C = null, I = null, f = new Nt(0, 0, 0), B = 0, A = false, w = null, _ = null, x = null, P = null, b = null, bt.set(0, 0,
 i26.canvas.width, i26.canvas.height), Tt.set(0, 0, i26.canvas.width, i26.canvas.height), r.reset(), o.reset(), a.reset();
  }
  return { buffers: { color: r, depth: o, stencil: a }, enable: et, disable: lt, bindFramebuffer: ct, drawBuffers: ot, useProgram: wt, setBlending: J,
 setMaterial: j, setFlipSided: tt, setCullFace: q, setLineWidth: gt, setPolygonOffset: at, setScissorTest: mt, activeTexture: Xt, bindTexture: Wt,
 unbindTexture: L, compressedTexImage2D: T, compressedTexImage3D: V, texImage2D: Lt, texImage3D: ut, updateUBOMapping: Ft, uniformBlockBinding: vt,
 texStorage2D: xt, texStorage3D: It, texSubImage2D: Z, texSubImage3D: rt, compressedTexSubImage2D: K, compressedTexSubImage3D: Ut, scissor: Et,
 viewport: Gt, reset: Zt };
}
function Cg(i26, t, e, n, s, r, o) {
  let a = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent),
 l = new ht(), h = /* @__PURE__ */ new WeakMap(), d, m = /* @__PURE__ */ new WeakMap(), g = false;
  try {
    g = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function y(L, T) {
    return g ? new OffscreenCanvas(L, T) : vs("canvas");
  }
  function S(L, T, V) {
    let Z = 1, rt = Wt(L);
    if ((rt.width > V || rt.height > V) && (Z = V / Math.max(rt.width, rt.height)), Z < 1) if (typeof HTMLImageElement < "u" && L instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && L instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && L instanceof ImageBitmap || typeof VideoFrame < "u" && L instanceof VideoFrame) {

      let K = Math.floor(Z * rt.width), Ut = Math.floor(Z * rt.height);
      d === void 0 && (d = y(K, Ut));
      let xt = T ? y(K, Ut) : d;
      return xt.width = K, xt.height = Ut, xt.getContext("2d").drawImage(L, 0, 0, K, Ut), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + rt.width + "x" + rt.height + ") to (" + K + "x" + Ut + ")."),
 xt;
    } else return "data" in L && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + rt.width + "x" + rt.height + ")."),
 L;
    return L;
  }
  function p(L) {
    return L.generateMipmaps;
  }
  function u(L) {
    i26.generateMipmap(L);
  }
  function E(L) {
    return L.isWebGLCubeRenderTarget ? i26.TEXTURE_CUBE_MAP : L.isWebGL3DRenderTarget ? i26.TEXTURE_3D : L.isWebGLArrayRenderTarget || L.isCompressedArrayTexture ? i26.TEXTURE_2D_ARRAY : i26.TEXTURE_2D;
  }
  function v(L, T, V, Z, rt = false) {
    if (L !== null) {
      if (i26[L] !== void 0) return i26[L];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + L + "'");
    }
    let K = T;
    if (T === i26.RED && (V === i26.FLOAT && (K = i26.R32F), V === i26.HALF_FLOAT && (K = i26.R16F), V === i26.UNSIGNED_BYTE && (K = i26.R8)),
 T === i26.RED_INTEGER && (V === i26.UNSIGNED_BYTE && (K = i26.R8UI), V === i26.UNSIGNED_SHORT && (K = i26.R16UI), V === i26.UNSIGNED_INT && (K = i26.R32UI),
 V === i26.BYTE && (K = i26.R8I), V === i26.SHORT && (K = i26.R16I), V === i26.INT && (K = i26.R32I)), T === i26.RG && (V === i26.FLOAT && (K = i26.RG32F),
 V === i26.HALF_FLOAT && (K = i26.RG16F), V === i26.UNSIGNED_BYTE && (K = i26.RG8)), T === i26.RG_INTEGER && (V === i26.UNSIGNED_BYTE && (K = i26.RG8UI),
 V === i26.UNSIGNED_SHORT && (K = i26.RG16UI), V === i26.UNSIGNED_INT && (K = i26.RG32UI), V === i26.BYTE && (K = i26.RG8I), V === i26.SHORT && (K = i26.RG16I),
 V === i26.INT && (K = i26.RG32I)), T === i26.RGB_INTEGER && (V === i26.UNSIGNED_BYTE && (K = i26.RGB8UI), V === i26.UNSIGNED_SHORT && (K = i26.RGB16UI),
 V === i26.UNSIGNED_INT && (K = i26.RGB32UI), V === i26.BYTE && (K = i26.RGB8I), V === i26.SHORT && (K = i26.RGB16I), V === i26.INT && (K = i26.RGB32I)),
 T === i26.RGBA_INTEGER && (V === i26.UNSIGNED_BYTE && (K = i26.RGBA8UI), V === i26.UNSIGNED_SHORT && (K = i26.RGBA16UI), V === i26.UNSIGNED_INT && (K = i26.RGBA32UI),
 V === i26.BYTE && (K = i26.RGBA8I), V === i26.SHORT && (K = i26.RGBA16I), V === i26.INT && (K = i26.RGBA32I)), T === i26.RGB && (V === i26.UNSIGNED_INT_5_9_9_9_REV && (K = i26.RGB9_E5),
 V === i26.UNSIGNED_INT_10F_11F_11F_REV && (K = i26.R11F_G11F_B10F)), T === i26.RGBA) {
      let Ut = rt ? _s : Qt.getTransfer(Z);
      V === i26.FLOAT && (K = i26.RGBA32F), V === i26.HALF_FLOAT && (K = i26.RGBA16F), V === i26.UNSIGNED_BYTE && (K = Ut === te ? i26.SRGB8_ALPHA8 : i26.RGBA8),
 V === i26.UNSIGNED_SHORT_4_4_4_4 && (K = i26.RGBA4), V === i26.UNSIGNED_SHORT_5_5_5_1 && (K = i26.RGB5_A1);
    }
    return (K === i26.R16F || K === i26.R32F || K === i26.RG16F || K === i26.RG32F || K === i26.RGBA16F || K === i26.RGBA32F) && t.get("EXT_color_buffer_float"),
 K;
  }
  function M(L, T) {
    let V;
    return L ? T === null || T === Wn || T === Zi ? V = i26.DEPTH24_STENCIL8 : T === fn ? V = i26.DEPTH32F_STENCIL8 : T === qi && (V = i26.DEPTH24_STENCIL8,
 console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : T === null || T === Wn || T === Zi ? V = i26.DEPTH_COMPONENT24 : T === fn ? V = i26.DEPTH_COMPONENT32F : T === qi && (V = i26.DEPTH_COMPONENT16),
 V;
  }
  function C(L, T) {
    return p(L) === true || L.isFramebufferTexture && L.minFilter !== Ze && L.minFilter !== nn ? Math.log2(Math.max(T.width, T.height)) + 1 : L.mipmaps !== void 0 && L.mipmaps.length > 0 ? L.mipmaps.length : L.isCompressedTexture && Array.isArray(L.image) ? T.mipmaps.length : 1;
  }
  function I(L) {
    let T = L.target;
    T.removeEventListener("dispose", I), B(T), T.isVideoTexture && h.delete(T);
  }
  function f(L) {
    let T = L.target;
    T.removeEventListener("dispose", f), w(T);
  }
  function B(L) {
    let T = n.get(L);
    if (T.__webglInit === void 0) return;
    let V = L.source, Z = m.get(V);
    if (Z) {
      let rt = Z[T.__cacheKey];
      rt.usedTimes--, rt.usedTimes === 0 && A(L), Object.keys(Z).length === 0 && m.delete(V);
    }
    n.remove(L);
  }
  function A(L) {
    let T = n.get(L);
    i26.deleteTexture(T.__webglTexture);
    let V = L.source, Z = m.get(V);
    delete Z[T.__cacheKey], o.memory.textures--;
  }
  function w(L) {
    let T = n.get(L);
    if (L.depthTexture && (L.depthTexture.dispose(), n.remove(L.depthTexture)), L.isWebGLCubeRenderTarget) for (let Z = 0; Z < 6; Z++) {
      if (Array.isArray(T.__webglFramebuffer[Z])) for (let rt = 0; rt < T.__webglFramebuffer[Z].length; rt++) i26.deleteFramebuffer(T.__webglFramebuffer[Z][rt]);
      else i26.deleteFramebuffer(T.__webglFramebuffer[Z]);
      T.__webglDepthbuffer && i26.deleteRenderbuffer(T.__webglDepthbuffer[Z]);
    }
    else {
      if (Array.isArray(T.__webglFramebuffer)) for (let Z = 0; Z < T.__webglFramebuffer.length; Z++) i26.deleteFramebuffer(T.__webglFramebuffer[Z]);
      else i26.deleteFramebuffer(T.__webglFramebuffer);
      if (T.__webglDepthbuffer && i26.deleteRenderbuffer(T.__webglDepthbuffer), T.__webglMultisampledFramebuffer && i26.deleteFramebuffer(T.__webglMultisampledFramebuffer),
 T.__webglColorRenderbuffer) for (let Z = 0; Z < T.__webglColorRenderbuffer.length; Z++) T.__webglColorRenderbuffer[Z] && i26.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);
      T.__webglDepthRenderbuffer && i26.deleteRenderbuffer(T.__webglDepthRenderbuffer);
    }
    let V = L.textures;
    for (let Z = 0, rt = V.length; Z < rt; Z++) {
      let K = n.get(V[Z]);
      K.__webglTexture && (i26.deleteTexture(K.__webglTexture), o.memory.textures--), n.remove(V[Z]);
    }
    n.remove(L);
  }
  let _ = 0;
  function x() {
    _ = 0;
  }
  function P() {
    let L = _;
    return L >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + L + " texture units while this GPU supports only " + s.maxTextures),
 _ += 1, L;
  }
  function b(L) {
    let T = [];
    return T.push(L.wrapS), T.push(L.wrapT), T.push(L.wrapR || 0), T.push(L.magFilter), T.push(L.minFilter), T.push(L.anisotropy), T.push(L.internalFormat),
 T.push(L.format), T.push(L.type), T.push(L.generateMipmaps), T.push(L.premultiplyAlpha), T.push(L.flipY), T.push(L.unpackAlignment), T.push(L.colorSpace),
 T.join();
  }
  function F(L, T) {
    let V = n.get(L);
    if (L.isVideoTexture && mt(L), L.isRenderTargetTexture === false && L.isExternalTexture !== true && L.version > 0 && V.__version !== L.version) {

      let Z = L.image;
      if (Z === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (Z.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        $(V, L, T);
        return;
      }
    } else L.isExternalTexture && (V.__webglTexture = L.sourceTexture ? L.sourceTexture : null);
    e.bindTexture(i26.TEXTURE_2D, V.__webglTexture, i26.TEXTURE0 + T);
  }
  function O(L, T) {
    let V = n.get(L);
    if (L.isRenderTargetTexture === false && L.version > 0 && V.__version !== L.version) {
      $(V, L, T);
      return;
    }
    e.bindTexture(i26.TEXTURE_2D_ARRAY, V.__webglTexture, i26.TEXTURE0 + T);
  }
  function D(L, T) {
    let V = n.get(L);
    if (L.isRenderTargetTexture === false && L.version > 0 && V.__version !== L.version) {
      $(V, L, T);
      return;
    }
    e.bindTexture(i26.TEXTURE_3D, V.__webglTexture, i26.TEXTURE0 + T);
  }
  function U(L, T) {
    let V = n.get(L);
    if (L.version > 0 && V.__version !== L.version) {
      et(V, L, T);
      return;
    }
    e.bindTexture(i26.TEXTURE_CUBE_MAP, V.__webglTexture, i26.TEXTURE0 + T);
  }
  let X = { [ni]: i26.REPEAT, [Nn]: i26.CLAMP_TO_EDGE, [Br]: i26.MIRRORED_REPEAT }, Q = { [Ze]: i26.NEAREST, [Kc]: i26.NEAREST_MIPMAP_NEAREST,
 [Ks]: i26.NEAREST_MIPMAP_LINEAR, [nn]: i26.LINEAR, [Ao]: i26.LINEAR_MIPMAP_NEAREST, [Vn]: i26.LINEAR_MIPMAP_LINEAR }, st = { [eh]: i26.NEVER,
 [ah]: i26.ALWAYS, [nh]: i26.LESS, [El]: i26.LEQUAL, [ih]: i26.EQUAL, [oh]: i26.GEQUAL, [sh]: i26.GREATER, [rh]: i26.NOTEQUAL };
  function Mt(L, T) {
    if (T.type === fn && t.has("OES_texture_float_linear") === false && (T.magFilter === nn || T.magFilter === Ao || T.magFilter === Ks || T.magFilter === Vn || T.minFilter === nn || T.minFilter === Ao || T.minFilter === Ks || T.minFilter === Vn) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),
 i26.texParameteri(L, i26.TEXTURE_WRAP_S, X[T.wrapS]), i26.texParameteri(L, i26.TEXTURE_WRAP_T, X[T.wrapT]), (L === i26.TEXTURE_3D || L === i26.TEXTURE_2D_ARRAY) && i26.texParameteri(L,
 i26.TEXTURE_WRAP_R, X[T.wrapR]), i26.texParameteri(L, i26.TEXTURE_MAG_FILTER, Q[T.magFilter]), i26.texParameteri(L, i26.TEXTURE_MIN_FILTER,
 Q[T.minFilter]), T.compareFunction && (i26.texParameteri(L, i26.TEXTURE_COMPARE_MODE, i26.COMPARE_REF_TO_TEXTURE), i26.texParameteri(L, i26.TEXTURE_COMPARE_FUNC,
 st[T.compareFunction])), t.has("EXT_texture_filter_anisotropic") === true) {
      if (T.magFilter === Ze || T.minFilter !== Ks && T.minFilter !== Vn || T.type === fn && t.has("OES_texture_float_linear") === false) return;
      if (T.anisotropy > 1 || n.get(T).__currentAnisotropy) {
        let V = t.get("EXT_texture_filter_anisotropic");
        i26.texParameterf(L, V.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(T.anisotropy, s.getMaxAnisotropy())), n.get(T).__currentAnisotropy = T.anisotropy;
      }
    }
  }
  function bt(L, T) {
    let V = false;
    L.__webglInit === void 0 && (L.__webglInit = true, T.addEventListener("dispose", I));
    let Z = T.source, rt = m.get(Z);
    rt === void 0 && (rt = {}, m.set(Z, rt));
    let K = b(T);
    if (K !== L.__cacheKey) {
      rt[K] === void 0 && (rt[K] = { texture: i26.createTexture(), usedTimes: 0 }, o.memory.textures++, V = true), rt[K].usedTimes++;
      let Ut = rt[L.__cacheKey];
      Ut !== void 0 && (rt[L.__cacheKey].usedTimes--, Ut.usedTimes === 0 && A(T)), L.__cacheKey = K, L.__webglTexture = rt[K].texture;
    }
    return V;
  }
  function Tt(L, T, V) {
    return Math.floor(Math.floor(L / V) / T);
  }
  function Rt(L, T, V, Z) {
    let K = L.updateRanges;
    if (K.length === 0) e.texSubImage2D(i26.TEXTURE_2D, 0, 0, 0, T.width, T.height, V, Z, T.data);
    else {
      K.sort((ut, Et) => ut.start - Et.start);
      let Ut = 0;
      for (let ut = 1; ut < K.length; ut++) {
        let Et = K[Ut], Gt = K[ut], Ft = Et.start + Et.count, vt = Tt(Gt.start, T.width, 4), Zt = Tt(Et.start, T.width, 4);
        Gt.start <= Ft + 1 && vt === Zt && Tt(Gt.start + Gt.count - 1, T.width, 4) === vt ? Et.count = Math.max(Et.count, Gt.start + Gt.count - Et.start) : (++Ut,
 K[Ut] = Gt);
      }
      K.length = Ut + 1;
      let xt = i26.getParameter(i26.UNPACK_ROW_LENGTH), It = i26.getParameter(i26.UNPACK_SKIP_PIXELS), Lt = i26.getParameter(i26.UNPACK_SKIP_ROWS);
      i26.pixelStorei(i26.UNPACK_ROW_LENGTH, T.width);
      for (let ut = 0, Et = K.length; ut < Et; ut++) {
        let Gt = K[ut], Ft = Math.floor(Gt.start / 4), vt = Math.ceil(Gt.count / 4), Zt = Ft % T.width, z = Math.floor(Ft / T.width), pt = vt,
 _t = 1;
        i26.pixelStorei(i26.UNPACK_SKIP_PIXELS, Zt), i26.pixelStorei(i26.UNPACK_SKIP_ROWS, z), e.texSubImage2D(i26.TEXTURE_2D, 0, Zt, z, pt,
 _t, V, Z, T.data);
      }
      L.clearUpdateRanges(), i26.pixelStorei(i26.UNPACK_ROW_LENGTH, xt), i26.pixelStorei(i26.UNPACK_SKIP_PIXELS, It), i26.pixelStorei(i26.UNPACK_SKIP_ROWS,
 Lt);
    }
  }
  function $(L, T, V) {
    let Z = i26.TEXTURE_2D;
    (T.isDataArrayTexture || T.isCompressedArrayTexture) && (Z = i26.TEXTURE_2D_ARRAY), T.isData3DTexture && (Z = i26.TEXTURE_3D);
    let rt = bt(L, T), K = T.source;
    e.bindTexture(Z, L.__webglTexture, i26.TEXTURE0 + V);
    let Ut = n.get(K);
    if (K.version !== Ut.__version || rt === true) {
      e.activeTexture(i26.TEXTURE0 + V);
      let xt = Qt.getPrimaries(Qt.workingColorSpace), It = T.colorSpace === wn ? null : Qt.getPrimaries(T.colorSpace), Lt = T.colorSpace === wn || xt === It ? i26.NONE : i26.BROWSER_DEFAULT_WEBGL;
      i26.pixelStorei(i26.UNPACK_FLIP_Y_WEBGL, T.flipY), i26.pixelStorei(i26.UNPACK_PREMULTIPLY_ALPHA_WEBGL, T.premultiplyAlpha), i26.pixelStorei(i26.UNPACK_ALIGNMENT,
 T.unpackAlignment), i26.pixelStorei(i26.UNPACK_COLORSPACE_CONVERSION_WEBGL, Lt);
      let ut = S(T.image, false, s.maxTextureSize);
      ut = Xt(T, ut);
      let Et = r.convert(T.format, T.colorSpace), Gt = r.convert(T.type), Ft = v(T.internalFormat, Et, Gt, T.colorSpace, T.isVideoTexture);
      Mt(Z, T);
      let vt, Zt = T.mipmaps, z = T.isVideoTexture !== true, pt = Ut.__version === void 0 || rt === true, _t = K.dataReady, Ct = C(T, ut);
      if (T.isDepthTexture) Ft = M(T.format === $i, T.type), pt && (z ? e.texStorage2D(i26.TEXTURE_2D, 1, Ft, ut.width, ut.height) : e.texImage2D(i26.TEXTURE_2D,
 0, Ft, ut.width, ut.height, 0, Et, Gt, null));
      else if (T.isDataTexture) if (Zt.length > 0) {
        z && pt && e.texStorage2D(i26.TEXTURE_2D, Ct, Ft, Zt[0].width, Zt[0].height);
        for (let dt = 0, it = Zt.length; dt < it; dt++) vt = Zt[dt], z ? _t && e.texSubImage2D(i26.TEXTURE_2D, dt, 0, 0, vt.width, vt.height,
 Et, Gt, vt.data) : e.texImage2D(i26.TEXTURE_2D, dt, Ft, vt.width, vt.height, 0, Et, Gt, vt.data);
        T.generateMipmaps = false;
      } else z ? (pt && e.texStorage2D(i26.TEXTURE_2D, Ct, Ft, ut.width, ut.height), _t && Rt(T, ut, Et, Gt)) : e.texImage2D(i26.TEXTURE_2D,
 0, Ft, ut.width, ut.height, 0, Et, Gt, ut.data);
      else if (T.isCompressedTexture) if (T.isCompressedArrayTexture) {
        z && pt && e.texStorage3D(i26.TEXTURE_2D_ARRAY, Ct, Ft, Zt[0].width, Zt[0].height, ut.depth);
        for (let dt = 0, it = Zt.length; dt < it; dt++) if (vt = Zt[dt], T.format !== Je) if (Et !== null) if (z) {
          if (_t) if (T.layerUpdates.size > 0) {
            let Dt = Ll(vt.width, vt.height, T.format, T.type);
            for (let Yt of T.layerUpdates) {
              let oe = vt.data.subarray(Yt * Dt / vt.data.BYTES_PER_ELEMENT, (Yt + 1) * Dt / vt.data.BYTES_PER_ELEMENT);
              e.compressedTexSubImage3D(i26.TEXTURE_2D_ARRAY, dt, 0, 0, Yt, vt.width, vt.height, 1, Et, oe);
            }
            T.clearLayerUpdates();
          } else e.compressedTexSubImage3D(i26.TEXTURE_2D_ARRAY, dt, 0, 0, 0, vt.width, vt.height, ut.depth, Et, vt.data);
        } else e.compressedTexImage3D(i26.TEXTURE_2D_ARRAY, dt, Ft, vt.width, vt.height, ut.depth, 0, vt.data, 0, 0);
        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else z ? _t && e.texSubImage3D(i26.TEXTURE_2D_ARRAY, dt, 0, 0, 0, vt.width, vt.height, ut.depth, Et, Gt, vt.data) : e.texImage3D(i26.TEXTURE_2D_ARRAY,
 dt, Ft, vt.width, vt.height, ut.depth, 0, Et, Gt, vt.data);
      } else {
        z && pt && e.texStorage2D(i26.TEXTURE_2D, Ct, Ft, Zt[0].width, Zt[0].height);
        for (let dt = 0, it = Zt.length; dt < it; dt++) vt = Zt[dt], T.format !== Je ? Et !== null ? z ? _t && e.compressedTexSubImage2D(i26.TEXTURE_2D,
 dt, 0, 0, vt.width, vt.height, Et, vt.data) : e.compressedTexImage2D(i26.TEXTURE_2D, dt, Ft, vt.width, vt.height, 0, vt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : z ? _t && e.texSubImage2D(i26.TEXTURE_2D,
 dt, 0, 0, vt.width, vt.height, Et, Gt, vt.data) : e.texImage2D(i26.TEXTURE_2D, dt, Ft, vt.width, vt.height, 0, Et, Gt, vt.data);
      }
      else if (T.isDataArrayTexture) if (z) {
        if (pt && e.texStorage3D(i26.TEXTURE_2D_ARRAY, Ct, Ft, ut.width, ut.height, ut.depth), _t) if (T.layerUpdates.size > 0) {
          let dt = Ll(ut.width, ut.height, T.format, T.type);
          for (let it of T.layerUpdates) {
            let Dt = ut.data.subarray(it * dt / ut.data.BYTES_PER_ELEMENT, (it + 1) * dt / ut.data.BYTES_PER_ELEMENT);
            e.texSubImage3D(i26.TEXTURE_2D_ARRAY, 0, 0, 0, it, ut.width, ut.height, 1, Et, Gt, Dt);
          }
          T.clearLayerUpdates();
        } else e.texSubImage3D(i26.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ut.width, ut.height, ut.depth, Et, Gt, ut.data);
      } else e.texImage3D(i26.TEXTURE_2D_ARRAY, 0, Ft, ut.width, ut.height, ut.depth, 0, Et, Gt, ut.data);
      else if (T.isData3DTexture) z ? (pt && e.texStorage3D(i26.TEXTURE_3D, Ct, Ft, ut.width, ut.height, ut.depth), _t && e.texSubImage3D(i26.TEXTURE_3D,
 0, 0, 0, 0, ut.width, ut.height, ut.depth, Et, Gt, ut.data)) : e.texImage3D(i26.TEXTURE_3D, 0, Ft, ut.width, ut.height, ut.depth, 0, Et, Gt,
 ut.data);
      else if (T.isFramebufferTexture) {
        if (pt) if (z) e.texStorage2D(i26.TEXTURE_2D, Ct, Ft, ut.width, ut.height);
        else {
          let dt = ut.width, it = ut.height;
          for (let Dt = 0; Dt < Ct; Dt++) e.texImage2D(i26.TEXTURE_2D, Dt, Ft, dt, it, 0, Et, Gt, null), dt >>= 1, it >>= 1;
        }
      } else if (Zt.length > 0) {
        if (z && pt) {
          let dt = Wt(Zt[0]);
          e.texStorage2D(i26.TEXTURE_2D, Ct, Ft, dt.width, dt.height);
        }
        for (let dt = 0, it = Zt.length; dt < it; dt++) vt = Zt[dt], z ? _t && e.texSubImage2D(i26.TEXTURE_2D, dt, 0, 0, Et, Gt, vt) : e.texImage2D(i26.TEXTURE_2D,
 dt, Ft, Et, Gt, vt);
        T.generateMipmaps = false;
      } else if (z) {
        if (pt) {
          let dt = Wt(ut);
          e.texStorage2D(i26.TEXTURE_2D, Ct, Ft, dt.width, dt.height);
        }
        _t && e.texSubImage2D(i26.TEXTURE_2D, 0, 0, 0, Et, Gt, ut);
      } else e.texImage2D(i26.TEXTURE_2D, 0, Ft, Et, Gt, ut);
      p(T) && u(Z), Ut.__version = K.version, T.onUpdate && T.onUpdate(T);
    }
    L.__version = T.version;
  }
  function et(L, T, V) {
    if (T.image.length !== 6) return;
    let Z = bt(L, T), rt = T.source;
    e.bindTexture(i26.TEXTURE_CUBE_MAP, L.__webglTexture, i26.TEXTURE0 + V);
    let K = n.get(rt);
    if (rt.version !== K.__version || Z === true) {
      e.activeTexture(i26.TEXTURE0 + V);
      let Ut = Qt.getPrimaries(Qt.workingColorSpace), xt = T.colorSpace === wn ? null : Qt.getPrimaries(T.colorSpace), It = T.colorSpace === wn || Ut === xt ? i26.NONE : i26.BROWSER_DEFAULT_WEBGL;
      i26.pixelStorei(i26.UNPACK_FLIP_Y_WEBGL, T.flipY), i26.pixelStorei(i26.UNPACK_PREMULTIPLY_ALPHA_WEBGL, T.premultiplyAlpha), i26.pixelStorei(i26.UNPACK_ALIGNMENT,
 T.unpackAlignment), i26.pixelStorei(i26.UNPACK_COLORSPACE_CONVERSION_WEBGL, It);
      let Lt = T.isCompressedTexture || T.image[0].isCompressedTexture, ut = T.image[0] && T.image[0].isDataTexture, Et = [];
      for (let it = 0; it < 6; it++) !Lt && !ut ? Et[it] = S(T.image[it], true, s.maxCubemapSize) : Et[it] = ut ? T.image[it].image : T.image[it],
 Et[it] = Xt(T, Et[it]);
      let Gt = Et[0], Ft = r.convert(T.format, T.colorSpace), vt = r.convert(T.type), Zt = v(T.internalFormat, Ft, vt, T.colorSpace), z = T.isVideoTexture !== true,
 pt = K.__version === void 0 || Z === true, _t = rt.dataReady, Ct = C(T, Gt);
      Mt(i26.TEXTURE_CUBE_MAP, T);
      let dt;
      if (Lt) {
        z && pt && e.texStorage2D(i26.TEXTURE_CUBE_MAP, Ct, Zt, Gt.width, Gt.height);
        for (let it = 0; it < 6; it++) {
          dt = Et[it].mipmaps;
          for (let Dt = 0; Dt < dt.length; Dt++) {
            let Yt = dt[Dt];
            T.format !== Je ? Ft !== null ? z ? _t && e.compressedTexSubImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it, Dt, 0, 0, Yt.width, Yt.height,
 Ft, Yt.data) : e.compressedTexImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it, Dt, Zt, Yt.width, Yt.height, 0, Yt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : z ? _t && e.texSubImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it,
 Dt, 0, 0, Yt.width, Yt.height, Ft, vt, Yt.data) : e.texImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it, Dt, Zt, Yt.width, Yt.height, 0, Ft, vt,
 Yt.data);
          }
        }
      } else {
        if (dt = T.mipmaps, z && pt) {
          dt.length > 0 && Ct++;
          let it = Wt(Et[0]);
          e.texStorage2D(i26.TEXTURE_CUBE_MAP, Ct, Zt, it.width, it.height);
        }
        for (let it = 0; it < 6; it++) if (ut) {
          z ? _t && e.texSubImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it, 0, 0, 0, Et[it].width, Et[it].height, Ft, vt, Et[it].data) : e.texImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it,
 0, Zt, Et[it].width, Et[it].height, 0, Ft, vt, Et[it].data);
          for (let Dt = 0; Dt < dt.length; Dt++) {
            let oe = dt[Dt].image[it].image;
            z ? _t && e.texSubImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it, Dt + 1, 0, 0, oe.width, oe.height, Ft, vt, oe.data) : e.texImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it,
 Dt + 1, Zt, oe.width, oe.height, 0, Ft, vt, oe.data);
          }
        } else {
          z ? _t && e.texSubImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it, 0, 0, 0, Ft, vt, Et[it]) : e.texImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it,
 0, Zt, Ft, vt, Et[it]);
          for (let Dt = 0; Dt < dt.length; Dt++) {
            let Yt = dt[Dt];
            z ? _t && e.texSubImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it, Dt + 1, 0, 0, Ft, vt, Yt.image[it]) : e.texImage2D(i26.TEXTURE_CUBE_MAP_POSITIVE_X + it,
 Dt + 1, Zt, Ft, vt, Yt.image[it]);
          }
        }
      }
      p(T) && u(i26.TEXTURE_CUBE_MAP), K.__version = rt.version, T.onUpdate && T.onUpdate(T);
    }
    L.__version = T.version;
  }
  function lt(L, T, V, Z, rt, K) {
    let Ut = r.convert(V.format, V.colorSpace), xt = r.convert(V.type), It = v(V.internalFormat, Ut, xt, V.colorSpace), Lt = n.get(T), ut = n.get(V);
    if (ut.__renderTarget = T, !Lt.__hasExternalTextures) {
      let Et = Math.max(1, T.width >> K), Gt = Math.max(1, T.height >> K);
      rt === i26.TEXTURE_3D || rt === i26.TEXTURE_2D_ARRAY ? e.texImage3D(rt, K, It, Et, Gt, T.depth, 0, Ut, xt, null) : e.texImage2D(rt, K,
 It, Et, Gt, 0, Ut, xt, null);
    }
    e.bindFramebuffer(i26.FRAMEBUFFER, L), at(T) ? a.framebufferTexture2DMultisampleEXT(i26.FRAMEBUFFER, Z, rt, ut.__webglTexture, 0, gt(T)) : (rt === i26.TEXTURE_2D || rt >= i26.TEXTURE_CUBE_MAP_POSITIVE_X && rt <= i26.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i26.framebufferTexture2D(i26.FRAMEBUFFER,
 Z, rt, ut.__webglTexture, K), e.bindFramebuffer(i26.FRAMEBUFFER, null);
  }
  function ct(L, T, V) {
    if (i26.bindRenderbuffer(i26.RENDERBUFFER, L), T.depthBuffer) {
      let Z = T.depthTexture, rt = Z && Z.isDepthTexture ? Z.type : null, K = M(T.stencilBuffer, rt), Ut = T.stencilBuffer ? i26.DEPTH_STENCIL_ATTACHMENT : i26.DEPTH_ATTACHMENT,
 xt = gt(T);
      at(T) ? a.renderbufferStorageMultisampleEXT(i26.RENDERBUFFER, xt, K, T.width, T.height) : V ? i26.renderbufferStorageMultisample(i26.RENDERBUFFER,
 xt, K, T.width, T.height) : i26.renderbufferStorage(i26.RENDERBUFFER, K, T.width, T.height), i26.framebufferRenderbuffer(i26.FRAMEBUFFER, Ut,
 i26.RENDERBUFFER, L);
    } else {
      let Z = T.textures;
      for (let rt = 0; rt < Z.length; rt++) {
        let K = Z[rt], Ut = r.convert(K.format, K.colorSpace), xt = r.convert(K.type), It = v(K.internalFormat, Ut, xt, K.colorSpace), Lt = gt(T);
        V && at(T) === false ? i26.renderbufferStorageMultisample(i26.RENDERBUFFER, Lt, It, T.width, T.height) : at(T) ? a.renderbufferStorageMultisampleEXT(i26.RENDERBUFFER,
 Lt, It, T.width, T.height) : i26.renderbufferStorage(i26.RENDERBUFFER, It, T.width, T.height);
      }
    }
    i26.bindRenderbuffer(i26.RENDERBUFFER, null);
  }
  function ot(L, T) {
    if (T && T.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i26.FRAMEBUFFER, L), !(T.depthTexture && T.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let Z = n.get(T.depthTexture);
    Z.__renderTarget = T, (!Z.__webglTexture || T.depthTexture.image.width !== T.width || T.depthTexture.image.height !== T.height) && (T.depthTexture.image.width = T.width,
 T.depthTexture.image.height = T.height, T.depthTexture.needsUpdate = true), F(T.depthTexture, 0);
    let rt = Z.__webglTexture, K = gt(T);
    if (T.depthTexture.format === Ui) at(T) ? a.framebufferTexture2DMultisampleEXT(i26.FRAMEBUFFER, i26.DEPTH_ATTACHMENT, i26.TEXTURE_2D, rt,
 0, K) : i26.framebufferTexture2D(i26.FRAMEBUFFER, i26.DEPTH_ATTACHMENT, i26.TEXTURE_2D, rt, 0);
    else if (T.depthTexture.format === $i) at(T) ? a.framebufferTexture2DMultisampleEXT(i26.FRAMEBUFFER, i26.DEPTH_STENCIL_ATTACHMENT, i26.TEXTURE_2D,
 rt, 0, K) : i26.framebufferTexture2D(i26.FRAMEBUFFER, i26.DEPTH_STENCIL_ATTACHMENT, i26.TEXTURE_2D, rt, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function wt(L) {
    let T = n.get(L), V = L.isWebGLCubeRenderTarget === true;
    if (T.__boundDepthTexture !== L.depthTexture) {
      let Z = L.depthTexture;
      if (T.__depthDisposeCallback && T.__depthDisposeCallback(), Z) {
        let rt = () => {
          delete T.__boundDepthTexture, delete T.__depthDisposeCallback, Z.removeEventListener("dispose", rt);
        };
        Z.addEventListener("dispose", rt), T.__depthDisposeCallback = rt;
      }
      T.__boundDepthTexture = Z;
    }
    if (L.depthTexture && !T.__autoAllocateDepthBuffer) {
      if (V) throw new Error("target.depthTexture not supported in Cube render targets");
      let Z = L.texture.mipmaps;
      Z && Z.length > 0 ? ot(T.__webglFramebuffer[0], L) : ot(T.__webglFramebuffer, L);
    } else if (V) {
      T.__webglDepthbuffer = [];
      for (let Z = 0; Z < 6; Z++) if (e.bindFramebuffer(i26.FRAMEBUFFER, T.__webglFramebuffer[Z]), T.__webglDepthbuffer[Z] === void 0) T.__webglDepthbuffer[Z] = i26.createRenderbuffer(),
 ct(T.__webglDepthbuffer[Z], L, false);
      else {
        let rt = L.stencilBuffer ? i26.DEPTH_STENCIL_ATTACHMENT : i26.DEPTH_ATTACHMENT, K = T.__webglDepthbuffer[Z];
        i26.bindRenderbuffer(i26.RENDERBUFFER, K), i26.framebufferRenderbuffer(i26.FRAMEBUFFER, rt, i26.RENDERBUFFER, K);
      }
    } else {
      let Z = L.texture.mipmaps;
      if (Z && Z.length > 0 ? e.bindFramebuffer(i26.FRAMEBUFFER, T.__webglFramebuffer[0]) : e.bindFramebuffer(i26.FRAMEBUFFER, T.__webglFramebuffer),
 T.__webglDepthbuffer === void 0) T.__webglDepthbuffer = i26.createRenderbuffer(), ct(T.__webglDepthbuffer, L, false);
      else {
        let rt = L.stencilBuffer ? i26.DEPTH_STENCIL_ATTACHMENT : i26.DEPTH_ATTACHMENT, K = T.__webglDepthbuffer;
        i26.bindRenderbuffer(i26.RENDERBUFFER, K), i26.framebufferRenderbuffer(i26.FRAMEBUFFER, rt, i26.RENDERBUFFER, K);
      }
    }
    e.bindFramebuffer(i26.FRAMEBUFFER, null);
  }
  function Ht(L, T, V) {
    let Z = n.get(L);
    T !== void 0 && lt(Z.__webglFramebuffer, L, L.texture, i26.COLOR_ATTACHMENT0, i26.TEXTURE_2D, 0), V !== void 0 && wt(L);
  }
  function N(L) {
    let T = L.texture, V = n.get(L), Z = n.get(T);
    L.addEventListener("dispose", f);
    let rt = L.textures, K = L.isWebGLCubeRenderTarget === true, Ut = rt.length > 1;
    if (Ut || (Z.__webglTexture === void 0 && (Z.__webglTexture = i26.createTexture()), Z.__version = T.version, o.memory.textures++), K) {
      V.__webglFramebuffer = [];
      for (let xt = 0; xt < 6; xt++) if (T.mipmaps && T.mipmaps.length > 0) {
        V.__webglFramebuffer[xt] = [];
        for (let It = 0; It < T.mipmaps.length; It++) V.__webglFramebuffer[xt][It] = i26.createFramebuffer();
      } else V.__webglFramebuffer[xt] = i26.createFramebuffer();
    } else {
      if (T.mipmaps && T.mipmaps.length > 0) {
        V.__webglFramebuffer = [];
        for (let xt = 0; xt < T.mipmaps.length; xt++) V.__webglFramebuffer[xt] = i26.createFramebuffer();
      } else V.__webglFramebuffer = i26.createFramebuffer();
      if (Ut) for (let xt = 0, It = rt.length; xt < It; xt++) {
        let Lt = n.get(rt[xt]);
        Lt.__webglTexture === void 0 && (Lt.__webglTexture = i26.createTexture(), o.memory.textures++);
      }
      if (L.samples > 0 && at(L) === false) {
        V.__webglMultisampledFramebuffer = i26.createFramebuffer(), V.__webglColorRenderbuffer = [], e.bindFramebuffer(i26.FRAMEBUFFER, V.__webglMultisampledFramebuffer);
        for (let xt = 0; xt < rt.length; xt++) {
          let It = rt[xt];
          V.__webglColorRenderbuffer[xt] = i26.createRenderbuffer(), i26.bindRenderbuffer(i26.RENDERBUFFER, V.__webglColorRenderbuffer[xt]);
          let Lt = r.convert(It.format, It.colorSpace), ut = r.convert(It.type), Et = v(It.internalFormat, Lt, ut, It.colorSpace, L.isXRRenderTarget === true),
 Gt = gt(L);
          i26.renderbufferStorageMultisample(i26.RENDERBUFFER, Gt, Et, L.width, L.height), i26.framebufferRenderbuffer(i26.FRAMEBUFFER, i26.COLOR_ATTACHMENT0 + xt,
 i26.RENDERBUFFER, V.__webglColorRenderbuffer[xt]);
        }
        i26.bindRenderbuffer(i26.RENDERBUFFER, null), L.depthBuffer && (V.__webglDepthRenderbuffer = i26.createRenderbuffer(), ct(V.__webglDepthRenderbuffer,
 L, true)), e.bindFramebuffer(i26.FRAMEBUFFER, null);
      }
    }
    if (K) {
      e.bindTexture(i26.TEXTURE_CUBE_MAP, Z.__webglTexture), Mt(i26.TEXTURE_CUBE_MAP, T);
      for (let xt = 0; xt < 6; xt++) if (T.mipmaps && T.mipmaps.length > 0) for (let It = 0; It < T.mipmaps.length; It++) lt(V.__webglFramebuffer[xt][It],
 L, T, i26.COLOR_ATTACHMENT0, i26.TEXTURE_CUBE_MAP_POSITIVE_X + xt, It);
      else lt(V.__webglFramebuffer[xt], L, T, i26.COLOR_ATTACHMENT0, i26.TEXTURE_CUBE_MAP_POSITIVE_X + xt, 0);
      p(T) && u(i26.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Ut) {
      for (let xt = 0, It = rt.length; xt < It; xt++) {
        let Lt = rt[xt], ut = n.get(Lt), Et = i26.TEXTURE_2D;
        (L.isWebGL3DRenderTarget || L.isWebGLArrayRenderTarget) && (Et = L.isWebGL3DRenderTarget ? i26.TEXTURE_3D : i26.TEXTURE_2D_ARRAY), e.bindTexture(Et,
 ut.__webglTexture), Mt(Et, Lt), lt(V.__webglFramebuffer, L, Lt, i26.COLOR_ATTACHMENT0 + xt, Et, 0), p(Lt) && u(Et);
      }
      e.unbindTexture();
    } else {
      let xt = i26.TEXTURE_2D;
      if ((L.isWebGL3DRenderTarget || L.isWebGLArrayRenderTarget) && (xt = L.isWebGL3DRenderTarget ? i26.TEXTURE_3D : i26.TEXTURE_2D_ARRAY),
 e.bindTexture(xt, Z.__webglTexture), Mt(xt, T), T.mipmaps && T.mipmaps.length > 0) for (let It = 0; It < T.mipmaps.length; It++) lt(V.__webglFramebuffer[It],
 L, T, i26.COLOR_ATTACHMENT0, xt, It);
      else lt(V.__webglFramebuffer, L, T, i26.COLOR_ATTACHMENT0, xt, 0);
      p(T) && u(xt), e.unbindTexture();
    }
    L.depthBuffer && wt(L);
  }
  function J(L) {
    let T = L.textures;
    for (let V = 0, Z = T.length; V < Z; V++) {
      let rt = T[V];
      if (p(rt)) {
        let K = E(L), Ut = n.get(rt).__webglTexture;
        e.bindTexture(K, Ut), u(K), e.unbindTexture();
      }
    }
  }
  let j = [], tt = [];
  function q(L) {
    if (L.samples > 0) {
      if (at(L) === false) {
        let T = L.textures, V = L.width, Z = L.height, rt = i26.COLOR_BUFFER_BIT, K = L.stencilBuffer ? i26.DEPTH_STENCIL_ATTACHMENT : i26.DEPTH_ATTACHMENT,
 Ut = n.get(L), xt = T.length > 1;
        if (xt) for (let Lt = 0; Lt < T.length; Lt++) e.bindFramebuffer(i26.FRAMEBUFFER, Ut.__webglMultisampledFramebuffer), i26.framebufferRenderbuffer(i26.FRAMEBUFFER,
 i26.COLOR_ATTACHMENT0 + Lt, i26.RENDERBUFFER, null), e.bindFramebuffer(i26.FRAMEBUFFER, Ut.__webglFramebuffer), i26.framebufferTexture2D(i26.DRAW_FRAMEBUFFER,
 i26.COLOR_ATTACHMENT0 + Lt, i26.TEXTURE_2D, null, 0);
        e.bindFramebuffer(i26.READ_FRAMEBUFFER, Ut.__webglMultisampledFramebuffer);
        let It = L.texture.mipmaps;
        It && It.length > 0 ? e.bindFramebuffer(i26.DRAW_FRAMEBUFFER, Ut.__webglFramebuffer[0]) : e.bindFramebuffer(i26.DRAW_FRAMEBUFFER, Ut.__webglFramebuffer);
        for (let Lt = 0; Lt < T.length; Lt++) {
          if (L.resolveDepthBuffer && (L.depthBuffer && (rt |= i26.DEPTH_BUFFER_BIT), L.stencilBuffer && L.resolveStencilBuffer && (rt |= i26.STENCIL_BUFFER_BIT)),
 xt) {
            i26.framebufferRenderbuffer(i26.READ_FRAMEBUFFER, i26.COLOR_ATTACHMENT0, i26.RENDERBUFFER, Ut.__webglColorRenderbuffer[Lt]);
            let ut = n.get(T[Lt]).__webglTexture;
            i26.framebufferTexture2D(i26.DRAW_FRAMEBUFFER, i26.COLOR_ATTACHMENT0, i26.TEXTURE_2D, ut, 0);
          }
          i26.blitFramebuffer(0, 0, V, Z, 0, 0, V, Z, rt, i26.NEAREST), c === true && (j.length = 0, tt.length = 0, j.push(i26.COLOR_ATTACHMENT0 + Lt),
 L.depthBuffer && L.resolveDepthBuffer === false && (j.push(K), tt.push(K), i26.invalidateFramebuffer(i26.DRAW_FRAMEBUFFER, tt)), i26.invalidateFramebuffer(i26.READ_FRAMEBUFFER,
 j));
        }
        if (e.bindFramebuffer(i26.READ_FRAMEBUFFER, null), e.bindFramebuffer(i26.DRAW_FRAMEBUFFER, null), xt) for (let Lt = 0; Lt < T.length;
 Lt++) {
          e.bindFramebuffer(i26.FRAMEBUFFER, Ut.__webglMultisampledFramebuffer), i26.framebufferRenderbuffer(i26.FRAMEBUFFER, i26.COLOR_ATTACHMENT0 + Lt,
 i26.RENDERBUFFER, Ut.__webglColorRenderbuffer[Lt]);
          let ut = n.get(T[Lt]).__webglTexture;
          e.bindFramebuffer(i26.FRAMEBUFFER, Ut.__webglFramebuffer), i26.framebufferTexture2D(i26.DRAW_FRAMEBUFFER, i26.COLOR_ATTACHMENT0 + Lt,
 i26.TEXTURE_2D, ut, 0);
        }
        e.bindFramebuffer(i26.DRAW_FRAMEBUFFER, Ut.__webglMultisampledFramebuffer);
      } else if (L.depthBuffer && L.resolveDepthBuffer === false && c) {
        let T = L.stencilBuffer ? i26.DEPTH_STENCIL_ATTACHMENT : i26.DEPTH_ATTACHMENT;
        i26.invalidateFramebuffer(i26.DRAW_FRAMEBUFFER, [T]);
      }
    }
  }
  function gt(L) {
    return Math.min(s.maxSamples, L.samples);
  }
  function at(L) {
    let T = n.get(L);
    return L.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === true && T.__useRenderToTexture !== false;
  }
  function mt(L) {
    let T = o.render.frame;
    h.get(L) !== T && (h.set(L, T), L.update());
  }
  function Xt(L, T) {
    let V = L.colorSpace, Z = L.format, rt = L.type;
    return L.isCompressedTexture === true || L.isVideoTexture === true || V !== ii && V !== wn && (Qt.getTransfer(V) === te ? (Z !== Je || rt !== an) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:",
 V)), T;
  }
  function Wt(L) {
    return typeof HTMLImageElement < "u" && L instanceof HTMLImageElement ? (l.width = L.naturalWidth || L.width, l.height = L.naturalHeight || L.height) : typeof VideoFrame < "u" && L instanceof VideoFrame ? (l.width = L.displayWidth,
 l.height = L.displayHeight) : (l.width = L.width, l.height = L.height), l;
  }
  this.allocateTextureUnit = P, this.resetTextureUnits = x, this.setTexture2D = F, this.setTexture2DArray = O, this.setTexture3D = D, this.setTextureCube = U,
 this.rebindTextures = Ht, this.setupRenderTarget = N, this.updateRenderTargetMipmap = J, this.updateMultisampleRenderTarget = q, this.setupDepthRenderbuffer = wt,
 this.setupFrameBufferTexture = lt, this.useMultisampledRTT = at;
}
function Pg(i26, t) {
  function e(n, s = wn) {
    let r, o = Qt.getTransfer(s);
    if (n === an) return i26.UNSIGNED_BYTE;
    if (n === Co) return i26.UNSIGNED_SHORT_4_4_4_4;
    if (n === Po) return i26.UNSIGNED_SHORT_5_5_5_1;
    if (n === _l) return i26.UNSIGNED_INT_5_9_9_9_REV;
    if (n === yl) return i26.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === gl) return i26.BYTE;
    if (n === xl) return i26.SHORT;
    if (n === qi) return i26.UNSIGNED_SHORT;
    if (n === Ro) return i26.INT;
    if (n === Wn) return i26.UNSIGNED_INT;
    if (n === fn) return i26.FLOAT;
    if (n === $e) return i26.HALF_FLOAT;
    if (n === vl) return i26.ALPHA;
    if (n === Ml) return i26.RGB;
    if (n === Je) return i26.RGBA;
    if (n === Ui) return i26.DEPTH_COMPONENT;
    if (n === $i) return i26.DEPTH_STENCIL;
    if (n === Sl) return i26.RED;
    if (n === Io) return i26.RED_INTEGER;
    if (n === bl) return i26.RG;
    if (n === Lo) return i26.RG_INTEGER;
    if (n === Do) return i26.RGBA_INTEGER;
    if (n === Qs || n === js || n === tr || n === er) if (o === te) if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (n === Qs) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (n === js) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (n === tr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (n === er) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (n === Qs) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (n === js) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (n === tr) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (n === er) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (n === Uo || n === Fo || n === No || n === Bo) if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (n === Uo) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (n === Fo) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (n === No) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (n === Bo) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (n === Oo || n === ko || n === zo) if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (n === Oo || n === ko) return o === te ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (n === zo) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (n === Ho || n === Go || n === Vo || n === Wo || n === Xo || n === Yo || n === qo || n === Zo || n === $o || n === Jo || n === Ko || n === Qo || n === jo || n === ta) if (r = t.get("WEBGL_compressed_texture_astc"),
 r !== null) {
      if (n === Ho) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (n === Go) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (n === Vo) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (n === Wo) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (n === Xo) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (n === Yo) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (n === qo) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (n === Zo) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (n === $o) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (n === Jo) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (n === Ko) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (n === Qo) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (n === jo) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (n === ta) return o === te ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (n === ea || n === na || n === ia) if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
      if (n === ea) return o === te ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (n === na) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (n === ia) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (n === sa || n === ra || n === oa || n === aa) if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
      if (n === sa) return r.COMPRESSED_RED_RGTC1_EXT;
      if (n === ra) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (n === oa) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (n === aa) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return n === Zi ? i26.UNSIGNED_INT_24_8 : i26[n] !== void 0 ? i26[n] : null;
  }
  return { convert: e };
}
var Ig = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Lg = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, Xl = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e) {
    if (this.texture === null) {
      let n = new Is(t.texture);
      (t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = n;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      let e = t.cameras[0].viewport, n = new xe({ vertexShader: Ig, fragmentShader: Lg, uniforms: { depthColor: { value: this.texture }, depthWidth: {
 value: e.z }, depthHeight: { value: e.w } } });
      this.mesh = new nt(new Ge(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}, Yl = class extends bn {
  constructor(t, e) {
    super();
    let n = this, s = null, r = 1, o = null, a = "local-floor", c = 1, l = null, h = null, d = null, m = null, g = null, y = null, S = typeof XRWebGLBinding < "u",
 p = new Xl(), u = {}, E = e.getContextAttributes(), v = null, M = null, C = [], I = [], f = new ht(), B = null, A = new Te();
    A.viewport = new ne();
    let w = new Te();
    w.viewport = new ne();
    let _ = [A, w], x = new co(), P = null, b = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function($) {
      let et = C[$];
      return et === void 0 && (et = new Bi(), C[$] = et), et.getTargetRaySpace();
    }, this.getControllerGrip = function($) {
      let et = C[$];
      return et === void 0 && (et = new Bi(), C[$] = et), et.getGripSpace();
    }, this.getHand = function($) {
      let et = C[$];
      return et === void 0 && (et = new Bi(), C[$] = et), et.getHandSpace();
    };
    function F($) {
      let et = I.indexOf($.inputSource);
      if (et === -1) return;
      let lt = C[et];
      lt !== void 0 && (lt.update($.inputSource, $.frame, l || o), lt.dispatchEvent({ type: $.type, data: $.inputSource }));
    }
    function O() {
      s.removeEventListener("select", F), s.removeEventListener("selectstart", F), s.removeEventListener("selectend", F), s.removeEventListener("squeeze",
 F), s.removeEventListener("squeezestart", F), s.removeEventListener("squeezeend", F), s.removeEventListener("end", O), s.removeEventListener("inputsourceschange",
 D);
      for (let $ = 0; $ < C.length; $++) {
        let et = I[$];
        et !== null && (I[$] = null, C[$].disconnect(et));
      }
      P = null, b = null, p.reset();
      for (let $ in u) delete u[$];
      t.setRenderTarget(v), g = null, m = null, d = null, s = null, M = null, Rt.stop(), n.isPresenting = false, t.setPixelRatio(B), t.setSize(f.width,
 f.height, false), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function($) {
      r = $, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function($) {
      a = $, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || o;
    }, this.setReferenceSpace = function($) {
      l = $;
    }, this.getBaseLayer = function() {
      return m !== null ? m : g;
    }, this.getBinding = function() {
      return d === null && S && (d = new XRWebGLBinding(s, e)), d;
    }, this.getFrame = function() {
      return y;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function($) {
      if (s = $, s !== null) {
        if (v = t.getRenderTarget(), s.addEventListener("select", F), s.addEventListener("selectstart", F), s.addEventListener("selectend", F),
 s.addEventListener("squeeze", F), s.addEventListener("squeezestart", F), s.addEventListener("squeezeend", F), s.addEventListener("end", O),
 s.addEventListener("inputsourceschange", D), E.xrCompatible !== true && await e.makeXRCompatible(), B = t.getPixelRatio(), t.getSize(f), S && "createProjectionLayer" in XRWebGLBinding.prototype) {

          let lt = null, ct = null, ot = null;
          E.depth && (ot = E.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, lt = E.stencil ? $i : Ui, ct = E.stencil ? Zi : Wn);
          let wt = { colorFormat: e.RGBA8, depthFormat: ot, scaleFactor: r };
          d = this.getBinding(), m = d.createProjectionLayer(wt), s.updateRenderState({ layers: [m] }), t.setPixelRatio(1), t.setSize(m.textureWidth,
 m.textureHeight, false), M = new Pe(m.textureWidth, m.textureHeight, { format: Je, type: an, depthTexture: new Ps(m.textureWidth, m.textureHeight,
 ct, void 0, void 0, void 0, void 0, void 0, void 0, lt), stencilBuffer: E.stencil, colorSpace: t.outputColorSpace, samples: E.antialias ? 4 : 0,
 resolveDepthBuffer: m.ignoreDepthValues === false, resolveStencilBuffer: m.ignoreDepthValues === false });
        } else {
          let lt = { antialias: E.antialias, alpha: true, depth: E.depth, stencil: E.stencil, framebufferScaleFactor: r };
          g = new XRWebGLLayer(s, e, lt), s.updateRenderState({ baseLayer: g }), t.setPixelRatio(1), t.setSize(g.framebufferWidth, g.framebufferHeight,
 false), M = new Pe(g.framebufferWidth, g.framebufferHeight, { format: Je, type: an, colorSpace: t.outputColorSpace, stencilBuffer: E.stencil,
 resolveDepthBuffer: g.ignoreDepthValues === false, resolveStencilBuffer: g.ignoreDepthValues === false });
        }
        M.isXRRenderTarget = true, this.setFoveation(c), l = null, o = await s.requestReferenceSpace(a), Rt.setContext(s), Rt.start(), n.isPresenting = true,
 n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null) return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return p.getDepthTexture();
    };
    function D($) {
      for (let et = 0; et < $.removed.length; et++) {
        let lt = $.removed[et], ct = I.indexOf(lt);
        ct >= 0 && (I[ct] = null, C[ct].disconnect(lt));
      }
      for (let et = 0; et < $.added.length; et++) {
        let lt = $.added[et], ct = I.indexOf(lt);
        if (ct === -1) {
          for (let wt = 0; wt < C.length; wt++) if (wt >= I.length) {
            I.push(lt), ct = wt;
            break;
          } else if (I[wt] === null) {
            I[wt] = lt, ct = wt;
            break;
          }
          if (ct === -1) break;
        }
        let ot = C[ct];
        ot && ot.connect(lt);
      }
    }
    let U = new k(), X = new k();
    function Q($, et, lt) {
      U.setFromMatrixPosition(et.matrixWorld), X.setFromMatrixPosition(lt.matrixWorld);
      let ct = U.distanceTo(X), ot = et.projectionMatrix.elements, wt = lt.projectionMatrix.elements, Ht = ot[14] / (ot[10] - 1), N = ot[14] / (ot[10] + 1),
 J = (ot[9] + 1) / ot[5], j = (ot[9] - 1) / ot[5], tt = (ot[8] - 1) / ot[0], q = (wt[8] + 1) / wt[0], gt = Ht * tt, at = Ht * q, mt = ct / (-tt + q),
 Xt = mt * -tt;
      if (et.matrixWorld.decompose($.position, $.quaternion, $.scale), $.translateX(Xt), $.translateZ(mt), $.matrixWorld.compose($.position,
 $.quaternion, $.scale), $.matrixWorldInverse.copy($.matrixWorld).invert(), ot[10] === -1) $.projectionMatrix.copy(et.projectionMatrix), $.projectionMatrixInverse.copy(et.projectionMatrixInverse);
      else {
        let Wt = Ht + mt, L = N + mt, T = gt - Xt, V = at + (ct - Xt), Z = J * N / L * Wt, rt = j * N / L * Wt;
        $.projectionMatrix.makePerspective(T, V, Z, rt, Wt, L), $.projectionMatrixInverse.copy($.projectionMatrix).invert();
      }
    }
    function st($, et) {
      et === null ? $.matrixWorld.copy($.matrix) : $.matrixWorld.multiplyMatrices(et.matrixWorld, $.matrix), $.matrixWorldInverse.copy($.matrixWorld).invert();
    }
    this.updateCamera = function($) {
      if (s === null) return;
      let et = $.near, lt = $.far;
      p.texture !== null && (p.depthNear > 0 && (et = p.depthNear), p.depthFar > 0 && (lt = p.depthFar)), x.near = w.near = A.near = et, x.far = w.far = A.far = lt,
 (P !== x.near || b !== x.far) && (s.updateRenderState({ depthNear: x.near, depthFar: x.far }), P = x.near, b = x.far), x.layers.mask = $.layers.mask | 6,
 A.layers.mask = x.layers.mask & 3, w.layers.mask = x.layers.mask & 5;
      let ct = $.parent, ot = x.cameras;
      st(x, ct);
      for (let wt = 0; wt < ot.length; wt++) st(ot[wt], ct);
      ot.length === 2 ? Q(x, A, w) : x.projectionMatrix.copy(A.projectionMatrix), Mt($, x, ct);
    };
    function Mt($, et, lt) {
      lt === null ? $.matrix.copy(et.matrixWorld) : ($.matrix.copy(lt.matrixWorld), $.matrix.invert(), $.matrix.multiply(et.matrixWorld)), $.matrix.decompose($.position,
 $.quaternion, $.scale), $.updateMatrixWorld(true), $.projectionMatrix.copy(et.projectionMatrix), $.projectionMatrixInverse.copy(et.projectionMatrixInverse),
 $.isPerspectiveCamera && ($.fov = kr * 2 * Math.atan(1 / $.projectionMatrix.elements[5]), $.zoom = 1);
    }
    this.getCamera = function() {
      return x;
    }, this.getFoveation = function() {
      if (!(m === null && g === null)) return c;
    }, this.setFoveation = function($) {
      c = $, m !== null && (m.fixedFoveation = $), g !== null && g.fixedFoveation !== void 0 && (g.fixedFoveation = $);
    }, this.hasDepthSensing = function() {
      return p.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return p.getMesh(x);
    }, this.getCameraTexture = function($) {
      return u[$];
    };
    let bt = null;
    function Tt($, et) {
      if (h = et.getViewerPose(l || o), y = et, h !== null) {
        let lt = h.views;
        g !== null && (t.setRenderTargetFramebuffer(M, g.framebuffer), t.setRenderTarget(M));
        let ct = false;
        lt.length !== x.cameras.length && (x.cameras.length = 0, ct = true);
        for (let N = 0; N < lt.length; N++) {
          let J = lt[N], j = null;
          if (g !== null) j = g.getViewport(J);
          else {
            let q = d.getViewSubImage(m, J);
            j = q.viewport, N === 0 && (t.setRenderTargetTextures(M, q.colorTexture, q.depthStencilTexture), t.setRenderTarget(M));
          }
          let tt = _[N];
          tt === void 0 && (tt = new Te(), tt.layers.enable(N), tt.viewport = new ne(), _[N] = tt), tt.matrix.fromArray(J.transform.matrix),
 tt.matrix.decompose(tt.position, tt.quaternion, tt.scale), tt.projectionMatrix.fromArray(J.projectionMatrix), tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),
 tt.viewport.set(j.x, j.y, j.width, j.height), N === 0 && (x.matrix.copy(tt.matrix), x.matrix.decompose(x.position, x.quaternion, x.scale)),
 ct === true && x.cameras.push(tt);
        }
        let ot = s.enabledFeatures;
        if (ot && ot.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && S) {
          d = n.getBinding();
          let N = d.getDepthInformation(lt[0]);
          N && N.isValid && N.texture && p.init(N, s.renderState);
        }
        if (ot && ot.includes("camera-access") && S) {
          t.state.unbindTexture(), d = n.getBinding();
          for (let N = 0; N < lt.length; N++) {
            let J = lt[N].camera;
            if (J) {
              let j = u[J];
              j || (j = new Is(), u[J] = j);
              let tt = d.getCameraImage(J);
              j.sourceTexture = tt;
            }
          }
        }
      }
      for (let lt = 0; lt < C.length; lt++) {
        let ct = I[lt], ot = C[lt];
        ct !== null && ot !== void 0 && ot.update(ct, et, l || o);
      }
      bt && bt($, et), et.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: et }), y = null;
    }
    let Rt = new kh();
    Rt.setAnimationLoop(Tt), this.setAnimationLoop = function($) {
      bt = $;
    }, this.dispose = function() {
    };
  }
}, gi = new rn(), Dg = new ce();
function Ug(i26, t) {
  function e(p, u) {
    p.matrixAutoUpdate === true && p.updateMatrix(), u.value.copy(p.matrix);
  }
  function n(p, u) {
    u.color.getRGB(p.fogColor.value, Rl(i26)), u.isFog ? (p.fogNear.value = u.near, p.fogFar.value = u.far) : u.isFogExp2 && (p.fogDensity.value = u.density);
  }
  function s(p, u, E, v, M) {
    u.isMeshBasicMaterial || u.isMeshLambertMaterial ? r(p, u) : u.isMeshToonMaterial ? (r(p, u), d(p, u)) : u.isMeshPhongMaterial ? (r(p, u),
 h(p, u)) : u.isMeshStandardMaterial ? (r(p, u), m(p, u), u.isMeshPhysicalMaterial && g(p, u, M)) : u.isMeshMatcapMaterial ? (r(p, u), y(p, u)) : u.isMeshDepthMaterial ? r(p,
 u) : u.isMeshDistanceMaterial ? (r(p, u), S(p, u)) : u.isMeshNormalMaterial ? r(p, u) : u.isLineBasicMaterial ? (o(p, u), u.isLineDashedMaterial && a(p,
 u)) : u.isPointsMaterial ? c(p, u, E, v) : u.isSpriteMaterial ? l(p, u) : u.isShadowMaterial ? (p.color.value.copy(u.color), p.opacity.value = u.opacity) : u.isShaderMaterial && (u.uniformsNeedUpdate = false);
  }
  function r(p, u) {
    p.opacity.value = u.opacity, u.color && p.diffuse.value.copy(u.color), u.emissive && p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),
 u.map && (p.map.value = u.map, e(u.map, p.mapTransform)), u.alphaMap && (p.alphaMap.value = u.alphaMap, e(u.alphaMap, p.alphaMapTransform)),
 u.bumpMap && (p.bumpMap.value = u.bumpMap, e(u.bumpMap, p.bumpMapTransform), p.bumpScale.value = u.bumpScale, u.side === Ae && (p.bumpScale.value *= -1)),
 u.normalMap && (p.normalMap.value = u.normalMap, e(u.normalMap, p.normalMapTransform), p.normalScale.value.copy(u.normalScale), u.side === Ae && p.normalScale.value.negate()),
 u.displacementMap && (p.displacementMap.value = u.displacementMap, e(u.displacementMap, p.displacementMapTransform), p.displacementScale.value = u.displacementScale,
 p.displacementBias.value = u.displacementBias), u.emissiveMap && (p.emissiveMap.value = u.emissiveMap, e(u.emissiveMap, p.emissiveMapTransform)),
 u.specularMap && (p.specularMap.value = u.specularMap, e(u.specularMap, p.specularMapTransform)), u.alphaTest > 0 && (p.alphaTest.value = u.alphaTest);
    let E = t.get(u), v = E.envMap, M = E.envMapRotation;
    v && (p.envMap.value = v, gi.copy(M), gi.x *= -1, gi.y *= -1, gi.z *= -1, v.isCubeTexture && v.isRenderTargetTexture === false && (gi.y *= -1,
 gi.z *= -1), p.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(gi)), p.flipEnvMap.value = v.isCubeTexture && v.isRenderTargetTexture === false ? -1 : 1,
 p.reflectivity.value = u.reflectivity, p.ior.value = u.ior, p.refractionRatio.value = u.refractionRatio), u.lightMap && (p.lightMap.value = u.lightMap,
 p.lightMapIntensity.value = u.lightMapIntensity, e(u.lightMap, p.lightMapTransform)), u.aoMap && (p.aoMap.value = u.aoMap, p.aoMapIntensity.value = u.aoMapIntensity,
 e(u.aoMap, p.aoMapTransform));
  }
  function o(p, u) {
    p.diffuse.value.copy(u.color), p.opacity.value = u.opacity, u.map && (p.map.value = u.map, e(u.map, p.mapTransform));
  }
  function a(p, u) {
    p.dashSize.value = u.dashSize, p.totalSize.value = u.dashSize + u.gapSize, p.scale.value = u.scale;
  }
  function c(p, u, E, v) {
    p.diffuse.value.copy(u.color), p.opacity.value = u.opacity, p.size.value = u.size * E, p.scale.value = v * 0.5, u.map && (p.map.value = u.map,
 e(u.map, p.uvTransform)), u.alphaMap && (p.alphaMap.value = u.alphaMap, e(u.alphaMap, p.alphaMapTransform)), u.alphaTest > 0 && (p.alphaTest.value = u.alphaTest);
  }
  function l(p, u) {
    p.diffuse.value.copy(u.color), p.opacity.value = u.opacity, p.rotation.value = u.rotation, u.map && (p.map.value = u.map, e(u.map, p.mapTransform)),
 u.alphaMap && (p.alphaMap.value = u.alphaMap, e(u.alphaMap, p.alphaMapTransform)), u.alphaTest > 0 && (p.alphaTest.value = u.alphaTest);
  }
  function h(p, u) {
    p.specular.value.copy(u.specular), p.shininess.value = Math.max(u.shininess, 1e-4);
  }
  function d(p, u) {
    u.gradientMap && (p.gradientMap.value = u.gradientMap);
  }
  function m(p, u) {
    p.metalness.value = u.metalness, u.metalnessMap && (p.metalnessMap.value = u.metalnessMap, e(u.metalnessMap, p.metalnessMapTransform)), p.roughness.value = u.roughness,
 u.roughnessMap && (p.roughnessMap.value = u.roughnessMap, e(u.roughnessMap, p.roughnessMapTransform)), u.envMap && (p.envMapIntensity.value = u.envMapIntensity);
  }
  function g(p, u, E) {
    p.ior.value = u.ior, u.sheen > 0 && (p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen), p.sheenRoughness.value = u.sheenRoughness,
 u.sheenColorMap && (p.sheenColorMap.value = u.sheenColorMap, e(u.sheenColorMap, p.sheenColorMapTransform)), u.sheenRoughnessMap && (p.sheenRoughnessMap.value = u.sheenRoughnessMap,
 e(u.sheenRoughnessMap, p.sheenRoughnessMapTransform))), u.clearcoat > 0 && (p.clearcoat.value = u.clearcoat, p.clearcoatRoughness.value = u.clearcoatRoughness,
 u.clearcoatMap && (p.clearcoatMap.value = u.clearcoatMap, e(u.clearcoatMap, p.clearcoatMapTransform)), u.clearcoatRoughnessMap && (p.clearcoatRoughnessMap.value = u.clearcoatRoughnessMap,
 e(u.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)), u.clearcoatNormalMap && (p.clearcoatNormalMap.value = u.clearcoatNormalMap, e(u.clearcoatNormalMap,
 p.clearcoatNormalMapTransform), p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale), u.side === Ae && p.clearcoatNormalScale.value.negate())),
 u.dispersion > 0 && (p.dispersion.value = u.dispersion), u.iridescence > 0 && (p.iridescence.value = u.iridescence, p.iridescenceIOR.value = u.iridescenceIOR,
 p.iridescenceThicknessMinimum.value = u.iridescenceThicknessRange[0], p.iridescenceThicknessMaximum.value = u.iridescenceThicknessRange[1],
 u.iridescenceMap && (p.iridescenceMap.value = u.iridescenceMap, e(u.iridescenceMap, p.iridescenceMapTransform)), u.iridescenceThicknessMap && (p.iridescenceThicknessMap.value = u.iridescenceThicknessMap,
 e(u.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))), u.transmission > 0 && (p.transmission.value = u.transmission, p.transmissionSamplerMap.value = E.texture,
 p.transmissionSamplerSize.value.set(E.width, E.height), u.transmissionMap && (p.transmissionMap.value = u.transmissionMap, e(u.transmissionMap,
 p.transmissionMapTransform)), p.thickness.value = u.thickness, u.thicknessMap && (p.thicknessMap.value = u.thicknessMap, e(u.thicknessMap, p.thicknessMapTransform)),
 p.attenuationDistance.value = u.attenuationDistance, p.attenuationColor.value.copy(u.attenuationColor)), u.anisotropy > 0 && (p.anisotropyVector.value.set(u.anisotropy * Math.cos(u.anisotropyRotation),
 u.anisotropy * Math.sin(u.anisotropyRotation)), u.anisotropyMap && (p.anisotropyMap.value = u.anisotropyMap, e(u.anisotropyMap, p.anisotropyMapTransform))),
 p.specularIntensity.value = u.specularIntensity, p.specularColor.value.copy(u.specularColor), u.specularColorMap && (p.specularColorMap.value = u.specularColorMap,
 e(u.specularColorMap, p.specularColorMapTransform)), u.specularIntensityMap && (p.specularIntensityMap.value = u.specularIntensityMap, e(u.specularIntensityMap,
 p.specularIntensityMapTransform));
  }
  function y(p, u) {
    u.matcap && (p.matcap.value = u.matcap);
  }
  function S(p, u) {
    let E = t.get(u).light;
    p.referencePosition.value.setFromMatrixPosition(E.matrixWorld), p.nearDistance.value = E.shadow.camera.near, p.farDistance.value = E.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
function Fg(i26, t, e, n) {
  let s = {}, r = {}, o = [], a = i26.getParameter(i26.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(E, v) {
    let M = v.program;
    n.uniformBlockBinding(E, M);
  }
  function l(E, v) {
    let M = s[E.id];
    M === void 0 && (y(E), M = h(E), s[E.id] = M, E.addEventListener("dispose", p));
    let C = v.program;
    n.updateUBOMapping(E, C);
    let I = t.render.frame;
    r[E.id] !== I && (m(E), r[E.id] = I);
  }
  function h(E) {
    let v = d();
    E.__bindingPointIndex = v;
    let M = i26.createBuffer(), C = E.__size, I = E.usage;
    return i26.bindBuffer(i26.UNIFORM_BUFFER, M), i26.bufferData(i26.UNIFORM_BUFFER, C, I), i26.bindBuffer(i26.UNIFORM_BUFFER, null), i26.bindBufferBase(i26.UNIFORM_BUFFER,
 v, M), M;
  }
  function d() {
    for (let E = 0; E < a; E++) if (o.indexOf(E) === -1) return o.push(E), E;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function m(E) {
    let v = s[E.id], M = E.uniforms, C = E.__cache;
    i26.bindBuffer(i26.UNIFORM_BUFFER, v);
    for (let I = 0, f = M.length; I < f; I++) {
      let B = Array.isArray(M[I]) ? M[I] : [M[I]];
      for (let A = 0, w = B.length; A < w; A++) {
        let _ = B[A];
        if (g(_, I, A, C) === true) {
          let x = _.__offset, P = Array.isArray(_.value) ? _.value : [_.value], b = 0;
          for (let F = 0; F < P.length; F++) {
            let O = P[F], D = S(O);
            typeof O == "number" || typeof O == "boolean" ? (_.__data[0] = O, i26.bufferSubData(i26.UNIFORM_BUFFER, x + b, _.__data)) : O.isMatrix3 ? (_.__data[0] = O.elements[0],
 _.__data[1] = O.elements[1], _.__data[2] = O.elements[2], _.__data[3] = 0, _.__data[4] = O.elements[3], _.__data[5] = O.elements[4], _.__data[6] = O.elements[5],
 _.__data[7] = 0, _.__data[8] = O.elements[6], _.__data[9] = O.elements[7], _.__data[10] = O.elements[8], _.__data[11] = 0) : (O.toArray(_.__data,
 b), b += D.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i26.bufferSubData(i26.UNIFORM_BUFFER, x, _.__data);
        }
      }
    }
    i26.bindBuffer(i26.UNIFORM_BUFFER, null);
  }
  function g(E, v, M, C) {
    let I = E.value, f = v + "_" + M;
    if (C[f] === void 0) return typeof I == "number" || typeof I == "boolean" ? C[f] = I : C[f] = I.clone(), true;
    {
      let B = C[f];
      if (typeof I == "number" || typeof I == "boolean") {
        if (B !== I) return C[f] = I, true;
      } else if (B.equals(I) === false) return B.copy(I), true;
    }
    return false;
  }
  function y(E) {
    let v = E.uniforms, M = 0, C = 16;
    for (let f = 0, B = v.length; f < B; f++) {
      let A = Array.isArray(v[f]) ? v[f] : [v[f]];
      for (let w = 0, _ = A.length; w < _; w++) {
        let x = A[w], P = Array.isArray(x.value) ? x.value : [x.value];
        for (let b = 0, F = P.length; b < F; b++) {
          let O = P[b], D = S(O), U = M % C, X = U % D.boundary, Q = U + X;
          M += X, Q !== 0 && C - Q < D.storage && (M += C - Q), x.__data = new Float32Array(D.storage / Float32Array.BYTES_PER_ELEMENT), x.__offset = M,
 M += D.storage;
        }
      }
    }
    let I = M % C;
    return I > 0 && (M += C - I), E.__size = M, E.__cache = {}, this;
  }
  function S(E) {
    let v = { boundary: 0, storage: 0 };
    return typeof E == "number" || typeof E == "boolean" ? (v.boundary = 4, v.storage = 4) : E.isVector2 ? (v.boundary = 8, v.storage = 8) : E.isVector3 || E.isColor ? (v.boundary = 16,
 v.storage = 12) : E.isVector4 ? (v.boundary = 16, v.storage = 16) : E.isMatrix3 ? (v.boundary = 48, v.storage = 48) : E.isMatrix4 ? (v.boundary = 64,
 v.storage = 64) : E.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",
 E), v;
  }
  function p(E) {
    let v = E.target;
    v.removeEventListener("dispose", p);
    let M = o.indexOf(v.__bindingPointIndex);
    o.splice(M, 1), i26.deleteBuffer(s[v.id]), delete s[v.id], delete r[v.id];
  }
  function u() {
    for (let E in s) i26.deleteBuffer(s[E]);
    o = [], s = {}, r = {};
  }
  return { bind: c, update: l, dispose: u };
}
var ua = class {
  constructor(t = {}) {
    let { canvas: e = lh(), context: n = null, depth: s = true, stencil: r = false, alpha: o = false, antialias: a = false, premultipliedAlpha: c = true,
 preserveDrawingBuffer: l = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: d = false, reversedDepthBuffer: m = false } = t;
    this.isWebGLRenderer = true;
    let g;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      g = n.getContextAttributes().alpha;
    } else g = o;
    let y = new Uint32Array(4), S = new Int32Array(4), p = null, u = null, E = [], v = [];
    this.domElement = e, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true,
 this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = En, this.toneMappingExposure = 1,
 this.transmissionResolutionScale = 1;
    let M = this, C = false;
    this._outputColorSpace = Se;
    let I = 0, f = 0, B = null, A = -1, w = null, _ = new ne(), x = new ne(), P = null, b = new Nt(0), F = 0, O = e.width, D = e.height, U = 1,
 X = null, Q = null, st = new ne(0, 0, O, D), Mt = new ne(0, 0, O, D), bt = false, Tt = new ki(), Rt = false, $ = false, et = new ce(), lt = new k(),
 ct = new ne(), ot = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, wt = false;
    function Ht() {
      return B === null ? U : 1;
    }
    let N = n;
    function J(R, H) {
      return e.getContext(R, H);
    }
    try {
      let R = { alpha: true, depth: s, stencil: r, antialias: a, premultipliedAlpha: c, preserveDrawingBuffer: l, powerPreference: h, failIfMajorPerformanceCaveat: d };
      if ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${"180"}`), e.addEventListener("webglcontextlost", _t, false), e.addEventListener("webglcontextrestored",
 Ct, false), e.addEventListener("webglcontextcreationerror", dt, false), N === null) {
        let H = "webgl2";
        if (N = J(H, R), N === null) throw J(H) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (R) {
      throw console.error("THREE.WebGLRenderer: " + R.message), R;
    }
    let j, tt, q, gt, at, mt, Xt, Wt, L, T, V, Z, rt, K, Ut, xt, It, Lt, ut, Et, Gt, Ft, vt, Zt;
    function z() {
      j = new jp(N), j.init(), Ft = new Pg(N, j), tt = new Yp(N, j, t, Ft), q = new Rg(N, j), tt.reversedDepthBuffer && m && q.buffers.depth.setReversed(true),
 gt = new nm(N), at = new mg(), mt = new Cg(N, j, q, at, tt, Ft, gt), Xt = new Zp(M), Wt = new Qp(M), L = new ad(N), vt = new Wp(N, L), T = new tm(N,
 L, gt, vt), V = new sm(N, T, L, gt), ut = new im(N, tt, mt), xt = new qp(at), Z = new pg(M, Xt, Wt, j, tt, vt, xt), rt = new Ug(M, at), K = new xg(),
 Ut = new bg(j), Lt = new Vp(M, Xt, Wt, q, V, g, c), It = new wg(M, V, tt), Zt = new Fg(N, gt, tt, q), Et = new Xp(N, j, gt), Gt = new em(N,
 j, gt), gt.programs = Z.programs, M.capabilities = tt, M.extensions = j, M.properties = at, M.renderLists = K, M.shadowMap = It, M.state = q,
 M.info = gt;
    }
    z();
    let pt = new Yl(M, N);
    this.xr = pt, this.getContext = function() {
      return N;
    }, this.getContextAttributes = function() {
      return N.getContextAttributes();
    }, this.forceContextLoss = function() {
      let R = j.get("WEBGL_lose_context");
      R && R.loseContext();
    }, this.forceContextRestore = function() {
      let R = j.get("WEBGL_lose_context");
      R && R.restoreContext();
    }, this.getPixelRatio = function() {
      return U;
    }, this.setPixelRatio = function(R) {
      R !== void 0 && (U = R, this.setSize(O, D, false));
    }, this.getSize = function(R) {
      return R.set(O, D);
    }, this.setSize = function(R, H, W = true) {
      if (pt.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      O = R, D = H, e.width = Math.floor(R * U), e.height = Math.floor(H * U), W === true && (e.style.width = R + "px", e.style.height = H + "px"),
 this.setViewport(0, 0, R, H);
    }, this.getDrawingBufferSize = function(R) {
      return R.set(O * U, D * U).floor();
    }, this.setDrawingBufferSize = function(R, H, W) {
      O = R, D = H, U = W, e.width = Math.floor(R * W), e.height = Math.floor(H * W), this.setViewport(0, 0, R, H);
    }, this.getCurrentViewport = function(R) {
      return R.copy(_);
    }, this.getViewport = function(R) {
      return R.copy(st);
    }, this.setViewport = function(R, H, W, Y) {
      R.isVector4 ? st.set(R.x, R.y, R.z, R.w) : st.set(R, H, W, Y), q.viewport(_.copy(st).multiplyScalar(U).round());
    }, this.getScissor = function(R) {
      return R.copy(Mt);
    }, this.setScissor = function(R, H, W, Y) {
      R.isVector4 ? Mt.set(R.x, R.y, R.z, R.w) : Mt.set(R, H, W, Y), q.scissor(x.copy(Mt).multiplyScalar(U).round());
    }, this.getScissorTest = function() {
      return bt;
    }, this.setScissorTest = function(R) {
      q.setScissorTest(bt = R);
    }, this.setOpaqueSort = function(R) {
      X = R;
    }, this.setTransparentSort = function(R) {
      Q = R;
    }, this.getClearColor = function(R) {
      return R.copy(Lt.getClearColor());
    }, this.setClearColor = function() {
      Lt.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Lt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Lt.setClearAlpha(...arguments);
    }, this.clear = function(R = true, H = true, W = true) {
      let Y = 0;
      if (R) {
        let G = false;
        if (B !== null) {
          let ft = B.texture.format;
          G = ft === Do || ft === Lo || ft === Io;
        }
        if (G) {
          let ft = B.texture.type, St = ft === an || ft === Wn || ft === qi || ft === Zi || ft === Co || ft === Po, Pt = Lt.getClearColor(),
 At = Lt.getClearAlpha(), zt = Pt.r, Vt = Pt.g, Bt = Pt.b;
          St ? (y[0] = zt, y[1] = Vt, y[2] = Bt, y[3] = At, N.clearBufferuiv(N.COLOR, 0, y)) : (S[0] = zt, S[1] = Vt, S[2] = Bt, S[3] = At, N.clearBufferiv(N.COLOR,
 0, S));
        } else Y |= N.COLOR_BUFFER_BIT;
      }
      H && (Y |= N.DEPTH_BUFFER_BIT), W && (Y |= N.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), N.clear(Y);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", _t, false), e.removeEventListener("webglcontextrestored", Ct, false), e.removeEventListener("webglcontextcreationerror",
 dt, false), Lt.dispose(), K.dispose(), Ut.dispose(), at.dispose(), Xt.dispose(), Wt.dispose(), V.dispose(), vt.dispose(), Zt.dispose(), Z.dispose(),
 pt.dispose(), pt.removeEventListener("sessionstart", ln), pt.removeEventListener("sessionend", Kl), Yn.stop();
    };
    function _t(R) {
      R.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), C = true;
    }
    function Ct() {
      console.log("THREE.WebGLRenderer: Context Restored."), C = false;
      let R = gt.autoReset, H = It.enabled, W = It.autoUpdate, Y = It.needsUpdate, G = It.type;
      z(), gt.autoReset = R, It.enabled = H, It.autoUpdate = W, It.needsUpdate = Y, It.type = G;
    }
    function dt(R) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", R.statusMessage);
    }
    function it(R) {
      let H = R.target;
      H.removeEventListener("dispose", it), Dt(H);
    }
    function Dt(R) {
      Yt(R), at.remove(R);
    }
    function Yt(R) {
      let H = at.get(R).programs;
      H !== void 0 && (H.forEach(function(W) {
        Z.releaseProgram(W);
      }), R.isShaderMaterial && Z.releaseShaderCache(R));
    }
    this.renderBufferDirect = function(R, H, W, Y, G, ft) {
      H === null && (H = ot);
      let St = G.isMesh && G.matrixWorld.determinant() < 0, Pt = Jh(R, H, W, Y, G);
      q.setMaterial(Y, St);
      let At = W.index, zt = 1;
      if (Y.wireframe === true) {
        if (At = T.getWireframeAttribute(W), At === void 0) return;
        zt = 2;
      }
      let Vt = W.drawRange, Bt = W.attributes.position, Kt = Vt.start * zt, ie = (Vt.start + Vt.count) * zt;
      ft !== null && (Kt = Math.max(Kt, ft.start * zt), ie = Math.min(ie, (ft.start + ft.count) * zt)), At !== null ? (Kt = Math.max(Kt, 0),
 ie = Math.min(ie, At.count)) : Bt != null && (Kt = Math.max(Kt, 0), ie = Math.min(ie, Bt.count));
      let pe = ie - Kt;
      if (pe < 0 || pe === 1 / 0) return;
      vt.setup(G, Y, Pt, W, At);
      let ae, se = Et;
      if (At !== null && (ae = L.get(At), se = Gt, se.setIndex(ae)), G.isMesh) Y.wireframe === true ? (q.setLineWidth(Y.wireframeLinewidth * Ht()),
 se.setMode(N.LINES)) : se.setMode(N.TRIANGLES);
      else if (G.isLine) {
        let Ot = Y.linewidth;
        Ot === void 0 && (Ot = 1), q.setLineWidth(Ot * Ht()), G.isLineSegments ? se.setMode(N.LINES) : G.isLineLoop ? se.setMode(N.LINE_LOOP) : se.setMode(N.LINE_STRIP);
      } else G.isPoints ? se.setMode(N.POINTS) : G.isSprite && se.setMode(N.TRIANGLES);
      if (G.isBatchedMesh) if (G._multiDrawInstances !== null) Fi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),
 se.renderMultiDrawInstances(G._multiDrawStarts, G._multiDrawCounts, G._multiDrawCount, G._multiDrawInstances);
      else if (j.get("WEBGL_multi_draw")) se.renderMultiDraw(G._multiDrawStarts, G._multiDrawCounts, G._multiDrawCount);
      else {
        let Ot = G._multiDrawStarts, he = G._multiDrawCounts, jt = G._multiDrawCount, Be = At ? L.get(At).bytesPerElement : 1, vi = at.get(Y).currentProgram.getUniforms();
        for (let Oe = 0; Oe < jt; Oe++) vi.setValue(N, "_gl_DrawID", Oe), se.render(Ot[Oe] / Be, he[Oe]);
      }
      else if (G.isInstancedMesh) se.renderInstances(Kt, pe, G.count);
      else if (W.isInstancedBufferGeometry) {
        let Ot = W._maxInstanceCount !== void 0 ? W._maxInstanceCount : 1 / 0, he = Math.min(W.instanceCount, Ot);
        se.renderInstances(Kt, pe, he);
      } else se.render(Kt, pe);
    };
    function oe(R, H, W) {
      R.transparent === true && R.side === Ne && R.forceSinglePass === false ? (R.side = Ae, R.needsUpdate = true, hr(R, H, W), R.side = Sn,
 R.needsUpdate = true, hr(R, H, W), R.side = Ne) : hr(R, H, W);
    }
    this.compile = function(R, H, W = null) {
      W === null && (W = R), u = Ut.get(W), u.init(H), v.push(u), W.traverseVisible(function(G) {
        G.isLight && G.layers.test(H.layers) && (u.pushLight(G), G.castShadow && u.pushShadow(G));
      }), R !== W && R.traverseVisible(function(G) {
        G.isLight && G.layers.test(H.layers) && (u.pushLight(G), G.castShadow && u.pushShadow(G));
      }), u.setupLights();
      let Y = /* @__PURE__ */ new Set();
      return R.traverse(function(G) {
        if (!(G.isMesh || G.isPoints || G.isLine || G.isSprite)) return;
        let ft = G.material;
        if (ft) if (Array.isArray(ft)) for (let St = 0; St < ft.length; St++) {
          let Pt = ft[St];
          oe(Pt, W, G), Y.add(Pt);
        }
        else oe(ft, W, G), Y.add(ft);
      }), u = v.pop(), Y;
    }, this.compileAsync = function(R, H, W = null) {
      let Y = this.compile(R, H, W);
      return new Promise((G) => {
        function ft() {
          if (Y.forEach(function(St) {
            at.get(St).currentProgram.isReady() && Y.delete(St);
          }), Y.size === 0) {
            G(R);
            return;
          }
          setTimeout(ft, 10);
        }
        j.get("KHR_parallel_shader_compile") !== null ? ft() : setTimeout(ft, 10);
      });
    };
    let ee = null;
    function mn(R) {
      ee && ee(R);
    }
    function ln() {
      Yn.stop();
    }
    function Kl() {
      Yn.start();
    }
    let Yn = new kh();
    Yn.setAnimationLoop(mn), typeof self < "u" && Yn.setContext(self), this.setAnimationLoop = function(R) {
      ee = R, pt.setAnimationLoop(R), R === null ? Yn.stop() : Yn.start();
    }, pt.addEventListener("sessionstart", ln), pt.addEventListener("sessionend", Kl), this.render = function(R, H) {
      if (H !== void 0 && H.isCamera !== true) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (C === true) return;
      if (R.matrixWorldAutoUpdate === true && R.updateMatrixWorld(), H.parent === null && H.matrixWorldAutoUpdate === true && H.updateMatrixWorld(),
 pt.enabled === true && pt.isPresenting === true && (pt.cameraAutoUpdate === true && pt.updateCamera(H), H = pt.getCamera()), R.isScene === true && R.onBeforeRender(M,
 R, H, B), u = Ut.get(R, v.length), u.init(H), v.push(u), et.multiplyMatrices(H.projectionMatrix, H.matrixWorldInverse), Tt.setFromProjectionMatrix(et,
 en, H.reversedDepth), $ = this.localClippingEnabled, Rt = xt.init(this.clippingPlanes, $), p = K.get(R, E.length), p.init(), E.push(p), pt.enabled === true && pt.isPresenting === true) {

        let ft = M.xr.getDepthSensingMesh();
        ft !== null && Sa(ft, H, -1 / 0, M.sortObjects);
      }
      Sa(R, H, 0, M.sortObjects), p.finish(), M.sortObjects === true && p.sort(X, Q), wt = pt.enabled === false || pt.isPresenting === false || pt.hasDepthSensing() === false,
 wt && Lt.addToRenderList(p, R), this.info.render.frame++, Rt === true && xt.beginShadows();
      let W = u.state.shadowsArray;
      It.render(W, R, H), Rt === true && xt.endShadows(), this.info.autoReset === true && this.info.reset();
      let Y = p.opaque, G = p.transmissive;
      if (u.setupLights(), H.isArrayCamera) {
        let ft = H.cameras;
        if (G.length > 0) for (let St = 0, Pt = ft.length; St < Pt; St++) {
          let At = ft[St];
          jl(Y, G, R, At);
        }
        wt && Lt.render(R);
        for (let St = 0, Pt = ft.length; St < Pt; St++) {
          let At = ft[St];
          Ql(p, R, At, At.viewport);
        }
      } else G.length > 0 && jl(Y, G, R, H), wt && Lt.render(R), Ql(p, R, H);
      B !== null && f === 0 && (mt.updateMultisampleRenderTarget(B), mt.updateRenderTargetMipmap(B)), R.isScene === true && R.onAfterRender(M,
 R, H), vt.resetDefaultState(), A = -1, w = null, v.pop(), v.length > 0 ? (u = v[v.length - 1], Rt === true && xt.setGlobalState(M.clippingPlanes,
 u.state.camera)) : u = null, E.pop(), E.length > 0 ? p = E[E.length - 1] : p = null;
    };
    function Sa(R, H, W, Y) {
      if (R.visible === false) return;
      if (R.layers.test(H.layers)) {
        if (R.isGroup) W = R.renderOrder;
        else if (R.isLOD) R.autoUpdate === true && R.update(H);
        else if (R.isLight) u.pushLight(R), R.castShadow && u.pushShadow(R);
        else if (R.isSprite) {
          if (!R.frustumCulled || Tt.intersectsSprite(R)) {
            Y && ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(et);
            let St = V.update(R), Pt = R.material;
            Pt.visible && p.push(R, St, Pt, W, ct.z, null);
          }
        } else if ((R.isMesh || R.isLine || R.isPoints) && (!R.frustumCulled || Tt.intersectsObject(R))) {
          let St = V.update(R), Pt = R.material;
          if (Y && (R.boundingSphere !== void 0 ? (R.boundingSphere === null && R.computeBoundingSphere(), ct.copy(R.boundingSphere.center)) : (St.boundingSphere === null && St.computeBoundingSphere(),
 ct.copy(St.boundingSphere.center)), ct.applyMatrix4(R.matrixWorld).applyMatrix4(et)), Array.isArray(Pt)) {
            let At = St.groups;
            for (let zt = 0, Vt = At.length; zt < Vt; zt++) {
              let Bt = At[zt], Kt = Pt[Bt.materialIndex];
              Kt && Kt.visible && p.push(R, St, Kt, W, ct.z, Bt);
            }
          } else Pt.visible && p.push(R, St, Pt, W, ct.z, null);
        }
      }
      let ft = R.children;
      for (let St = 0, Pt = ft.length; St < Pt; St++) Sa(ft[St], H, W, Y);
    }
    function Ql(R, H, W, Y) {
      let G = R.opaque, ft = R.transmissive, St = R.transparent;
      u.setupLightsView(W), Rt === true && xt.setGlobalState(M.clippingPlanes, W), Y && q.viewport(_.copy(Y)), G.length > 0 && cr(G, H, W), ft.length > 0 && cr(ft,
 H, W), St.length > 0 && cr(St, H, W), q.buffers.depth.setTest(true), q.buffers.depth.setMask(true), q.buffers.color.setMask(true), q.setPolygonOffset(false);
    }
    function jl(R, H, W, Y) {
      if ((W.isScene === true ? W.overrideMaterial : null) !== null) return;
      u.state.transmissionRenderTarget[Y.id] === void 0 && (u.state.transmissionRenderTarget[Y.id] = new Pe(1, 1, { generateMipmaps: true, type: j.has("EXT_color_buffer_half_float") || j.has("EXT_color_buffer_float") ? $e : an,
 minFilter: Vn, samples: 4, stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: Qt.workingColorSpace }));
      let ft = u.state.transmissionRenderTarget[Y.id], St = Y.viewport || _;
      ft.setSize(St.z * M.transmissionResolutionScale, St.w * M.transmissionResolutionScale);
      let Pt = M.getRenderTarget(), At = M.getActiveCubeFace(), zt = M.getActiveMipmapLevel();
      M.setRenderTarget(ft), M.getClearColor(b), F = M.getClearAlpha(), F < 1 && M.setClearColor(16777215, 0.5), M.clear(), wt && Lt.render(W);
      let Vt = M.toneMapping;
      M.toneMapping = En;
      let Bt = Y.viewport;
      if (Y.viewport !== void 0 && (Y.viewport = void 0), u.setupLightsView(Y), Rt === true && xt.setGlobalState(M.clippingPlanes, Y), cr(R,
 W, Y), mt.updateMultisampleRenderTarget(ft), mt.updateRenderTargetMipmap(ft), j.has("WEBGL_multisampled_render_to_texture") === false) {
        let Kt = false;
        for (let ie = 0, pe = H.length; ie < pe; ie++) {
          let ae = H[ie], se = ae.object, Ot = ae.geometry, he = ae.material, jt = ae.group;
          if (he.side === Ne && se.layers.test(Y.layers)) {
            let Be = he.side;
            he.side = Ae, he.needsUpdate = true, tc(se, W, Y, Ot, he, jt), he.side = Be, he.needsUpdate = true, Kt = true;
          }
        }
        Kt === true && (mt.updateMultisampleRenderTarget(ft), mt.updateRenderTargetMipmap(ft));
      }
      M.setRenderTarget(Pt, At, zt), M.setClearColor(b, F), Bt !== void 0 && (Y.viewport = Bt), M.toneMapping = Vt;
    }
    function cr(R, H, W) {
      let Y = H.isScene === true ? H.overrideMaterial : null;
      for (let G = 0, ft = R.length; G < ft; G++) {
        let St = R[G], Pt = St.object, At = St.geometry, zt = St.group, Vt = St.material;
        Vt.allowOverride === true && Y !== null && (Vt = Y), Pt.layers.test(W.layers) && tc(Pt, H, W, At, Vt, zt);
      }
    }
    function tc(R, H, W, Y, G, ft) {
      R.onBeforeRender(M, H, W, Y, G, ft), R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse, R.matrixWorld), R.normalMatrix.getNormalMatrix(R.modelViewMatrix),
 G.onBeforeRender(M, H, W, Y, R, ft), G.transparent === true && G.side === Ne && G.forceSinglePass === false ? (G.side = Ae, G.needsUpdate = true,
 M.renderBufferDirect(W, H, Y, G, R, ft), G.side = Sn, G.needsUpdate = true, M.renderBufferDirect(W, H, Y, G, R, ft), G.side = Ne) : M.renderBufferDirect(W,
 H, Y, G, R, ft), R.onAfterRender(M, H, W, Y, G, ft);
    }
    function hr(R, H, W) {
      H.isScene !== true && (H = ot);
      let Y = at.get(R), G = u.state.lights, ft = u.state.shadowsArray, St = G.state.version, Pt = Z.getParameters(R, G.state, ft, H, W), At = Z.getProgramCacheKey(Pt),
 zt = Y.programs;
      Y.environment = R.isMeshStandardMaterial ? H.environment : null, Y.fog = H.fog, Y.envMap = (R.isMeshStandardMaterial ? Wt : Xt).get(R.envMap || Y.environment),
 Y.envMapRotation = Y.environment !== null && R.envMap === null ? H.environmentRotation : R.envMapRotation, zt === void 0 && (R.addEventListener("dispose",
 it), zt = /* @__PURE__ */ new Map(), Y.programs = zt);
      let Vt = zt.get(At);
      if (Vt !== void 0) {
        if (Y.currentProgram === Vt && Y.lightsStateVersion === St) return nc(R, Pt), Vt;
      } else Pt.uniforms = Z.getUniforms(R), R.onBeforeCompile(Pt, M), Vt = Z.acquireProgram(Pt, At), zt.set(At, Vt), Y.uniforms = Pt.uniforms;
      let Bt = Y.uniforms;
      return (!R.isShaderMaterial && !R.isRawShaderMaterial || R.clipping === true) && (Bt.clippingPlanes = xt.uniform), nc(R, Pt), Y.needsLights = Qh(R),
 Y.lightsStateVersion = St, Y.needsLights && (Bt.ambientLightColor.value = G.state.ambient, Bt.lightProbe.value = G.state.probe, Bt.directionalLights.value = G.state.directional,
 Bt.directionalLightShadows.value = G.state.directionalShadow, Bt.spotLights.value = G.state.spot, Bt.spotLightShadows.value = G.state.spotShadow,
 Bt.rectAreaLights.value = G.state.rectArea, Bt.ltc_1.value = G.state.rectAreaLTC1, Bt.ltc_2.value = G.state.rectAreaLTC2, Bt.pointLights.value = G.state.point,
 Bt.pointLightShadows.value = G.state.pointShadow, Bt.hemisphereLights.value = G.state.hemi, Bt.directionalShadowMap.value = G.state.directionalShadowMap,
 Bt.directionalShadowMatrix.value = G.state.directionalShadowMatrix, Bt.spotShadowMap.value = G.state.spotShadowMap, Bt.spotLightMatrix.value = G.state.spotLightMatrix,
 Bt.spotLightMap.value = G.state.spotLightMap, Bt.pointShadowMap.value = G.state.pointShadowMap, Bt.pointShadowMatrix.value = G.state.pointShadowMatrix),
 Y.currentProgram = Vt, Y.uniformsList = null, Vt;
    }
    function ec(R) {
      if (R.uniformsList === null) {
        let H = R.currentProgram.getUniforms();
        R.uniformsList = ji.seqWithValue(H.seq, R.uniforms);
      }
      return R.uniformsList;
    }
    function nc(R, H) {
      let W = at.get(R);
      W.outputColorSpace = H.outputColorSpace, W.batching = H.batching, W.batchingColor = H.batchingColor, W.instancing = H.instancing, W.instancingColor = H.instancingColor,
 W.instancingMorph = H.instancingMorph, W.skinning = H.skinning, W.morphTargets = H.morphTargets, W.morphNormals = H.morphNormals, W.morphColors = H.morphColors,
 W.morphTargetsCount = H.morphTargetsCount, W.numClippingPlanes = H.numClippingPlanes, W.numIntersection = H.numClipIntersection, W.vertexAlphas = H.vertexAlphas,
 W.vertexTangents = H.vertexTangents, W.toneMapping = H.toneMapping;
    }
    function Jh(R, H, W, Y, G) {
      H.isScene !== true && (H = ot), mt.resetTextureUnits();
      let ft = H.fog, St = Y.isMeshStandardMaterial ? H.environment : null, Pt = B === null ? M.outputColorSpace : B.isXRRenderTarget === true ? B.texture.colorSpace : ii,
 At = (Y.isMeshStandardMaterial ? Wt : Xt).get(Y.envMap || St), zt = Y.vertexColors === true && !!W.attributes.color && W.attributes.color.itemSize === 4,
 Vt = !!W.attributes.tangent && (!!Y.normalMap || Y.anisotropy > 0), Bt = !!W.morphAttributes.position, Kt = !!W.morphAttributes.normal, ie = !!W.morphAttributes.color,
 pe = En;
      Y.toneMapped && (B === null || B.isXRRenderTarget === true) && (pe = M.toneMapping);
      let ae = W.morphAttributes.position || W.morphAttributes.normal || W.morphAttributes.color, se = ae !== void 0 ? ae.length : 0, Ot = at.get(Y),
 he = u.state.lights;
      if (Rt === true && ($ === true || R !== w)) {
        let Le = R === w && Y.id === A;
        xt.setState(Y, R, Le);
      }
      let jt = false;
      Y.version === Ot.__version ? (Ot.needsLights && Ot.lightsStateVersion !== he.state.version || Ot.outputColorSpace !== Pt || G.isBatchedMesh && Ot.batching === false || !G.isBatchedMesh && Ot.batching === true || G.isBatchedMesh && Ot.batchingColor === true && G.colorTexture === null || G.isBatchedMesh && Ot.batchingColor === false && G.colorTexture !== null || G.isInstancedMesh && Ot.instancing === false || !G.isInstancedMesh && Ot.instancing === true || G.isSkinnedMesh && Ot.skinning === false || !G.isSkinnedMesh && Ot.skinning === true || G.isInstancedMesh && Ot.instancingColor === true && G.instanceColor === null || G.isInstancedMesh && Ot.instancingColor === false && G.instanceColor !== null || G.isInstancedMesh && Ot.instancingMorph === true && G.morphTexture === null || G.isInstancedMesh && Ot.instancingMorph === false && G.morphTexture !== null || Ot.envMap !== At || Y.fog === true && Ot.fog !== ft || Ot.numClippingPlanes !== void 0 && (Ot.numClippingPlanes !== xt.numPlanes || Ot.numIntersection !== xt.numIntersection) || Ot.vertexAlphas !== zt || Ot.vertexTangents !== Vt || Ot.morphTargets !== Bt || Ot.morphNormals !== Kt || Ot.morphColors !== ie || Ot.toneMapping !== pe || Ot.morphTargetsCount !== se) && (jt = true) : (jt = true,
 Ot.__version = Y.version);
      let Be = Ot.currentProgram;
      jt === true && (Be = hr(Y, H, G));
      let vi = false, Oe = false, as = false, ue = Be.getUniforms(), Xe = Ot.uniforms;
      if (q.useProgram(Be.program) && (vi = true, Oe = true, as = true), Y.id !== A && (A = Y.id, Oe = true), vi || w !== R) {
        q.buffers.depth.getReversed() && R.reversedDepth !== true && (R._reversedDepth = true, R.updateProjectionMatrix()), ue.setValue(N, "projectionMatrix",
 R.projectionMatrix), ue.setValue(N, "viewMatrix", R.matrixWorldInverse);
        let De = ue.map.cameraPosition;
        De !== void 0 && De.setValue(N, lt.setFromMatrixPosition(R.matrixWorld)), tt.logarithmicDepthBuffer && ue.setValue(N, "logDepthBufFC",
 2 / (Math.log(R.far + 1) / Math.LN2)), (Y.isMeshPhongMaterial || Y.isMeshToonMaterial || Y.isMeshLambertMaterial || Y.isMeshBasicMaterial || Y.isMeshStandardMaterial || Y.isShaderMaterial) && ue.setValue(N,
 "isOrthographic", R.isOrthographicCamera === true), w !== R && (w = R, Oe = true, as = true);
      }
      if (G.isSkinnedMesh) {
        ue.setOptional(N, G, "bindMatrix"), ue.setOptional(N, G, "bindMatrixInverse");
        let Le = G.skeleton;
        Le && (Le.boneTexture === null && Le.computeBoneTexture(), ue.setValue(N, "boneTexture", Le.boneTexture, mt));
      }
      G.isBatchedMesh && (ue.setOptional(N, G, "batchingTexture"), ue.setValue(N, "batchingTexture", G._matricesTexture, mt), ue.setOptional(N,
 G, "batchingIdTexture"), ue.setValue(N, "batchingIdTexture", G._indirectTexture, mt), ue.setOptional(N, G, "batchingColorTexture"), G._colorsTexture !== null && ue.setValue(N,
 "batchingColorTexture", G._colorsTexture, mt));
      let Ye = W.morphAttributes;
      if ((Ye.position !== void 0 || Ye.normal !== void 0 || Ye.color !== void 0) && ut.update(G, W, Be), (Oe || Ot.receiveShadow !== G.receiveShadow) && (Ot.receiveShadow = G.receiveShadow,
 ue.setValue(N, "receiveShadow", G.receiveShadow)), Y.isMeshGouraudMaterial && Y.envMap !== null && (Xe.envMap.value = At, Xe.flipEnvMap.value = At.isCubeTexture && At.isRenderTargetTexture === false ? -1 : 1),
 Y.isMeshStandardMaterial && Y.envMap === null && H.environment !== null && (Xe.envMapIntensity.value = H.environmentIntensity), Oe && (ue.setValue(N,
 "toneMappingExposure", M.toneMappingExposure), Ot.needsLights && Kh(Xe, as), ft && Y.fog === true && rt.refreshFogUniforms(Xe, ft), rt.refreshMaterialUniforms(Xe,
 Y, U, D, u.state.transmissionRenderTarget[R.id]), ji.upload(N, ec(Ot), Xe, mt)), Y.isShaderMaterial && Y.uniformsNeedUpdate === true && (ji.upload(N,
 ec(Ot), Xe, mt), Y.uniformsNeedUpdate = false), Y.isSpriteMaterial && ue.setValue(N, "center", G.center), ue.setValue(N, "modelViewMatrix",
 G.modelViewMatrix), ue.setValue(N, "normalMatrix", G.normalMatrix), ue.setValue(N, "modelMatrix", G.matrixWorld), Y.isShaderMaterial || Y.isRawShaderMaterial) {

        let Le = Y.uniformsGroups;
        for (let De = 0, ba = Le.length; De < ba; De++) {
          let qn = Le[De];
          Zt.update(qn, Be), Zt.bind(qn, Be);
        }
      }
      return Be;
    }
    function Kh(R, H) {
      R.ambientLightColor.needsUpdate = H, R.lightProbe.needsUpdate = H, R.directionalLights.needsUpdate = H, R.directionalLightShadows.needsUpdate = H,
 R.pointLights.needsUpdate = H, R.pointLightShadows.needsUpdate = H, R.spotLights.needsUpdate = H, R.spotLightShadows.needsUpdate = H, R.rectAreaLights.needsUpdate = H,
 R.hemisphereLights.needsUpdate = H;
    }
    function Qh(R) {
      return R.isMeshLambertMaterial || R.isMeshToonMaterial || R.isMeshPhongMaterial || R.isMeshStandardMaterial || R.isShadowMaterial || R.isShaderMaterial && R.lights === true;
    }
    this.getActiveCubeFace = function() {
      return I;
    }, this.getActiveMipmapLevel = function() {
      return f;
    }, this.getRenderTarget = function() {
      return B;
    }, this.setRenderTargetTextures = function(R, H, W) {
      let Y = at.get(R);
      Y.__autoAllocateDepthBuffer = R.resolveDepthBuffer === false, Y.__autoAllocateDepthBuffer === false && (Y.__useRenderToTexture = false),
 at.get(R.texture).__webglTexture = H, at.get(R.depthTexture).__webglTexture = Y.__autoAllocateDepthBuffer ? void 0 : W, Y.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(R, H) {
      let W = at.get(R);
      W.__webglFramebuffer = H, W.__useDefaultFramebuffer = H === void 0;
    };
    let jh = N.createFramebuffer();
    this.setRenderTarget = function(R, H = 0, W = 0) {
      B = R, I = H, f = W;
      let Y = true, G = null, ft = false, St = false;
      if (R) {
        let At = at.get(R);
        if (At.__useDefaultFramebuffer !== void 0) q.bindFramebuffer(N.FRAMEBUFFER, null), Y = false;
        else if (At.__webglFramebuffer === void 0) mt.setupRenderTarget(R);
        else if (At.__hasExternalTextures) mt.rebindTextures(R, at.get(R.texture).__webglTexture, at.get(R.depthTexture).__webglTexture);
        else if (R.depthBuffer) {
          let Bt = R.depthTexture;
          if (At.__boundDepthTexture !== Bt) {
            if (Bt !== null && at.has(Bt) && (R.width !== Bt.image.width || R.height !== Bt.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            mt.setupDepthRenderbuffer(R);
          }
        }
        let zt = R.texture;
        (zt.isData3DTexture || zt.isDataArrayTexture || zt.isCompressedArrayTexture) && (St = true);
        let Vt = at.get(R).__webglFramebuffer;
        R.isWebGLCubeRenderTarget ? (Array.isArray(Vt[H]) ? G = Vt[H][W] : G = Vt[H], ft = true) : R.samples > 0 && mt.useMultisampledRTT(R) === false ? G = at.get(R).__webglMultisampledFramebuffer : Array.isArray(Vt) ? G = Vt[W] : G = Vt,
 _.copy(R.viewport), x.copy(R.scissor), P = R.scissorTest;
      } else _.copy(st).multiplyScalar(U).floor(), x.copy(Mt).multiplyScalar(U).floor(), P = bt;
      if (W !== 0 && (G = jh), q.bindFramebuffer(N.FRAMEBUFFER, G) && Y && q.drawBuffers(R, G), q.viewport(_), q.scissor(x), q.setScissorTest(P),
 ft) {
        let At = at.get(R.texture);
        N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_CUBE_MAP_POSITIVE_X + H, At.__webglTexture, W);
      } else if (St) {
        let At = H;
        for (let zt = 0; zt < R.textures.length; zt++) {
          let Vt = at.get(R.textures[zt]);
          N.framebufferTextureLayer(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0 + zt, Vt.__webglTexture, W, At);
        }
      } else if (R !== null && W !== 0) {
        let At = at.get(R.texture);
        N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, At.__webglTexture, W);
      }
      A = -1;
    }, this.readRenderTargetPixels = function(R, H, W, Y, G, ft, St, Pt = 0) {
      if (!(R && R.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let At = at.get(R).__webglFramebuffer;
      if (R.isWebGLCubeRenderTarget && St !== void 0 && (At = At[St]), At) {
        q.bindFramebuffer(N.FRAMEBUFFER, At);
        try {
          let zt = R.textures[Pt], Vt = zt.format, Bt = zt.type;
          if (!tt.textureFormatReadable(Vt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!tt.textureTypeReadable(Bt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          H >= 0 && H <= R.width - Y && W >= 0 && W <= R.height - G && (R.textures.length > 1 && N.readBuffer(N.COLOR_ATTACHMENT0 + Pt), N.readPixels(H,
 W, Y, G, Ft.convert(Vt), Ft.convert(Bt), ft));
        } finally {
          let zt = B !== null ? at.get(B).__webglFramebuffer : null;
          q.bindFramebuffer(N.FRAMEBUFFER, zt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(R, H, W, Y, G, ft, St, Pt = 0) {
      if (!(R && R.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let At = at.get(R).__webglFramebuffer;
      if (R.isWebGLCubeRenderTarget && St !== void 0 && (At = At[St]), At) if (H >= 0 && H <= R.width - Y && W >= 0 && W <= R.height - G) {
        q.bindFramebuffer(N.FRAMEBUFFER, At);
        let zt = R.textures[Pt], Vt = zt.format, Bt = zt.type;
        if (!tt.textureFormatReadable(Vt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!tt.textureTypeReadable(Bt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        let Kt = N.createBuffer();
        N.bindBuffer(N.PIXEL_PACK_BUFFER, Kt), N.bufferData(N.PIXEL_PACK_BUFFER, ft.byteLength, N.STREAM_READ), R.textures.length > 1 && N.readBuffer(N.COLOR_ATTACHMENT0 + Pt),
 N.readPixels(H, W, Y, G, Ft.convert(Vt), Ft.convert(Bt), 0);
        let ie = B !== null ? at.get(B).__webglFramebuffer : null;
        q.bindFramebuffer(N.FRAMEBUFFER, ie);
        let pe = N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return N.flush(), await ch(N, pe, 4), N.bindBuffer(N.PIXEL_PACK_BUFFER, Kt), N.getBufferSubData(N.PIXEL_PACK_BUFFER, 0, ft), N.deleteBuffer(Kt),
 N.deleteSync(pe), ft;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(R, H = null, W = 0) {
      let Y = Math.pow(2, -W), G = Math.floor(R.image.width * Y), ft = Math.floor(R.image.height * Y), St = H !== null ? H.x : 0, Pt = H !== null ? H.y : 0;
      mt.setTexture2D(R, 0), N.copyTexSubImage2D(N.TEXTURE_2D, W, 0, 0, St, Pt, G, ft), q.unbindTexture();
    };
    let tu = N.createFramebuffer(), eu = N.createFramebuffer();
    this.copyTextureToTexture = function(R, H, W = null, Y = null, G = 0, ft = null) {
      ft === null && (G !== 0 ? (Fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),
 ft = G, G = 0) : ft = 0);
      let St, Pt, At, zt, Vt, Bt, Kt, ie, pe, ae = R.isCompressedTexture ? R.mipmaps[ft] : R.image;
      if (W !== null) St = W.max.x - W.min.x, Pt = W.max.y - W.min.y, At = W.isBox3 ? W.max.z - W.min.z : 1, zt = W.min.x, Vt = W.min.y, Bt = W.isBox3 ? W.min.z : 0;
      else {
        let Ye = Math.pow(2, -G);
        St = Math.floor(ae.width * Ye), Pt = Math.floor(ae.height * Ye), R.isDataArrayTexture ? At = ae.depth : R.isData3DTexture ? At = Math.floor(ae.depth * Ye) : At = 1,
 zt = 0, Vt = 0, Bt = 0;
      }
      Y !== null ? (Kt = Y.x, ie = Y.y, pe = Y.z) : (Kt = 0, ie = 0, pe = 0);
      let se = Ft.convert(H.format), Ot = Ft.convert(H.type), he;
      H.isData3DTexture ? (mt.setTexture3D(H, 0), he = N.TEXTURE_3D) : H.isDataArrayTexture || H.isCompressedArrayTexture ? (mt.setTexture2DArray(H,
 0), he = N.TEXTURE_2D_ARRAY) : (mt.setTexture2D(H, 0), he = N.TEXTURE_2D), N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL, H.flipY), N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
 H.premultiplyAlpha), N.pixelStorei(N.UNPACK_ALIGNMENT, H.unpackAlignment);
      let jt = N.getParameter(N.UNPACK_ROW_LENGTH), Be = N.getParameter(N.UNPACK_IMAGE_HEIGHT), vi = N.getParameter(N.UNPACK_SKIP_PIXELS), Oe = N.getParameter(N.UNPACK_SKIP_ROWS),
 as = N.getParameter(N.UNPACK_SKIP_IMAGES);
      N.pixelStorei(N.UNPACK_ROW_LENGTH, ae.width), N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, ae.height), N.pixelStorei(N.UNPACK_SKIP_PIXELS, zt),
 N.pixelStorei(N.UNPACK_SKIP_ROWS, Vt), N.pixelStorei(N.UNPACK_SKIP_IMAGES, Bt);
      let ue = R.isDataArrayTexture || R.isData3DTexture, Xe = H.isDataArrayTexture || H.isData3DTexture;
      if (R.isDepthTexture) {
        let Ye = at.get(R), Le = at.get(H), De = at.get(Ye.__renderTarget), ba = at.get(Le.__renderTarget);
        q.bindFramebuffer(N.READ_FRAMEBUFFER, De.__webglFramebuffer), q.bindFramebuffer(N.DRAW_FRAMEBUFFER, ba.__webglFramebuffer);
        for (let qn = 0; qn < At; qn++) ue && (N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, at.get(R).__webglTexture, G,
 Bt + qn), N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, at.get(H).__webglTexture, ft, pe + qn)), N.blitFramebuffer(zt,
 Vt, St, Pt, Kt, ie, St, Pt, N.DEPTH_BUFFER_BIT, N.NEAREST);
        q.bindFramebuffer(N.READ_FRAMEBUFFER, null), q.bindFramebuffer(N.DRAW_FRAMEBUFFER, null);
      } else if (G !== 0 || R.isRenderTargetTexture || at.has(R)) {
        let Ye = at.get(R), Le = at.get(H);
        q.bindFramebuffer(N.READ_FRAMEBUFFER, tu), q.bindFramebuffer(N.DRAW_FRAMEBUFFER, eu);
        for (let De = 0; De < At; De++) ue ? N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, Ye.__webglTexture, G, Bt + De) : N.framebufferTexture2D(N.READ_FRAMEBUFFER,
 N.COLOR_ATTACHMENT0, N.TEXTURE_2D, Ye.__webglTexture, G), Xe ? N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, Le.__webglTexture,
 ft, pe + De) : N.framebufferTexture2D(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, Le.__webglTexture, ft), G !== 0 ? N.blitFramebuffer(zt,
 Vt, St, Pt, Kt, ie, St, Pt, N.COLOR_BUFFER_BIT, N.NEAREST) : Xe ? N.copyTexSubImage3D(he, ft, Kt, ie, pe + De, zt, Vt, St, Pt) : N.copyTexSubImage2D(he,
 ft, Kt, ie, zt, Vt, St, Pt);
        q.bindFramebuffer(N.READ_FRAMEBUFFER, null), q.bindFramebuffer(N.DRAW_FRAMEBUFFER, null);
      } else Xe ? R.isDataTexture || R.isData3DTexture ? N.texSubImage3D(he, ft, Kt, ie, pe, St, Pt, At, se, Ot, ae.data) : H.isCompressedArrayTexture ? N.compressedTexSubImage3D(he,
 ft, Kt, ie, pe, St, Pt, At, se, ae.data) : N.texSubImage3D(he, ft, Kt, ie, pe, St, Pt, At, se, Ot, ae) : R.isDataTexture ? N.texSubImage2D(N.TEXTURE_2D,
 ft, Kt, ie, St, Pt, se, Ot, ae.data) : R.isCompressedTexture ? N.compressedTexSubImage2D(N.TEXTURE_2D, ft, Kt, ie, ae.width, ae.height, se,
 ae.data) : N.texSubImage2D(N.TEXTURE_2D, ft, Kt, ie, St, Pt, se, Ot, ae);
      N.pixelStorei(N.UNPACK_ROW_LENGTH, jt), N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, Be), N.pixelStorei(N.UNPACK_SKIP_PIXELS, vi), N.pixelStorei(N.UNPACK_SKIP_ROWS,
 Oe), N.pixelStorei(N.UNPACK_SKIP_IMAGES, as), ft === 0 && H.generateMipmaps && N.generateMipmap(he), q.unbindTexture();
    }, this.initRenderTarget = function(R) {
      at.get(R).__webglFramebuffer === void 0 && mt.setupRenderTarget(R);
    }, this.initTexture = function(R) {
      R.isCubeTexture ? mt.setTextureCube(R, 0) : R.isData3DTexture ? mt.setTexture3D(R, 0) : R.isDataArrayTexture || R.isCompressedArrayTexture ? mt.setTexture2DArray(R,
 0) : mt.setTexture2D(R, 0), q.unbindTexture();
    }, this.resetState = function() {
      I = 0, f = 0, B = null, q.reset(), vt.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return en;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    let e = this.getContext();
    e.drawingBufferColorSpace = Qt._getDrawingBufferColorSpace(t), e.unpackColorSpace = Qt._getUnpackColorSpace();
  }
};
var ir = new k();
function Ke(i26, t, e, n, s, r) {
  let o = 2 * Math.PI * s / 4, a = Math.max(r - 2 * s, 0), c = Math.PI / 4;
  ir.copy(t), ir[n] = 0, ir.normalize();
  let l = 0.5 * o / (o + a), h = 1 - ir.angleTo(i26) / c;
  return Math.sign(ir[e]) === 1 ? h * l : a / (o + a) + l + l * (1 - h);
}
var sr = class i24 extends hn {
  constructor(t = 1, e = 1, n = 1, s = 2, r = 0.1) {
    let o = s * 2 + 1;
    if (r = Math.min(t / 2, e / 2, n / 2, r), super(1, 1, 1, o, o, o), this.type = "RoundedBoxGeometry", this.parameters = { width: t, height: e,
 depth: n, segments: s, radius: r }, o === 1) return;
    let a = this.toNonIndexed();
    this.index = null, this.attributes.position = a.attributes.position, this.attributes.normal = a.attributes.normal, this.attributes.uv = a.attributes.uv;
    let c = new k(), l = new k(), h = new k(t, e, n).divideScalar(2).subScalar(r), d = this.attributes.position.array, m = this.attributes.normal.array,
 g = this.attributes.uv.array, y = d.length / 6, S = new k(), p = 0.5 / o;
    for (let u = 0, E = 0; u < d.length; u += 3, E += 2) switch (c.fromArray(d, u), l.copy(c), l.x -= Math.sign(l.x) * p, l.y -= Math.sign(l.y) * p,
 l.z -= Math.sign(l.z) * p, l.normalize(), d[u + 0] = h.x * Math.sign(c.x) + l.x * r, d[u + 1] = h.y * Math.sign(c.y) + l.y * r, d[u + 2] = h.z * Math.sign(c.z) + l.z * r,
 m[u + 0] = l.x, m[u + 1] = l.y, m[u + 2] = l.z, Math.floor(u / y)) {
      case 0:
        S.set(1, 0, 0), g[E + 0] = Ke(S, l, "z", "y", r, n), g[E + 1] = 1 - Ke(S, l, "y", "z", r, e);
        break;
      case 1:
        S.set(-1, 0, 0), g[E + 0] = 1 - Ke(S, l, "z", "y", r, n), g[E + 1] = 1 - Ke(S, l, "y", "z", r, e);
        break;
      case 2:
        S.set(0, 1, 0), g[E + 0] = 1 - Ke(S, l, "x", "z", r, t), g[E + 1] = Ke(S, l, "z", "x", r, n);
        break;
      case 3:
        S.set(0, -1, 0), g[E + 0] = 1 - Ke(S, l, "x", "z", r, t), g[E + 1] = 1 - Ke(S, l, "z", "x", r, n);
        break;
      case 4:
        S.set(0, 0, 1), g[E + 0] = 1 - Ke(S, l, "x", "y", r, t), g[E + 1] = 1 - Ke(S, l, "y", "x", r, e);
        break;
      case 5:
        S.set(0, 0, -1), g[E + 0] = Ke(S, l, "x", "y", r, t), g[E + 1] = 1 - Ke(S, l, "y", "x", r, e);
        break;
    }
  }
  static fromJSON(t) {
    return new i24(t.width, t.height, t.depth, t.segments, t.radius);
  }
};
var ns = { name: "CopyShader", uniforms: { tDiffuse: { value: null }, opacity: { value: 1 } }, vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`, fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}` };
var We = class {
  constructor() {
    this.isPass = true, this.enabled = true, this.needsSwap = true, this.clear = false, this.renderToScreen = false;
  }
  setSize() {
  }
  render() {
    console.error("THREE.Pass: .render() must be implemented in derived pass.");
  }
  dispose() {
  }
}, Bg = new hi(-1, 1, 1, -1, 0, 1), Zl = class extends be {
  constructor() {
    super(), this.setAttribute("position", new re([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new re([0, 2, 0, 0, 2, 0], 2));
  }
}, Og = new Zl(), Xn = class {
  constructor(t) {
    this._mesh = new nt(Og, t);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(t) {
    t.render(this._mesh, Bg);
  }
  get material() {
    return this._mesh.material;
  }
  set material(t) {
    this._mesh.material = t;
  }
};
var fa = class extends We {
  constructor(t, e = "tDiffuse") {
    super(), this.textureID = e, this.uniforms = null, this.material = null, t instanceof xe ? (this.uniforms = t.uniforms, this.material = t) : t && (this.uniforms = An.clone(t.uniforms),
 this.material = new xe({ name: t.name !== void 0 ? t.name : "unspecified", defines: Object.assign({}, t.defines), uniforms: this.uniforms, vertexShader: t.vertexShader,
 fragmentShader: t.fragmentShader })), this._fsQuad = new Xn(this.material);
  }
  render(t, e, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this._fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null),
 this._fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this._fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
var rr = class extends We {
  constructor(t, e) {
    super(), this.scene = t, this.camera = e, this.clear = true, this.needsSwap = false, this.inverse = false;
  }
  render(t, e, n) {
    let s = t.getContext(), r = t.state;
    r.buffers.color.setMask(false), r.buffers.depth.setMask(false), r.buffers.color.setLocked(true), r.buffers.depth.setLocked(true);
    let o, a;
    this.inverse ? (o = 0, a = 1) : (o = 1, a = 0), r.buffers.stencil.setTest(true), r.buffers.stencil.setOp(s.REPLACE, s.REPLACE, s.REPLACE),
 r.buffers.stencil.setFunc(s.ALWAYS, o, 4294967295), r.buffers.stencil.setClear(a), r.buffers.stencil.setLocked(true), t.setRenderTarget(n),
 this.clear && t.clear(), t.render(this.scene, this.camera), t.setRenderTarget(e), this.clear && t.clear(), t.render(this.scene, this.camera),
 r.buffers.color.setLocked(false), r.buffers.depth.setLocked(false), r.buffers.color.setMask(true), r.buffers.depth.setMask(true), r.buffers.stencil.setLocked(false),
 r.buffers.stencil.setFunc(s.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(s.KEEP, s.KEEP, s.KEEP), r.buffers.stencil.setLocked(true);
  }
}, pa = class extends We {
  constructor() {
    super(), this.needsSwap = false;
  }
  render(t) {
    t.state.buffers.stencil.setLocked(false), t.state.buffers.stencil.setTest(false);
  }
};
var ma = class {
  constructor(t, e) {
    if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
      let n = t.getSize(new ht());
      this._width = n.width, this._height = n.height, e = new Pe(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: $e }),
 e.texture.name = "EffectComposer.rt1";
    } else this._width = e.width, this._height = e.height;
    this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2, this.renderToScreen = true, this.passes = [], this.copyPass = new fa(ns), this.copyPass.material.blending = on,
 this.clock = new qs();
  }
  swapBuffers() {
    let t = this.readBuffer;
    this.readBuffer = this.writeBuffer, this.writeBuffer = t;
  }
  addPass(t) {
    this.passes.push(t), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  insertPass(t, e) {
    this.passes.splice(e, 0, t), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  removePass(t) {
    let e = this.passes.indexOf(t);
    e !== -1 && this.passes.splice(e, 1);
  }
  isLastEnabledPass(t) {
    for (let e = t + 1; e < this.passes.length; e++) if (this.passes[e].enabled) return false;
    return true;
  }
  render(t) {
    t === void 0 && (t = this.clock.getDelta());
    let e = this.renderer.getRenderTarget(), n = false;
    for (let s = 0, r = this.passes.length; s < r; s++) {
      let o = this.passes[s];
      if (o.enabled !== false) {
        if (o.renderToScreen = this.renderToScreen && this.isLastEnabledPass(s), o.render(this.renderer, this.writeBuffer, this.readBuffer, t,
 n), o.needsSwap) {
          if (n) {
            let a = this.renderer.getContext(), c = this.renderer.state.buffers.stencil;
            c.setFunc(a.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, t), c.setFunc(a.EQUAL,
 1, 4294967295);
          }
          this.swapBuffers();
        }
        rr !== void 0 && (o instanceof rr ? n = true : o instanceof pa && (n = false));
      }
    }
    this.renderer.setRenderTarget(e);
  }
  reset(t) {
    if (t === void 0) {
      let e = this.renderer.getSize(new ht());
      this._pixelRatio = this.renderer.getPixelRatio(), this._width = e.width, this._height = e.height, t = this.renderTarget1.clone(), t.setSize(this._width * this._pixelRatio,
 this._height * this._pixelRatio);
    }
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2;
  }
  setSize(t, e) {
    this._width = t, this._height = e;
    let n = this._width * this._pixelRatio, s = this._height * this._pixelRatio;
    this.renderTarget1.setSize(n, s), this.renderTarget2.setSize(n, s);
    for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(n, s);
  }
  setPixelRatio(t) {
    this._pixelRatio = t, this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
  }
};
var ga = class extends We {
  constructor(t, e, n = null, s = null, r = null) {
    super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = s, this.clearAlpha = r, this.clear = true, this.clearDepth = false,
 this.needsSwap = false, this._oldClearColor = new Nt();
  }
  render(t, e, n) {
    let s = t.autoClear;
    t.autoClear = false;
    let r, o;
    this.overrideMaterial !== null && (o = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (t.getClearColor(this._oldClearColor),
 t.setClearColor(this.clearColor, t.getClearAlpha())), this.clearAlpha !== null && (r = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)),
 this.clearDepth == true && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), this.clear === true && t.clear(t.autoClearColor,
 t.autoClearDepth, t.autoClearStencil), t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor),
 this.clearAlpha !== null && t.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = o), t.autoClear = s;
  }
};
var Wh = { name: "LuminosityHighPassShader", uniforms: { tDiffuse: { value: null }, luminosityThreshold: { value: 1 }, smoothWidth: { value: 1 },
 defaultColor: { value: new Nt(0) }, defaultOpacity: { value: 0 } }, vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`, fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}` };
var is = class i25 extends We {
  constructor(t, e = 1, n, s) {
    super(), this.strength = e, this.radius = n, this.threshold = s, this.resolution = t !== void 0 ? new ht(t.x, t.y) : new ht(256, 256), this.clearColor = new Nt(0,
 0, 0), this.needsSwap = false, this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new Pe(r, o, { type: $e }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = false;
    for (let h = 0; h < this.nMips; h++) {
      let d = new Pe(r, o, { type: $e });
      d.texture.name = "UnrealBloomPass.h" + h, d.texture.generateMipmaps = false, this.renderTargetsHorizontal.push(d);
      let m = new Pe(r, o, { type: $e });
      m.texture.name = "UnrealBloomPass.v" + h, m.texture.generateMipmaps = false, this.renderTargetsVertical.push(m), r = Math.round(r / 2),
 o = Math.round(o / 2);
    }
    let a = Wh;
    this.highPassUniforms = An.clone(a.uniforms), this.highPassUniforms.luminosityThreshold.value = s, this.highPassUniforms.smoothWidth.value = 0.01,
 this.materialHighPassFilter = new xe({ uniforms: this.highPassUniforms, vertexShader: a.vertexShader, fragmentShader: a.fragmentShader }), this.separableBlurMaterials = [];
    let c = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
    for (let h = 0; h < this.nMips; h++) this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])), this.separableBlurMaterials[h].uniforms.invSize.value = new ht(1 / r,
 1 / o), r = Math.round(r / 2), o = Math.round(o / 2);
    this.compositeMaterial = this._getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture,
 this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture,
 this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture,
 this.compositeMaterial.uniforms.bloomStrength.value = e, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    let l = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = l, this.bloomTintColors = [new k(1, 1, 1), new k(1, 1, 1), new k(1, 1, 1), new k(1,
 1, 1), new k(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, this.copyUniforms = An.clone(ns.uniforms),
 this.blendMaterial = new xe({ uniforms: this.copyUniforms, vertexShader: ns.vertexShader, fragmentShader: ns.fragmentShader, blending: $s, depthTest: false,
 depthWrite: false, transparent: true }), this._oldClearColor = new Nt(), this._oldClearAlpha = 1, this._basic = new fe(), this._fsQuad = new Xn(null);
  }
  dispose() {
    for (let t = 0; t < this.renderTargetsHorizontal.length; t++) this.renderTargetsHorizontal[t].dispose();
    for (let t = 0; t < this.renderTargetsVertical.length; t++) this.renderTargetsVertical[t].dispose();
    this.renderTargetBright.dispose();
    for (let t = 0; t < this.separableBlurMaterials.length; t++) this.separableBlurMaterials[t].dispose();
    this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this._basic.dispose(), this._fsQuad.dispose();
  }
  setSize(t, e) {
    let n = Math.round(t / 2), s = Math.round(e / 2);
    this.renderTargetBright.setSize(n, s);
    for (let r = 0; r < this.nMips; r++) this.renderTargetsHorizontal[r].setSize(n, s), this.renderTargetsVertical[r].setSize(n, s), this.separableBlurMaterials[r].uniforms.invSize.value = new ht(1 / n,
 1 / s), n = Math.round(n / 2), s = Math.round(s / 2);
  }
  render(t, e, n, s, r) {
    t.getClearColor(this._oldClearColor), this._oldClearAlpha = t.getClearAlpha();
    let o = t.autoClear;
    t.autoClear = false, t.setClearColor(this.clearColor, 0), r && t.state.buffers.stencil.setTest(false), this.renderToScreen && (this._fsQuad.material = this._basic,
 this._basic.map = n.texture, t.setRenderTarget(null), t.clear(), this._fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = n.texture,
 this.highPassUniforms.luminosityThreshold.value = this.threshold, this._fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright),
 t.clear(), this._fsQuad.render(t);
    let a = this.renderTargetBright;
    for (let c = 0; c < this.nMips; c++) this._fsQuad.material = this.separableBlurMaterials[c], this.separableBlurMaterials[c].uniforms.colorTexture.value = a.texture,
 this.separableBlurMaterials[c].uniforms.direction.value = i25.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[c]), t.clear(),
 this._fsQuad.render(t), this.separableBlurMaterials[c].uniforms.colorTexture.value = this.renderTargetsHorizontal[c].texture, this.separableBlurMaterials[c].uniforms.direction.value = i25.BlurDirectionY,
 t.setRenderTarget(this.renderTargetsVertical[c]), t.clear(), this._fsQuad.render(t), a = this.renderTargetsVertical[c];
    this._fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius,
 this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(),
 this._fsQuad.render(t), this._fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture,
 r && t.state.buffers.stencil.setTest(true), this.renderToScreen ? (t.setRenderTarget(null), this._fsQuad.render(t)) : (t.setRenderTarget(n),
 this._fsQuad.render(t)), t.setClearColor(this._oldClearColor, this._oldClearAlpha), t.autoClear = o;
  }
  _getSeparableBlurMaterial(t) {
    let e = [];
    for (let n = 0; n < t; n++) e.push(0.39894 * Math.exp(-0.5 * n * n / (t * t)) / t);
    return new xe({ defines: { KERNEL_RADIUS: t }, uniforms: { colorTexture: { value: null }, invSize: { value: new ht(0.5, 0.5) }, direction: {
 value: new ht(0.5, 0.5) }, gaussianCoefficients: { value: e } }, vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`, fragmentShader: `#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}` });
  }
  _getCompositeMaterial(t) {
    return new xe({ defines: { NUM_MIPS: t }, uniforms: { blurTexture1: { value: null }, blurTexture2: { value: null }, blurTexture3: { value: null },
 blurTexture4: { value: null }, blurTexture5: { value: null }, bloomStrength: { value: 1 }, bloomFactors: { value: null }, bloomTintColors: {
 value: null }, bloomRadius: { value: 0 } }, vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`, fragmentShader: `varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}` });
  }
};
is.BlurDirectionX = new ht(1, 0);
is.BlurDirectionY = new ht(0, 1);
var or = { name: "OutputShader", uniforms: { tDiffuse: { value: null }, toneMappingExposure: { value: 1 } }, vertexShader: `
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`, fragmentShader: `

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}` };
var xa = class extends We {
  constructor() {
    super(), this.uniforms = An.clone(or.uniforms), this.material = new Vs({ name: or.name, uniforms: this.uniforms, vertexShader: or.vertexShader,
 fragmentShader: or.fragmentShader }), this._fsQuad = new Xn(this.material), this._outputColorSpace = null, this._toneMapping = null;
  }
  render(t, e, n) {
    this.uniforms.tDiffuse.value = n.texture, this.uniforms.toneMappingExposure.value = t.toneMappingExposure, (this._outputColorSpace !== t.outputColorSpace || this._toneMapping !== t.toneMapping) && (this._outputColorSpace = t.outputColorSpace,
 this._toneMapping = t.toneMapping, this.material.defines = {}, Qt.getTransfer(this._outputColorSpace) === te && (this.material.defines.SRGB_TRANSFER = ""),
 this._toneMapping === yo ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === vo ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === Mo ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === Yi ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === bo ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === To ? this.material.defines.NEUTRAL_TONE_MAPPING = "" : this._toneMapping === So && (this.material.defines.CUSTOM_TONE_MAPPING = ""),
 this.material.needsUpdate = true), this.renderToScreen === true ? (t.setRenderTarget(null), this._fsQuad.render(t)) : (t.setRenderTarget(e),
 this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this._fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
import { MATERIAL_MAP as yi, VEHICLE_TYPES as Xh } from "./materials.js";
import { evaluateZoneFraming as Yh, detectAutoBuildingRooms as kg, describeMemberGadget as qh } from "./physics.js";
var _a = Object.freeze(["day", "sunset", "night", "dawn"]), ar = { meadow: { skyTop: "#2b6cb0", skyMid: "#7cc4fa", skyBot: "#f8ecd4", fog: "#d9ecf9",
 sun: 16774104, sunInt: 2.55, hemiSky: 10803455, hemiGround: 5666114, groundTop: 6201668, groundSide: 7758157, cliffRock: 7103836, water: 1606827,
 treeFoliage: [3108657, 4294972, 5545542], mountainBase: [0.24, 0.44, 0.31], mountainRock: [0.43, 0.46, 0.5], mountainSnow: [0.95, 0.97, 1],
 snowLine: 7.4 }, harbor: { skyTop: "#1e4e8c", skyMid: "#63a4db", skyBot: "#ffdab3", fog: "#d5e5f2", sun: 16770236, sunInt: 2.6, hemiSky: 9488632,
 hemiGround: 6446939, groundTop: 9344930, groundSide: 6055023, cliffRock: 5792366, water: 1074572, treeFoliage: [2976335, 4227420, 5411947],
 mountainBase: [0.25, 0.39, 0.38], mountainRock: [0.39, 0.44, 0.51], mountainSnow: [0.92, 0.95, 0.99], snowLine: 8.5 }, canyon: { skyTop: "#2a5ea8",
 skyMid: "#7cb2e8", skyBot: "#fcd5ab", fog: "#f2decb", sun: 16769202, sunInt: 2.75, hemiSky: 16765606, hemiGround: 9391153, groundTop: 13134657,
 groundSide: 9520169, cliffRock: 10636848, water: 1867158, treeFoliage: [5862198, 7309636, 8427086], mountainBase: [0.64, 0.32, 0.2], mountainRock: [0.76,
 0.43, 0.27], mountainSnow: [0.95, 0.84, 0.72], snowLine: 9.8 }, alpine: { skyTop: "#1d4380", skyMid: "#689ad4", skyBot: "#e3edf8", fog: "#d5e4f5",
 sun: 16185855, sunInt: 2.5, hemiSky: 12246783, hemiGround: 7110035, groundTop: 15857404, groundSide: 6187898, cliffRock: 5529968, water: 1399687,
 treeFoliage: [2051907, 2843476, 3700069], mountainBase: [0.32, 0.4, 0.48], mountainRock: [0.46, 0.52, 0.6], mountainSnow: [0.96, 0.98, 1], snowLine: 4.2 } },
 zg = { sunset: { skyTop: "#172554", skyMid: "#ea580c", skyBot: "#fde68a", fog: "#f4a261", sun: 16751164, sunInt: 2.85, sunPos: [22, 9.5, 12],
 hemiSky: 16757632, hemiGround: 4928549, exposure: 1.06, windowGlow: 2.1, bloom: 0.3 }, night: { skyTop: "#020617", skyMid: "#0f172a", skyBot: "#1e293b",
 fog: "#0d1629", sun: 9684477, sunInt: 1.08, sunPos: [-15, 22, 15], hemiSky: 3718648, hemiGround: 1450552, exposure: 1.05, windowGlow: 3.1, bloom: 0.42 },
 dawn: { skyTop: "#312e81", skyMid: "#f472b6", skyBot: "#fef3c7", fog: "#f3d5dc", sun: 16766629, sunInt: 2.25, sunPos: [-19, 11.5, 13], hemiSky: 16502760,
 hemiGround: 4674921, exposure: 1.05, windowGlow: 1.65, bloom: 0.28 } }, Hg = new k(0, 1, 0), $l = new k(), Jl = new k(), ss = new k(), lr = new k(),
 Zh = new sn(), ya = new k(), rs = new Nt(), os = new Nt();
function _e(i26, t) {
  let e = Math.sin(i26 * 127.1 + t * 311.7) * 43758.5453123;
  return e - Math.floor(e);
}
function Rn(i26, t) {
  let e = Math.floor(i26), n = Math.floor(t), s = i26 - e, r = t - n, o = s * s * (3 - 2 * s), a = r * r * (3 - 2 * r), c = _e(e, n), l = _e(e + 1,
 n), h = _e(e, n + 1), d = _e(e + 1, n + 1);
  return c + (l - c) * o + (h - c) * a + (c - l - h + d) * o * a;
}
function va(i26, t, e = 4) {
  let n = 0, s = 0.55, r = 1, o = 1;
  for (let a = 0; a < e; a++) {
    let c = 1 - Math.abs(Rn(i26 * r, t * r) * 2 - 1);
    c = c * c * o, o = Math.max(0.2, Math.min(1, c * 1.8)), n += c * s, r *= 2.07, s *= 0.48;
  }
  return n;
}
function Gg(i26, t) {
  if (t === "slack") return "#94a3b8";
  let e = Math.max(0, Math.min(1, i26));
  return e < 0.45 ? "#22c55e" : e < 0.75 ? "#f59e0b" : "#ef4444";
}
function Vg(i26, t, e, n, s) {
  if (rs.set(t), !s) {
    i26.color.copy(rs), i26.emissive.setHex(0), i26.emissiveIntensity = 0;
    return;
  }
  if (n === "slack") {
    os.setHex(9413045), i26.color.copy(rs).lerp(os, 0.45), i26.emissive.setHex(0), i26.emissiveIntensity = 0;
    return;
  }
  let r = Math.max(0, Math.min(1.1, e || 0));
  if (r < 0.34) i26.color.copy(rs), i26.emissive.setHex(0), i26.emissiveIntensity = 0;
  else if (r < 0.72) {
    let o = (r - 0.34) / 0.38;
    os.setHex(16096779), i26.color.copy(rs).lerp(os, o * 0.78), i26.emissive.setHex(11817737), i26.emissiveIntensity = o * 0.28;
  } else {
    let o = Math.min(1, (r - 0.72) / 0.28);
    os.setHex(16096779).lerp(new Nt(15680580), o), i26.color.copy(rs).lerp(os, 0.88), i26.emissive.setHex(14427686), i26.emissiveIntensity = 0.28 + o * 0.52;
  }
}
function Ma(i26, t, e = 0.05) {
  let n = new oi();
  n.moveTo(i26[0][0], i26[0][1]);
  for (let r = 1; r < i26.length; r++) n.lineTo(i26[r][0], i26[r][1]);
  n.closePath();
  let s = new Wi(n, { depth: t, bevelEnabled: e > 0, bevelThickness: e, bevelSize: e, bevelSegments: 3 });
  return s.translate(0, 0, -t * 0.5), s;
}
var $h = class {
  constructor(t, e) {
    this.canvas = t, this.overlay = e, this.ctx = e.getContext("2d"), this.width = 1280, this.height = 800, this.dpr = 1, this.panX = 0, this.panY = 2,
 this.targetPanX = 0, this.targetPanY = 2, this.zoom = 1, this.targetZoom = 1, this.orbitYaw = 0, this.targetYaw = 0, this.orbitPitch = 0.11,
 this.targetPitch = 0.11, this.baseDist = 18.5, this.showStress = true, this.showGrid = true, this.showHint = false, this.showXray = false, this.showGhost = true,
 this.rideAlongCam = false, this.lightingMood = "day", this.activeLevelRef = null, this.lookAtTarget = new k(0, 2, 0), this.shockwaves = [],
 this.webglOk = false, this.currentLevelKey = "", this._initThree();
  }
  setLightingMood(t) {
    return _a.includes(t) ? (this.lightingMood = t, this.activeLevelRef && this._rebuildEnvironment(this.activeLevelRef), this.lightingMood) : this.lightingMood;
  }
  cycleLightingMood() {
    let t = _a.indexOf(this.lightingMood);
    return this.setLightingMood(_a[(t + 1) % _a.length]);
  }
  _initThree() {
    try {
      this.renderer = new ua({ canvas: this.canvas, antialias: true, powerPreference: "high-performance" });
      let e = this.renderer.getContext(), n = e.getExtension("WEBGL_debug_renderer_info"), s = n ? e.getParameter(n.UNMASKED_RENDERER_WEBGL) : "";
      this.isSoftwareGl = /SwiftShader|llvmpipe|Software/i.test(String(s)), this.renderer.outputColorSpace = Se, this.renderer.toneMapping = Yi,
 this.renderer.toneMappingExposure = 1.06, this.renderer.shadowMap.enabled = true, this.renderer.shadowMap.type = this.isSoftwareGl ? Zs : ho,
 this.webglOk = true;
    } catch {
      this.webglOk = false;
      return;
    }
    this.scene = new Oi(), this.camera = new Te(38, 1.6, 0.5, 190), this.hemiLight = new Xs(10803455, 5666114, 0.92), this.scene.add(this.hemiLight),
 this.sunLight = new ui(16774104, 2.55), this.sunLight.position.set(15, 25, 17), this.sunLight.castShadow = true;
    let t = this.isSoftwareGl ? 1024 : 2048;
    if (this.sunLight.shadow.mapSize.set(t, t), this.sunLight.shadow.camera.near = 2, this.sunLight.shadow.camera.far = 80, this.sunLight.shadow.camera.left = -21,
 this.sunLight.shadow.camera.right = 21, this.sunLight.shadow.camera.top = 19, this.sunLight.shadow.camera.bottom = -13, this.sunLight.shadow.bias = -6e-4,
 this.sunLight.shadow.normalBias = this.isSoftwareGl ? 0.065 : 0.04, this.scene.add(this.sunLight), this.rimLight = new ui(9684477, 0.68), this.rimLight.position.set(-18,
 12, -14), this.scene.add(this.rimLight), this.fillLight = new ui(16639626, 0.34), this.fillLight.position.set(-8, 6, 18), this.scene.add(this.fillLight),
 this.envGroup = new me(), this.structGroup = new me(), this.roomGroup = new me(), this.actorGroup = new me(), this.fxGroup = new me(), this.scene.add(this.envGroup,
 this.structGroup, this.roomGroup, this.actorGroup, this.fxGroup), this.unitBox = new hn(1, 1, 1), this.roundBox = new sr(1, 1, 1, 3, 0.11),
 this.stoneBlockGeo = new sr(1, 1, 1, 3, 0.08), this.unitCyl = new un(1, 1, 1, 18), this.octCyl = new un(1, 1, 1, 8), this.unitSphere = new li(1,
 20, 16), this.foliageGeo = this._createOrganicFoliageGeometry(), this.rockGeo = this._createCraggyBoulderGeometry(), this.carBodyGeo = Ma([[-0.5,
 -0.18], [0.5, -0.18], [0.5, 0.06], [0.24, 0.11], [0.1, 0.34], [-0.26, 0.34], [-0.42, 0.1], [-0.5, 0.06]], 1.16, 0.06), this.vanBodyGeo = Ma([[-0.5,
 -0.2], [0.5, -0.2], [0.5, 0.08], [0.34, 0.38], [-0.46, 0.38], [-0.5, 0.12]], 1.22, 0.06), this.truckCabGeo = Ma([[-0.18, -0.22], [0.48, -0.22],
 [0.48, 0.08], [0.32, 0.12], [0.24, 0.42], [-0.18, 0.42]], 1.24, 0.05), this.boatHullGeo = Ma([[-1.8, 0.35], [-1.35, -0.24], [1.25, -0.24], [1.95,
 0.42], [1.1, 0.32], [-1.2, 0.32]], 1.35, 0.07), this.boatHullGeo.rotateY(Math.PI / 2), this.shakeAmp = 0, this.smokeTimer = 0, this.textures = this._createProceduralTextures(),
 !this.isSoftwareGl) try {
      let e = new ts(this.renderer), n = new Oi(), s = new li(45, 24, 16), r = document.createElement("canvas");
      r.width = 128, r.height = 64;
      let o = r.getContext("2d"), a = o.createLinearGradient(0, 0, 0, 64);
      a.addColorStop(0, "#2563eb"), a.addColorStop(0.42, "#93c5fd"), a.addColorStop(0.5, "#fef3c7"), a.addColorStop(0.56, "#64748b"), a.addColorStop(1,
 "#1e293b"), o.fillStyle = a, o.fillRect(0, 0, 128, 64);
      let c = new ri(r);
      c.colorSpace = Se, n.add(new nt(s, new fe({ map: c, side: Ae }))), this.scene.environment = e.fromScene(n, 0.03).texture, this.scene.environmentIntensity = 0.65,
 e.dispose();
    } catch {
    }
    if (this.anchorMat = new kt({ color: 14427686, roughness: 0.32, metalness: 0.58 }), this.pedestalMat = new kt({ color: 9741240, map: this.textures.concrete,
 bumpMap: this.textures.concreteBump, bumpScale: 0.03, roughness: 0.78 }), this.brassMat = new kt({ color: 16096779, roughness: 0.24, metalness: 0.82 }),
 this.chromeMat = new kt({ color: 15857145, roughness: 0.14, metalness: 0.92 }), this.splitMat = new kt({ color: 16436245, roughness: 0.28, metalness: 0.55,
 emissive: 7421714, emissiveIntensity: 0.45 }), this.jointMat = new kt({ color: 3359061, roughness: 0.34, metalness: 0.76 }), this.shingleMat = new kt({
 color: 11815986, map: this.textures.shingle, bumpMap: this.textures.shingleBump, bumpScale: 0.045, roughness: 0.68, metalness: 0.08 }), this.windowGlowMat = new kt({
 color: 16776171, emissive: 16757568, emissiveIntensity: 1.55, roughness: 0.15 }), this.glassMat = new zn({ color: 12248829, transparent: true,
 opacity: 0.58, roughness: 0.08, metalness: 0.15, clearcoat: 0.9 }), this.headlightConeMat = new fe({ color: 16710083, transparent: true, opacity: 0.22,
 side: Ne, depthWrite: false }), this.detonatorMat = new kt({ color: 15680580, emissive: 15680580, emissiveIntensity: 1.65, roughness: 0.3 }),
 this.counterweightMat = new kt({ color: 1976635, map: this.textures.steel, roughness: 0.38, metalness: 0.85 }), this.composer = null, this.bloomPass = null,
 !this.isSoftwareGl) try {
      this.composer = new ma(this.renderer), this.renderPass = new ga(this.scene, this.camera), this.bloomPass = new is(new ht(1280, 800), 0.22,
 0.48, 0.85), this.outputPass = new xa(), this.composer.addPass(this.renderPass), this.composer.addPass(this.bloomPass), this.composer.addPass(this.outputPass);
    } catch {
      this.composer = null;
    }
    this.memberPool = [], this.jointPool = [], this.roomPool = [], this.vehiclePool = [], this.boatPool = [], this.boulderPool = [], this.debrisPool = [],
 this.particles = [], this.clouds = [], this.trees = [], this.waterMesh = null, this.foamMeshes = [], this.simCamBlend = 0, this.pineTierGeo = this._createPineBoughGeometry(),
 this.flowerGeo = new Ds(0.085, 0);
  }
  _createOrganicFoliageGeometry() {
    let t = new li(1, 13, 10), e = t.attributes.position;
    for (let n = 0; n < e.count; n++) {
      let s = e.getX(n), r = e.getY(n), o = e.getZ(n), a = 1 + 0.13 * Math.sin(s * 3.1 + r * 2.2) + 0.1 * Math.cos(o * 3.3 - s * 1.9) + 0.08 * (Rn(s * 1.4 + 3.7,
 o * 1.4 + r * 1.2) - 0.5), c = r < -0.25 ? 0.84 : 1;
      e.setXYZ(n, s * a, r * a * c * 0.92, o * a);
    }
    return t.computeVertexNormals(), t;
  }
  _createPineBoughGeometry() {
    let t = new kn(1, 1.35, 18, 5), e = t.attributes.position;
    for (let n = 0; n < e.count; n++) {
      let s = e.getX(n), r = e.getY(n), o = e.getZ(n), a = Math.hypot(s, o);
      if (a > 0.04) {
        let c = Math.atan2(o, s), l = 1 + 0.14 * Math.cos(c * 7 + r * 1.8), h = -0.14 * a * a;
        e.setXYZ(n, s * l, r + h, o * l);
      }
    }
    return t.computeVertexNormals(), t;
  }
  _createCraggyBoulderGeometry() {
    let t = new Gs(1, 2), e = t.attributes.position;
    for (let n = 0; n < e.count; n++) {
      let s = e.getX(n), r = e.getY(n), o = e.getZ(n), a = 0.78 + 0.34 * va(s * 1.4 + 2, r * 1.4 + o * 1.3, 3);
      e.setXYZ(n, s * a, r * a * 0.9, o * a);
    }
    return t.computeVertexNormals(), t;
  }
  _makeTex(t, e, n, s = 1, r = 2, o = false) {
    let a = document.createElement("canvas");
    a.width = t, a.height = e;
    let c = a.getContext("2d");
    n(c, t, e);
    let l = new ri(a);
    return l.wrapS = ni, l.wrapT = ni, l.repeat.set(s, r), o || (l.colorSpace = Se), l;
  }
  _createProceduralTextures() {
    let t = this._makeTex(128, 256, (p, u, E) => {
      p.fillStyle = "#e7d7c3", p.fillRect(0, 0, u, E);
      for (let v = 0; v < u; v += 2) {
        let M = Math.sin(v * 0.35) * 14 + (_e(v, 3) - 0.5) * 18;
        p.fillStyle = M > 0 ? `rgba(255,248,236,${0.08 + M * 4e-3})` : `rgba(98,54,22,${0.08 - M * 4e-3})`, p.fillRect(v, 0, 2, E);
      }
      p.fillStyle = "rgba(72, 38, 14, 0.25)", p.fillRect(0, 126, u, 3);
    }, 1, 2), e = this._makeTex(64, 128, (p, u, E) => {
      p.fillStyle = "#808080", p.fillRect(0, 0, u, E);
      for (let v = 0; v < u; v += 2) {
        let M = Math.floor(110 + _e(v, 9) * 45);
        p.fillStyle = `rgb(${M},${M},${M})`, p.fillRect(v, 0, 2, E);
      }
      p.fillStyle = "#262626", p.fillRect(0, 63, u, 2);
    }, 1, 2, true), n = this._makeTex(128, 128, (p, u, E) => {
      p.fillStyle = "#e6d5bf", p.fillRect(0, 0, u, E);
      for (let v = 0; v < E; v += 16) p.fillStyle = v / 16 % 2 === 0 ? "rgba(115, 68, 28, 0.14)" : "rgba(255, 248, 235, 0.12)", p.fillRect(0,
 v, u, 14), p.fillStyle = "rgba(45, 25, 10, 0.42)", p.fillRect(0, v + 14, u, 2), p.fillStyle = "rgba(35, 20, 10, 0.55)", p.beginPath(), p.arc(10,
 v + 7, 2, 0, Math.PI * 2), p.arc(u - 10, v + 7, 2, 0, Math.PI * 2), p.fill();
    }, 1, 3), s = this._makeTex(128, 128, (p, u, E) => {
      p.fillStyle = "#d9dfe6", p.fillRect(0, 0, u, E);
      let v = 32;
      for (let M = 0; M < 4; M++) {
        let C = M * v, I = M % 2 * 32;
        for (let f = -32; f < u; f += 64) {
          let B = _e(f + 5, M + 11);
          p.fillStyle = B > 0.5 ? "rgba(255,255,255,0.18)" : "rgba(90,104,122,0.18)", p.fillRect(f + I + 3, C + 3, 58, v - 6);
        }
        p.fillStyle = "rgba(42, 54, 68, 0.55)", p.fillRect(0, C, u, 3);
        for (let f = I; f < u; f += 64) p.fillRect(f, C, 3, v);
      }
    }, 1, 2), r = this._makeTex(128, 128, (p, u, E) => {
      p.fillStyle = "#d8d8d8", p.fillRect(0, 0, u, E);
      let v = 32;
      for (let M = 0; M < 4; M++) {
        let C = M * v, I = M % 2 * 32;
        p.fillStyle = "#202020", p.fillRect(0, C, u, 4);
        for (let f = I; f < u; f += 64) p.fillRect(f, C, 4, v);
      }
    }, 1, 2, true), o = this._makeTex(64, 128, (p, u, E) => {
      p.fillStyle = "#e5e7eb", p.fillRect(0, 0, u, E), p.fillStyle = "rgba(15, 23, 42, 0.22)", p.fillRect(10, 0, u - 20, E), p.fillStyle = "rgba(255, 255, 255, 0.36)",
 p.fillRect(0, 0, 9, E), p.fillRect(u - 9, 0, 9, E), p.fillStyle = "rgba(15, 23, 42, 0.6)";
      for (let v = 8; v < E; v += 16) p.beginPath(), p.arc(5, v, 2.4, 0, Math.PI * 2), p.arc(u - 5, v, 2.4, 0, Math.PI * 2), p.fill();
    }, 1, 2), a = this._makeTex(128, 128, (p, u, E) => {
      p.fillStyle = "#e2e8f0", p.fillRect(0, 0, u, E);
      for (let v = 0; v < 220; v++) p.fillStyle = v % 2 === 0 ? "rgba(71,85,105,0.16)" : "rgba(255,255,255,0.24)", p.fillRect(v * 37 % u, v * 53 % E,
 3, 3);
      p.fillStyle = "rgba(71, 85, 105, 0.35)", p.fillRect(0, 62, u, 3);
    }, 1, 2), c = this._makeTex(128, 128, (p, u, E) => {
      p.fillStyle = "#909090", p.fillRect(0, 0, u, E);
      for (let v = 0; v < 260; v++) p.fillStyle = v % 2 === 0 ? "#686868" : "#b8b8b8", p.fillRect(v * 29 % u, v * 47 % E, 3, 3);
    }, 1, 2, true), l = this._makeTex(128, 128, (p, u, E) => {
      p.fillStyle = "#d97757", p.fillRect(0, 0, u, E);
      for (let v = 0; v < E; v += 16) {
        let M = v / 16 % 2 * 16;
        p.fillStyle = "rgba(60, 20, 10, 0.38)", p.fillRect(0, v + 13, u, 3);
        for (let C = -16; C < u; C += 32) p.fillStyle = (C + v) % 64 === 0 ? "rgba(255,220,200,0.14)" : "rgba(90,30,15,0.14)", p.fillRect(C + M + 2,
 v + 1, 28, 12);
      }
    }, 2, 3), h = this._makeTex(128, 128, (p, u, E) => {
      p.fillStyle = "#b0b0b0", p.fillRect(0, 0, u, E);
      for (let v = 0; v < E; v += 16) p.fillStyle = "#303030", p.fillRect(0, v + 13, u, 3);
    }, 2, 3, true), d = this._makeTex(64, 64, (p, u, E) => {
      p.fillStyle = "#cbd5e1", p.fillRect(0, 0, u, E), p.strokeStyle = "rgba(15, 23, 42, 0.5)", p.lineWidth = 4;
      for (let v = -64; v < 128; v += 12) p.beginPath(), p.moveTo(v, 0), p.lineTo(v + 64, 64), p.stroke();
    }, 2, 4), m = this._makeTex(256, 256, (p, u, E) => {
      let v = p.createImageData(u, E), M = v.data;
      for (let C = 0; C < E; C++) for (let I = 0; I < u; I++) {
        let f = I / u * 6, B = C / E * 6, A = va(Math.sin(I / u * Math.PI * 2) * 1.6 + 3.1, Math.cos(C / E * Math.PI * 2) * 1.6 + 7.2, 3), w = Rn(f + B * 0.45,
 B * 1.3 - f * 0.25), _ = 0.68 + A * 0.36 + (w - 0.5) * 0.22, x = (C * u + I) * 4;
        M[x] = Math.min(255, Math.max(40, Math.floor(214 * _))), M[x + 1] = Math.min(255, Math.max(38, Math.floor(204 * _))), M[x + 2] = Math.min(255,
 Math.max(36, Math.floor(194 * _))), M[x + 3] = 255;
      }
      p.putImageData(v, 0, 0), p.strokeStyle = "rgba(28, 22, 18, 0.26)", p.lineWidth = 2;
      for (let C = 0; C < 26; C++) {
        let I = _e(C, 14) * u, f = _e(C, 29) * E;
        p.beginPath(), p.moveTo(I, f), p.lineTo(I + (_e(C, 3) - 0.3) * 48, f + 18 + _e(C, 9) * 32), p.stroke();
      }
    }, 3, 2), g = this._makeTex(256, 256, (p, u, E) => {
      let v = p.createImageData(u, E), M = v.data;
      for (let C = 0; C < E; C++) for (let I = 0; I < u; I++) {
        let f = I / u * Math.PI * 2, B = C / E * Math.PI * 2, A = Math.cos(f) * 1.8 + 5, w = Math.sin(f) * 1.8 + 5, _ = Math.cos(B) * 1.8 + 2,
 x = Math.sin(B) * 1.8 + 2, P = Rn(A + _ * 0.7, w + x * 0.7), b = Rn(A * 3.4 + x, w * 3.4 + _), F = 0.84 + (P - 0.5) * 0.24 + (b - 0.5) * 0.14,
 O = (C * u + I) * 4;
        M[O] = Math.min(255, Math.floor(205 * F + (P > 0.58 ? 14 : 0))), M[O + 1] = Math.min(255, Math.floor(236 * F)), M[O + 2] = Math.min(255,
 Math.floor(188 * F)), M[O + 3] = 255;
      }
      p.putImageData(v, 0, 0);
    }, 5, 2), y = this._makeTex(256, 256, (p, u, E) => {
      let v = p.createImageData(u, E), M = v.data;
      for (let C = 0; C < E; C++) for (let I = 0; I < u; I++) {
        let f = I / u * Math.PI * 2, B = C / E * Math.PI * 2, A = Math.sin(f * 3 + Math.cos(B * 2) * 1.4) * 0.5 + 0.5, w = Math.cos(B * 4 - Math.sin(f * 2) * 1.3) * 0.5 + 0.5,
 _ = Math.pow(A * w, 2.2), x = (C * u + I) * 4;
        M[x] = Math.min(255, Math.floor(165 + _ * 90)), M[x + 1] = Math.min(255, Math.floor(222 + _ * 33)), M[x + 2] = Math.min(255, Math.floor(242 + _ * 13)),
 M[x + 3] = 255;
      }
      p.putImageData(v, 0, 0);
    }, 6, 4), S = this._makeTex(128, 128, (p, u, E) => {
      for (let v = 0; v < E; v += 2) for (let M = 0; M < u; M += 2) {
        let C = Math.sin(M / u * Math.PI * 6 + Math.cos(v / E * Math.PI * 4)) * 0.5 + Math.cos(v / E * Math.PI * 8 - Math.sin(M / u * Math.PI * 4)) * 0.5,
 I = Math.floor(128 + C * 64);
        p.fillStyle = `rgb(${I},${I},${I})`, p.fillRect(M, v, 2, 2);
      }
    }, 7, 5, true);
    return { wood: t, woodBump: e, deck: n, stone: s, stoneBump: r, steel: o, concrete: a, concreteBump: c, shingle: l, shingleBump: h, carbon: d,
 cliff: m, turf: g, water: y, waterBump: S };
  }
  resize() {
    let t = this.canvas.parentElement?.getBoundingClientRect() || { width: window.innerWidth, height: window.innerHeight };
    this.width = Math.max(300, Math.floor(t.width)), this.height = Math.max(240, Math.floor(t.height)), this.dpr = Math.min(window.devicePixelRatio || 1,
 2), this.overlay.width = Math.floor(this.width * this.dpr), this.overlay.height = Math.floor(this.height * this.dpr), this.overlay.style.width = `${this.width}px`,
 this.overlay.style.height = `${this.height}px`, this.webglOk && (this.renderer.setPixelRatio(this.dpr), this.renderer.setSize(this.width, this.height,
 false), this.camera.aspect = this.width / this.height, this.camera.updateProjectionMatrix(), this.composer && (this.composer.setPixelRatio(this.dpr),
 this.composer.setSize(this.width, this.height)));
  }
  frameLevel(t, e = true) {
    if (!t) return;
    this.activeLevelRef = t;
    let n = t.bounds, s = n.maxX - n.minX, r = n.maxY - n.minY;
    this.targetPanX = (n.minX + n.maxX) * 0.5, this.targetPanY = (n.minY + n.maxY) * 0.5 - 0.25;
    let o = Math.max(0.65, this.width / Math.max(1, this.height)), a = 19 * Math.PI / 180, c = s * 1.16 / (2 * Math.tan(a) * o), l = r * 1.3 / (2 * Math.tan(a));
    this.baseDist = Math.max(13.8, Math.min(35, Math.max(c, l))), this.targetZoom = 1, this.targetYaw = 0, this.targetPitch = 0.145, e && (this.panX = this.targetPanX,
 this.panY = this.targetPanY, this.zoom = 1, this.orbitYaw = this.targetYaw, this.orbitPitch = this.targetPitch, this.simCamBlend = 0, this.lookAtTarget.set(this.panX,
 this.panY, 0), this._updateCameraTransform(null, 1)), this._rebuildEnvironment(t);
  }
  snapToBlueprintView() {
    this.rideAlongCam = false, this.targetYaw = 0, this.targetPitch = 0.14;
  }
  _updateCameraTransform(t = null, e = 1 / 60) {
    if (!this.webglOk) return;
    if (t && t.status === "running") {
      let g = Math.hypot(t.quakeOffsetX || 0, t.quakeOffsetY || 0) * 0.45;
      g > this.shakeAmp && (this.shakeAmp = g);
    }
    this.shakeAmp = Math.max(0, this.shakeAmp - e * 0.85);
    let n = this.shakeAmp > 2e-3 ? (Math.random() - 0.5) * this.shakeAmp : 0, s = this.shakeAmp > 2e-3 ? (Math.random() - 0.5) * this.shakeAmp : 0;
    if (this.rideAlongCam && t) {
      let g = t.vehicles.find((u) => u.active && !u.crashed && !u.finished) || t.vehicles[0] || null, y = !g && t.boats?.length ? t.boats[0] : null,
 S = null, p = null;
      if (g) {
        let u = g.dir || 1;
        S = new k(g.x - u * 3.8 + n, g.y + 1.65 + s, 1.55), p = new k(g.x + u * 5.2, g.y + 0.35 + Math.sin(g.angle || 0) * 2.4, 0);
      } else if (y) {
        let u = t.waterLevel ?? t.level?.waterY ?? -2;
        S = new k(y.x + 1.5, u + 2.3, y.z - 4.4), p = new k(y.x, u + 2.6, 0);
      } else if (t.joints?.length) {
        let u = t.joints[0];
        for (let E of t.joints) !E.fixed && E.y > u.y && (u = E);
        S = new k(u.x + 4 + n, u.y + 1.5 + s, 5.4), p = new k(u.x, Math.max(0.8, u.y - 1.2), 0);
      }
      if (S && p) {
        let u = Math.min(1, e * 7.5);
        this.camera.position.lerp(S, u), this.lookAtTarget.lerp(p, u), this.camera.lookAt(this.lookAtTarget), this.camera.updateMatrixWorld();
        return;
      }
    }
    let r = t && !this.rideAlongCam && Math.abs(this.targetYaw) < 0.02 ? 1 : 0;
    this.simCamBlend += (r - (this.simCamBlend || 0)) * Math.min(1, e * 3.6);
    let o = this.orbitYaw - 0.14 * (this.simCamBlend || 0), a = this.orbitPitch + 0.045 * (this.simCamBlend || 0), c = this.baseDist / Math.max(0.35,
 Math.min(2.6, this.zoom)), l = Math.cos(a), h = Math.sin(a), d = Math.sin(o), m = Math.cos(o);
    this.camera.position.set(this.panX + c * l * d + n, this.panY + c * h + s, c * l * m), this.lookAtTarget.set(this.panX + n * 0.5, this.panY + s * 0.5,
 0), this.camera.lookAt(this.lookAtTarget), this.camera.updateMatrixWorld();
  }
  screenToWorld(t, e) {
    if (!this.webglOk) {
      let c = Math.min(this.width / 18, this.height / 12) * this.zoom;
      return { x: this.panX + (t - this.width * 0.5) / c, y: this.panY - (e - this.height * 0.5) / c };
    }
    let n = t / this.width * 2 - 1, s = -(e / this.height) * 2 + 1, r = this.camera.position.clone(), o = new k(n, s, 0.5).unproject(this.camera).sub(r).normalize();
    if (Math.abs(o.z) < 1e-4) return { x: this.panX, y: this.panY };
    let a = -r.z / o.z;
    return { x: r.x + o.x * a, y: r.y + o.y * a };
  }
  worldToScreen(t, e, n = 0) {
    if (!this.webglOk) {
      let s = Math.min(this.width / 18, this.height / 12) * this.zoom;
      return { x: this.width * 0.5 + (t - this.panX) * s, y: this.height * 0.5 - (e - this.panY) * s, visible: true };
    }
    return ya.set(t, e, n).project(this.camera), { x: (ya.x * 0.5 + 0.5) * this.width, y: (-ya.y * 0.5 + 0.5) * this.height, visible: ya.z < 1 };
  }
  _clearGroup(t) {
    for (; t.children.length > 0; ) {
      let e = t.children.pop();
      t.remove(e);
    }
  }
  _buildMountainRange(t, e, n, s, r, o, a, c, l = false) {
    let h = new Ge(e, n, s, r);
    h.rotateX(-Math.PI / 2);
    let d = h.attributes.position, m = new Float32Array(d.count * 3), g = (p, u) => {
      let E = (u + n * 0.5) / n, v = Math.sin(Math.max(0, Math.min(1, Math.pow(1 - E, 0.78))) * Math.PI), M = l ? 0.42 + 0.58 * Math.min(1, Math.abs(p) / 11) : 0.64 + 0.36 * Math.min(1,
 Math.abs(p) / 15), C = l ? 0.095 : 0.068, I = va(p * C + c, u * (C * 1.15) + c * 1.7, 4), f = Rn(p * 0.24 + 9.1, u * 0.24 + 3.4) * (l ? 0.55 : 0.95);
      return (l ? -3.4 : -3.2) + (I * a * M + f) * Math.max(0.04, v);
    };
    for (let p = 0; p < d.count; p++) {
      let u = d.getX(p), E = d.getZ(p), v = g(u, E);
      d.setY(p, v);
    }
    h.computeVertexNormals();
    let y = h.attributes.normal;
    for (let p = 0; p < d.count; p++) {
      let u = d.getX(p), E = d.getZ(p), v = d.getY(p), M = Math.max(0, Math.min(1, y.getY(p))), C = y.getX(p), I = 1 - M, f = Rn(u * 0.35 + 2.2,
 E * 0.35 + 6.4), B = t.mountainBase[0] * (0.86 + f * 0.28), A = t.mountainBase[1] * (0.86 + f * 0.28), w = t.mountainBase[2] * (0.86 + f * 0.28);
      if (!l) {
        let _ = Math.max(0, Math.min(1, (v - 0.8) / 3.8 + I * 1.35)), x = 0.78 + Math.max(0, C) * 0.28;
        B += (t.mountainRock[0] * x - B) * _, A += (t.mountainRock[1] * x - A) * _, w += (t.mountainRock[2] * x - w) * _;
        let P = Math.max(0, 1 - I * 2.1), b = Math.max(0, Math.min(1, (v - t.snowLine + f * 1.1) / 1.85 * P));
        B += (t.mountainSnow[0] - B) * b, A += (t.mountainSnow[1] - A) * b, w += (t.mountainSnow[2] - w) * b;
      }
      m[p * 3] = Math.min(1, B), m[p * 3 + 1] = Math.min(1, A), m[p * 3 + 2] = Math.min(1, w);
    }
    h.setAttribute("color", new Ee(m, 3));
    let S = new nt(h, new kt({ vertexColors: true, roughness: 0.86, metalness: 0.04 }));
    return S.position.set(0, 0, o), S.receiveShadow = false, S;
  }
  _buildChasmCliffWall(t, e, n, s, r, o, a) {
    let c = Math.max(1.5, n - s - 0.22), l = new Ge(r, c, 18, 12);
    l.rotateY(o > 0 ? Math.PI / 2 : -Math.PI / 2);
    let h = l.attributes.position, d = new Float32Array(h.count * 3), m = new Nt(t.cliffRock), g = new Nt(t.groundTop);
    for (let S = 0; S < h.count; S++) {
      let p = h.getX(S), u = h.getY(S), E = h.getZ(S), v = (u + c * 0.5) / c, M = Math.sin(Math.pow(v, 0.7) * Math.PI), C = va(E * 0.42 + a,
 u * 0.55 + a * 1.9, 3), I = Math.sin(u * 2.4 + Rn(E * 0.8, u * 0.8) * 2) * 0.14, f = (C * 0.68 + I) * M * o;
      h.setXYZ(S, p + f, u, E);
      let B = v < 0.25 ? 0.62 + v * 1.4 : 1, A = v > 0.72 ? (v - 0.72) * 1.6 * Rn(E * 1.3, a) : 0, w = m.clone().multiplyScalar((0.76 + C * 0.42) * B).lerp(g,
 Math.min(0.65, A));
      d[S * 3] = w.r, d[S * 3 + 1] = w.g, d[S * 3 + 2] = w.b;
    }
    l.setAttribute("color", new Ee(d, 3)), l.computeVertexNormals();
    let y = new nt(l, new kt({ vertexColors: true, map: this.textures.cliff, bumpMap: this.textures.stoneBump, bumpScale: 0.045, roughness: 0.88 }));
    return y.position.set(e - o * 0.06, s + c * 0.5, 0), y.castShadow = true, y.receiveShadow = true, y;
  }
  _buildOrganicTree(t, e, n) {
    let s = new me(), r = new kt({ color: 5649692, map: this.textures.wood, roughness: 0.88 });
    if (e === "snow" || t === ar.alpine || n % 3 === 0) {
      let g = 1.05 + n % 3 * 0.24, y = new nt(new un(0.06, 0.16, g, 10), r);
      y.position.y = g * 0.5, y.castShadow = true, s.add(y);
      let S = e === "snow" ? 2315079 : t.treeFoliage[0], p = e === "snow" ? 3042139 : t.treeFoliage[1 % t.treeFoliage.length], u = e === "snow" ? 3898731 : t.treeFoliage[2 % t.treeFoliage.length],
 E = [[g + 0.15, 0.74, 0.72, S], [g + 0.58, 0.58, 0.66, p], [g + 0.98, 0.43, 0.6, u], [g + 1.32, 0.28, 0.5, u]];
      for (let v = 0; v < E.length; v++) {
        let [M, C, I, f] = E[v], B = new nt(this.pineTierGeo, new kt({ color: f, roughness: 0.8 }));
        B.position.y = M, B.scale.set(C, I, C), B.rotation.y = n * 0.9 + v * 0.7, B.castShadow = !this.isSoftwareGl || v === 0, B.receiveShadow = !this.isSoftwareGl,
 s.add(B);
      }
      if (e === "snow") {
        let v = new nt(this.pineTierGeo, new kt({ color: 16317180, roughness: 0.62 }));
        v.position.y = g + 1.38, v.scale.set(0.26, 0.34, 0.26), s.add(v);
      }
      return s;
    }
    let a = 0.88 + n % 3 * 0.2, c = new nt(new un(0.08, 0.18, a, 10), r);
    c.position.y = a * 0.5, c.rotation.z = (n % 3 - 1) * 0.05, c.castShadow = true, s.add(c);
    for (let g of [-1, 1]) {
      let y = new nt(new un(0.035, 0.065, 0.48, 8), r);
      y.position.set(g * 0.16, a * 0.82, g * 0.05), y.rotation.z = -g * 0.62, s.add(y);
    }
    let l = new kt({ color: t.treeFoliage[0], roughness: 0.8 }), h = new kt({ color: t.treeFoliage[1 % t.treeFoliage.length], roughness: 0.76 }),
 d = new kt({ color: t.treeFoliage[2 % t.treeFoliage.length], roughness: 0.72 }), m = [[-0.3, a + 0.24, 0.16, 0.46, 0.42, 0.45, l], [0.32, a + 0.26,
 -0.14, 0.48, 0.44, 0.46, l], [0, a + 0.46, 0, 0.64, 0.58, 0.62, h], [-0.18, a + 0.64, -0.12, 0.46, 0.45, 0.46, h], [0.18, a + 0.7, 0.14, 0.45,
 0.44, 0.45, d], [0.04, a + 0.92, 0.03, 0.44, 0.42, 0.44, d]];
    for (let g = 0; g < m.length; g++) {
      let [y, S, p, u, E, v, M] = m[g], C = new nt(this.foliageGeo, M);
      C.position.set(y, S, p), C.scale.set(u, E, v), C.rotation.y = n * 1.1, C.castShadow = !this.isSoftwareGl || g === 2, C.receiveShadow = !this.isSoftwareGl,
 s.add(C);
    }
    return s;
  }
  _rebuildEnvironment(t) {
    if (!this.webglOk || !t) return;
    let e = ar[t.biome] || ar.meadow, n = zg[this.lightingMood] || null, s = n?.skyTop || e.skyTop, r = n?.skyMid || e.skyMid, o = n?.skyBot || e.skyBot,
 a = n?.fog || e.fog;
    this.scene.background = new Nt(o), this.scene.fog = new Rs(a, this.lightingMood === "dawn" ? 68e-4 : 32e-4), this.sunLight.color.setHex(n?.sun ?? e.sun),
 this.sunLight.intensity = n?.sunInt ?? e.sunInt, n?.sunPos ? this.sunLight.position.set(n.sunPos[0], n.sunPos[1], n.sunPos[2]) : this.sunLight.position.set(15,
 25, 17), this.hemiLight.color.setHex(n?.hemiSky ?? e.hemiSky), this.hemiLight.groundColor.setHex(n?.hemiGround ?? e.hemiGround), this.renderer.toneMappingExposure = n?.exposure ?? 1.06,
 this.windowGlowMat.emissiveIntensity = n?.windowGlow ?? 1.55, this.bloomPass && (this.bloomPass.strength = n?.bloom ?? 0.22), this._clearGroup(this.envGroup),
 this.clouds = [], this.trees = [], this.waterMesh = null, this.foamMeshes = [];
    let c = new Ge(185, 60), l = document.createElement("canvas");
    l.width = 8, l.height = 256;
    let h = l.getContext("2d"), d = h.createLinearGradient(0, 0, 0, 256);
    d.addColorStop(0, s), d.addColorStop(0.5, r), d.addColorStop(1, o), h.fillStyle = d, h.fillRect(0, 0, 8, 256);
    let m = new ri(l);
    m.colorSpace = Se;
    let g = new nt(c, new fe({ map: m, fog: false, depthWrite: false }));
    if (g.position.set(0, 10, -49), this.envGroup.add(g), this.lightingMood === "night") {
      let O = new Float32Array(780);
      for (let U = 0; U < 260; U++) O[U * 3] = (_e(U, 1) - 0.5) * 145, O[U * 3 + 1] = 2 + _e(U, 2) * 28, O[U * 3 + 2] = -47;
      let D = new be();
      D.setAttribute("position", new Ee(O, 3)), this.envGroup.add(new Cs(D, new zi({ color: 16710083, size: 2.2, sizeAttenuation: false, fog: false })));
    }
    let y = this.lightingMood === "night" ? 14742270 : this.lightingMood === "sunset" ? 16628340 : 16776171, S = new nt(new Hi(this.lightingMood === "sunset" ? 3.2 : 2.2,
 40), new fe({ color: y, fog: false }));
    S.position.set(this.lightingMood === "dawn" || this.lightingMood === "night" ? -14.5 : 14.5, this.lightingMood === "sunset" ? 8.2 : 13.8,
 -46), this.envGroup.add(S);
    let p = new nt(new Hi(this.lightingMood === "sunset" ? 7.8 : 5.4, 40), new fe({ color: y, transparent: true, opacity: 0.16, fog: false }));
    p.position.copy(S.position), p.position.z = -46.3, this.envGroup.add(p);
    let u = (Number(t.id) || 3) * 1.7, E = this.isSoftwareGl ? 0.5 : 1, v = this._buildMountainRange(e, 96, 14, Math.round(96 * E), Math.round(18 * E),
 -11.8, 5.4, u + 0.4, true), M = this._buildMountainRange(e, 128, 22, Math.round(124 * E), Math.round(28 * E), -21, 11.4, u + 2.1, false), C = this._buildMountainRange(e,
 168, 26, Math.round(116 * E), Math.round(24 * E), -35.5, 18.8, u + 6.3, false);
    if (this.envGroup.add(v, M, C), t.biome !== "canyon") {
      let O = new kt({ color: e.treeFoliage[0], roughness: 0.88 });
      for (let D = -11; D <= 11; D++) {
        if (Math.abs(D) <= 2) continue;
        let U = D * 2.2 + (_e(D + 20, 4) - 0.5) * 0.9, X = -9.6 - _e(D + 20, 8) * 2.8, Q = new nt(this.pineTierGeo, O), st = 0.55 + _e(D + 20,
 12) * 0.35;
        Q.scale.set(st * 0.75, st * 1.45, st * 0.75), Q.position.set(U, -1.15, X), this.envGroup.add(Q);
      }
    }
    if ((t.groundBlocks || []).some((O) => O.style === "city")) {
      let O = new kt({ color: 3359061, map: this.textures.concrete, roughness: 0.52, metalness: 0.35 });
      for (let D = -7; D <= 7; D++) {
        if (Math.abs(D) <= 1) continue;
        let U = 5.5 + Math.abs(D * 13) % 6 * 1.5, X = 1.9 + Math.abs(D) % 2 * 0.5, Q = new nt(this.roundBox, O);
        Q.scale.set(X, U, 2.1);
        let st = -11.5 - Math.abs(D) % 3 * 2.4;
        Q.position.set(D * 3.1, U * 0.5 - 1.2, st), this.envGroup.add(Q);
        for (let Mt = 1; Mt < U - 1.2; Mt += 1.15) {
          let bt = new nt(this.unitBox, this.windowGlowMat);
          bt.scale.set(X * 0.68, 0.28, 0.06), bt.position.set(D * 3.1, Mt - 0.6, st + 1.06), this.envGroup.add(bt);
        }
      }
    }
    let I = this.lightingMood === "sunset" ? 16772565 : this.lightingMood === "night" ? 3359061 : 16777215, f = new kt({ color: I, roughness: 0.88,
 metalness: 0 });
    for (let O = 0; O < 7; O++) {
      let D = new me(), U = [[-1.1, -0.08, 0.1, 1.1, 0.68, 0.9], [0, 0.22, 0, 1.5, 0.92, 1.15], [1.15, -0.05, -0.1, 1.15, 0.72, 0.95], [0.4,
 0.12, 0.35, 0.95, 0.65, 0.85]];
      for (let [X, Q, st, Mt, bt, Tt] of U) {
        let Rt = new nt(this.unitSphere, f);
        Rt.position.set(X, Q, st), Rt.scale.set(Mt, bt, Tt), D.add(Rt);
      }
      D.position.set(-24 + O * 8.2, 10.5 + O % 3 * 1.5, -16 - O % 2 * 5), this.envGroup.add(D), this.clouds.push(D);
    }
    let B = new kt({ color: 3359061, map: this.textures.concrete, bumpMap: this.textures.concreteBump, bumpScale: 0.025, roughness: 0.78 }),
 A = new fe({ color: 16436245 }), w = new kt({ color: 13358561, roughness: 0.38, metalness: 0.72 }), _ = new kt({ color: e.cliffRock, map: this.textures.cliff,
 bumpMap: this.textures.stoneBump, bumpScale: 0.04, roughness: 0.88 }), x = new kt({ color: 10727874, map: this.textures.stone, bumpMap: this.textures.stoneBump,
 bumpScale: 0.055, roughness: 0.74 }), P = new kt({ color: e.treeFoliage[1 % e.treeFoliage.length], roughness: 0.82 }), b = [new fe({ color: 16707722 }),
 new fe({ color: 16502760 }), new fe({ color: 16777215 })], F = t.groundBlocks || [];
    for (let O = 0; O < F.length; O++) {
      let D = F[O], U = D.x2 - D.x1, X = 9.4, Q = D.style === "snow" ? 15857145 : D.style === "quay" ? 9741240 : D.style === "city" ? 6583435 : D.style === "rock" ? e.groundSide : e.groundTop,
 st = new oi();
      st.moveTo(D.x1 + 0.12, D.yBot), st.lineTo(D.x2 - 0.12, D.yBot), st.lineTo(D.x2 - 0.12, D.yTop2 - 0.18), st.lineTo(D.x1 + 0.12, D.yTop1 - 0.18),
 st.closePath();
      let Mt = new Wi(st, { depth: X, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.14, bevelSegments: this.isSoftwareGl ? 2 : 4 });
      Mt.translate(0, 0, -X * 0.5);
      let bt = new kt({ color: e.groundSide, map: this.textures.cliff, bumpMap: this.isSoftwareGl ? null : this.textures.stoneBump, bumpScale: 0.055,
 roughness: 0.86 }), Tt = new nt(Mt, bt);
      Tt.receiveShadow = !this.isSoftwareGl, Tt.castShadow = !this.isSoftwareGl, this.envGroup.add(Tt);
      let Rt = D.x2 < 0.1 && D.x2 > t.bounds.minX + 0.5, $ = D.x1 > -0.1 && D.x1 < t.bounds.maxX - 0.5;
      for (let ot of [Rt ? D.x2 : null, $ ? D.x1 : null]) {
        if (ot === null) continue;
        let wt = ot === D.x2 ? D.yTop2 : D.yTop1, Ht = ot < 0 ? 1 : -1, N = this._buildChasmCliffWall(e, ot, wt, D.yBot, X + 0.3, Ht, O * 5.7 + (ot < 0 ? 1.3 : 4.1));
        if (this.envGroup.add(N), D.roadTop) {
          let J = Math.max(1.8, wt - (t.waterY ?? D.yBot) + 0.5), j = new nt(this.stoneBlockGeo, x);
          j.scale.set(0.92, J, 2.66), j.position.set(ot - Ht * 0.18, wt - J * 0.5 - 0.14, 0), j.castShadow = true, j.receiveShadow = true;
          let tt = new nt(this.stoneBlockGeo, x);
          tt.scale.set(1.14, 0.3, 2.82), tt.position.set(ot - Ht * 0.1, wt - 0.14, 0), tt.castShadow = true, tt.receiveShadow = true;
          let q = new nt(this.stoneBlockGeo, x);
          q.scale.set(1.28, 0.48, 2.92), q.position.set(ot - Ht * 0.05, (t.waterY ?? wt - 2) + 0.1, 0), q.receiveShadow = true, this.envGroup.add(j,
 tt, q);
          let gt = ot - Ht * 0.92, at = new nt(this.unitCyl, this.jointMat);
          at.scale.set(0.05, 1.55, 0.05), at.position.set(gt, wt + 0.78, -1.28);
          let mt = new nt(this.unitSphere, this.windowGlowMat);
          mt.scale.setScalar(0.16), mt.position.set(gt, wt + 1.58, -1.28), this.envGroup.add(at, mt);
        }
        for (let J = 0; J < 5; J++) {
          let j = new nt(this.rockGeo, _), tt = 0.28 + J % 3 * 0.12;
          j.scale.set(tt * 1.25, tt * 0.72, tt * 1.1);
          let q = t.waterY ?? D.yBot + 1.2;
          j.position.set(ot + Ht * (0.14 + J % 2 * 0.16), q + 0.04 + J % 2 * 0.1, -3 + J * 1.45), j.rotation.set(J * 0.7, J * 1.3, J * 0.4),
 j.castShadow = !this.isSoftwareGl, this.envGroup.add(j);
        }
      }
      for (let ot = D.x1 + 1.4; ot < D.x2 - 1.2; ot += 2.9) {
        let wt = (ot - D.x1) / Math.max(0.1, U), Ht = D.yTop1 + (D.yTop2 - D.yTop1) * wt, N = new nt(this.rockGeo, _), J = 0.48 + _e(ot, O) * 0.36;
        N.scale.set(J * 1.3, J * 0.85, J * 0.75), N.position.set(ot, Ht - 0.95 - _e(ot, 9) * 1.1, X * 0.5 + 0.02), N.rotation.set(0.3, ot, 0.2),
 this.envGroup.add(N);
      }
      let et = Math.hypot(U, D.yTop2 - D.yTop1), lt = Math.atan2(D.yTop2 - D.yTop1, U), ct = new nt(this.roundBox, new kt({ color: Q, map: D.style === "quay" || D.style === "city" ? this.textures.stone : this.textures.turf,
 roughness: 0.78 }));
      if (ct.scale.set(et + 0.38, 0.36, X + 0.46), ct.position.set((D.x1 + D.x2) * 0.5, (D.yTop1 + D.yTop2) * 0.5 - 0.02, 0), ct.rotation.z = lt,
 ct.receiveShadow = true, this.envGroup.add(ct), D.roadTop && Math.abs(D.yTop1 - D.yTop2) < 0.05) {
        let ot = new nt(this.roundBox, B);
        ot.scale.set(U + 0.1, 0.13, 2.48), ot.position.set((D.x1 + D.x2) * 0.5, D.yTop1 + 0.11, 0), ot.receiveShadow = true, this.envGroup.add(ot);
        for (let wt of [-1.22, 1.22]) {
          let Ht = new nt(this.unitBox, w);
          Ht.scale.set(U - 0.3, 0.12, 0.06), Ht.position.set((D.x1 + D.x2) * 0.5, D.yTop1 + 0.34, wt), this.envGroup.add(Ht);
          for (let N = D.x1 + 0.7; N < D.x2 - 0.5; N += 1.6) {
            let J = new nt(this.unitBox, this.jointMat);
            J.scale.set(0.07, 0.32, 0.07), J.position.set(N, D.yTop1 + 0.24, wt), this.envGroup.add(J);
          }
        }
        for (let wt = D.x1 + 0.8; wt < D.x2 - 0.6; wt += 1.4) {
          let Ht = new nt(this.unitBox, A);
          Ht.scale.set(0.62, 0.04, 0.1), Ht.position.set(wt, D.yTop1 + 0.165, 0), this.envGroup.add(Ht);
        }
      }
      if (U >= 3.5 && D.style !== "city") {
        let ot = O * 11 + 1;
        for (let wt = D.x1 + 1.1; wt < D.x2 - 1.1; wt += 2.15) {
          let Ht = (wt - D.x1) / U, N = D.yTop1 + (D.yTop2 - D.yTop1) * Ht, J = this._buildOrganicTree(e, D.style, ot++), j = -2.75 - ot % 3 * 0.85,
 tt = 0.9 + ot % 4 * 0.12;
          if (J.position.set(wt, N + 0.08, j), J.scale.setScalar(tt), this.envGroup.add(J), this.trees.push(J), ot % 2 === 0) {
            let q = new nt(this.rockGeo, _);
            q.scale.set(0.32, 0.22, 0.3), q.position.set(wt + 0.65, N + 0.14, j + 0.55), q.castShadow = true, this.envGroup.add(q);
          } else if (D.style !== "snow" && D.style !== "quay") {
            let q = new nt(this.foliageGeo, P);
            q.scale.set(0.34, 0.24, 0.32), q.position.set(wt - 0.55, N + 0.18, j + 0.72), q.castShadow = true, this.envGroup.add(q);
          }
          if (!D.roadTop && D.style !== "snow" && D.style !== "quay" && D.style !== "rock") for (let q = 0; q < 3; q++) {
            let gt = wt + (_e(ot, q + 1) - 0.5) * 1.9, at = (q === 0 ? 1 : -1) * (1.55 + _e(ot, q + 8) * 2.3), mt = new nt(this.flowerGeo, b[(ot + q) % b.length]);
            mt.position.set(gt, N + 0.19, at), this.envGroup.add(mt);
          }
        }
      }
    }
    if (t.waterY !== null && t.waterY !== void 0) {
      let O = new Ge(68, 34, this.isSoftwareGl ? 16 : 38, this.isSoftwareGl ? 8 : 18);
      O.rotateX(-Math.PI / 2);
      let D = this.isSoftwareGl ? new kt({ color: e.water, map: this.textures.water, roughness: 0.14, metalness: 0.18, transparent: true, opacity: 0.86 }) : new zn({
 color: e.water, map: this.textures.water, bumpMap: this.textures.waterBump, bumpScale: 0.06, roughness: 0.08, metalness: 0.14, clearcoat: 0.9,
 clearcoatRoughness: 0.1, transparent: true, opacity: 0.85 });
      this.waterMesh = new nt(O, D), this.waterMesh.position.set(0, t.waterY, 0), this.waterMesh.receiveShadow = !this.isSoftwareGl, this.envGroup.add(this.waterMesh);
      let U = new fe({ color: 14742270, transparent: true, opacity: 0.46 });
      for (let Q of F) {
        let st = Q.x2 < 0 && Q.x2 > t.bounds.minX + 0.5 ? { x: Q.x2, dir: 1 } : null, Mt = Q.x1 > 0 && Q.x1 < t.bounds.maxX - 0.5 ? { x: Q.x1,
 dir: -1 } : null;
        for (let bt of [st, Mt]) {
          if (!bt) continue;
          let Tt = new Ge(0.55, 9.6, 3, 22);
          Tt.rotateX(-Math.PI / 2);
          let Rt = Tt.attributes.position;
          for (let et = 0; et < Rt.count; et++) {
            let lt = Rt.getX(et), ct = Rt.getZ(et), ot = Math.sin(ct * 1.45 + bt.x) * 0.16 + Math.cos(ct * 2.9) * 0.08, wt = 0.65 + 0.45 * Math.sin(ct * 1.9 + 1.1);
            Rt.setX(et, lt * wt + ot * bt.dir);
          }
          let $ = new nt(Tt, U);
          $.position.set(bt.x + bt.dir * 0.24, t.waterY + 0.035, 0), this.envGroup.add($), this.foamMeshes.push($);
        }
      }
      let X = new nt(new Ge(68, 34), new kt({ color: 2507090, map: this.textures.cliff, roughness: 0.94 }));
      X.rotation.x = -Math.PI / 2, X.position.set(0, t.waterY - 1.85, 0), this.envGroup.add(X);
    }
  }
  _ensurePoolItem(t, e, n, s) {
    for (; t.length <= s; ) {
      let r = n();
      e.add(r.root), t.push(r);
    }
    return t[s].root.visible = true, t[s];
  }
  _hideUnusedPool(t, e) {
    for (let n = e; n < t.length; n++) t[n].root.visible = false;
  }
  _createMemberVisual() {
    let t = new me(), e = new kt({ color: 13208139, roughness: 0.52, metalness: 0.25 }), n = new kt({ color: 14870768, roughness: 0.34, metalness: 0.58 }),
 s = new nt(this.roundBox, e), r = new nt(this.roundBox, e), o = new nt(this.unitBox, n), a = new nt(this.unitBox, n), c = new nt(this.unitBox,
 n), l = new nt(this.unitBox, n), h = new nt(this.roundBox, e), d = new nt(this.roundBox, n), m = new nt(this.roundBox, n), g = new nt(this.unitBox,
 n), y = new nt(this.unitBox, n), S = new nt(this.unitCyl, this.chromeMat), p = new nt(this.unitCyl, this.chromeMat), u = new nt(this.roundBox,
 this.counterweightMat), E = new nt(this.roundBox, this.detonatorMat);
    for (let v of [s, r, o, a, c, l, h, d, m, g, y, S, p, u, E]) v.castShadow = true, v.receiveShadow = true;
    return t.add(s, r, o, a, c, l, h, d, m, g, y, S, p, u, E), { root: t, mat: e, accMat: n, frontBeam: s, backBeam: r, flangeFF: o, flangeFB: a,
 diagTie1: c, diagTie2: l, slab: h, railF: d, railB: m, postF: g, postB: y, pistonRodF: S, pistonRodB: p, gadgetMesh: u, chargeMesh: E, lastTexMat: "" };
  }
  _createRoomVisual() {
    let t = new me(), e = new kt({ color: 15720649, map: this.textures.concrete, bumpMap: this.textures.concreteBump, bumpScale: 0.018, roughness: 0.78 }),
 n = new kt({ color: 6044190, map: this.textures.wood, roughness: 0.72 }), s = new kt({ color: 7897743, map: this.textures.stone, bumpMap: this.textures.stoneBump,
 bumpScale: 0.04, roughness: 0.82 }), r = new nt(this.roundBox, e), o = new nt(this.stoneBlockGeo, s);
    r.castShadow = true, r.receiveShadow = true, o.castShadow = true, o.receiveShadow = true;
    let a = [];
    for (let A = 0; A < 4; A++) {
      let w = new nt(this.unitBox, n);
      w.castShadow = true, t.add(w), a.push(w);
    }
    let c = new nt(this.roundBox, n), l = new nt(this.roundBox, n), h = new nt(this.unitBox, this.windowGlowMat), d = new nt(this.unitBox, this.windowGlowMat),
 m = new nt(this.unitBox, n), g = new nt(this.unitBox, n), y = new nt(this.unitBox, n), S = new nt(this.unitBox, n), p = new nt(this.unitBox,
 n), u = new nt(this.unitBox, n), E = new nt(this.roundBox, n), v = new nt(this.stoneBlockGeo, s), M = new nt(this.unitSphere, this.windowGlowMat),
 C = new nt(this.roundBox, new kt({ color: 10370860, map: this.textures.stone, bumpMap: this.textures.stoneBump, bumpScale: 0.03, roughness: 0.82 })),
 I = new nt(new kn(1, 1, 4), this.shingleMat);
    I.rotation.y = Math.PI / 4, I.castShadow = true, I.visible = false;
    let f = new nt(new kn(0.55, 3.2, 16, 1, true), new fe({ color: 16707722, transparent: true, opacity: 0.26, side: Ne }));
    f.rotation.z = Math.PI / 2, f.position.set(1.5, 0.25, 0);
    let B = new Ys(16757836, 1.35, 5.8, 1.8);
    return B.position.set(0, 0.1, 1.15), t.add(r, o, c, l, h, d, m, g, y, S, p, u, E, v, M, C, I, f, B), { root: t, wallMat: e, body: r, plinth: o,
 cornerPosts: a, winFrameL: c, winFrameR: l, winFL: h, winFR: d, mullionLV: m, mullionLH: g, mullionRV: y, mullionRH: S, sillL: p, sillR: u,
 door: E, doorStep: v, porchLight: M, chimney: C, roofCap: I, beaconCone: f, roomLight: B };
  }
  _createVehicleVisual() {
    let t = new me(), e = new zn({ color: 15680580, roughness: 0.18, metalness: 0.35, clearcoat: 0.88, clearcoatRoughness: 0.12 }), n = new zn({
 color: 1976635, roughness: 0.08, metalness: 0.35, clearcoat: 0.95 }), s = new kt({ color: 16638023, roughness: 0.42, metalness: 0.25 }), r = new kt({
 color: 1581359, roughness: 0.86 }), o = new fe({ color: 16726843 }), a = new fe({ color: 16710083 }), c = new nt(this.carBodyGeo, e), l = new nt(this.vanBodyGeo,
 e), h = new nt(this.truckCabGeo, e), d = new nt(this.roundBox, this.jointMat), m = new nt(this.roundBox, s), g = new nt(this.roundBox, n), y = new nt(this.roundBox,
 n), S = new nt(this.roundBox, this.chromeMat), p = new nt(this.roundBox, this.chromeMat), u = [], E = new kt({ color: 10248756, map: this.textures.wood,
 roughness: 0.78 });
    for (let f = 0; f < 3; f++) {
      let B = new nt(this.unitCyl, E);
      B.rotation.z = Math.PI / 2, B.castShadow = true, t.add(B), u.push(B);
    }
    let v = new nt(new kn(0.72, 3.8, 16, 1, true), this.headlightConeMat);
    v.rotation.z = Math.PI / 2;
    let M = new nt(this.roundBox, a), C = new nt(this.roundBox, o);
    for (let f of [c, l, h, d, m]) f.castShadow = true, f.receiveShadow = true;
    let I = [];
    for (let f = 0; f < 4; f++) {
      let B = new me(), A = new nt(this.unitCyl, r);
      A.rotation.x = Math.PI / 2, A.castShadow = true;
      let w = new nt(this.octCyl, this.chromeMat);
      w.rotation.x = Math.PI / 2, w.scale.set(0.58, 1.06, 0.58);
      let _ = new nt(this.unitBox, this.jointMat);
      _.scale.set(0.72, 0.16, 1.12), B.add(A, w, _), t.add(B), I.push(B);
    }
    return t.add(c, l, h, d, m, g, y, S, p, v, M, C), { root: t, bodyMat: e, trimMat: s, carShell: c, vanShell: l, truckCab: h, flatBed: d, cargo: m,
 logs: u, windshield: g, sideGlass: y, bumperF: S, bumperR: p, headBeam: v, headLamp: M, tailLamp: C, wheels: I };
  }
  _createBoatVisual() {
    let t = new me(), e = new nt(this.boatHullGeo, new kt({ color: 8142621, map: this.textures.wood, roughness: 0.62 })), n = new nt(this.roundBox,
 new kt({ color: 16317180, roughness: 0.55 })), s = new nt(this.unitCyl, new kt({ color: 14262374, roughness: 0.68 })), r = new Ge(1, 1, 8, 8),
 o = r.attributes.position;
    for (let d = 0; d < o.count; d++) {
      let m = o.getX(d) + 0.5, g = o.getY(d) + 0.5;
      o.setZ(d, Math.sin(m * Math.PI) * Math.sin(g * Math.PI) * 0.18);
    }
    r.computeVertexNormals();
    let a = new kt({ color: 16776171, roughness: 0.72, side: Ne }), c = new nt(r, a), l = new nt(r, a), h = new nt(this.unitSphere, this.windowGlowMat);
    return e.castShadow = true, n.castShadow = true, c.castShadow = true, l.castShadow = true, t.add(e, n, s, c, l, h), { root: t, hull: e, cabin: n,
 mast: s, sail: c, jib: l, lantern: h };
  }
  spawnFractureBurst(t, e, n, s = false) {
    let r = s === true ? "splash" : s || "break";
    if (r === "break" || r === "detonate" ? (this.shakeAmp = Math.max(this.shakeAmp, r === "detonate" ? 0.24 : 0.14), this.shockwaves.push({
 x: t, y: e, r: 4, maxR: r === "detonate" ? 68 : 48, color: r === "detonate" ? "#fb923c" : "#ef4444", alpha: 0.92 })) : r === "impact" && (this.shakeAmp = Math.max(this.shakeAmp,
 0.1)), !this.webglOk) return;
    let o = r === "splash", a = r === "detonate", c = a ? 22 : o ? 18 : 15, l = a ? 16347926 : o ? 14742270 : new Nt(yi[n]?.color || "#fbbf24").getHex(),
 h = n === "wood" || n === "deck", d = n === "steel" || n === "cable" || n === "carbon";
    for (let m = 0; m < c && this.particles.length < 240; m++) {
      let g = a && m % 2 === 0 ? 16707722 : d && m % 3 === 0 ? 16498468 : l, y = new nt(o ? this.unitSphere : this.roundBox, new fe({ color: g }));
      if (h && !o && !a) y.scale.set(0.06, 0.28, 0.06);
      else {
        let p = a ? 0.15 : o ? 0.13 : 0.12;
        y.scale.set(p, p, p);
      }
      y.position.set(t, e, (Math.random() - 0.5) * 1.6), y.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), this.fxGroup.add(y);
      let S = a ? 1.55 : 1;
      this.particles.push({ mesh: y, vx: (Math.random() - 0.5) * 5.2 * S, vy: (1.6 + Math.random() * 4.2) * S, vz: (Math.random() - 0.5) * 3.4 * S,
 gravity: 9.8, life: 0.75 + Math.random() * 0.55 });
    }
  }
  _spawnSmokePuff(t, e, n = -0.35) {
    if (!this.webglOk || this.particles.length >= 220) return;
    let s = new nt(this.unitSphere, new fe({ color: 15857145, transparent: true, opacity: 0.42 }));
    s.scale.setScalar(0.16), s.position.set(t, e, n), this.fxGroup.add(s), this.particles.push({ mesh: s, vx: 0.32 + Math.random() * 0.25, vy: 0.72 + Math.random() * 0.28,
 vz: (Math.random() - 0.5) * 0.2, gravity: -0.2, grow: 0.26, life: 1.55 });
  }
  render(t, e = 1 / 60) {
    let { level: n, blueprint: s, sim: r, timeNow: o } = t, a = Math.min(1, e * 10);
    this.panX += (this.targetPanX - this.panX) * a, this.panY += (this.targetPanY - this.panY) * a, this.zoom += (this.targetZoom - this.zoom) * a,
 this.orbitYaw += (this.targetYaw - this.orbitYaw) * a, this.orbitPitch += (this.targetPitch - this.orbitPitch) * a, this.webglOk && n && (this._updateCameraTransform(r,
 e), this._render3DScene(n, s, r, o, e), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera)), this._renderOverlay2D(t,
 e);
  }
  _render3DScene(t, e, n, s, r) {
    let o = s * 1e-3, a = n ? n.windNow : t.hazards?.wind?.vx || 2;
    for (let _ = 0; _ < this.clouds.length; _++) {
      let x = this.clouds[_];
      x.position.x += (0.24 + a * 0.038) * r, x.position.x > 34 && (x.position.x = -34);
    }
    for (let _ = 0; _ < this.trees.length; _++) this.trees[_].rotation.z = Math.sin(o * 2.1 + _) * (0.018 + Math.abs(a) * 3e-3);
    if (this.textures.water && (this.textures.water.offset.x = o * 0.032 % 1, this.textures.water.offset.y = o * 0.018 % 1), this.textures.waterBump && (this.textures.waterBump.offset.x = o * 0.045 % 1,
 this.textures.waterBump.offset.y = o * 0.028 % 1), this.waterMesh) {
      let _ = n?.waterLevel ?? t.waterY;
      if (_ != null) {
        this.waterMesh.position.y = _;
        for (let x of this.foamMeshes) x.position.y = _ + 0.035, x.scale.x = 0.88 + Math.sin(o * 2.8) * 0.18;
      }
      if (!this.isSoftwareGl) {
        let x = this.waterMesh.geometry.attributes.position, P = t.hazards?.flood ? 0.11 : 0.05;
        for (let b = 0; b < x.count; b++) {
          let F = x.getX(b), O = x.getZ(b);
          x.setY(b, Math.sin(F * 0.65 + o * 2.5) * P + Math.cos(O * 0.85 + o * 1.9) * (P * 0.6));
        }
        x.needsUpdate = true;
      }
    }
    this.smokeTimer += r;
    let c = this.smokeTimer > 0.36;
    c && (this.smokeTimer = 0);
    let l = n ? n.joints : e.joints, h = n ? n.members : e.members, d = new Map(l.map((_) => [_.id, _])), g = String(t.id || "").startsWith("sandbox_") || (t.kind === "house" || t.kind === "tower") && !t.isDemolition,
 y = t.zones && t.zones.length > 0 ? n ? n.zoneStates : Yh(e.joints, e.members, t.zones) : g ? kg(l, h).filter((_) => t.waterY === null || t.waterY === void 0 ? true : (t.groundBlocks || []).some((x) => _.zone.x >= x.x1 - 0.5 && _.zone.x <= x.x2 + 0.5)) : [],
 S = 0;
    for (let _ of h) {
      if (_.broken) continue;
      let x = _.ja || d.get(_.a), P = _.jb || d.get(_.b);
      if (!x || !P) continue;
      let b = this._ensurePoolItem(this.memberPool, this.structGroup, () => this._createMemberVisual(), S++), F = yi[_.mat] || yi.wood, O = _.mat;
      if (b.lastTexMat !== O) {
        b.mat.map = this.textures[_.mat] || this.textures.wood, b.mat.bumpMap = _.mat === "stone" ? this.textures.stoneBump : _.mat === "concrete" ? this.textures.concreteBump : _.mat === "wood" || _.mat === "deck" ? this.textures.woodBump : null,
 b.mat.bumpScale = _.mat === "stone" ? 0.05 : 0.025;
        let ct = _.mat === "steel" || _.mat === "cable" || _.mat === "hydraulic" || _.mat === "carbon";
        b.mat.roughness = ct ? 0.28 : 0.7, b.mat.metalness = ct ? 0.68 : 0.06, b.mat.needsUpdate = true, b.lastTexMat = O;
      }
      let D = _.mat === "deck" || _.mat === "concrete", U = _.mat === "stone", X = _.mat === "hydraulic", Q = _.mat === "cable", st = _.mat === "steel" || _.mat === "carbon",
 Mt = qh(_), bt = (x.x + P.x) * 0.5, Tt = (x.y + P.y) * 0.5, Rt = Math.abs(P.x - x.x), $ = Math.abs(P.y - x.y), et = !D && !U && !Q && !X && !_.matDef?.isDamper && Rt > 0.65 && $ > 0.35 && y.some((ct) => bt >= ct.zone.x - ct.zone.w * 0.95 && bt <= ct.zone.x + ct.zone.w * 0.95 && Tt >= ct.zone.y + ct.zone.h * 0.35);
      Vg(b.mat, F.color, n && _.stress || 0, _.mode, !!(n && this.showStress)), b.accMat.color.set(et ? "#b44c32" : F.accent), $l.set(x.x, x.y,
 0), Jl.set(P.x, P.y, 0), ss.subVectors(Jl, $l);
      let lt = ss.length();
      if (lt < 0.05) {
        b.root.visible = false;
        continue;
      }
      if (ss.normalize(), lr.addVectors($l, Jl).multiplyScalar(0.5), n) {
        if (_.mode === "slack") lr.y -= Math.min(0.22, lt * 0.06);
        else if (_.mode === "compression" && (_.stress || 0) > 0.35) {
          let ct = Math.min(0.11, ((_.stress || 0) - 0.35) * 0.14);
          lr.x += -ss.y * ct, lr.y += ss.x * ct;
        }
      }
      if (Zh.setFromUnitVectors(Hg, ss), b.root.position.copy(lr), b.root.quaternion.copy(Zh), b.flangeFF.visible = false, b.flangeFB.visible = false,
 b.diagTie1.visible = false, b.diagTie2.visible = false, b.postF.visible = false, b.postB.visible = false, D) b.slab.visible = true, b.slab.material = b.mat,
 b.slab.scale.set(0.24, lt + 0.1, 2.34), b.slab.position.set(0, 0, 0), b.railF.visible = true, b.railB.visible = true, b.railF.scale.set(0.08,
 lt, 0.08), b.railF.position.set(0.36, 0, 1.1), b.railB.scale.set(0.08, lt, 0.08), b.railB.position.set(0.36, 0, -1.1), b.postF.visible = true,
 b.postB.visible = true, b.postF.scale.set(0.34, 0.09, 0.08), b.postF.position.set(0.2, 0, 1.1), b.postB.scale.set(0.34, 0.09, 0.08), b.postB.position.set(0.2,
 0, -1.1), b.frontBeam.visible = true, b.backBeam.visible = true, b.frontBeam.scale.set(0.16, lt, 0.14), b.frontBeam.position.set(-0.14, 0, 0.88),
 b.backBeam.scale.set(0.16, lt, 0.14), b.backBeam.position.set(-0.14, 0, -0.88), b.pistonRodF.visible = false, b.pistonRodB.visible = false;
      else if (U) b.slab.visible = true, b.slab.material = b.mat, b.slab.scale.set(0.38, lt + 0.08, 1.94), b.slab.position.set(0, 0, 0), b.flangeFF.visible = true,
 b.flangeFF.scale.set(0.44, Math.min(0.38, lt * 0.28), 2.02), b.flangeFF.position.set(0, 0, 0), b.railF.visible = false, b.railB.visible = false,
 b.frontBeam.visible = false, b.backBeam.visible = false, b.pistonRodF.visible = false, b.pistonRodB.visible = false;
      else {
        if (b.railF.visible = false, b.railB.visible = false, et ? (b.slab.visible = true, b.slab.material = this.shingleMat, b.slab.scale.set(0.14,
 lt + 0.22, 2.38), b.slab.position.set(0.1, 0, 0)) : (b.slab.material = b.mat, b.slab.visible = !Q && !X, b.slab.visible && (b.slab.scale.set(0.11,
 0.11, 1.92), b.slab.position.set(0, 0, 0))), !Q && !X && !et && lt >= 1.1) {
          let Ht = Math.hypot(lt * 0.72, 1.88), N = Math.atan2(1.88, lt * 0.72);
          b.diagTie1.visible = true, b.diagTie2.visible = true, b.diagTie1.scale.set(0.065, Ht, 0.065), b.diagTie1.position.set(0, 0, 0), b.diagTie1.rotation.set(N,
 0, 0), b.diagTie2.scale.set(0.065, Ht, 0.065), b.diagTie2.position.set(0, 0, 0), b.diagTie2.rotation.set(-N, 0, 0);
        }
        let ct = Q ? 0.055 : _.mat === "carbon" ? 0.14 : 0.18, ot = X ? lt * 0.58 : lt, wt = X ? -lt * 0.21 : 0;
        b.frontBeam.visible = true, b.backBeam.visible = true, b.frontBeam.scale.set(ct, ot, ct), b.frontBeam.position.set(0, wt, 0.96), b.backBeam.scale.set(ct,
 ot, ct), b.backBeam.position.set(0, wt, -0.96), st && (b.flangeFF.visible = true, b.flangeFB.visible = true, b.flangeFF.scale.set(ct * 1.48,
 ot, 0.06), b.flangeFF.position.set(0, 0, 1.04), b.flangeFB.scale.set(ct * 1.48, ot, 0.06), b.flangeFB.position.set(0, 0, -1.04)), b.pistonRodF.visible = X,
 b.pistonRodB.visible = X, X && (b.pistonRodF.scale.set(0.065, lt * 0.62, 0.065), b.pistonRodF.position.set(0, lt * 0.19, 0.96), b.pistonRodB.scale.set(0.065,
 lt * 0.62, 0.065), b.pistonRodB.position.set(0, lt * 0.19, -0.96));
      }
      if (Mt.kind === "counterweight") {
        b.gadgetMesh.visible = true, b.gadgetMesh.material = this.counterweightMat;
        let ct = Mt.massKg >= 120 ? 0.6 : 0.46;
        b.gadgetMesh.scale.set(ct, ct * 0.85, 1.58), b.gadgetMesh.position.set(-0.26, 0, 0);
      } else Mt.kind === "winch" ? (b.gadgetMesh.visible = true, b.gadgetMesh.material = this.brassMat, b.gadgetMesh.scale.set(0.34, 0.34, 2.06),
 b.gadgetMesh.position.set(0, -lt * 0.38, 0)) : b.gadgetMesh.visible = false;
      if (Mt.kind === "detonator") {
        b.chargeMesh.visible = true;
        let ct = 0.16 + Math.abs(Math.sin(o * 9.5)) * 0.06;
        b.chargeMesh.scale.set(ct, 0.22, ct), b.chargeMesh.position.set(0, 0, 0.99);
      } else b.chargeMesh.visible = false;
    }
    this._hideUnusedPool(this.memberPool, S);
    let p = 0;
    for (let _ of l) {
      let x = this._ensurePoolItem(this.jointPool, this.structGroup, () => {
        let F = new me(), O = new nt(this.octCyl, this.jointMat), D = new nt(this.octCyl, this.jointMat);
        O.rotation.x = Math.PI / 2, D.rotation.x = Math.PI / 2;
        let U = new nt(this.unitCyl, this.brassMat), X = new nt(this.unitCyl, this.brassMat);
        U.rotation.x = Math.PI / 2, X.rotation.x = Math.PI / 2;
        let Q = new nt(this.stoneBlockGeo, this.pedestalMat);
        Q.castShadow = true, Q.receiveShadow = true;
        let st = new nt(this.roundBox, new kt({ color: 14251782, map: this.textures.deck, roughness: 0.62 }));
        return st.castShadow = true, F.add(O, D, U, X, Q, st), { root: F, gussetF: O, gussetB: D, boltF: U, boltB: X, pedestal: Q, crate: st };
      }, p++);
      x.root.position.set(_.x, _.y, 0);
      let P = _.fixed ? this.anchorMat : _.split ? this.splitMat : _.lugId ? this.brassMat : this.jointMat, b = _.fixed ? 0.25 : _.split ? 0.22 : 0.16;
      x.gussetF.material = P, x.gussetB.material = P, x.gussetF.scale.set(b, 0.1, b), x.gussetF.position.set(0, 0, 1.01), x.gussetB.scale.set(b,
 0.1, b), x.gussetB.position.set(0, 0, -1.01), x.boltF.scale.set(b * 0.45, 0.16, b * 0.45), x.boltF.position.set(0, 0, 1.03), x.boltB.scale.set(b * 0.45,
 0.16, b * 0.45), x.boltB.position.set(0, 0, -1.03), x.pedestal.visible = !!_.fixed, _.fixed && (x.pedestal.scale.set(0.68, 0.42, 2.38), x.pedestal.position.set(0,
 -0.18, 0)), x.crate.visible = !!_.lugId, _.lugId && (x.crate.scale.set(1.08, 0.98, 1.32), x.crate.position.set(0, -0.58, 0));
    }
    this._hideUnusedPool(this.jointPool, p);
    let u = 0, E = (_, x, P, b, F, O, D) => {
      let U = this._ensurePoolItem(this.roomPool, this.roomGroup, () => this._createRoomVisual(), u++), X = P * 0.88, Q = b * 0.92;
      U.root.position.set(_, x + Q * 0.5 + 0.08, 0);
      let st = F === "conservatory" || F === "office";
      U.body.material = st ? this.glassMat : U.wallMat, U.wallMat.color.set(D ? 16246992 : F === "lantern" ? 16317180 : F === "loft" ? 15054983 : 15916996),
 U.body.scale.set(X, Q, 1.68), U.plinth.scale.set(X + 0.14, 0.24, 1.78), U.plinth.position.set(0, -Q * 0.5 + 0.08, 0);
      let Mt = [[-X * 0.49, 0.82], [X * 0.49, 0.82], [-X * 0.49, -0.82], [X * 0.49, -0.82]];
      for (let lt = 0; lt < 4; lt++) {
        let ct = U.cornerPosts[lt];
        ct.visible = !st, ct.scale.set(0.11, Q * 0.98, 0.11), ct.position.set(Mt[lt][0], 0, Mt[lt][1]);
      }
      let bt = X * 0.27, Tt = 0.1, Rt = Math.min(0.56, X * 0.24), $ = Math.min(0.58, Q * 0.36);
      U.winFrameL.scale.set(Rt + 0.1, $ + 0.1, 0.1), U.winFrameL.position.set(-bt, Tt, 0.83), U.winFrameR.scale.set(Rt + 0.1, $ + 0.1, 0.1),
 U.winFrameR.position.set(bt, Tt, 0.83), U.winFL.scale.set(Rt, $, 0.12), U.winFL.position.set(-bt, Tt, 0.84), U.winFR.scale.set(Rt, $, 0.12),
 U.winFR.position.set(bt, Tt, 0.84), U.mullionLV.scale.set(0.04, $, 0.14), U.mullionLV.position.set(-bt, Tt, 0.85), U.mullionLH.scale.set(Rt,
 0.04, 0.14), U.mullionLH.position.set(-bt, Tt, 0.85), U.mullionRV.scale.set(0.04, $, 0.14), U.mullionRV.position.set(bt, Tt, 0.85), U.mullionRH.scale.set(Rt,
 0.04, 0.14), U.mullionRH.position.set(bt, Tt, 0.85), U.sillL.scale.set(Rt + 0.16, 0.07, 0.18), U.sillL.position.set(-bt, Tt - $ * 0.5 - 0.04,
 0.88), U.sillR.scale.set(Rt + 0.16, 0.07, 0.18), U.sillR.position.set(bt, Tt - $ * 0.5 - 0.04, 0.88);
      let et = F === "hearth" || D;
      U.door.visible = et, U.doorStep.visible = et, U.porchLight.visible = et, et && (U.door.scale.set(0.46, 0.84, 0.1), U.door.position.set(0,
 -Q * 0.5 + 0.44, 0.84), U.doorStep.scale.set(0.66, 0.12, 0.34), U.doorStep.position.set(0, -Q * 0.5 + 0.04, 0.96), U.porchLight.scale.setScalar(0.09),
 U.porchLight.position.set(0, -Q * 0.5 + 0.96, 0.92)), U.chimney.visible = F === "hearth" && O || D, U.chimney.scale.set(0.34, 0.98, 0.34), U.chimney.position.set(X * 0.3,
 Q * 0.56, -0.36), U.chimney.visible && c && this._spawnSmokePuff(_ + X * 0.3, x + Q + 0.72, -0.36), U.roofCap.visible = D, D && (U.roofCap.scale.set(X * 0.86,
 1.05, 1.52), U.roofCap.position.set(0, Q * 0.5 + 0.5, 0)), U.beaconCone.visible = F === "lantern", U.beaconCone.visible && (U.beaconCone.rotation.y = o * 2.2),
 U.roomLight.visible = u <= 3 && !this.isSoftwareGl, U.roomLight.intensity = this.lightingMood === "night" ? 2.4 : 1.15;
    };
    for (let _ of y) {
      if (!_.floorOk) continue;
      let x = _.zone, P = x.x, b = x.y - x.h * 0.5;
      if (_.floorMembers.length > 0) {
        let F = 0, O = 0;
        for (let D of _.floorMembers) {
          let U = D.ja || d.get(D.a), X = D.jb || d.get(D.b);
          U && X && (F += (U.x + X.x) * 0.5, O += (U.y + X.y) * 0.5);
        }
        P = (P + F / _.floorMembers.length) * 0.5, b = O / _.floorMembers.length;
      }
      E(P, b, x.w, x.h, x.style, _.roofOk, false);
    }
    for (let _ of t.protectedBoxes || []) E(_.x, _.y - _.h * 0.5, _.w, _.h, "hearth", true, true);
    this._hideUnusedPool(this.roomPool, u);
    let v = n ? n.vehicles : (t.vehicles || []).map((_) => {
      let x = Xh[_.type] || Xh.coupe;
      return { spec: x, type: _.type, x: _.startX, y: _.startY + x.wheelRadius + x.chassisHeight * 0.36, angle: 0, dir: _.dir || 1, wheelSpin: 0 };
    });
    this.headlightConeMat.opacity = this.lightingMood === "night" ? 0.34 : this.lightingMood === "sunset" || this.lightingMood === "dawn" ? 0.18 : 0.05;
    let M = 0;
    for (let _ of v) {
      let x = this._ensurePoolItem(this.vehiclePool, this.actorGroup, () => this._createVehicleVisual(), M++), P = _.spec;
      x.root.position.set(_.x, _.y, 0), x.root.rotation.set(0, _.dir < 0 ? Math.PI : 0, _.angle * (_.dir || 1)), x.bodyMat.color.set(P.color),
 x.trimMat.color.set(P.trim);
      let b = P.wheelbase * 1.52, F = P.chassisHeight, O = _.type === "truck" || _.type === "dumptruck", D = _.type === "van";
      x.carShell.visible = !O && !D, x.vanShell.visible = D, x.truckCab.visible = O, x.flatBed.visible = O, x.carShell.visible ? (x.carShell.scale.set(b,
 F * 1.18, 1), x.carShell.position.set(0, -F * 0.04, 0), x.windshield.scale.set(b * 0.22, F * 0.32, 1.16), x.windshield.position.set(b * 0.18,
 F * 0.19, 0), x.windshield.rotation.z = -0.35, x.sideGlass.visible = true, x.sideGlass.scale.set(b * 0.33, F * 0.26, 1.31), x.sideGlass.position.set(-b * 0.05,
 F * 0.21, 0)) : D ? (x.vanShell.scale.set(b, F * 1.15, 1), x.vanShell.position.set(0, -F * 0.02, 0), x.windshield.scale.set(b * 0.18, F * 0.36,
 1.22), x.windshield.position.set(b * 0.34, F * 0.2, 0), x.windshield.rotation.z = -0.22, x.sideGlass.visible = true, x.sideGlass.scale.set(b * 0.6,
 F * 0.28, 1.36), x.sideGlass.position.set(-b * 0.05, F * 0.22, 0)) : (x.truckCab.scale.set(b, F * 1.08, 1), x.truckCab.position.set(0, 0, 0),
 x.flatBed.scale.set(b * 0.64, F * 0.18, 1.28), x.flatBed.position.set(-b * 0.18, -F * 0.14, 0), x.windshield.scale.set(0.14, F * 0.32, 1.24),
 x.windshield.position.set(b * 0.3, F * 0.24, 0), x.windshield.rotation.z = -0.15, x.sideGlass.visible = true, x.sideGlass.scale.set(b * 0.22,
 F * 0.27, 1.36), x.sideGlass.position.set(b * 0.11, F * 0.24, 0));
      let U = _.type === "truck";
      for (let Tt = 0; Tt < 3; Tt++) {
        let Rt = x.logs[Tt];
        Rt.visible = U, U && (Rt.scale.set(0.17, b * 0.58, 0.17), Rt.position.set(-b * 0.2, F * (Tt === 2 ? 0.3 : 0.08), Tt === 2 ? 0 : Tt === 0 ? -0.26 : 0.26));
      }
      x.cargo.visible = _.type === "dumptruck" || _.type === "rally" || D, _.type === "dumptruck" ? (x.cargo.scale.set(b * 0.6, F * 0.54, 1.32),
 x.cargo.position.set(-b * 0.2, F * 0.22, 0), x.cargo.rotation.z = 0.06) : _.type === "rally" ? (x.cargo.scale.set(0.24, 0.24, 1.24), x.cargo.position.set(-b * 0.45,
 F * 0.34, 0), x.cargo.rotation.z = -0.15) : D && (x.cargo.scale.set(b * 0.58, 0.1, 1.05), x.cargo.position.set(-b * 0.08, F * 0.46, 0), x.cargo.rotation.z = 0),
 x.bumperF.scale.set(0.1, 0.12, 1.26), x.bumperF.position.set(b * 0.5, -F * 0.2, 0), x.bumperR.scale.set(0.1, 0.12, 1.26), x.bumperR.position.set(-b * 0.5,
 -F * 0.2, 0), x.headLamp.scale.set(0.08, 0.14, 1.02), x.headLamp.position.set(b * 0.5, -F * 0.04, 0), x.tailLamp.scale.set(0.08, 0.14, 1.02),
 x.tailLamp.position.set(-b * 0.5, -F * 0.02, 0), x.headBeam.visible = this.lightingMood !== "day" || !!n, x.headBeam.position.set(b * 0.5 + 1.85,
 -F * 0.14, 0);
      let X = P.wheelRadius, Q = P.wheelbase * 0.5, st = -F * 0.35, Mt = 0.64, bt = [[-Q, st, Mt], [Q, st, Mt], [-Q, st, -Mt], [Q, st, -Mt]];
      for (let Tt = 0; Tt < 4; Tt++) {
        let Rt = x.wheels[Tt];
        Rt.scale.set(X, X, 0.24), Rt.position.set(bt[Tt][0], bt[Tt][1], bt[Tt][2]), Rt.rotation.z = -(_.wheelSpin || 0);
      }
    }
    this._hideUnusedPool(this.vehiclePool, M);
    let C = n ? n.boats : (t.boatChannels || []).map((_) => ({ ..._, z: -6.2 })), I = 0;
    for (let _ of C) {
      let x = this._ensurePoolItem(this.boatPool, this.actorGroup, () => this._createBoatVisual(), I++), P = n?.waterLevel ?? t.waterY ?? -2,
 b = Math.max(1.8, _.mastTopY - (t.waterY ?? -2));
      x.root.position.set(_.x, P + Math.sin(o * 2.1) * 0.06, _.z), x.root.rotation.z = Math.sin(o * 1.6) * 0.035, x.hull.scale.set(_.width * 0.68,
 0.85, 1.08), x.hull.position.set(0, 0.16, 0), x.cabin.scale.set(_.width * 0.44, 0.42, 1.15), x.cabin.position.set(0, 0.52, -0.35), x.mast.scale.set(0.075,
 b, 0.075), x.mast.position.set(0, b * 0.5, 0.15), x.sail.scale.set(1.95, b * 0.64, 1), x.sail.rotation.y = Math.PI / 2, x.sail.position.set(0.08,
 b * 0.56, -0.55), x.jib.scale.set(1.15, b * 0.48, 0.8), x.jib.rotation.y = Math.PI / 2, x.jib.position.set(0.06, b * 0.45, 0.85), x.lantern.scale.setScalar(0.13),
 x.lantern.position.set(0, b + 0.06, 0.15);
    }
    this._hideUnusedPool(this.boatPool, I);
    let f = n ? n.boulders.filter((_) => _.spawned) : [], B = 0;
    for (let _ of f) {
      let x = this._ensurePoolItem(this.boulderPool, this.actorGroup, () => {
        let P = new nt(this.rockGeo, new kt({ color: 7893356, map: this.textures.cliff, bumpMap: this.textures.stoneBump, bumpScale: 0.05, roughness: 0.88 }));
        return P.castShadow = true, { root: P };
      }, B++);
      x.root.position.set(_.x, _.y, 0), x.root.scale.setScalar(_.radius), x.root.rotation.z = _.rot, x.root.rotation.x = _.rot * 0.5;
    }
    this._hideUnusedPool(this.boulderPool, B);
    let A = n?.debris || [], w = 0;
    for (let _ of A) {
      let x = this._ensurePoolItem(this.debrisPool, this.fxGroup, () => {
        let P = new kt({ color: 13208139, roughness: 0.62 }), b = new nt(this.roundBox, P);
        return b.castShadow = true, { root: b, mat: P };
      }, w++);
      x.mat.color.set(yi[_.mat]?.color || "#c98a4b"), x.root.position.set(_.x, _.y, 0), x.root.scale.set(_.len || 0.9, 0.16, 0.24), x.root.rotation.z = _.ang || 0,
 x.root.rotation.x = (_.ang || 0) * 0.6;
    }
    this._hideUnusedPool(this.debrisPool, w);
    for (let _ = this.particles.length - 1; _ >= 0; _--) {
      let x = this.particles[_];
      x.vy -= (x.gravity ?? 9.8) * r, x.mesh.position.x += x.vx * r, x.mesh.position.y += x.vy * r, x.mesh.position.z += x.vz * r, x.grow && x.mesh.scale.addScalar(x.grow * r),
 x.life -= r, x.life <= 0 && (this.fxGroup.remove(x.mesh), this.particles.splice(_, 1));
    }
  }
  _renderOverlay2D(t, e = 1 / 60) {
    let { level: n, blueprint: s, sim: r, hoverPos: o, hoverJoint: a, hoverMember: c, dragStart: l, dragCurrent: h, curvePreview: d, trussPreview: m,
 selectedJointIds: g, selectBox: y, tugState: S, ghostBlueprint: p, xrayPreview: u, selectedMat: E, toolMode: v, mirrorMode: M, lastFirstBreak: C,
 isTitleScreen: I } = t, f = this.ctx;
    if (f.save(), f.scale(this.dpr, this.dpr), f.clearRect(0, 0, this.width, this.height), !n) {
      f.restore();
      return;
    }
    if (this.webglOk || this._renderFallback2DWorld(f, n, s, r), I) {
      f.restore();
      return;
    }
    for (let _ = this.shockwaves.length - 1; _ >= 0; _--) {
      let x = this.shockwaves[_];
      if (x.r += (x.maxR - x.r) * Math.min(1, e * 8.5) + 42 * e, x.alpha -= e * 1.45, x.alpha <= 0.02) {
        this.shockwaves.splice(_, 1);
        continue;
      }
      let P = this.worldToScreen(x.x, x.y);
      f.save(), f.globalAlpha = Math.max(0, x.alpha), f.strokeStyle = x.color, f.lineWidth = 3, f.beginPath(), f.arc(P.x, P.y, x.r, 0, Math.PI * 2),
 f.stroke(), f.restore();
    }
    if (r) {
      let _ = performance.now() * 1e-3;
      if (n.hazards?.wind) {
        let x = Math.sign(n.hazards.wind.vx || 1);
        f.save(), f.strokeStyle = "rgba(226, 232, 240, 0.24)", f.lineWidth = 1.6;
        for (let P = 0; P < 14; P++) {
          let b = ((P * 173 + _ * 320 * x) % (this.width + 160) + (this.width + 160)) % (this.width + 160) - 80, F = 70 + P * 89 % Math.max(120,
 this.height - 200);
          f.beginPath(), f.moveTo(b, F), f.quadraticCurveTo(b + 28 * x, F - 6, b + 58 * x, F + 2), f.stroke();
        }
        f.restore();
      }
      if (n.hazards?.snow) {
        f.save(), f.fillStyle = "rgba(255, 255, 255, 0.78)";
        for (let x = 0; x < 42; x++) {
          let P = ((x * 97 + _ * 55 + Math.sin(_ + x) * 18) % this.width + this.width) % this.width, b = ((x * 61 + _ * 125) % this.height + this.height) % this.height;
          f.beginPath(), f.arc(P, b, 2 + x % 2, 0, Math.PI * 2), f.fill();
        }
        f.restore();
      }
    }
    let B = !r, A = Math.abs(this.orbitYaw) < 0.25 && Math.abs(this.orbitPitch) < 0.25;
    if (B && this.showGrid && A) {
      let _ = n.bounds;
      f.lineWidth = 1;
      for (let x = Math.ceil(_.minX * 2) / 2; x <= _.maxX; x += 0.5) {
        let P = this.worldToScreen(x, _.minY), b = this.worldToScreen(x, _.maxY), F = Math.abs(x - Math.round(x)) < 0.01;
        f.strokeStyle = F ? "rgba(226, 232, 240, 0.14)" : "rgba(226, 232, 240, 0.05)", f.beginPath(), f.moveTo(P.x, P.y), f.lineTo(b.x, b.y),
 f.stroke();
      }
      for (let x = Math.ceil(_.minY * 2) / 2; x <= _.maxY; x += 0.5) {
        let P = this.worldToScreen(_.minX, x), b = this.worldToScreen(_.maxX, x), F = Math.abs(x - Math.round(x)) < 0.01;
        f.strokeStyle = F ? "rgba(226, 232, 240, 0.14)" : "rgba(226, 232, 240, 0.05)", f.beginPath(), f.moveTo(P.x, P.y), f.lineTo(b.x, b.y),
 f.stroke();
      }
      if (M && typeof n.symmetryX == "number") {
        let x = this.worldToScreen(n.symmetryX, _.maxY), P = this.worldToScreen(n.symmetryX, _.minY);
        f.save(), f.setLineDash([6, 6]), f.strokeStyle = "rgba(56, 189, 248, 0.55)", f.lineWidth = 1.4, f.beginPath(), f.moveTo(x.x, x.y), f.lineTo(P.x,
 P.y), f.stroke(), f.restore();
      }
    }
    for (let _ of n.noBuildZones || []) {
      let x = this.worldToScreen(_.x1, _.y2), P = this.worldToScreen(_.x2, _.y1);
      f.fillStyle = "rgba(239, 68, 68, 0.14)", f.strokeStyle = "rgba(248, 113, 113, 0.72)", f.lineWidth = 1.5, f.setLineDash([6, 4]), f.fillRect(x.x,
 x.y, P.x - x.x, P.y - x.y), f.strokeRect(x.x, x.y, P.x - x.x, P.y - x.y), f.setLineDash([]), f.fillStyle = "#fecaca", f.font = "600 11px system-ui, sans-serif",
 f.textAlign = "center", f.fillText(_.label || "NO-BUILD", (x.x + P.x) * 0.5, x.y + 18);
    }
    if (B) for (let _ of n.boatChannels || []) {
      let x = this.worldToScreen(_.x - _.width * 0.5, _.mastTopY), P = this.worldToScreen(_.x + _.width * 0.5, n.waterY ?? -2);
      f.save(), f.setLineDash([5, 5]), f.strokeStyle = "rgba(251, 191, 36, 0.8)", f.fillStyle = "rgba(251, 191, 36, 0.09)", f.lineWidth = 1.5,
 f.fillRect(x.x, x.y, P.x - x.x, P.y - x.y), f.strokeRect(x.x, x.y, P.x - x.x, P.y - x.y), f.fillStyle = "#fde68a", f.font = "700 11px system-ui, sans-serif",
 f.textAlign = "center", f.fillText(`⛵ CLEAR ${_.mastTopY}m`, (x.x + P.x) * 0.5, x.y - 6), f.restore();
    }
    let w = r ? r.zoneStates : Yh(s.joints, s.members, n.zones || []);
    for (let _ of w) {
      let x = _.zone, P = this.worldToScreen(x.x - x.w * 0.5, x.y + x.h * 0.5), b = this.worldToScreen(x.x + x.w * 0.5, x.y - x.h * 0.5), F = _.ready;
      if (B || !F) {
        if (f.save(), f.strokeStyle = F ? "rgba(52, 211, 153, 0.72)" : "rgba(251, 191, 36, 0.85)", f.fillStyle = F ? "rgba(16, 185, 129, 0.05)" : "rgba(245, 158, 11, 0.11)",
 f.lineWidth = 1.6, f.setLineDash(F ? [4, 4] : [6, 4]), f.beginPath(), f.roundRect(P.x, P.y, b.x - P.x, b.y - P.y, 6), f.fill(), f.stroke(),
 f.setLineDash([]), B) {
          let O = F ? `✓ ${x.label}` : _.floorOk ? `○ ${x.label}: Add Roof Overhead` : `○ ${x.label}: Add Floor Deck`;
          f.font = "700 11px system-ui, sans-serif";
          let D = f.measureText(O).width + 14, U = (P.x + b.x) * 0.5;
          f.fillStyle = F ? "rgba(6, 78, 59, 0.88)" : "rgba(120, 53, 15, 0.9)", f.beginPath(), f.roundRect(U - D * 0.5, P.y - 22, D, 18, 9),
 f.fill(), f.fillStyle = F ? "#a7f3d0" : "#fde68a", f.textAlign = "center", f.fillText(O, U, P.y - 9);
        }
        f.restore();
      }
    }
    for (let _ of n.lugs || []) {
      let x = this.worldToScreen(_.x - 1.4, _.targetMinY), P = this.worldToScreen(_.x + 1.4, _.targetMinY);
      f.save(), f.setLineDash([5, 4]), f.strokeStyle = "#34d399", f.lineWidth = 2, f.beginPath(), f.moveTo(x.x, x.y), f.lineTo(P.x, P.y), f.stroke(),
 f.fillStyle = "#6ee7b7", f.font = "700 11px system-ui, sans-serif", f.textAlign = "center", f.fillText(`▲ HOIST TARGET (${_.targetMinY}m)`,
 (x.x + P.x) * 0.5, x.y - 6), f.restore();
    }
    for (let _ of n.vehicles || []) {
      let x = (n.groundBlocks || []).find((F) => F.roadTop && _.targetX >= F.x1 - 0.5 && _.targetX <= F.x2 + 0.5), P = x ? x.yTop1 : 0, b = this.worldToScreen(_.targetX,
 P);
      f.save(), f.strokeStyle = "#f8fafc", f.lineWidth = 2.2, f.beginPath(), f.moveTo(b.x, b.y), f.lineTo(b.x, b.y - 28), f.stroke(), f.fillStyle = "#22c55e",
 f.fillRect(b.x, b.y - 28, 22, 13), f.fillStyle = "#ffffff", f.font = "700 9px system-ui, sans-serif", f.fillText("GOAL", b.x + 2, b.y - 19),
 f.restore();
    }
    for (let _ of n.protectedBoxes || []) {
      let x = this.worldToScreen(_.x - _.w * 0.5, _.y + _.h * 0.5), P = this.worldToScreen(_.x + _.w * 0.5, _.y - _.h * 0.5);
      f.save(), f.strokeStyle = "rgba(34, 197, 94, 0.88)", f.fillStyle = "rgba(34, 197, 94, 0.06)", f.lineWidth = 2, f.setLineDash([5, 4]), f.strokeRect(x.x,
 x.y, P.x - x.x, P.y - x.y), f.fillRect(x.x, x.y, P.x - x.x, P.y - x.y), f.setLineDash([]), f.fillStyle = "#bbf7d0", f.font = "700 10px system-ui, sans-serif",
 f.textAlign = "center", f.fillText(`🛡 PROTECT: ${_.label}`, (x.x + P.x) * 0.5, x.y - 8), f.restore();
    }
    if (n.isDemolition && typeof n.demolitionMaxY == "number") {
      let _ = this.worldToScreen(n.bounds.minX, n.demolitionMaxY), x = this.worldToScreen(n.bounds.maxX, n.demolitionMaxY);
      f.save(), f.setLineDash([8, 6]), f.strokeStyle = "rgba(56, 189, 248, 0.85)", f.lineWidth = 2, f.beginPath(), f.moveTo(_.x, _.y), f.lineTo(x.x,
 x.y), f.stroke(), f.fillStyle = "#7dd3fc", f.font = "700 11px system-ui, sans-serif", f.textAlign = "right", f.fillText(`▼ DROP ALL TOWER JOINTS <= ${n.demolitionMaxY}m`,
 x.x - 14, _.y - 6), f.restore();
    }
    if (r && S && S.joint) {
      let _ = this.worldToScreen(S.joint.x, S.joint.y), x = this.worldToScreen(S.targetX, S.targetY);
      f.save(), f.strokeStyle = "#38bdf8", f.lineWidth = 2.6, f.setLineDash([5, 4]), f.beginPath(), f.moveTo(_.x, _.y), f.lineTo(x.x, x.y), f.stroke(),
 f.setLineDash([]), f.fillStyle = "#bae6fd", f.beginPath(), f.arc(x.x, x.y, 6, 0, Math.PI * 2), f.fill(), f.restore();
    }
    if (r && r.isReplay && r.firstBreak) {
      let _ = r.firstBreak, x = this.worldToScreen(_.x, _.y);
      f.save(), f.strokeStyle = "#fbbf24", f.lineWidth = 2.4, f.beginPath(), f.arc(x.x, x.y, 14, 0, Math.PI * 2), f.stroke();
      let P = `⚡ Root Cause @ ${_.time ?? 0}s: ${_.matName} (${_.stressPct}% ${_.mode})`;
      f.font = "700 11px system-ui, sans-serif";
      let b = f.measureText(P).width + 16;
      f.fillStyle = "rgba(15, 23, 42, 0.92)", f.beginPath(), f.roundRect(x.x - b * 0.5, x.y - 36, b, 20, 6), f.fill(), f.fillStyle = "#fde68a",
 f.textAlign = "center", f.fillText(P, x.x, x.y - 22), f.restore();
    }
    if (B && this.showGhost && p && p.members?.length) {
      let _ = new Map(p.joints.map((x) => [x.id, x]));
      f.save(), f.setLineDash([4, 5]), f.strokeStyle = "rgba(34, 211, 238, 0.34)", f.lineWidth = 2.4;
      for (let x of p.members) {
        let P = _.get(x.a), b = _.get(x.b);
        if (!P || !b) continue;
        let F = this.worldToScreen(P.x, P.y), O = this.worldToScreen(b.x, b.y);
        f.beginPath(), f.moveTo(F.x, F.y), f.lineTo(O.x, O.y), f.stroke();
      }
      f.restore();
    }
    if (B && this.showHint && n.hint) {
      let _ = new Map(n.hint.joints.map((x) => [x.id, x]));
      f.save(), f.setLineDash([6, 5]), f.lineWidth = 2.2;
      for (let x of n.hint.members) {
        let P = _.get(x.a), b = _.get(x.b);
        if (!P || !b) continue;
        let F = this.worldToScreen(P.x, P.y), O = this.worldToScreen(b.x, b.y);
        f.strokeStyle = x.mat === "deck" || x.mat === "concrete" ? "rgba(251, 191, 36, 0.58)" : x.mat === "cable" ? "rgba(186, 230, 253, 0.58)" : "rgba(56, 189, 248, 0.52)",
 f.beginPath(), f.moveTo(F.x, F.y), f.lineTo(O.x, O.y), f.stroke();
      }
      for (let x of n.hint.joints) if (x.split) {
        let P = this.worldToScreen(x.x, x.y);
        f.setLineDash([]), f.strokeStyle = "#facc15", f.beginPath(), f.arc(P.x, P.y, 9, 0, Math.PI * 2), f.stroke(), f.fillStyle = "#fef08a",
 f.font = "700 10px system-ui, sans-serif", f.textAlign = "center", f.fillText("SPLIT [J]", P.x, P.y - 12);
      }
      f.restore();
    }
    if (B) {
      let _ = new Map(s.joints.map((P) => [P.id, P])), x = new Set(g || []);
      if (this.showXray && u) {
        let P = performance.now() * 85e-5 % 1;
        f.save();
        for (let b of s.members) {
          let F = u.memberFlows?.get(b.id);
          if (!F || F.mode === "slack") continue;
          let O = _.get(b.a), D = _.get(b.b);
          if (!O || !D) continue;
          let U = F.dir >= 0 ? this.worldToScreen(O.x, O.y) : this.worldToScreen(D.x, D.y), X = F.dir >= 0 ? this.worldToScreen(D.x, D.y) : this.worldToScreen(O.x,
 O.y), Q = F.mode === "compression";
          f.strokeStyle = Q ? "rgba(56, 189, 248, 0.5)" : "rgba(251, 191, 36, 0.5)", f.lineWidth = 2.6, f.beginPath(), f.moveTo(U.x, U.y), f.lineTo(X.x,
 X.y), f.stroke(), f.fillStyle = Q ? "#38bdf8" : "#fbbf24";
          for (let st = 0; st < 2; st++) {
            let Mt = (P + st * 0.5) % 1, bt = U.x + (X.x - U.x) * Mt, Tt = U.y + (X.y - U.y) * Mt;
            f.beginPath(), f.arc(bt, Tt, 3.2, 0, Math.PI * 2), f.fill();
          }
        }
        for (let b of u.unstableJoints || []) {
          let F = this.worldToScreen(b.x, b.y);
          f.strokeStyle = "#f59e0b", f.lineWidth = 2, f.beginPath(), f.arc(F.x, F.y, 11, 0, Math.PI * 2), f.stroke(), f.fillStyle = "#fde68a",
 f.font = "700 9px system-ui, sans-serif", f.textAlign = "center", f.fillText(`⚠ ${b.reason}`, F.x, F.y + 20);
        }
        f.restore();
      }
      if (x.size > 0) {
        f.save(), f.strokeStyle = "rgba(56, 189, 248, 0.85)", f.lineWidth = 5;
        for (let P of s.members) if (x.has(P.a) && x.has(P.b)) {
          let b = _.get(P.a), F = _.get(P.b);
          if (!b || !F) continue;
          let O = this.worldToScreen(b.x, b.y), D = this.worldToScreen(F.x, F.y);
          f.beginPath(), f.moveTo(O.x, O.y), f.lineTo(D.x, D.y), f.stroke();
        }
        f.restore();
      }
      for (let P of s.members) {
        let b = qh(P);
        if (b.kind !== "none") {
          let F = _.get(P.a), O = _.get(P.b);
          if (F && O) {
            let D = this.worldToScreen((F.x + O.x) * 0.5, (F.y + O.y) * 0.5);
            f.font = "700 10px system-ui, sans-serif";
            let U = Math.max(40, f.measureText(b.badge).width + 12);
            f.fillStyle = b.kind === "detonator" ? "rgba(127, 29, 29, 0.92)" : "rgba(15, 23, 42, 0.88)", f.beginPath(), f.roundRect(D.x - U * 0.5,
 D.y - 9, U, 17, 6), f.fill(), f.fillStyle = b.kind === "detonator" ? "#fecaca" : b.kind === "counterweight" ? "#bae6fd" : "#fbbf24", f.textAlign = "center",
 f.fillText(b.badge, D.x, D.y + 3);
          }
        }
      }
      if (c && v === "erase") {
        let P = _.get(c.a), b = _.get(c.b);
        if (P && b) {
          let F = this.worldToScreen(P.x, P.y), O = this.worldToScreen(b.x, b.y);
          f.strokeStyle = c.preexisting ? "#fbbf24" : "#f87171", f.lineWidth = 5, f.beginPath(), f.moveTo(F.x, F.y), f.lineTo(O.x, O.y), f.stroke();
        }
      }
      for (let P of s.joints) {
        let b = this.worldToScreen(P.x, P.y), F = a && a.id === P.id, O = x.has(P.id);
        f.beginPath(), f.arc(b.x, b.y, F || O ? 8.5 : P.fixed ? 6.5 : 5, 0, Math.PI * 2), f.fillStyle = O ? "#38bdf8" : P.fixed ? "#ef4444" : P.split ? "#facc15" : P.lugId ? "#fb923c" : "#f8fafc",
 f.fill(), f.lineWidth = 2, f.strokeStyle = F || O ? "#7dd3fc" : "#0f172a", f.stroke(), P.split && (f.fillStyle = "#fef08a", f.font = "700 9px system-ui, sans-serif",
 f.textAlign = "center", f.fillText("HINGE", b.x, b.y - 10));
      }
      if (o && !a && (v === "build" || v === "curve" || v === "truss")) {
        let P = this.worldToScreen(o.x, o.y);
        f.strokeStyle = "rgba(56, 189, 248, 0.75)", f.lineWidth = 1.6, f.beginPath(), f.arc(P.x, P.y, 6, 0, Math.PI * 2), f.stroke();
      }
      if (d && d.segments?.length) {
        f.save(), f.lineWidth = 3, f.setLineDash([6, 4]);
        for (let U of [...d.segments, ...d.hangers || []]) {
          let X = this.worldToScreen(U.ax, U.ay), Q = this.worldToScreen(U.bx, U.by);
          f.strokeStyle = U.ok ? "#38bdf8" : "#f87171", f.beginPath(), f.moveTo(X.x, X.y), f.lineTo(Q.x, Q.y), f.stroke();
        }
        f.setLineDash([]);
        let P = d.segments[Math.floor(d.segments.length / 2)], b = this.worldToScreen(P.ax, P.ay), F = d.hangers?.length || 0, O = `Curve · ${d.segments.length} segs${F ? ` + ${F} hangers` : ""} · $${d.estCost} (Click to Place)`;
        f.font = "700 11px system-ui, sans-serif";
        let D = f.measureText(O).width + 16;
        f.fillStyle = "rgba(15, 23, 42, 0.92)", f.beginPath(), f.roundRect(b.x - D * 0.5, b.y - 28, D, 20, 6), f.fill(), f.fillStyle = "#7dd3fc",
 f.textAlign = "center", f.fillText(O, b.x, b.y - 14), f.restore();
      } else if (m && m.segments?.length) {
        f.save(), f.lineWidth = 2.6, f.setLineDash([6, 4]);
        for (let O of m.segments) {
          let D = this.worldToScreen(O.ax, O.ay), U = this.worldToScreen(O.bx, O.by);
          f.strokeStyle = O.ok ? "#34d399" : "rgba(248, 113, 113, 0.5)", f.beginPath(), f.moveTo(D.x, D.y), f.lineTo(U.x, U.y), f.stroke();
        }
        f.setLineDash([]);
        let P = this.worldToScreen((l.x + h.x) * 0.5, (l.y + h.y) * 0.5 + 1.8), b = `Auto-Truss · ${m.bays} bays · $${m.estCost}`;
        f.font = "700 11px system-ui, sans-serif";
        let F = f.measureText(b).width + 16;
        f.fillStyle = "rgba(15, 23, 42, 0.92)", f.beginPath(), f.roundRect(P.x - F * 0.5, P.y - 12, F, 20, 6), f.fill(), f.fillStyle = "#6ee7b7",
 f.textAlign = "center", f.fillText(b, P.x, P.y + 2), f.restore();
      } else if (y) {
        let P = this.worldToScreen(y.x1, y.y1), b = this.worldToScreen(y.x2, y.y2), F = Math.min(P.x, b.x), O = Math.min(P.y, b.y), D = Math.abs(b.x - P.x),
 U = Math.abs(b.y - P.y);
        f.save(), f.fillStyle = "rgba(56, 189, 248, 0.14)", f.strokeStyle = "#38bdf8", f.lineWidth = 1.8, f.setLineDash([5, 4]), f.fillRect(F,
 O, D, U), f.strokeRect(F, O, D, U), f.restore();
      } else if (l && h && (v === "build" || v === "curve")) {
        let P = this.worldToScreen(l.x, l.y), b = this.worldToScreen(h.x, h.y), F = yi[E] || yi.wood, O = Math.hypot(h.x - l.x, h.y - l.y), D = O >= 0.35;
        if (f.save(), f.strokeStyle = D ? "#38bdf8" : "#f87171", f.lineWidth = 3.2, f.setLineDash([7, 4]), f.beginPath(), f.moveTo(P.x, P.y),
 f.lineTo(b.x, b.y), f.stroke(), f.setLineDash([]), O >= 0.2) {
          let U = Math.round(Math.abs(Math.atan2(h.y - l.y, h.x - l.x) * 180 / Math.PI)), X = Math.round(F.costPerMeter * O), Q = O <= F.maxLength ? 1 : Math.ceil(O / Math.min(F.maxLength - 0.15,
 2)), st = v === "curve" ? `Span ${O.toFixed(1)}m — Release to Bend Arch / Suspension Curve` : `${O.toFixed(2)}m · ${U}° · $${X}${Q > 1 ? ` (${Q}x)` : ""}`,
 Mt = (P.x + b.x) * 0.5, bt = (P.y + b.y) * 0.5 - 16;
          f.font = "700 11px system-ui, sans-serif";
          let Tt = f.measureText(st).width + 14;
          f.fillStyle = "rgba(15, 23, 42, 0.9)", f.beginPath(), f.roundRect(Mt - Tt * 0.5, bt - 12, Tt, 20, 6), f.fill(), f.fillStyle = D ? "#7dd3fc" : "#fca5a5",
 f.textAlign = "center", f.fillText(st, Mt, bt + 2);
        }
        f.restore();
      }
      if (C) {
        let P = this.worldToScreen(C.x, C.y), b = 11 + Math.sin(performance.now() * 7e-3) * 3;
        if (f.save(), typeof C.ax == "number") {
          let D = this.worldToScreen(C.ax, C.ay), U = this.worldToScreen(C.bx, C.by);
          f.setLineDash([4, 4]), f.strokeStyle = "rgba(248, 113, 113, 0.85)", f.lineWidth = 3, f.beginPath(), f.moveTo(D.x, D.y), f.lineTo(U.x,
 U.y), f.stroke(), f.setLineDash([]);
        }
        f.strokeStyle = "#ef4444", f.lineWidth = 2.2, f.beginPath(), f.arc(P.x, P.y, b, 0, Math.PI * 2), f.stroke(), f.fillStyle = "rgba(127, 29, 29, 0.92)";
        let F = `⚠ Root Cause${C.time ? ` @ ${C.time}s` : ""}: ${C.stressPct || 100}% ${C.mode}`;
        f.font = "700 10px system-ui, sans-serif";
        let O = f.measureText(F).width + 12;
        f.beginPath(), f.roundRect(P.x - O * 0.5, P.y + 14, O, 17, 6), f.fill(), f.fillStyle = "#fecaca", f.textAlign = "center", f.fillText(F,
 P.x, P.y + 26), f.restore();
      }
    }
    f.restore();
  }
  _renderFallback2DWorld(t, e, n, s) {
    let r = ar[e.biome] || ar.meadow, o = t.createLinearGradient(0, 0, 0, this.height);
    if (o.addColorStop(0, r.skyTop), o.addColorStop(1, r.skyBot), t.fillStyle = o, t.fillRect(0, 0, this.width, this.height), e.waterY !== null && e.waterY !== void 0) {

      let h = this.worldToScreen(-20, e.waterY);
      t.fillStyle = "rgba(24, 118, 162, 0.75)", t.fillRect(0, h.y, this.width, this.height - h.y);
    }
    for (let h of e.groundBlocks || []) {
      let d = this.worldToScreen(h.x1, h.yTop1), m = this.worldToScreen(h.x2, h.yTop2), g = this.worldToScreen(h.x2, h.yBot), y = this.worldToScreen(h.x1,
 h.yBot);
      t.fillStyle = "#5c4d3c", t.beginPath(), t.moveTo(d.x, d.y), t.lineTo(m.x, m.y), t.lineTo(g.x, g.y), t.lineTo(y.x, y.y), t.closePath(),
 t.fill();
    }
    let a = s ? s.joints : n.joints, c = s ? s.members : n.members, l = new Map(a.map((h) => [h.id, h]));
    for (let h of c) {
      if (h.broken) continue;
      let d = h.ja || l.get(h.a), m = h.jb || l.get(h.b);
      if (!d || !m) continue;
      let g = this.worldToScreen(d.x, d.y), y = this.worldToScreen(m.x, m.y);
      t.strokeStyle = s && this.showStress ? Gg(h.stress || 0, h.mode) : yi[h.mat]?.color || "#c98a4b", t.lineWidth = h.mat === "deck" || h.mat === "concrete" ? 6 : 3.5,
 t.beginPath(), t.moveTo(g.x, g.y), t.lineTo(y.x, y.y), t.stroke();
    }
  }
};
export { $h as KeystoneRenderer, _a as LIGHTING_MOODS };
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
