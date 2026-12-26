var Zc = 0, Sl = 1, Jc = 2;
var bl = 1, El = 2, hn = 3, yn = 0, Re = 1, tn = 2, bn = 0, qn = 1, Da = 2, Tl = 3, Al = 4, $c = 5, Un = 100, Kc = 101, Qc = 102, jc = 103, th = 104,
 eh = 200, nh = 201, ih = 202, sh = 203, Ir = 204, Pr = 205, rh = 206, ah = 207, oh = 208, lh = 209, ch = 210, hh = 211, uh = 212, dh = 213,
 fh = 214, Ua = 0, Na = 1, Fa = 2, Yn = 3, Oa = 4, Ba = 5, za = 6, Va = 7, Bs = 0, ph = 1, mh = 2, En = 0, gh = 1, _h = 2, xh = 3, vh = 4, yh = 5,
 Mh = 6, Sh = 7;
var wl = 300, Qn = 301, jn = 302, ka = 303, Ha = 304, zs = 306, ls = 1e3, Ln = 1001, Lr = 1002, Ae = 1003, bh = 1004;
var Vs = 1005;
var Ke = 1006, Ga = 1007;
var On = 1008;
var en = 1009, Cl = 1010, Rl = 1011, zi = 1012, Wa = 1013, Bn = 1014, nn = 1015, Vi = 1016, Xa = 1017, qa = 1018, ki = 1020, Il = 35902, Pl = 35899,
 Ll = 1021, Dl = 1022, We = 1023, Ei = 1026, Hi = 1027, Ya = 1028, Za = 1029, Ul = 1030, Ja = 1031;
var $a = 1033, ks = 33776, Hs = 33777, Gs = 33778, Ws = 33779, Ka = 35840, Qa = 35841, ja = 35842, to = 35843, eo = 36196, no = 37492, io = 37496,
 so = 37808, ro = 37809, ao = 37810, oo = 37811, lo = 37812, co = 37813, ho = 37814, uo = 37815, fo = 37816, po = 37817, mo = 37818, go = 37819,
 _o = 37820, xo = 37821, vo = 36492, yo = 36494, Mo = 36495, So = 36283, bo = 36284, Eo = 36285, To = 36286;
var cs = 2300, Dr = 2301, Cr = 2302, cl = 2400, hl = 2401, ul = 2402;
var Eh = 3200, Th = 3201;
var Xs = 0, Ah = 1, Tn = "", Pe = "srgb", Zn = "srgb-linear", hs = "linear", ee = "srgb";
var Xn = 7680;
var dl = 519, wh = 512, Ch = 513, Rh = 514, Nl = 515, Ih = 516, Ph = 517, Lh = 518, Dh = 519, Ur = 35044;
var Fl = "300 es", $e = 2e3, us = 2001;
var Mn = class {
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
      for (let r = 0, a = s.length; r < a; r++) s[r].call(this, t);
      t.target = null;
    }
  }
}, ve = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15",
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
var Rr = Math.PI / 180, Nr = 180 / Math.PI;
function xn() {
  let i30 = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (ve[i30 & 255] + ve[i30 >> 8 & 255] + ve[i30 >> 16 & 255] + ve[i30 >> 24 & 255] + "-" + ve[t & 255] + ve[t >> 8 & 255] + "-" + ve[t >> 16 & 15 | 64] + ve[t >> 24 & 255] + "-" + ve[e & 63 | 128] + ve[e >> 8 & 255] + "-" + ve[e >> 16 & 255] + ve[e >> 24 & 255] + ve[n & 255] + ve[n >> 8 & 255] + ve[n >> 16 & 255] + ve[n >> 24 & 255]).toLowerCase();
}
function Wt(i30, t, e) {
  return Math.max(t, Math.min(e, i30));
}
function Eu(i30, t) {
  return (i30 % t + t) % t;
}
function Do(i30, t, e) {
  return (1 - e) * i30 + e * t;
}
function rn(i30, t) {
  switch (t.constructor) {
    case Float32Array:
      return i30;
    case Uint32Array:
      return i30 / 4294967295;
    case Uint16Array:
      return i30 / 65535;
    case Uint8Array:
      return i30 / 255;
    case Int32Array:
      return Math.max(i30 / 2147483647, -1);
    case Int16Array:
      return Math.max(i30 / 32767, -1);
    case Int8Array:
      return Math.max(i30 / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function ie(i30, t) {
  switch (t.constructor) {
    case Float32Array:
      return i30;
    case Uint32Array:
      return Math.round(i30 * 4294967295);
    case Uint16Array:
      return Math.round(i30 * 65535);
    case Uint8Array:
      return Math.round(i30 * 255);
    case Int32Array:
      return Math.round(i30 * 2147483647);
    case Int16Array:
      return Math.round(i30 * 32767);
    case Int8Array:
      return Math.round(i30 * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var nt = class i {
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
    return this.x = Wt(this.x, t.x, e.x), this.y = Wt(this.y, t.y, e.y), this;
  }
  clampScalar(t, e) {
    return this.x = Wt(this.x, t, e), this.y = Wt(this.y, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Wt(n, t, e));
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
    return Math.acos(Wt(n, -1, 1));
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
    let n = Math.cos(e), s = Math.sin(e), r = this.x - t.x, a = this.y - t.y;
    return this.x = r * n - a * s + t.x, this.y = r * s + a * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, ln = class {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    this.isQuaternion = true, this._x = t, this._y = e, this._z = n, this._w = s;
  }
  static slerpFlat(t, e, n, s, r, a, o) {
    let c = n[s + 0], l = n[s + 1], h = n[s + 2], u = n[s + 3], p = r[a + 0], f = r[a + 1], g = r[a + 2], _ = r[a + 3];
    if (o === 0) {
      t[e + 0] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (o === 1) {
      t[e + 0] = p, t[e + 1] = f, t[e + 2] = g, t[e + 3] = _;
      return;
    }
    if (u !== _ || c !== p || l !== f || h !== g) {
      let m = 1 - o, d = c * p + l * f + h * g + u * _, E = d >= 0 ? 1 : -1, b = 1 - d * d;
      if (b > Number.EPSILON) {
        let w = Math.sqrt(b), A = Math.atan2(w, d * E);
        m = Math.sin(m * A) / w, o = Math.sin(o * A) / w;
      }
      let v = o * E;
      if (c = c * m + p * v, l = l * m + f * v, h = h * m + g * v, u = u * m + _ * v, m === 1 - o) {
        let w = 1 / Math.sqrt(c * c + l * l + h * h + u * u);
        c *= w, l *= w, h *= w, u *= w;
      }
    }
    t[e] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, s, r, a) {
    let o = n[s], c = n[s + 1], l = n[s + 2], h = n[s + 3], u = r[a], p = r[a + 1], f = r[a + 2], g = r[a + 3];
    return t[e] = o * g + h * u + c * f - l * p, t[e + 1] = c * g + h * p + l * u - o * f, t[e + 2] = l * g + h * f + o * p - c * u, t[e + 3] = h * g - o * u - c * p - l * f,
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
    let n = t._x, s = t._y, r = t._z, a = t._order, o = Math.cos, c = Math.sin, l = o(n / 2), h = o(s / 2), u = o(r / 2), p = c(n / 2), f = c(s / 2),
 g = c(r / 2);
    switch (a) {
      case "XYZ":
        this._x = p * h * u + l * f * g, this._y = l * f * u - p * h * g, this._z = l * h * g + p * f * u, this._w = l * h * u - p * f * g;
        break;
      case "YXZ":
        this._x = p * h * u + l * f * g, this._y = l * f * u - p * h * g, this._z = l * h * g - p * f * u, this._w = l * h * u + p * f * g;
        break;
      case "ZXY":
        this._x = p * h * u - l * f * g, this._y = l * f * u + p * h * g, this._z = l * h * g + p * f * u, this._w = l * h * u - p * f * g;
        break;
      case "ZYX":
        this._x = p * h * u - l * f * g, this._y = l * f * u + p * h * g, this._z = l * h * g - p * f * u, this._w = l * h * u + p * f * g;
        break;
      case "YZX":
        this._x = p * h * u + l * f * g, this._y = l * f * u + p * h * g, this._z = l * h * g - p * f * u, this._w = l * h * u - p * f * g;
        break;
      case "XZY":
        this._x = p * h * u - l * f * g, this._y = l * f * u - p * h * g, this._z = l * h * g + p * f * u, this._w = l * h * u + p * f * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return e === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    let n = e / 2, s = Math.sin(n);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    let e = t.elements, n = e[0], s = e[4], r = e[8], a = e[1], o = e[5], c = e[9], l = e[2], h = e[6], u = e[10], p = n + o + u;
    if (p > 0) {
      let f = 0.5 / Math.sqrt(p + 1);
      this._w = 0.25 / f, this._x = (h - c) * f, this._y = (r - l) * f, this._z = (a - s) * f;
    } else if (n > o && n > u) {
      let f = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - c) / f, this._x = 0.25 * f, this._y = (s + a) / f, this._z = (r + l) / f;
    } else if (o > u) {
      let f = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - l) / f, this._x = (s + a) / f, this._y = 0.25 * f, this._z = (c + h) / f;
    } else {
      let f = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - s) / f, this._x = (r + l) / f, this._y = (c + h) / f, this._z = 0.25 * f;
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
    return 2 * Math.acos(Math.abs(Wt(this.dot(t), -1, 1)));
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
    let n = t._x, s = t._y, r = t._z, a = t._w, o = e._x, c = e._y, l = e._z, h = e._w;
    return this._x = n * h + a * o + s * l - r * c, this._y = s * h + a * c + r * o - n * l, this._z = r * h + a * l + n * c - s * o, this._w = a * h - n * o - s * c - r * l,
 this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    let n = this._x, s = this._y, r = this._z, a = this._w, o = a * t._w + n * t._x + s * t._y + r * t._z;
    if (o < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, o = -o) : this.copy(t), o >= 1) return this._w = a, this._x = n,
 this._y = s, this._z = r, this;
    let c = 1 - o * o;
    if (c <= Number.EPSILON) {
      let f = 1 - e;
      return this._w = f * a + e * this._w, this._x = f * n + e * this._x, this._y = f * s + e * this._y, this._z = f * r + e * this._z, this.normalize(),
 this;
    }
    let l = Math.sqrt(c), h = Math.atan2(l, o), u = Math.sin((1 - e) * h) / l, p = Math.sin(e * h) / l;
    return this._w = a * u + this._w * p, this._x = n * u + this._x * p, this._y = s * u + this._y * p, this._z = r * u + this._z * p, this._onChangeCallback(),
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
}, R = class i2 {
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
    return this.applyQuaternion(dc.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(dc.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    let e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * s, this.y = r[1] * e + r[4] * n + r[7] * s, this.z = r[2] * e + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    let e = this.x, n = this.y, s = this.z, r = t.elements, a = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * a, this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * a, this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * a,
 this;
  }
  applyQuaternion(t) {
    let e = this.x, n = this.y, s = this.z, r = t.x, a = t.y, o = t.z, c = t.w, l = 2 * (a * s - o * n), h = 2 * (o * e - r * s), u = 2 * (r * n - a * e);
    return this.x = e + c * l + a * u - o * h, this.y = n + c * h + o * l - r * u, this.z = s + c * u + r * h - a * l, this;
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
    return this.x = Wt(this.x, t.x, e.x), this.y = Wt(this.y, t.y, e.y), this.z = Wt(this.z, t.z, e.z), this;
  }
  clampScalar(t, e) {
    return this.x = Wt(this.x, t, e), this.y = Wt(this.y, t, e), this.z = Wt(this.z, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Wt(n, t, e));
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
    let n = t.x, s = t.y, r = t.z, a = e.x, o = e.y, c = e.z;
    return this.x = s * c - r * o, this.y = r * a - n * c, this.z = n * o - s * a, this;
  }
  projectOnVector(t) {
    let e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    let n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return Uo.copy(this).projectOnVector(t), this.sub(Uo);
  }
  reflect(t) {
    return this.sub(Uo.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    let e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    let n = this.dot(t) / e;
    return Math.acos(Wt(n, -1, 1));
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
}, Uo = new R(), dc = new ln(), Vt = class i3 {
  constructor(t, e, n, s, r, a, o, c, l) {
    i3.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, s, r, a, o, c, l);
  }
  set(t, e, n, s, r, a, o, c, l) {
    let h = this.elements;
    return h[0] = t, h[1] = s, h[2] = o, h[3] = e, h[4] = r, h[5] = c, h[6] = n, h[7] = a, h[8] = l, this;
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
    let n = t.elements, s = e.elements, r = this.elements, a = n[0], o = n[3], c = n[6], l = n[1], h = n[4], u = n[7], p = n[2], f = n[5], g = n[8],
 _ = s[0], m = s[3], d = s[6], E = s[1], b = s[4], v = s[7], w = s[2], A = s[5], I = s[8];
    return r[0] = a * _ + o * E + c * w, r[3] = a * m + o * b + c * A, r[6] = a * d + o * v + c * I, r[1] = l * _ + h * E + u * w, r[4] = l * m + h * b + u * A,
 r[7] = l * d + h * v + u * I, r[2] = p * _ + f * E + g * w, r[5] = p * m + f * b + g * A, r[8] = p * d + f * v + g * I, this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8];
    return e * a * h - e * o * l - n * r * h + n * o * c + s * r * l - s * a * c;
  }
  invert() {
    let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8], u = h * a - o * l, p = o * c - h * r,
 f = l * r - a * c, g = e * u + n * p + s * f;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let _ = 1 / g;
    return t[0] = u * _, t[1] = (s * l - h * n) * _, t[2] = (o * n - s * a) * _, t[3] = p * _, t[4] = (h * e - s * c) * _, t[5] = (s * r - o * e) * _,
 t[6] = f * _, t[7] = (n * c - l * e) * _, t[8] = (a * e - n * r) * _, this;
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
  setUvTransform(t, e, n, s, r, a, o) {
    let c = Math.cos(r), l = Math.sin(r);
    return this.set(n * c, n * l, -n * (c * a + l * o) + a + t, -s * l, s * c, -s * (-l * a + c * o) + o + e, 0, 0, 1), this;
  }
  scale(t, e) {
    return this.premultiply(No.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(No.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(No.makeTranslation(t, e)), this;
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
}, No = new Vt();
function Ol(i30) {
  for (let t = i30.length - 1; t >= 0; --t) if (i30[t] >= 65535) return true;
  return false;
}
function ds(i30) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i30);
}
function Uh() {
  let i30 = ds("canvas");
  return i30.style.display = "block", i30;
}
var fc = {};
function Ti(i30) {
  i30 in fc || (fc[i30] = true, console.warn(i30));
}
function Nh(i30, t, e) {
  return new Promise(function(n, s) {
    function r() {
      switch (i30.clientWaitSync(t, i30.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i30.WAIT_FAILED:
          s();
          break;
        case i30.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
var pc = new Vt().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), mc = new Vt().set(3.2409699,
 -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function Tu() {
  let i30 = { enabled: true, workingColorSpace: Zn, spaces: {}, convert: function(s, r, a) {
    return this.enabled === false || r === a || !r || !a || (this.spaces[r].transfer === ee && (s.r = vn(s.r), s.g = vn(s.g), s.b = vn(s.b)),
 this.spaces[r].primaries !== this.spaces[a].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === ee && (s.r = bi(s.r),
 s.g = bi(s.g), s.b = bi(s.b))), s;
  }, workingToColorSpace: function(s, r) {
    return this.convert(s, this.workingColorSpace, r);
  }, colorSpaceToWorking: function(s, r) {
    return this.convert(s, r, this.workingColorSpace);
  }, getPrimaries: function(s) {
    return this.spaces[s].primaries;
  }, getTransfer: function(s) {
    return s === Tn ? hs : this.spaces[s].transfer;
  }, getToneMappingMode: function(s) {
    return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(s, r = this.workingColorSpace) {
    return s.fromArray(this.spaces[r].luminanceCoefficients);
  }, define: function(s) {
    Object.assign(this.spaces, s);
  }, _getMatrix: function(s, r, a) {
    return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ);
  }, _getDrawingBufferColorSpace: function(s) {
    return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(s = this.workingColorSpace) {
    return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
  }, fromWorkingColorSpace: function(s, r) {
    return Ti("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i30.workingToColorSpace(s, r);
  }, toWorkingColorSpace: function(s, r) {
    return Ti("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i30.colorSpaceToWorking(s, r);
  } }, t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], e = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i30.define({ [Zn]: { primaries: t, whitePoint: n, transfer: hs, toXYZ: pc, fromXYZ: mc, luminanceCoefficients: e, workingColorSpaceConfig: {
 unpackColorSpace: Pe }, outputColorSpaceConfig: { drawingBufferColorSpace: Pe } }, [Pe]: { primaries: t, whitePoint: n, transfer: ee, toXYZ: pc,
 fromXYZ: mc, luminanceCoefficients: e, outputColorSpaceConfig: { drawingBufferColorSpace: Pe } } }), i30;
}
var Jt = Tu();
function vn(i30) {
  return i30 < 0.04045 ? i30 * 0.0773993808 : Math.pow(i30 * 0.9478672986 + 0.0521327014, 2.4);
}
function bi(i30) {
  return i30 < 31308e-7 ? i30 * 12.92 : 1.055 * Math.pow(i30, 0.41666) - 0.055;
}
var ai, Fr = class {
  static getDataURL(t, e = "image/png") {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
    let n;
    if (t instanceof HTMLCanvasElement) n = t;
    else {
      ai === void 0 && (ai = ds("canvas")), ai.width = t.width, ai.height = t.height;
      let s = ai.getContext("2d");
      t instanceof ImageData ? s.putImageData(t, 0, 0) : s.drawImage(t, 0, 0, t.width, t.height), n = ai;
    }
    return n.toDataURL(e);
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {

      let e = ds("canvas");
      e.width = t.width, e.height = t.height;
      let n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      let s = n.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let a = 0; a < r.length; a++) r[a] = vn(r[a] / 255) * 255;
      return n.putImageData(s, 0, 0), e;
    } else if (t.data) {
      let e = t.data.slice(0);
      for (let n = 0; n < e.length; n++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(vn(e[n] / 255) * 255) : e[n] = vn(e[n]);
      return { data: e, width: t.width, height: t.height };
    } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}, Au = 0, Ai = class {
  constructor(t = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: Au++ }), this.uuid = xn(), this.data = t, this.dataReady = true, this.version = 0;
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
        for (let a = 0, o = s.length; a < o; a++) s[a].isDataTexture ? r.push(Fo(s[a].image)) : r.push(Fo(s[a]));
      } else r = Fo(s);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
};
function Fo(i30) {
  return typeof HTMLImageElement < "u" && i30 instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i30 instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i30 instanceof ImageBitmap ? Fr.getDataURL(i30) : i30.data ? {
 data: Array.from(i30.data), width: i30.width, height: i30.height, type: i30.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."),
 {});
}
var wu = 0, Oo = new R(), we = class i4 extends Mn {
  constructor(t = i4.DEFAULT_IMAGE, e = i4.DEFAULT_MAPPING, n = Ln, s = Ln, r = Ke, a = On, o = We, c = en, l = i4.DEFAULT_ANISOTROPY, h = Tn) {

    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: wu++ }), this.uuid = xn(), this.name = "", this.source = new Ai(t),
 this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = l,
 this.format = o, this.internalFormat = null, this.type = c, this.offset = new nt(0, 0), this.repeat = new nt(1, 1), this.center = new nt(0,
 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Vt(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true,
 this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null,
 this.isRenderTargetTexture = false, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0;
  }
  get width() {
    return this.source.getSize(Oo).x;
  }
  get height() {
    return this.source.getSize(Oo).y;
  }
  get depth() {
    return this.source.getSize(Oo).z;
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
    if (this.mapping !== wl) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
      case ls:
        t.x = t.x - Math.floor(t.x);
        break;
      case Ln:
        t.x = t.x < 0 ? 0 : 1;
        break;
      case Lr:
        Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
        break;
    }
    if (t.y < 0 || t.y > 1) switch (this.wrapT) {
      case ls:
        t.y = t.y - Math.floor(t.y);
        break;
      case Ln:
        t.y = t.y < 0 ? 0 : 1;
        break;
      case Lr:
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
we.DEFAULT_IMAGE = null;
we.DEFAULT_MAPPING = wl;
we.DEFAULT_ANISOTROPY = 1;
var te = class i5 {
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
    let e = this.x, n = this.y, s = this.z, r = this.w, a = t.elements;
    return this.x = a[0] * e + a[4] * n + a[8] * s + a[12] * r, this.y = a[1] * e + a[5] * n + a[9] * s + a[13] * r, this.z = a[2] * e + a[6] * n + a[10] * s + a[14] * r,
 this.w = a[3] * e + a[7] * n + a[11] * s + a[15] * r, this;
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
    let e, n, s, r, c = t.elements, l = c[0], h = c[4], u = c[8], p = c[1], f = c[5], g = c[9], _ = c[2], m = c[6], d = c[10];
    if (Math.abs(h - p) < 0.01 && Math.abs(u - _) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + p) < 0.1 && Math.abs(u + _) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(l + f + d - 3) < 0.1) return this.set(1, 0, 0,
 0), this;
      e = Math.PI;
      let b = (l + 1) / 2, v = (f + 1) / 2, w = (d + 1) / 2, A = (h + p) / 4, I = (u + _) / 4, L = (g + m) / 4;
      return b > v && b > w ? b < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(b), s = A / n, r = I / n) : v > w ? v < 0.01 ? (n = 0.707106781,
 s = 0, r = 0.707106781) : (s = Math.sqrt(v), n = A / s, r = L / s) : w < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(w),
 n = I / r, s = L / r), this.set(n, s, r, e), this;
    }
    let E = Math.sqrt((m - g) * (m - g) + (u - _) * (u - _) + (p - h) * (p - h));
    return Math.abs(E) < 1e-3 && (E = 1), this.x = (m - g) / E, this.y = (u - _) / E, this.z = (p - h) / E, this.w = Math.acos((l + f + d - 1) / 2),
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
    return this.x = Wt(this.x, t.x, e.x), this.y = Wt(this.y, t.y, e.y), this.z = Wt(this.z, t.z, e.z), this.w = Wt(this.w, t.w, e.w), this;
  }
  clampScalar(t, e) {
    return this.x = Wt(this.x, t, e), this.y = Wt(this.y, t, e), this.z = Wt(this.z, t, e), this.w = Wt(this.w, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Wt(n, t, e));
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
}, Or = class extends Mn {
  constructor(t = 1, e = 1, n = {}) {
    super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: Ke, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true,
 resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false }, n), this.isRenderTarget = true, this.width = t,
 this.height = e, this.depth = n.depth, this.scissor = new te(0, 0, t, e), this.scissorTest = false, this.viewport = new te(0, 0, t, e);
    let s = { width: t, height: e, depth: n.depth }, r = new we(s);
    this.textures = [];
    let a = n.count;
    for (let o = 0; o < a; o++) this.textures[o] = r.clone(), this.textures[o].isRenderTargetTexture = true, this.textures[o].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer,
 this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples,
 this.multiview = n.multiview;
  }
  _setTextureOptions(t = {}) {
    let e = { minFilter: Ke, generateMipmaps: false, flipY: false, internalFormat: null };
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
      this.textures[e].source = new Ai(s);
    }
    return this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer,
 t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, Qe = class extends Or {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = true;
  }
}, fs = class extends we {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = Ae, this.minFilter = Ae,
 this.wrapR = Ln, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
};
var Br = class extends we {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = Ae, this.minFilter = Ae,
 this.wrapR = Ln, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var je = class {
  constructor(t = new R(1 / 0, 1 / 0, 1 / 0), e = new R(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3) this.expandByPoint(qe.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++) this.expandByPoint(qe.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    let n = qe.copy(e).multiplyScalar(0.5);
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
      if (e === true && r !== void 0 && t.isInstancedMesh !== true) for (let a = 0, o = r.count; a < o; a++) t.isMesh === true ? t.getVertexPosition(a,
 qe) : qe.fromBufferAttribute(r, a), qe.applyMatrix4(t.matrixWorld), this.expandByPoint(qe);
      else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), $s.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(),
 $s.copy(n.boundingBox)), $s.applyMatrix4(t.matrixWorld), this.union($s);
    }
    let s = t.children;
    for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], e);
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
    return this.clampPoint(t.center, qe), qe.distanceToSquared(t.center) <= t.radius * t.radius;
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
    this.getCenter(Zi), Ks.subVectors(this.max, Zi), oi.subVectors(t.a, Zi), li.subVectors(t.b, Zi), ci.subVectors(t.c, Zi), An.subVectors(li,
 oi), wn.subVectors(ci, li), kn.subVectors(oi, ci);
    let e = [0, -An.z, An.y, 0, -wn.z, wn.y, 0, -kn.z, kn.y, An.z, 0, -An.x, wn.z, 0, -wn.x, kn.z, 0, -kn.x, -An.y, An.x, 0, -wn.y, wn.x, 0,
 -kn.y, kn.x, 0];
    return !Bo(e, oi, li, ci, Ks) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Bo(e, oi, li, ci, Ks)) ? false : (Qs.crossVectors(An, wn), e = [Qs.x,
 Qs.y, Qs.z], Bo(e, oi, li, ci, Ks));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, qe).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(qe).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (fn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), fn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t),
 fn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), fn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), fn[4].set(this.max.x,
 this.min.y, this.min.z).applyMatrix4(t), fn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), fn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t),
 fn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(fn), this);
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
}, fn = [new R(), new R(), new R(), new R(), new R(), new R(), new R(), new R()], qe = new R(), $s = new je(), oi = new R(), li = new R(), ci = new R(),
 An = new R(), wn = new R(), kn = new R(), Zi = new R(), Ks = new R(), Qs = new R(), Hn = new R();
function Bo(i30, t, e, n, s) {
  for (let r = 0, a = i30.length - 3; r <= a; r += 3) {
    Hn.fromArray(i30, r);
    let o = s.x * Math.abs(Hn.x) + s.y * Math.abs(Hn.y) + s.z * Math.abs(Hn.z), c = t.dot(Hn), l = e.dot(Hn), h = n.dot(Hn);
    if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > o) return false;
  }
  return true;
}
var Cu = new je(), Ji = new R(), zo = new R(), cn = class {
  constructor(t = new R(), e = -1) {
    this.isSphere = true, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    let n = this.center;
    e !== void 0 ? n.copy(e) : Cu.setFromPoints(t).getCenter(n);
    let s = 0;
    for (let r = 0, a = t.length; r < a; r++) s = Math.max(s, n.distanceToSquared(t[r]));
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
    Ji.subVectors(t, this.center);
    let e = Ji.lengthSq();
    if (e > this.radius * this.radius) {
      let n = Math.sqrt(e), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(Ji, s / n), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === true ? this.radius = Math.max(this.radius,
 t.radius) : (zo.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Ji.copy(t.center).add(zo)), this.expandByPoint(Ji.copy(t.center).sub(zo))),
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
}, pn = new R(), Vo = new R(), js = new R(), Cn = new R(), ko = new R(), tr = new R(), Ho = new R(), Jn = class {
  constructor(t = new R(), e = new R(0, 0, -1)) {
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
    return this.origin.copy(this.at(t, pn)), this;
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
    let e = pn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (pn.copy(this.origin).addScaledVector(this.direction, e), pn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, s) {
    Vo.copy(t).add(e).multiplyScalar(0.5), js.copy(e).sub(t).normalize(), Cn.copy(this.origin).sub(Vo);
    let r = t.distanceTo(e) * 0.5, a = -this.direction.dot(js), o = Cn.dot(this.direction), c = -Cn.dot(js), l = Cn.lengthSq(), h = Math.abs(1 - a * a),
 u, p, f, g;
    if (h > 0) if (u = a * c - o, p = a * o - c, g = r * h, u >= 0) if (p >= -g) if (p <= g) {
      let _ = 1 / h;
      u *= _, p *= _, f = u * (u + a * p + 2 * o) + p * (a * u + p + 2 * c) + l;
    } else p = r, u = Math.max(0, -(a * p + o)), f = -u * u + p * (p + 2 * c) + l;
    else p = -r, u = Math.max(0, -(a * p + o)), f = -u * u + p * (p + 2 * c) + l;
    else p <= -g ? (u = Math.max(0, -(-a * r + o)), p = u > 0 ? -r : Math.min(Math.max(-r, -c), r), f = -u * u + p * (p + 2 * c) + l) : p <= g ? (u = 0,
 p = Math.min(Math.max(-r, -c), r), f = p * (p + 2 * c) + l) : (u = Math.max(0, -(a * r + o)), p = u > 0 ? r : Math.min(Math.max(-r, -c), r),
 f = -u * u + p * (p + 2 * c) + l);
    else p = a > 0 ? -r : r, u = Math.max(0, -(a * p + o)), f = -u * u + p * (p + 2 * c) + l;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(Vo).addScaledVector(js, p), f;
  }
  intersectSphere(t, e) {
    pn.subVectors(t.center, this.origin);
    let n = pn.dot(this.direction), s = pn.dot(pn) - n * n, r = t.radius * t.radius;
    if (s > r) return null;
    let a = Math.sqrt(r - s), o = n - a, c = n + a;
    return c < 0 ? null : o < 0 ? this.at(c, e) : this.at(o, e);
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
    let n, s, r, a, o, c, l = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, p = this.origin;
    return l >= 0 ? (n = (t.min.x - p.x) * l, s = (t.max.x - p.x) * l) : (n = (t.max.x - p.x) * l, s = (t.min.x - p.x) * l), h >= 0 ? (r = (t.min.y - p.y) * h,
 a = (t.max.y - p.y) * h) : (r = (t.max.y - p.y) * h, a = (t.min.y - p.y) * h), n > a || r > s || ((r > n || isNaN(n)) && (n = r), (a < s || isNaN(s)) && (s = a),
 u >= 0 ? (o = (t.min.z - p.z) * u, c = (t.max.z - p.z) * u) : (o = (t.max.z - p.z) * u, c = (t.min.z - p.z) * u), n > c || o > s) || ((o > n || n !== n) && (n = o),
 (c < s || s !== s) && (s = c), s < 0) ? null : this.at(n >= 0 ? n : s, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, pn) !== null;
  }
  intersectTriangle(t, e, n, s, r) {
    ko.subVectors(e, t), tr.subVectors(n, t), Ho.crossVectors(ko, tr);
    let a = this.direction.dot(Ho), o;
    if (a > 0) {
      if (s) return null;
      o = 1;
    } else if (a < 0) o = -1, a = -a;
    else return null;
    Cn.subVectors(this.origin, t);
    let c = o * this.direction.dot(tr.crossVectors(Cn, tr));
    if (c < 0) return null;
    let l = o * this.direction.dot(ko.cross(Cn));
    if (l < 0 || c + l > a) return null;
    let h = -o * Cn.dot(Ho);
    return h < 0 ? null : this.at(h / a, r);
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
}, Kt = class i6 {
  constructor(t, e, n, s, r, a, o, c, l, h, u, p, f, g, _, m) {
    i6.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, s, r,
 a, o, c, l, h, u, p, f, g, _, m);
  }
  set(t, e, n, s, r, a, o, c, l, h, u, p, f, g, _, m) {
    let d = this.elements;
    return d[0] = t, d[4] = e, d[8] = n, d[12] = s, d[1] = r, d[5] = a, d[9] = o, d[13] = c, d[2] = l, d[6] = h, d[10] = u, d[14] = p, d[3] = f,
 d[7] = g, d[11] = _, d[15] = m, this;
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
    let e = this.elements, n = t.elements, s = 1 / hi.setFromMatrixColumn(t, 0).length(), r = 1 / hi.setFromMatrixColumn(t, 1).length(), a = 1 / hi.setFromMatrixColumn(t,
 2).length();
    return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a,
 e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    let e = this.elements, n = t.x, s = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), c = Math.cos(s), l = Math.sin(s), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      let p = a * h, f = a * u, g = o * h, _ = o * u;
      e[0] = c * h, e[4] = -c * u, e[8] = l, e[1] = f + g * l, e[5] = p - _ * l, e[9] = -o * c, e[2] = _ - p * l, e[6] = g + f * l, e[10] = a * c;
    } else if (t.order === "YXZ") {
      let p = c * h, f = c * u, g = l * h, _ = l * u;
      e[0] = p + _ * o, e[4] = g * o - f, e[8] = a * l, e[1] = a * u, e[5] = a * h, e[9] = -o, e[2] = f * o - g, e[6] = _ + p * o, e[10] = a * c;
    } else if (t.order === "ZXY") {
      let p = c * h, f = c * u, g = l * h, _ = l * u;
      e[0] = p - _ * o, e[4] = -a * u, e[8] = g + f * o, e[1] = f + g * o, e[5] = a * h, e[9] = _ - p * o, e[2] = -a * l, e[6] = o, e[10] = a * c;
    } else if (t.order === "ZYX") {
      let p = a * h, f = a * u, g = o * h, _ = o * u;
      e[0] = c * h, e[4] = g * l - f, e[8] = p * l + _, e[1] = c * u, e[5] = _ * l + p, e[9] = f * l - g, e[2] = -l, e[6] = o * c, e[10] = a * c;
    } else if (t.order === "YZX") {
      let p = a * c, f = a * l, g = o * c, _ = o * l;
      e[0] = c * h, e[4] = _ - p * u, e[8] = g * u + f, e[1] = u, e[5] = a * h, e[9] = -o * h, e[2] = -l * h, e[6] = f * u + g, e[10] = p - _ * u;
    } else if (t.order === "XZY") {
      let p = a * c, f = a * l, g = o * c, _ = o * l;
      e[0] = c * h, e[4] = -u, e[8] = l * h, e[1] = p * u + _, e[5] = a * h, e[9] = f * u - g, e[2] = g * u - f, e[6] = o * h, e[10] = _ * u + p;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(Ru, t, Iu);
  }
  lookAt(t, e, n) {
    let s = this.elements;
    return Ne.subVectors(t, e), Ne.lengthSq() === 0 && (Ne.z = 1), Ne.normalize(), Rn.crossVectors(n, Ne), Rn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ne.x += 1e-4 : Ne.z += 1e-4,
 Ne.normalize(), Rn.crossVectors(n, Ne)), Rn.normalize(), er.crossVectors(Ne, Rn), s[0] = Rn.x, s[4] = er.x, s[8] = Ne.x, s[1] = Rn.y, s[5] = er.y,
 s[9] = Ne.y, s[2] = Rn.z, s[6] = er.z, s[10] = Ne.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    let n = t.elements, s = e.elements, r = this.elements, a = n[0], o = n[4], c = n[8], l = n[12], h = n[1], u = n[5], p = n[9], f = n[13],
 g = n[2], _ = n[6], m = n[10], d = n[14], E = n[3], b = n[7], v = n[11], w = n[15], A = s[0], I = s[4], L = s[8], S = s[12], y = s[1], P = s[5],
 O = s[9], V = s[13], W = s[2], q = s[6], G = s[10], et = s[14], H = s[3], ut = s[7], _t = s[11], yt = s[15];
    return r[0] = a * A + o * y + c * W + l * H, r[4] = a * I + o * P + c * q + l * ut, r[8] = a * L + o * O + c * G + l * _t, r[12] = a * S + o * V + c * et + l * yt,
 r[1] = h * A + u * y + p * W + f * H, r[5] = h * I + u * P + p * q + f * ut, r[9] = h * L + u * O + p * G + f * _t, r[13] = h * S + u * V + p * et + f * yt,
 r[2] = g * A + _ * y + m * W + d * H, r[6] = g * I + _ * P + m * q + d * ut, r[10] = g * L + _ * O + m * G + d * _t, r[14] = g * S + _ * V + m * et + d * yt,
 r[3] = E * A + b * y + v * W + w * H, r[7] = E * I + b * P + v * q + w * ut, r[11] = E * L + b * O + v * G + w * _t, r[15] = E * S + b * V + v * et + w * yt,
 this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t,
 e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], a = t[1], o = t[5], c = t[9], l = t[13], h = t[2], u = t[6], p = t[10], f = t[14],
 g = t[3], _ = t[7], m = t[11], d = t[15];
    return g * (+r * c * u - s * l * u - r * o * p + n * l * p + s * o * f - n * c * f) + _ * (+e * c * f - e * l * p + r * a * p - s * a * f + s * l * h - r * c * h) + m * (+e * l * u - e * o * f - r * a * u + n * a * f + r * o * h - n * l * h) + d * (-s * o * h - e * c * u + e * o * p + s * a * u - n * a * p + n * c * h);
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
    let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8], u = t[9], p = t[10], f = t[11],
 g = t[12], _ = t[13], m = t[14], d = t[15], E = u * m * l - _ * p * l + _ * c * f - o * m * f - u * c * d + o * p * d, b = g * p * l - h * m * l - g * c * f + a * m * f + h * c * d - a * p * d,
 v = h * _ * l - g * u * l + g * o * f - a * _ * f - h * o * d + a * u * d, w = g * u * c - h * _ * c - g * o * p + a * _ * p + h * o * m - a * u * m,
 A = e * E + n * b + s * v + r * w;
    if (A === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let I = 1 / A;
    return t[0] = E * I, t[1] = (_ * p * r - u * m * r - _ * s * f + n * m * f + u * s * d - n * p * d) * I, t[2] = (o * m * r - _ * c * r + _ * s * l - n * m * l - o * s * d + n * c * d) * I,
 t[3] = (u * c * r - o * p * r - u * s * l + n * p * l + o * s * f - n * c * f) * I, t[4] = b * I, t[5] = (h * m * r - g * p * r + g * s * f - e * m * f - h * s * d + e * p * d) * I,
 t[6] = (g * c * r - a * m * r - g * s * l + e * m * l + a * s * d - e * c * d) * I, t[7] = (a * p * r - h * c * r + h * s * l - e * p * l - a * s * f + e * c * f) * I,
 t[8] = v * I, t[9] = (g * u * r - h * _ * r - g * n * f + e * _ * f + h * n * d - e * u * d) * I, t[10] = (a * _ * r - g * o * r + g * n * l - e * _ * l - a * n * d + e * o * d) * I,
 t[11] = (h * o * r - a * u * r - h * n * l + e * u * l + a * n * f - e * o * f) * I, t[12] = w * I, t[13] = (h * _ * s - g * u * s + g * n * p - e * _ * p - h * n * m + e * u * m) * I,
 t[14] = (g * o * s - a * _ * s - g * n * c + e * _ * c + a * n * m - e * o * m) * I, t[15] = (a * u * s - h * o * s + h * n * c - e * u * c - a * n * p + e * o * p) * I,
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
    let n = Math.cos(e), s = Math.sin(e), r = 1 - n, a = t.x, o = t.y, c = t.z, l = r * a, h = r * o;
    return this.set(l * a + n, l * o - s * c, l * c + s * o, 0, l * o + s * c, h * o + n, h * c - s * a, 0, l * c - s * o, h * c + s * a, r * c * c + n,
 0, 0, 0, 0, 1), this;
  }
  makeScale(t, e, n) {
    return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(t, e, n, s, r, a) {
    return this.set(1, n, r, 0, t, 1, a, 0, e, s, 1, 0, 0, 0, 0, 1), this;
  }
  compose(t, e, n) {
    let s = this.elements, r = e._x, a = e._y, o = e._z, c = e._w, l = r + r, h = a + a, u = o + o, p = r * l, f = r * h, g = r * u, _ = a * h,
 m = a * u, d = o * u, E = c * l, b = c * h, v = c * u, w = n.x, A = n.y, I = n.z;
    return s[0] = (1 - (_ + d)) * w, s[1] = (f + v) * w, s[2] = (g - b) * w, s[3] = 0, s[4] = (f - v) * A, s[5] = (1 - (p + d)) * A, s[6] = (m + E) * A,
 s[7] = 0, s[8] = (g + b) * I, s[9] = (m - E) * I, s[10] = (1 - (p + _)) * I, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, e, n) {
    let s = this.elements, r = hi.set(s[0], s[1], s[2]).length(), a = hi.set(s[4], s[5], s[6]).length(), o = hi.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], Ye.copy(this);
    let l = 1 / r, h = 1 / a, u = 1 / o;
    return Ye.elements[0] *= l, Ye.elements[1] *= l, Ye.elements[2] *= l, Ye.elements[4] *= h, Ye.elements[5] *= h, Ye.elements[6] *= h, Ye.elements[8] *= u,
 Ye.elements[9] *= u, Ye.elements[10] *= u, e.setFromRotationMatrix(Ye), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, s, r, a, o = $e, c = false) {
    let l = this.elements, h = 2 * r / (e - t), u = 2 * r / (n - s), p = (e + t) / (e - t), f = (n + s) / (n - s), g, _;
    if (c) g = r / (a - r), _ = a * r / (a - r);
    else if (o === $e) g = -(a + r) / (a - r), _ = -2 * a * r / (a - r);
    else if (o === us) g = -a / (a - r), _ = -a * r / (a - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = h, l[4] = 0, l[8] = p, l[12] = 0, l[1] = 0, l[5] = u, l[9] = f, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = g, l[14] = _, l[3] = 0,
 l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, s, r, a, o = $e, c = false) {
    let l = this.elements, h = 2 / (e - t), u = 2 / (n - s), p = -(e + t) / (e - t), f = -(n + s) / (n - s), g, _;
    if (c) g = 1 / (a - r), _ = a / (a - r);
    else if (o === $e) g = -2 / (a - r), _ = -(a + r) / (a - r);
    else if (o === us) g = -1 / (a - r), _ = -r / (a - r);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = h, l[4] = 0, l[8] = 0, l[12] = p, l[1] = 0, l[5] = u, l[9] = 0, l[13] = f, l[2] = 0, l[6] = 0, l[10] = g, l[14] = _, l[3] = 0,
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
}, hi = new R(), Ye = new Kt(), Ru = new R(0, 0, 0), Iu = new R(1, 1, 1), Rn = new R(), er = new R(), Ne = new R(), gc = new Kt(), _c = new ln(),
 Le = class i7 {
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
    let s = t.elements, r = s[0], a = s[4], o = s[8], c = s[1], l = s[5], h = s[9], u = s[2], p = s[6], f = s[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Wt(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(p,
 l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Wt(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-u,
 r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Wt(p, -1, 1)), Math.abs(p) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, l)) : (this._y = 0,
 this._z = Math.atan2(c, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Wt(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(p, f), this._z = Math.atan2(c, r)) : (this._x = 0,
 this._z = Math.atan2(-a, l));
        break;
      case "YZX":
        this._z = Math.asin(Wt(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-h, l), this._y = Math.atan2(-u, r)) : (this._x = 0,
 this._y = Math.atan2(o, f));
        break;
      case "XZY":
        this._z = Math.asin(-Wt(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(p, l), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h,
 f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return gc.makeRotationFromQuaternion(t), this.setFromRotationMatrix(gc, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return _c.setFromEuler(this), this.setFromQuaternion(_c, t);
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
Le.DEFAULT_ORDER = "XYZ";
var wi = class {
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
}, Pu = 0, xc = new R(), ui = new ln(), mn = new Kt(), nr = new R(), $i = new R(), Lu = new R(), Du = new ln(), vc = new R(1, 0, 0), yc = new R(0,
 1, 0), Mc = new R(0, 0, 1), Sc = { type: "added" }, Uu = { type: "removed" }, di = { type: "childadded", child: null }, Go = { type: "childremoved",
 child: null }, me = class i8 extends Mn {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: Pu++ }), this.uuid = xn(), this.name = "", this.type = "Object3D",
 this.parent = null, this.children = [], this.up = i8.DEFAULT_UP.clone();
    let t = new R(), e = new Le(), n = new ln(), s = new R(1, 1, 1);
    function r() {
      n.setFromEuler(e, false);
    }
    function a() {
      e.setFromQuaternion(n, void 0, false);
    }
    e._onChange(r), n._onChange(a), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: t }, rotation: {
 configurable: true, enumerable: true, value: e }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true,
 enumerable: true, value: s }, modelViewMatrix: { value: new Kt() }, normalMatrix: { value: new Vt() } }), this.matrix = new Kt(), this.matrixWorld = new Kt(),
 this.matrixAutoUpdate = i8.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = i8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false,
 this.layers = new wi(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0,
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
    return ui.setFromAxisAngle(t, e), this.quaternion.multiply(ui), this;
  }
  rotateOnWorldAxis(t, e) {
    return ui.setFromAxisAngle(t, e), this.quaternion.premultiply(ui), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(vc, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(yc, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(Mc, t);
  }
  translateOnAxis(t, e) {
    return xc.copy(t).applyQuaternion(this.quaternion), this.position.add(xc.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(vc, t);
  }
  translateY(t) {
    return this.translateOnAxis(yc, t);
  }
  translateZ(t) {
    return this.translateOnAxis(Mc, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(mn.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? nr.copy(t) : nr.set(t, e, n);
    let s = this.parent;
    this.updateWorldMatrix(true, false), $i.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? mn.lookAt($i, nr, this.up) : mn.lookAt(nr,
 $i, this.up), this.quaternion.setFromRotationMatrix(mn), s && (mn.extractRotation(s.matrixWorld), ui.setFromRotationMatrix(mn), this.quaternion.premultiply(ui.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(),
 t.parent = this, this.children.push(t), t.dispatchEvent(Sc), di.child = t, this.dispatchEvent(di), di.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",
 t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    let e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Uu), Go.child = t, this.dispatchEvent(Go), Go.child = null),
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
    return this.updateWorldMatrix(true, false), mn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(true, false),
 mn.multiply(t.parent.matrixWorld)), t.applyMatrix4(mn), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(false,
 true), t.dispatchEvent(Sc), di.child = t, this.dispatchEvent(di), di.child = null, this;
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
      let a = this.children[n].getObjectByProperty(t, e);
      if (a !== void 0) return a;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    let s = this.children;
    for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(true, false), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose($i, t, Lu), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose($i, Du, t), t;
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
      for (let r = 0, a = s.length; r < a; r++) s[r].updateWorldMatrix(false, true);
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
 s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.geometryInfo = this._geometryInfo.map((o) => ({
 ...o, boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0, boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0 })),
 s.instanceInfo = this._instanceInfo.map((o) => ({ ...o })), s.availableInstanceIds = this._availableInstanceIds.slice(), s.availableGeometryIds = this._availableGeometryIds.slice(),
 s.nextIndexStart = this._nextIndexStart, s.nextVertexStart = this._nextVertexStart, s.geometryCount = this._geometryCount, s.maxInstanceCount = this._maxInstanceCount,
 s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(t),
 s.indirectTexture = this._indirectTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()),
 this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));
    function r(o, c) {
      return o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(t)), c.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)),
 this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
      let o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        let c = o.shapes;
        if (Array.isArray(c)) for (let l = 0, h = c.length; l < h; l++) {
          let u = c[l];
          r(t.shapes, u);
        }
        else r(t.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons,
 this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let o = [];
      for (let c = 0, l = this.material.length; c < l; c++) o.push(r(t.materials, this.material[c]));
      s.material = o;
    } else s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        let c = this.animations[o];
        s.animations.push(r(t.animations, c));
      }
    }
    if (e) {
      let o = a(t.geometries), c = a(t.materials), l = a(t.textures), h = a(t.images), u = a(t.shapes), p = a(t.skeletons), f = a(t.animations),
 g = a(t.nodes);
      o.length > 0 && (n.geometries = o), c.length > 0 && (n.materials = c), l.length > 0 && (n.textures = l), h.length > 0 && (n.images = h),
 u.length > 0 && (n.shapes = u), p.length > 0 && (n.skeletons = p), f.length > 0 && (n.animations = f), g.length > 0 && (n.nodes = g);
    }
    return n.object = s, n;
    function a(o) {
      let c = [];
      for (let l in o) {
        let h = o[l];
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
me.DEFAULT_UP = new R(0, 1, 0);
me.DEFAULT_MATRIX_AUTO_UPDATE = true;
me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var Ze = new R(), gn = new R(), Wo = new R(), _n = new R(), fi = new R(), pi = new R(), bc = new R(), Xo = new R(), qo = new R(), Yo = new R(),
 Zo = new te(), Jo = new te(), $o = new te(), an = class i9 {
  constructor(t = new R(), e = new R(), n = new R()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, s) {
    s.subVectors(n, e), Ze.subVectors(t, e), s.cross(Ze);
    let r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  static getBarycoord(t, e, n, s, r) {
    Ze.subVectors(s, e), gn.subVectors(n, e), Wo.subVectors(t, e);
    let a = Ze.dot(Ze), o = Ze.dot(gn), c = Ze.dot(Wo), l = gn.dot(gn), h = gn.dot(Wo), u = a * l - o * o;
    if (u === 0) return r.set(0, 0, 0), null;
    let p = 1 / u, f = (l * c - o * h) * p, g = (a * h - o * c) * p;
    return r.set(1 - f - g, g, f);
  }
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, _n) === null ? false : _n.x >= 0 && _n.y >= 0 && _n.x + _n.y <= 1;
  }
  static getInterpolation(t, e, n, s, r, a, o, c) {
    return this.getBarycoord(t, e, n, s, _n) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0),
 c.addScaledVector(r, _n.x), c.addScaledVector(a, _n.y), c.addScaledVector(o, _n.z), c);
  }
  static getInterpolatedAttribute(t, e, n, s, r, a) {
    return Zo.setScalar(0), Jo.setScalar(0), $o.setScalar(0), Zo.fromBufferAttribute(t, e), Jo.fromBufferAttribute(t, n), $o.fromBufferAttribute(t,
 s), a.setScalar(0), a.addScaledVector(Zo, r.x), a.addScaledVector(Jo, r.y), a.addScaledVector($o, r.z), a;
  }
  static isFrontFacing(t, e, n, s) {
    return Ze.subVectors(n, e), gn.subVectors(t, e), Ze.cross(gn).dot(s) < 0;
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
    return Ze.subVectors(this.c, this.b), gn.subVectors(this.a, this.b), Ze.cross(gn).length() * 0.5;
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
    let n = this.a, s = this.b, r = this.c, a, o;
    fi.subVectors(s, n), pi.subVectors(r, n), Xo.subVectors(t, n);
    let c = fi.dot(Xo), l = pi.dot(Xo);
    if (c <= 0 && l <= 0) return e.copy(n);
    qo.subVectors(t, s);
    let h = fi.dot(qo), u = pi.dot(qo);
    if (h >= 0 && u <= h) return e.copy(s);
    let p = c * u - h * l;
    if (p <= 0 && c >= 0 && h <= 0) return a = c / (c - h), e.copy(n).addScaledVector(fi, a);
    Yo.subVectors(t, r);
    let f = fi.dot(Yo), g = pi.dot(Yo);
    if (g >= 0 && f <= g) return e.copy(r);
    let _ = f * l - c * g;
    if (_ <= 0 && l >= 0 && g <= 0) return o = l / (l - g), e.copy(n).addScaledVector(pi, o);
    let m = h * g - f * u;
    if (m <= 0 && u - h >= 0 && f - g >= 0) return bc.subVectors(r, s), o = (u - h) / (u - h + (f - g)), e.copy(s).addScaledVector(bc, o);
    let d = 1 / (m + _ + p);
    return a = _ * d, o = p * d, e.copy(n).addScaledVector(fi, a).addScaledVector(pi, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}, Fh = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244,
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
 In = { h: 0, s: 0, l: 0 }, ir = { h: 0, s: 0, l: 0 };
function Ko(i30, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i30 + (t - i30) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i30 + (t - i30) * 6 * (2 / 3 - e) : i30;
}
var Ut = class {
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
  setHex(t, e = Pe) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, Jt.colorSpaceToWorking(this,
 e), this;
  }
  setRGB(t, e, n, s = Jt.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, Jt.colorSpaceToWorking(this, s), this;
  }
  setHSL(t, e, n, s = Jt.workingColorSpace) {
    if (t = Eu(t, 1), e = Wt(e, 0, 1), n = Wt(n, 0, 1), e === 0) this.r = this.g = this.b = n;
    else {
      let r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = Ko(a, r, t + 1 / 3), this.g = Ko(a, r, t), this.b = Ko(a, r, t - 1 / 3);
    }
    return Jt.colorSpaceToWorking(this, s), this;
  }
  setStyle(t, e = Pe) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r, a = s[1], o = s[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1],
 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e);
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1],
 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360,
 parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e);
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      let r = s[1], a = r.length;
      if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e);
      if (a === 6) return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0) return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Pe) {
    let n = Fh[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = vn(t.r), this.g = vn(t.g), this.b = vn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = bi(t.r), this.g = bi(t.g), this.b = bi(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Pe) {
    return Jt.workingToColorSpace(ye.copy(this), t), Math.round(Wt(ye.r * 255, 0, 255)) * 65536 + Math.round(Wt(ye.g * 255, 0, 255)) * 256 + Math.round(Wt(ye.b * 255,
 0, 255));
  }
  getHexString(t = Pe) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = Jt.workingColorSpace) {
    Jt.workingToColorSpace(ye.copy(this), e);
    let n = ye.r, s = ye.g, r = ye.b, a = Math.max(n, s, r), o = Math.min(n, s, r), c, l, h = (o + a) / 2;
    if (o === a) c = 0, l = 0;
    else {
      let u = a - o;
      switch (l = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
        case n:
          c = (s - r) / u + (s < r ? 6 : 0);
          break;
        case s:
          c = (r - n) / u + 2;
          break;
        case r:
          c = (n - s) / u + 4;
          break;
      }
      c /= 6;
    }
    return t.h = c, t.s = l, t.l = h, t;
  }
  getRGB(t, e = Jt.workingColorSpace) {
    return Jt.workingToColorSpace(ye.copy(this), e), t.r = ye.r, t.g = ye.g, t.b = ye.b, t;
  }
  getStyle(t = Pe) {
    Jt.workingToColorSpace(ye.copy(this), t);
    let e = ye.r, n = ye.g, s = ye.b;
    return t !== Pe ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(In), this.setHSL(In.h + t, In.s + e, In.l + n);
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
    this.getHSL(In), t.getHSL(ir);
    let n = Do(In.h, ir.h, e), s = Do(In.s, ir.s, e), r = Do(In.l, ir.l, e);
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
}, ye = new Ut();
Ut.NAMES = Fh;
var Nu = 0, Oe = class extends Mn {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: Nu++ }), this.uuid = xn(), this.name = "", this.type = "Material",
 this.blending = qn, this.side = yn, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Ir,
 this.blendDst = Pr, this.blendEquation = Un, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Ut(0,
 0, 0), this.blendAlpha = 0, this.depthFunc = Yn, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = dl,
 this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Xn, this.stencilZFail = Xn, this.stencilZPass = Xn, this.stencilWrite = false,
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
 this.blending !== qn && (n.blending = this.blending), this.side !== yn && (n.side = this.side), this.vertexColors === true && (n.vertexColors = true),
 this.opacity < 1 && (n.opacity = this.opacity), this.transparent === true && (n.transparent = true), this.blendSrc !== Ir && (n.blendSrc = this.blendSrc),
 this.blendDst !== Pr && (n.blendDst = this.blendDst), this.blendEquation !== Un && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
 this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha),
 this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
 this.depthFunc !== Yn && (n.depthFunc = this.depthFunc), this.depthTest === false && (n.depthTest = this.depthTest), this.depthWrite === false && (n.depthWrite = this.depthWrite),
 this.colorWrite === false && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask),
 this.stencilFunc !== dl && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask),
 this.stencilFail !== Xn && (n.stencilFail = this.stencilFail), this.stencilZFail !== Xn && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== Xn && (n.stencilZPass = this.stencilZPass),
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
      let a = [];
      for (let o in r) {
        let c = r[o];
        delete c.metadata, a.push(c);
      }
      return a;
    }
    if (e) {
      let r = s(t.textures), a = s(t.images);
      r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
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
}, Ci = class extends Oe {
  constructor(t) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new Ut(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Le(),
 this.combine = Bs, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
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
var pe = new R(), sr = new nt(), Fu = 0, Te = class {
  constructor(t, e, n = false) {
    if (Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: Fu++ }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0,
 this.normalized = n, this.usage = Ur, this.updateRanges = [], this.gpuType = nn, this.version = 0;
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
    if (this.itemSize === 2) for (let e = 0, n = this.count; e < n; e++) sr.fromBufferAttribute(this, e), sr.applyMatrix3(t), this.setXY(e, sr.x,
 sr.y);
    else if (this.itemSize === 3) for (let e = 0, n = this.count; e < n; e++) pe.fromBufferAttribute(this, e), pe.applyMatrix3(t), this.setXYZ(e,
 pe.x, pe.y, pe.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++) pe.fromBufferAttribute(this, e), pe.applyMatrix4(t), this.setXYZ(e, pe.x, pe.y, pe.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++) pe.fromBufferAttribute(this, e), pe.applyNormalMatrix(t), this.setXYZ(e, pe.x, pe.y, pe.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++) pe.fromBufferAttribute(this, e), pe.transformDirection(t), this.setXYZ(e, pe.x, pe.y, pe.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = rn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = ie(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = rn(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = ie(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = rn(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = ie(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = rn(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = ie(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = rn(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = ie(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = ie(e, this.array), n = ie(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n,
 this;
  }
  setXYZ(t, e, n, s) {
    return t *= this.itemSize, this.normalized && (e = ie(e, this.array), n = ie(n, this.array), s = ie(s, this.array)), this.array[t + 0] = e,
 this.array[t + 1] = n, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t *= this.itemSize, this.normalized && (e = ie(e, this.array), n = ie(n, this.array), s = ie(s, this.array), r = ie(r, this.array)),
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
    return this.name !== "" && (t.name = this.name), this.usage !== Ur && (t.usage = this.usage), t;
  }
};
var ps = class extends Te {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
};
var ms = class extends Te {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
};
var Gt = class extends Te {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}, Ou = 0, He = new Kt(), Qo = new me(), mi = new R(), Fe = new je(), Ki = new je(), xe = new R(), fe = class i10 extends Mn {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: Ou++ }), this.uuid = xn(), this.name = "", this.type = "BufferGeometry",
 this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [],
 this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Ol(t) ? ms : ps)(t, 1) : this.index = t, this;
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
      let r = new Vt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = true;
    }
    let s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(),
 this;
  }
  applyQuaternion(t) {
    return He.makeRotationFromQuaternion(t), this.applyMatrix4(He), this;
  }
  rotateX(t) {
    return He.makeRotationX(t), this.applyMatrix4(He), this;
  }
  rotateY(t) {
    return He.makeRotationY(t), this.applyMatrix4(He), this;
  }
  rotateZ(t) {
    return He.makeRotationZ(t), this.applyMatrix4(He), this;
  }
  translate(t, e, n) {
    return He.makeTranslation(t, e, n), this.applyMatrix4(He), this;
  }
  scale(t, e, n) {
    return He.makeScale(t, e, n), this.applyMatrix4(He), this;
  }
  lookAt(t) {
    return Qo.lookAt(t), Qo.updateMatrix(), this.applyMatrix4(Qo.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(mi).negate(), this.translate(mi.x, mi.y, mi.z), this;
  }
  setFromPoints(t) {
    let e = this.getAttribute("position");
    if (e === void 0) {
      let n = [];
      for (let s = 0, r = t.length; s < r; s++) {
        let a = t[s];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new Gt(n, 3));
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
    this.boundingBox === null && (this.boundingBox = new je());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new R(-1 / 0,
 -1 / 0, -1 / 0), new R(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e) for (let n = 0, s = e.length; n < s; n++) {
        let r = e[n];
        Fe.setFromBufferAttribute(r), this.morphTargetsRelative ? (xe.addVectors(this.boundingBox.min, Fe.min), this.boundingBox.expandByPoint(xe),
 xe.addVectors(this.boundingBox.max, Fe.max), this.boundingBox.expandByPoint(xe)) : (this.boundingBox.expandByPoint(Fe.min), this.boundingBox.expandByPoint(Fe.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
 this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new cn());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new R(),
 1 / 0);
      return;
    }
    if (t) {
      let n = this.boundingSphere.center;
      if (Fe.setFromBufferAttribute(t), e) for (let r = 0, a = e.length; r < a; r++) {
        let o = e[r];
        Ki.setFromBufferAttribute(o), this.morphTargetsRelative ? (xe.addVectors(Fe.min, Ki.min), Fe.expandByPoint(xe), xe.addVectors(Fe.max,
 Ki.max), Fe.expandByPoint(xe)) : (Fe.expandByPoint(Ki.min), Fe.expandByPoint(Ki.max));
      }
      Fe.getCenter(n);
      let s = 0;
      for (let r = 0, a = t.count; r < a; r++) xe.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(xe));
      if (e) for (let r = 0, a = e.length; r < a; r++) {
        let o = e[r], c = this.morphTargetsRelative;
        for (let l = 0, h = o.count; l < h; l++) xe.fromBufferAttribute(o, l), c && (mi.fromBufferAttribute(t, l), xe.add(mi)), s = Math.max(s,
 n.distanceToSquared(xe));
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
    this.hasAttribute("tangent") === false && this.setAttribute("tangent", new Te(new Float32Array(4 * n.count), 4));
    let a = this.getAttribute("tangent"), o = [], c = [];
    for (let L = 0; L < n.count; L++) o[L] = new R(), c[L] = new R();
    let l = new R(), h = new R(), u = new R(), p = new nt(), f = new nt(), g = new nt(), _ = new R(), m = new R();
    function d(L, S, y) {
      l.fromBufferAttribute(n, L), h.fromBufferAttribute(n, S), u.fromBufferAttribute(n, y), p.fromBufferAttribute(r, L), f.fromBufferAttribute(r,
 S), g.fromBufferAttribute(r, y), h.sub(l), u.sub(l), f.sub(p), g.sub(p);
      let P = 1 / (f.x * g.y - g.x * f.y);
      isFinite(P) && (_.copy(h).multiplyScalar(g.y).addScaledVector(u, -f.y).multiplyScalar(P), m.copy(u).multiplyScalar(f.x).addScaledVector(h,
 -g.x).multiplyScalar(P), o[L].add(_), o[S].add(_), o[y].add(_), c[L].add(m), c[S].add(m), c[y].add(m));
    }
    let E = this.groups;
    E.length === 0 && (E = [{ start: 0, count: t.count }]);
    for (let L = 0, S = E.length; L < S; ++L) {
      let y = E[L], P = y.start, O = y.count;
      for (let V = P, W = P + O; V < W; V += 3) d(t.getX(V + 0), t.getX(V + 1), t.getX(V + 2));
    }
    let b = new R(), v = new R(), w = new R(), A = new R();
    function I(L) {
      w.fromBufferAttribute(s, L), A.copy(w);
      let S = o[L];
      b.copy(S), b.sub(w.multiplyScalar(w.dot(S))).normalize(), v.crossVectors(A, S);
      let P = v.dot(c[L]) < 0 ? -1 : 1;
      a.setXYZW(L, b.x, b.y, b.z, P);
    }
    for (let L = 0, S = E.length; L < S; ++L) {
      let y = E[L], P = y.start, O = y.count;
      for (let V = P, W = P + O; V < W; V += 3) I(t.getX(V + 0)), I(t.getX(V + 1)), I(t.getX(V + 2));
    }
  }
  computeVertexNormals() {
    let t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0) n = new Te(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else for (let p = 0, f = n.count; p < f; p++) n.setXYZ(p, 0, 0, 0);
      let s = new R(), r = new R(), a = new R(), o = new R(), c = new R(), l = new R(), h = new R(), u = new R();
      if (t) for (let p = 0, f = t.count; p < f; p += 3) {
        let g = t.getX(p + 0), _ = t.getX(p + 1), m = t.getX(p + 2);
        s.fromBufferAttribute(e, g), r.fromBufferAttribute(e, _), a.fromBufferAttribute(e, m), h.subVectors(a, r), u.subVectors(s, r), h.cross(u),
 o.fromBufferAttribute(n, g), c.fromBufferAttribute(n, _), l.fromBufferAttribute(n, m), o.add(h), c.add(h), l.add(h), n.setXYZ(g, o.x, o.y, o.z),
 n.setXYZ(_, c.x, c.y, c.z), n.setXYZ(m, l.x, l.y, l.z);
      }
      else for (let p = 0, f = e.count; p < f; p += 3) s.fromBufferAttribute(e, p + 0), r.fromBufferAttribute(e, p + 1), a.fromBufferAttribute(e,
 p + 2), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), n.setXYZ(p + 0, h.x, h.y, h.z), n.setXYZ(p + 1, h.x, h.y, h.z), n.setXYZ(p + 2,
 h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++) xe.fromBufferAttribute(t, e), xe.normalize(), t.setXYZ(e, xe.x, xe.y, xe.z);
  }
  toNonIndexed() {
    function t(o, c) {
      let l = o.array, h = o.itemSize, u = o.normalized, p = new l.constructor(c.length * h), f = 0, g = 0;
      for (let _ = 0, m = c.length; _ < m; _++) {
        o.isInterleavedBufferAttribute ? f = c[_] * o.data.stride + o.offset : f = c[_] * h;
        for (let d = 0; d < h; d++) p[g++] = l[f++];
      }
      return new Te(p, h, u);
    }
    if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let e = new i10(), n = this.index.array, s = this.attributes;
    for (let o in s) {
      let c = s[o], l = t(c, n);
      e.setAttribute(o, l);
    }
    let r = this.morphAttributes;
    for (let o in r) {
      let c = [], l = r[o];
      for (let h = 0, u = l.length; h < u; h++) {
        let p = l[h], f = t(p, n);
        c.push(f);
      }
      e.morphAttributes[o] = c;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    let a = this.groups;
    for (let o = 0, c = a.length; o < c; o++) {
      let l = a[o];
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
      for (let u = 0, p = l.length; u < p; u++) {
        let f = l[u];
        h.push(f.toJSON(t.data));
      }
      h.length > 0 && (s[c] = h, r = true);
    }
    r && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
    let a = this.groups;
    a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
    let o = this.boundingSphere;
    return o !== null && (t.data.boundingSphere = o.toJSON()), t;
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
      let h = [], u = r[l];
      for (let p = 0, f = u.length; p < f; p++) h.push(u[p].clone(e));
      this.morphAttributes[l] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    let a = t.groups;
    for (let l = 0, h = a.length; l < h; l++) {
      let u = a[l];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    let o = t.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    let c = t.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count,
 this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, Ec = new Kt(), Gn = new Jn(), rr = new cn(), Tc = new R(), ar = new R(), or = new R(), lr = new R(), jo = new R(), cr = new R(), Ac = new R(),
 hr = new R(), Ce = class extends me {
  constructor(t = new fe(), e = new Ci()) {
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
        for (let r = 0, a = s.length; r < a; r++) {
          let o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    let n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    let o = this.morphTargetInfluences;
    if (r && o) {
      cr.set(0, 0, 0);
      for (let c = 0, l = r.length; c < l; c++) {
        let h = o[c], u = r[c];
        h !== 0 && (jo.fromBufferAttribute(u, t), a ? cr.addScaledVector(jo, h) : cr.addScaledVector(jo.sub(e), h));
      }
      e.add(cr);
    }
    return e;
  }
  raycast(t, e) {
    let n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), rr.copy(n.boundingSphere), rr.applyMatrix4(r), Gn.copy(t.ray).recast(t.near),
 !(rr.containsPoint(Gn.origin) === false && (Gn.intersectSphere(rr, Tc) === null || Gn.origin.distanceToSquared(Tc) > (t.far - t.near) ** 2)) && (Ec.copy(r).invert(),
 Gn.copy(t.ray).applyMatrix4(Ec), !(n.boundingBox !== null && Gn.intersectsBox(n.boundingBox) === false) && this._computeIntersections(t, e,
 Gn)));
  }
  _computeIntersections(t, e, n) {
    let s, r = this.geometry, a = this.material, o = r.index, c = r.attributes.position, l = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal,
 p = r.groups, f = r.drawRange;
    if (o !== null) if (Array.isArray(a)) for (let g = 0, _ = p.length; g < _; g++) {
      let m = p[g], d = a[m.materialIndex], E = Math.max(m.start, f.start), b = Math.min(o.count, Math.min(m.start + m.count, f.start + f.count));
      for (let v = E, w = b; v < w; v += 3) {
        let A = o.getX(v), I = o.getX(v + 1), L = o.getX(v + 2);
        s = ur(this, d, t, n, l, h, u, A, I, L), s && (s.faceIndex = Math.floor(v / 3), s.face.materialIndex = m.materialIndex, e.push(s));
      }
    }
    else {
      let g = Math.max(0, f.start), _ = Math.min(o.count, f.start + f.count);
      for (let m = g, d = _; m < d; m += 3) {
        let E = o.getX(m), b = o.getX(m + 1), v = o.getX(m + 2);
        s = ur(this, a, t, n, l, h, u, E, b, v), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
      }
    }
    else if (c !== void 0) if (Array.isArray(a)) for (let g = 0, _ = p.length; g < _; g++) {
      let m = p[g], d = a[m.materialIndex], E = Math.max(m.start, f.start), b = Math.min(c.count, Math.min(m.start + m.count, f.start + f.count));
      for (let v = E, w = b; v < w; v += 3) {
        let A = v, I = v + 1, L = v + 2;
        s = ur(this, d, t, n, l, h, u, A, I, L), s && (s.faceIndex = Math.floor(v / 3), s.face.materialIndex = m.materialIndex, e.push(s));
      }
    }
    else {
      let g = Math.max(0, f.start), _ = Math.min(c.count, f.start + f.count);
      for (let m = g, d = _; m < d; m += 3) {
        let E = m, b = m + 1, v = m + 2;
        s = ur(this, a, t, n, l, h, u, E, b, v), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
      }
    }
  }
};
function Bu(i30, t, e, n, s, r, a, o) {
  let c;
  if (t.side === Re ? c = n.intersectTriangle(a, r, s, true, o) : c = n.intersectTriangle(s, r, a, t.side === yn, o), c === null) return null;
  hr.copy(o), hr.applyMatrix4(i30.matrixWorld);
  let l = e.ray.origin.distanceTo(hr);
  return l < e.near || l > e.far ? null : { distance: l, point: hr.clone(), object: i30 };
}
function ur(i30, t, e, n, s, r, a, o, c, l) {
  i30.getVertexPosition(o, ar), i30.getVertexPosition(c, or), i30.getVertexPosition(l, lr);
  let h = Bu(i30, t, e, n, ar, or, lr, Ac);
  if (h) {
    let u = new R();
    an.getBarycoord(Ac, ar, or, lr, u), s && (h.uv = an.getInterpolatedAttribute(s, o, c, l, u, new nt())), r && (h.uv1 = an.getInterpolatedAttribute(r,
 o, c, l, u, new nt())), a && (h.normal = an.getInterpolatedAttribute(a, o, c, l, u, new R()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    let p = { a: o, b: c, c: l, normal: new R(), materialIndex: 0 };
    an.getNormal(ar, or, lr, p.normal), h.face = p, h.barycoord = u;
  }
  return h;
}
var Sn = class i11 extends fe {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: t, height: e, depth: n, widthSegments: s, heightSegments: r, depthSegments: a };
    let o = this;
    s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
    let c = [], l = [], h = [], u = [], p = 0, f = 0;
    g("z", "y", "x", -1, -1, n, e, t, a, r, 0), g("z", "y", "x", 1, -1, n, e, -t, a, r, 1), g("x", "z", "y", 1, 1, t, n, e, s, a, 2), g("x",
 "z", "y", 1, -1, t, n, -e, s, a, 3), g("x", "y", "z", 1, -1, t, e, n, s, r, 4), g("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(c),
 this.setAttribute("position", new Gt(l, 3)), this.setAttribute("normal", new Gt(h, 3)), this.setAttribute("uv", new Gt(u, 2));
    function g(_, m, d, E, b, v, w, A, I, L, S) {
      let y = v / I, P = w / L, O = v / 2, V = w / 2, W = A / 2, q = I + 1, G = L + 1, et = 0, H = 0, ut = new R();
      for (let _t = 0; _t < G; _t++) {
        let yt = _t * P - V;
        for (let zt = 0; zt < q; zt++) {
          let Yt = zt * y - O;
          ut[_] = Yt * E, ut[m] = yt * b, ut[d] = W, l.push(ut.x, ut.y, ut.z), ut[_] = 0, ut[m] = 0, ut[d] = A > 0 ? 1 : -1, h.push(ut.x, ut.y,
 ut.z), u.push(zt / I), u.push(1 - _t / L), et += 1;
        }
      }
      for (let _t = 0; _t < L; _t++) for (let yt = 0; yt < I; yt++) {
        let zt = p + yt + q * _t, Yt = p + yt + q * (_t + 1), jt = p + (yt + 1) + q * (_t + 1), Zt = p + (yt + 1) + q * _t;
        c.push(zt, Yt, Zt), c.push(Yt, jt, Zt), H += 6;
      }
      o.addGroup(f, H, S), f += H, p += et;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i11(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
};
function ti(i30) {
  let t = {};
  for (let e in i30) {
    t[e] = {};
    for (let n in i30[e]) {
      let s = i30[e][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),
 t[e][n] = null) : t[e][n] = s.clone() : Array.isArray(s) ? t[e][n] = s.slice() : t[e][n] = s;
    }
  }
  return t;
}
function Se(i30) {
  let t = {};
  for (let e = 0; e < i30.length; e++) {
    let n = ti(i30[e]);
    for (let s in n) t[s] = n[s];
  }
  return t;
}
function zu(i30) {
  let t = [];
  for (let e = 0; e < i30.length; e++) t.push(i30[e].clone());
  return t;
}
function Bl(i30) {
  let t = i30.getRenderTarget();
  return t === null ? i30.outputColorSpace : t.isXRRenderTarget === true ? t.texture.colorSpace : Jt.workingColorSpace;
}
var Oh = { clone: ti, merge: Se }, Vu = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, ku = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, Ge = class extends Oe {
  constructor(t) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Vu,
 this.fragmentShader = ku, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false,
 this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1,
 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = ti(t.uniforms), this.uniformsGroups = zu(t.uniformsGroups),
 this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog,
 this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (let s in this.uniforms) {
      let a = this.uniforms[s].value;
      a && a.isTexture ? e.uniforms[s] = { type: "t", value: a.toJSON(t).uuid } : a && a.isColor ? e.uniforms[s] = { type: "c", value: a.getHex() } : a && a.isVector2 ? e.uniforms[s] = {
 type: "v2", value: a.toArray() } : a && a.isVector3 ? e.uniforms[s] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? e.uniforms[s] = {
 type: "v4", value: a.toArray() } : a && a.isMatrix3 ? e.uniforms[s] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? e.uniforms[s] = {
 type: "m4", value: a.toArray() } : e.uniforms[s] = { value: a };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader,
 e.lights = this.lights, e.clipping = this.clipping;
    let n = {};
    for (let s in this.extensions) this.extensions[s] === true && (n[s] = true);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}, gs = class extends me {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new Kt(), this.projectionMatrix = new Kt(), this.projectionMatrixInverse = new Kt(),
 this.coordinateSystem = $e, this._reversedDepth = false;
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
}, Pn = new R(), wc = new nt(), Cc = new nt(), Me = class extends gs {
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
    this.fov = Nr * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let t = Math.tan(Rr * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return Nr * 2 * Math.atan(Math.tan(Rr * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(t, e, n) {
    Pn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(Pn.x, Pn.y).multiplyScalar(-t / Pn.z), Pn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
 n.set(Pn.x, Pn.y).multiplyScalar(-t / Pn.z);
  }
  getViewSize(t, e) {
    return this.getViewBounds(t, wc, Cc), e.subVectors(Cc, wc);
  }
  setViewOffset(t, e, n, s, r, a) {
    this.aspect = t / e, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
 this.view.enabled = true, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r,
 this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = this.near, e = t * Math.tan(Rr * 0.5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -0.5 * s, a = this.view;
    if (this.view !== null && this.view.enabled) {
      let c = a.fullWidth, l = a.fullHeight;
      r += a.offsetX * s / c, e -= a.offsetY * n / l, s *= a.width / c, n *= a.height / l;
    }
    let o = this.filmOffset;
    o !== 0 && (r += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem,
 this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus,
 e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset,
 e;
  }
}, gi = -90, _i = 1, _s = class extends me {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let s = new Me(gi, _i, t, e);
    s.layers = this.layers, this.add(s);
    let r = new Me(gi, _i, t, e);
    r.layers = this.layers, this.add(r);
    let a = new Me(gi, _i, t, e);
    a.layers = this.layers, this.add(a);
    let o = new Me(gi, _i, t, e);
    o.layers = this.layers, this.add(o);
    let c = new Me(gi, _i, t, e);
    c.layers = this.layers, this.add(c);
    let l = new Me(gi, _i, t, e);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    let t = this.coordinateSystem, e = this.children.concat(), [n, s, r, a, o, c] = e;
    for (let l of e) this.remove(l);
    if (t === $e) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0,
 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (t === us) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0,
 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (let l of e) this.add(l), l.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    let [r, a, o, c, l, h] = this.children, u = t.getRenderTarget(), p = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), g = t.xr.enabled;
    t.xr.enabled = false;
    let _ = n.texture.generateMipmaps;
    n.texture.generateMipmaps = false, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, a), t.setRenderTarget(n,
 2, s), t.render(e, o), t.setRenderTarget(n, 3, s), t.render(e, c), t.setRenderTarget(n, 4, s), t.render(e, l), n.texture.generateMipmaps = _,
 t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(u, p, f), t.xr.enabled = g, n.texture.needsPMREMUpdate = true;
  }
}, xs = class extends we {
  constructor(t = [], e = Qn, n, s, r, a, o, c, l, h) {
    super(t, e, n, s, r, a, o, c, l, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}, vs = class extends Qe {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = true;
    let n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new xs(s), this._setTextureOptions(e), this.texture.isRenderTargetTexture = true;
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
			` }, s = new Sn(5, 5, 5), r = new Ge({ name: "CubemapFromEquirect", uniforms: ti(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader,
 side: Re, blending: bn });
    r.uniforms.tEquirect.value = e;
    let a = new Ce(s, r), o = e.minFilter;
    return e.minFilter === On && (e.minFilter = Ke), new _s(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(),
 this;
  }
  clear(t, e = true, n = true, s = true) {
    let r = t.getRenderTarget();
    for (let a = 0; a < 6; a++) t.setRenderTarget(this, a), t.clear(e, n, s);
    t.setRenderTarget(r);
  }
}, Dn = class extends me {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}, Hu = { type: "move" }, Ri = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Dn(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {
}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Dn(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false,
 this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new R(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new R()),
 this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Dn(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false,
 this._grip.linearVelocity = new R(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new R()), this._grip;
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
    let s = null, r = null, a = null, o = this._targetRay, c = this._grip, l = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (l && t.hand) {
        a = true;
        for (let _ of t.hand.values()) {
          let m = e.getJointPose(_, n), d = this._getHandJoint(l, _);
          m !== null && (d.matrix.fromArray(m.transform.matrix), d.matrix.decompose(d.position, d.rotation, d.scale), d.matrixWorldNeedsUpdate = true,
 d.jointRadius = m.radius), d.visible = m !== null;
        }
        let h = l.joints["index-finger-tip"], u = l.joints["thumb-tip"], p = h.position.distanceTo(u.position), f = 0.02, g = 5e-3;
        l.inputState.pinching && p > f + g ? (l.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: t.handedness,
 target: this })) : !l.inputState.pinching && p <= f - g && (l.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: t.handedness,
 target: this }));
      } else c !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (c.matrix.fromArray(r.transform.matrix), c.matrix.decompose(c.position,
 c.rotation, c.scale), c.matrixWorldNeedsUpdate = true, r.linearVelocity ? (c.hasLinearVelocity = true, c.linearVelocity.copy(r.linearVelocity)) : c.hasLinearVelocity = false,
 r.angularVelocity ? (c.hasAngularVelocity = true, c.angularVelocity.copy(r.angularVelocity)) : c.hasAngularVelocity = false));
      o !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix),
 o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = true, s.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = false,
 s.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(Hu)));
    }
    return o !== null && (o.visible = s !== null), c !== null && (c.visible = r !== null), l !== null && (l.visible = a !== null), this;
  }
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      let n = new Dn();
      n.matrixAutoUpdate = false, n.visible = false, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}, zr = class i12 {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = true, this.name = "", this.color = new Ut(t), this.density = e;
  }
  clone() {
    return new i12(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
}, Vr = class i13 {
  constructor(t, e = 1, n = 1e3) {
    this.isFog = true, this.name = "", this.color = new Ut(t), this.near = e, this.far = n;
  }
  clone() {
    return new i13(this.color, this.near, this.far);
  }
  toJSON() {
    return { type: "Fog", name: this.name, color: this.color.getHex(), near: this.near, far: this.far };
  }
}, kr = class extends me {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0,
 this.backgroundIntensity = 1, this.backgroundRotation = new Le(), this.environmentIntensity = 1, this.environmentRotation = new Le(), this.overrideMaterial = null,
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
}, Hr = class {
  constructor(t, e) {
    this.isInterleavedBuffer = true, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = Ur, this.updateRanges = [],
 this.version = 0, this.uuid = xn();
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
    return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this;
  }
  copyAt(t, e, n) {
    t *= this.stride, n *= e.stride;
    for (let s = 0, r = this.stride; s < r; s++) this.array[t + s] = e.array[n + s];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = xn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    let e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = xn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))),
 { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride };
  }
}, Ee = new R(), ys = class i14 {
  constructor(t, e, n, s = false) {
    this.isInterleavedBufferAttribute = true, this.name = "", this.data = t, this.itemSize = e, this.offset = n, this.normalized = s;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(t) {
    this.data.needsUpdate = t;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.data.count; e < n; e++) Ee.fromBufferAttribute(this, e), Ee.applyMatrix4(t), this.setXYZ(e, Ee.x, Ee.y, Ee.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++) Ee.fromBufferAttribute(this, e), Ee.applyNormalMatrix(t), this.setXYZ(e, Ee.x, Ee.y, Ee.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++) Ee.fromBufferAttribute(this, e), Ee.transformDirection(t), this.setXYZ(e, Ee.x, Ee.y, Ee.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = rn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = ie(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = ie(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = ie(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = ie(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = ie(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = rn(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = rn(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = rn(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = rn(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ie(e, this.array), n = ie(n, this.array)), this.data.array[t + 0] = e,
 this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ie(e, this.array), n = ie(n, this.array), s = ie(s, this.array)),
 this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ie(e, this.array), n = ie(n, this.array), s = ie(s, this.array), r = ie(r,
 this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this.data.array[t + 3] = r, this;
  }
  clone(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      let e = [];
      for (let n = 0; n < this.count; n++) {
        let s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[s + r]);
      }
      return new Te(new this.array.constructor(e), this.itemSize, this.normalized);
    } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)),
 new i14(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      let e = [];
      for (let n = 0; n < this.count; n++) {
        let s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[s + r]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: e, normalized: this.normalized };
    } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)),
 { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
  }
}, Ms = class extends Oe {
  constructor(t) {
    super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new Ut(16777215), this.map = null, this.alphaMap = null,
 this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation,
 this.fog = t.fog, this;
  }
}, xi, Qi = new R(), vi = new R(), yi = new R(), Mi = new nt(), ji = new nt(), Bh = new Kt(), dr = new R(), ts = new R(), fr = new R(), Rc = new nt(),
 tl = new nt(), Ic = new nt(), Gr = class extends me {
  constructor(t = new Ms()) {
    if (super(), this.isSprite = true, this.type = "Sprite", xi === void 0) {
      xi = new fe();
      let e = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), n = new Hr(e, 5);
      xi.setIndex([0, 1, 2, 0, 2, 3]), xi.setAttribute("position", new ys(n, 3, 0, false)), xi.setAttribute("uv", new ys(n, 2, 3, false));
    }
    this.geometry = xi, this.material = t, this.center = new nt(0.5, 0.5), this.count = 1;
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), vi.setFromMatrixScale(this.matrixWorld),
 Bh.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), yi.setFromMatrixPosition(this.modelViewMatrix),
 t.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && vi.multiplyScalar(-yi.z);
    let n = this.material.rotation, s, r;
    n !== 0 && (r = Math.cos(n), s = Math.sin(n));
    let a = this.center;
    pr(dr.set(-0.5, -0.5, 0), yi, a, vi, s, r), pr(ts.set(0.5, -0.5, 0), yi, a, vi, s, r), pr(fr.set(0.5, 0.5, 0), yi, a, vi, s, r), Rc.set(0,
 0), tl.set(1, 0), Ic.set(1, 1);
    let o = t.ray.intersectTriangle(dr, ts, fr, false, Qi);
    if (o === null && (pr(ts.set(-0.5, 0.5, 0), yi, a, vi, s, r), tl.set(0, 1), o = t.ray.intersectTriangle(dr, fr, ts, false, Qi), o === null)) return;
    let c = t.ray.origin.distanceTo(Qi);
    c < t.near || c > t.far || e.push({ distance: c, point: Qi.clone(), uv: an.getInterpolation(Qi, dr, ts, fr, Rc, tl, Ic, new nt()), face: null,
 object: this });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
};
function pr(i30, t, e, n, s, r) {
  Mi.subVectors(i30, e).addScalar(0.5).multiply(n), s !== void 0 ? (ji.x = r * Mi.x - s * Mi.y, ji.y = s * Mi.x + r * Mi.y) : ji.copy(Mi), i30.copy(t),
 i30.x += ji.x, i30.y += ji.y, i30.applyMatrix4(Bh);
}
var Wr = class extends we {
  constructor(t = null, e = 1, n = 1, s, r, a, o, c, l = Ae, h = Ae, u, p) {
    super(null, a, o, c, l, h, s, r, u, p), this.isDataTexture = true, this.image = { data: t, width: e, height: n }, this.generateMipmaps = false,
 this.flipY = false, this.unpackAlignment = 1;
  }
};
var Ss = class extends Te {
  constructor(t, e, n, s = 1) {
    super(t, e, n), this.isInstancedBufferAttribute = true, this.meshPerAttribute = s;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = true, t;
  }
}, Si = new Kt(), Pc = new Kt(), mr = [], Lc = new je(), Gu = new Kt(), es = new Ce(), ns = new cn(), Xr = class extends Ce {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = true, this.instanceMatrix = new Ss(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null,
 this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++) this.setMatrixAt(s, Gu);
  }
  computeBoundingBox() {
    let t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new je()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++) this.getMatrixAt(n, Si), Lc.copy(t.boundingBox).applyMatrix4(Si), this.boundingBox.union(Lc);
  }
  computeBoundingSphere() {
    let t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new cn()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++) this.getMatrixAt(n, Si), ns.copy(t.boundingSphere).applyMatrix4(Si), this.boundingSphere.union(ns);
  }
  copy(t, e) {
    return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()),
 t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()),
 t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  getColorAt(t, e) {
    e.fromArray(this.instanceColor.array, t * 3);
  }
  getMatrixAt(t, e) {
    e.fromArray(this.instanceMatrix.array, t * 16);
  }
  getMorphAt(t, e) {
    let n = e.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, a = t * r + 1;
    for (let o = 0; o < n.length; o++) n[o] = s[a + o];
  }
  raycast(t, e) {
    let n = this.matrixWorld, s = this.count;
    if (es.geometry = this.geometry, es.material = this.material, es.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(),
 ns.copy(this.boundingSphere), ns.applyMatrix4(n), t.ray.intersectsSphere(ns) !== false)) for (let r = 0; r < s; r++) {
      this.getMatrixAt(r, Si), Pc.multiplyMatrices(n, Si), es.matrixWorld = Pc, es.raycast(t, mr);
      for (let a = 0, o = mr.length; a < o; a++) {
        let c = mr[a];
        c.instanceId = r, c.object = this, e.push(c);
      }
      mr.length = 0;
    }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new Ss(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array,
 t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    let n = e.morphTargetInfluences, s = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new Wr(new Float32Array(s * this.count), s, this.count, Ya, nn));
    let r = this.morphTexture.source.data.data, a = 0;
    for (let l = 0; l < n.length; l++) a += n[l];
    let o = this.geometry.morphTargetsRelative ? 1 : 1 - a, c = s * t;
    r[c] = o, r.set(n, c + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}, el = new R(), Wu = new R(), Xu = new Vt(), Je = class {
  constructor(t = new R(1, 0, 0), e = 0) {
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
    let s = el.subVectors(n, e).cross(Wu.subVectors(t, e)).normalize();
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
    let n = t.delta(el), s = this.normal.dot(n);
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
    let n = e || Xu.getNormalMatrix(t), s = this.coplanarPoint(el).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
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
}, Wn = new cn(), qu = new nt(0.5, 0.5), gr = new R(), Ii = class {
  constructor(t = new Je(), e = new Je(), n = new Je(), s = new Je(), r = new Je(), a = new Je()) {
    this.planes = [t, e, n, s, r, a];
  }
  set(t, e, n, s, r, a) {
    let o = this.planes;
    return o[0].copy(t), o[1].copy(e), o[2].copy(n), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
  }
  copy(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = $e, n = false) {
    let s = this.planes, r = t.elements, a = r[0], o = r[1], c = r[2], l = r[3], h = r[4], u = r[5], p = r[6], f = r[7], g = r[8], _ = r[9],
 m = r[10], d = r[11], E = r[12], b = r[13], v = r[14], w = r[15];
    if (s[0].setComponents(l - a, f - h, d - g, w - E).normalize(), s[1].setComponents(l + a, f + h, d + g, w + E).normalize(), s[2].setComponents(l + o,
 f + u, d + _, w + b).normalize(), s[3].setComponents(l - o, f - u, d - _, w - b).normalize(), n) s[4].setComponents(c, p, m, v).normalize(),
 s[5].setComponents(l - c, f - p, d - m, w - v).normalize();
    else if (s[4].setComponents(l - c, f - p, d - m, w - v).normalize(), e === $e) s[5].setComponents(l + c, f + p, d + m, w + v).normalize();
    else if (e === us) s[5].setComponents(c, p, m, v).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      let e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(Wn);
  }
  intersectsSprite(t) {
    Wn.center.set(0, 0, 0);
    let e = qu.distanceTo(t.center);
    return Wn.radius = 0.7071067811865476 + e, Wn.applyMatrix4(t.matrixWorld), this.intersectsSphere(Wn);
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
      if (gr.x = s.normal.x > 0 ? t.max.x : t.min.x, gr.y = s.normal.y > 0 ? t.max.y : t.min.y, gr.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(gr) < 0) return false;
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
var Pi = class extends Oe {
  constructor(t) {
    super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new Ut(16777215), this.map = null, this.linewidth = 1,
 this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin,
 this.fog = t.fog, this;
  }
}, qr = new R(), Yr = new R(), Dc = new Kt(), is = new Jn(), _r = new cn(), nl = new R(), Uc = new R(), Zr = class extends me {
  constructor(t = new fe(), e = new Pi()) {
    super(), this.isLine = true, this.type = "Line", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0,
 this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  computeLineDistances() {
    let t = this.geometry;
    if (t.index === null) {
      let e = t.attributes.position, n = [0];
      for (let s = 1, r = e.count; s < r; s++) qr.fromBufferAttribute(e, s - 1), Yr.fromBufferAttribute(e, s), n[s] = n[s - 1], n[s] += qr.distanceTo(Yr);
      t.setAttribute("lineDistance", new Gt(n, 1));
    } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    let n = this.geometry, s = this.matrixWorld, r = t.params.Line.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), _r.copy(n.boundingSphere), _r.applyMatrix4(s), _r.radius += r, t.ray.intersectsSphere(_r) === false) return;
    Dc.copy(s).invert(), is.copy(t.ray).applyMatrix4(Dc);
    let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = o * o, l = this.isLineSegments ? 2 : 1, h = n.index, p = n.attributes.position;
    if (h !== null) {
      let f = Math.max(0, a.start), g = Math.min(h.count, a.start + a.count);
      for (let _ = f, m = g - 1; _ < m; _ += l) {
        let d = h.getX(_), E = h.getX(_ + 1), b = xr(this, t, is, c, d, E, _);
        b && e.push(b);
      }
      if (this.isLineLoop) {
        let _ = h.getX(g - 1), m = h.getX(f), d = xr(this, t, is, c, _, m, g - 1);
        d && e.push(d);
      }
    } else {
      let f = Math.max(0, a.start), g = Math.min(p.count, a.start + a.count);
      for (let _ = f, m = g - 1; _ < m; _ += l) {
        let d = xr(this, t, is, c, _, _ + 1, _);
        d && e.push(d);
      }
      if (this.isLineLoop) {
        let _ = xr(this, t, is, c, g - 1, f, g - 1);
        _ && e.push(_);
      }
    }
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      let s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          let o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
};
function xr(i30, t, e, n, s, r, a) {
  let o = i30.geometry.attributes.position;
  if (qr.fromBufferAttribute(o, s), Yr.fromBufferAttribute(o, r), e.distanceSqToSegment(qr, Yr, nl, Uc) > n) return;
  nl.applyMatrix4(i30.matrixWorld);
  let l = t.ray.origin.distanceTo(nl);
  if (!(l < t.near || l > t.far)) return { distance: l, point: Uc.clone().applyMatrix4(i30.matrixWorld), index: a, face: null, faceIndex: null,
 barycoord: null, object: i30 };
}
var Nc = new R(), Fc = new R(), bs = class extends Zr {
  constructor(t, e) {
    super(t, e), this.isLineSegments = true, this.type = "LineSegments";
  }
  computeLineDistances() {
    let t = this.geometry;
    if (t.index === null) {
      let e = t.attributes.position, n = [];
      for (let s = 0, r = e.count; s < r; s += 2) Nc.fromBufferAttribute(e, s), Fc.fromBufferAttribute(e, s + 1), n[s] = s === 0 ? 0 : n[s - 1],
 n[s + 1] = n[s] + Nc.distanceTo(Fc);
      t.setAttribute("lineDistance", new Gt(n, 1));
    } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
};
var Es = class extends Oe {
  constructor(t) {
    super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new Ut(16777215), this.map = null, this.alphaMap = null,
 this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation,
 this.fog = t.fog, this;
  }
}, Oc = new Kt(), fl = new Jn(), vr = new cn(), yr = new R(), Jr = class extends me {
  constructor(t = new fe(), e = new Es()) {
    super(), this.isPoints = true, this.type = "Points", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0,
 this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    let n = this.geometry, s = this.matrixWorld, r = t.params.Points.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), vr.copy(n.boundingSphere), vr.applyMatrix4(s), vr.radius += r, t.ray.intersectsSphere(vr) === false) return;
    Oc.copy(s).invert(), fl.copy(t.ray).applyMatrix4(Oc);
    let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = o * o, l = n.index, u = n.attributes.position;
    if (l !== null) {
      let p = Math.max(0, a.start), f = Math.min(l.count, a.start + a.count);
      for (let g = p, _ = f; g < _; g++) {
        let m = l.getX(g);
        yr.fromBufferAttribute(u, m), Bc(yr, m, c, s, t, e, this);
      }
    } else {
      let p = Math.max(0, a.start), f = Math.min(u.count, a.start + a.count);
      for (let g = p, _ = f; g < _; g++) yr.fromBufferAttribute(u, g), Bc(yr, g, c, s, t, e, this);
    }
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      let s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          let o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
};
function Bc(i30, t, e, n, s, r, a) {
  let o = fl.distanceSqToPoint(i30);
  if (o < e) {
    let c = new R();
    fl.closestPointToPoint(i30, c), c.applyMatrix4(n);
    let l = s.ray.origin.distanceTo(c);
    if (l < s.near || l > s.far) return;
    r.push({ distance: l, distanceToRay: Math.sqrt(o), point: c, index: t, face: null, faceIndex: null, barycoord: null, object: a });
  }
}
var $r = class extends we {
  constructor(t, e, n, s, r, a, o, c, l) {
    super(t, e, n, s, r, a, o, c, l), this.isCanvasTexture = true, this.needsUpdate = true;
  }
}, Li = class extends we {
  constructor(t, e, n = Bn, s, r, a, o = Ae, c = Ae, l, h = Ei, u = 1) {
    if (h !== Ei && h !== Hi) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    let p = { width: t, height: e, depth: u };
    super(p, s, r, a, o, c, h, n, l), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.source = new Ai(Object.assign({}, t.image)), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}, Ts = class extends we {
  constructor(t = null) {
    super(), this.sourceTexture = t, this.isExternalTexture = true;
  }
  copy(t) {
    return super.copy(t), this.sourceTexture = t.sourceTexture, this;
  }
};
var Kr = class i15 extends fe {
  constructor(t = 1, e = 32, n = 0, s = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = { radius: t, segments: e, thetaStart: n, thetaLength: s }, e = Math.max(3, e);
    let r = [], a = [], o = [], c = [], l = new R(), h = new nt();
    a.push(0, 0, 0), o.push(0, 0, 1), c.push(0.5, 0.5);
    for (let u = 0, p = 3; u <= e; u++, p += 3) {
      let f = n + u / e * s;
      l.x = t * Math.cos(f), l.y = t * Math.sin(f), a.push(l.x, l.y, l.z), o.push(0, 0, 1), h.x = (a[p] / t + 1) / 2, h.y = (a[p + 1] / t + 1) / 2,
 c.push(h.x, h.y);
    }
    for (let u = 1; u <= e; u++) r.push(u, u + 1, 0);
    this.setIndex(r), this.setAttribute("position", new Gt(a, 3)), this.setAttribute("normal", new Gt(o, 3)), this.setAttribute("uv", new Gt(c,
 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i15(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}, As = class i16 extends fe {
  constructor(t = 1, e = 1, n = 1, s = 32, r = 1, a = false, o = 0, c = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: t, radiusBottom: e, height: n, radialSegments: s, heightSegments: r,
 openEnded: a, thetaStart: o, thetaLength: c };
    let l = this;
    s = Math.floor(s), r = Math.floor(r);
    let h = [], u = [], p = [], f = [], g = 0, _ = [], m = n / 2, d = 0;
    E(), a === false && (t > 0 && b(true), e > 0 && b(false)), this.setIndex(h), this.setAttribute("position", new Gt(u, 3)), this.setAttribute("normal",
 new Gt(p, 3)), this.setAttribute("uv", new Gt(f, 2));
    function E() {
      let v = new R(), w = new R(), A = 0, I = (e - t) / n;
      for (let L = 0; L <= r; L++) {
        let S = [], y = L / r, P = y * (e - t) + t;
        for (let O = 0; O <= s; O++) {
          let V = O / s, W = V * c + o, q = Math.sin(W), G = Math.cos(W);
          w.x = P * q, w.y = -y * n + m, w.z = P * G, u.push(w.x, w.y, w.z), v.set(q, I, G).normalize(), p.push(v.x, v.y, v.z), f.push(V, 1 - y),
 S.push(g++);
        }
        _.push(S);
      }
      for (let L = 0; L < s; L++) for (let S = 0; S < r; S++) {
        let y = _[S][L], P = _[S + 1][L], O = _[S + 1][L + 1], V = _[S][L + 1];
        (t > 0 || S !== 0) && (h.push(y, P, V), A += 3), (e > 0 || S !== r - 1) && (h.push(P, O, V), A += 3);
      }
      l.addGroup(d, A, 0), d += A;
    }
    function b(v) {
      let w = g, A = new nt(), I = new R(), L = 0, S = v === true ? t : e, y = v === true ? 1 : -1;
      for (let O = 1; O <= s; O++) u.push(0, m * y, 0), p.push(0, y, 0), f.push(0.5, 0.5), g++;
      let P = g;
      for (let O = 0; O <= s; O++) {
        let W = O / s * c + o, q = Math.cos(W), G = Math.sin(W);
        I.x = S * G, I.y = m * y, I.z = S * q, u.push(I.x, I.y, I.z), p.push(0, y, 0), A.x = q * 0.5 + 0.5, A.y = G * 0.5 * y + 0.5, f.push(A.x,
 A.y), g++;
      }
      for (let O = 0; O < s; O++) {
        let V = w + O, W = P + O;
        v === true ? h.push(W, W + 1, V) : h.push(W + 1, W, V), L += 3;
      }
      l.addGroup(d, L, v === true ? 1 : 2), d += L;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i16(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}, Qr = class i17 extends As {
  constructor(t = 1, e = 1, n = 32, s = 1, r = false, a = 0, o = Math.PI * 2) {
    super(0, t, e, n, s, r, a, o), this.type = "ConeGeometry", this.parameters = { radius: t, height: e, radialSegments: n, heightSegments: s,
 openEnded: r, thetaStart: a, thetaLength: o };
  }
  static fromJSON(t) {
    return new i17(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}, ws = class i18 extends fe {
  constructor(t = [], e = [], n = 1, s = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: t, indices: e, radius: n, detail: s };
    let r = [], a = [];
    o(s), l(n), h(), this.setAttribute("position", new Gt(r, 3)), this.setAttribute("normal", new Gt(r.slice(), 3)), this.setAttribute("uv",
 new Gt(a, 2)), s === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(E) {
      let b = new R(), v = new R(), w = new R();
      for (let A = 0; A < e.length; A += 3) f(e[A + 0], b), f(e[A + 1], v), f(e[A + 2], w), c(b, v, w, E);
    }
    function c(E, b, v, w) {
      let A = w + 1, I = [];
      for (let L = 0; L <= A; L++) {
        I[L] = [];
        let S = E.clone().lerp(v, L / A), y = b.clone().lerp(v, L / A), P = A - L;
        for (let O = 0; O <= P; O++) O === 0 && L === A ? I[L][O] = S : I[L][O] = S.clone().lerp(y, O / P);
      }
      for (let L = 0; L < A; L++) for (let S = 0; S < 2 * (A - L) - 1; S++) {
        let y = Math.floor(S / 2);
        S % 2 === 0 ? (p(I[L][y + 1]), p(I[L + 1][y]), p(I[L][y])) : (p(I[L][y + 1]), p(I[L + 1][y + 1]), p(I[L + 1][y]));
      }
    }
    function l(E) {
      let b = new R();
      for (let v = 0; v < r.length; v += 3) b.x = r[v + 0], b.y = r[v + 1], b.z = r[v + 2], b.normalize().multiplyScalar(E), r[v + 0] = b.x,
 r[v + 1] = b.y, r[v + 2] = b.z;
    }
    function h() {
      let E = new R();
      for (let b = 0; b < r.length; b += 3) {
        E.x = r[b + 0], E.y = r[b + 1], E.z = r[b + 2];
        let v = m(E) / 2 / Math.PI + 0.5, w = d(E) / Math.PI + 0.5;
        a.push(v, 1 - w);
      }
      g(), u();
    }
    function u() {
      for (let E = 0; E < a.length; E += 6) {
        let b = a[E + 0], v = a[E + 2], w = a[E + 4], A = Math.max(b, v, w), I = Math.min(b, v, w);
        A > 0.9 && I < 0.1 && (b < 0.2 && (a[E + 0] += 1), v < 0.2 && (a[E + 2] += 1), w < 0.2 && (a[E + 4] += 1));
      }
    }
    function p(E) {
      r.push(E.x, E.y, E.z);
    }
    function f(E, b) {
      let v = E * 3;
      b.x = t[v + 0], b.y = t[v + 1], b.z = t[v + 2];
    }
    function g() {
      let E = new R(), b = new R(), v = new R(), w = new R(), A = new nt(), I = new nt(), L = new nt();
      for (let S = 0, y = 0; S < r.length; S += 9, y += 6) {
        E.set(r[S + 0], r[S + 1], r[S + 2]), b.set(r[S + 3], r[S + 4], r[S + 5]), v.set(r[S + 6], r[S + 7], r[S + 8]), A.set(a[y + 0], a[y + 1]),
 I.set(a[y + 2], a[y + 3]), L.set(a[y + 4], a[y + 5]), w.copy(E).add(b).add(v).divideScalar(3);
        let P = m(w);
        _(A, y + 0, E, P), _(I, y + 2, b, P), _(L, y + 4, v, P);
      }
    }
    function _(E, b, v, w) {
      w < 0 && E.x === 1 && (a[b] = E.x - 1), v.x === 0 && v.z === 0 && (a[b] = w / 2 / Math.PI + 0.5);
    }
    function m(E) {
      return Math.atan2(E.z, -E.x);
    }
    function d(E) {
      return Math.atan2(-E.y, Math.sqrt(E.x * E.x + E.z * E.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i18(t.vertices, t.indices, t.radius, t.details);
  }
};
var Mr = new R(), Sr = new R(), il = new R(), br = new an(), jr = class extends fe {
  constructor(t = null, e = 1) {
    if (super(), this.type = "EdgesGeometry", this.parameters = { geometry: t, thresholdAngle: e }, t !== null) {
      let s = Math.pow(10, 4), r = Math.cos(Rr * e), a = t.getIndex(), o = t.getAttribute("position"), c = a ? a.count : o.count, l = [0, 0,
 0], h = ["a", "b", "c"], u = new Array(3), p = {}, f = [];
      for (let g = 0; g < c; g += 3) {
        a ? (l[0] = a.getX(g), l[1] = a.getX(g + 1), l[2] = a.getX(g + 2)) : (l[0] = g, l[1] = g + 1, l[2] = g + 2);
        let { a: _, b: m, c: d } = br;
        if (_.fromBufferAttribute(o, l[0]), m.fromBufferAttribute(o, l[1]), d.fromBufferAttribute(o, l[2]), br.getNormal(il), u[0] = `${Math.round(_.x * s)},${Math.round(_.y * s)},${Math.round(_.z * s)}`,
 u[1] = `${Math.round(m.x * s)},${Math.round(m.y * s)},${Math.round(m.z * s)}`, u[2] = `${Math.round(d.x * s)},${Math.round(d.y * s)},${Math.round(d.z * s)}`,
 !(u[0] === u[1] || u[1] === u[2] || u[2] === u[0])) for (let E = 0; E < 3; E++) {
          let b = (E + 1) % 3, v = u[E], w = u[b], A = br[h[E]], I = br[h[b]], L = `${v}_${w}`, S = `${w}_${v}`;
          S in p && p[S] ? (il.dot(p[S].normal) <= r && (f.push(A.x, A.y, A.z), f.push(I.x, I.y, I.z)), p[S] = null) : L in p || (p[L] = { index0: l[E],
 index1: l[b], normal: il.clone() });
        }
      }
      for (let g in p) if (p[g]) {
        let { index0: _, index1: m } = p[g];
        Mr.fromBufferAttribute(o, _), Sr.fromBufferAttribute(o, m), f.push(Mr.x, Mr.y, Mr.z), f.push(Sr.x, Sr.y, Sr.z);
      }
      this.setAttribute("position", new Gt(f, 3));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
}, Be = class {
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
    for (let a = 1; a <= t; a++) n = this.getPoint(a / t), r += n.distanceTo(s), e.push(r), s = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(t, e = null) {
    let n = this.getLengths(), s = 0, r = n.length, a;
    e ? a = e : a = t * n[r - 1];
    let o = 0, c = r - 1, l;
    for (; o <= c; ) if (s = Math.floor(o + (c - o) / 2), l = n[s] - a, l < 0) o = s + 1;
    else if (l > 0) c = s - 1;
    else {
      c = s;
      break;
    }
    if (s = c, n[s] === a) return s / (r - 1);
    let h = n[s], p = n[s + 1] - h, f = (a - h) / p;
    return (s + f) / (r - 1);
  }
  getTangent(t, e) {
    let s = t - 1e-4, r = t + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    let a = this.getPoint(s), o = this.getPoint(r), c = e || (a.isVector2 ? new nt() : new R());
    return c.copy(o).sub(a).normalize(), c;
  }
  getTangentAt(t, e) {
    let n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e = false) {
    let n = new R(), s = [], r = [], a = [], o = new R(), c = new Kt();
    for (let f = 0; f <= t; f++) {
      let g = f / t;
      s[f] = this.getTangentAt(g, new R());
    }
    r[0] = new R(), a[0] = new R();
    let l = Number.MAX_VALUE, h = Math.abs(s[0].x), u = Math.abs(s[0].y), p = Math.abs(s[0].z);
    h <= l && (l = h, n.set(1, 0, 0)), u <= l && (l = u, n.set(0, 1, 0)), p <= l && n.set(0, 0, 1), o.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0],
 o), a[0].crossVectors(s[0], r[0]);
    for (let f = 1; f <= t; f++) {
      if (r[f] = r[f - 1].clone(), a[f] = a[f - 1].clone(), o.crossVectors(s[f - 1], s[f]), o.length() > Number.EPSILON) {
        o.normalize();
        let g = Math.acos(Wt(s[f - 1].dot(s[f]), -1, 1));
        r[f].applyMatrix4(c.makeRotationAxis(o, g));
      }
      a[f].crossVectors(s[f], r[f]);
    }
    if (e === true) {
      let f = Math.acos(Wt(r[0].dot(r[t]), -1, 1));
      f /= t, s[0].dot(o.crossVectors(r[0], r[t])) > 0 && (f = -f);
      for (let g = 1; g <= t; g++) r[g].applyMatrix4(c.makeRotationAxis(s[g], f * g)), a[g].crossVectors(s[g], r[g]);
    }
    return { tangents: s, normals: r, binormals: a };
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
}, Di = class extends Be {
  constructor(t = 0, e = 0, n = 1, s = 1, r = 0, a = Math.PI * 2, o = false, c = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = s, this.aStartAngle = r,
 this.aEndAngle = a, this.aClockwise = o, this.aRotation = c;
  }
  getPoint(t, e = new nt()) {
    let n = e, s = Math.PI * 2, r = this.aEndAngle - this.aStartAngle, a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (a ? r = 0 : r = s), this.aClockwise === true && !a && (r === s ? r = -s : r = r - s);
    let o = this.aStartAngle + t * r, c = this.aX + this.xRadius * Math.cos(o), l = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      let h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), p = c - this.aX, f = l - this.aY;
      c = p * h - f * u + this.aX, l = p * u + f * h + this.aY;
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
}, ta = class extends Di {
  constructor(t, e, n, s, r, a) {
    super(t, e, n, n, s, r, a), this.isArcCurve = true, this.type = "ArcCurve";
  }
};
function zl() {
  let i30 = 0, t = 0, e = 0, n = 0;
  function s(r, a, o, c) {
    i30 = r, t = o, e = -3 * r + 3 * a - 2 * o - c, n = 2 * r - 2 * a + o + c;
  }
  return { initCatmullRom: function(r, a, o, c, l) {
    s(a, o, l * (o - r), l * (c - a));
  }, initNonuniformCatmullRom: function(r, a, o, c, l, h, u) {
    let p = (a - r) / l - (o - r) / (l + h) + (o - a) / h, f = (o - a) / h - (c - a) / (h + u) + (c - o) / u;
    p *= h, f *= h, s(a, o, p, f);
  }, calc: function(r) {
    let a = r * r, o = a * r;
    return i30 + t * r + e * a + n * o;
  } };
}
var Er = new R(), sl = new zl(), rl = new zl(), al = new zl(), ea = class extends Be {
  constructor(t = [], e = false, n = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = s;
  }
  getPoint(t, e = new R()) {
    let n = e, s = this.points, r = s.length, a = (r - (this.closed ? 0 : 1)) * t, o = Math.floor(a), c = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : c === 0 && o === r - 1 && (o = r - 2, c = 1);
    let l, h;
    this.closed || o > 0 ? l = s[(o - 1) % r] : (Er.subVectors(s[0], s[1]).add(s[0]), l = Er);
    let u = s[o % r], p = s[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = s[(o + 2) % r] : (Er.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = Er), this.curveType === "centripetal" || this.curveType === "chordal") {

      let f = this.curveType === "chordal" ? 0.5 : 0.25, g = Math.pow(l.distanceToSquared(u), f), _ = Math.pow(u.distanceToSquared(p), f), m = Math.pow(p.distanceToSquared(h),
 f);
      _ < 1e-4 && (_ = 1), g < 1e-4 && (g = _), m < 1e-4 && (m = _), sl.initNonuniformCatmullRom(l.x, u.x, p.x, h.x, g, _, m), rl.initNonuniformCatmullRom(l.y,
 u.y, p.y, h.y, g, _, m), al.initNonuniformCatmullRom(l.z, u.z, p.z, h.z, g, _, m);
    } else this.curveType === "catmullrom" && (sl.initCatmullRom(l.x, u.x, p.x, h.x, this.tension), rl.initCatmullRom(l.y, u.y, p.y, h.y, this.tension),
 al.initCatmullRom(l.z, u.z, p.z, h.z, this.tension));
    return n.set(sl.calc(c), rl.calc(c), al.calc(c)), n;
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
      this.points.push(new R().fromArray(s));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
};
function zc(i30, t, e, n, s) {
  let r = (n - t) * 0.5, a = (s - e) * 0.5, o = i30 * i30, c = i30 * o;
  return (2 * e - 2 * n + r + a) * c + (-3 * e + 3 * n - 2 * r - a) * o + r * i30 + e;
}
function Yu(i30, t) {
  let e = 1 - i30;
  return e * e * t;
}
function Zu(i30, t) {
  return 2 * (1 - i30) * i30 * t;
}
function Ju(i30, t) {
  return i30 * i30 * t;
}
function as(i30, t, e, n) {
  return Yu(i30, t) + Zu(i30, e) + Ju(i30, n);
}
function $u(i30, t) {
  let e = 1 - i30;
  return e * e * e * t;
}
function Ku(i30, t) {
  let e = 1 - i30;
  return 3 * e * e * i30 * t;
}
function Qu(i30, t) {
  return 3 * (1 - i30) * i30 * i30 * t;
}
function ju(i30, t) {
  return i30 * i30 * i30 * t;
}
function os(i30, t, e, n, s) {
  return $u(i30, t) + Ku(i30, e) + Qu(i30, n) + ju(i30, s);
}
var Cs = class extends Be {
  constructor(t = new nt(), e = new nt(), n = new nt(), s = new nt()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new nt()) {
    let n = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(os(t, s.x, r.x, a.x, o.x), os(t, s.y, r.y, a.y, o.y)), n;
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
}, na = class extends Be {
  constructor(t = new R(), e = new R(), n = new R(), s = new R()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new R()) {
    let n = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(os(t, s.x, r.x, a.x, o.x), os(t, s.y, r.y, a.y, o.y), os(t, s.z, r.z, a.z, o.z)), n;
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
}, Rs = class extends Be {
  constructor(t = new nt(), e = new nt()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new nt()) {
    let n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new nt()) {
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
}, ia = class extends Be {
  constructor(t = new R(), e = new R()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new R()) {
    let n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new R()) {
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
}, Is = class extends Be {
  constructor(t = new nt(), e = new nt(), n = new nt()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new nt()) {
    let n = e, s = this.v0, r = this.v1, a = this.v2;
    return n.set(as(t, s.x, r.x, a.x), as(t, s.y, r.y, a.y)), n;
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
}, sa = class extends Be {
  constructor(t = new R(), e = new R(), n = new R()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new R()) {
    let n = e, s = this.v0, r = this.v1, a = this.v2;
    return n.set(as(t, s.x, r.x, a.x), as(t, s.y, r.y, a.y), as(t, s.z, r.z, a.z)), n;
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
}, Ps = class extends Be {
  constructor(t = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new nt()) {
    let n = e, s = this.points, r = (s.length - 1) * t, a = Math.floor(r), o = r - a, c = s[a === 0 ? a : a - 1], l = s[a], h = s[a > s.length - 2 ? s.length - 1 : a + 1],
 u = s[a > s.length - 3 ? s.length - 1 : a + 2];
    return n.set(zc(o, c.x, l.x, h.x, u.x), zc(o, c.y, l.y, h.y, u.y)), n;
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
      this.points.push(new nt().fromArray(s));
    }
    return this;
  }
}, pl = Object.freeze({ __proto__: null, ArcCurve: ta, CatmullRomCurve3: ea, CubicBezierCurve: Cs, CubicBezierCurve3: na, EllipseCurve: Di, LineCurve: Rs,
 LineCurve3: ia, QuadraticBezierCurve: Is, QuadraticBezierCurve3: sa, SplineCurve: Ps }), ra = class extends Be {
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
      this.curves.push(new pl[n](e, t));
    }
    return this;
  }
  getPoint(t, e) {
    let n = t * this.getLength(), s = this.getCurveLengths(), r = 0;
    for (; r < s.length; ) {
      if (s[r] >= n) {
        let a = s[r] - n, o = this.curves[r], c = o.getLength(), l = c === 0 ? 0 : 1 - a / c;
        return o.getPointAt(l, e);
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
      let a = r[s], o = a.isEllipseCurve ? t * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? t * a.points.length : t, c = a.getPoints(o);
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
      this.curves.push(new pl[s.type]().fromJSON(s));
    }
    return this;
  }
}, Ls = class extends ra {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new nt(), t && this.setFromPoints(t);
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
    let n = new Rs(this.currentPoint.clone(), new nt(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, s) {
    let r = new Is(this.currentPoint.clone(), new nt(t, e), new nt(n, s));
    return this.curves.push(r), this.currentPoint.set(n, s), this;
  }
  bezierCurveTo(t, e, n, s, r, a) {
    let o = new Cs(this.currentPoint.clone(), new nt(t, e), new nt(n, s), new nt(r, a));
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    let e = [this.currentPoint.clone()].concat(t), n = new Ps(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, s, r, a) {
    let o = this.currentPoint.x, c = this.currentPoint.y;
    return this.absarc(t + o, e + c, n, s, r, a), this;
  }
  absarc(t, e, n, s, r, a) {
    return this.absellipse(t, e, n, n, s, r, a), this;
  }
  ellipse(t, e, n, s, r, a, o, c) {
    let l = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + l, e + h, n, s, r, a, o, c), this;
  }
  absellipse(t, e, n, s, r, a, o, c) {
    let l = new Di(t, e, n, s, r, a, o, c);
    if (this.curves.length > 0) {
      let u = l.getPoint(0);
      u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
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
}, Ui = class extends Ls {
  constructor(t) {
    super(t), this.uuid = xn(), this.type = "Shape", this.holes = [];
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
      this.holes.push(new Ls().fromJSON(s));
    }
    return this;
  }
};
function td(i30, t, e = 2) {
  let n = t && t.length, s = n ? t[0] * e : i30.length, r = zh(i30, 0, s, e, true), a = [];
  if (!r || r.next === r.prev) return a;
  let o, c, l;
  if (n && (r = rd(i30, t, r, e)), i30.length > 80 * e) {
    o = 1 / 0, c = 1 / 0;
    let h = -1 / 0, u = -1 / 0;
    for (let p = e; p < s; p += e) {
      let f = i30[p], g = i30[p + 1];
      f < o && (o = f), g < c && (c = g), f > h && (h = f), g > u && (u = g);
    }
    l = Math.max(h - o, u - c), l = l !== 0 ? 32767 / l : 0;
  }
  return Ds(r, a, e, o, c, l, 0), a;
}
function zh(i30, t, e, n, s) {
  let r;
  if (s === gd(i30, t, e, n) > 0) for (let a = t; a < e; a += n) r = Vc(a / n | 0, i30[a], i30[a + 1], r);
  else for (let a = e - n; a >= t; a -= n) r = Vc(a / n | 0, i30[a], i30[a + 1], r);
  return r && Ni(r, r.next) && (Ns(r), r = r.next), r;
}
function $n(i30, t) {
  if (!i30) return i30;
  t || (t = i30);
  let e = i30, n;
  do
    if (n = false, !e.steiner && (Ni(e, e.next) || ue(e.prev, e, e.next) === 0)) {
      if (Ns(e), e = t = e.prev, e === e.next) break;
      n = true;
    } else e = e.next;
  while (n || e !== t);
  return t;
}
function Ds(i30, t, e, n, s, r, a) {
  if (!i30) return;
  !a && r && hd(i30, n, s, r);
  let o = i30;
  for (; i30.prev !== i30.next; ) {
    let c = i30.prev, l = i30.next;
    if (r ? nd(i30, n, s, r) : ed(i30)) {
      t.push(c.i, i30.i, l.i), Ns(i30), i30 = l.next, o = l.next;
      continue;
    }
    if (i30 = l, i30 === o) {
      a ? a === 1 ? (i30 = id($n(i30), t), Ds(i30, t, e, n, s, r, 2)) : a === 2 && sd(i30, t, e, n, s, r) : Ds($n(i30), t, e, n, s, r, 1);
      break;
    }
  }
}
function ed(i30) {
  let t = i30.prev, e = i30, n = i30.next;
  if (ue(t, e, n) >= 0) return false;
  let s = t.x, r = e.x, a = n.x, o = t.y, c = e.y, l = n.y, h = Math.min(s, r, a), u = Math.min(o, c, l), p = Math.max(s, r, a), f = Math.max(o,
 c, l), g = n.next;
  for (; g !== t; ) {
    if (g.x >= h && g.x <= p && g.y >= u && g.y <= f && rs(s, o, r, c, a, l, g.x, g.y) && ue(g.prev, g, g.next) >= 0) return false;
    g = g.next;
  }
  return true;
}
function nd(i30, t, e, n) {
  let s = i30.prev, r = i30, a = i30.next;
  if (ue(s, r, a) >= 0) return false;
  let o = s.x, c = r.x, l = a.x, h = s.y, u = r.y, p = a.y, f = Math.min(o, c, l), g = Math.min(h, u, p), _ = Math.max(o, c, l), m = Math.max(h,
 u, p), d = ml(f, g, t, e, n), E = ml(_, m, t, e, n), b = i30.prevZ, v = i30.nextZ;
  for (; b && b.z >= d && v && v.z <= E; ) {
    if (b.x >= f && b.x <= _ && b.y >= g && b.y <= m && b !== s && b !== a && rs(o, h, c, u, l, p, b.x, b.y) && ue(b.prev, b, b.next) >= 0 || (b = b.prevZ,
 v.x >= f && v.x <= _ && v.y >= g && v.y <= m && v !== s && v !== a && rs(o, h, c, u, l, p, v.x, v.y) && ue(v.prev, v, v.next) >= 0)) return false;
    v = v.nextZ;
  }
  for (; b && b.z >= d; ) {
    if (b.x >= f && b.x <= _ && b.y >= g && b.y <= m && b !== s && b !== a && rs(o, h, c, u, l, p, b.x, b.y) && ue(b.prev, b, b.next) >= 0) return false;
    b = b.prevZ;
  }
  for (; v && v.z <= E; ) {
    if (v.x >= f && v.x <= _ && v.y >= g && v.y <= m && v !== s && v !== a && rs(o, h, c, u, l, p, v.x, v.y) && ue(v.prev, v, v.next) >= 0) return false;
    v = v.nextZ;
  }
  return true;
}
function id(i30, t) {
  let e = i30;
  do {
    let n = e.prev, s = e.next.next;
    !Ni(n, s) && kh(n, e, e.next, s) && Us(n, s) && Us(s, n) && (t.push(n.i, e.i, s.i), Ns(e), Ns(e.next), e = i30 = s), e = e.next;
  } while (e !== i30);
  return $n(e);
}
function sd(i30, t, e, n, s, r) {
  let a = i30;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && fd(a, o)) {
        let c = Hh(a, o);
        a = $n(a, a.next), c = $n(c, c.next), Ds(a, t, e, n, s, r, 0), Ds(c, t, e, n, s, r, 0);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== i30);
}
function rd(i30, t, e, n) {
  let s = [];
  for (let r = 0, a = t.length; r < a; r++) {
    let o = t[r] * n, c = r < a - 1 ? t[r + 1] * n : i30.length, l = zh(i30, o, c, n, false);
    l === l.next && (l.steiner = true), s.push(dd(l));
  }
  s.sort(ad);
  for (let r = 0; r < s.length; r++) e = od(s[r], e);
  return e;
}
function ad(i30, t) {
  let e = i30.x - t.x;
  if (e === 0 && (e = i30.y - t.y, e === 0)) {
    let n = (i30.next.y - i30.y) / (i30.next.x - i30.x), s = (t.next.y - t.y) / (t.next.x - t.x);
    e = n - s;
  }
  return e;
}
function od(i30, t) {
  let e = ld(i30, t);
  if (!e) return t;
  let n = Hh(e, i30);
  return $n(n, n.next), $n(e, e.next);
}
function ld(i30, t) {
  let e = t, n = i30.x, s = i30.y, r = -1 / 0, a;
  if (Ni(i30, e)) return e;
  do {
    if (Ni(i30, e.next)) return e.next;
    if (s <= e.y && s >= e.next.y && e.next.y !== e.y) {
      let u = e.x + (s - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (u <= n && u > r && (r = u, a = e.x < e.next.x ? e : e.next, u === n)) return a;
    }
    e = e.next;
  } while (e !== t);
  if (!a) return null;
  let o = a, c = a.x, l = a.y, h = 1 / 0;
  e = a;
  do {
    if (n >= e.x && e.x >= c && n !== e.x && Vh(s < l ? n : r, s, c, l, s < l ? r : n, s, e.x, e.y)) {
      let u = Math.abs(s - e.y) / (n - e.x);
      Us(e, i30) && (u < h || u === h && (e.x > a.x || e.x === a.x && cd(a, e))) && (a = e, h = u);
    }
    e = e.next;
  } while (e !== o);
  return a;
}
function cd(i30, t) {
  return ue(i30.prev, i30, t.prev) < 0 && ue(t.next, i30, i30.next) < 0;
}
function hd(i30, t, e, n) {
  let s = i30;
  do
    s.z === 0 && (s.z = ml(s.x, s.y, t, e, n)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
  while (s !== i30);
  s.prevZ.nextZ = null, s.prevZ = null, ud(s);
}
function ud(i30) {
  let t, e = 1;
  do {
    let n = i30, s;
    i30 = null;
    let r = null;
    for (t = 0; n; ) {
      t++;
      let a = n, o = 0;
      for (let l = 0; l < e && (o++, a = a.nextZ, !!a); l++) ;
      let c = e;
      for (; o > 0 || c > 0 && a; ) o !== 0 && (c === 0 || !a || n.z <= a.z) ? (s = n, n = n.nextZ, o--) : (s = a, a = a.nextZ, c--), r ? r.nextZ = s : i30 = s,
 s.prevZ = r, r = s;
      n = a;
    }
    r.nextZ = null, e *= 2;
  } while (t > 1);
  return i30;
}
function ml(i30, t, e, n, s) {
  return i30 = (i30 - e) * s | 0, t = (t - n) * s | 0, i30 = (i30 | i30 << 8) & 16711935, i30 = (i30 | i30 << 4) & 252645135, i30 = (i30 | i30 << 2) & 858993459,
 i30 = (i30 | i30 << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765,
 i30 | t << 1;
}
function dd(i30) {
  let t = i30, e = i30;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== i30);
  return e;
}
function Vh(i30, t, e, n, s, r, a, o) {
  return (s - a) * (t - o) >= (i30 - a) * (r - o) && (i30 - a) * (n - o) >= (e - a) * (t - o) && (e - a) * (r - o) >= (s - a) * (n - o);
}
function rs(i30, t, e, n, s, r, a, o) {
  return !(i30 === a && t === o) && Vh(i30, t, e, n, s, r, a, o);
}
function fd(i30, t) {
  return i30.next.i !== t.i && i30.prev.i !== t.i && !pd(i30, t) && (Us(i30, t) && Us(t, i30) && md(i30, t) && (ue(i30.prev, i30, t.prev) || ue(i30,
 t.prev, t)) || Ni(i30, t) && ue(i30.prev, i30, i30.next) > 0 && ue(t.prev, t, t.next) > 0);
}
function ue(i30, t, e) {
  return (t.y - i30.y) * (e.x - t.x) - (t.x - i30.x) * (e.y - t.y);
}
function Ni(i30, t) {
  return i30.x === t.x && i30.y === t.y;
}
function kh(i30, t, e, n) {
  let s = Ar(ue(i30, t, e)), r = Ar(ue(i30, t, n)), a = Ar(ue(e, n, i30)), o = Ar(ue(e, n, t));
  return !!(s !== r && a !== o || s === 0 && Tr(i30, e, t) || r === 0 && Tr(i30, n, t) || a === 0 && Tr(e, i30, n) || o === 0 && Tr(e, t, n));
}
function Tr(i30, t, e) {
  return t.x <= Math.max(i30.x, e.x) && t.x >= Math.min(i30.x, e.x) && t.y <= Math.max(i30.y, e.y) && t.y >= Math.min(i30.y, e.y);
}
function Ar(i30) {
  return i30 > 0 ? 1 : i30 < 0 ? -1 : 0;
}
function pd(i30, t) {
  let e = i30;
  do {
    if (e.i !== i30.i && e.next.i !== i30.i && e.i !== t.i && e.next.i !== t.i && kh(e, e.next, i30, t)) return true;
    e = e.next;
  } while (e !== i30);
  return false;
}
function Us(i30, t) {
  return ue(i30.prev, i30, i30.next) < 0 ? ue(i30, t, i30.next) >= 0 && ue(i30, i30.prev, t) >= 0 : ue(i30, t, i30.prev) < 0 || ue(i30, i30.next,
 t) < 0;
}
function md(i30, t) {
  let e = i30, n = false, s = (i30.x + t.x) / 2, r = (i30.y + t.y) / 2;
  do
    e.y > r != e.next.y > r && e.next.y !== e.y && s < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next;
  while (e !== i30);
  return n;
}
function Hh(i30, t) {
  let e = gl(i30.i, i30.x, i30.y), n = gl(t.i, t.x, t.y), s = i30.next, r = t.prev;
  return i30.next = t, t.prev = i30, e.next = s, s.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n;
}
function Vc(i30, t, e, n) {
  let s = gl(i30, t, e);
  return n ? (s.next = n.next, s.prev = n, n.next.prev = s, n.next = s) : (s.prev = s, s.next = s), s;
}
function Ns(i30) {
  i30.next.prev = i30.prev, i30.prev.next = i30.next, i30.prevZ && (i30.prevZ.nextZ = i30.nextZ), i30.nextZ && (i30.nextZ.prevZ = i30.prevZ);
}
function gl(i30, t, e) {
  return { i: i30, x: t, y: e, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
}
function gd(i30, t, e, n) {
  let s = 0;
  for (let r = t, a = e - n; r < e; r += n) s += (i30[a] - i30[r]) * (i30[r + 1] + i30[a + 1]), a = r;
  return s;
}
var _l = class {
  static triangulate(t, e, n = 2) {
    return td(t, e, n);
  }
}, on = class i19 {
  static area(t) {
    let e = t.length, n = 0;
    for (let s = e - 1, r = 0; r < e; s = r++) n += t[s].x * t[r].y - t[r].x * t[s].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return i19.area(t) < 0;
  }
  static triangulateShape(t, e) {
    let n = [], s = [], r = [];
    kc(t), Hc(n, t);
    let a = t.length;
    e.forEach(kc);
    for (let c = 0; c < e.length; c++) s.push(a), a += e[c].length, Hc(n, e[c]);
    let o = _l.triangulate(n, s);
    for (let c = 0; c < o.length; c += 3) r.push(o.slice(c, c + 3));
    return r;
  }
};
function kc(i30) {
  let t = i30.length;
  t > 2 && i30[t - 1].equals(i30[0]) && i30.pop();
}
function Hc(i30, t) {
  for (let e = 0; e < t.length; e++) i30.push(t[e].x), i30.push(t[e].y);
}
var aa = class i20 extends fe {
  constructor(t = new Ui([new nt(0.5, 0.5), new nt(-0.5, 0.5), new nt(-0.5, -0.5), new nt(0.5, -0.5)]), e = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: t, options: e }, t = Array.isArray(t) ? t : [t];
    let n = this, s = [], r = [];
    for (let o = 0, c = t.length; o < c; o++) {
      let l = t[o];
      a(l);
    }
    this.setAttribute("position", new Gt(s, 3)), this.setAttribute("uv", new Gt(r, 2)), this.computeVertexNormals();
    function a(o) {
      let c = [], l = e.curveSegments !== void 0 ? e.curveSegments : 12, h = e.steps !== void 0 ? e.steps : 1, u = e.depth !== void 0 ? e.depth : 1,
 p = e.bevelEnabled !== void 0 ? e.bevelEnabled : true, f = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2, g = e.bevelSize !== void 0 ? e.bevelSize : f - 0.1,
 _ = e.bevelOffset !== void 0 ? e.bevelOffset : 0, m = e.bevelSegments !== void 0 ? e.bevelSegments : 3, d = e.extrudePath, E = e.UVGenerator !== void 0 ? e.UVGenerator : _d,
 b, v = false, w, A, I, L;
      d && (b = d.getSpacedPoints(h), v = true, p = false, w = d.computeFrenetFrames(h, false), A = new R(), I = new R(), L = new R()), p || (m = 0,
 f = 0, g = 0, _ = 0);
      let S = o.extractPoints(l), y = S.shape, P = S.holes;
      if (!on.isClockWise(y)) {
        y = y.reverse();
        for (let j = 0, $ = P.length; j < $; j++) {
          let J = P[j];
          on.isClockWise(J) && (P[j] = J.reverse());
        }
      }
      function V(j) {
        let J = 10000000000000001e-36, Z = j[0];
        for (let ct = 1; ct <= j.length; ct++) {
          let it = ct % j.length, ht = j[it], Ot = ht.x - Z.x, Ft = ht.y - Z.y, T = Ot * Ot + Ft * Ft, x = Math.max(Math.abs(ht.x), Math.abs(ht.y),
 Math.abs(Z.x), Math.abs(Z.y)), F = J * x * x;
          if (T <= F) {
            j.splice(it, 1), ct--;
            continue;
          }
          Z = ht;
        }
      }
      V(y), P.forEach(V);
      let W = P.length, q = y;
      for (let j = 0; j < W; j++) {
        let $ = P[j];
        y = y.concat($);
      }
      function G(j, $, J) {
        return $ || console.error("THREE.ExtrudeGeometry: vec does not exist"), j.clone().addScaledVector($, J);
      }
      let et = y.length;
      function H(j, $, J) {
        let Z, ct, it, ht = j.x - $.x, Ot = j.y - $.y, Ft = J.x - j.x, T = J.y - j.y, x = ht * ht + Ot * Ot, F = ht * T - Ot * Ft;
        if (Math.abs(F) > Number.EPSILON) {
          let k = Math.sqrt(x), Q = Math.sqrt(Ft * Ft + T * T), X = $.x - Ot / k, wt = $.y + ht / k, lt = J.x - T / Q, Et = J.y + Ft / Q, Tt = ((lt - X) * T - (Et - wt) * Ft) / (ht * T - Ot * Ft);
          Z = X + ht * Tt - j.x, ct = wt + Ot * Tt - j.y;
          let st = Z * Z + ct * ct;
          if (st <= 2) return new nt(Z, ct);
          it = Math.sqrt(st / 2);
        } else {
          let k = false;
          ht > Number.EPSILON ? Ft > Number.EPSILON && (k = true) : ht < -Number.EPSILON ? Ft < -Number.EPSILON && (k = true) : Math.sign(Ot) === Math.sign(T) && (k = true),
 k ? (Z = -Ot, ct = ht, it = Math.sqrt(x)) : (Z = ht, ct = Ot, it = Math.sqrt(x / 2));
        }
        return new nt(Z / it, ct / it);
      }
      let ut = [];
      for (let j = 0, $ = q.length, J = $ - 1, Z = j + 1; j < $; j++, J++, Z++) J === $ && (J = 0), Z === $ && (Z = 0), ut[j] = H(q[j], q[J],
 q[Z]);
      let _t = [], yt, zt = ut.concat();
      for (let j = 0, $ = W; j < $; j++) {
        let J = P[j];
        yt = [];
        for (let Z = 0, ct = J.length, it = ct - 1, ht = Z + 1; Z < ct; Z++, it++, ht++) it === ct && (it = 0), ht === ct && (ht = 0), yt[Z] = H(J[Z],
 J[it], J[ht]);
        _t.push(yt), zt = zt.concat(yt);
      }
      let Yt;
      if (m === 0) Yt = on.triangulateShape(q, P);
      else {
        let j = [], $ = [];
        for (let J = 0; J < m; J++) {
          let Z = J / m, ct = f * Math.cos(Z * Math.PI / 2), it = g * Math.sin(Z * Math.PI / 2) + _;
          for (let ht = 0, Ot = q.length; ht < Ot; ht++) {
            let Ft = G(q[ht], ut[ht], it);
            Rt(Ft.x, Ft.y, -ct), Z === 0 && j.push(Ft);
          }
          for (let ht = 0, Ot = W; ht < Ot; ht++) {
            let Ft = P[ht];
            yt = _t[ht];
            let T = [];
            for (let x = 0, F = Ft.length; x < F; x++) {
              let k = G(Ft[x], yt[x], it);
              Rt(k.x, k.y, -ct), Z === 0 && T.push(k);
            }
            Z === 0 && $.push(T);
          }
        }
        Yt = on.triangulateShape(j, $);
      }
      let jt = Yt.length, Zt = g + _;
      for (let j = 0; j < et; j++) {
        let $ = p ? G(y[j], zt[j], Zt) : y[j];
        v ? (I.copy(w.normals[0]).multiplyScalar($.x), A.copy(w.binormals[0]).multiplyScalar($.y), L.copy(b[0]).add(I).add(A), Rt(L.x, L.y, L.z)) : Rt($.x,
 $.y, 0);
      }
      for (let j = 1; j <= h; j++) for (let $ = 0; $ < et; $++) {
        let J = p ? G(y[$], zt[$], Zt) : y[$];
        v ? (I.copy(w.normals[j]).multiplyScalar(J.x), A.copy(w.binormals[j]).multiplyScalar(J.y), L.copy(b[j]).add(I).add(A), Rt(L.x, L.y, L.z)) : Rt(J.x,
 J.y, u / h * j);
      }
      for (let j = m - 1; j >= 0; j--) {
        let $ = j / m, J = f * Math.cos($ * Math.PI / 2), Z = g * Math.sin($ * Math.PI / 2) + _;
        for (let ct = 0, it = q.length; ct < it; ct++) {
          let ht = G(q[ct], ut[ct], Z);
          Rt(ht.x, ht.y, u + J);
        }
        for (let ct = 0, it = P.length; ct < it; ct++) {
          let ht = P[ct];
          yt = _t[ct];
          for (let Ot = 0, Ft = ht.length; Ot < Ft; Ot++) {
            let T = G(ht[Ot], yt[Ot], Z);
            v ? Rt(T.x, T.y + b[h - 1].y, b[h - 1].x + J) : Rt(T.x, T.y, u + J);
          }
        }
      }
      Y(), tt();
      function Y() {
        let j = s.length / 3;
        if (p) {
          let $ = 0, J = et * $;
          for (let Z = 0; Z < jt; Z++) {
            let ct = Yt[Z];
            bt(ct[2] + J, ct[1] + J, ct[0] + J);
          }
          $ = h + m * 2, J = et * $;
          for (let Z = 0; Z < jt; Z++) {
            let ct = Yt[Z];
            bt(ct[0] + J, ct[1] + J, ct[2] + J);
          }
        } else {
          for (let $ = 0; $ < jt; $++) {
            let J = Yt[$];
            bt(J[2], J[1], J[0]);
          }
          for (let $ = 0; $ < jt; $++) {
            let J = Yt[$];
            bt(J[0] + et * h, J[1] + et * h, J[2] + et * h);
          }
        }
        n.addGroup(j, s.length / 3 - j, 0);
      }
      function tt() {
        let j = s.length / 3, $ = 0;
        vt(q, $), $ += q.length;
        for (let J = 0, Z = P.length; J < Z; J++) {
          let ct = P[J];
          vt(ct, $), $ += ct.length;
        }
        n.addGroup(j, s.length / 3 - j, 1);
      }
      function vt(j, $) {
        let J = j.length;
        for (; --J >= 0; ) {
          let Z = J, ct = J - 1;
          ct < 0 && (ct = j.length - 1);
          for (let it = 0, ht = h + m * 2; it < ht; it++) {
            let Ot = et * it, Ft = et * (it + 1), T = $ + Z + Ot, x = $ + ct + Ot, F = $ + ct + Ft, k = $ + Z + Ft;
            Xt(T, x, F, k);
          }
        }
      }
      function Rt(j, $, J) {
        c.push(j), c.push($), c.push(J);
      }
      function bt(j, $, J) {
        re(j), re($), re(J);
        let Z = s.length / 3, ct = E.generateTopUV(n, s, Z - 3, Z - 2, Z - 1);
        C(ct[0]), C(ct[1]), C(ct[2]);
      }
      function Xt(j, $, J, Z) {
        re(j), re($), re(Z), re($), re(J), re(Z);
        let ct = s.length / 3, it = E.generateSideWallUV(n, s, ct - 6, ct - 3, ct - 2, ct - 1);
        C(it[0]), C(it[1]), C(it[3]), C(it[1]), C(it[2]), C(it[3]);
      }
      function re(j) {
        s.push(c[j * 3 + 0]), s.push(c[j * 3 + 1]), s.push(c[j * 3 + 2]);
      }
      function C(j) {
        r.push(j.x), r.push(j.y);
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    let t = super.toJSON(), e = this.parameters.shapes, n = this.parameters.options;
    return xd(e, n, t);
  }
  static fromJSON(t, e) {
    let n = [];
    for (let r = 0, a = t.shapes.length; r < a; r++) {
      let o = e[t.shapes[r]];
      n.push(o);
    }
    let s = t.options.extrudePath;
    return s !== void 0 && (t.options.extrudePath = new pl[s.type]().fromJSON(s)), new i20(n, t.options);
  }
}, _d = { generateTopUV: function(i30, t, e, n, s) {
  let r = t[e * 3], a = t[e * 3 + 1], o = t[n * 3], c = t[n * 3 + 1], l = t[s * 3], h = t[s * 3 + 1];
  return [new nt(r, a), new nt(o, c), new nt(l, h)];
}, generateSideWallUV: function(i30, t, e, n, s, r) {
  let a = t[e * 3], o = t[e * 3 + 1], c = t[e * 3 + 2], l = t[n * 3], h = t[n * 3 + 1], u = t[n * 3 + 2], p = t[s * 3], f = t[s * 3 + 1], g = t[s * 3 + 2],
 _ = t[r * 3], m = t[r * 3 + 1], d = t[r * 3 + 2];
  return Math.abs(o - h) < Math.abs(a - l) ? [new nt(a, 1 - c), new nt(l, 1 - u), new nt(p, 1 - g), new nt(_, 1 - d)] : [new nt(o, 1 - c), new nt(h,
 1 - u), new nt(f, 1 - g), new nt(m, 1 - d)];
} };
function xd(i30, t, e) {
  if (e.shapes = [], Array.isArray(i30)) for (let n = 0, s = i30.length; n < s; n++) {
    let r = i30[n];
    e.shapes.push(r.uuid);
  }
  else e.shapes.push(i30.uuid);
  return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e;
}
var oa = class i21 extends ws {
  constructor(t = 1, e = 0) {
    let n = (1 + Math.sqrt(5)) / 2, s = [-1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, 0, 0, -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, n, 0, -1, n, 0, 1, -n,
 0, -1, -n, 0, 1], r = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3,
 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
    super(s, r, t, e), this.type = "IcosahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new i21(t.radius, t.detail);
  }
};
var la = class i22 extends ws {
  constructor(t = 1, e = 0) {
    let n = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], s = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1,
 4, 2];
    super(n, s, t, e), this.type = "OctahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new i22(t.radius, t.detail);
  }
}, Fi = class i23 extends fe {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: t, height: e, widthSegments: n, heightSegments: s };
    let r = t / 2, a = e / 2, o = Math.floor(n), c = Math.floor(s), l = o + 1, h = c + 1, u = t / o, p = e / c, f = [], g = [], _ = [], m = [];
    for (let d = 0; d < h; d++) {
      let E = d * p - a;
      for (let b = 0; b < l; b++) {
        let v = b * u - r;
        g.push(v, -E, 0), _.push(0, 0, 1), m.push(b / o), m.push(1 - d / c);
      }
    }
    for (let d = 0; d < c; d++) for (let E = 0; E < o; E++) {
      let b = E + l * d, v = E + l * (d + 1), w = E + 1 + l * (d + 1), A = E + 1 + l * d;
      f.push(b, v, A), f.push(v, w, A);
    }
    this.setIndex(f), this.setAttribute("position", new Gt(g, 3)), this.setAttribute("normal", new Gt(_, 3)), this.setAttribute("uv", new Gt(m,
 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i23(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}, ca = class i24 extends fe {
  constructor(t = 0.5, e = 1, n = 32, s = 1, r = 0, a = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = { innerRadius: t, outerRadius: e, thetaSegments: n, phiSegments: s, thetaStart: r,
 thetaLength: a }, n = Math.max(3, n), s = Math.max(1, s);
    let o = [], c = [], l = [], h = [], u = t, p = (e - t) / s, f = new R(), g = new nt();
    for (let _ = 0; _ <= s; _++) {
      for (let m = 0; m <= n; m++) {
        let d = r + m / n * a;
        f.x = u * Math.cos(d), f.y = u * Math.sin(d), c.push(f.x, f.y, f.z), l.push(0, 0, 1), g.x = (f.x / e + 1) / 2, g.y = (f.y / e + 1) / 2,
 h.push(g.x, g.y);
      }
      u += p;
    }
    for (let _ = 0; _ < s; _++) {
      let m = _ * (n + 1);
      for (let d = 0; d < n; d++) {
        let E = d + m, b = E, v = E + n + 1, w = E + n + 2, A = E + 1;
        o.push(b, v, A), o.push(v, w, A);
      }
    }
    this.setIndex(o), this.setAttribute("position", new Gt(c, 3)), this.setAttribute("normal", new Gt(l, 3)), this.setAttribute("uv", new Gt(h,
 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i24(t.innerRadius, t.outerRadius, t.thetaSegments, t.phiSegments, t.thetaStart, t.thetaLength);
  }
}, ha = class i25 extends fe {
  constructor(t = new Ui([new nt(0, 0.5), new nt(-0.5, -0.5), new nt(0.5, -0.5)]), e = 12) {
    super(), this.type = "ShapeGeometry", this.parameters = { shapes: t, curveSegments: e };
    let n = [], s = [], r = [], a = [], o = 0, c = 0;
    if (Array.isArray(t) === false) l(t);
    else for (let h = 0; h < t.length; h++) l(t[h]), this.addGroup(o, c, h), o += c, c = 0;
    this.setIndex(n), this.setAttribute("position", new Gt(s, 3)), this.setAttribute("normal", new Gt(r, 3)), this.setAttribute("uv", new Gt(a,
 2));
    function l(h) {
      let u = s.length / 3, p = h.extractPoints(e), f = p.shape, g = p.holes;
      on.isClockWise(f) === false && (f = f.reverse());
      for (let m = 0, d = g.length; m < d; m++) {
        let E = g[m];
        on.isClockWise(E) === true && (g[m] = E.reverse());
      }
      let _ = on.triangulateShape(f, g);
      for (let m = 0, d = g.length; m < d; m++) {
        let E = g[m];
        f = f.concat(E);
      }
      for (let m = 0, d = f.length; m < d; m++) {
        let E = f[m];
        s.push(E.x, E.y, 0), r.push(0, 0, 1), a.push(E.x, E.y);
      }
      for (let m = 0, d = _.length; m < d; m++) {
        let E = _[m], b = E[0] + u, v = E[1] + u, w = E[2] + u;
        n.push(b, v, w), c += 3;
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    let t = super.toJSON(), e = this.parameters.shapes;
    return vd(e, t);
  }
  static fromJSON(t, e) {
    let n = [];
    for (let s = 0, r = t.shapes.length; s < r; s++) {
      let a = e[t.shapes[s]];
      n.push(a);
    }
    return new i25(n, t.curveSegments);
  }
};
function vd(i30, t) {
  if (t.shapes = [], Array.isArray(i30)) for (let e = 0, n = i30.length; e < n; e++) {
    let s = i30[e];
    t.shapes.push(s.uuid);
  }
  else t.shapes.push(i30.uuid);
  return t;
}
var ua = class i26 extends fe {
  constructor(t = 1, e = 32, n = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: t, widthSegments: e, heightSegments: n, phiStart: s, phiLength: r, thetaStart: a,
 thetaLength: o }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    let c = Math.min(a + o, Math.PI), l = 0, h = [], u = new R(), p = new R(), f = [], g = [], _ = [], m = [];
    for (let d = 0; d <= n; d++) {
      let E = [], b = d / n, v = 0;
      d === 0 && a === 0 ? v = 0.5 / e : d === n && c === Math.PI && (v = -0.5 / e);
      for (let w = 0; w <= e; w++) {
        let A = w / e;
        u.x = -t * Math.cos(s + A * r) * Math.sin(a + b * o), u.y = t * Math.cos(a + b * o), u.z = t * Math.sin(s + A * r) * Math.sin(a + b * o),
 g.push(u.x, u.y, u.z), p.copy(u).normalize(), _.push(p.x, p.y, p.z), m.push(A + v, 1 - b), E.push(l++);
      }
      h.push(E);
    }
    for (let d = 0; d < n; d++) for (let E = 0; E < e; E++) {
      let b = h[d][E + 1], v = h[d][E], w = h[d + 1][E], A = h[d + 1][E + 1];
      (d !== 0 || a > 0) && f.push(b, v, A), (d !== n - 1 || c < Math.PI) && f.push(v, w, A);
    }
    this.setIndex(f), this.setAttribute("position", new Gt(g, 3)), this.setAttribute("normal", new Gt(_, 3)), this.setAttribute("uv", new Gt(m,
 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i26(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
};
var da = class i27 extends fe {
  constructor(t = 1, e = 0.4, n = 12, s = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: t, tube: e, radialSegments: n, tubularSegments: s, arc: r }, n = Math.floor(n),
 s = Math.floor(s);
    let a = [], o = [], c = [], l = [], h = new R(), u = new R(), p = new R();
    for (let f = 0; f <= n; f++) for (let g = 0; g <= s; g++) {
      let _ = g / s * r, m = f / n * Math.PI * 2;
      u.x = (t + e * Math.cos(m)) * Math.cos(_), u.y = (t + e * Math.cos(m)) * Math.sin(_), u.z = e * Math.sin(m), o.push(u.x, u.y, u.z), h.x = t * Math.cos(_),
 h.y = t * Math.sin(_), p.subVectors(u, h).normalize(), c.push(p.x, p.y, p.z), l.push(g / s), l.push(f / n);
    }
    for (let f = 1; f <= n; f++) for (let g = 1; g <= s; g++) {
      let _ = (s + 1) * f + g - 1, m = (s + 1) * (f - 1) + g - 1, d = (s + 1) * (f - 1) + g, E = (s + 1) * f + g;
      a.push(_, m, E), a.push(m, d, E);
    }
    this.setIndex(a), this.setAttribute("position", new Gt(o, 3)), this.setAttribute("normal", new Gt(c, 3)), this.setAttribute("uv", new Gt(l,
 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i27(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
};
var fa = class extends Oe {
  constructor(t) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new Ut(16777215),
 this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1,
 this.emissive = new Ut(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null,
 this.normalMapType = Xs, this.normalScale = new nt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0,
 this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Le(), this.envMapIntensity = 1,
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
};
var pa = class extends Oe {
  constructor(t) {
    super(), this.isMeshPhongMaterial = true, this.type = "MeshPhongMaterial", this.color = new Ut(16777215), this.specular = new Ut(1118481),
 this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Ut(0),
 this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Xs,
 this.normalScale = new nt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null,
 this.alphaMap = null, this.envMap = null, this.envMapRotation = new Le(), this.combine = Bs, this.reflectivity = 1, this.refractionRatio = 0.98,
 this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false,
 this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.specular.copy(t.specular), this.shininess = t.shininess, this.map = t.map, this.lightMap = t.lightMap,
 this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive),
 this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap,
 this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale,
 this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation),
 this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth,
 this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog,
 this;
  }
};
var ma = class extends Oe {
  constructor(t) {
    super(), this.isMeshLambertMaterial = true, this.type = "MeshLambertMaterial", this.color = new Ut(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Ut(0), this.emissiveIntensity = 1, this.emissiveMap = null,
 this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Xs, this.normalScale = new nt(1, 1), this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Le(),
 this.combine = Bs, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
 this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity,
 this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity,
 this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale),
 this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap,
 this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity,
 this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap,
 this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}, Fs = class extends Oe {
  constructor(t) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = Eh, this.map = null, this.alphaMap = null,
 this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap,
 this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth,
 this;
  }
}, ga = class extends Oe {
  constructor(t) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale,
 this.displacementBias = t.displacementBias, this;
  }
};
function wr(i30, t) {
  return !i30 || i30.constructor === t ? i30 : typeof t.BYTES_PER_ELEMENT == "number" ? new t(i30) : Array.prototype.slice.call(i30);
}
function yd(i30) {
  return ArrayBuffer.isView(i30) && !(i30 instanceof DataView);
}
var Kn = class {
  constructor(t, e, n, s) {
    this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = s !== void 0 ? s : new e.constructor(n), this.sampleValues = e, this.valueSize = n,
 this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(t) {
    let e = this.parameterPositions, n = this._cachedIndex, s = e[n], r = e[n - 1];
    n: {
      t: {
        let a;
        e: {
          i: if (!(t < s)) {
            for (let o = n + 2; ; ) {
              if (s === void 0) {
                if (t < r) break i;
                return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
              }
              if (n === o) break;
              if (r = s, s = e[++n], t < s) break t;
            }
            a = e.length;
            break e;
          }
          if (!(t >= r)) {
            let o = e[1];
            t < o && (n = 2, r = o);
            for (let c = n - 2; ; ) {
              if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (n === c) break;
              if (s = r, r = e[--n - 1], t >= r) break t;
            }
            a = n, n = 0;
            break e;
          }
          break n;
        }
        for (; n < a; ) {
          let o = n + a >>> 1;
          t < e[o] ? a = o : n = o + 1;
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
    for (let a = 0; a !== s; ++a) e[a] = n[r + a];
    return e;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {
  }
}, _a = class extends Kn {
  constructor(t, e, n, s) {
    super(t, e, n, s), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
 endingStart: cl, endingEnd: cl };
  }
  intervalChanged_(t, e, n) {
    let s = this.parameterPositions, r = t - 2, a = t + 1, o = s[r], c = s[a];
    if (o === void 0) switch (this.getSettings_().endingStart) {
      case hl:
        r = t, o = 2 * e - n;
        break;
      case ul:
        r = s.length - 2, o = e + s[r] - s[r + 1];
        break;
      default:
        r = t, o = n;
    }
    if (c === void 0) switch (this.getSettings_().endingEnd) {
      case hl:
        a = t, c = 2 * n - e;
        break;
      case ul:
        a = 1, c = n + s[1] - s[0];
        break;
      default:
        a = t - 1, c = e;
    }
    let l = (n - e) * 0.5, h = this.valueSize;
    this._weightPrev = l / (e - o), this._weightNext = l / (c - n), this._offsetPrev = r * h, this._offsetNext = a * h;
  }
  interpolate_(t, e, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = t * o, l = c - o, h = this._offsetPrev, u = this._offsetNext, p = this._weightPrev,
 f = this._weightNext, g = (n - e) / (s - e), _ = g * g, m = _ * g, d = -p * m + 2 * p * _ - p * g, E = (1 + p) * m + (-1.5 - 2 * p) * _ + (-0.5 + p) * g + 1,
 b = (-1 - f) * m + (1.5 + f) * _ + 0.5 * g, v = f * m - f * _;
    for (let w = 0; w !== o; ++w) r[w] = d * a[h + w] + E * a[l + w] + b * a[c + w] + v * a[u + w];
    return r;
  }
}, xa = class extends Kn {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  interpolate_(t, e, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = t * o, l = c - o, h = (n - e) / (s - e), u = 1 - h;
    for (let p = 0; p !== o; ++p) r[p] = a[l + p] * u + a[c + p] * h;
    return r;
  }
}, va = class extends Kn {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  interpolate_(t) {
    return this.copySampleValue_(t - 1);
  }
}, ze = class {
  constructor(t, e, n, s) {
    if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
    this.name = t, this.times = wr(e, this.TimeBufferType), this.values = wr(n, this.ValueBufferType), this.setInterpolation(s || this.DefaultInterpolation);
  }
  static toJSON(t) {
    let e = t.constructor, n;
    if (e.toJSON !== this.toJSON) n = e.toJSON(t);
    else {
      n = { name: t.name, times: wr(t.times, Array), values: wr(t.values, Array) };
      let s = t.getInterpolation();
      s !== t.DefaultInterpolation && (n.interpolation = s);
    }
    return n.type = t.ValueTypeName, n;
  }
  InterpolantFactoryMethodDiscrete(t) {
    return new va(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodLinear(t) {
    return new xa(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodSmooth(t) {
    return new _a(this.times, this.values, this.getValueSize(), t);
  }
  setInterpolation(t) {
    let e;
    switch (t) {
      case cs:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case Dr:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case Cr:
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
        return cs;
      case this.InterpolantFactoryMethodLinear:
        return Dr;
      case this.InterpolantFactoryMethodSmooth:
        return Cr;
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
    let n = this.times, s = n.length, r = 0, a = s - 1;
    for (; r !== s && n[r] < t; ) ++r;
    for (; a !== -1 && n[a] > e; ) --a;
    if (++a, r !== 0 || a !== s) {
      r >= a && (a = Math.max(a, 1), r = a - 1);
      let o = this.getValueSize();
      this.times = n.slice(r, a), this.values = this.values.slice(r * o, a * o);
    }
    return this;
  }
  validate() {
    let t = true, e = this.getValueSize();
    e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t = false);
    let n = this.times, s = this.values, r = n.length;
    r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t = false);
    let a = null;
    for (let o = 0; o !== r; o++) {
      let c = n[o];
      if (typeof c == "number" && isNaN(c)) {
        console.error("THREE.KeyframeTrack: Time is not a valid number.", this, o, c), t = false;
        break;
      }
      if (a !== null && a > c) {
        console.error("THREE.KeyframeTrack: Out of order keys.", this, o, c, a), t = false;
        break;
      }
      a = c;
    }
    if (s !== void 0 && yd(s)) for (let o = 0, c = s.length; o !== c; ++o) {
      let l = s[o];
      if (isNaN(l)) {
        console.error("THREE.KeyframeTrack: Value is not a valid number.", this, o, l), t = false;
        break;
      }
    }
    return t;
  }
  optimize() {
    let t = this.times.slice(), e = this.values.slice(), n = this.getValueSize(), s = this.getInterpolation() === Cr, r = t.length - 1, a = 1;
    for (let o = 1; o < r; ++o) {
      let c = false, l = t[o], h = t[o + 1];
      if (l !== h && (o !== 1 || l !== t[0])) if (s) c = true;
      else {
        let u = o * n, p = u - n, f = u + n;
        for (let g = 0; g !== n; ++g) {
          let _ = e[u + g];
          if (_ !== e[p + g] || _ !== e[f + g]) {
            c = true;
            break;
          }
        }
      }
      if (c) {
        if (o !== a) {
          t[a] = t[o];
          let u = o * n, p = a * n;
          for (let f = 0; f !== n; ++f) e[p + f] = e[u + f];
        }
        ++a;
      }
    }
    if (r > 0) {
      t[a] = t[r];
      for (let o = r * n, c = a * n, l = 0; l !== n; ++l) e[c + l] = e[o + l];
      ++a;
    }
    return a !== t.length ? (this.times = t.slice(0, a), this.values = e.slice(0, a * n)) : (this.times = t, this.values = e), this;
  }
  clone() {
    let t = this.times.slice(), e = this.values.slice(), n = this.constructor, s = new n(this.name, t, e);
    return s.createInterpolant = this.createInterpolant, s;
  }
};
ze.prototype.ValueTypeName = "";
ze.prototype.TimeBufferType = Float32Array;
ze.prototype.ValueBufferType = Float32Array;
ze.prototype.DefaultInterpolation = Dr;
var Nn = class extends ze {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
Nn.prototype.ValueTypeName = "bool";
Nn.prototype.ValueBufferType = Array;
Nn.prototype.DefaultInterpolation = cs;
Nn.prototype.InterpolantFactoryMethodLinear = void 0;
Nn.prototype.InterpolantFactoryMethodSmooth = void 0;
var ya = class extends ze {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
ya.prototype.ValueTypeName = "color";
var Ma = class extends ze {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
Ma.prototype.ValueTypeName = "number";
var Sa = class extends Kn {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  interpolate_(t, e, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = (n - e) / (s - e), l = t * o;
    for (let h = l + o; l !== h; l += 4) ln.slerpFlat(r, 0, a, l - o, a, l, c);
    return r;
  }
}, Os = class extends ze {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  InterpolantFactoryMethodLinear(t) {
    return new Sa(this.times, this.values, this.getValueSize(), t);
  }
};
Os.prototype.ValueTypeName = "quaternion";
Os.prototype.InterpolantFactoryMethodSmooth = void 0;
var Fn = class extends ze {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
Fn.prototype.ValueTypeName = "string";
Fn.prototype.ValueBufferType = Array;
Fn.prototype.DefaultInterpolation = cs;
Fn.prototype.InterpolantFactoryMethodLinear = void 0;
Fn.prototype.InterpolantFactoryMethodSmooth = void 0;
var ba = class extends ze {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
ba.prototype.ValueTypeName = "vector";
var Ea = class {
  constructor(t, e, n) {
    let s = this, r = false, a = 0, o = 0, c, l = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.abortController = new AbortController(), this.itemStart = function(h) {

      o++, r === false && s.onStart !== void 0 && s.onStart(h, a, o), r = true;
    }, this.itemEnd = function(h) {
      a++, s.onProgress !== void 0 && s.onProgress(h, a, o), a === o && (r = false, s.onLoad !== void 0 && s.onLoad());
    }, this.itemError = function(h) {
      s.onError !== void 0 && s.onError(h);
    }, this.resolveURL = function(h) {
      return c ? c(h) : h;
    }, this.setURLModifier = function(h) {
      return c = h, this;
    }, this.addHandler = function(h, u) {
      return l.push(h, u), this;
    }, this.removeHandler = function(h) {
      let u = l.indexOf(h);
      return u !== -1 && l.splice(u, 2), this;
    }, this.getHandler = function(h) {
      for (let u = 0, p = l.length; u < p; u += 2) {
        let f = l[u], g = l[u + 1];
        if (f.global && (f.lastIndex = 0), f.test(h)) return g;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this.abortController = new AbortController(), this;
    };
  }
}, Gh = new Ea(), Ta = class {
  constructor(t) {
    this.manager = t !== void 0 ? t : Gh, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "",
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
Ta.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var Oi = class extends me {
  constructor(t, e = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new Ut(t), this.intensity = e;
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
}, Aa = class extends Oi {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(me.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Ut(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}, ol = new Kt(), Gc = new R(), Wc = new R(), wa = class {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new nt(512,
 512), this.mapType = en, this.map = null, this.mapPass = null, this.matrix = new Kt(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new Ii(),
 this._frameExtents = new nt(1, 1), this._viewportCount = 1, this._viewports = [new te(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    let e = this.camera, n = this.matrix;
    Gc.setFromMatrixPosition(t.matrixWorld), e.position.copy(Gc), Wc.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(Wc), e.updateMatrixWorld(),
 ol.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(ol, e.coordinateSystem, e.reversedDepth),
 e.reversedDepth ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0,
 0, 1), n.multiply(ol);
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
var Xc = new Kt(), ss = new R(), ll = new R(), xl = class extends wa {
  constructor() {
    super(new Me(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new nt(4, 2), this._viewportCount = 6, this._viewports = [new te(2,
 1, 1, 1), new te(0, 1, 1, 1), new te(3, 1, 1, 1), new te(1, 1, 1, 1), new te(3, 0, 1, 1), new te(1, 0, 1, 1)], this._cubeDirections = [new R(1,
 0, 0), new R(-1, 0, 0), new R(0, 0, 1), new R(0, 0, -1), new R(0, 1, 0), new R(0, -1, 0)], this._cubeUps = [new R(0, 1, 0), new R(0, 1, 0),
 new R(0, 1, 0), new R(0, 1, 0), new R(0, 0, 1), new R(0, 0, -1)];
  }
  updateMatrices(t, e = 0) {
    let n = this.camera, s = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), ss.setFromMatrixPosition(t.matrixWorld), n.position.copy(ss), ll.copy(n.position),
 ll.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(ll), n.updateMatrixWorld(), s.makeTranslation(-ss.x, -ss.y, -ss.z), Xc.multiplyMatrices(n.projectionMatrix,
 n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Xc, n.coordinateSystem, n.reversedDepth);
  }
}, Ca = class extends Oi {
  constructor(t, e, n = 0, s = 2) {
    super(t, e), this.isPointLight = true, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new xl();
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
}, Bi = class extends gs {
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e,
 this.top = n, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far,
 this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, s, r, a) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true,
 this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a,
 this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2,
 r = n - t, a = n + t, o = s + e, c = s - e;
    if (this.view !== null && this.view.enabled) {
      let l = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += l * this.view.offsetX, a = r + l * this.view.width, o -= h * this.view.offsetY, c = o - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, c, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom,
 e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}, vl = class extends wa {
  constructor() {
    super(new Bi(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}, Ra = class extends Oi {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(me.DEFAULT_UP), this.updateMatrix(), this.target = new me(),
 this.shadow = new vl();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
};
var Ia = class extends Me {
  constructor(t = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = t;
  }
};
var Vl = "\\[\\]\\.:\\/", Md = new RegExp("[" + Vl + "]", "g"), kl = "[^" + Vl + "]", Sd = "[^" + Vl.replace("\\.", "") + "]", bd = /((?:WC+[\/:])*)/.source.replace("WC",
 kl), Ed = /(WCOD+)?/.source.replace("WCOD", Sd), Td = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", kl), Ad = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC",
 kl), wd = new RegExp("^" + bd + Ed + Td + Ad + "$"), Cd = ["material", "materials", "bones", "map"], yl = class {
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
}, le = class i28 {
  constructor(t, e, n) {
    this.path = e, this.parsedPath = n || i28.parseTrackName(e), this.node = i28.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound,
 this.setValue = this._setValue_unbound;
  }
  static create(t, e, n) {
    return t && t.isAnimationObjectGroup ? new i28.Composite(t, e, n) : new i28(t, e, n);
  }
  static sanitizeNodeName(t) {
    return t.replace(/\s/g, "_").replace(Md, "");
  }
  static parseTrackName(t) {
    let e = wd.exec(t);
    if (e === null) throw new Error("PropertyBinding: Cannot parse trackName: " + t);
    let n = { nodeName: e[2], objectName: e[3], objectIndex: e[4], propertyName: e[5], propertyIndex: e[6] }, s = n.nodeName && n.nodeName.lastIndexOf(".");
    if (s !== void 0 && s !== -1) {
      let r = n.nodeName.substring(s + 1);
      Cd.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, s), n.objectName = r);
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
        for (let a = 0; a < r.length; a++) {
          let o = r[a];
          if (o.name === e || o.uuid === e) return o;
          let c = n(o.children);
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
    if (t || (t = i28.findNode(this.rootNode, e.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable,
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
    let a = t[s];
    if (a === void 0) {
      let l = e.nodeName;
      console.error("THREE.PropertyBinding: Trying to update property for track: " + l + "." + s + " but it wasn't found.", t);
      return;
    }
    let o = this.Versioning.None;
    this.targetObject = t, t.isMaterial === true ? o = this.Versioning.NeedsUpdate : t.isObject3D === true && (o = this.Versioning.MatrixWorldNeedsUpdate);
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
      c = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = r;
    } else a.fromArray !== void 0 && a.toArray !== void 0 ? (c = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (c = this.BindingType.EntireArray,
 this.resolvedProperty = a) : this.propertyName = s;
    this.getValue = this.GetterByBindingType[c], this.setValue = this.SetterByBindingTypeAndVersioning[c][o];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
le.Composite = yl;
le.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
le.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
le.prototype.GetterByBindingType = [le.prototype._getValue_direct, le.prototype._getValue_array, le.prototype._getValue_arrayElement, le.prototype._getValue_toArray];
le.prototype.SetterByBindingTypeAndVersioning = [[le.prototype._setValue_direct, le.prototype._setValue_direct_setNeedsUpdate, le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],
 [le.prototype._setValue_array, le.prototype._setValue_array_setNeedsUpdate, le.prototype._setValue_array_setMatrixWorldNeedsUpdate], [le.prototype._setValue_arrayElement,
 le.prototype._setValue_arrayElement_setNeedsUpdate, le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [le.prototype._setValue_fromArray,
 le.prototype._setValue_fromArray_setNeedsUpdate, le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var a_ = new Float32Array(1);
var qc = new Kt(), Pa = class {
  constructor(t, e, n = 0, s = 1 / 0) {
    this.ray = new Jn(t, e), this.near = n, this.far = s, this.camera = null, this.layers = new wi(), this.params = { Mesh: {}, Line: { threshold: 1 },
 LOD: {}, Points: { threshold: 1 }, Sprite: {} };
  }
  set(t, e) {
    this.ray.set(t, e);
  }
  setFromCamera(t, e) {
    e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, 0.5).unproject(e).sub(this.ray.origin).normalize(),
 this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, (e.near + e.far) / (e.near - e.far)).unproject(e), this.ray.direction.set(0,
 0, -1).transformDirection(e.matrixWorld), this.camera = e) : console.error("THREE.Raycaster: Unsupported camera type: " + e.type);
  }
  setFromXRController(t) {
    return qc.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(qc),
 this;
  }
  intersectObject(t, e = true, n = []) {
    return Ml(t, this, n, e), n.sort(Yc), n;
  }
  intersectObjects(t, e = true, n = []) {
    for (let s = 0, r = t.length; s < r; s++) Ml(t[s], this, n, e);
    return n.sort(Yc), n;
  }
};
function Yc(i30, t) {
  return i30.distance - t.distance;
}
function Ml(i30, t, e, n) {
  let s = true;
  if (i30.layers.test(t.layers) && i30.raycast(t, e) === false && (s = false), s === true && n === true) {
    let r = i30.children;
    for (let a = 0, o = r.length; a < o; a++) Ml(r[a], t, e, true);
  }
}
var La = class extends bs {
  constructor(t = 10, e = 10, n = 4473924, s = 8947848) {
    n = new Ut(n), s = new Ut(s);
    let r = e / 2, a = t / e, o = t / 2, c = [], l = [];
    for (let p = 0, f = 0, g = -o; p <= e; p++, g += a) {
      c.push(-o, 0, g, o, 0, g), c.push(g, 0, -o, g, 0, o);
      let _ = p === r ? n : s;
      _.toArray(l, f), f += 3, _.toArray(l, f), f += 3, _.toArray(l, f), f += 3, _.toArray(l, f), f += 3;
    }
    let h = new fe();
    h.setAttribute("position", new Gt(c, 3)), h.setAttribute("color", new Gt(l, 3));
    let u = new Pi({ vertexColors: true, toneMapped: false });
    super(h, u), this.type = "GridHelper";
  }
  dispose() {
    this.geometry.dispose(), this.material.dispose();
  }
};
function Hl(i30, t, e, n) {
  let s = Rd(n);
  switch (e) {
    case Ll:
      return i30 * t;
    case Ya:
      return i30 * t / s.components * s.byteLength;
    case Za:
      return i30 * t / s.components * s.byteLength;
    case Ul:
      return i30 * t * 2 / s.components * s.byteLength;
    case Ja:
      return i30 * t * 2 / s.components * s.byteLength;
    case Dl:
      return i30 * t * 3 / s.components * s.byteLength;
    case We:
      return i30 * t * 4 / s.components * s.byteLength;
    case $a:
      return i30 * t * 4 / s.components * s.byteLength;
    case ks:
    case Hs:
      return Math.floor((i30 + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Gs:
    case Ws:
      return Math.floor((i30 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Qa:
    case to:
      return Math.max(i30, 16) * Math.max(t, 8) / 4;
    case Ka:
    case ja:
      return Math.max(i30, 8) * Math.max(t, 8) / 2;
    case eo:
    case no:
      return Math.floor((i30 + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case io:
      return Math.floor((i30 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case so:
      return Math.floor((i30 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case ro:
      return Math.floor((i30 + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case ao:
      return Math.floor((i30 + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case oo:
      return Math.floor((i30 + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case lo:
      return Math.floor((i30 + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case co:
      return Math.floor((i30 + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case ho:
      return Math.floor((i30 + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case uo:
      return Math.floor((i30 + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case fo:
      return Math.floor((i30 + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case po:
      return Math.floor((i30 + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case mo:
      return Math.floor((i30 + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case go:
      return Math.floor((i30 + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case _o:
      return Math.floor((i30 + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case xo:
      return Math.floor((i30 + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case vo:
    case yo:
    case Mo:
      return Math.ceil(i30 / 4) * Math.ceil(t / 4) * 16;
    case So:
    case bo:
      return Math.ceil(i30 / 4) * Math.ceil(t / 4) * 8;
    case Eo:
    case To:
      return Math.ceil(i30 / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function Rd(i30) {
  switch (i30) {
    case en:
    case Cl:
      return { byteLength: 1, components: 1 };
    case zi:
    case Rl:
    case Vi:
      return { byteLength: 2, components: 1 };
    case Xa:
    case qa:
      return { byteLength: 2, components: 4 };
    case Bn:
    case Wa:
    case nn:
      return { byteLength: 4, components: 1 };
    case Il:
    case Pl:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i30}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "180" } }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");
function fu() {
  let i30 = null, t = false, e = null, n = null;
  function s(r, a) {
    e(r, a), n = i30.requestAnimationFrame(s);
  }
  return { start: function() {
    t !== true && e !== null && (n = i30.requestAnimationFrame(s), t = true);
  }, stop: function() {
    i30.cancelAnimationFrame(n), t = false;
  }, setAnimationLoop: function(r) {
    e = r;
  }, setContext: function(r) {
    i30 = r;
  } };
}
function Pd(i30) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(o, c) {
    let l = o.array, h = o.usage, u = l.byteLength, p = i30.createBuffer();
    i30.bindBuffer(c, p), i30.bufferData(c, l, h), o.onUploadCallback();
    let f;
    if (l instanceof Float32Array) f = i30.FLOAT;
    else if (typeof Float16Array < "u" && l instanceof Float16Array) f = i30.HALF_FLOAT;
    else if (l instanceof Uint16Array) o.isFloat16BufferAttribute ? f = i30.HALF_FLOAT : f = i30.UNSIGNED_SHORT;
    else if (l instanceof Int16Array) f = i30.SHORT;
    else if (l instanceof Uint32Array) f = i30.UNSIGNED_INT;
    else if (l instanceof Int32Array) f = i30.INT;
    else if (l instanceof Int8Array) f = i30.BYTE;
    else if (l instanceof Uint8Array) f = i30.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray) f = i30.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
    return { buffer: p, type: f, bytesPerElement: l.BYTES_PER_ELEMENT, version: o.version, size: u };
  }
  function n(o, c, l) {
    let h = c.array, u = c.updateRanges;
    if (i30.bindBuffer(l, o), u.length === 0) i30.bufferSubData(l, 0, h);
    else {
      u.sort((f, g) => f.start - g.start);
      let p = 0;
      for (let f = 1; f < u.length; f++) {
        let g = u[p], _ = u[f];
        _.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, _.start + _.count - g.start) : (++p, u[p] = _);
      }
      u.length = p + 1;
      for (let f = 0, g = u.length; f < g; f++) {
        let _ = u[f];
        i30.bufferSubData(l, _.start * h.BYTES_PER_ELEMENT, h, _.start, _.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function s(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), t.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    let c = t.get(o);
    c && (i30.deleteBuffer(c.buffer), t.delete(o));
  }
  function a(o, c) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      let h = t.get(o);
      (!h || h.version < o.version) && t.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    let l = t.get(o);
    if (l === void 0) t.set(o, e(o, c));
    else if (l.version < o.version) {
      if (l.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(l.buffer, o, c), l.version = o.version;
    }
  }
  return { get: s, remove: r, update: a };
}
var Ld = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Dd = `#ifdef USE_ALPHAHASH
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
#endif`, Ud = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Nd = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Fd = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Od = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Bd = `#ifdef USE_AOMAP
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
#endif`, zd = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Vd = `#ifdef USE_BATCHING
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
#endif`, kd = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Hd = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Gd = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Wd = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, Xd = `#ifdef USE_IRIDESCENCE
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
#endif`, qd = `#ifdef USE_BUMPMAP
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
#endif`, Yd = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, Zd = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Jd = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, $d = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Kd = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Qd = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, jd = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, tf = `#if defined( USE_COLOR_ALPHA )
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
#endif`, ef = `#define PI 3.141592653589793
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
} // validated`, nf = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, sf = `vec3 transformedNormal = objectNormal;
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
#endif`, rf = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, af = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, of = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, lf = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, cf = "gl_FragColor = linearToOutputTexel( gl_FragColor );", hf = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, uf = `#ifdef USE_ENVMAP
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
#endif`, df = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`, ff = `#ifdef USE_ENVMAP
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
#endif`, pf = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, mf = `#ifdef USE_ENVMAP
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
#endif`, gf = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, _f = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, xf = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, vf = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, yf = `#ifdef USE_GRADIENTMAP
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
}`, Mf = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Sf = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, bf = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Ef = `uniform bool receiveShadow;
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
#endif`, Tf = `#ifdef USE_ENVMAP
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
#endif`, Af = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, wf = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Cf = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Rf = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, If = `PhysicalMaterial material;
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
#endif`, Pf = `struct PhysicalMaterial {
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
}`, Lf = `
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
#endif`, Df = `#if defined( RE_IndirectDiffuse )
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
#endif`, Uf = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Nf = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Ff = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Of = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Bf = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, zf = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Vf = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, kf = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, Hf = `#if defined( USE_POINTS_UV )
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
#endif`, Gf = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Wf = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Xf = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, qf = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Yf = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Zf = `#ifdef USE_MORPHTARGETS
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
#endif`, Jf = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, $f = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, Kf = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, Qf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, jf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, tp = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, ep = `#ifdef USE_NORMALMAP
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
#endif`, np = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, ip = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, sp = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, rp = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, ap = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, op = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, lp = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, cp = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, hp = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, up = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, dp = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, fp = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, pp = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, mp = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, gp = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, _p = `float getShadowMask() {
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
}`, xp = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, vp = `#ifdef USE_SKINNING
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
#endif`, yp = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Mp = `#ifdef USE_SKINNING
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
#endif`, Sp = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, bp = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Ep = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Tp = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, Ap = `#ifdef USE_TRANSMISSION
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
#endif`, wp = `#ifdef USE_TRANSMISSION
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
#endif`, Cp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Rp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Ip = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Pp = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, Lp = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Dp = `uniform sampler2D t2D;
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
}`, Up = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Np = `#ifdef ENVMAP_TYPE_CUBE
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
}`, Fp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Op = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Bp = `#include <common>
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
}`, zp = `#if DEPTH_PACKING == 3200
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
}`, Vp = `#define DISTANCE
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
}`, kp = `#define DISTANCE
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
}`, Hp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Gp = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Wp = `uniform float scale;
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
}`, Xp = `uniform vec3 diffuse;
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
}`, qp = `#include <common>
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
}`, Yp = `uniform vec3 diffuse;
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
}`, Zp = `#define LAMBERT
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
}`, Jp = `#define LAMBERT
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
}`, $p = `#define MATCAP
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
}`, Kp = `#define MATCAP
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
}`, Qp = `#define NORMAL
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
}`, jp = `#define NORMAL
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
}`, tm = `#define PHONG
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
}`, em = `#define PHONG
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
}`, nm = `#define STANDARD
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
}`, im = `#define STANDARD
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
}`, sm = `#define TOON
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
}`, rm = `#define TOON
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
}`, am = `uniform float size;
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
}`, om = `uniform vec3 diffuse;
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
}`, lm = `#include <common>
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
}`, cm = `uniform vec3 color;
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
}`, hm = `uniform float rotation;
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
}`, um = `uniform vec3 diffuse;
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
}`, Ht = { alphahash_fragment: Ld, alphahash_pars_fragment: Dd, alphamap_fragment: Ud, alphamap_pars_fragment: Nd, alphatest_fragment: Fd, alphatest_pars_fragment: Od,
 aomap_fragment: Bd, aomap_pars_fragment: zd, batching_pars_vertex: Vd, batching_vertex: kd, begin_vertex: Hd, beginnormal_vertex: Gd, bsdfs: Wd,
 iridescence_fragment: Xd, bumpmap_pars_fragment: qd, clipping_planes_fragment: Yd, clipping_planes_pars_fragment: Zd, clipping_planes_pars_vertex: Jd,
 clipping_planes_vertex: $d, color_fragment: Kd, color_pars_fragment: Qd, color_pars_vertex: jd, color_vertex: tf, common: ef, cube_uv_reflection_fragment: nf,
 defaultnormal_vertex: sf, displacementmap_pars_vertex: rf, displacementmap_vertex: af, emissivemap_fragment: of, emissivemap_pars_fragment: lf,
 colorspace_fragment: cf, colorspace_pars_fragment: hf, envmap_fragment: uf, envmap_common_pars_fragment: df, envmap_pars_fragment: ff, envmap_pars_vertex: pf,
 envmap_physical_pars_fragment: Tf, envmap_vertex: mf, fog_vertex: gf, fog_pars_vertex: _f, fog_fragment: xf, fog_pars_fragment: vf, gradientmap_pars_fragment: yf,
 lightmap_pars_fragment: Mf, lights_lambert_fragment: Sf, lights_lambert_pars_fragment: bf, lights_pars_begin: Ef, lights_toon_fragment: Af,
 lights_toon_pars_fragment: wf, lights_phong_fragment: Cf, lights_phong_pars_fragment: Rf, lights_physical_fragment: If, lights_physical_pars_fragment: Pf,
 lights_fragment_begin: Lf, lights_fragment_maps: Df, lights_fragment_end: Uf, logdepthbuf_fragment: Nf, logdepthbuf_pars_fragment: Ff, logdepthbuf_pars_vertex: Of,
 logdepthbuf_vertex: Bf, map_fragment: zf, map_pars_fragment: Vf, map_particle_fragment: kf, map_particle_pars_fragment: Hf, metalnessmap_fragment: Gf,
 metalnessmap_pars_fragment: Wf, morphinstance_vertex: Xf, morphcolor_vertex: qf, morphnormal_vertex: Yf, morphtarget_pars_vertex: Zf, morphtarget_vertex: Jf,
 normal_fragment_begin: $f, normal_fragment_maps: Kf, normal_pars_fragment: Qf, normal_pars_vertex: jf, normal_vertex: tp, normalmap_pars_fragment: ep,
 clearcoat_normal_fragment_begin: np, clearcoat_normal_fragment_maps: ip, clearcoat_pars_fragment: sp, iridescence_pars_fragment: rp, opaque_fragment: ap,
 packing: op, premultiplied_alpha_fragment: lp, project_vertex: cp, dithering_fragment: hp, dithering_pars_fragment: up, roughnessmap_fragment: dp,
 roughnessmap_pars_fragment: fp, shadowmap_pars_fragment: pp, shadowmap_pars_vertex: mp, shadowmap_vertex: gp, shadowmask_pars_fragment: _p,
 skinbase_vertex: xp, skinning_pars_vertex: vp, skinning_vertex: yp, skinnormal_vertex: Mp, specularmap_fragment: Sp, specularmap_pars_fragment: bp,
 tonemapping_fragment: Ep, tonemapping_pars_fragment: Tp, transmission_fragment: Ap, transmission_pars_fragment: wp, uv_pars_fragment: Cp, uv_pars_vertex: Rp,
 uv_vertex: Ip, worldpos_vertex: Pp, background_vert: Lp, background_frag: Dp, backgroundCube_vert: Up, backgroundCube_frag: Np, cube_vert: Fp,
 cube_frag: Op, depth_vert: Bp, depth_frag: zp, distanceRGBA_vert: Vp, distanceRGBA_frag: kp, equirect_vert: Hp, equirect_frag: Gp, linedashed_vert: Wp,
 linedashed_frag: Xp, meshbasic_vert: qp, meshbasic_frag: Yp, meshlambert_vert: Zp, meshlambert_frag: Jp, meshmatcap_vert: $p, meshmatcap_frag: Kp,
 meshnormal_vert: Qp, meshnormal_frag: jp, meshphong_vert: tm, meshphong_frag: em, meshphysical_vert: nm, meshphysical_frag: im, meshtoon_vert: sm,
 meshtoon_frag: rm, points_vert: am, points_frag: om, shadow_vert: lm, shadow_frag: cm, sprite_vert: hm, sprite_frag: um }, ft = { common: {
 diffuse: { value: new Ut(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Vt() }, alphaMap: { value: null },
 alphaMapTransform: { value: new Vt() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Vt() } },
 envmap: { envMap: { value: null }, envMapRotation: { value: new Vt() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 },
 refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Vt() } }, lightmap: {
 lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Vt() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: {
 value: new Vt() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Vt() }, normalScale: {
 value: new nt(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Vt() }, displacementScale: {
 value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Vt() } }, metalnessmap: {
 metalnessMap: { value: null }, metalnessMapTransform: { value: new Vt() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: {
 value: new Vt() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 },
 fogColor: { value: new Ut(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [],
 properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {
}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [],
 properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [],
 properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] },
 spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {
} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {
}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [],
 properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {
}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new Ut(16777215) }, opacity: { value: 1 }, size: {
 value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Vt() }, alphaTest: { value: 0 },
 uvTransform: { value: new Vt() } }, sprite: { diffuse: { value: new Ut(16777215) }, opacity: { value: 1 }, center: { value: new nt(0.5, 0.5) },
 rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Vt() }, alphaMap: { value: null }, alphaMapTransform: { value: new Vt() },
 alphaTest: { value: 0 } } }, un = { basic: { uniforms: Se([ft.common, ft.specularmap, ft.envmap, ft.aomap, ft.lightmap, ft.fog]), vertexShader: Ht.meshbasic_vert,
 fragmentShader: Ht.meshbasic_frag }, lambert: { uniforms: Se([ft.common, ft.specularmap, ft.envmap, ft.aomap, ft.lightmap, ft.emissivemap, ft.bumpmap,
 ft.normalmap, ft.displacementmap, ft.fog, ft.lights, { emissive: { value: new Ut(0) } }]), vertexShader: Ht.meshlambert_vert, fragmentShader: Ht.meshlambert_frag },
 phong: { uniforms: Se([ft.common, ft.specularmap, ft.envmap, ft.aomap, ft.lightmap, ft.emissivemap, ft.bumpmap, ft.normalmap, ft.displacementmap,
 ft.fog, ft.lights, { emissive: { value: new Ut(0) }, specular: { value: new Ut(1118481) }, shininess: { value: 30 } }]), vertexShader: Ht.meshphong_vert,
 fragmentShader: Ht.meshphong_frag }, standard: { uniforms: Se([ft.common, ft.envmap, ft.aomap, ft.lightmap, ft.emissivemap, ft.bumpmap, ft.normalmap,
 ft.displacementmap, ft.roughnessmap, ft.metalnessmap, ft.fog, ft.lights, { emissive: { value: new Ut(0) }, roughness: { value: 1 }, metalness: {
 value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: Ht.meshphysical_vert, fragmentShader: Ht.meshphysical_frag }, toon: { uniforms: Se([ft.common,
 ft.aomap, ft.lightmap, ft.emissivemap, ft.bumpmap, ft.normalmap, ft.displacementmap, ft.gradientmap, ft.fog, ft.lights, { emissive: { value: new Ut(0) } }]),
 vertexShader: Ht.meshtoon_vert, fragmentShader: Ht.meshtoon_frag }, matcap: { uniforms: Se([ft.common, ft.bumpmap, ft.normalmap, ft.displacementmap,
 ft.fog, { matcap: { value: null } }]), vertexShader: Ht.meshmatcap_vert, fragmentShader: Ht.meshmatcap_frag }, points: { uniforms: Se([ft.points,
 ft.fog]), vertexShader: Ht.points_vert, fragmentShader: Ht.points_frag }, dashed: { uniforms: Se([ft.common, ft.fog, { scale: { value: 1 },
 dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: Ht.linedashed_vert, fragmentShader: Ht.linedashed_frag }, depth: { uniforms: Se([ft.common,
 ft.displacementmap]), vertexShader: Ht.depth_vert, fragmentShader: Ht.depth_frag }, normal: { uniforms: Se([ft.common, ft.bumpmap, ft.normalmap,
 ft.displacementmap, { opacity: { value: 1 } }]), vertexShader: Ht.meshnormal_vert, fragmentShader: Ht.meshnormal_frag }, sprite: { uniforms: Se([ft.sprite,
 ft.fog]), vertexShader: Ht.sprite_vert, fragmentShader: Ht.sprite_frag }, background: { uniforms: { uvTransform: { value: new Vt() }, t2D: {
 value: null }, backgroundIntensity: { value: 1 } }, vertexShader: Ht.background_vert, fragmentShader: Ht.background_frag }, backgroundCube: {
 uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: {
 value: new Vt() } }, vertexShader: Ht.backgroundCube_vert, fragmentShader: Ht.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null },
 tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: Ht.cube_vert, fragmentShader: Ht.cube_frag }, equirect: { uniforms: { tEquirect: {
 value: null } }, vertexShader: Ht.equirect_vert, fragmentShader: Ht.equirect_frag }, distanceRGBA: { uniforms: Se([ft.common, ft.displacementmap,
 { referencePosition: { value: new R() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: Ht.distanceRGBA_vert, fragmentShader: Ht.distanceRGBA_frag },
 shadow: { uniforms: Se([ft.lights, ft.fog, { color: { value: new Ut(0) }, opacity: { value: 1 } }]), vertexShader: Ht.shadow_vert, fragmentShader: Ht.shadow_frag } };
un.physical = { uniforms: Se([un.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Vt() },
 clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Vt() }, clearcoatNormalScale: { value: new nt(1, 1) }, clearcoatRoughness: {
 value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Vt() }, dispersion: { value: 0 }, iridescence: {
 value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Vt() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: {
 value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Vt() },
 sheen: { value: 0 }, sheenColor: { value: new Ut(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Vt() }, sheenRoughness: {
 value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Vt() }, transmission: { value: 0 }, transmissionMap: {
 value: null }, transmissionMapTransform: { value: new Vt() }, transmissionSamplerSize: { value: new nt() }, transmissionSamplerMap: { value: null },
 thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Vt() }, attenuationDistance: { value: 0 }, attenuationColor: {
 value: new Ut(0) }, specularColor: { value: new Ut(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Vt() },
 specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Vt() }, anisotropyVector: {
 value: new nt() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Vt() } }]), vertexShader: Ht.meshphysical_vert, fragmentShader: Ht.meshphysical_frag };
var Ao = { r: 0, b: 0, g: 0 }, ei = new Le(), dm = new Kt();
function fm(i30, t, e, n, s, r, a) {
  let o = new Ut(0), c = r === true ? 0 : 1, l, h, u = null, p = 0, f = null;
  function g(b) {
    let v = b.isScene === true ? b.background : null;
    return v && v.isTexture && (v = (b.backgroundBlurriness > 0 ? e : t).get(v)), v;
  }
  function _(b) {
    let v = false, w = g(b);
    w === null ? d(o, c) : w && w.isColor && (d(w, 1), v = true);
    let A = i30.xr.getEnvironmentBlendMode();
    A === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : A === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (i30.autoClear || v) && (n.buffers.depth.setTest(true),
 n.buffers.depth.setMask(true), n.buffers.color.setMask(true), i30.clear(i30.autoClearColor, i30.autoClearDepth, i30.autoClearStencil));
  }
  function m(b, v) {
    let w = g(v);
    w && (w.isCubeTexture || w.mapping === zs) ? (h === void 0 && (h = new Ce(new Sn(1, 1, 1), new Ge({ name: "BackgroundCubeMaterial", uniforms: ti(un.backgroundCube.uniforms),
 vertexShader: un.backgroundCube.vertexShader, fragmentShader: un.backgroundCube.fragmentShader, side: Re, depthTest: false, depthWrite: false,
 fog: false, allowOverride: false })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(A,
 I, L) {
      this.matrixWorld.copyPosition(L.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), s.update(h)), ei.copy(v.backgroundRotation), ei.x *= -1, ei.y *= -1, ei.z *= -1, w.isCubeTexture && w.isRenderTargetTexture === false && (ei.y *= -1,
 ei.z *= -1), h.material.uniforms.envMap.value = w, h.material.uniforms.flipEnvMap.value = w.isCubeTexture && w.isRenderTargetTexture === false ? -1 : 1,
 h.material.uniforms.backgroundBlurriness.value = v.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = v.backgroundIntensity,
 h.material.uniforms.backgroundRotation.value.setFromMatrix4(dm.makeRotationFromEuler(ei)), h.material.toneMapped = Jt.getTransfer(w.colorSpace) !== ee,
 (u !== w || p !== w.version || f !== i30.toneMapping) && (h.material.needsUpdate = true, u = w, p = w.version, f = i30.toneMapping), h.layers.enableAll(),
 b.unshift(h, h.geometry, h.material, 0, 0, null)) : w && w.isTexture && (l === void 0 && (l = new Ce(new Fi(2, 2), new Ge({ name: "BackgroundMaterial",
 uniforms: ti(un.background.uniforms), vertexShader: un.background.vertexShader, fragmentShader: un.background.fragmentShader, side: yn, depthTest: false,
 depthWrite: false, fog: false, allowOverride: false })), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", { get: function() {

      return this.uniforms.t2D.value;
    } }), s.update(l)), l.material.uniforms.t2D.value = w, l.material.uniforms.backgroundIntensity.value = v.backgroundIntensity, l.material.toneMapped = Jt.getTransfer(w.colorSpace) !== ee,
 w.matrixAutoUpdate === true && w.updateMatrix(), l.material.uniforms.uvTransform.value.copy(w.matrix), (u !== w || p !== w.version || f !== i30.toneMapping) && (l.material.needsUpdate = true,
 u = w, p = w.version, f = i30.toneMapping), l.layers.enableAll(), b.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function d(b, v) {
    b.getRGB(Ao, Bl(i30)), n.buffers.color.setClear(Ao.r, Ao.g, Ao.b, v, a);
  }
  function E() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose(), h = void 0), l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0);
  }
  return { getClearColor: function() {
    return o;
  }, setClearColor: function(b, v = 1) {
    o.set(b), c = v, d(o, c);
  }, getClearAlpha: function() {
    return c;
  }, setClearAlpha: function(b) {
    c = b, d(o, c);
  }, render: _, addToRenderList: m, dispose: E };
}
function pm(i30, t) {
  let e = i30.getParameter(i30.MAX_VERTEX_ATTRIBS), n = {}, s = p(null), r = s, a = false;
  function o(y, P, O, V, W) {
    let q = false, G = u(V, O, P);
    r !== G && (r = G, l(r.object)), q = f(y, V, O, W), q && g(y, V, O, W), W !== null && t.update(W, i30.ELEMENT_ARRAY_BUFFER), (q || a) && (a = false,
 v(y, P, O, V), W !== null && i30.bindBuffer(i30.ELEMENT_ARRAY_BUFFER, t.get(W).buffer));
  }
  function c() {
    return i30.createVertexArray();
  }
  function l(y) {
    return i30.bindVertexArray(y);
  }
  function h(y) {
    return i30.deleteVertexArray(y);
  }
  function u(y, P, O) {
    let V = O.wireframe === true, W = n[y.id];
    W === void 0 && (W = {}, n[y.id] = W);
    let q = W[P.id];
    q === void 0 && (q = {}, W[P.id] = q);
    let G = q[V];
    return G === void 0 && (G = p(c()), q[V] = G), G;
  }
  function p(y) {
    let P = [], O = [], V = [];
    for (let W = 0; W < e; W++) P[W] = 0, O[W] = 0, V[W] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: P, enabledAttributes: O, attributeDivisors: V, object: y, attributes: {
}, index: null };
  }
  function f(y, P, O, V) {
    let W = r.attributes, q = P.attributes, G = 0, et = O.getAttributes();
    for (let H in et) if (et[H].location >= 0) {
      let _t = W[H], yt = q[H];
      if (yt === void 0 && (H === "instanceMatrix" && y.instanceMatrix && (yt = y.instanceMatrix), H === "instanceColor" && y.instanceColor && (yt = y.instanceColor)),
 _t === void 0 || _t.attribute !== yt || yt && _t.data !== yt.data) return true;
      G++;
    }
    return r.attributesNum !== G || r.index !== V;
  }
  function g(y, P, O, V) {
    let W = {}, q = P.attributes, G = 0, et = O.getAttributes();
    for (let H in et) if (et[H].location >= 0) {
      let _t = q[H];
      _t === void 0 && (H === "instanceMatrix" && y.instanceMatrix && (_t = y.instanceMatrix), H === "instanceColor" && y.instanceColor && (_t = y.instanceColor));
      let yt = {};
      yt.attribute = _t, _t && _t.data && (yt.data = _t.data), W[H] = yt, G++;
    }
    r.attributes = W, r.attributesNum = G, r.index = V;
  }
  function _() {
    let y = r.newAttributes;
    for (let P = 0, O = y.length; P < O; P++) y[P] = 0;
  }
  function m(y) {
    d(y, 0);
  }
  function d(y, P) {
    let O = r.newAttributes, V = r.enabledAttributes, W = r.attributeDivisors;
    O[y] = 1, V[y] === 0 && (i30.enableVertexAttribArray(y), V[y] = 1), W[y] !== P && (i30.vertexAttribDivisor(y, P), W[y] = P);
  }
  function E() {
    let y = r.newAttributes, P = r.enabledAttributes;
    for (let O = 0, V = P.length; O < V; O++) P[O] !== y[O] && (i30.disableVertexAttribArray(O), P[O] = 0);
  }
  function b(y, P, O, V, W, q, G) {
    G === true ? i30.vertexAttribIPointer(y, P, O, W, q) : i30.vertexAttribPointer(y, P, O, V, W, q);
  }
  function v(y, P, O, V) {
    _();
    let W = V.attributes, q = O.getAttributes(), G = P.defaultAttributeValues;
    for (let et in q) {
      let H = q[et];
      if (H.location >= 0) {
        let ut = W[et];
        if (ut === void 0 && (et === "instanceMatrix" && y.instanceMatrix && (ut = y.instanceMatrix), et === "instanceColor" && y.instanceColor && (ut = y.instanceColor)),
 ut !== void 0) {
          let _t = ut.normalized, yt = ut.itemSize, zt = t.get(ut);
          if (zt === void 0) continue;
          let Yt = zt.buffer, jt = zt.type, Zt = zt.bytesPerElement, Y = jt === i30.INT || jt === i30.UNSIGNED_INT || ut.gpuType === Wa;
          if (ut.isInterleavedBufferAttribute) {
            let tt = ut.data, vt = tt.stride, Rt = ut.offset;
            if (tt.isInstancedInterleavedBuffer) {
              for (let bt = 0; bt < H.locationSize; bt++) d(H.location + bt, tt.meshPerAttribute);
              y.isInstancedMesh !== true && V._maxInstanceCount === void 0 && (V._maxInstanceCount = tt.meshPerAttribute * tt.count);
            } else for (let bt = 0; bt < H.locationSize; bt++) m(H.location + bt);
            i30.bindBuffer(i30.ARRAY_BUFFER, Yt);
            for (let bt = 0; bt < H.locationSize; bt++) b(H.location + bt, yt / H.locationSize, jt, _t, vt * Zt, (Rt + yt / H.locationSize * bt) * Zt,
 Y);
          } else {
            if (ut.isInstancedBufferAttribute) {
              for (let tt = 0; tt < H.locationSize; tt++) d(H.location + tt, ut.meshPerAttribute);
              y.isInstancedMesh !== true && V._maxInstanceCount === void 0 && (V._maxInstanceCount = ut.meshPerAttribute * ut.count);
            } else for (let tt = 0; tt < H.locationSize; tt++) m(H.location + tt);
            i30.bindBuffer(i30.ARRAY_BUFFER, Yt);
            for (let tt = 0; tt < H.locationSize; tt++) b(H.location + tt, yt / H.locationSize, jt, _t, yt * Zt, yt / H.locationSize * tt * Zt,
 Y);
          }
        } else if (G !== void 0) {
          let _t = G[et];
          if (_t !== void 0) switch (_t.length) {
            case 2:
              i30.vertexAttrib2fv(H.location, _t);
              break;
            case 3:
              i30.vertexAttrib3fv(H.location, _t);
              break;
            case 4:
              i30.vertexAttrib4fv(H.location, _t);
              break;
            default:
              i30.vertexAttrib1fv(H.location, _t);
          }
        }
      }
    }
    E();
  }
  function w() {
    L();
    for (let y in n) {
      let P = n[y];
      for (let O in P) {
        let V = P[O];
        for (let W in V) h(V[W].object), delete V[W];
        delete P[O];
      }
      delete n[y];
    }
  }
  function A(y) {
    if (n[y.id] === void 0) return;
    let P = n[y.id];
    for (let O in P) {
      let V = P[O];
      for (let W in V) h(V[W].object), delete V[W];
      delete P[O];
    }
    delete n[y.id];
  }
  function I(y) {
    for (let P in n) {
      let O = n[P];
      if (O[y.id] === void 0) continue;
      let V = O[y.id];
      for (let W in V) h(V[W].object), delete V[W];
      delete O[y.id];
    }
  }
  function L() {
    S(), a = true, r !== s && (r = s, l(r.object));
  }
  function S() {
    s.geometry = null, s.program = null, s.wireframe = false;
  }
  return { setup: o, reset: L, resetDefaultState: S, dispose: w, releaseStatesOfGeometry: A, releaseStatesOfProgram: I, initAttributes: _, enableAttribute: m,
 disableUnusedAttributes: E };
}
function mm(i30, t, e) {
  let n;
  function s(l) {
    n = l;
  }
  function r(l, h) {
    i30.drawArrays(n, l, h), e.update(h, n, 1);
  }
  function a(l, h, u) {
    u !== 0 && (i30.drawArraysInstanced(n, l, h, u), e.update(h, n, u));
  }
  function o(l, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, h, 0, u);
    let f = 0;
    for (let g = 0; g < u; g++) f += h[g];
    e.update(f, n, 1);
  }
  function c(l, h, u, p) {
    if (u === 0) return;
    let f = t.get("WEBGL_multi_draw");
    if (f === null) for (let g = 0; g < l.length; g++) a(l[g], h[g], p[g]);
    else {
      f.multiDrawArraysInstancedWEBGL(n, l, 0, h, 0, p, 0, u);
      let g = 0;
      for (let _ = 0; _ < u; _++) g += h[_] * p[_];
      e.update(g, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = c;
}
function gm(i30, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === true) {
      let I = t.get("EXT_texture_filter_anisotropic");
      s = i30.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(I) {
    return !(I !== We && n.convert(I) !== i30.getParameter(i30.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(I) {
    let L = I === Vi && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(I !== en && n.convert(I) !== i30.getParameter(i30.IMPLEMENTATION_COLOR_READ_TYPE) && I !== nn && !L);
  }
  function c(I) {
    if (I === "highp") {
      if (i30.getShaderPrecisionFormat(i30.VERTEX_SHADER, i30.HIGH_FLOAT).precision > 0 && i30.getShaderPrecisionFormat(i30.FRAGMENT_SHADER,
 i30.HIGH_FLOAT).precision > 0) return "highp";
      I = "mediump";
    }
    return I === "mediump" && i30.getShaderPrecisionFormat(i30.VERTEX_SHADER, i30.MEDIUM_FLOAT).precision > 0 && i30.getShaderPrecisionFormat(i30.FRAGMENT_SHADER,
 i30.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = e.precision !== void 0 ? e.precision : "highp", h = c(l);
  h !== l && (console.warn("THREE.WebGLRenderer:", l, "not supported, using", h, "instead."), l = h);
  let u = e.logarithmicDepthBuffer === true, p = e.reversedDepthBuffer === true && t.has("EXT_clip_control"), f = i30.getParameter(i30.MAX_TEXTURE_IMAGE_UNITS),
 g = i30.getParameter(i30.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = i30.getParameter(i30.MAX_TEXTURE_SIZE), m = i30.getParameter(i30.MAX_CUBE_MAP_TEXTURE_SIZE),
 d = i30.getParameter(i30.MAX_VERTEX_ATTRIBS), E = i30.getParameter(i30.MAX_VERTEX_UNIFORM_VECTORS), b = i30.getParameter(i30.MAX_VARYING_VECTORS),
 v = i30.getParameter(i30.MAX_FRAGMENT_UNIFORM_VECTORS), w = g > 0, A = i30.getParameter(i30.MAX_SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: c, textureFormatReadable: a, textureTypeReadable: o, precision: l, logarithmicDepthBuffer: u,
 reversedDepthBuffer: p, maxTextures: f, maxVertexTextures: g, maxTextureSize: _, maxCubemapSize: m, maxAttributes: d, maxVertexUniforms: E,
 maxVaryings: b, maxFragmentUniforms: v, vertexTextures: w, maxSamples: A };
}
function _m(i30) {
  let t = this, e = null, n = 0, s = false, r = false, a = new Je(), o = new Vt(), c = { value: null, needsUpdate: false };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, p) {
    let f = u.length !== 0 || p || n !== 0 || s;
    return s = p, n = u.length, f;
  }, this.beginShadows = function() {
    r = true, h(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(u, p) {
    e = h(u, p, 0);
  }, this.setState = function(u, p, f) {
    let g = u.clippingPlanes, _ = u.clipIntersection, m = u.clipShadows, d = i30.get(u);
    if (!s || g === null || g.length === 0 || r && !m) r ? h(null) : l();
    else {
      let E = r ? 0 : n, b = E * 4, v = d.clippingState || null;
      c.value = v, v = h(g, p, b, f);
      for (let w = 0; w !== b; ++w) v[w] = e[w];
      d.clippingState = v, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += E;
    }
  };
  function l() {
    c.value !== e && (c.value = e, c.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, p, f, g) {
    let _ = u !== null ? u.length : 0, m = null;
    if (_ !== 0) {
      if (m = c.value, g !== true || m === null) {
        let d = f + _ * 4, E = p.matrixWorldInverse;
        o.getNormalMatrix(E), (m === null || m.length < d) && (m = new Float32Array(d));
        for (let b = 0, v = f; b !== _; ++b, v += 4) a.copy(u[b]).applyMatrix4(E, o), a.normal.toArray(m, v), m[v + 3] = a.constant;
      }
      c.value = m, c.needsUpdate = true;
    }
    return t.numPlanes = _, t.numIntersection = 0, m;
  }
}
function xm(i30) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(a, o) {
    return o === ka ? a.mapping = Qn : o === Ha && (a.mapping = jn), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      let o = a.mapping;
      if (o === ka || o === Ha) if (t.has(a)) {
        let c = t.get(a).texture;
        return e(c, a.mapping);
      } else {
        let c = a.image;
        if (c && c.height > 0) {
          let l = new vs(c.height);
          return l.fromEquirectangularTexture(i30, a), t.set(a, l), a.addEventListener("dispose", s), e(l.texture, a.mapping);
        } else return null;
      }
    }
    return a;
  }
  function s(a) {
    let o = a.target;
    o.removeEventListener("dispose", s);
    let c = t.get(o);
    c !== void 0 && (t.delete(o), c.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: n, dispose: r };
}
var Wi = 4, Wh = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], si = 20, Gl = new Bi(), Xh = new Ut(), Wl = null, Xl = 0, ql = 0, Yl = false, ii = (1 + Math.sqrt(5)) / 2,
 Gi = 1 / ii, qh = [new R(-ii, Gi, 0), new R(ii, Gi, 0), new R(-Gi, 0, ii), new R(Gi, 0, ii), new R(0, ii, -Gi), new R(0, ii, Gi), new R(-1,
 1, -1), new R(1, 1, -1), new R(-1, 1, 1), new R(1, 1, 1)], vm = new R(), Ro = class {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [],
 this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  fromScene(t, e = 0, n = 0.1, s = 100, r = {}) {
    let { size: a = 256, position: o = vm } = r;
    Wl = this._renderer.getRenderTarget(), Xl = this._renderer.getActiveCubeFace(), ql = this._renderer.getActiveMipmapLevel(), Yl = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false, this._setSize(a);
    let c = this._allocateTargets();
    return c.depthBuffer = true, this._sceneToCubeUV(t, n, s, c, o), e > 0 && this._blur(c, 0, 0, e), this._applyPMREM(c), this._cleanup(c),
 c;
  }
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Jh(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Zh(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(Wl, Xl, ql), this._renderer.xr.enabled = Yl, t.scissorTest = false, wo(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === Qn || t.mapping === jn ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4),
 Wl = this._renderer.getRenderTarget(), Xl = this._renderer.getActiveCubeFace(), ql = this._renderer.getActiveMipmapLevel(), Yl = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false;
    let n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    let t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = { magFilter: Ke, minFilter: Ke, generateMipmaps: false, type: Vi,
 format: We, colorSpace: Zn, depthBuffer: false }, s = Yh(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Yh(t, e, n);
      let { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = ym(r)), this._blurMaterial = Mm(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    let e = new Ce(this._lodPlanes[0], t);
    this._renderer.compile(e, Gl);
  }
  _sceneToCubeUV(t, e, n, s, r) {
    let c = new Me(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], u = this._renderer, p = u.autoClear, f = u.toneMapping;
    u.getClearColor(Xh), u.toneMapping = En, u.autoClear = false, u.state.buffers.depth.getReversed() && (u.setRenderTarget(s), u.clearDepth(),
 u.setRenderTarget(null));
    let _ = new Ci({ name: "PMREM.Background", side: Re, depthWrite: false, depthTest: false }), m = new Ce(new Sn(), _), d = false, E = t.background;
    E ? E.isColor && (_.color.copy(E), t.background = null, d = true) : (_.color.copy(Xh), d = true);
    for (let b = 0; b < 6; b++) {
      let v = b % 3;
      v === 0 ? (c.up.set(0, l[b], 0), c.position.set(r.x, r.y, r.z), c.lookAt(r.x + h[b], r.y, r.z)) : v === 1 ? (c.up.set(0, 0, l[b]), c.position.set(r.x,
 r.y, r.z), c.lookAt(r.x, r.y + h[b], r.z)) : (c.up.set(0, l[b], 0), c.position.set(r.x, r.y, r.z), c.lookAt(r.x, r.y, r.z + h[b]));
      let w = this._cubeSize;
      wo(s, v * w, b > 2 ? w : 0, w, w), u.setRenderTarget(s), d && u.render(m, c), u.render(t, c);
    }
    m.geometry.dispose(), m.material.dispose(), u.toneMapping = f, u.autoClear = p, t.background = E;
  }
  _textureToCubeUV(t, e) {
    let n = this._renderer, s = t.mapping === Qn || t.mapping === jn;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = Jh()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Zh());
    let r = s ? this._cubemapMaterial : this._equirectMaterial, a = new Ce(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    let c = this._cubeSize;
    wo(e, 0, 0, 3 * c, 2 * c), n.setRenderTarget(e), n.render(a, Gl);
  }
  _applyPMREM(t) {
    let e = this._renderer, n = e.autoClear;
    e.autoClear = false;
    let s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      let a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = qh[(s - r - 1) % qh.length];
      this._blur(t, r - 1, r, a, o);
    }
    e.autoClear = n;
  }
  _blur(t, e, n, s, r) {
    let a = this._pingPongRenderTarget;
    this._halfBlur(t, a, e, n, s, "latitudinal", r), this._halfBlur(a, t, n, n, s, "longitudinal", r);
  }
  _halfBlur(t, e, n, s, r, a, o) {
    let c = this._renderer, l = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
    let h = 3, u = new Ce(this._lodPlanes[s], l), p = l.uniforms, f = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * si - 1),
 _ = r / g, m = isFinite(r) ? 1 + Math.floor(h * _) : si;
    m > si && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${si}`);
    let d = [], E = 0;
    for (let I = 0; I < si; ++I) {
      let L = I / _, S = Math.exp(-L * L / 2);
      d.push(S), I === 0 ? E += S : I < m && (E += 2 * S);
    }
    for (let I = 0; I < d.length; I++) d[I] = d[I] / E;
    p.envMap.value = t.texture, p.samples.value = m, p.weights.value = d, p.latitudinal.value = a === "latitudinal", o && (p.poleAxis.value = o);
    let { _lodMax: b } = this;
    p.dTheta.value = g, p.mipInt.value = b - n;
    let v = this._sizeLods[s], w = 3 * v * (s > b - Wi ? s - b + Wi : 0), A = 4 * (this._cubeSize - v);
    wo(e, w, A, 3 * v, 2 * v), c.setRenderTarget(e), c.render(u, Gl);
  }
};
function ym(i30) {
  let t = [], e = [], n = [], s = i30, r = i30 - Wi + 1 + Wh.length;
  for (let a = 0; a < r; a++) {
    let o = Math.pow(2, s);
    e.push(o);
    let c = 1 / o;
    a > i30 - Wi ? c = Wh[a - i30 + Wi - 1] : a === 0 && (c = 0), n.push(c);
    let l = 1 / (o - 2), h = -l, u = 1 + l, p = [h, h, u, h, u, u, h, h, u, u, h, u], f = 6, g = 6, _ = 3, m = 2, d = 1, E = new Float32Array(_ * g * f),
 b = new Float32Array(m * g * f), v = new Float32Array(d * g * f);
    for (let A = 0; A < f; A++) {
      let I = A % 3 * 2 / 3 - 1, L = A > 2 ? 0 : -1, S = [I, L, 0, I + 2 / 3, L, 0, I + 2 / 3, L + 1, 0, I, L, 0, I + 2 / 3, L + 1, 0, I, L + 1,
 0];
      E.set(S, _ * g * A), b.set(p, m * g * A);
      let y = [A, A, A, A, A, A];
      v.set(y, d * g * A);
    }
    let w = new fe();
    w.setAttribute("position", new Te(E, _)), w.setAttribute("uv", new Te(b, m)), w.setAttribute("faceIndex", new Te(v, d)), t.push(w), s > Wi && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function Yh(i30, t, e) {
  let n = new Qe(i30, t, e);
  return n.texture.mapping = zs, n.texture.name = "PMREM.cubeUv", n.scissorTest = true, n;
}
function wo(i30, t, e, n, s) {
  i30.viewport.set(t, e, n, s), i30.scissor.set(t, e, n, s);
}
function Mm(i30, t, e) {
  let n = new Float32Array(si), s = new R(0, 1, 0);
  return new Ge({ name: "SphericalGaussianBlur", defines: { n: si, CUBEUV_TEXEL_WIDTH: 1 / t, CUBEUV_TEXEL_HEIGHT: 1 / e, CUBEUV_MAX_MIP: `${i30}.0` },
 uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: {
 value: 0 }, poleAxis: { value: s } }, vertexShader: sc(), fragmentShader: `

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
		`, blending: bn, depthTest: false, depthWrite: false });
}
function Zh() {
  return new Ge({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: sc(), fragmentShader: `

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
		`, blending: bn, depthTest: false, depthWrite: false });
}
function Jh() {
  return new Ge({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: sc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: bn, depthTest: false, depthWrite: false });
}
function sc() {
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
function Sm(i30) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(o) {
    if (o && o.isTexture) {
      let c = o.mapping, l = c === ka || c === Ha, h = c === Qn || c === jn;
      if (l || h) {
        let u = t.get(o), p = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== p) return e === null && (e = new Ro(i30)), u = l ? e.fromEquirectangular(o, u) : e.fromCubemap(o,
 u), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), u.texture;
        if (u !== void 0) return u.texture;
        {
          let f = o.image;
          return l && f && f.height > 0 || h && f && s(f) ? (e === null && (e = new Ro(i30)), u = l ? e.fromEquirectangular(o) : e.fromCubemap(o),
 u.texture.pmremVersion = o.pmremVersion, t.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return o;
  }
  function s(o) {
    let c = 0, l = 6;
    for (let h = 0; h < l; h++) o[h] !== void 0 && c++;
    return c === l;
  }
  function r(o) {
    let c = o.target;
    c.removeEventListener("dispose", r);
    let l = t.get(c);
    l !== void 0 && (t.delete(c), l.dispose());
  }
  function a() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return { get: n, dispose: a };
}
function bm(i30) {
  let t = {};
  function e(n) {
    if (t[n] !== void 0) return t[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i30.getExtension("WEBGL_depth_texture") || i30.getExtension("MOZ_WEBGL_depth_texture") || i30.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i30.getExtension("EXT_texture_filter_anisotropic") || i30.getExtension("MOZ_EXT_texture_filter_anisotropic") || i30.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i30.getExtension("WEBGL_compressed_texture_s3tc") || i30.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i30.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i30.getExtension("WEBGL_compressed_texture_pvrtc") || i30.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i30.getExtension(n);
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
    return s === null && Ti("THREE.WebGLRenderer: " + n + " extension not supported."), s;
  } };
}
function Em(i30, t, e, n) {
  let s = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    let p = u.target;
    p.index !== null && t.remove(p.index);
    for (let g in p.attributes) t.remove(p.attributes[g]);
    p.removeEventListener("dispose", a), delete s[p.id];
    let f = r.get(p);
    f && (t.remove(f), r.delete(p)), n.releaseStatesOfGeometry(p), p.isInstancedBufferGeometry === true && delete p._maxInstanceCount, e.memory.geometries--;
  }
  function o(u, p) {
    return s[p.id] === true || (p.addEventListener("dispose", a), s[p.id] = true, e.memory.geometries++), p;
  }
  function c(u) {
    let p = u.attributes;
    for (let f in p) t.update(p[f], i30.ARRAY_BUFFER);
  }
  function l(u) {
    let p = [], f = u.index, g = u.attributes.position, _ = 0;
    if (f !== null) {
      let E = f.array;
      _ = f.version;
      for (let b = 0, v = E.length; b < v; b += 3) {
        let w = E[b + 0], A = E[b + 1], I = E[b + 2];
        p.push(w, A, A, I, I, w);
      }
    } else if (g !== void 0) {
      let E = g.array;
      _ = g.version;
      for (let b = 0, v = E.length / 3 - 1; b < v; b += 3) {
        let w = b + 0, A = b + 1, I = b + 2;
        p.push(w, A, A, I, I, w);
      }
    } else return;
    let m = new (Ol(p) ? ms : ps)(p, 1);
    m.version = _;
    let d = r.get(u);
    d && t.remove(d), r.set(u, m);
  }
  function h(u) {
    let p = r.get(u);
    if (p) {
      let f = u.index;
      f !== null && p.version < f.version && l(u);
    } else l(u);
    return r.get(u);
  }
  return { get: o, update: c, getWireframeAttribute: h };
}
function Tm(i30, t, e) {
  let n;
  function s(p) {
    n = p;
  }
  let r, a;
  function o(p) {
    r = p.type, a = p.bytesPerElement;
  }
  function c(p, f) {
    i30.drawElements(n, f, r, p * a), e.update(f, n, 1);
  }
  function l(p, f, g) {
    g !== 0 && (i30.drawElementsInstanced(n, f, r, p * a, g), e.update(f, n, g));
  }
  function h(p, f, g) {
    if (g === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, p, 0, g);
    let m = 0;
    for (let d = 0; d < g; d++) m += f[d];
    e.update(m, n, 1);
  }
  function u(p, f, g, _) {
    if (g === 0) return;
    let m = t.get("WEBGL_multi_draw");
    if (m === null) for (let d = 0; d < p.length; d++) l(p[d] / a, f[d], _[d]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, f, 0, r, p, 0, _, 0, g);
      let d = 0;
      for (let E = 0; E < g; E++) d += f[E] * _[E];
      e.update(d, n, 1);
    }
  }
  this.setMode = s, this.setIndex = o, this.render = c, this.renderInstances = l, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function Am(i30) {
  let t = { geometries: 0, textures: 0 }, e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, a, o) {
    switch (e.calls++, a) {
      case i30.TRIANGLES:
        e.triangles += o * (r / 3);
        break;
      case i30.LINES:
        e.lines += o * (r / 2);
        break;
      case i30.LINE_STRIP:
        e.lines += o * (r - 1);
        break;
      case i30.LINE_LOOP:
        e.lines += o * r;
        break;
      case i30.POINTS:
        e.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return { memory: t, render: e, programs: null, autoReset: true, reset: s, update: n };
}
function wm(i30, t, e) {
  let n = /* @__PURE__ */ new WeakMap(), s = new te();
  function r(a, o, c) {
    let l = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0,
 p = n.get(o);
    if (p === void 0 || p.count !== u) {
      let S = function() {
        I.dispose(), n.delete(o), o.removeEventListener("dispose", S);
      };
      p !== void 0 && p.texture.dispose();
      let f = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, _ = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [],
 d = o.morphAttributes.normal || [], E = o.morphAttributes.color || [], b = 0;
      f === true && (b = 1), g === true && (b = 2), _ === true && (b = 3);
      let v = o.attributes.position.count * b, w = 1;
      v > t.maxTextureSize && (w = Math.ceil(v / t.maxTextureSize), v = t.maxTextureSize);
      let A = new Float32Array(v * w * 4 * u), I = new fs(A, v, w, u);
      I.type = nn, I.needsUpdate = true;
      let L = b * 4;
      for (let y = 0; y < u; y++) {
        let P = m[y], O = d[y], V = E[y], W = v * w * 4 * y;
        for (let q = 0; q < P.count; q++) {
          let G = q * L;
          f === true && (s.fromBufferAttribute(P, q), A[W + G + 0] = s.x, A[W + G + 1] = s.y, A[W + G + 2] = s.z, A[W + G + 3] = 0), g === true && (s.fromBufferAttribute(O,
 q), A[W + G + 4] = s.x, A[W + G + 5] = s.y, A[W + G + 6] = s.z, A[W + G + 7] = 0), _ === true && (s.fromBufferAttribute(V, q), A[W + G + 8] = s.x,
 A[W + G + 9] = s.y, A[W + G + 10] = s.z, A[W + G + 11] = V.itemSize === 4 ? s.w : 1);
        }
      }
      p = { count: u, texture: I, size: new nt(v, w) }, n.set(o, p), o.addEventListener("dispose", S);
    }
    if (a.isInstancedMesh === true && a.morphTexture !== null) c.getUniforms().setValue(i30, "morphTexture", a.morphTexture, e);
    else {
      let f = 0;
      for (let _ = 0; _ < l.length; _++) f += l[_];
      let g = o.morphTargetsRelative ? 1 : 1 - f;
      c.getUniforms().setValue(i30, "morphTargetBaseInfluence", g), c.getUniforms().setValue(i30, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(i30, "morphTargetsTexture", p.texture, e), c.getUniforms().setValue(i30, "morphTargetsTextureSize", p.size);
  }
  return { update: r };
}
function Cm(i30, t, e, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(c) {
    let l = n.render.frame, h = c.geometry, u = t.get(c, h);
    if (s.get(u) !== l && (t.update(u), s.set(u, l)), c.isInstancedMesh && (c.hasEventListener("dispose", o) === false && c.addEventListener("dispose",
 o), s.get(c) !== l && (e.update(c.instanceMatrix, i30.ARRAY_BUFFER), c.instanceColor !== null && e.update(c.instanceColor, i30.ARRAY_BUFFER),
 s.set(c, l))), c.isSkinnedMesh) {
      let p = c.skeleton;
      s.get(p) !== l && (p.update(), s.set(p, l));
    }
    return u;
  }
  function a() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function o(c) {
    let l = c.target;
    l.removeEventListener("dispose", o), e.remove(l.instanceMatrix), l.instanceColor !== null && e.remove(l.instanceColor);
  }
  return { update: r, dispose: a };
}
var pu = new we(), $h = new Li(1, 1), mu = new fs(), gu = new Br(), _u = new xs(), Kh = [], Qh = [], jh = new Float32Array(16), tu = new Float32Array(9),
 eu = new Float32Array(4);
function qi(i30, t, e) {
  let n = i30[0];
  if (n <= 0 || n > 0) return i30;
  let s = t * e, r = Kh[s];
  if (r === void 0 && (r = new Float32Array(s), Kh[s] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a) o += e, i30[a].toArray(r, o);
  }
  return r;
}
function ge(i30, t) {
  if (i30.length !== t.length) return false;
  for (let e = 0, n = i30.length; e < n; e++) if (i30[e] !== t[e]) return false;
  return true;
}
function _e(i30, t) {
  for (let e = 0, n = t.length; e < n; e++) i30[e] = t[e];
}
function Io(i30, t) {
  let e = Qh[t];
  e === void 0 && (e = new Int32Array(t), Qh[t] = e);
  for (let n = 0; n !== t; ++n) e[n] = i30.allocateTextureUnit();
  return e;
}
function Rm(i30, t) {
  let e = this.cache;
  e[0] !== t && (i30.uniform1f(this.addr, t), e[0] = t);
}
function Im(i30, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i30.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ge(e, t)) return;
    i30.uniform2fv(this.addr, t), _e(e, t);
  }
}
function Pm(i30, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i30.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0) (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i30.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g,
 e[2] = t.b);
  else {
    if (ge(e, t)) return;
    i30.uniform3fv(this.addr, t), _e(e, t);
  }
}
function Lm(i30, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i30.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x,
 e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ge(e, t)) return;
    i30.uniform4fv(this.addr, t), _e(e, t);
  }
}
function Dm(i30, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ge(e, t)) return;
    i30.uniformMatrix2fv(this.addr, false, t), _e(e, t);
  } else {
    if (ge(e, n)) return;
    eu.set(n), i30.uniformMatrix2fv(this.addr, false, eu), _e(e, n);
  }
}
function Um(i30, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ge(e, t)) return;
    i30.uniformMatrix3fv(this.addr, false, t), _e(e, t);
  } else {
    if (ge(e, n)) return;
    tu.set(n), i30.uniformMatrix3fv(this.addr, false, tu), _e(e, n);
  }
}
function Nm(i30, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ge(e, t)) return;
    i30.uniformMatrix4fv(this.addr, false, t), _e(e, t);
  } else {
    if (ge(e, n)) return;
    jh.set(n), i30.uniformMatrix4fv(this.addr, false, jh), _e(e, n);
  }
}
function Fm(i30, t) {
  let e = this.cache;
  e[0] !== t && (i30.uniform1i(this.addr, t), e[0] = t);
}
function Om(i30, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i30.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ge(e, t)) return;
    i30.uniform2iv(this.addr, t), _e(e, t);
  }
}
function Bm(i30, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i30.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ge(e, t)) return;
    i30.uniform3iv(this.addr, t), _e(e, t);
  }
}
function zm(i30, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i30.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x,
 e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ge(e, t)) return;
    i30.uniform4iv(this.addr, t), _e(e, t);
  }
}
function Vm(i30, t) {
  let e = this.cache;
  e[0] !== t && (i30.uniform1ui(this.addr, t), e[0] = t);
}
function km(i30, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i30.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ge(e, t)) return;
    i30.uniform2uiv(this.addr, t), _e(e, t);
  }
}
function Hm(i30, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i30.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ge(e, t)) return;
    i30.uniform3uiv(this.addr, t), _e(e, t);
  }
}
function Gm(i30, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i30.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x,
 e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ge(e, t)) return;
    i30.uniform4uiv(this.addr, t), _e(e, t);
  }
}
function Wm(i30, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i30.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i30.SAMPLER_2D_SHADOW ? ($h.compareFunction = Nl, r = $h) : r = pu, e.setTexture2D(t || r, s);
}
function Xm(i30, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i30.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || gu, s);
}
function qm(i30, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i30.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || _u, s);
}
function Ym(i30, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i30.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || mu, s);
}
function Zm(i30) {
  switch (i30) {
    case 5126:
      return Rm;
    case 35664:
      return Im;
    case 35665:
      return Pm;
    case 35666:
      return Lm;
    case 35674:
      return Dm;
    case 35675:
      return Um;
    case 35676:
      return Nm;
    case 5124:
    case 35670:
      return Fm;
    case 35667:
    case 35671:
      return Om;
    case 35668:
    case 35672:
      return Bm;
    case 35669:
    case 35673:
      return zm;
    case 5125:
      return Vm;
    case 36294:
      return km;
    case 36295:
      return Hm;
    case 36296:
      return Gm;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Wm;
    case 35679:
    case 36299:
    case 36307:
      return Xm;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return qm;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Ym;
  }
}
function Jm(i30, t) {
  i30.uniform1fv(this.addr, t);
}
function $m(i30, t) {
  let e = qi(t, this.size, 2);
  i30.uniform2fv(this.addr, e);
}
function Km(i30, t) {
  let e = qi(t, this.size, 3);
  i30.uniform3fv(this.addr, e);
}
function Qm(i30, t) {
  let e = qi(t, this.size, 4);
  i30.uniform4fv(this.addr, e);
}
function jm(i30, t) {
  let e = qi(t, this.size, 4);
  i30.uniformMatrix2fv(this.addr, false, e);
}
function tg(i30, t) {
  let e = qi(t, this.size, 9);
  i30.uniformMatrix3fv(this.addr, false, e);
}
function eg(i30, t) {
  let e = qi(t, this.size, 16);
  i30.uniformMatrix4fv(this.addr, false, e);
}
function ng(i30, t) {
  i30.uniform1iv(this.addr, t);
}
function ig(i30, t) {
  i30.uniform2iv(this.addr, t);
}
function sg(i30, t) {
  i30.uniform3iv(this.addr, t);
}
function rg(i30, t) {
  i30.uniform4iv(this.addr, t);
}
function ag(i30, t) {
  i30.uniform1uiv(this.addr, t);
}
function og(i30, t) {
  i30.uniform2uiv(this.addr, t);
}
function lg(i30, t) {
  i30.uniform3uiv(this.addr, t);
}
function cg(i30, t) {
  i30.uniform4uiv(this.addr, t);
}
function hg(i30, t, e) {
  let n = this.cache, s = t.length, r = Io(e, s);
  ge(n, r) || (i30.uniform1iv(this.addr, r), _e(n, r));
  for (let a = 0; a !== s; ++a) e.setTexture2D(t[a] || pu, r[a]);
}
function ug(i30, t, e) {
  let n = this.cache, s = t.length, r = Io(e, s);
  ge(n, r) || (i30.uniform1iv(this.addr, r), _e(n, r));
  for (let a = 0; a !== s; ++a) e.setTexture3D(t[a] || gu, r[a]);
}
function dg(i30, t, e) {
  let n = this.cache, s = t.length, r = Io(e, s);
  ge(n, r) || (i30.uniform1iv(this.addr, r), _e(n, r));
  for (let a = 0; a !== s; ++a) e.setTextureCube(t[a] || _u, r[a]);
}
function fg(i30, t, e) {
  let n = this.cache, s = t.length, r = Io(e, s);
  ge(n, r) || (i30.uniform1iv(this.addr, r), _e(n, r));
  for (let a = 0; a !== s; ++a) e.setTexture2DArray(t[a] || mu, r[a]);
}
function pg(i30) {
  switch (i30) {
    case 5126:
      return Jm;
    case 35664:
      return $m;
    case 35665:
      return Km;
    case 35666:
      return Qm;
    case 35674:
      return jm;
    case 35675:
      return tg;
    case 35676:
      return eg;
    case 5124:
    case 35670:
      return ng;
    case 35667:
    case 35671:
      return ig;
    case 35668:
    case 35672:
      return sg;
    case 35669:
    case 35673:
      return rg;
    case 5125:
      return ag;
    case 36294:
      return og;
    case 36295:
      return lg;
    case 36296:
      return cg;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return hg;
    case 35679:
    case 36299:
    case 36307:
      return ug;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return dg;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return fg;
  }
}
var Jl = class {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Zm(e.type);
  }
}, $l = class {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = pg(e.type);
  }
}, Kl = class {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    let s = this.seq;
    for (let r = 0, a = s.length; r !== a; ++r) {
      let o = s[r];
      o.setValue(t, e[o.id], n);
    }
  }
}, Zl = /(\w+)(\])?(\[|\.)?/g;
function nu(i30, t) {
  i30.seq.push(t), i30.map[t.id] = t;
}
function mg(i30, t, e) {
  let n = i30.name, s = n.length;
  for (Zl.lastIndex = 0; ; ) {
    let r = Zl.exec(n), a = Zl.lastIndex, o = r[1], c = r[2] === "]", l = r[3];
    if (c && (o = o | 0), l === void 0 || l === "[" && a + 2 === s) {
      nu(e, l === void 0 ? new Jl(o, i30, t) : new $l(o, i30, t));
      break;
    } else {
      let u = e.map[o];
      u === void 0 && (u = new Kl(o), nu(e, u)), e = u;
    }
  }
}
var Xi = class {
  constructor(t, e) {
    this.seq = [], this.map = {};
    let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      let r = t.getActiveUniform(e, s), a = t.getUniformLocation(e, r.name);
      mg(r, a, this);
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
    for (let r = 0, a = e.length; r !== a; ++r) {
      let o = e[r], c = n[o.id];
      c.needsUpdate !== false && o.setValue(t, c.value, s);
    }
  }
  static seqWithValue(t, e) {
    let n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      let a = t[s];
      a.id in e && n.push(a);
    }
    return n;
  }
};
function iu(i30, t, e) {
  let n = i30.createShader(t);
  return i30.shaderSource(n, e), i30.compileShader(n), n;
}
var gg = 37297, _g = 0;
function xg(i30, t) {
  let e = i30.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = s; a < r; a++) {
    let o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
var su = new Vt();
function vg(i30) {
  Jt._getMatrix(su, Jt.workingColorSpace, i30);
  let t = `mat3( ${su.elements.map((e) => e.toFixed(4))} )`;
  switch (Jt.getTransfer(i30)) {
    case hs:
      return [t, "LinearTransferOETF"];
    case ee:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i30), [t, "LinearTransferOETF"];
  }
}
function ru(i30, t, e) {
  let n = i30.getShaderParameter(t, i30.COMPILE_STATUS), r = (i30.getShaderInfoLog(t) || "").trim();
  if (n && r === "") return "";
  let a = /ERROR: 0:(\d+)/.exec(r);
  if (a) {
    let o = parseInt(a[1]);
    return e.toUpperCase() + `

` + r + `

` + xg(i30.getShaderSource(t), o);
  } else return r;
}
function yg(i30, t) {
  let e = vg(t);
  return [`vec4 ${i30}( vec4 value ) {`, `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`, "}"].join(`
`);
}
function Mg(i30, t) {
  let e;
  switch (t) {
    case gh:
      e = "Linear";
      break;
    case _h:
      e = "Reinhard";
      break;
    case xh:
      e = "Cineon";
      break;
    case vh:
      e = "ACESFilmic";
      break;
    case Mh:
      e = "AgX";
      break;
    case Sh:
      e = "Neutral";
      break;
    case yh:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + i30 + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
var Co = new R();
function Sg() {
  Jt.getLuminanceCoefficients(Co);
  let i30 = Co.x.toFixed(4), t = Co.y.toFixed(4), e = Co.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i30}, ${t}, ${e} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function bg(i30) {
  return [i30.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i30.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(qs).join(`
`);
}
function Eg(i30) {
  let t = [];
  for (let e in i30) {
    let n = i30[e];
    n !== false && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function Tg(i30, t) {
  let e = {}, n = i30.getProgramParameter(t, i30.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    let r = i30.getActiveAttrib(t, s), a = r.name, o = 1;
    r.type === i30.FLOAT_MAT2 && (o = 2), r.type === i30.FLOAT_MAT3 && (o = 3), r.type === i30.FLOAT_MAT4 && (o = 4), e[a] = { type: r.type,
 location: i30.getAttribLocation(t, a), locationSize: o };
  }
  return e;
}
function qs(i30) {
  return i30 !== "";
}
function au(i30, t) {
  let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i30.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,
 e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
 t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,
 t.numPointLightShadows);
}
function ou(i30, t) {
  return i30.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var Ag = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Ql(i30) {
  return i30.replace(Ag, Cg);
}
var wg = /* @__PURE__ */ new Map();
function Cg(i30, t) {
  let e = Ht[t];
  if (e === void 0) {
    let n = wg.get(t);
    if (n !== void 0) e = Ht[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else throw new Error("Can not resolve #include <" + t + ">");
  }
  return Ql(e);
}
var Rg = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function lu(i30) {
  return i30.replace(Rg, Ig);
}
function Ig(i30, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++) s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function cu(i30) {
  let t = `precision ${i30.precision} float;
	precision ${i30.precision} int;
	precision ${i30.precision} sampler2D;
	precision ${i30.precision} samplerCube;
	precision ${i30.precision} sampler3D;
	precision ${i30.precision} sampler2DArray;
	precision ${i30.precision} sampler2DShadow;
	precision ${i30.precision} samplerCubeShadow;
	precision ${i30.precision} sampler2DArrayShadow;
	precision ${i30.precision} isampler2D;
	precision ${i30.precision} isampler3D;
	precision ${i30.precision} isamplerCube;
	precision ${i30.precision} isampler2DArray;
	precision ${i30.precision} usampler2D;
	precision ${i30.precision} usampler3D;
	precision ${i30.precision} usamplerCube;
	precision ${i30.precision} usampler2DArray;
	`;
  return i30.precision === "highp" ? t += `
#define HIGH_PRECISION` : i30.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : i30.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function Pg(i30) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i30.shadowMapType === bl ? t = "SHADOWMAP_TYPE_PCF" : i30.shadowMapType === El ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i30.shadowMapType === hn && (t = "SHADOWMAP_TYPE_VSM"),
 t;
}
function Lg(i30) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i30.envMap) switch (i30.envMapMode) {
    case Qn:
    case jn:
      t = "ENVMAP_TYPE_CUBE";
      break;
    case zs:
      t = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return t;
}
function Dg(i30) {
  let t = "ENVMAP_MODE_REFLECTION";
  return i30.envMap && i30.envMapMode === jn && (t = "ENVMAP_MODE_REFRACTION"), t;
}
function Ug(i30) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i30.envMap) switch (i30.combine) {
    case Bs:
      t = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case ph:
      t = "ENVMAP_BLENDING_MIX";
      break;
    case mh:
      t = "ENVMAP_BLENDING_ADD";
      break;
  }
  return t;
}
function Ng(i30) {
  let t = i30.envMapCubeUVHeight;
  if (t === null) return null;
  let e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function Fg(i30, t, e, n) {
  let s = i30.getContext(), r = e.defines, a = e.vertexShader, o = e.fragmentShader, c = Pg(e), l = Lg(e), h = Dg(e), u = Ug(e), p = Ng(e), f = bg(e),
 g = Eg(r), _ = s.createProgram(), m, d, E = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g].filter(qs).join(`
`), m.length > 0 && (m += `
`), d = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g].filter(qs).join(`
`), d.length > 0 && (d += `
`)) : (m = [cu(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g, e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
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
`].filter(qs).join(`
`), d = [cu(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g, e.useFog && e.fog ? "#define USE_FOG" : "",
 e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", e.map ? "#define USE_MAP" : "", e.matcap ? "#define USE_MATCAP" : "",
 e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + l : "", e.envMap ? "#define " + h : "", e.envMap ? "#define " + u : "", p ? "#define CUBEUV_TEXEL_WIDTH " + p.texelWidth : "",
 p ? "#define CUBEUV_TEXEL_HEIGHT " + p.texelHeight : "", p ? "#define CUBEUV_MAX_MIP " + p.maxMip + ".0" : "", e.lightMap ? "#define USE_LIGHTMAP" : "",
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
 "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", e.toneMapping !== En ? "#define TONE_MAPPING" : "", e.toneMapping !== En ? Ht.tonemapping_pars_fragment : "",
 e.toneMapping !== En ? Mg("toneMapping", e.toneMapping) : "", e.dithering ? "#define DITHERING" : "", e.opaque ? "#define OPAQUE" : "", Ht.colorspace_pars_fragment,
 yg("linearToOutputTexel", e.outputColorSpace), Sg(), e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "", `
`].filter(qs).join(`
`)), a = Ql(a), a = au(a, e), a = ou(a, e), o = Ql(o), o = au(o, e), o = ou(o, e), a = lu(a), o = lu(o), e.isRawShaderMaterial !== true && (E = `#version 300 es
`, m = [f, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + m, d = ["#define varying in", e.glslVersion === Fl ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", e.glslVersion === Fl ? "" : "#define gl_FragColor pc_fragColor",
 "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod",
 "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad",
 "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + d);
  let b = E + m + a, v = E + d + o, w = iu(s, s.VERTEX_SHADER, b), A = iu(s, s.FRAGMENT_SHADER, v);
  s.attachShader(_, w), s.attachShader(_, A), e.index0AttributeName !== void 0 ? s.bindAttribLocation(_, 0, e.index0AttributeName) : e.morphTargets === true && s.bindAttribLocation(_,
 0, "position"), s.linkProgram(_);
  function I(P) {
    if (i30.debug.checkShaderErrors) {
      let O = s.getProgramInfoLog(_) || "", V = s.getShaderInfoLog(w) || "", W = s.getShaderInfoLog(A) || "", q = O.trim(), G = V.trim(), et = W.trim(),
 H = true, ut = true;
      if (s.getProgramParameter(_, s.LINK_STATUS) === false) if (H = false, typeof i30.debug.onShaderError == "function") i30.debug.onShaderError(s,
 _, w, A);
      else {
        let _t = ru(s, w, "vertex"), yt = ru(s, A, "fragment");
        console.error("THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(_, s.VALIDATE_STATUS) + `

Material Name: ` + P.name + `
Material Type: ` + P.type + `

Program Info Log: ` + q + `
` + _t + `
` + yt);
      }
      else q !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", q) : (G === "" || et === "") && (ut = false);
      ut && (P.diagnostics = { runnable: H, programLog: q, vertexShader: { log: G, prefix: m }, fragmentShader: { log: et, prefix: d } });
    }
    s.deleteShader(w), s.deleteShader(A), L = new Xi(s, _), S = Tg(s, _);
  }
  let L;
  this.getUniforms = function() {
    return L === void 0 && I(this), L;
  };
  let S;
  this.getAttributes = function() {
    return S === void 0 && I(this), S;
  };
  let y = e.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return y === false && (y = s.getProgramParameter(_, gg)), y;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(_), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = _g++, this.cacheKey = t, this.usedTimes = 1, this.program = _, this.vertexShader = w,
 this.fragmentShader = A, this;
}
var Og = 0, jl = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    let e = t.vertexShader, n = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(n), a = this._getShaderCacheForMaterial(t);
    return a.has(s) === false && (a.add(s), s.usedTimes++), a.has(r) === false && (a.add(r), r.usedTimes++), this;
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
    return n === void 0 && (n = new tc(t), e.set(t, n)), n;
  }
}, tc = class {
  constructor(t) {
    this.id = Og++, this.code = t, this.usedTimes = 0;
  }
};
function Bg(i30, t, e, n, s, r, a) {
  let o = new wi(), c = new jl(), l = /* @__PURE__ */ new Set(), h = [], u = s.logarithmicDepthBuffer, p = s.vertexTextures, f = s.precision,
 g = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert",
 MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap",
 LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function _(S) {
    return l.add(S), S === 0 ? "uv" : `uv${S}`;
  }
  function m(S, y, P, O, V) {
    let W = O.fog, q = V.geometry, G = S.isMeshStandardMaterial ? O.environment : null, et = (S.isMeshStandardMaterial ? e : t).get(S.envMap || G),
 H = et && et.mapping === zs ? et.image.height : null, ut = g[S.type];
    S.precision !== null && (f = s.getMaxPrecision(S.precision), f !== S.precision && console.warn("THREE.WebGLProgram.getParameters:", S.precision,
 "not supported, using", f, "instead."));
    let _t = q.morphAttributes.position || q.morphAttributes.normal || q.morphAttributes.color, yt = _t !== void 0 ? _t.length : 0, zt = 0;
    q.morphAttributes.position !== void 0 && (zt = 1), q.morphAttributes.normal !== void 0 && (zt = 2), q.morphAttributes.color !== void 0 && (zt = 3);
    let Yt, jt, Zt, Y;
    if (ut) {
      let Qt = un[ut];
      Yt = Qt.vertexShader, jt = Qt.fragmentShader;
    } else Yt = S.vertexShader, jt = S.fragmentShader, c.update(S), Zt = c.getVertexShaderID(S), Y = c.getFragmentShaderID(S);
    let tt = i30.getRenderTarget(), vt = i30.state.buffers.depth.getReversed(), Rt = V.isInstancedMesh === true, bt = V.isBatchedMesh === true,
 Xt = !!S.map, re = !!S.matcap, C = !!et, j = !!S.aoMap, $ = !!S.lightMap, J = !!S.bumpMap, Z = !!S.normalMap, ct = !!S.displacementMap, it = !!S.emissiveMap,
 ht = !!S.metalnessMap, Ot = !!S.roughnessMap, Ft = S.anisotropy > 0, T = S.clearcoat > 0, x = S.dispersion > 0, F = S.iridescence > 0, k = S.sheen > 0,
 Q = S.transmission > 0, X = Ft && !!S.anisotropyMap, wt = T && !!S.clearcoatMap, lt = T && !!S.clearcoatNormalMap, Et = T && !!S.clearcoatRoughnessMap,
 Tt = F && !!S.iridescenceMap, st = F && !!S.iridescenceThicknessMap, gt = k && !!S.sheenColorMap, Dt = k && !!S.sheenRoughnessMap, Ct = !!S.specularMap,
 pt = !!S.specularColorMap, kt = !!S.specularIntensityMap, D = Q && !!S.transmissionMap, ot = Q && !!S.thicknessMap, dt = !!S.gradientMap, Mt = !!S.alphaMap,
 rt = S.alphaTest > 0, K = !!S.alphaHash, At = !!S.extensions, Bt = En;
    S.toneMapped && (tt === null || tt.isXRRenderTarget === true) && (Bt = i30.toneMapping);
    let ae = { shaderID: ut, shaderType: S.type, shaderName: S.name, vertexShader: Yt, fragmentShader: jt, defines: S.defines, customVertexShaderID: Zt,
 customFragmentShaderID: Y, isRawShaderMaterial: S.isRawShaderMaterial === true, glslVersion: S.glslVersion, precision: f, batching: bt, batchingColor: bt && V._colorsTexture !== null,
 instancing: Rt, instancingColor: Rt && V.instanceColor !== null, instancingMorph: Rt && V.morphTexture !== null, supportsVertexTextures: p,
 outputColorSpace: tt === null ? i30.outputColorSpace : tt.isXRRenderTarget === true ? tt.texture.colorSpace : Zn, alphaToCoverage: !!S.alphaToCoverage,
 map: Xt, matcap: re, envMap: C, envMapMode: C && et.mapping, envMapCubeUVHeight: H, aoMap: j, lightMap: $, bumpMap: J, normalMap: Z, displacementMap: p && ct,
 emissiveMap: it, normalMapObjectSpace: Z && S.normalMapType === Ah, normalMapTangentSpace: Z && S.normalMapType === Xs, metalnessMap: ht, roughnessMap: Ot,
 anisotropy: Ft, anisotropyMap: X, clearcoat: T, clearcoatMap: wt, clearcoatNormalMap: lt, clearcoatRoughnessMap: Et, dispersion: x, iridescence: F,
 iridescenceMap: Tt, iridescenceThicknessMap: st, sheen: k, sheenColorMap: gt, sheenRoughnessMap: Dt, specularMap: Ct, specularColorMap: pt,
 specularIntensityMap: kt, transmission: Q, transmissionMap: D, thicknessMap: ot, gradientMap: dt, opaque: S.transparent === false && S.blending === qn && S.alphaToCoverage === false,
 alphaMap: Mt, alphaTest: rt, alphaHash: K, combine: S.combine, mapUv: Xt && _(S.map.channel), aoMapUv: j && _(S.aoMap.channel), lightMapUv: $ && _(S.lightMap.channel),
 bumpMapUv: J && _(S.bumpMap.channel), normalMapUv: Z && _(S.normalMap.channel), displacementMapUv: ct && _(S.displacementMap.channel), emissiveMapUv: it && _(S.emissiveMap.channel),
 metalnessMapUv: ht && _(S.metalnessMap.channel), roughnessMapUv: Ot && _(S.roughnessMap.channel), anisotropyMapUv: X && _(S.anisotropyMap.channel),
 clearcoatMapUv: wt && _(S.clearcoatMap.channel), clearcoatNormalMapUv: lt && _(S.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: Et && _(S.clearcoatRoughnessMap.channel),
 iridescenceMapUv: Tt && _(S.iridescenceMap.channel), iridescenceThicknessMapUv: st && _(S.iridescenceThicknessMap.channel), sheenColorMapUv: gt && _(S.sheenColorMap.channel),
 sheenRoughnessMapUv: Dt && _(S.sheenRoughnessMap.channel), specularMapUv: Ct && _(S.specularMap.channel), specularColorMapUv: pt && _(S.specularColorMap.channel),
 specularIntensityMapUv: kt && _(S.specularIntensityMap.channel), transmissionMapUv: D && _(S.transmissionMap.channel), thicknessMapUv: ot && _(S.thicknessMap.channel),
 alphaMapUv: Mt && _(S.alphaMap.channel), vertexTangents: !!q.attributes.tangent && (Z || Ft), vertexColors: S.vertexColors, vertexAlphas: S.vertexColors === true && !!q.attributes.color && q.attributes.color.itemSize === 4,
 pointsUvs: V.isPoints === true && !!q.attributes.uv && (Xt || Mt), fog: !!W, useFog: S.fog === true, fogExp2: !!W && W.isFogExp2, flatShading: S.flatShading === true && S.wireframe === false,
 sizeAttenuation: S.sizeAttenuation === true, logarithmicDepthBuffer: u, reversedDepthBuffer: vt, skinning: V.isSkinnedMesh === true, morphTargets: q.morphAttributes.position !== void 0,
 morphNormals: q.morphAttributes.normal !== void 0, morphColors: q.morphAttributes.color !== void 0, morphTargetsCount: yt, morphTextureStride: zt,
 numDirLights: y.directional.length, numPointLights: y.point.length, numSpotLights: y.spot.length, numSpotLightMaps: y.spotLightMap.length, numRectAreaLights: y.rectArea.length,
 numHemiLights: y.hemi.length, numDirLightShadows: y.directionalShadowMap.length, numPointLightShadows: y.pointShadowMap.length, numSpotLightShadows: y.spotShadowMap.length,
 numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps, numLightProbes: y.numLightProbes, numClippingPlanes: a.numPlanes, numClipIntersection: a.numIntersection,
 dithering: S.dithering, shadowMapEnabled: i30.shadowMap.enabled && P.length > 0, shadowMapType: i30.shadowMap.type, toneMapping: Bt, decodeVideoTexture: Xt && S.map.isVideoTexture === true && Jt.getTransfer(S.map.colorSpace) === ee,
 decodeVideoTextureEmissive: it && S.emissiveMap.isVideoTexture === true && Jt.getTransfer(S.emissiveMap.colorSpace) === ee, premultipliedAlpha: S.premultipliedAlpha,
 doubleSided: S.side === tn, flipSided: S.side === Re, useDepthPacking: S.depthPacking >= 0, depthPacking: S.depthPacking || 0, index0AttributeName: S.index0AttributeName,
 extensionClipCullDistance: At && S.extensions.clipCullDistance === true && n.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (At && S.extensions.multiDraw === true || bt) && n.has("WEBGL_multi_draw"),
 rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"), customProgramCacheKey: S.customProgramCacheKey() };
    return ae.vertexUv1s = l.has(1), ae.vertexUv2s = l.has(2), ae.vertexUv3s = l.has(3), l.clear(), ae;
  }
  function d(S) {
    let y = [];
    if (S.shaderID ? y.push(S.shaderID) : (y.push(S.customVertexShaderID), y.push(S.customFragmentShaderID)), S.defines !== void 0) for (let P in S.defines) y.push(P),
 y.push(S.defines[P]);
    return S.isRawShaderMaterial === false && (E(y, S), b(y, S), y.push(i30.outputColorSpace)), y.push(S.customProgramCacheKey), y.join();
  }
  function E(S, y) {
    S.push(y.precision), S.push(y.outputColorSpace), S.push(y.envMapMode), S.push(y.envMapCubeUVHeight), S.push(y.mapUv), S.push(y.alphaMapUv),
 S.push(y.lightMapUv), S.push(y.aoMapUv), S.push(y.bumpMapUv), S.push(y.normalMapUv), S.push(y.displacementMapUv), S.push(y.emissiveMapUv), S.push(y.metalnessMapUv),
 S.push(y.roughnessMapUv), S.push(y.anisotropyMapUv), S.push(y.clearcoatMapUv), S.push(y.clearcoatNormalMapUv), S.push(y.clearcoatRoughnessMapUv),
 S.push(y.iridescenceMapUv), S.push(y.iridescenceThicknessMapUv), S.push(y.sheenColorMapUv), S.push(y.sheenRoughnessMapUv), S.push(y.specularMapUv),
 S.push(y.specularColorMapUv), S.push(y.specularIntensityMapUv), S.push(y.transmissionMapUv), S.push(y.thicknessMapUv), S.push(y.combine), S.push(y.fogExp2),
 S.push(y.sizeAttenuation), S.push(y.morphTargetsCount), S.push(y.morphAttributeCount), S.push(y.numDirLights), S.push(y.numPointLights), S.push(y.numSpotLights),
 S.push(y.numSpotLightMaps), S.push(y.numHemiLights), S.push(y.numRectAreaLights), S.push(y.numDirLightShadows), S.push(y.numPointLightShadows),
 S.push(y.numSpotLightShadows), S.push(y.numSpotLightShadowsWithMaps), S.push(y.numLightProbes), S.push(y.shadowMapType), S.push(y.toneMapping),
 S.push(y.numClippingPlanes), S.push(y.numClipIntersection), S.push(y.depthPacking);
  }
  function b(S, y) {
    o.disableAll(), y.supportsVertexTextures && o.enable(0), y.instancing && o.enable(1), y.instancingColor && o.enable(2), y.instancingMorph && o.enable(3),
 y.matcap && o.enable(4), y.envMap && o.enable(5), y.normalMapObjectSpace && o.enable(6), y.normalMapTangentSpace && o.enable(7), y.clearcoat && o.enable(8),
 y.iridescence && o.enable(9), y.alphaTest && o.enable(10), y.vertexColors && o.enable(11), y.vertexAlphas && o.enable(12), y.vertexUv1s && o.enable(13),
 y.vertexUv2s && o.enable(14), y.vertexUv3s && o.enable(15), y.vertexTangents && o.enable(16), y.anisotropy && o.enable(17), y.alphaHash && o.enable(18),
 y.batching && o.enable(19), y.dispersion && o.enable(20), y.batchingColor && o.enable(21), y.gradientMap && o.enable(22), S.push(o.mask), o.disableAll(),
 y.fog && o.enable(0), y.useFog && o.enable(1), y.flatShading && o.enable(2), y.logarithmicDepthBuffer && o.enable(3), y.reversedDepthBuffer && o.enable(4),
 y.skinning && o.enable(5), y.morphTargets && o.enable(6), y.morphNormals && o.enable(7), y.morphColors && o.enable(8), y.premultipliedAlpha && o.enable(9),
 y.shadowMapEnabled && o.enable(10), y.doubleSided && o.enable(11), y.flipSided && o.enable(12), y.useDepthPacking && o.enable(13), y.dithering && o.enable(14),
 y.transmission && o.enable(15), y.sheen && o.enable(16), y.opaque && o.enable(17), y.pointsUvs && o.enable(18), y.decodeVideoTexture && o.enable(19),
 y.decodeVideoTextureEmissive && o.enable(20), y.alphaToCoverage && o.enable(21), S.push(o.mask);
  }
  function v(S) {
    let y = g[S.type], P;
    if (y) {
      let O = un[y];
      P = Oh.clone(O.uniforms);
    } else P = S.uniforms;
    return P;
  }
  function w(S, y) {
    let P;
    for (let O = 0, V = h.length; O < V; O++) {
      let W = h[O];
      if (W.cacheKey === y) {
        P = W, ++P.usedTimes;
        break;
      }
    }
    return P === void 0 && (P = new Fg(i30, y, S, r), h.push(P)), P;
  }
  function A(S) {
    if (--S.usedTimes === 0) {
      let y = h.indexOf(S);
      h[y] = h[h.length - 1], h.pop(), S.destroy();
    }
  }
  function I(S) {
    c.remove(S);
  }
  function L() {
    c.dispose();
  }
  return { getParameters: m, getProgramCacheKey: d, getUniforms: v, acquireProgram: w, releaseProgram: A, releaseShaderCache: I, programs: h,
 dispose: L };
}
function zg() {
  let i30 = /* @__PURE__ */ new WeakMap();
  function t(a) {
    return i30.has(a);
  }
  function e(a) {
    let o = i30.get(a);
    return o === void 0 && (o = {}, i30.set(a, o)), o;
  }
  function n(a) {
    i30.delete(a);
  }
  function s(a, o, c) {
    i30.get(a)[o] = c;
  }
  function r() {
    i30 = /* @__PURE__ */ new WeakMap();
  }
  return { has: t, get: e, remove: n, update: s, dispose: r };
}
function Vg(i30, t) {
  return i30.groupOrder !== t.groupOrder ? i30.groupOrder - t.groupOrder : i30.renderOrder !== t.renderOrder ? i30.renderOrder - t.renderOrder : i30.material.id !== t.material.id ? i30.material.id - t.material.id : i30.z !== t.z ? i30.z - t.z : i30.id - t.id;
}
function hu(i30, t) {
  return i30.groupOrder !== t.groupOrder ? i30.groupOrder - t.groupOrder : i30.renderOrder !== t.renderOrder ? i30.renderOrder - t.renderOrder : i30.z !== t.z ? t.z - i30.z : i30.id - t.id;
}
function uu() {
  let i30 = [], t = 0, e = [], n = [], s = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, s.length = 0;
  }
  function a(u, p, f, g, _, m) {
    let d = i30[t];
    return d === void 0 ? (d = { id: u.id, object: u, geometry: p, material: f, groupOrder: g, renderOrder: u.renderOrder, z: _, group: m },
 i30[t] = d) : (d.id = u.id, d.object = u, d.geometry = p, d.material = f, d.groupOrder = g, d.renderOrder = u.renderOrder, d.z = _, d.group = m),
 t++, d;
  }
  function o(u, p, f, g, _, m) {
    let d = a(u, p, f, g, _, m);
    f.transmission > 0 ? n.push(d) : f.transparent === true ? s.push(d) : e.push(d);
  }
  function c(u, p, f, g, _, m) {
    let d = a(u, p, f, g, _, m);
    f.transmission > 0 ? n.unshift(d) : f.transparent === true ? s.unshift(d) : e.unshift(d);
  }
  function l(u, p) {
    e.length > 1 && e.sort(u || Vg), n.length > 1 && n.sort(p || hu), s.length > 1 && s.sort(p || hu);
  }
  function h() {
    for (let u = t, p = i30.length; u < p; u++) {
      let f = i30[u];
      if (f.id === null) break;
      f.id = null, f.object = null, f.geometry = null, f.material = null, f.group = null;
    }
  }
  return { opaque: e, transmissive: n, transparent: s, init: r, push: o, unshift: c, finish: h, sort: l };
}
function kg() {
  let i30 = /* @__PURE__ */ new WeakMap();
  function t(n, s) {
    let r = i30.get(n), a;
    return r === void 0 ? (a = new uu(), i30.set(n, [a])) : s >= r.length ? (a = new uu(), r.push(a)) : a = r[s], a;
  }
  function e() {
    i30 = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: e };
}
function Hg() {
  let i30 = {};
  return { get: function(t) {
    if (i30[t.id] !== void 0) return i30[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { direction: new R(), color: new Ut() };
        break;
      case "SpotLight":
        e = { position: new R(), direction: new R(), color: new Ut(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        e = { position: new R(), color: new Ut(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        e = { direction: new R(), skyColor: new Ut(), groundColor: new Ut() };
        break;
      case "RectAreaLight":
        e = { color: new Ut(), position: new R(), halfWidth: new R(), halfHeight: new R() };
        break;
    }
    return i30[t.id] = e, e;
  } };
}
function Gg() {
  let i30 = {};
  return { get: function(t) {
    if (i30[t.id] !== void 0) return i30[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new nt() };
        break;
      case "SpotLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new nt() };
        break;
      case "PointLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new nt(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return i30[t.id] = e, e;
  } };
}
var Wg = 0;
function Xg(i30, t) {
  return (t.castShadow ? 2 : 0) - (i30.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i30.map ? 1 : 0);
}
function qg(i30) {
  let t = new Hg(), e = Gg(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1,
 numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [],
 directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [],
 spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [],
 hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let l = 0; l < 9; l++) n.probe.push(new R());
  let s = new R(), r = new Kt(), a = new Kt();
  function o(l) {
    let h = 0, u = 0, p = 0;
    for (let S = 0; S < 9; S++) n.probe[S].set(0, 0, 0);
    let f = 0, g = 0, _ = 0, m = 0, d = 0, E = 0, b = 0, v = 0, w = 0, A = 0, I = 0;
    l.sort(Xg);
    for (let S = 0, y = l.length; S < y; S++) {
      let P = l[S], O = P.color, V = P.intensity, W = P.distance, q = P.shadow && P.shadow.map ? P.shadow.map.texture : null;
      if (P.isAmbientLight) h += O.r * V, u += O.g * V, p += O.b * V;
      else if (P.isLightProbe) {
        for (let G = 0; G < 9; G++) n.probe[G].addScaledVector(P.sh.coefficients[G], V);
        I++;
      } else if (P.isDirectionalLight) {
        let G = t.get(P);
        if (G.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) {
          let et = P.shadow, H = e.get(P);
          H.shadowIntensity = et.intensity, H.shadowBias = et.bias, H.shadowNormalBias = et.normalBias, H.shadowRadius = et.radius, H.shadowMapSize = et.mapSize,
 n.directionalShadow[f] = H, n.directionalShadowMap[f] = q, n.directionalShadowMatrix[f] = P.shadow.matrix, E++;
        }
        n.directional[f] = G, f++;
      } else if (P.isSpotLight) {
        let G = t.get(P);
        G.position.setFromMatrixPosition(P.matrixWorld), G.color.copy(O).multiplyScalar(V), G.distance = W, G.coneCos = Math.cos(P.angle), G.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)),
 G.decay = P.decay, n.spot[_] = G;
        let et = P.shadow;
        if (P.map && (n.spotLightMap[w] = P.map, w++, et.updateMatrices(P), P.castShadow && A++), n.spotLightMatrix[_] = et.matrix, P.castShadow) {

          let H = e.get(P);
          H.shadowIntensity = et.intensity, H.shadowBias = et.bias, H.shadowNormalBias = et.normalBias, H.shadowRadius = et.radius, H.shadowMapSize = et.mapSize,
 n.spotShadow[_] = H, n.spotShadowMap[_] = q, v++;
        }
        _++;
      } else if (P.isRectAreaLight) {
        let G = t.get(P);
        G.color.copy(O).multiplyScalar(V), G.halfWidth.set(P.width * 0.5, 0, 0), G.halfHeight.set(0, P.height * 0.5, 0), n.rectArea[m] = G, m++;
      } else if (P.isPointLight) {
        let G = t.get(P);
        if (G.color.copy(P.color).multiplyScalar(P.intensity), G.distance = P.distance, G.decay = P.decay, P.castShadow) {
          let et = P.shadow, H = e.get(P);
          H.shadowIntensity = et.intensity, H.shadowBias = et.bias, H.shadowNormalBias = et.normalBias, H.shadowRadius = et.radius, H.shadowMapSize = et.mapSize,
 H.shadowCameraNear = et.camera.near, H.shadowCameraFar = et.camera.far, n.pointShadow[g] = H, n.pointShadowMap[g] = q, n.pointShadowMatrix[g] = P.shadow.matrix,
 b++;
        }
        n.point[g] = G, g++;
      } else if (P.isHemisphereLight) {
        let G = t.get(P);
        G.skyColor.copy(P.color).multiplyScalar(V), G.groundColor.copy(P.groundColor).multiplyScalar(V), n.hemi[d] = G, d++;
      }
    }
    m > 0 && (i30.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = ft.LTC_FLOAT_1, n.rectAreaLTC2 = ft.LTC_FLOAT_2) : (n.rectAreaLTC1 = ft.LTC_HALF_1,
 n.rectAreaLTC2 = ft.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = p;
    let L = n.hash;
    (L.directionalLength !== f || L.pointLength !== g || L.spotLength !== _ || L.rectAreaLength !== m || L.hemiLength !== d || L.numDirectionalShadows !== E || L.numPointShadows !== b || L.numSpotShadows !== v || L.numSpotMaps !== w || L.numLightProbes !== I) && (n.directional.length = f,
 n.spot.length = _, n.rectArea.length = m, n.point.length = g, n.hemi.length = d, n.directionalShadow.length = E, n.directionalShadowMap.length = E,
 n.pointShadow.length = b, n.pointShadowMap.length = b, n.spotShadow.length = v, n.spotShadowMap.length = v, n.directionalShadowMatrix.length = E,
 n.pointShadowMatrix.length = b, n.spotLightMatrix.length = v + w - A, n.spotLightMap.length = w, n.numSpotLightShadowsWithMaps = A, n.numLightProbes = I,
 L.directionalLength = f, L.pointLength = g, L.spotLength = _, L.rectAreaLength = m, L.hemiLength = d, L.numDirectionalShadows = E, L.numPointShadows = b,
 L.numSpotShadows = v, L.numSpotMaps = w, L.numLightProbes = I, n.version = Wg++);
  }
  function c(l, h) {
    let u = 0, p = 0, f = 0, g = 0, _ = 0, m = h.matrixWorldInverse;
    for (let d = 0, E = l.length; d < E; d++) {
      let b = l[d];
      if (b.isDirectionalLight) {
        let v = n.directional[u];
        v.direction.setFromMatrixPosition(b.matrixWorld), s.setFromMatrixPosition(b.target.matrixWorld), v.direction.sub(s), v.direction.transformDirection(m),
 u++;
      } else if (b.isSpotLight) {
        let v = n.spot[f];
        v.position.setFromMatrixPosition(b.matrixWorld), v.position.applyMatrix4(m), v.direction.setFromMatrixPosition(b.matrixWorld), s.setFromMatrixPosition(b.target.matrixWorld),
 v.direction.sub(s), v.direction.transformDirection(m), f++;
      } else if (b.isRectAreaLight) {
        let v = n.rectArea[g];
        v.position.setFromMatrixPosition(b.matrixWorld), v.position.applyMatrix4(m), a.identity(), r.copy(b.matrixWorld), r.premultiply(m), a.extractRotation(r),
 v.halfWidth.set(b.width * 0.5, 0, 0), v.halfHeight.set(0, b.height * 0.5, 0), v.halfWidth.applyMatrix4(a), v.halfHeight.applyMatrix4(a), g++;
      } else if (b.isPointLight) {
        let v = n.point[p];
        v.position.setFromMatrixPosition(b.matrixWorld), v.position.applyMatrix4(m), p++;
      } else if (b.isHemisphereLight) {
        let v = n.hemi[_];
        v.direction.setFromMatrixPosition(b.matrixWorld), v.direction.transformDirection(m), _++;
      }
    }
  }
  return { setup: o, setupView: c, state: n };
}
function du(i30) {
  let t = new qg(i30), e = [], n = [];
  function s(h) {
    l.camera = h, e.length = 0, n.length = 0;
  }
  function r(h) {
    e.push(h);
  }
  function a(h) {
    n.push(h);
  }
  function o() {
    t.setup(e);
  }
  function c(h) {
    t.setupView(e, h);
  }
  let l = { lightsArray: e, shadowsArray: n, camera: null, lights: t, transmissionRenderTarget: {} };
  return { init: s, state: l, setupLights: o, setupLightsView: c, pushLight: r, pushShadow: a };
}
function Yg(i30) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(s, r = 0) {
    let a = t.get(s), o;
    return a === void 0 ? (o = new du(i30), t.set(s, [o])) : r >= a.length ? (o = new du(i30), a.push(o)) : o = a[r], o;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: n };
}
var Zg = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Jg = `uniform sampler2D shadow_pass;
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
function $g(i30, t, e) {
  let n = new Ii(), s = new nt(), r = new nt(), a = new te(), o = new Fs({ depthPacking: Th }), c = new ga(), l = {}, h = e.maxTextureSize, u = {
 [yn]: Re, [Re]: yn, [tn]: tn }, p = new Ge({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new nt() },
 radius: { value: 4 } }, vertexShader: Zg, fragmentShader: Jg }), f = p.clone();
  f.defines.HORIZONTAL_PASS = 1;
  let g = new fe();
  g.setAttribute("position", new Te(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let _ = new Ce(g, p), m = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = bl;
  let d = this.type;
  this.render = function(A, I, L) {
    if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || A.length === 0) return;
    let S = i30.getRenderTarget(), y = i30.getActiveCubeFace(), P = i30.getActiveMipmapLevel(), O = i30.state;
    O.setBlending(bn), O.buffers.depth.getReversed() === true ? O.buffers.color.setClear(0, 0, 0, 0) : O.buffers.color.setClear(1, 1, 1, 1),
 O.buffers.depth.setTest(true), O.setScissorTest(false);
    let V = d !== hn && this.type === hn, W = d === hn && this.type !== hn;
    for (let q = 0, G = A.length; q < G; q++) {
      let et = A[q], H = et.shadow;
      if (H === void 0) {
        console.warn("THREE.WebGLShadowMap:", et, "has no shadow.");
        continue;
      }
      if (H.autoUpdate === false && H.needsUpdate === false) continue;
      s.copy(H.mapSize);
      let ut = H.getFrameExtents();
      if (s.multiply(ut), r.copy(H.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / ut.x), s.x = r.x * ut.x, H.mapSize.x = r.x),
 s.y > h && (r.y = Math.floor(h / ut.y), s.y = r.y * ut.y, H.mapSize.y = r.y)), H.map === null || V === true || W === true) {
        let yt = this.type !== hn ? { minFilter: Ae, magFilter: Ae } : {};
        H.map !== null && H.map.dispose(), H.map = new Qe(s.x, s.y, yt), H.map.texture.name = et.name + ".shadowMap", H.camera.updateProjectionMatrix();
      }
      i30.setRenderTarget(H.map), i30.clear();
      let _t = H.getViewportCount();
      for (let yt = 0; yt < _t; yt++) {
        let zt = H.getViewport(yt);
        a.set(r.x * zt.x, r.y * zt.y, r.x * zt.z, r.y * zt.w), O.viewport(a), H.updateMatrices(et, yt), n = H.getFrustum(), v(I, L, H.camera,
 et, this.type);
      }
      H.isPointLightShadow !== true && this.type === hn && E(H, L), H.needsUpdate = false;
    }
    d = this.type, m.needsUpdate = false, i30.setRenderTarget(S, y, P);
  };
  function E(A, I) {
    let L = t.update(_);
    p.defines.VSM_SAMPLES !== A.blurSamples && (p.defines.VSM_SAMPLES = A.blurSamples, f.defines.VSM_SAMPLES = A.blurSamples, p.needsUpdate = true,
 f.needsUpdate = true), A.mapPass === null && (A.mapPass = new Qe(s.x, s.y)), p.uniforms.shadow_pass.value = A.map.texture, p.uniforms.resolution.value = A.mapSize,
 p.uniforms.radius.value = A.radius, i30.setRenderTarget(A.mapPass), i30.clear(), i30.renderBufferDirect(I, null, L, p, _, null), f.uniforms.shadow_pass.value = A.mapPass.texture,
 f.uniforms.resolution.value = A.mapSize, f.uniforms.radius.value = A.radius, i30.setRenderTarget(A.map), i30.clear(), i30.renderBufferDirect(I,
 null, L, f, _, null);
  }
  function b(A, I, L, S) {
    let y = null, P = L.isPointLight === true ? A.customDistanceMaterial : A.customDepthMaterial;
    if (P !== void 0) y = P;
    else if (y = L.isPointLight === true ? c : o, i30.localClippingEnabled && I.clipShadows === true && Array.isArray(I.clippingPlanes) && I.clippingPlanes.length !== 0 || I.displacementMap && I.displacementScale !== 0 || I.alphaMap && I.alphaTest > 0 || I.map && I.alphaTest > 0 || I.alphaToCoverage === true) {

      let O = y.uuid, V = I.uuid, W = l[O];
      W === void 0 && (W = {}, l[O] = W);
      let q = W[V];
      q === void 0 && (q = y.clone(), W[V] = q, I.addEventListener("dispose", w)), y = q;
    }
    if (y.visible = I.visible, y.wireframe = I.wireframe, S === hn ? y.side = I.shadowSide !== null ? I.shadowSide : I.side : y.side = I.shadowSide !== null ? I.shadowSide : u[I.side],
 y.alphaMap = I.alphaMap, y.alphaTest = I.alphaToCoverage === true ? 0.5 : I.alphaTest, y.map = I.map, y.clipShadows = I.clipShadows, y.clippingPlanes = I.clippingPlanes,
 y.clipIntersection = I.clipIntersection, y.displacementMap = I.displacementMap, y.displacementScale = I.displacementScale, y.displacementBias = I.displacementBias,
 y.wireframeLinewidth = I.wireframeLinewidth, y.linewidth = I.linewidth, L.isPointLight === true && y.isMeshDistanceMaterial === true) {
      let O = i30.properties.get(y);
      O.light = L;
    }
    return y;
  }
  function v(A, I, L, S, y) {
    if (A.visible === false) return;
    if (A.layers.test(I.layers) && (A.isMesh || A.isLine || A.isPoints) && (A.castShadow || A.receiveShadow && y === hn) && (!A.frustumCulled || n.intersectsObject(A))) {

      A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse, A.matrixWorld);
      let V = t.update(A), W = A.material;
      if (Array.isArray(W)) {
        let q = V.groups;
        for (let G = 0, et = q.length; G < et; G++) {
          let H = q[G], ut = W[H.materialIndex];
          if (ut && ut.visible) {
            let _t = b(A, ut, S, y);
            A.onBeforeShadow(i30, A, I, L, V, _t, H), i30.renderBufferDirect(L, null, V, _t, A, H), A.onAfterShadow(i30, A, I, L, V, _t, H);
          }
        }
      } else if (W.visible) {
        let q = b(A, W, S, y);
        A.onBeforeShadow(i30, A, I, L, V, q, null), i30.renderBufferDirect(L, null, V, q, A, null), A.onAfterShadow(i30, A, I, L, V, q, null);
      }
    }
    let O = A.children;
    for (let V = 0, W = O.length; V < W; V++) v(O[V], I, L, S, y);
  }
  function w(A) {
    A.target.removeEventListener("dispose", w);
    for (let L in l) {
      let S = l[L], y = A.target.uuid;
      y in S && (S[y].dispose(), delete S[y]);
    }
  }
}
var Kg = { [Ua]: Na, [Fa]: za, [Oa]: Va, [Yn]: Ba, [Na]: Ua, [za]: Fa, [Va]: Oa, [Ba]: Yn };
function Qg(i30, t) {
  function e() {
    let D = false, ot = new te(), dt = null, Mt = new te(0, 0, 0, 0);
    return { setMask: function(rt) {
      dt !== rt && !D && (i30.colorMask(rt, rt, rt, rt), dt = rt);
    }, setLocked: function(rt) {
      D = rt;
    }, setClear: function(rt, K, At, Bt, ae) {
      ae === true && (rt *= Bt, K *= Bt, At *= Bt), ot.set(rt, K, At, Bt), Mt.equals(ot) === false && (i30.clearColor(rt, K, At, Bt), Mt.copy(ot));
    }, reset: function() {
      D = false, dt = null, Mt.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let D = false, ot = false, dt = null, Mt = null, rt = null;
    return { setReversed: function(K) {
      if (ot !== K) {
        let At = t.get("EXT_clip_control");
        K ? At.clipControlEXT(At.LOWER_LEFT_EXT, At.ZERO_TO_ONE_EXT) : At.clipControlEXT(At.LOWER_LEFT_EXT, At.NEGATIVE_ONE_TO_ONE_EXT), ot = K;
        let Bt = rt;
        rt = null, this.setClear(Bt);
      }
    }, getReversed: function() {
      return ot;
    }, setTest: function(K) {
      K ? tt(i30.DEPTH_TEST) : vt(i30.DEPTH_TEST);
    }, setMask: function(K) {
      dt !== K && !D && (i30.depthMask(K), dt = K);
    }, setFunc: function(K) {
      if (ot && (K = Kg[K]), Mt !== K) {
        switch (K) {
          case Ua:
            i30.depthFunc(i30.NEVER);
            break;
          case Na:
            i30.depthFunc(i30.ALWAYS);
            break;
          case Fa:
            i30.depthFunc(i30.LESS);
            break;
          case Yn:
            i30.depthFunc(i30.LEQUAL);
            break;
          case Oa:
            i30.depthFunc(i30.EQUAL);
            break;
          case Ba:
            i30.depthFunc(i30.GEQUAL);
            break;
          case za:
            i30.depthFunc(i30.GREATER);
            break;
          case Va:
            i30.depthFunc(i30.NOTEQUAL);
            break;
          default:
            i30.depthFunc(i30.LEQUAL);
        }
        Mt = K;
      }
    }, setLocked: function(K) {
      D = K;
    }, setClear: function(K) {
      rt !== K && (ot && (K = 1 - K), i30.clearDepth(K), rt = K);
    }, reset: function() {
      D = false, dt = null, Mt = null, rt = null, ot = false;
    } };
  }
  function s() {
    let D = false, ot = null, dt = null, Mt = null, rt = null, K = null, At = null, Bt = null, ae = null;
    return { setTest: function(Qt) {
      D || (Qt ? tt(i30.STENCIL_TEST) : vt(i30.STENCIL_TEST));
    }, setMask: function(Qt) {
      ot !== Qt && !D && (i30.stencilMask(Qt), ot = Qt);
    }, setFunc: function(Qt, dn, sn) {
      (dt !== Qt || Mt !== dn || rt !== sn) && (i30.stencilFunc(Qt, dn, sn), dt = Qt, Mt = dn, rt = sn);
    }, setOp: function(Qt, dn, sn) {
      (K !== Qt || At !== dn || Bt !== sn) && (i30.stencilOp(Qt, dn, sn), K = Qt, At = dn, Bt = sn);
    }, setLocked: function(Qt) {
      D = Qt;
    }, setClear: function(Qt) {
      ae !== Qt && (i30.clearStencil(Qt), ae = Qt);
    }, reset: function() {
      D = false, ot = null, dt = null, Mt = null, rt = null, K = null, At = null, Bt = null, ae = null;
    } };
  }
  let r = new e(), a = new n(), o = new s(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), h = {}, u = {}, p = /* @__PURE__ */ new WeakMap(),
 f = [], g = null, _ = false, m = null, d = null, E = null, b = null, v = null, w = null, A = null, I = new Ut(0, 0, 0), L = 0, S = false, y = null,
 P = null, O = null, V = null, W = null, q = i30.getParameter(i30.MAX_COMBINED_TEXTURE_IMAGE_UNITS), G = false, et = 0, H = i30.getParameter(i30.VERSION);
  H.indexOf("WebGL") !== -1 ? (et = parseFloat(/^WebGL (\d)/.exec(H)[1]), G = et >= 1) : H.indexOf("OpenGL ES") !== -1 && (et = parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),
 G = et >= 2);
  let ut = null, _t = {}, yt = i30.getParameter(i30.SCISSOR_BOX), zt = i30.getParameter(i30.VIEWPORT), Yt = new te().fromArray(yt), jt = new te().fromArray(zt);
  function Zt(D, ot, dt, Mt) {
    let rt = new Uint8Array(4), K = i30.createTexture();
    i30.bindTexture(D, K), i30.texParameteri(D, i30.TEXTURE_MIN_FILTER, i30.NEAREST), i30.texParameteri(D, i30.TEXTURE_MAG_FILTER, i30.NEAREST);
    for (let At = 0; At < dt; At++) D === i30.TEXTURE_3D || D === i30.TEXTURE_2D_ARRAY ? i30.texImage3D(ot, 0, i30.RGBA, 1, 1, Mt, 0, i30.RGBA,
 i30.UNSIGNED_BYTE, rt) : i30.texImage2D(ot + At, 0, i30.RGBA, 1, 1, 0, i30.RGBA, i30.UNSIGNED_BYTE, rt);
    return K;
  }
  let Y = {};
  Y[i30.TEXTURE_2D] = Zt(i30.TEXTURE_2D, i30.TEXTURE_2D, 1), Y[i30.TEXTURE_CUBE_MAP] = Zt(i30.TEXTURE_CUBE_MAP, i30.TEXTURE_CUBE_MAP_POSITIVE_X,
 6), Y[i30.TEXTURE_2D_ARRAY] = Zt(i30.TEXTURE_2D_ARRAY, i30.TEXTURE_2D_ARRAY, 1, 1), Y[i30.TEXTURE_3D] = Zt(i30.TEXTURE_3D, i30.TEXTURE_3D, 1,
 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), tt(i30.DEPTH_TEST), a.setFunc(Yn), J(false), Z(Sl), tt(i30.CULL_FACE), j(bn);
  function tt(D) {
    h[D] !== true && (i30.enable(D), h[D] = true);
  }
  function vt(D) {
    h[D] !== false && (i30.disable(D), h[D] = false);
  }
  function Rt(D, ot) {
    return u[D] !== ot ? (i30.bindFramebuffer(D, ot), u[D] = ot, D === i30.DRAW_FRAMEBUFFER && (u[i30.FRAMEBUFFER] = ot), D === i30.FRAMEBUFFER && (u[i30.DRAW_FRAMEBUFFER] = ot),
 true) : false;
  }
  function bt(D, ot) {
    let dt = f, Mt = false;
    if (D) {
      dt = p.get(ot), dt === void 0 && (dt = [], p.set(ot, dt));
      let rt = D.textures;
      if (dt.length !== rt.length || dt[0] !== i30.COLOR_ATTACHMENT0) {
        for (let K = 0, At = rt.length; K < At; K++) dt[K] = i30.COLOR_ATTACHMENT0 + K;
        dt.length = rt.length, Mt = true;
      }
    } else dt[0] !== i30.BACK && (dt[0] = i30.BACK, Mt = true);
    Mt && i30.drawBuffers(dt);
  }
  function Xt(D) {
    return g !== D ? (i30.useProgram(D), g = D, true) : false;
  }
  let re = { [Un]: i30.FUNC_ADD, [Kc]: i30.FUNC_SUBTRACT, [Qc]: i30.FUNC_REVERSE_SUBTRACT };
  re[jc] = i30.MIN, re[th] = i30.MAX;
  let C = { [eh]: i30.ZERO, [nh]: i30.ONE, [ih]: i30.SRC_COLOR, [Ir]: i30.SRC_ALPHA, [ch]: i30.SRC_ALPHA_SATURATE, [oh]: i30.DST_COLOR, [rh]: i30.DST_ALPHA,
 [sh]: i30.ONE_MINUS_SRC_COLOR, [Pr]: i30.ONE_MINUS_SRC_ALPHA, [lh]: i30.ONE_MINUS_DST_COLOR, [ah]: i30.ONE_MINUS_DST_ALPHA, [hh]: i30.CONSTANT_COLOR,
 [uh]: i30.ONE_MINUS_CONSTANT_COLOR, [dh]: i30.CONSTANT_ALPHA, [fh]: i30.ONE_MINUS_CONSTANT_ALPHA };
  function j(D, ot, dt, Mt, rt, K, At, Bt, ae, Qt) {
    if (D === bn) {
      _ === true && (vt(i30.BLEND), _ = false);
      return;
    }
    if (_ === false && (tt(i30.BLEND), _ = true), D !== $c) {
      if (D !== m || Qt !== S) {
        if ((d !== Un || v !== Un) && (i30.blendEquation(i30.FUNC_ADD), d = Un, v = Un), Qt) switch (D) {
          case qn:
            i30.blendFuncSeparate(i30.ONE, i30.ONE_MINUS_SRC_ALPHA, i30.ONE, i30.ONE_MINUS_SRC_ALPHA);
            break;
          case Da:
            i30.blendFunc(i30.ONE, i30.ONE);
            break;
          case Tl:
            i30.blendFuncSeparate(i30.ZERO, i30.ONE_MINUS_SRC_COLOR, i30.ZERO, i30.ONE);
            break;
          case Al:
            i30.blendFuncSeparate(i30.DST_COLOR, i30.ONE_MINUS_SRC_ALPHA, i30.ZERO, i30.ONE);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", D);
            break;
        }
        else switch (D) {
          case qn:
            i30.blendFuncSeparate(i30.SRC_ALPHA, i30.ONE_MINUS_SRC_ALPHA, i30.ONE, i30.ONE_MINUS_SRC_ALPHA);
            break;
          case Da:
            i30.blendFuncSeparate(i30.SRC_ALPHA, i30.ONE, i30.ONE, i30.ONE);
            break;
          case Tl:
            console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case Al:
            console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", D);
            break;
        }
        E = null, b = null, w = null, A = null, I.set(0, 0, 0), L = 0, m = D, S = Qt;
      }
      return;
    }
    rt = rt || ot, K = K || dt, At = At || Mt, (ot !== d || rt !== v) && (i30.blendEquationSeparate(re[ot], re[rt]), d = ot, v = rt), (dt !== E || Mt !== b || K !== w || At !== A) && (i30.blendFuncSeparate(C[dt],
 C[Mt], C[K], C[At]), E = dt, b = Mt, w = K, A = At), (Bt.equals(I) === false || ae !== L) && (i30.blendColor(Bt.r, Bt.g, Bt.b, ae), I.copy(Bt),
 L = ae), m = D, S = false;
  }
  function $(D, ot) {
    D.side === tn ? vt(i30.CULL_FACE) : tt(i30.CULL_FACE);
    let dt = D.side === Re;
    ot && (dt = !dt), J(dt), D.blending === qn && D.transparent === false ? j(bn) : j(D.blending, D.blendEquation, D.blendSrc, D.blendDst, D.blendEquationAlpha,
 D.blendSrcAlpha, D.blendDstAlpha, D.blendColor, D.blendAlpha, D.premultipliedAlpha), a.setFunc(D.depthFunc), a.setTest(D.depthTest), a.setMask(D.depthWrite),
 r.setMask(D.colorWrite);
    let Mt = D.stencilWrite;
    o.setTest(Mt), Mt && (o.setMask(D.stencilWriteMask), o.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask), o.setOp(D.stencilFail, D.stencilZFail,
 D.stencilZPass)), it(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits), D.alphaToCoverage === true ? tt(i30.SAMPLE_ALPHA_TO_COVERAGE) : vt(i30.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function J(D) {
    y !== D && (D ? i30.frontFace(i30.CW) : i30.frontFace(i30.CCW), y = D);
  }
  function Z(D) {
    D !== Zc ? (tt(i30.CULL_FACE), D !== P && (D === Sl ? i30.cullFace(i30.BACK) : D === Jc ? i30.cullFace(i30.FRONT) : i30.cullFace(i30.FRONT_AND_BACK))) : vt(i30.CULL_FACE),
 P = D;
  }
  function ct(D) {
    D !== O && (G && i30.lineWidth(D), O = D);
  }
  function it(D, ot, dt) {
    D ? (tt(i30.POLYGON_OFFSET_FILL), (V !== ot || W !== dt) && (i30.polygonOffset(ot, dt), V = ot, W = dt)) : vt(i30.POLYGON_OFFSET_FILL);
  }
  function ht(D) {
    D ? tt(i30.SCISSOR_TEST) : vt(i30.SCISSOR_TEST);
  }
  function Ot(D) {
    D === void 0 && (D = i30.TEXTURE0 + q - 1), ut !== D && (i30.activeTexture(D), ut = D);
  }
  function Ft(D, ot, dt) {
    dt === void 0 && (ut === null ? dt = i30.TEXTURE0 + q - 1 : dt = ut);
    let Mt = _t[dt];
    Mt === void 0 && (Mt = { type: void 0, texture: void 0 }, _t[dt] = Mt), (Mt.type !== D || Mt.texture !== ot) && (ut !== dt && (i30.activeTexture(dt),
 ut = dt), i30.bindTexture(D, ot || Y[D]), Mt.type = D, Mt.texture = ot);
  }
  function T() {
    let D = _t[ut];
    D !== void 0 && D.type !== void 0 && (i30.bindTexture(D.type, null), D.type = void 0, D.texture = void 0);
  }
  function x() {
    try {
      i30.compressedTexImage2D(...arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function F() {
    try {
      i30.compressedTexImage3D(...arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function k() {
    try {
      i30.texSubImage2D(...arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Q() {
    try {
      i30.texSubImage3D(...arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function X() {
    try {
      i30.compressedTexSubImage2D(...arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function wt() {
    try {
      i30.compressedTexSubImage3D(...arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function lt() {
    try {
      i30.texStorage2D(...arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Et() {
    try {
      i30.texStorage3D(...arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Tt() {
    try {
      i30.texImage2D(...arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function st() {
    try {
      i30.texImage3D(...arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function gt(D) {
    Yt.equals(D) === false && (i30.scissor(D.x, D.y, D.z, D.w), Yt.copy(D));
  }
  function Dt(D) {
    jt.equals(D) === false && (i30.viewport(D.x, D.y, D.z, D.w), jt.copy(D));
  }
  function Ct(D, ot) {
    let dt = l.get(ot);
    dt === void 0 && (dt = /* @__PURE__ */ new WeakMap(), l.set(ot, dt));
    let Mt = dt.get(D);
    Mt === void 0 && (Mt = i30.getUniformBlockIndex(ot, D.name), dt.set(D, Mt));
  }
  function pt(D, ot) {
    let Mt = l.get(ot).get(D);
    c.get(ot) !== Mt && (i30.uniformBlockBinding(ot, Mt, D.__bindingPointIndex), c.set(ot, Mt));
  }
  function kt() {
    i30.disable(i30.BLEND), i30.disable(i30.CULL_FACE), i30.disable(i30.DEPTH_TEST), i30.disable(i30.POLYGON_OFFSET_FILL), i30.disable(i30.SCISSOR_TEST),
 i30.disable(i30.STENCIL_TEST), i30.disable(i30.SAMPLE_ALPHA_TO_COVERAGE), i30.blendEquation(i30.FUNC_ADD), i30.blendFunc(i30.ONE, i30.ZERO),
 i30.blendFuncSeparate(i30.ONE, i30.ZERO, i30.ONE, i30.ZERO), i30.blendColor(0, 0, 0, 0), i30.colorMask(true, true, true, true), i30.clearColor(0,
 0, 0, 0), i30.depthMask(true), i30.depthFunc(i30.LESS), a.setReversed(false), i30.clearDepth(1), i30.stencilMask(4294967295), i30.stencilFunc(i30.ALWAYS,
 0, 4294967295), i30.stencilOp(i30.KEEP, i30.KEEP, i30.KEEP), i30.clearStencil(0), i30.cullFace(i30.BACK), i30.frontFace(i30.CCW), i30.polygonOffset(0,
 0), i30.activeTexture(i30.TEXTURE0), i30.bindFramebuffer(i30.FRAMEBUFFER, null), i30.bindFramebuffer(i30.DRAW_FRAMEBUFFER, null), i30.bindFramebuffer(i30.READ_FRAMEBUFFER,
 null), i30.useProgram(null), i30.lineWidth(1), i30.scissor(0, 0, i30.canvas.width, i30.canvas.height), i30.viewport(0, 0, i30.canvas.width,
 i30.canvas.height), h = {}, ut = null, _t = {}, u = {}, p = /* @__PURE__ */ new WeakMap(), f = [], g = null, _ = false, m = null, d = null,
 E = null, b = null, v = null, w = null, A = null, I = new Ut(0, 0, 0), L = 0, S = false, y = null, P = null, O = null, V = null, W = null, Yt.set(0,
 0, i30.canvas.width, i30.canvas.height), jt.set(0, 0, i30.canvas.width, i30.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return { buffers: { color: r, depth: a, stencil: o }, enable: tt, disable: vt, bindFramebuffer: Rt, drawBuffers: bt, useProgram: Xt, setBlending: j,
 setMaterial: $, setFlipSided: J, setCullFace: Z, setLineWidth: ct, setPolygonOffset: it, setScissorTest: ht, activeTexture: Ot, bindTexture: Ft,
 unbindTexture: T, compressedTexImage2D: x, compressedTexImage3D: F, texImage2D: Tt, texImage3D: st, updateUBOMapping: Ct, uniformBlockBinding: pt,
 texStorage2D: lt, texStorage3D: Et, texSubImage2D: k, texSubImage3D: Q, compressedTexSubImage2D: X, compressedTexSubImage3D: wt, scissor: gt,
 viewport: Dt, reset: kt };
}
function jg(i30, t, e, n, s, r, a) {
  let o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent),
 l = new nt(), h = /* @__PURE__ */ new WeakMap(), u, p = /* @__PURE__ */ new WeakMap(), f = false;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(T, x) {
    return f ? new OffscreenCanvas(T, x) : ds("canvas");
  }
  function _(T, x, F) {
    let k = 1, Q = Ft(T);
    if ((Q.width > F || Q.height > F) && (k = F / Math.max(Q.width, Q.height)), k < 1) if (typeof HTMLImageElement < "u" && T instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && T instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && T instanceof ImageBitmap || typeof VideoFrame < "u" && T instanceof VideoFrame) {

      let X = Math.floor(k * Q.width), wt = Math.floor(k * Q.height);
      u === void 0 && (u = g(X, wt));
      let lt = x ? g(X, wt) : u;
      return lt.width = X, lt.height = wt, lt.getContext("2d").drawImage(T, 0, 0, X, wt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + Q.width + "x" + Q.height + ") to (" + X + "x" + wt + ")."),
 lt;
    } else return "data" in T && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + Q.width + "x" + Q.height + ")."), T;
    return T;
  }
  function m(T) {
    return T.generateMipmaps;
  }
  function d(T) {
    i30.generateMipmap(T);
  }
  function E(T) {
    return T.isWebGLCubeRenderTarget ? i30.TEXTURE_CUBE_MAP : T.isWebGL3DRenderTarget ? i30.TEXTURE_3D : T.isWebGLArrayRenderTarget || T.isCompressedArrayTexture ? i30.TEXTURE_2D_ARRAY : i30.TEXTURE_2D;
  }
  function b(T, x, F, k, Q = false) {
    if (T !== null) {
      if (i30[T] !== void 0) return i30[T];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + T + "'");
    }
    let X = x;
    if (x === i30.RED && (F === i30.FLOAT && (X = i30.R32F), F === i30.HALF_FLOAT && (X = i30.R16F), F === i30.UNSIGNED_BYTE && (X = i30.R8)),
 x === i30.RED_INTEGER && (F === i30.UNSIGNED_BYTE && (X = i30.R8UI), F === i30.UNSIGNED_SHORT && (X = i30.R16UI), F === i30.UNSIGNED_INT && (X = i30.R32UI),
 F === i30.BYTE && (X = i30.R8I), F === i30.SHORT && (X = i30.R16I), F === i30.INT && (X = i30.R32I)), x === i30.RG && (F === i30.FLOAT && (X = i30.RG32F),
 F === i30.HALF_FLOAT && (X = i30.RG16F), F === i30.UNSIGNED_BYTE && (X = i30.RG8)), x === i30.RG_INTEGER && (F === i30.UNSIGNED_BYTE && (X = i30.RG8UI),
 F === i30.UNSIGNED_SHORT && (X = i30.RG16UI), F === i30.UNSIGNED_INT && (X = i30.RG32UI), F === i30.BYTE && (X = i30.RG8I), F === i30.SHORT && (X = i30.RG16I),
 F === i30.INT && (X = i30.RG32I)), x === i30.RGB_INTEGER && (F === i30.UNSIGNED_BYTE && (X = i30.RGB8UI), F === i30.UNSIGNED_SHORT && (X = i30.RGB16UI),
 F === i30.UNSIGNED_INT && (X = i30.RGB32UI), F === i30.BYTE && (X = i30.RGB8I), F === i30.SHORT && (X = i30.RGB16I), F === i30.INT && (X = i30.RGB32I)),
 x === i30.RGBA_INTEGER && (F === i30.UNSIGNED_BYTE && (X = i30.RGBA8UI), F === i30.UNSIGNED_SHORT && (X = i30.RGBA16UI), F === i30.UNSIGNED_INT && (X = i30.RGBA32UI),
 F === i30.BYTE && (X = i30.RGBA8I), F === i30.SHORT && (X = i30.RGBA16I), F === i30.INT && (X = i30.RGBA32I)), x === i30.RGB && (F === i30.UNSIGNED_INT_5_9_9_9_REV && (X = i30.RGB9_E5),
 F === i30.UNSIGNED_INT_10F_11F_11F_REV && (X = i30.R11F_G11F_B10F)), x === i30.RGBA) {
      let wt = Q ? hs : Jt.getTransfer(k);
      F === i30.FLOAT && (X = i30.RGBA32F), F === i30.HALF_FLOAT && (X = i30.RGBA16F), F === i30.UNSIGNED_BYTE && (X = wt === ee ? i30.SRGB8_ALPHA8 : i30.RGBA8),
 F === i30.UNSIGNED_SHORT_4_4_4_4 && (X = i30.RGBA4), F === i30.UNSIGNED_SHORT_5_5_5_1 && (X = i30.RGB5_A1);
    }
    return (X === i30.R16F || X === i30.R32F || X === i30.RG16F || X === i30.RG32F || X === i30.RGBA16F || X === i30.RGBA32F) && t.get("EXT_color_buffer_float"),
 X;
  }
  function v(T, x) {
    let F;
    return T ? x === null || x === Bn || x === ki ? F = i30.DEPTH24_STENCIL8 : x === nn ? F = i30.DEPTH32F_STENCIL8 : x === zi && (F = i30.DEPTH24_STENCIL8,
 console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : x === null || x === Bn || x === ki ? F = i30.DEPTH_COMPONENT24 : x === nn ? F = i30.DEPTH_COMPONENT32F : x === zi && (F = i30.DEPTH_COMPONENT16),
 F;
  }
  function w(T, x) {
    return m(T) === true || T.isFramebufferTexture && T.minFilter !== Ae && T.minFilter !== Ke ? Math.log2(Math.max(x.width, x.height)) + 1 : T.mipmaps !== void 0 && T.mipmaps.length > 0 ? T.mipmaps.length : T.isCompressedTexture && Array.isArray(T.image) ? x.mipmaps.length : 1;
  }
  function A(T) {
    let x = T.target;
    x.removeEventListener("dispose", A), L(x), x.isVideoTexture && h.delete(x);
  }
  function I(T) {
    let x = T.target;
    x.removeEventListener("dispose", I), y(x);
  }
  function L(T) {
    let x = n.get(T);
    if (x.__webglInit === void 0) return;
    let F = T.source, k = p.get(F);
    if (k) {
      let Q = k[x.__cacheKey];
      Q.usedTimes--, Q.usedTimes === 0 && S(T), Object.keys(k).length === 0 && p.delete(F);
    }
    n.remove(T);
  }
  function S(T) {
    let x = n.get(T);
    i30.deleteTexture(x.__webglTexture);
    let F = T.source, k = p.get(F);
    delete k[x.__cacheKey], a.memory.textures--;
  }
  function y(T) {
    let x = n.get(T);
    if (T.depthTexture && (T.depthTexture.dispose(), n.remove(T.depthTexture)), T.isWebGLCubeRenderTarget) for (let k = 0; k < 6; k++) {
      if (Array.isArray(x.__webglFramebuffer[k])) for (let Q = 0; Q < x.__webglFramebuffer[k].length; Q++) i30.deleteFramebuffer(x.__webglFramebuffer[k][Q]);
      else i30.deleteFramebuffer(x.__webglFramebuffer[k]);
      x.__webglDepthbuffer && i30.deleteRenderbuffer(x.__webglDepthbuffer[k]);
    }
    else {
      if (Array.isArray(x.__webglFramebuffer)) for (let k = 0; k < x.__webglFramebuffer.length; k++) i30.deleteFramebuffer(x.__webglFramebuffer[k]);
      else i30.deleteFramebuffer(x.__webglFramebuffer);
      if (x.__webglDepthbuffer && i30.deleteRenderbuffer(x.__webglDepthbuffer), x.__webglMultisampledFramebuffer && i30.deleteFramebuffer(x.__webglMultisampledFramebuffer),
 x.__webglColorRenderbuffer) for (let k = 0; k < x.__webglColorRenderbuffer.length; k++) x.__webglColorRenderbuffer[k] && i30.deleteRenderbuffer(x.__webglColorRenderbuffer[k]);
      x.__webglDepthRenderbuffer && i30.deleteRenderbuffer(x.__webglDepthRenderbuffer);
    }
    let F = T.textures;
    for (let k = 0, Q = F.length; k < Q; k++) {
      let X = n.get(F[k]);
      X.__webglTexture && (i30.deleteTexture(X.__webglTexture), a.memory.textures--), n.remove(F[k]);
    }
    n.remove(T);
  }
  let P = 0;
  function O() {
    P = 0;
  }
  function V() {
    let T = P;
    return T >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + T + " texture units while this GPU supports only " + s.maxTextures),
 P += 1, T;
  }
  function W(T) {
    let x = [];
    return x.push(T.wrapS), x.push(T.wrapT), x.push(T.wrapR || 0), x.push(T.magFilter), x.push(T.minFilter), x.push(T.anisotropy), x.push(T.internalFormat),
 x.push(T.format), x.push(T.type), x.push(T.generateMipmaps), x.push(T.premultiplyAlpha), x.push(T.flipY), x.push(T.unpackAlignment), x.push(T.colorSpace),
 x.join();
  }
  function q(T, x) {
    let F = n.get(T);
    if (T.isVideoTexture && ht(T), T.isRenderTargetTexture === false && T.isExternalTexture !== true && T.version > 0 && F.__version !== T.version) {

      let k = T.image;
      if (k === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (k.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Y(F, T, x);
        return;
      }
    } else T.isExternalTexture && (F.__webglTexture = T.sourceTexture ? T.sourceTexture : null);
    e.bindTexture(i30.TEXTURE_2D, F.__webglTexture, i30.TEXTURE0 + x);
  }
  function G(T, x) {
    let F = n.get(T);
    if (T.isRenderTargetTexture === false && T.version > 0 && F.__version !== T.version) {
      Y(F, T, x);
      return;
    }
    e.bindTexture(i30.TEXTURE_2D_ARRAY, F.__webglTexture, i30.TEXTURE0 + x);
  }
  function et(T, x) {
    let F = n.get(T);
    if (T.isRenderTargetTexture === false && T.version > 0 && F.__version !== T.version) {
      Y(F, T, x);
      return;
    }
    e.bindTexture(i30.TEXTURE_3D, F.__webglTexture, i30.TEXTURE0 + x);
  }
  function H(T, x) {
    let F = n.get(T);
    if (T.version > 0 && F.__version !== T.version) {
      tt(F, T, x);
      return;
    }
    e.bindTexture(i30.TEXTURE_CUBE_MAP, F.__webglTexture, i30.TEXTURE0 + x);
  }
  let ut = { [ls]: i30.REPEAT, [Ln]: i30.CLAMP_TO_EDGE, [Lr]: i30.MIRRORED_REPEAT }, _t = { [Ae]: i30.NEAREST, [bh]: i30.NEAREST_MIPMAP_NEAREST,
 [Vs]: i30.NEAREST_MIPMAP_LINEAR, [Ke]: i30.LINEAR, [Ga]: i30.LINEAR_MIPMAP_NEAREST, [On]: i30.LINEAR_MIPMAP_LINEAR }, yt = { [wh]: i30.NEVER,
 [Dh]: i30.ALWAYS, [Ch]: i30.LESS, [Nl]: i30.LEQUAL, [Rh]: i30.EQUAL, [Lh]: i30.GEQUAL, [Ih]: i30.GREATER, [Ph]: i30.NOTEQUAL };
  function zt(T, x) {
    if (x.type === nn && t.has("OES_texture_float_linear") === false && (x.magFilter === Ke || x.magFilter === Ga || x.magFilter === Vs || x.magFilter === On || x.minFilter === Ke || x.minFilter === Ga || x.minFilter === Vs || x.minFilter === On) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),
 i30.texParameteri(T, i30.TEXTURE_WRAP_S, ut[x.wrapS]), i30.texParameteri(T, i30.TEXTURE_WRAP_T, ut[x.wrapT]), (T === i30.TEXTURE_3D || T === i30.TEXTURE_2D_ARRAY) && i30.texParameteri(T,
 i30.TEXTURE_WRAP_R, ut[x.wrapR]), i30.texParameteri(T, i30.TEXTURE_MAG_FILTER, _t[x.magFilter]), i30.texParameteri(T, i30.TEXTURE_MIN_FILTER,
 _t[x.minFilter]), x.compareFunction && (i30.texParameteri(T, i30.TEXTURE_COMPARE_MODE, i30.COMPARE_REF_TO_TEXTURE), i30.texParameteri(T, i30.TEXTURE_COMPARE_FUNC,
 yt[x.compareFunction])), t.has("EXT_texture_filter_anisotropic") === true) {
      if (x.magFilter === Ae || x.minFilter !== Vs && x.minFilter !== On || x.type === nn && t.has("OES_texture_float_linear") === false) return;
      if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) {
        let F = t.get("EXT_texture_filter_anisotropic");
        i30.texParameterf(T, F.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, s.getMaxAnisotropy())), n.get(x).__currentAnisotropy = x.anisotropy;
      }
    }
  }
  function Yt(T, x) {
    let F = false;
    T.__webglInit === void 0 && (T.__webglInit = true, x.addEventListener("dispose", A));
    let k = x.source, Q = p.get(k);
    Q === void 0 && (Q = {}, p.set(k, Q));
    let X = W(x);
    if (X !== T.__cacheKey) {
      Q[X] === void 0 && (Q[X] = { texture: i30.createTexture(), usedTimes: 0 }, a.memory.textures++, F = true), Q[X].usedTimes++;
      let wt = Q[T.__cacheKey];
      wt !== void 0 && (Q[T.__cacheKey].usedTimes--, wt.usedTimes === 0 && S(x)), T.__cacheKey = X, T.__webglTexture = Q[X].texture;
    }
    return F;
  }
  function jt(T, x, F) {
    return Math.floor(Math.floor(T / F) / x);
  }
  function Zt(T, x, F, k) {
    let X = T.updateRanges;
    if (X.length === 0) e.texSubImage2D(i30.TEXTURE_2D, 0, 0, 0, x.width, x.height, F, k, x.data);
    else {
      X.sort((st, gt) => st.start - gt.start);
      let wt = 0;
      for (let st = 1; st < X.length; st++) {
        let gt = X[wt], Dt = X[st], Ct = gt.start + gt.count, pt = jt(Dt.start, x.width, 4), kt = jt(gt.start, x.width, 4);
        Dt.start <= Ct + 1 && pt === kt && jt(Dt.start + Dt.count - 1, x.width, 4) === pt ? gt.count = Math.max(gt.count, Dt.start + Dt.count - gt.start) : (++wt,
 X[wt] = Dt);
      }
      X.length = wt + 1;
      let lt = i30.getParameter(i30.UNPACK_ROW_LENGTH), Et = i30.getParameter(i30.UNPACK_SKIP_PIXELS), Tt = i30.getParameter(i30.UNPACK_SKIP_ROWS);
      i30.pixelStorei(i30.UNPACK_ROW_LENGTH, x.width);
      for (let st = 0, gt = X.length; st < gt; st++) {
        let Dt = X[st], Ct = Math.floor(Dt.start / 4), pt = Math.ceil(Dt.count / 4), kt = Ct % x.width, D = Math.floor(Ct / x.width), ot = pt,
 dt = 1;
        i30.pixelStorei(i30.UNPACK_SKIP_PIXELS, kt), i30.pixelStorei(i30.UNPACK_SKIP_ROWS, D), e.texSubImage2D(i30.TEXTURE_2D, 0, kt, D, ot,
 dt, F, k, x.data);
      }
      T.clearUpdateRanges(), i30.pixelStorei(i30.UNPACK_ROW_LENGTH, lt), i30.pixelStorei(i30.UNPACK_SKIP_PIXELS, Et), i30.pixelStorei(i30.UNPACK_SKIP_ROWS,
 Tt);
    }
  }
  function Y(T, x, F) {
    let k = i30.TEXTURE_2D;
    (x.isDataArrayTexture || x.isCompressedArrayTexture) && (k = i30.TEXTURE_2D_ARRAY), x.isData3DTexture && (k = i30.TEXTURE_3D);
    let Q = Yt(T, x), X = x.source;
    e.bindTexture(k, T.__webglTexture, i30.TEXTURE0 + F);
    let wt = n.get(X);
    if (X.version !== wt.__version || Q === true) {
      e.activeTexture(i30.TEXTURE0 + F);
      let lt = Jt.getPrimaries(Jt.workingColorSpace), Et = x.colorSpace === Tn ? null : Jt.getPrimaries(x.colorSpace), Tt = x.colorSpace === Tn || lt === Et ? i30.NONE : i30.BROWSER_DEFAULT_WEBGL;
      i30.pixelStorei(i30.UNPACK_FLIP_Y_WEBGL, x.flipY), i30.pixelStorei(i30.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), i30.pixelStorei(i30.UNPACK_ALIGNMENT,
 x.unpackAlignment), i30.pixelStorei(i30.UNPACK_COLORSPACE_CONVERSION_WEBGL, Tt);
      let st = _(x.image, false, s.maxTextureSize);
      st = Ot(x, st);
      let gt = r.convert(x.format, x.colorSpace), Dt = r.convert(x.type), Ct = b(x.internalFormat, gt, Dt, x.colorSpace, x.isVideoTexture);
      zt(k, x);
      let pt, kt = x.mipmaps, D = x.isVideoTexture !== true, ot = wt.__version === void 0 || Q === true, dt = X.dataReady, Mt = w(x, st);
      if (x.isDepthTexture) Ct = v(x.format === Hi, x.type), ot && (D ? e.texStorage2D(i30.TEXTURE_2D, 1, Ct, st.width, st.height) : e.texImage2D(i30.TEXTURE_2D,
 0, Ct, st.width, st.height, 0, gt, Dt, null));
      else if (x.isDataTexture) if (kt.length > 0) {
        D && ot && e.texStorage2D(i30.TEXTURE_2D, Mt, Ct, kt[0].width, kt[0].height);
        for (let rt = 0, K = kt.length; rt < K; rt++) pt = kt[rt], D ? dt && e.texSubImage2D(i30.TEXTURE_2D, rt, 0, 0, pt.width, pt.height, gt,
 Dt, pt.data) : e.texImage2D(i30.TEXTURE_2D, rt, Ct, pt.width, pt.height, 0, gt, Dt, pt.data);
        x.generateMipmaps = false;
      } else D ? (ot && e.texStorage2D(i30.TEXTURE_2D, Mt, Ct, st.width, st.height), dt && Zt(x, st, gt, Dt)) : e.texImage2D(i30.TEXTURE_2D,
 0, Ct, st.width, st.height, 0, gt, Dt, st.data);
      else if (x.isCompressedTexture) if (x.isCompressedArrayTexture) {
        D && ot && e.texStorage3D(i30.TEXTURE_2D_ARRAY, Mt, Ct, kt[0].width, kt[0].height, st.depth);
        for (let rt = 0, K = kt.length; rt < K; rt++) if (pt = kt[rt], x.format !== We) if (gt !== null) if (D) {
          if (dt) if (x.layerUpdates.size > 0) {
            let At = Hl(pt.width, pt.height, x.format, x.type);
            for (let Bt of x.layerUpdates) {
              let ae = pt.data.subarray(Bt * At / pt.data.BYTES_PER_ELEMENT, (Bt + 1) * At / pt.data.BYTES_PER_ELEMENT);
              e.compressedTexSubImage3D(i30.TEXTURE_2D_ARRAY, rt, 0, 0, Bt, pt.width, pt.height, 1, gt, ae);
            }
            x.clearLayerUpdates();
          } else e.compressedTexSubImage3D(i30.TEXTURE_2D_ARRAY, rt, 0, 0, 0, pt.width, pt.height, st.depth, gt, pt.data);
        } else e.compressedTexImage3D(i30.TEXTURE_2D_ARRAY, rt, Ct, pt.width, pt.height, st.depth, 0, pt.data, 0, 0);
        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else D ? dt && e.texSubImage3D(i30.TEXTURE_2D_ARRAY, rt, 0, 0, 0, pt.width, pt.height, st.depth, gt, Dt, pt.data) : e.texImage3D(i30.TEXTURE_2D_ARRAY,
 rt, Ct, pt.width, pt.height, st.depth, 0, gt, Dt, pt.data);
      } else {
        D && ot && e.texStorage2D(i30.TEXTURE_2D, Mt, Ct, kt[0].width, kt[0].height);
        for (let rt = 0, K = kt.length; rt < K; rt++) pt = kt[rt], x.format !== We ? gt !== null ? D ? dt && e.compressedTexSubImage2D(i30.TEXTURE_2D,
 rt, 0, 0, pt.width, pt.height, gt, pt.data) : e.compressedTexImage2D(i30.TEXTURE_2D, rt, Ct, pt.width, pt.height, 0, pt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : D ? dt && e.texSubImage2D(i30.TEXTURE_2D,
 rt, 0, 0, pt.width, pt.height, gt, Dt, pt.data) : e.texImage2D(i30.TEXTURE_2D, rt, Ct, pt.width, pt.height, 0, gt, Dt, pt.data);
      }
      else if (x.isDataArrayTexture) if (D) {
        if (ot && e.texStorage3D(i30.TEXTURE_2D_ARRAY, Mt, Ct, st.width, st.height, st.depth), dt) if (x.layerUpdates.size > 0) {
          let rt = Hl(st.width, st.height, x.format, x.type);
          for (let K of x.layerUpdates) {
            let At = st.data.subarray(K * rt / st.data.BYTES_PER_ELEMENT, (K + 1) * rt / st.data.BYTES_PER_ELEMENT);
            e.texSubImage3D(i30.TEXTURE_2D_ARRAY, 0, 0, 0, K, st.width, st.height, 1, gt, Dt, At);
          }
          x.clearLayerUpdates();
        } else e.texSubImage3D(i30.TEXTURE_2D_ARRAY, 0, 0, 0, 0, st.width, st.height, st.depth, gt, Dt, st.data);
      } else e.texImage3D(i30.TEXTURE_2D_ARRAY, 0, Ct, st.width, st.height, st.depth, 0, gt, Dt, st.data);
      else if (x.isData3DTexture) D ? (ot && e.texStorage3D(i30.TEXTURE_3D, Mt, Ct, st.width, st.height, st.depth), dt && e.texSubImage3D(i30.TEXTURE_3D,
 0, 0, 0, 0, st.width, st.height, st.depth, gt, Dt, st.data)) : e.texImage3D(i30.TEXTURE_3D, 0, Ct, st.width, st.height, st.depth, 0, gt, Dt,
 st.data);
      else if (x.isFramebufferTexture) {
        if (ot) if (D) e.texStorage2D(i30.TEXTURE_2D, Mt, Ct, st.width, st.height);
        else {
          let rt = st.width, K = st.height;
          for (let At = 0; At < Mt; At++) e.texImage2D(i30.TEXTURE_2D, At, Ct, rt, K, 0, gt, Dt, null), rt >>= 1, K >>= 1;
        }
      } else if (kt.length > 0) {
        if (D && ot) {
          let rt = Ft(kt[0]);
          e.texStorage2D(i30.TEXTURE_2D, Mt, Ct, rt.width, rt.height);
        }
        for (let rt = 0, K = kt.length; rt < K; rt++) pt = kt[rt], D ? dt && e.texSubImage2D(i30.TEXTURE_2D, rt, 0, 0, gt, Dt, pt) : e.texImage2D(i30.TEXTURE_2D,
 rt, Ct, gt, Dt, pt);
        x.generateMipmaps = false;
      } else if (D) {
        if (ot) {
          let rt = Ft(st);
          e.texStorage2D(i30.TEXTURE_2D, Mt, Ct, rt.width, rt.height);
        }
        dt && e.texSubImage2D(i30.TEXTURE_2D, 0, 0, 0, gt, Dt, st);
      } else e.texImage2D(i30.TEXTURE_2D, 0, Ct, gt, Dt, st);
      m(x) && d(k), wt.__version = X.version, x.onUpdate && x.onUpdate(x);
    }
    T.__version = x.version;
  }
  function tt(T, x, F) {
    if (x.image.length !== 6) return;
    let k = Yt(T, x), Q = x.source;
    e.bindTexture(i30.TEXTURE_CUBE_MAP, T.__webglTexture, i30.TEXTURE0 + F);
    let X = n.get(Q);
    if (Q.version !== X.__version || k === true) {
      e.activeTexture(i30.TEXTURE0 + F);
      let wt = Jt.getPrimaries(Jt.workingColorSpace), lt = x.colorSpace === Tn ? null : Jt.getPrimaries(x.colorSpace), Et = x.colorSpace === Tn || wt === lt ? i30.NONE : i30.BROWSER_DEFAULT_WEBGL;
      i30.pixelStorei(i30.UNPACK_FLIP_Y_WEBGL, x.flipY), i30.pixelStorei(i30.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), i30.pixelStorei(i30.UNPACK_ALIGNMENT,
 x.unpackAlignment), i30.pixelStorei(i30.UNPACK_COLORSPACE_CONVERSION_WEBGL, Et);
      let Tt = x.isCompressedTexture || x.image[0].isCompressedTexture, st = x.image[0] && x.image[0].isDataTexture, gt = [];
      for (let K = 0; K < 6; K++) !Tt && !st ? gt[K] = _(x.image[K], true, s.maxCubemapSize) : gt[K] = st ? x.image[K].image : x.image[K], gt[K] = Ot(x,
 gt[K]);
      let Dt = gt[0], Ct = r.convert(x.format, x.colorSpace), pt = r.convert(x.type), kt = b(x.internalFormat, Ct, pt, x.colorSpace), D = x.isVideoTexture !== true,
 ot = X.__version === void 0 || k === true, dt = Q.dataReady, Mt = w(x, Dt);
      zt(i30.TEXTURE_CUBE_MAP, x);
      let rt;
      if (Tt) {
        D && ot && e.texStorage2D(i30.TEXTURE_CUBE_MAP, Mt, kt, Dt.width, Dt.height);
        for (let K = 0; K < 6; K++) {
          rt = gt[K].mipmaps;
          for (let At = 0; At < rt.length; At++) {
            let Bt = rt[At];
            x.format !== We ? Ct !== null ? D ? dt && e.compressedTexSubImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K, At, 0, 0, Bt.width, Bt.height,
 Ct, Bt.data) : e.compressedTexImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K, At, kt, Bt.width, Bt.height, 0, Bt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : D ? dt && e.texSubImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K,
 At, 0, 0, Bt.width, Bt.height, Ct, pt, Bt.data) : e.texImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K, At, kt, Bt.width, Bt.height, 0, Ct, pt,
 Bt.data);
          }
        }
      } else {
        if (rt = x.mipmaps, D && ot) {
          rt.length > 0 && Mt++;
          let K = Ft(gt[0]);
          e.texStorage2D(i30.TEXTURE_CUBE_MAP, Mt, kt, K.width, K.height);
        }
        for (let K = 0; K < 6; K++) if (st) {
          D ? dt && e.texSubImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, gt[K].width, gt[K].height, Ct, pt, gt[K].data) : e.texImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K,
 0, kt, gt[K].width, gt[K].height, 0, Ct, pt, gt[K].data);
          for (let At = 0; At < rt.length; At++) {
            let ae = rt[At].image[K].image;
            D ? dt && e.texSubImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K, At + 1, 0, 0, ae.width, ae.height, Ct, pt, ae.data) : e.texImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K,
 At + 1, kt, ae.width, ae.height, 0, Ct, pt, ae.data);
          }
        } else {
          D ? dt && e.texSubImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, Ct, pt, gt[K]) : e.texImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K,
 0, kt, Ct, pt, gt[K]);
          for (let At = 0; At < rt.length; At++) {
            let Bt = rt[At];
            D ? dt && e.texSubImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K, At + 1, 0, 0, Ct, pt, Bt.image[K]) : e.texImage2D(i30.TEXTURE_CUBE_MAP_POSITIVE_X + K,
 At + 1, kt, Ct, pt, Bt.image[K]);
          }
        }
      }
      m(x) && d(i30.TEXTURE_CUBE_MAP), X.__version = Q.version, x.onUpdate && x.onUpdate(x);
    }
    T.__version = x.version;
  }
  function vt(T, x, F, k, Q, X) {
    let wt = r.convert(F.format, F.colorSpace), lt = r.convert(F.type), Et = b(F.internalFormat, wt, lt, F.colorSpace), Tt = n.get(x), st = n.get(F);
    if (st.__renderTarget = x, !Tt.__hasExternalTextures) {
      let gt = Math.max(1, x.width >> X), Dt = Math.max(1, x.height >> X);
      Q === i30.TEXTURE_3D || Q === i30.TEXTURE_2D_ARRAY ? e.texImage3D(Q, X, Et, gt, Dt, x.depth, 0, wt, lt, null) : e.texImage2D(Q, X, Et,
 gt, Dt, 0, wt, lt, null);
    }
    e.bindFramebuffer(i30.FRAMEBUFFER, T), it(x) ? o.framebufferTexture2DMultisampleEXT(i30.FRAMEBUFFER, k, Q, st.__webglTexture, 0, ct(x)) : (Q === i30.TEXTURE_2D || Q >= i30.TEXTURE_CUBE_MAP_POSITIVE_X && Q <= i30.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i30.framebufferTexture2D(i30.FRAMEBUFFER,
 k, Q, st.__webglTexture, X), e.bindFramebuffer(i30.FRAMEBUFFER, null);
  }
  function Rt(T, x, F) {
    if (i30.bindRenderbuffer(i30.RENDERBUFFER, T), x.depthBuffer) {
      let k = x.depthTexture, Q = k && k.isDepthTexture ? k.type : null, X = v(x.stencilBuffer, Q), wt = x.stencilBuffer ? i30.DEPTH_STENCIL_ATTACHMENT : i30.DEPTH_ATTACHMENT,
 lt = ct(x);
      it(x) ? o.renderbufferStorageMultisampleEXT(i30.RENDERBUFFER, lt, X, x.width, x.height) : F ? i30.renderbufferStorageMultisample(i30.RENDERBUFFER,
 lt, X, x.width, x.height) : i30.renderbufferStorage(i30.RENDERBUFFER, X, x.width, x.height), i30.framebufferRenderbuffer(i30.FRAMEBUFFER, wt,
 i30.RENDERBUFFER, T);
    } else {
      let k = x.textures;
      for (let Q = 0; Q < k.length; Q++) {
        let X = k[Q], wt = r.convert(X.format, X.colorSpace), lt = r.convert(X.type), Et = b(X.internalFormat, wt, lt, X.colorSpace), Tt = ct(x);
        F && it(x) === false ? i30.renderbufferStorageMultisample(i30.RENDERBUFFER, Tt, Et, x.width, x.height) : it(x) ? o.renderbufferStorageMultisampleEXT(i30.RENDERBUFFER,
 Tt, Et, x.width, x.height) : i30.renderbufferStorage(i30.RENDERBUFFER, Et, x.width, x.height);
      }
    }
    i30.bindRenderbuffer(i30.RENDERBUFFER, null);
  }
  function bt(T, x) {
    if (x && x.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i30.FRAMEBUFFER, T), !(x.depthTexture && x.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let k = n.get(x.depthTexture);
    k.__renderTarget = x, (!k.__webglTexture || x.depthTexture.image.width !== x.width || x.depthTexture.image.height !== x.height) && (x.depthTexture.image.width = x.width,
 x.depthTexture.image.height = x.height, x.depthTexture.needsUpdate = true), q(x.depthTexture, 0);
    let Q = k.__webglTexture, X = ct(x);
    if (x.depthTexture.format === Ei) it(x) ? o.framebufferTexture2DMultisampleEXT(i30.FRAMEBUFFER, i30.DEPTH_ATTACHMENT, i30.TEXTURE_2D, Q,
 0, X) : i30.framebufferTexture2D(i30.FRAMEBUFFER, i30.DEPTH_ATTACHMENT, i30.TEXTURE_2D, Q, 0);
    else if (x.depthTexture.format === Hi) it(x) ? o.framebufferTexture2DMultisampleEXT(i30.FRAMEBUFFER, i30.DEPTH_STENCIL_ATTACHMENT, i30.TEXTURE_2D,
 Q, 0, X) : i30.framebufferTexture2D(i30.FRAMEBUFFER, i30.DEPTH_STENCIL_ATTACHMENT, i30.TEXTURE_2D, Q, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function Xt(T) {
    let x = n.get(T), F = T.isWebGLCubeRenderTarget === true;
    if (x.__boundDepthTexture !== T.depthTexture) {
      let k = T.depthTexture;
      if (x.__depthDisposeCallback && x.__depthDisposeCallback(), k) {
        let Q = () => {
          delete x.__boundDepthTexture, delete x.__depthDisposeCallback, k.removeEventListener("dispose", Q);
        };
        k.addEventListener("dispose", Q), x.__depthDisposeCallback = Q;
      }
      x.__boundDepthTexture = k;
    }
    if (T.depthTexture && !x.__autoAllocateDepthBuffer) {
      if (F) throw new Error("target.depthTexture not supported in Cube render targets");
      let k = T.texture.mipmaps;
      k && k.length > 0 ? bt(x.__webglFramebuffer[0], T) : bt(x.__webglFramebuffer, T);
    } else if (F) {
      x.__webglDepthbuffer = [];
      for (let k = 0; k < 6; k++) if (e.bindFramebuffer(i30.FRAMEBUFFER, x.__webglFramebuffer[k]), x.__webglDepthbuffer[k] === void 0) x.__webglDepthbuffer[k] = i30.createRenderbuffer(),
 Rt(x.__webglDepthbuffer[k], T, false);
      else {
        let Q = T.stencilBuffer ? i30.DEPTH_STENCIL_ATTACHMENT : i30.DEPTH_ATTACHMENT, X = x.__webglDepthbuffer[k];
        i30.bindRenderbuffer(i30.RENDERBUFFER, X), i30.framebufferRenderbuffer(i30.FRAMEBUFFER, Q, i30.RENDERBUFFER, X);
      }
    } else {
      let k = T.texture.mipmaps;
      if (k && k.length > 0 ? e.bindFramebuffer(i30.FRAMEBUFFER, x.__webglFramebuffer[0]) : e.bindFramebuffer(i30.FRAMEBUFFER, x.__webglFramebuffer),
 x.__webglDepthbuffer === void 0) x.__webglDepthbuffer = i30.createRenderbuffer(), Rt(x.__webglDepthbuffer, T, false);
      else {
        let Q = T.stencilBuffer ? i30.DEPTH_STENCIL_ATTACHMENT : i30.DEPTH_ATTACHMENT, X = x.__webglDepthbuffer;
        i30.bindRenderbuffer(i30.RENDERBUFFER, X), i30.framebufferRenderbuffer(i30.FRAMEBUFFER, Q, i30.RENDERBUFFER, X);
      }
    }
    e.bindFramebuffer(i30.FRAMEBUFFER, null);
  }
  function re(T, x, F) {
    let k = n.get(T);
    x !== void 0 && vt(k.__webglFramebuffer, T, T.texture, i30.COLOR_ATTACHMENT0, i30.TEXTURE_2D, 0), F !== void 0 && Xt(T);
  }
  function C(T) {
    let x = T.texture, F = n.get(T), k = n.get(x);
    T.addEventListener("dispose", I);
    let Q = T.textures, X = T.isWebGLCubeRenderTarget === true, wt = Q.length > 1;
    if (wt || (k.__webglTexture === void 0 && (k.__webglTexture = i30.createTexture()), k.__version = x.version, a.memory.textures++), X) {
      F.__webglFramebuffer = [];
      for (let lt = 0; lt < 6; lt++) if (x.mipmaps && x.mipmaps.length > 0) {
        F.__webglFramebuffer[lt] = [];
        for (let Et = 0; Et < x.mipmaps.length; Et++) F.__webglFramebuffer[lt][Et] = i30.createFramebuffer();
      } else F.__webglFramebuffer[lt] = i30.createFramebuffer();
    } else {
      if (x.mipmaps && x.mipmaps.length > 0) {
        F.__webglFramebuffer = [];
        for (let lt = 0; lt < x.mipmaps.length; lt++) F.__webglFramebuffer[lt] = i30.createFramebuffer();
      } else F.__webglFramebuffer = i30.createFramebuffer();
      if (wt) for (let lt = 0, Et = Q.length; lt < Et; lt++) {
        let Tt = n.get(Q[lt]);
        Tt.__webglTexture === void 0 && (Tt.__webglTexture = i30.createTexture(), a.memory.textures++);
      }
      if (T.samples > 0 && it(T) === false) {
        F.__webglMultisampledFramebuffer = i30.createFramebuffer(), F.__webglColorRenderbuffer = [], e.bindFramebuffer(i30.FRAMEBUFFER, F.__webglMultisampledFramebuffer);
        for (let lt = 0; lt < Q.length; lt++) {
          let Et = Q[lt];
          F.__webglColorRenderbuffer[lt] = i30.createRenderbuffer(), i30.bindRenderbuffer(i30.RENDERBUFFER, F.__webglColorRenderbuffer[lt]);
          let Tt = r.convert(Et.format, Et.colorSpace), st = r.convert(Et.type), gt = b(Et.internalFormat, Tt, st, Et.colorSpace, T.isXRRenderTarget === true),
 Dt = ct(T);
          i30.renderbufferStorageMultisample(i30.RENDERBUFFER, Dt, gt, T.width, T.height), i30.framebufferRenderbuffer(i30.FRAMEBUFFER, i30.COLOR_ATTACHMENT0 + lt,
 i30.RENDERBUFFER, F.__webglColorRenderbuffer[lt]);
        }
        i30.bindRenderbuffer(i30.RENDERBUFFER, null), T.depthBuffer && (F.__webglDepthRenderbuffer = i30.createRenderbuffer(), Rt(F.__webglDepthRenderbuffer,
 T, true)), e.bindFramebuffer(i30.FRAMEBUFFER, null);
      }
    }
    if (X) {
      e.bindTexture(i30.TEXTURE_CUBE_MAP, k.__webglTexture), zt(i30.TEXTURE_CUBE_MAP, x);
      for (let lt = 0; lt < 6; lt++) if (x.mipmaps && x.mipmaps.length > 0) for (let Et = 0; Et < x.mipmaps.length; Et++) vt(F.__webglFramebuffer[lt][Et],
 T, x, i30.COLOR_ATTACHMENT0, i30.TEXTURE_CUBE_MAP_POSITIVE_X + lt, Et);
      else vt(F.__webglFramebuffer[lt], T, x, i30.COLOR_ATTACHMENT0, i30.TEXTURE_CUBE_MAP_POSITIVE_X + lt, 0);
      m(x) && d(i30.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (wt) {
      for (let lt = 0, Et = Q.length; lt < Et; lt++) {
        let Tt = Q[lt], st = n.get(Tt), gt = i30.TEXTURE_2D;
        (T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (gt = T.isWebGL3DRenderTarget ? i30.TEXTURE_3D : i30.TEXTURE_2D_ARRAY), e.bindTexture(gt,
 st.__webglTexture), zt(gt, Tt), vt(F.__webglFramebuffer, T, Tt, i30.COLOR_ATTACHMENT0 + lt, gt, 0), m(Tt) && d(gt);
      }
      e.unbindTexture();
    } else {
      let lt = i30.TEXTURE_2D;
      if ((T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (lt = T.isWebGL3DRenderTarget ? i30.TEXTURE_3D : i30.TEXTURE_2D_ARRAY),
 e.bindTexture(lt, k.__webglTexture), zt(lt, x), x.mipmaps && x.mipmaps.length > 0) for (let Et = 0; Et < x.mipmaps.length; Et++) vt(F.__webglFramebuffer[Et],
 T, x, i30.COLOR_ATTACHMENT0, lt, Et);
      else vt(F.__webglFramebuffer, T, x, i30.COLOR_ATTACHMENT0, lt, 0);
      m(x) && d(lt), e.unbindTexture();
    }
    T.depthBuffer && Xt(T);
  }
  function j(T) {
    let x = T.textures;
    for (let F = 0, k = x.length; F < k; F++) {
      let Q = x[F];
      if (m(Q)) {
        let X = E(T), wt = n.get(Q).__webglTexture;
        e.bindTexture(X, wt), d(X), e.unbindTexture();
      }
    }
  }
  let $ = [], J = [];
  function Z(T) {
    if (T.samples > 0) {
      if (it(T) === false) {
        let x = T.textures, F = T.width, k = T.height, Q = i30.COLOR_BUFFER_BIT, X = T.stencilBuffer ? i30.DEPTH_STENCIL_ATTACHMENT : i30.DEPTH_ATTACHMENT,
 wt = n.get(T), lt = x.length > 1;
        if (lt) for (let Tt = 0; Tt < x.length; Tt++) e.bindFramebuffer(i30.FRAMEBUFFER, wt.__webglMultisampledFramebuffer), i30.framebufferRenderbuffer(i30.FRAMEBUFFER,
 i30.COLOR_ATTACHMENT0 + Tt, i30.RENDERBUFFER, null), e.bindFramebuffer(i30.FRAMEBUFFER, wt.__webglFramebuffer), i30.framebufferTexture2D(i30.DRAW_FRAMEBUFFER,
 i30.COLOR_ATTACHMENT0 + Tt, i30.TEXTURE_2D, null, 0);
        e.bindFramebuffer(i30.READ_FRAMEBUFFER, wt.__webglMultisampledFramebuffer);
        let Et = T.texture.mipmaps;
        Et && Et.length > 0 ? e.bindFramebuffer(i30.DRAW_FRAMEBUFFER, wt.__webglFramebuffer[0]) : e.bindFramebuffer(i30.DRAW_FRAMEBUFFER, wt.__webglFramebuffer);
        for (let Tt = 0; Tt < x.length; Tt++) {
          if (T.resolveDepthBuffer && (T.depthBuffer && (Q |= i30.DEPTH_BUFFER_BIT), T.stencilBuffer && T.resolveStencilBuffer && (Q |= i30.STENCIL_BUFFER_BIT)),
 lt) {
            i30.framebufferRenderbuffer(i30.READ_FRAMEBUFFER, i30.COLOR_ATTACHMENT0, i30.RENDERBUFFER, wt.__webglColorRenderbuffer[Tt]);
            let st = n.get(x[Tt]).__webglTexture;
            i30.framebufferTexture2D(i30.DRAW_FRAMEBUFFER, i30.COLOR_ATTACHMENT0, i30.TEXTURE_2D, st, 0);
          }
          i30.blitFramebuffer(0, 0, F, k, 0, 0, F, k, Q, i30.NEAREST), c === true && ($.length = 0, J.length = 0, $.push(i30.COLOR_ATTACHMENT0 + Tt),
 T.depthBuffer && T.resolveDepthBuffer === false && ($.push(X), J.push(X), i30.invalidateFramebuffer(i30.DRAW_FRAMEBUFFER, J)), i30.invalidateFramebuffer(i30.READ_FRAMEBUFFER,
 $));
        }
        if (e.bindFramebuffer(i30.READ_FRAMEBUFFER, null), e.bindFramebuffer(i30.DRAW_FRAMEBUFFER, null), lt) for (let Tt = 0; Tt < x.length;
 Tt++) {
          e.bindFramebuffer(i30.FRAMEBUFFER, wt.__webglMultisampledFramebuffer), i30.framebufferRenderbuffer(i30.FRAMEBUFFER, i30.COLOR_ATTACHMENT0 + Tt,
 i30.RENDERBUFFER, wt.__webglColorRenderbuffer[Tt]);
          let st = n.get(x[Tt]).__webglTexture;
          e.bindFramebuffer(i30.FRAMEBUFFER, wt.__webglFramebuffer), i30.framebufferTexture2D(i30.DRAW_FRAMEBUFFER, i30.COLOR_ATTACHMENT0 + Tt,
 i30.TEXTURE_2D, st, 0);
        }
        e.bindFramebuffer(i30.DRAW_FRAMEBUFFER, wt.__webglMultisampledFramebuffer);
      } else if (T.depthBuffer && T.resolveDepthBuffer === false && c) {
        let x = T.stencilBuffer ? i30.DEPTH_STENCIL_ATTACHMENT : i30.DEPTH_ATTACHMENT;
        i30.invalidateFramebuffer(i30.DRAW_FRAMEBUFFER, [x]);
      }
    }
  }
  function ct(T) {
    return Math.min(s.maxSamples, T.samples);
  }
  function it(T) {
    let x = n.get(T);
    return T.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === true && x.__useRenderToTexture !== false;
  }
  function ht(T) {
    let x = a.render.frame;
    h.get(T) !== x && (h.set(T, x), T.update());
  }
  function Ot(T, x) {
    let F = T.colorSpace, k = T.format, Q = T.type;
    return T.isCompressedTexture === true || T.isVideoTexture === true || F !== Zn && F !== Tn && (Jt.getTransfer(F) === ee ? (k !== We || Q !== en) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:",
 F)), x;
  }
  function Ft(T) {
    return typeof HTMLImageElement < "u" && T instanceof HTMLImageElement ? (l.width = T.naturalWidth || T.width, l.height = T.naturalHeight || T.height) : typeof VideoFrame < "u" && T instanceof VideoFrame ? (l.width = T.displayWidth,
 l.height = T.displayHeight) : (l.width = T.width, l.height = T.height), l;
  }
  this.allocateTextureUnit = V, this.resetTextureUnits = O, this.setTexture2D = q, this.setTexture2DArray = G, this.setTexture3D = et, this.setTextureCube = H,
 this.rebindTextures = re, this.setupRenderTarget = C, this.updateRenderTargetMipmap = j, this.updateMultisampleRenderTarget = Z, this.setupDepthRenderbuffer = Xt,
 this.setupFrameBufferTexture = vt, this.useMultisampledRTT = it;
}
function t_(i30, t) {
  function e(n, s = Tn) {
    let r, a = Jt.getTransfer(s);
    if (n === en) return i30.UNSIGNED_BYTE;
    if (n === Xa) return i30.UNSIGNED_SHORT_4_4_4_4;
    if (n === qa) return i30.UNSIGNED_SHORT_5_5_5_1;
    if (n === Il) return i30.UNSIGNED_INT_5_9_9_9_REV;
    if (n === Pl) return i30.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === Cl) return i30.BYTE;
    if (n === Rl) return i30.SHORT;
    if (n === zi) return i30.UNSIGNED_SHORT;
    if (n === Wa) return i30.INT;
    if (n === Bn) return i30.UNSIGNED_INT;
    if (n === nn) return i30.FLOAT;
    if (n === Vi) return i30.HALF_FLOAT;
    if (n === Ll) return i30.ALPHA;
    if (n === Dl) return i30.RGB;
    if (n === We) return i30.RGBA;
    if (n === Ei) return i30.DEPTH_COMPONENT;
    if (n === Hi) return i30.DEPTH_STENCIL;
    if (n === Ya) return i30.RED;
    if (n === Za) return i30.RED_INTEGER;
    if (n === Ul) return i30.RG;
    if (n === Ja) return i30.RG_INTEGER;
    if (n === $a) return i30.RGBA_INTEGER;
    if (n === ks || n === Hs || n === Gs || n === Ws) if (a === ee) if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (n === ks) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (n === Hs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (n === Gs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (n === Ws) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (n === ks) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (n === Hs) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (n === Gs) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (n === Ws) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (n === Ka || n === Qa || n === ja || n === to) if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (n === Ka) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (n === Qa) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (n === ja) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (n === to) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (n === eo || n === no || n === io) if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (n === eo || n === no) return a === ee ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (n === io) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (n === so || n === ro || n === ao || n === oo || n === lo || n === co || n === ho || n === uo || n === fo || n === po || n === mo || n === go || n === _o || n === xo) if (r = t.get("WEBGL_compressed_texture_astc"),
 r !== null) {
      if (n === so) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (n === ro) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (n === ao) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (n === oo) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (n === lo) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (n === co) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (n === ho) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (n === uo) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (n === fo) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (n === po) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (n === mo) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (n === go) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (n === _o) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (n === xo) return a === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (n === vo || n === yo || n === Mo) if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
      if (n === vo) return a === ee ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (n === yo) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (n === Mo) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (n === So || n === bo || n === Eo || n === To) if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
      if (n === So) return r.COMPRESSED_RED_RGTC1_EXT;
      if (n === bo) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (n === Eo) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (n === To) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return n === ki ? i30.UNSIGNED_INT_24_8 : i30[n] !== void 0 ? i30[n] : null;
  }
  return { convert: e };
}
var e_ = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, n_ = `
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

}`, ec = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e) {
    if (this.texture === null) {
      let n = new Ts(t.texture);
      (t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = n;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      let e = t.cameras[0].viewport, n = new Ge({ vertexShader: e_, fragmentShader: n_, uniforms: { depthColor: { value: this.texture }, depthWidth: {
 value: e.z }, depthHeight: { value: e.w } } });
      this.mesh = new Ce(new Fi(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}, nc = class extends Mn {
  constructor(t, e) {
    super();
    let n = this, s = null, r = 1, a = null, o = "local-floor", c = 1, l = null, h = null, u = null, p = null, f = null, g = null, _ = typeof XRWebGLBinding < "u",
 m = new ec(), d = {}, E = e.getContextAttributes(), b = null, v = null, w = [], A = [], I = new nt(), L = null, S = new Me();
    S.viewport = new te();
    let y = new Me();
    y.viewport = new te();
    let P = [S, y], O = new Ia(), V = null, W = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(Y) {
      let tt = w[Y];
      return tt === void 0 && (tt = new Ri(), w[Y] = tt), tt.getTargetRaySpace();
    }, this.getControllerGrip = function(Y) {
      let tt = w[Y];
      return tt === void 0 && (tt = new Ri(), w[Y] = tt), tt.getGripSpace();
    }, this.getHand = function(Y) {
      let tt = w[Y];
      return tt === void 0 && (tt = new Ri(), w[Y] = tt), tt.getHandSpace();
    };
    function q(Y) {
      let tt = A.indexOf(Y.inputSource);
      if (tt === -1) return;
      let vt = w[tt];
      vt !== void 0 && (vt.update(Y.inputSource, Y.frame, l || a), vt.dispatchEvent({ type: Y.type, data: Y.inputSource }));
    }
    function G() {
      s.removeEventListener("select", q), s.removeEventListener("selectstart", q), s.removeEventListener("selectend", q), s.removeEventListener("squeeze",
 q), s.removeEventListener("squeezestart", q), s.removeEventListener("squeezeend", q), s.removeEventListener("end", G), s.removeEventListener("inputsourceschange",
 et);
      for (let Y = 0; Y < w.length; Y++) {
        let tt = A[Y];
        tt !== null && (A[Y] = null, w[Y].disconnect(tt));
      }
      V = null, W = null, m.reset();
      for (let Y in d) delete d[Y];
      t.setRenderTarget(b), f = null, p = null, u = null, s = null, v = null, Zt.stop(), n.isPresenting = false, t.setPixelRatio(L), t.setSize(I.width,
 I.height, false), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Y) {
      r = Y, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Y) {
      o = Y, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || a;
    }, this.setReferenceSpace = function(Y) {
      l = Y;
    }, this.getBaseLayer = function() {
      return p !== null ? p : f;
    }, this.getBinding = function() {
      return u === null && _ && (u = new XRWebGLBinding(s, e)), u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(Y) {
      if (s = Y, s !== null) {
        if (b = t.getRenderTarget(), s.addEventListener("select", q), s.addEventListener("selectstart", q), s.addEventListener("selectend", q),
 s.addEventListener("squeeze", q), s.addEventListener("squeezestart", q), s.addEventListener("squeezeend", q), s.addEventListener("end", G),
 s.addEventListener("inputsourceschange", et), E.xrCompatible !== true && await e.makeXRCompatible(), L = t.getPixelRatio(), t.getSize(I), _ && "createProjectionLayer" in XRWebGLBinding.prototype) {

          let vt = null, Rt = null, bt = null;
          E.depth && (bt = E.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, vt = E.stencil ? Hi : Ei, Rt = E.stencil ? ki : Bn);
          let Xt = { colorFormat: e.RGBA8, depthFormat: bt, scaleFactor: r };
          u = this.getBinding(), p = u.createProjectionLayer(Xt), s.updateRenderState({ layers: [p] }), t.setPixelRatio(1), t.setSize(p.textureWidth,
 p.textureHeight, false), v = new Qe(p.textureWidth, p.textureHeight, { format: We, type: en, depthTexture: new Li(p.textureWidth, p.textureHeight,
 Rt, void 0, void 0, void 0, void 0, void 0, void 0, vt), stencilBuffer: E.stencil, colorSpace: t.outputColorSpace, samples: E.antialias ? 4 : 0,
 resolveDepthBuffer: p.ignoreDepthValues === false, resolveStencilBuffer: p.ignoreDepthValues === false });
        } else {
          let vt = { antialias: E.antialias, alpha: true, depth: E.depth, stencil: E.stencil, framebufferScaleFactor: r };
          f = new XRWebGLLayer(s, e, vt), s.updateRenderState({ baseLayer: f }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight,
 false), v = new Qe(f.framebufferWidth, f.framebufferHeight, { format: We, type: en, colorSpace: t.outputColorSpace, stencilBuffer: E.stencil,
 resolveDepthBuffer: f.ignoreDepthValues === false, resolveStencilBuffer: f.ignoreDepthValues === false });
        }
        v.isXRRenderTarget = true, this.setFoveation(c), l = null, a = await s.requestReferenceSpace(o), Zt.setContext(s), Zt.start(), n.isPresenting = true,
 n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null) return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return m.getDepthTexture();
    };
    function et(Y) {
      for (let tt = 0; tt < Y.removed.length; tt++) {
        let vt = Y.removed[tt], Rt = A.indexOf(vt);
        Rt >= 0 && (A[Rt] = null, w[Rt].disconnect(vt));
      }
      for (let tt = 0; tt < Y.added.length; tt++) {
        let vt = Y.added[tt], Rt = A.indexOf(vt);
        if (Rt === -1) {
          for (let Xt = 0; Xt < w.length; Xt++) if (Xt >= A.length) {
            A.push(vt), Rt = Xt;
            break;
          } else if (A[Xt] === null) {
            A[Xt] = vt, Rt = Xt;
            break;
          }
          if (Rt === -1) break;
        }
        let bt = w[Rt];
        bt && bt.connect(vt);
      }
    }
    let H = new R(), ut = new R();
    function _t(Y, tt, vt) {
      H.setFromMatrixPosition(tt.matrixWorld), ut.setFromMatrixPosition(vt.matrixWorld);
      let Rt = H.distanceTo(ut), bt = tt.projectionMatrix.elements, Xt = vt.projectionMatrix.elements, re = bt[14] / (bt[10] - 1), C = bt[14] / (bt[10] + 1),
 j = (bt[9] + 1) / bt[5], $ = (bt[9] - 1) / bt[5], J = (bt[8] - 1) / bt[0], Z = (Xt[8] + 1) / Xt[0], ct = re * J, it = re * Z, ht = Rt / (-J + Z),
 Ot = ht * -J;
      if (tt.matrixWorld.decompose(Y.position, Y.quaternion, Y.scale), Y.translateX(Ot), Y.translateZ(ht), Y.matrixWorld.compose(Y.position,
 Y.quaternion, Y.scale), Y.matrixWorldInverse.copy(Y.matrixWorld).invert(), bt[10] === -1) Y.projectionMatrix.copy(tt.projectionMatrix), Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);
      else {
        let Ft = re + ht, T = C + ht, x = ct - Ot, F = it + (Rt - Ot), k = j * C / T * Ft, Q = $ * C / T * Ft;
        Y.projectionMatrix.makePerspective(x, F, k, Q, Ft, T), Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert();
      }
    }
    function yt(Y, tt) {
      tt === null ? Y.matrixWorld.copy(Y.matrix) : Y.matrixWorld.multiplyMatrices(tt.matrixWorld, Y.matrix), Y.matrixWorldInverse.copy(Y.matrixWorld).invert();
    }
    this.updateCamera = function(Y) {
      if (s === null) return;
      let tt = Y.near, vt = Y.far;
      m.texture !== null && (m.depthNear > 0 && (tt = m.depthNear), m.depthFar > 0 && (vt = m.depthFar)), O.near = y.near = S.near = tt, O.far = y.far = S.far = vt,
 (V !== O.near || W !== O.far) && (s.updateRenderState({ depthNear: O.near, depthFar: O.far }), V = O.near, W = O.far), O.layers.mask = Y.layers.mask | 6,
 S.layers.mask = O.layers.mask & 3, y.layers.mask = O.layers.mask & 5;
      let Rt = Y.parent, bt = O.cameras;
      yt(O, Rt);
      for (let Xt = 0; Xt < bt.length; Xt++) yt(bt[Xt], Rt);
      bt.length === 2 ? _t(O, S, y) : O.projectionMatrix.copy(S.projectionMatrix), zt(Y, O, Rt);
    };
    function zt(Y, tt, vt) {
      vt === null ? Y.matrix.copy(tt.matrixWorld) : (Y.matrix.copy(vt.matrixWorld), Y.matrix.invert(), Y.matrix.multiply(tt.matrixWorld)), Y.matrix.decompose(Y.position,
 Y.quaternion, Y.scale), Y.updateMatrixWorld(true), Y.projectionMatrix.copy(tt.projectionMatrix), Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),
 Y.isPerspectiveCamera && (Y.fov = Nr * 2 * Math.atan(1 / Y.projectionMatrix.elements[5]), Y.zoom = 1);
    }
    this.getCamera = function() {
      return O;
    }, this.getFoveation = function() {
      if (!(p === null && f === null)) return c;
    }, this.setFoveation = function(Y) {
      c = Y, p !== null && (p.fixedFoveation = Y), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = Y);
    }, this.hasDepthSensing = function() {
      return m.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return m.getMesh(O);
    }, this.getCameraTexture = function(Y) {
      return d[Y];
    };
    let Yt = null;
    function jt(Y, tt) {
      if (h = tt.getViewerPose(l || a), g = tt, h !== null) {
        let vt = h.views;
        f !== null && (t.setRenderTargetFramebuffer(v, f.framebuffer), t.setRenderTarget(v));
        let Rt = false;
        vt.length !== O.cameras.length && (O.cameras.length = 0, Rt = true);
        for (let C = 0; C < vt.length; C++) {
          let j = vt[C], $ = null;
          if (f !== null) $ = f.getViewport(j);
          else {
            let Z = u.getViewSubImage(p, j);
            $ = Z.viewport, C === 0 && (t.setRenderTargetTextures(v, Z.colorTexture, Z.depthStencilTexture), t.setRenderTarget(v));
          }
          let J = P[C];
          J === void 0 && (J = new Me(), J.layers.enable(C), J.viewport = new te(), P[C] = J), J.matrix.fromArray(j.transform.matrix), J.matrix.decompose(J.position,
 J.quaternion, J.scale), J.projectionMatrix.fromArray(j.projectionMatrix), J.projectionMatrixInverse.copy(J.projectionMatrix).invert(), J.viewport.set($.x,
 $.y, $.width, $.height), C === 0 && (O.matrix.copy(J.matrix), O.matrix.decompose(O.position, O.quaternion, O.scale)), Rt === true && O.cameras.push(J);
        }
        let bt = s.enabledFeatures;
        if (bt && bt.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && _) {
          u = n.getBinding();
          let C = u.getDepthInformation(vt[0]);
          C && C.isValid && C.texture && m.init(C, s.renderState);
        }
        if (bt && bt.includes("camera-access") && _) {
          t.state.unbindTexture(), u = n.getBinding();
          for (let C = 0; C < vt.length; C++) {
            let j = vt[C].camera;
            if (j) {
              let $ = d[j];
              $ || ($ = new Ts(), d[j] = $);
              let J = u.getCameraImage(j);
              $.sourceTexture = J;
            }
          }
        }
      }
      for (let vt = 0; vt < w.length; vt++) {
        let Rt = A[vt], bt = w[vt];
        Rt !== null && bt !== void 0 && bt.update(Rt, tt, l || a);
      }
      Yt && Yt(Y, tt), tt.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: tt }), g = null;
    }
    let Zt = new fu();
    Zt.setAnimationLoop(jt), this.setAnimationLoop = function(Y) {
      Yt = Y;
    }, this.dispose = function() {
    };
  }
}, ni = new Le(), i_ = new Kt();
function s_(i30, t) {
  function e(m, d) {
    m.matrixAutoUpdate === true && m.updateMatrix(), d.value.copy(m.matrix);
  }
  function n(m, d) {
    d.color.getRGB(m.fogColor.value, Bl(i30)), d.isFog ? (m.fogNear.value = d.near, m.fogFar.value = d.far) : d.isFogExp2 && (m.fogDensity.value = d.density);
  }
  function s(m, d, E, b, v) {
    d.isMeshBasicMaterial || d.isMeshLambertMaterial ? r(m, d) : d.isMeshToonMaterial ? (r(m, d), u(m, d)) : d.isMeshPhongMaterial ? (r(m, d),
 h(m, d)) : d.isMeshStandardMaterial ? (r(m, d), p(m, d), d.isMeshPhysicalMaterial && f(m, d, v)) : d.isMeshMatcapMaterial ? (r(m, d), g(m, d)) : d.isMeshDepthMaterial ? r(m,
 d) : d.isMeshDistanceMaterial ? (r(m, d), _(m, d)) : d.isMeshNormalMaterial ? r(m, d) : d.isLineBasicMaterial ? (a(m, d), d.isLineDashedMaterial && o(m,
 d)) : d.isPointsMaterial ? c(m, d, E, b) : d.isSpriteMaterial ? l(m, d) : d.isShadowMaterial ? (m.color.value.copy(d.color), m.opacity.value = d.opacity) : d.isShaderMaterial && (d.uniformsNeedUpdate = false);
  }
  function r(m, d) {
    m.opacity.value = d.opacity, d.color && m.diffuse.value.copy(d.color), d.emissive && m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),
 d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)),
 d.bumpMap && (m.bumpMap.value = d.bumpMap, e(d.bumpMap, m.bumpMapTransform), m.bumpScale.value = d.bumpScale, d.side === Re && (m.bumpScale.value *= -1)),
 d.normalMap && (m.normalMap.value = d.normalMap, e(d.normalMap, m.normalMapTransform), m.normalScale.value.copy(d.normalScale), d.side === Re && m.normalScale.value.negate()),
 d.displacementMap && (m.displacementMap.value = d.displacementMap, e(d.displacementMap, m.displacementMapTransform), m.displacementScale.value = d.displacementScale,
 m.displacementBias.value = d.displacementBias), d.emissiveMap && (m.emissiveMap.value = d.emissiveMap, e(d.emissiveMap, m.emissiveMapTransform)),
 d.specularMap && (m.specularMap.value = d.specularMap, e(d.specularMap, m.specularMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
    let E = t.get(d), b = E.envMap, v = E.envMapRotation;
    b && (m.envMap.value = b, ni.copy(v), ni.x *= -1, ni.y *= -1, ni.z *= -1, b.isCubeTexture && b.isRenderTargetTexture === false && (ni.y *= -1,
 ni.z *= -1), m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(ni)), m.flipEnvMap.value = b.isCubeTexture && b.isRenderTargetTexture === false ? -1 : 1,
 m.reflectivity.value = d.reflectivity, m.ior.value = d.ior, m.refractionRatio.value = d.refractionRatio), d.lightMap && (m.lightMap.value = d.lightMap,
 m.lightMapIntensity.value = d.lightMapIntensity, e(d.lightMap, m.lightMapTransform)), d.aoMap && (m.aoMap.value = d.aoMap, m.aoMapIntensity.value = d.aoMapIntensity,
 e(d.aoMap, m.aoMapTransform));
  }
  function a(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, d.map && (m.map.value = d.map, e(d.map, m.mapTransform));
  }
  function o(m, d) {
    m.dashSize.value = d.dashSize, m.totalSize.value = d.dashSize + d.gapSize, m.scale.value = d.scale;
  }
  function c(m, d, E, b) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.size.value = d.size * E, m.scale.value = b * 0.5, d.map && (m.map.value = d.map,
 e(d.map, m.uvTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function l(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.rotation.value = d.rotation, d.map && (m.map.value = d.map, e(d.map, m.mapTransform)),
 d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function h(m, d) {
    m.specular.value.copy(d.specular), m.shininess.value = Math.max(d.shininess, 1e-4);
  }
  function u(m, d) {
    d.gradientMap && (m.gradientMap.value = d.gradientMap);
  }
  function p(m, d) {
    m.metalness.value = d.metalness, d.metalnessMap && (m.metalnessMap.value = d.metalnessMap, e(d.metalnessMap, m.metalnessMapTransform)), m.roughness.value = d.roughness,
 d.roughnessMap && (m.roughnessMap.value = d.roughnessMap, e(d.roughnessMap, m.roughnessMapTransform)), d.envMap && (m.envMapIntensity.value = d.envMapIntensity);
  }
  function f(m, d, E) {
    m.ior.value = d.ior, d.sheen > 0 && (m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen), m.sheenRoughness.value = d.sheenRoughness,
 d.sheenColorMap && (m.sheenColorMap.value = d.sheenColorMap, e(d.sheenColorMap, m.sheenColorMapTransform)), d.sheenRoughnessMap && (m.sheenRoughnessMap.value = d.sheenRoughnessMap,
 e(d.sheenRoughnessMap, m.sheenRoughnessMapTransform))), d.clearcoat > 0 && (m.clearcoat.value = d.clearcoat, m.clearcoatRoughness.value = d.clearcoatRoughness,
 d.clearcoatMap && (m.clearcoatMap.value = d.clearcoatMap, e(d.clearcoatMap, m.clearcoatMapTransform)), d.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap,
 e(d.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), d.clearcoatNormalMap && (m.clearcoatNormalMap.value = d.clearcoatNormalMap, e(d.clearcoatNormalMap,
 m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale), d.side === Re && m.clearcoatNormalScale.value.negate())),
 d.dispersion > 0 && (m.dispersion.value = d.dispersion), d.iridescence > 0 && (m.iridescence.value = d.iridescence, m.iridescenceIOR.value = d.iridescenceIOR,
 m.iridescenceThicknessMinimum.value = d.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = d.iridescenceThicknessRange[1],
 d.iridescenceMap && (m.iridescenceMap.value = d.iridescenceMap, e(d.iridescenceMap, m.iridescenceMapTransform)), d.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = d.iridescenceThicknessMap,
 e(d.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), d.transmission > 0 && (m.transmission.value = d.transmission, m.transmissionSamplerMap.value = E.texture,
 m.transmissionSamplerSize.value.set(E.width, E.height), d.transmissionMap && (m.transmissionMap.value = d.transmissionMap, e(d.transmissionMap,
 m.transmissionMapTransform)), m.thickness.value = d.thickness, d.thicknessMap && (m.thicknessMap.value = d.thicknessMap, e(d.thicknessMap, m.thicknessMapTransform)),
 m.attenuationDistance.value = d.attenuationDistance, m.attenuationColor.value.copy(d.attenuationColor)), d.anisotropy > 0 && (m.anisotropyVector.value.set(d.anisotropy * Math.cos(d.anisotropyRotation),
 d.anisotropy * Math.sin(d.anisotropyRotation)), d.anisotropyMap && (m.anisotropyMap.value = d.anisotropyMap, e(d.anisotropyMap, m.anisotropyMapTransform))),
 m.specularIntensity.value = d.specularIntensity, m.specularColor.value.copy(d.specularColor), d.specularColorMap && (m.specularColorMap.value = d.specularColorMap,
 e(d.specularColorMap, m.specularColorMapTransform)), d.specularIntensityMap && (m.specularIntensityMap.value = d.specularIntensityMap, e(d.specularIntensityMap,
 m.specularIntensityMapTransform));
  }
  function g(m, d) {
    d.matcap && (m.matcap.value = d.matcap);
  }
  function _(m, d) {
    let E = t.get(d).light;
    m.referencePosition.value.setFromMatrixPosition(E.matrixWorld), m.nearDistance.value = E.shadow.camera.near, m.farDistance.value = E.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
function r_(i30, t, e, n) {
  let s = {}, r = {}, a = [], o = i30.getParameter(i30.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(E, b) {
    let v = b.program;
    n.uniformBlockBinding(E, v);
  }
  function l(E, b) {
    let v = s[E.id];
    v === void 0 && (g(E), v = h(E), s[E.id] = v, E.addEventListener("dispose", m));
    let w = b.program;
    n.updateUBOMapping(E, w);
    let A = t.render.frame;
    r[E.id] !== A && (p(E), r[E.id] = A);
  }
  function h(E) {
    let b = u();
    E.__bindingPointIndex = b;
    let v = i30.createBuffer(), w = E.__size, A = E.usage;
    return i30.bindBuffer(i30.UNIFORM_BUFFER, v), i30.bufferData(i30.UNIFORM_BUFFER, w, A), i30.bindBuffer(i30.UNIFORM_BUFFER, null), i30.bindBufferBase(i30.UNIFORM_BUFFER,
 b, v), v;
  }
  function u() {
    for (let E = 0; E < o; E++) if (a.indexOf(E) === -1) return a.push(E), E;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function p(E) {
    let b = s[E.id], v = E.uniforms, w = E.__cache;
    i30.bindBuffer(i30.UNIFORM_BUFFER, b);
    for (let A = 0, I = v.length; A < I; A++) {
      let L = Array.isArray(v[A]) ? v[A] : [v[A]];
      for (let S = 0, y = L.length; S < y; S++) {
        let P = L[S];
        if (f(P, A, S, w) === true) {
          let O = P.__offset, V = Array.isArray(P.value) ? P.value : [P.value], W = 0;
          for (let q = 0; q < V.length; q++) {
            let G = V[q], et = _(G);
            typeof G == "number" || typeof G == "boolean" ? (P.__data[0] = G, i30.bufferSubData(i30.UNIFORM_BUFFER, O + W, P.__data)) : G.isMatrix3 ? (P.__data[0] = G.elements[0],
 P.__data[1] = G.elements[1], P.__data[2] = G.elements[2], P.__data[3] = 0, P.__data[4] = G.elements[3], P.__data[5] = G.elements[4], P.__data[6] = G.elements[5],
 P.__data[7] = 0, P.__data[8] = G.elements[6], P.__data[9] = G.elements[7], P.__data[10] = G.elements[8], P.__data[11] = 0) : (G.toArray(P.__data,
 W), W += et.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i30.bufferSubData(i30.UNIFORM_BUFFER, O, P.__data);
        }
      }
    }
    i30.bindBuffer(i30.UNIFORM_BUFFER, null);
  }
  function f(E, b, v, w) {
    let A = E.value, I = b + "_" + v;
    if (w[I] === void 0) return typeof A == "number" || typeof A == "boolean" ? w[I] = A : w[I] = A.clone(), true;
    {
      let L = w[I];
      if (typeof A == "number" || typeof A == "boolean") {
        if (L !== A) return w[I] = A, true;
      } else if (L.equals(A) === false) return L.copy(A), true;
    }
    return false;
  }
  function g(E) {
    let b = E.uniforms, v = 0, w = 16;
    for (let I = 0, L = b.length; I < L; I++) {
      let S = Array.isArray(b[I]) ? b[I] : [b[I]];
      for (let y = 0, P = S.length; y < P; y++) {
        let O = S[y], V = Array.isArray(O.value) ? O.value : [O.value];
        for (let W = 0, q = V.length; W < q; W++) {
          let G = V[W], et = _(G), H = v % w, ut = H % et.boundary, _t = H + ut;
          v += ut, _t !== 0 && w - _t < et.storage && (v += w - _t), O.__data = new Float32Array(et.storage / Float32Array.BYTES_PER_ELEMENT),
 O.__offset = v, v += et.storage;
        }
      }
    }
    let A = v % w;
    return A > 0 && (v += w - A), E.__size = v, E.__cache = {}, this;
  }
  function _(E) {
    let b = { boundary: 0, storage: 0 };
    return typeof E == "number" || typeof E == "boolean" ? (b.boundary = 4, b.storage = 4) : E.isVector2 ? (b.boundary = 8, b.storage = 8) : E.isVector3 || E.isColor ? (b.boundary = 16,
 b.storage = 12) : E.isVector4 ? (b.boundary = 16, b.storage = 16) : E.isMatrix3 ? (b.boundary = 48, b.storage = 48) : E.isMatrix4 ? (b.boundary = 64,
 b.storage = 64) : E.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",
 E), b;
  }
  function m(E) {
    let b = E.target;
    b.removeEventListener("dispose", m);
    let v = a.indexOf(b.__bindingPointIndex);
    a.splice(v, 1), i30.deleteBuffer(s[b.id]), delete s[b.id], delete r[b.id];
  }
  function d() {
    for (let E in s) i30.deleteBuffer(s[E]);
    a = [], s = {}, r = {};
  }
  return { bind: c, update: l, dispose: d };
}
var ic = class {
  constructor(t = {}) {
    let { canvas: e = Uh(), context: n = null, depth: s = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: c = true,
 preserveDrawingBuffer: l = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: u = false, reversedDepthBuffer: p = false } = t;
    this.isWebGLRenderer = true;
    let f;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      f = n.getContextAttributes().alpha;
    } else f = a;
    let g = new Uint32Array(4), _ = new Int32Array(4), m = null, d = null, E = [], b = [];
    this.domElement = e, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true,
 this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = En, this.toneMappingExposure = 1,
 this.transmissionResolutionScale = 1;
    let v = this, w = false;
    this._outputColorSpace = Pe;
    let A = 0, I = 0, L = null, S = -1, y = null, P = new te(), O = new te(), V = null, W = new Ut(0), q = 0, G = e.width, et = e.height, H = 1,
 ut = null, _t = null, yt = new te(0, 0, G, et), zt = new te(0, 0, G, et), Yt = false, jt = new Ii(), Zt = false, Y = false, tt = new Kt(), vt = new R(),
 Rt = new te(), bt = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, Xt = false;
    function re() {
      return L === null ? H : 1;
    }
    let C = n;
    function j(M, U) {
      return e.getContext(M, U);
    }
    try {
      let M = { alpha: true, depth: s, stencil: r, antialias: o, premultipliedAlpha: c, preserveDrawingBuffer: l, powerPreference: h, failIfMajorPerformanceCaveat: u };
      if ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${"180"}`), e.addEventListener("webglcontextlost", dt, false), e.addEventListener("webglcontextrestored",
 Mt, false), e.addEventListener("webglcontextcreationerror", rt, false), C === null) {
        let U = "webgl2";
        if (C = j(U, M), C === null) throw j(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (M) {
      throw console.error("THREE.WebGLRenderer: " + M.message), M;
    }
    let $, J, Z, ct, it, ht, Ot, Ft, T, x, F, k, Q, X, wt, lt, Et, Tt, st, gt, Dt, Ct, pt, kt;
    function D() {
      $ = new bm(C), $.init(), Ct = new t_(C, $), J = new gm(C, $, t, Ct), Z = new Qg(C, $), J.reversedDepthBuffer && p && Z.buffers.depth.setReversed(true),
 ct = new Am(C), it = new zg(), ht = new jg(C, $, Z, it, J, Ct, ct), Ot = new xm(v), Ft = new Sm(v), T = new Pd(C), pt = new pm(C, T), x = new Em(C,
 T, ct, pt), F = new Cm(C, x, T, ct), st = new wm(C, J, ht), lt = new _m(it), k = new Bg(v, Ot, Ft, $, J, pt, lt), Q = new s_(v, it), X = new kg(),
 wt = new Yg($), Tt = new fm(v, Ot, Ft, Z, F, f, c), Et = new $g(v, F, J), kt = new r_(C, ct, J, Z), gt = new mm(C, $, ct), Dt = new Tm(C, $,
 ct), ct.programs = k.programs, v.capabilities = J, v.extensions = $, v.properties = it, v.renderLists = X, v.shadowMap = Et, v.state = Z, v.info = ct;
    }
    D();
    let ot = new nc(v, C);
    this.xr = ot, this.getContext = function() {
      return C;
    }, this.getContextAttributes = function() {
      return C.getContextAttributes();
    }, this.forceContextLoss = function() {
      let M = $.get("WEBGL_lose_context");
      M && M.loseContext();
    }, this.forceContextRestore = function() {
      let M = $.get("WEBGL_lose_context");
      M && M.restoreContext();
    }, this.getPixelRatio = function() {
      return H;
    }, this.setPixelRatio = function(M) {
      M !== void 0 && (H = M, this.setSize(G, et, false));
    }, this.getSize = function(M) {
      return M.set(G, et);
    }, this.setSize = function(M, U, B = true) {
      if (ot.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      G = M, et = U, e.width = Math.floor(M * H), e.height = Math.floor(U * H), B === true && (e.style.width = M + "px", e.style.height = U + "px"),
 this.setViewport(0, 0, M, U);
    }, this.getDrawingBufferSize = function(M) {
      return M.set(G * H, et * H).floor();
    }, this.setDrawingBufferSize = function(M, U, B) {
      G = M, et = U, H = B, e.width = Math.floor(M * B), e.height = Math.floor(U * B), this.setViewport(0, 0, M, U);
    }, this.getCurrentViewport = function(M) {
      return M.copy(P);
    }, this.getViewport = function(M) {
      return M.copy(yt);
    }, this.setViewport = function(M, U, B, z) {
      M.isVector4 ? yt.set(M.x, M.y, M.z, M.w) : yt.set(M, U, B, z), Z.viewport(P.copy(yt).multiplyScalar(H).round());
    }, this.getScissor = function(M) {
      return M.copy(zt);
    }, this.setScissor = function(M, U, B, z) {
      M.isVector4 ? zt.set(M.x, M.y, M.z, M.w) : zt.set(M, U, B, z), Z.scissor(O.copy(zt).multiplyScalar(H).round());
    }, this.getScissorTest = function() {
      return Yt;
    }, this.setScissorTest = function(M) {
      Z.setScissorTest(Yt = M);
    }, this.setOpaqueSort = function(M) {
      ut = M;
    }, this.setTransparentSort = function(M) {
      _t = M;
    }, this.getClearColor = function(M) {
      return M.copy(Tt.getClearColor());
    }, this.setClearColor = function() {
      Tt.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Tt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Tt.setClearAlpha(...arguments);
    }, this.clear = function(M = true, U = true, B = true) {
      let z = 0;
      if (M) {
        let N = false;
        if (L !== null) {
          let at = L.texture.format;
          N = at === $a || at === Ja || at === Za;
        }
        if (N) {
          let at = L.texture.type, mt = at === en || at === Bn || at === zi || at === ki || at === Xa || at === qa, St = Tt.getClearColor(),
 xt = Tt.getClearAlpha(), Lt = St.r, Nt = St.g, It = St.b;
          mt ? (g[0] = Lt, g[1] = Nt, g[2] = It, g[3] = xt, C.clearBufferuiv(C.COLOR, 0, g)) : (_[0] = Lt, _[1] = Nt, _[2] = It, _[3] = xt, C.clearBufferiv(C.COLOR,
 0, _));
        } else z |= C.COLOR_BUFFER_BIT;
      }
      U && (z |= C.DEPTH_BUFFER_BIT), B && (z |= C.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), C.clear(z);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", dt, false), e.removeEventListener("webglcontextrestored", Mt, false), e.removeEventListener("webglcontextcreationerror",
 rt, false), Tt.dispose(), X.dispose(), wt.dispose(), it.dispose(), Ot.dispose(), Ft.dispose(), F.dispose(), pt.dispose(), kt.dispose(), k.dispose(),
 ot.dispose(), ot.removeEventListener("sessionstart", sn), ot.removeEventListener("sessionend", ac), zn.stop();
    };
    function dt(M) {
      M.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), w = true;
    }
    function Mt() {
      console.log("THREE.WebGLRenderer: Context Restored."), w = false;
      let M = ct.autoReset, U = Et.enabled, B = Et.autoUpdate, z = Et.needsUpdate, N = Et.type;
      D(), ct.autoReset = M, Et.enabled = U, Et.autoUpdate = B, Et.needsUpdate = z, Et.type = N;
    }
    function rt(M) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", M.statusMessage);
    }
    function K(M) {
      let U = M.target;
      U.removeEventListener("dispose", K), At(U);
    }
    function At(M) {
      Bt(M), it.remove(M);
    }
    function Bt(M) {
      let U = it.get(M).programs;
      U !== void 0 && (U.forEach(function(B) {
        k.releaseProgram(B);
      }), M.isShaderMaterial && k.releaseShaderCache(M));
    }
    this.renderBufferDirect = function(M, U, B, z, N, at) {
      U === null && (U = bt);
      let mt = N.isMesh && N.matrixWorld.determinant() < 0, St = xu(M, U, B, z, N);
      Z.setMaterial(z, mt);
      let xt = B.index, Lt = 1;
      if (z.wireframe === true) {
        if (xt = x.getWireframeAttribute(B), xt === void 0) return;
        Lt = 2;
      }
      let Nt = B.drawRange, It = B.attributes.position, qt = Nt.start * Lt, ne = (Nt.start + Nt.count) * Lt;
      at !== null && (qt = Math.max(qt, at.start * Lt), ne = Math.min(ne, (at.start + at.count) * Lt)), xt !== null ? (qt = Math.max(qt, 0),
 ne = Math.min(ne, xt.count)) : It != null && (qt = Math.max(qt, 0), ne = Math.min(ne, It.count));
      let de = ne - qt;
      if (de < 0 || de === 1 / 0) return;
      pt.setup(N, z, St, B, xt);
      let oe, se = gt;
      if (xt !== null && (oe = T.get(xt), se = Dt, se.setIndex(oe)), N.isMesh) z.wireframe === true ? (Z.setLineWidth(z.wireframeLinewidth * re()),
 se.setMode(C.LINES)) : se.setMode(C.TRIANGLES);
      else if (N.isLine) {
        let Pt = z.linewidth;
        Pt === void 0 && (Pt = 1), Z.setLineWidth(Pt * re()), N.isLineSegments ? se.setMode(C.LINES) : N.isLineLoop ? se.setMode(C.LINE_LOOP) : se.setMode(C.LINE_STRIP);
      } else N.isPoints ? se.setMode(C.POINTS) : N.isSprite && se.setMode(C.TRIANGLES);
      if (N.isBatchedMesh) if (N._multiDrawInstances !== null) Ti("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),
 se.renderMultiDrawInstances(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount, N._multiDrawInstances);
      else if ($.get("WEBGL_multi_draw")) se.renderMultiDraw(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount);
      else {
        let Pt = N._multiDrawStarts, ce = N._multiDrawCounts, $t = N._multiDrawCount, De = xt ? T.get(xt).bytesPerElement : 1, ri = it.get(z).currentProgram.getUniforms();
        for (let Ue = 0; Ue < $t; Ue++) ri.setValue(C, "_gl_DrawID", Ue), se.render(Pt[Ue] / De, ce[Ue]);
      }
      else if (N.isInstancedMesh) se.renderInstances(qt, de, N.count);
      else if (B.isInstancedBufferGeometry) {
        let Pt = B._maxInstanceCount !== void 0 ? B._maxInstanceCount : 1 / 0, ce = Math.min(B.instanceCount, Pt);
        se.renderInstances(qt, de, ce);
      } else se.render(qt, de);
    };
    function ae(M, U, B) {
      M.transparent === true && M.side === tn && M.forceSinglePass === false ? (M.side = Re, M.needsUpdate = true, Js(M, U, B), M.side = yn,
 M.needsUpdate = true, Js(M, U, B), M.side = tn) : Js(M, U, B);
    }
    this.compile = function(M, U, B = null) {
      B === null && (B = M), d = wt.get(B), d.init(U), b.push(d), B.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (d.pushLight(N), N.castShadow && d.pushShadow(N));
      }), M !== B && M.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (d.pushLight(N), N.castShadow && d.pushShadow(N));
      }), d.setupLights();
      let z = /* @__PURE__ */ new Set();
      return M.traverse(function(N) {
        if (!(N.isMesh || N.isPoints || N.isLine || N.isSprite)) return;
        let at = N.material;
        if (at) if (Array.isArray(at)) for (let mt = 0; mt < at.length; mt++) {
          let St = at[mt];
          ae(St, B, N), z.add(St);
        }
        else ae(at, B, N), z.add(at);
      }), d = b.pop(), z;
    }, this.compileAsync = function(M, U, B = null) {
      let z = this.compile(M, U, B);
      return new Promise((N) => {
        function at() {
          if (z.forEach(function(mt) {
            it.get(mt).currentProgram.isReady() && z.delete(mt);
          }), z.size === 0) {
            N(M);
            return;
          }
          setTimeout(at, 10);
        }
        $.get("KHR_parallel_shader_compile") !== null ? at() : setTimeout(at, 10);
      });
    };
    let Qt = null;
    function dn(M) {
      Qt && Qt(M);
    }
    function sn() {
      zn.stop();
    }
    function ac() {
      zn.start();
    }
    let zn = new fu();
    zn.setAnimationLoop(dn), typeof self < "u" && zn.setContext(self), this.setAnimationLoop = function(M) {
      Qt = M, ot.setAnimationLoop(M), M === null ? zn.stop() : zn.start();
    }, ot.addEventListener("sessionstart", sn), ot.addEventListener("sessionend", ac), this.render = function(M, U) {
      if (U !== void 0 && U.isCamera !== true) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (w === true) return;
      if (M.matrixWorldAutoUpdate === true && M.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === true && U.updateMatrixWorld(),
 ot.enabled === true && ot.isPresenting === true && (ot.cameraAutoUpdate === true && ot.updateCamera(U), U = ot.getCamera()), M.isScene === true && M.onBeforeRender(v,
 M, U, L), d = wt.get(M, b.length), d.init(U), b.push(d), tt.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), jt.setFromProjectionMatrix(tt,
 $e, U.reversedDepth), Y = this.localClippingEnabled, Zt = lt.init(this.clippingPlanes, Y), m = X.get(M, E.length), m.init(), E.push(m), ot.enabled === true && ot.isPresenting === true) {

        let at = v.xr.getDepthSensingMesh();
        at !== null && Po(at, U, -1 / 0, v.sortObjects);
      }
      Po(M, U, 0, v.sortObjects), m.finish(), v.sortObjects === true && m.sort(ut, _t), Xt = ot.enabled === false || ot.isPresenting === false || ot.hasDepthSensing() === false,
 Xt && Tt.addToRenderList(m, M), this.info.render.frame++, Zt === true && lt.beginShadows();
      let B = d.state.shadowsArray;
      Et.render(B, M, U), Zt === true && lt.endShadows(), this.info.autoReset === true && this.info.reset();
      let z = m.opaque, N = m.transmissive;
      if (d.setupLights(), U.isArrayCamera) {
        let at = U.cameras;
        if (N.length > 0) for (let mt = 0, St = at.length; mt < St; mt++) {
          let xt = at[mt];
          lc(z, N, M, xt);
        }
        Xt && Tt.render(M);
        for (let mt = 0, St = at.length; mt < St; mt++) {
          let xt = at[mt];
          oc(m, M, xt, xt.viewport);
        }
      } else N.length > 0 && lc(z, N, M, U), Xt && Tt.render(M), oc(m, M, U);
      L !== null && I === 0 && (ht.updateMultisampleRenderTarget(L), ht.updateRenderTargetMipmap(L)), M.isScene === true && M.onAfterRender(v,
 M, U), pt.resetDefaultState(), S = -1, y = null, b.pop(), b.length > 0 ? (d = b[b.length - 1], Zt === true && lt.setGlobalState(v.clippingPlanes,
 d.state.camera)) : d = null, E.pop(), E.length > 0 ? m = E[E.length - 1] : m = null;
    };
    function Po(M, U, B, z) {
      if (M.visible === false) return;
      if (M.layers.test(U.layers)) {
        if (M.isGroup) B = M.renderOrder;
        else if (M.isLOD) M.autoUpdate === true && M.update(U);
        else if (M.isLight) d.pushLight(M), M.castShadow && d.pushShadow(M);
        else if (M.isSprite) {
          if (!M.frustumCulled || jt.intersectsSprite(M)) {
            z && Rt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(tt);
            let mt = F.update(M), St = M.material;
            St.visible && m.push(M, mt, St, B, Rt.z, null);
          }
        } else if ((M.isMesh || M.isLine || M.isPoints) && (!M.frustumCulled || jt.intersectsObject(M))) {
          let mt = F.update(M), St = M.material;
          if (z && (M.boundingSphere !== void 0 ? (M.boundingSphere === null && M.computeBoundingSphere(), Rt.copy(M.boundingSphere.center)) : (mt.boundingSphere === null && mt.computeBoundingSphere(),
 Rt.copy(mt.boundingSphere.center)), Rt.applyMatrix4(M.matrixWorld).applyMatrix4(tt)), Array.isArray(St)) {
            let xt = mt.groups;
            for (let Lt = 0, Nt = xt.length; Lt < Nt; Lt++) {
              let It = xt[Lt], qt = St[It.materialIndex];
              qt && qt.visible && m.push(M, mt, qt, B, Rt.z, It);
            }
          } else St.visible && m.push(M, mt, St, B, Rt.z, null);
        }
      }
      let at = M.children;
      for (let mt = 0, St = at.length; mt < St; mt++) Po(at[mt], U, B, z);
    }
    function oc(M, U, B, z) {
      let N = M.opaque, at = M.transmissive, mt = M.transparent;
      d.setupLightsView(B), Zt === true && lt.setGlobalState(v.clippingPlanes, B), z && Z.viewport(P.copy(z)), N.length > 0 && Zs(N, U, B), at.length > 0 && Zs(at,
 U, B), mt.length > 0 && Zs(mt, U, B), Z.buffers.depth.setTest(true), Z.buffers.depth.setMask(true), Z.buffers.color.setMask(true), Z.setPolygonOffset(false);
    }
    function lc(M, U, B, z) {
      if ((B.isScene === true ? B.overrideMaterial : null) !== null) return;
      d.state.transmissionRenderTarget[z.id] === void 0 && (d.state.transmissionRenderTarget[z.id] = new Qe(1, 1, { generateMipmaps: true, type: $.has("EXT_color_buffer_half_float") || $.has("EXT_color_buffer_float") ? Vi : en,
 minFilter: On, samples: 4, stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: Jt.workingColorSpace }));
      let at = d.state.transmissionRenderTarget[z.id], mt = z.viewport || P;
      at.setSize(mt.z * v.transmissionResolutionScale, mt.w * v.transmissionResolutionScale);
      let St = v.getRenderTarget(), xt = v.getActiveCubeFace(), Lt = v.getActiveMipmapLevel();
      v.setRenderTarget(at), v.getClearColor(W), q = v.getClearAlpha(), q < 1 && v.setClearColor(16777215, 0.5), v.clear(), Xt && Tt.render(B);
      let Nt = v.toneMapping;
      v.toneMapping = En;
      let It = z.viewport;
      if (z.viewport !== void 0 && (z.viewport = void 0), d.setupLightsView(z), Zt === true && lt.setGlobalState(v.clippingPlanes, z), Zs(M,
 B, z), ht.updateMultisampleRenderTarget(at), ht.updateRenderTargetMipmap(at), $.has("WEBGL_multisampled_render_to_texture") === false) {
        let qt = false;
        for (let ne = 0, de = U.length; ne < de; ne++) {
          let oe = U[ne], se = oe.object, Pt = oe.geometry, ce = oe.material, $t = oe.group;
          if (ce.side === tn && se.layers.test(z.layers)) {
            let De = ce.side;
            ce.side = Re, ce.needsUpdate = true, cc(se, B, z, Pt, ce, $t), ce.side = De, ce.needsUpdate = true, qt = true;
          }
        }
        qt === true && (ht.updateMultisampleRenderTarget(at), ht.updateRenderTargetMipmap(at));
      }
      v.setRenderTarget(St, xt, Lt), v.setClearColor(W, q), It !== void 0 && (z.viewport = It), v.toneMapping = Nt;
    }
    function Zs(M, U, B) {
      let z = U.isScene === true ? U.overrideMaterial : null;
      for (let N = 0, at = M.length; N < at; N++) {
        let mt = M[N], St = mt.object, xt = mt.geometry, Lt = mt.group, Nt = mt.material;
        Nt.allowOverride === true && z !== null && (Nt = z), St.layers.test(B.layers) && cc(St, U, B, xt, Nt, Lt);
      }
    }
    function cc(M, U, B, z, N, at) {
      M.onBeforeRender(v, U, B, z, N, at), M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse, M.matrixWorld), M.normalMatrix.getNormalMatrix(M.modelViewMatrix),
 N.onBeforeRender(v, U, B, z, M, at), N.transparent === true && N.side === tn && N.forceSinglePass === false ? (N.side = Re, N.needsUpdate = true,
 v.renderBufferDirect(B, U, z, N, M, at), N.side = yn, N.needsUpdate = true, v.renderBufferDirect(B, U, z, N, M, at), N.side = tn) : v.renderBufferDirect(B,
 U, z, N, M, at), M.onAfterRender(v, U, B, z, N, at);
    }
    function Js(M, U, B) {
      U.isScene !== true && (U = bt);
      let z = it.get(M), N = d.state.lights, at = d.state.shadowsArray, mt = N.state.version, St = k.getParameters(M, N.state, at, U, B), xt = k.getProgramCacheKey(St),
 Lt = z.programs;
      z.environment = M.isMeshStandardMaterial ? U.environment : null, z.fog = U.fog, z.envMap = (M.isMeshStandardMaterial ? Ft : Ot).get(M.envMap || z.environment),
 z.envMapRotation = z.environment !== null && M.envMap === null ? U.environmentRotation : M.envMapRotation, Lt === void 0 && (M.addEventListener("dispose",
 K), Lt = /* @__PURE__ */ new Map(), z.programs = Lt);
      let Nt = Lt.get(xt);
      if (Nt !== void 0) {
        if (z.currentProgram === Nt && z.lightsStateVersion === mt) return uc(M, St), Nt;
      } else St.uniforms = k.getUniforms(M), M.onBeforeCompile(St, v), Nt = k.acquireProgram(St, xt), Lt.set(xt, Nt), z.uniforms = St.uniforms;
      let It = z.uniforms;
      return (!M.isShaderMaterial && !M.isRawShaderMaterial || M.clipping === true) && (It.clippingPlanes = lt.uniform), uc(M, St), z.needsLights = yu(M),
 z.lightsStateVersion = mt, z.needsLights && (It.ambientLightColor.value = N.state.ambient, It.lightProbe.value = N.state.probe, It.directionalLights.value = N.state.directional,
 It.directionalLightShadows.value = N.state.directionalShadow, It.spotLights.value = N.state.spot, It.spotLightShadows.value = N.state.spotShadow,
 It.rectAreaLights.value = N.state.rectArea, It.ltc_1.value = N.state.rectAreaLTC1, It.ltc_2.value = N.state.rectAreaLTC2, It.pointLights.value = N.state.point,
 It.pointLightShadows.value = N.state.pointShadow, It.hemisphereLights.value = N.state.hemi, It.directionalShadowMap.value = N.state.directionalShadowMap,
 It.directionalShadowMatrix.value = N.state.directionalShadowMatrix, It.spotShadowMap.value = N.state.spotShadowMap, It.spotLightMatrix.value = N.state.spotLightMatrix,
 It.spotLightMap.value = N.state.spotLightMap, It.pointShadowMap.value = N.state.pointShadowMap, It.pointShadowMatrix.value = N.state.pointShadowMatrix),
 z.currentProgram = Nt, z.uniformsList = null, Nt;
    }
    function hc(M) {
      if (M.uniformsList === null) {
        let U = M.currentProgram.getUniforms();
        M.uniformsList = Xi.seqWithValue(U.seq, M.uniforms);
      }
      return M.uniformsList;
    }
    function uc(M, U) {
      let B = it.get(M);
      B.outputColorSpace = U.outputColorSpace, B.batching = U.batching, B.batchingColor = U.batchingColor, B.instancing = U.instancing, B.instancingColor = U.instancingColor,
 B.instancingMorph = U.instancingMorph, B.skinning = U.skinning, B.morphTargets = U.morphTargets, B.morphNormals = U.morphNormals, B.morphColors = U.morphColors,
 B.morphTargetsCount = U.morphTargetsCount, B.numClippingPlanes = U.numClippingPlanes, B.numIntersection = U.numClipIntersection, B.vertexAlphas = U.vertexAlphas,
 B.vertexTangents = U.vertexTangents, B.toneMapping = U.toneMapping;
    }
    function xu(M, U, B, z, N) {
      U.isScene !== true && (U = bt), ht.resetTextureUnits();
      let at = U.fog, mt = z.isMeshStandardMaterial ? U.environment : null, St = L === null ? v.outputColorSpace : L.isXRRenderTarget === true ? L.texture.colorSpace : Zn,
 xt = (z.isMeshStandardMaterial ? Ft : Ot).get(z.envMap || mt), Lt = z.vertexColors === true && !!B.attributes.color && B.attributes.color.itemSize === 4,
 Nt = !!B.attributes.tangent && (!!z.normalMap || z.anisotropy > 0), It = !!B.morphAttributes.position, qt = !!B.morphAttributes.normal, ne = !!B.morphAttributes.color,
 de = En;
      z.toneMapped && (L === null || L.isXRRenderTarget === true) && (de = v.toneMapping);
      let oe = B.morphAttributes.position || B.morphAttributes.normal || B.morphAttributes.color, se = oe !== void 0 ? oe.length : 0, Pt = it.get(z),
 ce = d.state.lights;
      if (Zt === true && (Y === true || M !== y)) {
        let be = M === y && z.id === S;
        lt.setState(z, M, be);
      }
      let $t = false;
      z.version === Pt.__version ? (Pt.needsLights && Pt.lightsStateVersion !== ce.state.version || Pt.outputColorSpace !== St || N.isBatchedMesh && Pt.batching === false || !N.isBatchedMesh && Pt.batching === true || N.isBatchedMesh && Pt.batchingColor === true && N.colorTexture === null || N.isBatchedMesh && Pt.batchingColor === false && N.colorTexture !== null || N.isInstancedMesh && Pt.instancing === false || !N.isInstancedMesh && Pt.instancing === true || N.isSkinnedMesh && Pt.skinning === false || !N.isSkinnedMesh && Pt.skinning === true || N.isInstancedMesh && Pt.instancingColor === true && N.instanceColor === null || N.isInstancedMesh && Pt.instancingColor === false && N.instanceColor !== null || N.isInstancedMesh && Pt.instancingMorph === true && N.morphTexture === null || N.isInstancedMesh && Pt.instancingMorph === false && N.morphTexture !== null || Pt.envMap !== xt || z.fog === true && Pt.fog !== at || Pt.numClippingPlanes !== void 0 && (Pt.numClippingPlanes !== lt.numPlanes || Pt.numIntersection !== lt.numIntersection) || Pt.vertexAlphas !== Lt || Pt.vertexTangents !== Nt || Pt.morphTargets !== It || Pt.morphNormals !== qt || Pt.morphColors !== ne || Pt.toneMapping !== de || Pt.morphTargetsCount !== se) && ($t = true) : ($t = true,
 Pt.__version = z.version);
      let De = Pt.currentProgram;
      $t === true && (De = Js(z, U, N));
      let ri = false, Ue = false, Yi = false, he = De.getUniforms(), Ve = Pt.uniforms;
      if (Z.useProgram(De.program) && (ri = true, Ue = true, Yi = true), z.id !== S && (S = z.id, Ue = true), ri || y !== M) {
        Z.buffers.depth.getReversed() && M.reversedDepth !== true && (M._reversedDepth = true, M.updateProjectionMatrix()), he.setValue(C, "projectionMatrix",
 M.projectionMatrix), he.setValue(C, "viewMatrix", M.matrixWorldInverse);
        let Ie = he.map.cameraPosition;
        Ie !== void 0 && Ie.setValue(C, vt.setFromMatrixPosition(M.matrixWorld)), J.logarithmicDepthBuffer && he.setValue(C, "logDepthBufFC",
 2 / (Math.log(M.far + 1) / Math.LN2)), (z.isMeshPhongMaterial || z.isMeshToonMaterial || z.isMeshLambertMaterial || z.isMeshBasicMaterial || z.isMeshStandardMaterial || z.isShaderMaterial) && he.setValue(C,
 "isOrthographic", M.isOrthographicCamera === true), y !== M && (y = M, Ue = true, Yi = true);
      }
      if (N.isSkinnedMesh) {
        he.setOptional(C, N, "bindMatrix"), he.setOptional(C, N, "bindMatrixInverse");
        let be = N.skeleton;
        be && (be.boneTexture === null && be.computeBoneTexture(), he.setValue(C, "boneTexture", be.boneTexture, ht));
      }
      N.isBatchedMesh && (he.setOptional(C, N, "batchingTexture"), he.setValue(C, "batchingTexture", N._matricesTexture, ht), he.setOptional(C,
 N, "batchingIdTexture"), he.setValue(C, "batchingIdTexture", N._indirectTexture, ht), he.setOptional(C, N, "batchingColorTexture"), N._colorsTexture !== null && he.setValue(C,
 "batchingColorTexture", N._colorsTexture, ht));
      let ke = B.morphAttributes;
      if ((ke.position !== void 0 || ke.normal !== void 0 || ke.color !== void 0) && st.update(N, B, De), (Ue || Pt.receiveShadow !== N.receiveShadow) && (Pt.receiveShadow = N.receiveShadow,
 he.setValue(C, "receiveShadow", N.receiveShadow)), z.isMeshGouraudMaterial && z.envMap !== null && (Ve.envMap.value = xt, Ve.flipEnvMap.value = xt.isCubeTexture && xt.isRenderTargetTexture === false ? -1 : 1),
 z.isMeshStandardMaterial && z.envMap === null && U.environment !== null && (Ve.envMapIntensity.value = U.environmentIntensity), Ue && (he.setValue(C,
 "toneMappingExposure", v.toneMappingExposure), Pt.needsLights && vu(Ve, Yi), at && z.fog === true && Q.refreshFogUniforms(Ve, at), Q.refreshMaterialUniforms(Ve,
 z, H, et, d.state.transmissionRenderTarget[M.id]), Xi.upload(C, hc(Pt), Ve, ht)), z.isShaderMaterial && z.uniformsNeedUpdate === true && (Xi.upload(C,
 hc(Pt), Ve, ht), z.uniformsNeedUpdate = false), z.isSpriteMaterial && he.setValue(C, "center", N.center), he.setValue(C, "modelViewMatrix",
 N.modelViewMatrix), he.setValue(C, "normalMatrix", N.normalMatrix), he.setValue(C, "modelMatrix", N.matrixWorld), z.isShaderMaterial || z.isRawShaderMaterial) {

        let be = z.uniformsGroups;
        for (let Ie = 0, Lo = be.length; Ie < Lo; Ie++) {
          let Vn = be[Ie];
          kt.update(Vn, De), kt.bind(Vn, De);
        }
      }
      return De;
    }
    function vu(M, U) {
      M.ambientLightColor.needsUpdate = U, M.lightProbe.needsUpdate = U, M.directionalLights.needsUpdate = U, M.directionalLightShadows.needsUpdate = U,
 M.pointLights.needsUpdate = U, M.pointLightShadows.needsUpdate = U, M.spotLights.needsUpdate = U, M.spotLightShadows.needsUpdate = U, M.rectAreaLights.needsUpdate = U,
 M.hemisphereLights.needsUpdate = U;
    }
    function yu(M) {
      return M.isMeshLambertMaterial || M.isMeshToonMaterial || M.isMeshPhongMaterial || M.isMeshStandardMaterial || M.isShadowMaterial || M.isShaderMaterial && M.lights === true;
    }
    this.getActiveCubeFace = function() {
      return A;
    }, this.getActiveMipmapLevel = function() {
      return I;
    }, this.getRenderTarget = function() {
      return L;
    }, this.setRenderTargetTextures = function(M, U, B) {
      let z = it.get(M);
      z.__autoAllocateDepthBuffer = M.resolveDepthBuffer === false, z.__autoAllocateDepthBuffer === false && (z.__useRenderToTexture = false),
 it.get(M.texture).__webglTexture = U, it.get(M.depthTexture).__webglTexture = z.__autoAllocateDepthBuffer ? void 0 : B, z.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(M, U) {
      let B = it.get(M);
      B.__webglFramebuffer = U, B.__useDefaultFramebuffer = U === void 0;
    };
    let Mu = C.createFramebuffer();
    this.setRenderTarget = function(M, U = 0, B = 0) {
      L = M, A = U, I = B;
      let z = true, N = null, at = false, mt = false;
      if (M) {
        let xt = it.get(M);
        if (xt.__useDefaultFramebuffer !== void 0) Z.bindFramebuffer(C.FRAMEBUFFER, null), z = false;
        else if (xt.__webglFramebuffer === void 0) ht.setupRenderTarget(M);
        else if (xt.__hasExternalTextures) ht.rebindTextures(M, it.get(M.texture).__webglTexture, it.get(M.depthTexture).__webglTexture);
        else if (M.depthBuffer) {
          let It = M.depthTexture;
          if (xt.__boundDepthTexture !== It) {
            if (It !== null && it.has(It) && (M.width !== It.image.width || M.height !== It.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            ht.setupDepthRenderbuffer(M);
          }
        }
        let Lt = M.texture;
        (Lt.isData3DTexture || Lt.isDataArrayTexture || Lt.isCompressedArrayTexture) && (mt = true);
        let Nt = it.get(M).__webglFramebuffer;
        M.isWebGLCubeRenderTarget ? (Array.isArray(Nt[U]) ? N = Nt[U][B] : N = Nt[U], at = true) : M.samples > 0 && ht.useMultisampledRTT(M) === false ? N = it.get(M).__webglMultisampledFramebuffer : Array.isArray(Nt) ? N = Nt[B] : N = Nt,
 P.copy(M.viewport), O.copy(M.scissor), V = M.scissorTest;
      } else P.copy(yt).multiplyScalar(H).floor(), O.copy(zt).multiplyScalar(H).floor(), V = Yt;
      if (B !== 0 && (N = Mu), Z.bindFramebuffer(C.FRAMEBUFFER, N) && z && Z.drawBuffers(M, N), Z.viewport(P), Z.scissor(O), Z.setScissorTest(V),
 at) {
        let xt = it.get(M.texture);
        C.framebufferTexture2D(C.FRAMEBUFFER, C.COLOR_ATTACHMENT0, C.TEXTURE_CUBE_MAP_POSITIVE_X + U, xt.__webglTexture, B);
      } else if (mt) {
        let xt = U;
        for (let Lt = 0; Lt < M.textures.length; Lt++) {
          let Nt = it.get(M.textures[Lt]);
          C.framebufferTextureLayer(C.FRAMEBUFFER, C.COLOR_ATTACHMENT0 + Lt, Nt.__webglTexture, B, xt);
        }
      } else if (M !== null && B !== 0) {
        let xt = it.get(M.texture);
        C.framebufferTexture2D(C.FRAMEBUFFER, C.COLOR_ATTACHMENT0, C.TEXTURE_2D, xt.__webglTexture, B);
      }
      S = -1;
    }, this.readRenderTargetPixels = function(M, U, B, z, N, at, mt, St = 0) {
      if (!(M && M.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let xt = it.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && mt !== void 0 && (xt = xt[mt]), xt) {
        Z.bindFramebuffer(C.FRAMEBUFFER, xt);
        try {
          let Lt = M.textures[St], Nt = Lt.format, It = Lt.type;
          if (!J.textureFormatReadable(Nt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!J.textureTypeReadable(It)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= M.width - z && B >= 0 && B <= M.height - N && (M.textures.length > 1 && C.readBuffer(C.COLOR_ATTACHMENT0 + St), C.readPixels(U,
 B, z, N, Ct.convert(Nt), Ct.convert(It), at));
        } finally {
          let Lt = L !== null ? it.get(L).__webglFramebuffer : null;
          Z.bindFramebuffer(C.FRAMEBUFFER, Lt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(M, U, B, z, N, at, mt, St = 0) {
      if (!(M && M.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let xt = it.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && mt !== void 0 && (xt = xt[mt]), xt) if (U >= 0 && U <= M.width - z && B >= 0 && B <= M.height - N) {
        Z.bindFramebuffer(C.FRAMEBUFFER, xt);
        let Lt = M.textures[St], Nt = Lt.format, It = Lt.type;
        if (!J.textureFormatReadable(Nt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!J.textureTypeReadable(It)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        let qt = C.createBuffer();
        C.bindBuffer(C.PIXEL_PACK_BUFFER, qt), C.bufferData(C.PIXEL_PACK_BUFFER, at.byteLength, C.STREAM_READ), M.textures.length > 1 && C.readBuffer(C.COLOR_ATTACHMENT0 + St),
 C.readPixels(U, B, z, N, Ct.convert(Nt), Ct.convert(It), 0);
        let ne = L !== null ? it.get(L).__webglFramebuffer : null;
        Z.bindFramebuffer(C.FRAMEBUFFER, ne);
        let de = C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return C.flush(), await Nh(C, de, 4), C.bindBuffer(C.PIXEL_PACK_BUFFER, qt), C.getBufferSubData(C.PIXEL_PACK_BUFFER, 0, at), C.deleteBuffer(qt),
 C.deleteSync(de), at;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(M, U = null, B = 0) {
      let z = Math.pow(2, -B), N = Math.floor(M.image.width * z), at = Math.floor(M.image.height * z), mt = U !== null ? U.x : 0, St = U !== null ? U.y : 0;
      ht.setTexture2D(M, 0), C.copyTexSubImage2D(C.TEXTURE_2D, B, 0, 0, mt, St, N, at), Z.unbindTexture();
    };
    let Su = C.createFramebuffer(), bu = C.createFramebuffer();
    this.copyTextureToTexture = function(M, U, B = null, z = null, N = 0, at = null) {
      at === null && (N !== 0 ? (Ti("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),
 at = N, N = 0) : at = 0);
      let mt, St, xt, Lt, Nt, It, qt, ne, de, oe = M.isCompressedTexture ? M.mipmaps[at] : M.image;
      if (B !== null) mt = B.max.x - B.min.x, St = B.max.y - B.min.y, xt = B.isBox3 ? B.max.z - B.min.z : 1, Lt = B.min.x, Nt = B.min.y, It = B.isBox3 ? B.min.z : 0;
      else {
        let ke = Math.pow(2, -N);
        mt = Math.floor(oe.width * ke), St = Math.floor(oe.height * ke), M.isDataArrayTexture ? xt = oe.depth : M.isData3DTexture ? xt = Math.floor(oe.depth * ke) : xt = 1,
 Lt = 0, Nt = 0, It = 0;
      }
      z !== null ? (qt = z.x, ne = z.y, de = z.z) : (qt = 0, ne = 0, de = 0);
      let se = Ct.convert(U.format), Pt = Ct.convert(U.type), ce;
      U.isData3DTexture ? (ht.setTexture3D(U, 0), ce = C.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (ht.setTexture2DArray(U,
 0), ce = C.TEXTURE_2D_ARRAY) : (ht.setTexture2D(U, 0), ce = C.TEXTURE_2D), C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL, U.flipY), C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
 U.premultiplyAlpha), C.pixelStorei(C.UNPACK_ALIGNMENT, U.unpackAlignment);
      let $t = C.getParameter(C.UNPACK_ROW_LENGTH), De = C.getParameter(C.UNPACK_IMAGE_HEIGHT), ri = C.getParameter(C.UNPACK_SKIP_PIXELS), Ue = C.getParameter(C.UNPACK_SKIP_ROWS),
 Yi = C.getParameter(C.UNPACK_SKIP_IMAGES);
      C.pixelStorei(C.UNPACK_ROW_LENGTH, oe.width), C.pixelStorei(C.UNPACK_IMAGE_HEIGHT, oe.height), C.pixelStorei(C.UNPACK_SKIP_PIXELS, Lt),
 C.pixelStorei(C.UNPACK_SKIP_ROWS, Nt), C.pixelStorei(C.UNPACK_SKIP_IMAGES, It);
      let he = M.isDataArrayTexture || M.isData3DTexture, Ve = U.isDataArrayTexture || U.isData3DTexture;
      if (M.isDepthTexture) {
        let ke = it.get(M), be = it.get(U), Ie = it.get(ke.__renderTarget), Lo = it.get(be.__renderTarget);
        Z.bindFramebuffer(C.READ_FRAMEBUFFER, Ie.__webglFramebuffer), Z.bindFramebuffer(C.DRAW_FRAMEBUFFER, Lo.__webglFramebuffer);
        for (let Vn = 0; Vn < xt; Vn++) he && (C.framebufferTextureLayer(C.READ_FRAMEBUFFER, C.COLOR_ATTACHMENT0, it.get(M).__webglTexture, N,
 It + Vn), C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER, C.COLOR_ATTACHMENT0, it.get(U).__webglTexture, at, de + Vn)), C.blitFramebuffer(Lt,
 Nt, mt, St, qt, ne, mt, St, C.DEPTH_BUFFER_BIT, C.NEAREST);
        Z.bindFramebuffer(C.READ_FRAMEBUFFER, null), Z.bindFramebuffer(C.DRAW_FRAMEBUFFER, null);
      } else if (N !== 0 || M.isRenderTargetTexture || it.has(M)) {
        let ke = it.get(M), be = it.get(U);
        Z.bindFramebuffer(C.READ_FRAMEBUFFER, Su), Z.bindFramebuffer(C.DRAW_FRAMEBUFFER, bu);
        for (let Ie = 0; Ie < xt; Ie++) he ? C.framebufferTextureLayer(C.READ_FRAMEBUFFER, C.COLOR_ATTACHMENT0, ke.__webglTexture, N, It + Ie) : C.framebufferTexture2D(C.READ_FRAMEBUFFER,
 C.COLOR_ATTACHMENT0, C.TEXTURE_2D, ke.__webglTexture, N), Ve ? C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER, C.COLOR_ATTACHMENT0, be.__webglTexture,
 at, de + Ie) : C.framebufferTexture2D(C.DRAW_FRAMEBUFFER, C.COLOR_ATTACHMENT0, C.TEXTURE_2D, be.__webglTexture, at), N !== 0 ? C.blitFramebuffer(Lt,
 Nt, mt, St, qt, ne, mt, St, C.COLOR_BUFFER_BIT, C.NEAREST) : Ve ? C.copyTexSubImage3D(ce, at, qt, ne, de + Ie, Lt, Nt, mt, St) : C.copyTexSubImage2D(ce,
 at, qt, ne, Lt, Nt, mt, St);
        Z.bindFramebuffer(C.READ_FRAMEBUFFER, null), Z.bindFramebuffer(C.DRAW_FRAMEBUFFER, null);
      } else Ve ? M.isDataTexture || M.isData3DTexture ? C.texSubImage3D(ce, at, qt, ne, de, mt, St, xt, se, Pt, oe.data) : U.isCompressedArrayTexture ? C.compressedTexSubImage3D(ce,
 at, qt, ne, de, mt, St, xt, se, oe.data) : C.texSubImage3D(ce, at, qt, ne, de, mt, St, xt, se, Pt, oe) : M.isDataTexture ? C.texSubImage2D(C.TEXTURE_2D,
 at, qt, ne, mt, St, se, Pt, oe.data) : M.isCompressedTexture ? C.compressedTexSubImage2D(C.TEXTURE_2D, at, qt, ne, oe.width, oe.height, se,
 oe.data) : C.texSubImage2D(C.TEXTURE_2D, at, qt, ne, mt, St, se, Pt, oe);
      C.pixelStorei(C.UNPACK_ROW_LENGTH, $t), C.pixelStorei(C.UNPACK_IMAGE_HEIGHT, De), C.pixelStorei(C.UNPACK_SKIP_PIXELS, ri), C.pixelStorei(C.UNPACK_SKIP_ROWS,
 Ue), C.pixelStorei(C.UNPACK_SKIP_IMAGES, Yi), at === 0 && U.generateMipmaps && C.generateMipmap(ce), Z.unbindTexture();
    }, this.initRenderTarget = function(M) {
      it.get(M).__webglFramebuffer === void 0 && ht.setupRenderTarget(M);
    }, this.initTexture = function(M) {
      M.isCubeTexture ? ht.setTextureCube(M, 0) : M.isData3DTexture ? ht.setTexture3D(M, 0) : M.isDataArrayTexture || M.isCompressedArrayTexture ? ht.setTexture2DArray(M,
 0) : ht.setTexture2D(M, 0), Z.unbindTexture();
    }, this.resetState = function() {
      A = 0, I = 0, L = null, Z.reset(), pt.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return $e;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    let e = this.getContext();
    e.drawingBufferColorSpace = Jt._getDrawingBufferColorSpace(t), e.unpackColorSpace = Jt._getUnpackColorSpace();
  }
};
var Ys = new R();
function Xe(i30, t, e, n, s, r) {
  let a = 2 * Math.PI * s / 4, o = Math.max(r - 2 * s, 0), c = Math.PI / 4;
  Ys.copy(t), Ys[n] = 0, Ys.normalize();
  let l = 0.5 * a / (a + o), h = 1 - Ys.angleTo(i30) / c;
  return Math.sign(Ys[e]) === 1 ? h * l : o / (a + o) + l + l * (1 - h);
}
var rc = class i29 extends Sn {
  constructor(t = 1, e = 1, n = 1, s = 2, r = 0.1) {
    let a = s * 2 + 1;
    if (r = Math.min(t / 2, e / 2, n / 2, r), super(1, 1, 1, a, a, a), this.type = "RoundedBoxGeometry", this.parameters = { width: t, height: e,
 depth: n, segments: s, radius: r }, a === 1) return;
    let o = this.toNonIndexed();
    this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
    let c = new R(), l = new R(), h = new R(t, e, n).divideScalar(2).subScalar(r), u = this.attributes.position.array, p = this.attributes.normal.array,
 f = this.attributes.uv.array, g = u.length / 6, _ = new R(), m = 0.5 / a;
    for (let d = 0, E = 0; d < u.length; d += 3, E += 2) switch (c.fromArray(u, d), l.copy(c), l.x -= Math.sign(l.x) * m, l.y -= Math.sign(l.y) * m,
 l.z -= Math.sign(l.z) * m, l.normalize(), u[d + 0] = h.x * Math.sign(c.x) + l.x * r, u[d + 1] = h.y * Math.sign(c.y) + l.y * r, u[d + 2] = h.z * Math.sign(c.z) + l.z * r,
 p[d + 0] = l.x, p[d + 1] = l.y, p[d + 2] = l.z, Math.floor(d / g)) {
      case 0:
        _.set(1, 0, 0), f[E + 0] = Xe(_, l, "z", "y", r, n), f[E + 1] = 1 - Xe(_, l, "y", "z", r, e);
        break;
      case 1:
        _.set(-1, 0, 0), f[E + 0] = 1 - Xe(_, l, "z", "y", r, n), f[E + 1] = 1 - Xe(_, l, "y", "z", r, e);
        break;
      case 2:
        _.set(0, 1, 0), f[E + 0] = 1 - Xe(_, l, "x", "z", r, t), f[E + 1] = Xe(_, l, "z", "x", r, n);
        break;
      case 3:
        _.set(0, -1, 0), f[E + 0] = 1 - Xe(_, l, "x", "z", r, t), f[E + 1] = 1 - Xe(_, l, "z", "x", r, n);
        break;
      case 4:
        _.set(0, 0, 1), f[E + 0] = 1 - Xe(_, l, "x", "y", r, t), f[E + 1] = 1 - Xe(_, l, "y", "x", r, e);
        break;
      case 5:
        _.set(0, 0, -1), f[E + 0] = Xe(_, l, "x", "y", r, t), f[E + 1] = 1 - Xe(_, l, "y", "x", r, e);
        break;
    }
  }
  static fromJSON(t) {
    return new i29(t.width, t.height, t.depth, t.segments, t.radius);
  }
};
export { Da as AdditiveBlending, je as Box3, Sn as BoxGeometry, fe as BufferGeometry, $r as CanvasTexture, Kr as CircleGeometry, Ut as Color,
 Qr as ConeGeometry, _s as CubeCamera, As as CylinderGeometry, Li as DepthTexture, Ra as DirectionalLight, tn as DoubleSide, jr as EdgesGeometry,
 Le as Euler, aa as ExtrudeGeometry, Gt as Float32BufferAttribute, Vr as Fog, zr as FogExp2, La as GridHelper, Dn as Group, Aa as HemisphereLight,
 oa as IcosahedronGeometry, Xr as InstancedMesh, Pi as LineBasicMaterial, bs as LineSegments, Kt as Matrix4, Ce as Mesh, Ci as MeshBasicMaterial,
 Fs as MeshDepthMaterial, ma as MeshLambertMaterial, pa as MeshPhongMaterial, fa as MeshStandardMaterial, Ae as NearestFilter, me as Object3D,
 la as OctahedronGeometry, Bi as OrthographicCamera, El as PCFSoftShadowMap, Me as PerspectiveCamera, Je as Plane, Fi as PlaneGeometry, Ca as PointLight,
 Jr as Points, Es as PointsMaterial, ln as Quaternion, Pa as Raycaster, ls as RepeatWrapping, ca as RingGeometry, rc as RoundedBoxGeometry, Pe as SRGBColorSpace,
 kr as Scene, Ge as ShaderMaterial, Ui as Shape, ha as ShapeGeometry, ua as SphereGeometry, Gr as Sprite, Ms as SpriteMaterial, da as TorusGeometry,
 nt as Vector2, R as Vector3, vs as WebGLCubeRenderTarget, Qe as WebGLRenderTarget, ic as WebGLRenderer };
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
