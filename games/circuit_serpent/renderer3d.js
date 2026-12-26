var dh = 0, Xl = 1, fh = 2;
var ql = 1, ph = 2, Tn = 3, Fn = 0, Ct = 1, Zt = 2, un = 0, fi = 1, dn = 2, Yl = 3, Zl = 4, mh = 5, Kn = 100, gh = 101, _h = 102, xh = 103, vh = 104,
 yh = 200, Mh = 201, Sh = 202, bh = 203, da = 204, fa = 205, Th = 206, wh = 207, Eh = 208, Ah = 209, Ch = 210, Rh = 211, Ih = 212, Ph = 213,
 Dh = 214, Ya = 0, Za = 1, Ja = 2, pi = 3, $a = 4, Ka = 5, Qa = 6, ja = 7, Sr = 0, Lh = 1, Uh = 2, Vn = 0, eo = 1, to = 2, no = 3, ds = 4, io = 5,
 so = 6, ro = 7;
var Jl = 300, Mi = 301, Si = 302, ao = 303, oo = 304, br = 306, Yi = 1e3, $n = 1001, pa = 1002, Ot = 1003, Nh = 1004;
var Tr = 1005;
var hn = 1006, lo = 1007;
var ei = 1008;
var fn = 1009, $l = 1010, Kl = 1011, fs = 1012, co = 1013, ti = 1014, pn = 1015, kt = 1016, ho = 1017, uo = 1018, ps = 1020, Ql = 35902, jl = 35899,
 ec = 1021, tc = 1022, nn = 1023, Zi = 1026, ms = 1027, fo = 1028, po = 1029, nc = 1030, mo = 1031;
var go = 1033, wr = 33776, Er = 33777, Ar = 33778, Cr = 33779, _o = 35840, xo = 35841, vo = 35842, yo = 35843, Mo = 36196, So = 37492, bo = 37496,
 To = 37808, wo = 37809, Eo = 37810, Ao = 37811, Co = 37812, Ro = 37813, Io = 37814, Po = 37815, Do = 37816, Lo = 37817, Uo = 37818, No = 37819,
 Fo = 37820, Bo = 37821, Oo = 36492, zo = 36494, ko = 36495, Vo = 36283, Go = 36284, Ho = 36285, Wo = 36286;
var Vs = 2300, ma = 2301, ua = 2302, Ul = 2400, Nl = 2401, Fl = 2402;
var Fh = 3200, Bh = 3201;
var Rr = 0, Oh = 1, Gn = "", Nt = "srgb", mi = "srgb-linear", Gs = "linear", je = "srgb";
var ui = 7680;
var Bl = 519, zh = 512, kh = 513, Vh = 514, ic = 515, Gh = 516, Hh = 517, Wh = 518, Xh = 519, ga = 35044, sc = 35048;
var rc = "300 es", cn = 2e3, Hs = 2001;
var Bn = class {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    let n = this._listeners;
    n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
  }
  hasEventListener(e, t) {
    let n = this._listeners;
    return n === void 0 ? false : n[e] !== void 0 && n[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    let n = this._listeners;
    if (n === void 0) return;
    let i = n[e];
    if (i !== void 0) {
      let r = i.indexOf(t);
      r !== -1 && i.splice(r, 1);
    }
  }
  dispatchEvent(e) {
    let t = this._listeners;
    if (t === void 0) return;
    let n = t[e.type];
    if (n !== void 0) {
      e.target = this;
      let i = n.slice(0);
      for (let r = 0, a = i.length; r < a; r++) i[r].call(this, e);
      e.target = null;
    }
  }
}, Rt = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15",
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
var sl = Math.PI / 180, _a = 180 / Math.PI;
function Un() {
  let s30 = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Rt[s30 & 255] + Rt[s30 >> 8 & 255] + Rt[s30 >> 16 & 255] + Rt[s30 >> 24 & 255] + "-" + Rt[e & 255] + Rt[e >> 8 & 255] + "-" + Rt[e >> 16 & 15 | 64] + Rt[e >> 24 & 255] + "-" + Rt[t & 63 | 128] + Rt[t >> 8 & 255] + "-" + Rt[t >> 16 & 255] + Rt[t >> 24 & 255] + Rt[n & 255] + Rt[n >> 8 & 255] + Rt[n >> 16 & 255] + Rt[n >> 24 & 255]).toLowerCase();
}
function Xe(s30, e, t) {
  return Math.max(e, Math.min(t, s30));
}
function Wu(s30, e) {
  return (s30 % e + e) % e;
}
function rl(s30, e, t) {
  return (1 - t) * s30 + t * e;
}
function vn(s30, e) {
  switch (e.constructor) {
    case Float32Array:
      return s30;
    case Uint32Array:
      return s30 / 4294967295;
    case Uint16Array:
      return s30 / 65535;
    case Uint8Array:
      return s30 / 255;
    case Int32Array:
      return Math.max(s30 / 2147483647, -1);
    case Int16Array:
      return Math.max(s30 / 32767, -1);
    case Int8Array:
      return Math.max(s30 / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function st(s30, e) {
  switch (e.constructor) {
    case Float32Array:
      return s30;
    case Uint32Array:
      return Math.round(s30 * 4294967295);
    case Uint16Array:
      return Math.round(s30 * 65535);
    case Uint8Array:
      return Math.round(s30 * 255);
    case Int32Array:
      return Math.round(s30 * 2147483647);
    case Int16Array:
      return Math.round(s30 * 32767);
    case Int8Array:
      return Math.round(s30 * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var Q = class s {
  constructor(e = 0, t = 0) {
    s.prototype.isVector2 = true, this.x = e, this.y = t;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    let t = this.x, n = this.y, i = e.elements;
    return this.x = i[0] * t + i[3] * n + i[6], this.y = i[1] * t + i[4] * n + i[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = Xe(this.x, e.x, t.x), this.y = Xe(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = Xe(this.x, e, t), this.y = Xe(this.y, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Xe(n, e, t));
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
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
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
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    let n = this.dot(e) / t;
    return Math.acos(Xe(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x, n = this.y - e.y;
    return t * t + n * n;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  rotateAround(e, t) {
    let n = Math.cos(t), i = Math.sin(t), r = this.x - e.x, a = this.y - e.y;
    return this.x = r * n - a * i + e.x, this.y = r * i + a * n + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, On = class {
  constructor(e = 0, t = 0, n = 0, i = 1) {
    this.isQuaternion = true, this._x = e, this._y = t, this._z = n, this._w = i;
  }
  static slerpFlat(e, t, n, i, r, a, o) {
    let l = n[i + 0], c = n[i + 1], h = n[i + 2], u = n[i + 3], f = r[a + 0], d = r[a + 1], g = r[a + 2], _ = r[a + 3];
    if (o === 0) {
      e[t + 0] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = u;
      return;
    }
    if (o === 1) {
      e[t + 0] = f, e[t + 1] = d, e[t + 2] = g, e[t + 3] = _;
      return;
    }
    if (u !== _ || l !== f || c !== d || h !== g) {
      let m = 1 - o, p = l * f + c * d + h * g + u * _, T = p >= 0 ? 1 : -1, b = 1 - p * p;
      if (b > Number.EPSILON) {
        let E = Math.sqrt(b), A = Math.atan2(E, p * T);
        m = Math.sin(m * A) / E, o = Math.sin(o * A) / E;
      }
      let v = o * T;
      if (l = l * m + f * v, c = c * m + d * v, h = h * m + g * v, u = u * m + _ * v, m === 1 - o) {
        let E = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= E, c *= E, h *= E, u *= E;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = u;
  }
  static multiplyQuaternionsFlat(e, t, n, i, r, a) {
    let o = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], u = r[a], f = r[a + 1], d = r[a + 2], g = r[a + 3];
    return e[t] = o * g + h * u + l * d - c * f, e[t + 1] = l * g + h * f + c * u - o * d, e[t + 2] = c * g + h * d + o * f - l * u, e[t + 3] = h * g - o * u - l * f - c * d,
 e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, t, n, i) {
    return this._x = e, this._y = t, this._z = n, this._w = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = true) {
    let n = e._x, i = e._y, r = e._z, a = e._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(i / 2), u = o(r / 2), f = l(n / 2), d = l(i / 2),
 g = l(r / 2);
    switch (a) {
      case "XYZ":
        this._x = f * h * u + c * d * g, this._y = c * d * u - f * h * g, this._z = c * h * g + f * d * u, this._w = c * h * u - f * d * g;
        break;
      case "YXZ":
        this._x = f * h * u + c * d * g, this._y = c * d * u - f * h * g, this._z = c * h * g - f * d * u, this._w = c * h * u + f * d * g;
        break;
      case "ZXY":
        this._x = f * h * u - c * d * g, this._y = c * d * u + f * h * g, this._z = c * h * g + f * d * u, this._w = c * h * u - f * d * g;
        break;
      case "ZYX":
        this._x = f * h * u - c * d * g, this._y = c * d * u + f * h * g, this._z = c * h * g - f * d * u, this._w = c * h * u + f * d * g;
        break;
      case "YZX":
        this._x = f * h * u + c * d * g, this._y = c * d * u + f * h * g, this._z = c * h * g - f * d * u, this._w = c * h * u - f * d * g;
        break;
      case "XZY":
        this._x = f * h * u - c * d * g, this._y = c * d * u - f * h * g, this._z = c * h * g + f * d * u, this._w = c * h * u + f * d * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return t === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    let n = t / 2, i = Math.sin(n);
    return this._x = e.x * i, this._y = e.y * i, this._z = e.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    let t = e.elements, n = t[0], i = t[4], r = t[8], a = t[1], o = t[5], l = t[9], c = t[2], h = t[6], u = t[10], f = n + o + u;
    if (f > 0) {
      let d = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / d, this._x = (h - l) * d, this._y = (r - c) * d, this._z = (a - i) * d;
    } else if (n > o && n > u) {
      let d = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - l) / d, this._x = 0.25 * d, this._y = (i + a) / d, this._z = (r + c) / d;
    } else if (o > u) {
      let d = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - c) / d, this._x = (i + a) / d, this._y = 0.25 * d, this._z = (l + h) / d;
    } else {
      let d = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - i) / d, this._x = (r + c) / d, this._y = (l + h) / d, this._z = 0.25 * d;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let n = e.dot(t) + 1;
    return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z,
 this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n),
 this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Xe(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    let n = this.angleTo(e);
    if (n === 0) return this;
    let i = Math.min(1, t / n);
    return this.slerp(e, i), this;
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
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e,
 this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    let n = e._x, i = e._y, r = e._z, a = e._w, o = t._x, l = t._y, c = t._z, h = t._w;
    return this._x = n * h + a * o + i * c - r * l, this._y = i * h + a * l + r * o - n * c, this._z = r * h + a * c + n * l - i * o, this._w = a * h - n * o - i * l - r * c,
 this._onChangeCallback(), this;
  }
  slerp(e, t) {
    if (t === 0) return this;
    if (t === 1) return this.copy(e);
    let n = this._x, i = this._y, r = this._z, a = this._w, o = a * e._w + n * e._x + i * e._y + r * e._z;
    if (o < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, o = -o) : this.copy(e), o >= 1) return this._w = a, this._x = n,
 this._y = i, this._z = r, this;
    let l = 1 - o * o;
    if (l <= Number.EPSILON) {
      let d = 1 - t;
      return this._w = d * a + t * this._w, this._x = d * n + t * this._x, this._y = d * i + t * this._y, this._z = d * r + t * this._z, this.normalize(),
 this;
    }
    let c = Math.sqrt(l), h = Math.atan2(c, o), u = Math.sin((1 - t) * h) / c, f = Math.sin(t * h) / c;
    return this._w = a * u + this._w * f, this._x = n * u + this._x * f, this._y = i * u + this._y * f, this._z = r * u + this._z * f, this._onChangeCallback(),
 this;
  }
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  random() {
    let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), i = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(i * Math.sin(e), i * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}, C = class s2 {
  constructor(e = 0, t = 0, n = 0) {
    s2.prototype.isVector3 = true, this.x = e, this.y = t, this.z = n;
  }
  set(e, t, n) {
    return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(Uc.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(Uc.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    let t = this.x, n = this.y, i = this.z, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6] * i, this.y = r[1] * t + r[4] * n + r[7] * i, this.z = r[2] * t + r[5] * n + r[8] * i, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    let t = this.x, n = this.y, i = this.z, r = e.elements, a = 1 / (r[3] * t + r[7] * n + r[11] * i + r[15]);
    return this.x = (r[0] * t + r[4] * n + r[8] * i + r[12]) * a, this.y = (r[1] * t + r[5] * n + r[9] * i + r[13]) * a, this.z = (r[2] * t + r[6] * n + r[10] * i + r[14]) * a,
 this;
  }
  applyQuaternion(e) {
    let t = this.x, n = this.y, i = this.z, r = e.x, a = e.y, o = e.z, l = e.w, c = 2 * (a * i - o * n), h = 2 * (o * t - r * i), u = 2 * (r * n - a * t);
    return this.x = t + l * c + a * u - o * h, this.y = n + l * h + o * c - r * u, this.z = i + l * u + r * h - a * c, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    let t = this.x, n = this.y, i = this.z, r = e.elements;
    return this.x = r[0] * t + r[4] * n + r[8] * i, this.y = r[1] * t + r[5] * n + r[9] * i, this.z = r[2] * t + r[6] * n + r[10] * i, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, t) {
    return this.x = Xe(this.x, e.x, t.x), this.y = Xe(this.y, e.y, t.y), this.z = Xe(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = Xe(this.x, e, t), this.y = Xe(this.y, e, t), this.z = Xe(this.z, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Xe(n, e, t));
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
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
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
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    let n = e.x, i = e.y, r = e.z, a = t.x, o = t.y, l = t.z;
    return this.x = i * l - r * o, this.y = r * a - n * l, this.z = n * o - i * a, this;
  }
  projectOnVector(e) {
    let t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    let n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  projectOnPlane(e) {
    return al.copy(this).projectOnVector(e), this.sub(al);
  }
  reflect(e) {
    return this.sub(al.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    let n = this.dot(e) / t;
    return Math.acos(Xe(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x, n = this.y - e.y, i = this.z - e.z;
    return t * t + n * n + i * i;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, n) {
    let i = Math.sin(t) * e;
    return this.x = i * Math.sin(n), this.y = Math.cos(t) * e, this.z = i * Math.cos(n), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, n) {
    return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    let t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), i = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = i, this;
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    let e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
    return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}, al = new C(), Uc = new On(), Ve = class s3 {
  constructor(e, t, n, i, r, a, o, l, c) {
    s3.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, i, r, a, o, l, c);
  }
  set(e, t, n, i, r, a, o, l, c) {
    let h = this.elements;
    return h[0] = e, h[1] = i, h[2] = o, h[3] = t, h[4] = r, h[5] = l, h[6] = n, h[7] = a, h[8] = c, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    let t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
  }
  extractBasis(e, t, n) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    let t = e.elements;
    return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let n = e.elements, i = t.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], u = n[7], f = n[2], d = n[5], g = n[8],
 _ = i[0], m = i[3], p = i[6], T = i[1], b = i[4], v = i[7], E = i[2], A = i[5], P = i[8];
    return r[0] = a * _ + o * T + l * E, r[3] = a * m + o * b + l * A, r[6] = a * p + o * v + l * P, r[1] = c * _ + h * T + u * E, r[4] = c * m + h * b + u * A,
 r[7] = c * p + h * v + u * P, r[2] = f * _ + d * T + g * E, r[5] = f * m + d * b + g * A, r[8] = f * p + d * v + g * P, this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8];
    return t * a * h - t * o * c - n * r * h + n * o * l + i * r * c - i * a * l;
  }
  invert() {
    let e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8], u = h * a - o * c, f = o * l - h * r,
 d = c * r - a * l, g = t * u + n * f + i * d;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let _ = 1 / g;
    return e[0] = u * _, e[1] = (i * c - h * n) * _, e[2] = (o * n - i * a) * _, e[3] = f * _, e[4] = (h * t - i * l) * _, e[5] = (i * r - o * t) * _,
 e[6] = d * _, e[7] = (n * l - c * t) * _, e[8] = (a * t - n * r) * _, this;
  }
  transpose() {
    let e, t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    let t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  setUvTransform(e, t, n, i, r, a, o) {
    let l = Math.cos(r), c = Math.sin(r);
    return this.set(n * l, n * c, -n * (l * a + c * o) + a + e, -i * c, i * l, -i * (-c * a + l * o) + o + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return this.premultiply(ol.makeScale(e, t)), this;
  }
  rotate(e) {
    return this.premultiply(ol.makeRotation(-e)), this;
  }
  translate(e, t) {
    return this.premultiply(ol.makeTranslation(e, t)), this;
  }
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
  }
  makeRotation(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
  }
  makeScale(e, t) {
    return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
  }
  equals(e) {
    let t = this.elements, n = e.elements;
    for (let i = 0; i < 9; i++) if (t[i] !== n[i]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    let n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7],
 e[t + 8] = n[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}, ol = new Ve();
function ac(s30) {
  for (let e = s30.length - 1; e >= 0; --e) if (s30[e] >= 65535) return true;
  return false;
}
function Ws(s30) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s30);
}
function qh() {
  let s30 = Ws("canvas");
  return s30.style.display = "block", s30;
}
var Nc = {};
function Ji(s30) {
  s30 in Nc || (Nc[s30] = true, console.warn(s30));
}
function Yh(s30, e, t) {
  return new Promise(function(n, i) {
    function r() {
      switch (s30.clientWaitSync(e, s30.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case s30.WAIT_FAILED:
          i();
          break;
        case s30.TIMEOUT_EXPIRED:
          setTimeout(r, t);
          break;
        default:
          n();
      }
    }
    setTimeout(r, t);
  });
}
var Fc = new Ve().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), Bc = new Ve().set(3.2409699,
 -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function Xu() {
  let s30 = { enabled: true, workingColorSpace: mi, spaces: {}, convert: function(i, r, a) {
    return this.enabled === false || r === a || !r || !a || (this.spaces[r].transfer === je && (i.r = Nn(i.r), i.g = Nn(i.g), i.b = Nn(i.b)),
 this.spaces[r].primaries !== this.spaces[a].primaries && (i.applyMatrix3(this.spaces[r].toXYZ), i.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === je && (i.r = qi(i.r),
 i.g = qi(i.g), i.b = qi(i.b))), i;
  }, workingToColorSpace: function(i, r) {
    return this.convert(i, this.workingColorSpace, r);
  }, colorSpaceToWorking: function(i, r) {
    return this.convert(i, r, this.workingColorSpace);
  }, getPrimaries: function(i) {
    return this.spaces[i].primaries;
  }, getTransfer: function(i) {
    return i === Gn ? Gs : this.spaces[i].transfer;
  }, getToneMappingMode: function(i) {
    return this.spaces[i].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(i, r = this.workingColorSpace) {
    return i.fromArray(this.spaces[r].luminanceCoefficients);
  }, define: function(i) {
    Object.assign(this.spaces, i);
  }, _getMatrix: function(i, r, a) {
    return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ);
  }, _getDrawingBufferColorSpace: function(i) {
    return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(i = this.workingColorSpace) {
    return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
  }, fromWorkingColorSpace: function(i, r) {
    return Ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), s30.workingToColorSpace(i, r);
  }, toWorkingColorSpace: function(i, r) {
    return Ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), s30.colorSpaceToWorking(i, r);
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return s30.define({ [mi]: { primaries: e, whitePoint: n, transfer: Gs, toXYZ: Fc, fromXYZ: Bc, luminanceCoefficients: t, workingColorSpaceConfig: {
 unpackColorSpace: Nt }, outputColorSpaceConfig: { drawingBufferColorSpace: Nt } }, [Nt]: { primaries: e, whitePoint: n, transfer: je, toXYZ: Fc,
 fromXYZ: Bc, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: Nt } } }), s30;
}
var Ze = Xu();
function Nn(s30) {
  return s30 < 0.04045 ? s30 * 0.0773993808 : Math.pow(s30 * 0.9478672986 + 0.0521327014, 2.4);
}
function qi(s30) {
  return s30 < 31308e-7 ? s30 * 12.92 : 1.055 * Math.pow(s30, 0.41666) - 0.055;
}
var Ri, xa = class {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let n;
    if (e instanceof HTMLCanvasElement) n = e;
    else {
      Ri === void 0 && (Ri = Ws("canvas")), Ri.width = e.width, Ri.height = e.height;
      let i = Ri.getContext("2d");
      e instanceof ImageData ? i.putImageData(e, 0, 0) : i.drawImage(e, 0, 0, e.width, e.height), n = Ri;
    }
    return n.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {

      let t = Ws("canvas");
      t.width = e.width, t.height = e.height;
      let n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      let i = n.getImageData(0, 0, e.width, e.height), r = i.data;
      for (let a = 0; a < r.length; a++) r[a] = Nn(r[a] / 255) * 255;
      return n.putImageData(i, 0, 0), t;
    } else if (e.data) {
      let t = e.data.slice(0);
      for (let n = 0; n < t.length; n++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(Nn(t[n] / 255) * 255) : t[n] = Nn(t[n]);
      return { data: t, width: e.width, height: e.height };
    } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}, qu = 0, $i = class {
  constructor(e = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: qu++ }), this.uuid = Un(), this.data = e, this.dataReady = true, this.version = 0;
  }
  getSize(e) {
    let t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : t instanceof VideoFrame ? e.set(t.displayHeight,
 t.displayWidth, 0) : t !== null ? e.set(t.width, t.height, t.depth || 0) : e.set(0, 0, 0), e;
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
    let n = { uuid: this.uuid, url: "" }, i = this.data;
    if (i !== null) {
      let r;
      if (Array.isArray(i)) {
        r = [];
        for (let a = 0, o = i.length; a < o; a++) i[a].isDataTexture ? r.push(ll(i[a].image)) : r.push(ll(i[a]));
      } else r = ll(i);
      n.url = r;
    }
    return t || (e.images[this.uuid] = n), n;
  }
};
function ll(s30) {
  return typeof HTMLImageElement < "u" && s30 instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s30 instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s30 instanceof ImageBitmap ? xa.getDataURL(s30) : s30.data ? {
 data: Array.from(s30.data), width: s30.width, height: s30.height, type: s30.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."),
 {});
}
var Yu = 0, cl = new C(), Ft = class s4 extends Bn {
  constructor(e = s4.DEFAULT_IMAGE, t = s4.DEFAULT_MAPPING, n = $n, i = $n, r = hn, a = ei, o = nn, l = fn, c = s4.DEFAULT_ANISOTROPY, h = Gn) {

    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: Yu++ }), this.uuid = Un(), this.name = "", this.source = new $i(e),
 this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = a, this.anisotropy = c,
 this.format = o, this.internalFormat = null, this.type = l, this.offset = new Q(0, 0), this.repeat = new Q(1, 1), this.center = new Q(0, 0),
 this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Ve(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true,
 this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null,
 this.isRenderTargetTexture = false, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0;
  }
  get width() {
    return this.source.getSize(cl).x;
  }
  get height() {
    return this.source.getSize(cl).y;
  }
  get depth() {
    return this.source.getSize(cl).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e = null) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel,
 this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format,
 this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center),
 this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps,
 this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace,
 this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)),
 this.needsUpdate = true, this;
  }
  setValues(e) {
    for (let t in e) {
      let n = e[t];
      if (n === void 0) {
        console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      let i = this[t];
      if (i === void 0) {
        console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      i && n && i.isVector2 && n.isVector2 || i && n && i.isVector3 && n.isVector3 || i && n && i.isMatrix3 && n.isMatrix3 ? i.copy(n) : this[t] = n;
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    let n = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid,
 mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x,
 this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type,
 colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps,
 premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== Jl) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case Yi:
        e.x = e.x - Math.floor(e.x);
        break;
      case $n:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case pa:
        Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
        break;
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case Yi:
        e.y = e.y - Math.floor(e.y);
        break;
      case $n:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case pa:
        Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
        break;
    }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(e) {
    e === true && this.pmremVersion++;
  }
};
Ft.DEFAULT_IMAGE = null;
Ft.DEFAULT_MAPPING = Jl;
Ft.DEFAULT_ANISOTROPY = 1;
var Qe = class s5 {
  constructor(e = 0, t = 0, n = 0, i = 1) {
    s5.prototype.isVector4 = true, this.x = e, this.y = t, this.z = n, this.w = i;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, n, i) {
    return this.x = e, this.y = t, this.z = n, this.w = i, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    let t = this.x, n = this.y, i = this.z, r = this.w, a = e.elements;
    return this.x = a[0] * t + a[4] * n + a[8] * i + a[12] * r, this.y = a[1] * t + a[5] * n + a[9] * i + a[13] * r, this.z = a[2] * t + a[6] * n + a[10] * i + a[14] * r,
 this.w = a[3] * t + a[7] * n + a[11] * i + a[15] * r, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    let t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, n, i, r, l = e.elements, c = l[0], h = l[4], u = l[8], f = l[1], d = l[5], g = l[9], _ = l[2], m = l[6], p = l[10];
    if (Math.abs(h - f) < 0.01 && Math.abs(u - _) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + f) < 0.1 && Math.abs(u + _) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + d + p - 3) < 0.1) return this.set(1, 0, 0,
 0), this;
      t = Math.PI;
      let b = (c + 1) / 2, v = (d + 1) / 2, E = (p + 1) / 2, A = (h + f) / 4, P = (u + _) / 4, D = (g + m) / 4;
      return b > v && b > E ? b < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(b), i = A / n, r = P / n) : v > E ? v < 0.01 ? (n = 0.707106781,
 i = 0, r = 0.707106781) : (i = Math.sqrt(v), n = A / i, r = D / i) : E < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(E),
 n = P / r, i = D / r), this.set(n, i, r, t), this;
    }
    let T = Math.sqrt((m - g) * (m - g) + (u - _) * (u - _) + (f - h) * (f - h));
    return Math.abs(T) < 1e-3 && (T = 1), this.x = (m - g) / T, this.y = (u - _) / T, this.z = (f - h) / T, this.w = Math.acos((c + d + p - 1) / 2),
 this;
  }
  setFromMatrixPosition(e) {
    let t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, t) {
    return this.x = Xe(this.x, e.x, t.x), this.y = Xe(this.y, e.y, t.y), this.z = Xe(this.z, e.z, t.z), this.w = Xe(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = Xe(this.x, e, t), this.y = Xe(this.y, e, t), this.z = Xe(this.z, e, t), this.w = Xe(this.w, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Xe(n, e, t));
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
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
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
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}, va = class extends Bn {
  constructor(e = 1, t = 1, n = {}) {
    super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: hn, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true,
 resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false }, n), this.isRenderTarget = true, this.width = e,
 this.height = t, this.depth = n.depth, this.scissor = new Qe(0, 0, e, t), this.scissorTest = false, this.viewport = new Qe(0, 0, e, t);
    let i = { width: e, height: t, depth: n.depth }, r = new Ft(i);
    this.textures = [];
    let a = n.count;
    for (let o = 0; o < a; o++) this.textures[o] = r.clone(), this.textures[o].isRenderTargetTexture = true, this.textures[o].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer,
 this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples,
 this.multiview = n.multiview;
  }
  _setTextureOptions(e = {}) {
    let t = { minFilter: hn, generateMipmaps: false, flipY: false, internalFormat: null };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR),
 e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format),
 e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace),
 e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(t);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), e !== null && (e.renderTarget = this), this._depthTexture = e;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, t, n = 1) {
    if (this.width !== e || this.height !== t || this.depth !== n) {
      this.width = e, this.height = t, this.depth = n;
      for (let i = 0, r = this.textures.length; i < r; i++) this.textures[i].image.width = e, this.textures[i].image.height = t, this.textures[i].image.depth = n,
 this.textures[i].isArrayTexture = this.textures[i].image.depth > 1;
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport),
 this.textures.length = 0;
    for (let t = 0, n = e.textures.length; t < n; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = true, this.textures[t].renderTarget = this;
      let i = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new $i(i);
    }
    return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer,
 e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, wt = class extends va {
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = true;
  }
}, Xs = class extends Ft {
  constructor(e = null, t = 1, n = 1, i = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: n, depth: i }, this.magFilter = Ot, this.minFilter = Ot,
 this.wrapR = $n, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
};
var ya = class extends Ft {
  constructor(e = null, t = 1, n = 1, i = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: e, width: t, height: n, depth: i }, this.magFilter = Ot, this.minFilter = Ot,
 this.wrapR = $n, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var yn = class {
  constructor(e = new C(1 / 0, 1 / 0, 1 / 0), t = new C(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(an.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(an.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    let n = an.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
  }
  setFromObject(e, t = false) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, t = false) {
    e.updateWorldMatrix(false, false);
    let n = e.geometry;
    if (n !== void 0) {
      let r = n.getAttribute("position");
      if (t === true && r !== void 0 && e.isInstancedMesh !== true) for (let a = 0, o = r.count; a < o; a++) e.isMesh === true ? e.getVertexPosition(a,
 an) : an.fromBufferAttribute(r, a), an.applyMatrix4(e.matrixWorld), this.expandByPoint(an);
      else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Or.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(),
 Or.copy(n.boundingBox)), Or.applyMatrix4(e.matrixWorld), this.union(Or);
    }
    let i = e.children;
    for (let r = 0, a = i.length; r < a; r++) this.expandByObject(i[r], t);
    return this;
  }
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, t) {
    return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  intersectsSphere(e) {
    return this.clampPoint(e.center, an), an.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let t, n;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x),
 e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y),
 e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z),
 t <= -e.constant && n >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty()) return false;
    this.getCenter(As), zr.subVectors(this.max, As), Ii.subVectors(e.a, As), Pi.subVectors(e.b, As), Di.subVectors(e.c, As), Wn.subVectors(Pi,
 Ii), Xn.subVectors(Di, Pi), oi.subVectors(Ii, Di);
    let t = [0, -Wn.z, Wn.y, 0, -Xn.z, Xn.y, 0, -oi.z, oi.y, Wn.z, 0, -Wn.x, Xn.z, 0, -Xn.x, oi.z, 0, -oi.x, -Wn.y, Wn.x, 0, -Xn.y, Xn.x, 0,
 -oi.y, oi.x, 0];
    return !hl(t, Ii, Pi, Di, zr) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !hl(t, Ii, Pi, Di, zr)) ? false : (kr.crossVectors(Wn, Xn), t = [kr.x,
 kr.y, kr.z], hl(t, Ii, Pi, Di, zr));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, an).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(an).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Cn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Cn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
 Cn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Cn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Cn[4].set(this.max.x,
 this.min.y, this.min.z).applyMatrix4(e), Cn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Cn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
 Cn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Cn), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}, Cn = [new C(), new C(), new C(), new C(), new C(), new C(), new C(), new C()], an = new C(), Or = new yn(), Ii = new C(), Pi = new C(), Di = new C(),
 Wn = new C(), Xn = new C(), oi = new C(), As = new C(), zr = new C(), kr = new C(), li = new C();
function hl(s30, e, t, n, i) {
  for (let r = 0, a = s30.length - 3; r <= a; r += 3) {
    li.fromArray(s30, r);
    let o = i.x * Math.abs(li.x) + i.y * Math.abs(li.y) + i.z * Math.abs(li.z), l = e.dot(li), c = t.dot(li), h = n.dot(li);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o) return false;
  }
  return true;
}
var Zu = new yn(), Cs = new C(), ul = new C(), zn = class {
  constructor(e = new C(), t = -1) {
    this.isSphere = true, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    let n = this.center;
    t !== void 0 ? n.copy(t) : Zu.setFromPoints(e).getCenter(n);
    let i = 0;
    for (let r = 0, a = e.length; r < a; r++) i = Math.max(i, n.distanceToSquared(e[r]));
    return this.radius = Math.sqrt(i), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    let t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    let n = this.center.distanceToSquared(e);
    return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
    Cs.subVectors(e, this.center);
    let t = Cs.lengthSq();
    if (t > this.radius * this.radius) {
      let n = Math.sqrt(t), i = (n - this.radius) * 0.5;
      this.center.addScaledVector(Cs, i / n), this.radius += i;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius,
 e.radius) : (ul.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Cs.copy(e.center).add(ul)), this.expandByPoint(Cs.copy(e.center).sub(ul))),
 this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}, Rn = new C(), dl = new C(), Vr = new C(), qn = new C(), fl = new C(), Gr = new C(), pl = new C(), qs = class {
  constructor(e = new C(), t = new C(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, Rn)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    let n = t.dot(this.direction);
    return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    let t = Rn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Rn.copy(this.origin).addScaledVector(this.direction, t), Rn.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, n, i) {
    dl.copy(e).add(t).multiplyScalar(0.5), Vr.copy(t).sub(e).normalize(), qn.copy(this.origin).sub(dl);
    let r = e.distanceTo(t) * 0.5, a = -this.direction.dot(Vr), o = qn.dot(this.direction), l = -qn.dot(Vr), c = qn.lengthSq(), h = Math.abs(1 - a * a),
 u, f, d, g;
    if (h > 0) if (u = a * l - o, f = a * o - l, g = r * h, u >= 0) if (f >= -g) if (f <= g) {
      let _ = 1 / h;
      u *= _, f *= _, d = u * (u + a * f + 2 * o) + f * (a * u + f + 2 * l) + c;
    } else f = r, u = Math.max(0, -(a * f + o)), d = -u * u + f * (f + 2 * l) + c;
    else f = -r, u = Math.max(0, -(a * f + o)), d = -u * u + f * (f + 2 * l) + c;
    else f <= -g ? (u = Math.max(0, -(-a * r + o)), f = u > 0 ? -r : Math.min(Math.max(-r, -l), r), d = -u * u + f * (f + 2 * l) + c) : f <= g ? (u = 0,
 f = Math.min(Math.max(-r, -l), r), d = f * (f + 2 * l) + c) : (u = Math.max(0, -(a * r + o)), f = u > 0 ? r : Math.min(Math.max(-r, -l), r),
 d = -u * u + f * (f + 2 * l) + c);
    else f = a > 0 ? -r : r, u = Math.max(0, -(a * f + o)), d = -u * u + f * (f + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(dl).addScaledVector(Vr, f), d;
  }
  intersectSphere(e, t) {
    Rn.subVectors(e.center, this.origin);
    let n = Rn.dot(this.direction), i = Rn.dot(Rn) - n * n, r = e.radius * e.radius;
    if (i > r) return null;
    let a = Math.sqrt(r - i), o = n - a, l = n + a;
    return l < 0 ? null : o < 0 ? this.at(l, t) : this.at(o, t);
  }
  intersectsSphere(e) {
    return e.radius < 0 ? false : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    let t = e.normal.dot(this.direction);
    if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    let n = -(this.origin.dot(e.normal) + e.constant) / t;
    return n >= 0 ? n : null;
  }
  intersectPlane(e, t) {
    let n = this.distanceToPlane(e);
    return n === null ? null : this.at(n, t);
  }
  intersectsPlane(e) {
    let t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let n, i, r, a, o, l, c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, f = this.origin;
    return c >= 0 ? (n = (e.min.x - f.x) * c, i = (e.max.x - f.x) * c) : (n = (e.max.x - f.x) * c, i = (e.min.x - f.x) * c), h >= 0 ? (r = (e.min.y - f.y) * h,
 a = (e.max.y - f.y) * h) : (r = (e.max.y - f.y) * h, a = (e.min.y - f.y) * h), n > a || r > i || ((r > n || isNaN(n)) && (n = r), (a < i || isNaN(i)) && (i = a),
 u >= 0 ? (o = (e.min.z - f.z) * u, l = (e.max.z - f.z) * u) : (o = (e.max.z - f.z) * u, l = (e.min.z - f.z) * u), n > l || o > i) || ((o > n || n !== n) && (n = o),
 (l < i || i !== i) && (i = l), i < 0) ? null : this.at(n >= 0 ? n : i, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, Rn) !== null;
  }
  intersectTriangle(e, t, n, i, r) {
    fl.subVectors(t, e), Gr.subVectors(n, e), pl.crossVectors(fl, Gr);
    let a = this.direction.dot(pl), o;
    if (a > 0) {
      if (i) return null;
      o = 1;
    } else if (a < 0) o = -1, a = -a;
    else return null;
    qn.subVectors(this.origin, e);
    let l = o * this.direction.dot(Gr.crossVectors(qn, Gr));
    if (l < 0) return null;
    let c = o * this.direction.dot(fl.cross(qn));
    if (c < 0 || l + c > a) return null;
    let h = -o * qn.dot(pl);
    return h < 0 ? null : this.at(h / a, r);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, et = class s6 {
  constructor(e, t, n, i, r, a, o, l, c, h, u, f, d, g, _, m) {
    s6.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, i, r,
 a, o, l, c, h, u, f, d, g, _, m);
  }
  set(e, t, n, i, r, a, o, l, c, h, u, f, d, g, _, m) {
    let p = this.elements;
    return p[0] = e, p[4] = t, p[8] = n, p[12] = i, p[1] = r, p[5] = a, p[9] = o, p[13] = l, p[2] = c, p[6] = h, p[10] = u, p[14] = f, p[3] = d,
 p[7] = g, p[11] = _, p[15] = m, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new s6().fromArray(this.elements);
  }
  copy(e) {
    let t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9],
 t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
  }
  copyPosition(e) {
    let t = this.elements, n = e.elements;
    return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
  }
  setFromMatrix3(e) {
    let t = e.elements;
    return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e, t, n) {
    return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(e, t, n) {
    return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e) {
    let t = this.elements, n = e.elements, i = 1 / Li.setFromMatrixColumn(e, 0).length(), r = 1 / Li.setFromMatrixColumn(e, 1).length(), a = 1 / Li.setFromMatrixColumn(e,
 2).length();
    return t[0] = n[0] * i, t[1] = n[1] * i, t[2] = n[2] * i, t[3] = 0, t[4] = n[4] * r, t[5] = n[5] * r, t[6] = n[6] * r, t[7] = 0, t[8] = n[8] * a,
 t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    let t = this.elements, n = e.x, i = e.y, r = e.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(r), u = Math.sin(r);
    if (e.order === "XYZ") {
      let f = a * h, d = a * u, g = o * h, _ = o * u;
      t[0] = l * h, t[4] = -l * u, t[8] = c, t[1] = d + g * c, t[5] = f - _ * c, t[9] = -o * l, t[2] = _ - f * c, t[6] = g + d * c, t[10] = a * l;
    } else if (e.order === "YXZ") {
      let f = l * h, d = l * u, g = c * h, _ = c * u;
      t[0] = f + _ * o, t[4] = g * o - d, t[8] = a * c, t[1] = a * u, t[5] = a * h, t[9] = -o, t[2] = d * o - g, t[6] = _ + f * o, t[10] = a * l;
    } else if (e.order === "ZXY") {
      let f = l * h, d = l * u, g = c * h, _ = c * u;
      t[0] = f - _ * o, t[4] = -a * u, t[8] = g + d * o, t[1] = d + g * o, t[5] = a * h, t[9] = _ - f * o, t[2] = -a * c, t[6] = o, t[10] = a * l;
    } else if (e.order === "ZYX") {
      let f = a * h, d = a * u, g = o * h, _ = o * u;
      t[0] = l * h, t[4] = g * c - d, t[8] = f * c + _, t[1] = l * u, t[5] = _ * c + f, t[9] = d * c - g, t[2] = -c, t[6] = o * l, t[10] = a * l;
    } else if (e.order === "YZX") {
      let f = a * l, d = a * c, g = o * l, _ = o * c;
      t[0] = l * h, t[4] = _ - f * u, t[8] = g * u + d, t[1] = u, t[5] = a * h, t[9] = -o * h, t[2] = -c * h, t[6] = d * u + g, t[10] = f - _ * u;
    } else if (e.order === "XZY") {
      let f = a * l, d = a * c, g = o * l, _ = o * c;
      t[0] = l * h, t[4] = -u, t[8] = c * h, t[1] = f * u + _, t[5] = a * h, t[9] = d * u - g, t[2] = g * u - d, t[6] = o * h, t[10] = _ * u + f;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(Ju, e, $u);
  }
  lookAt(e, t, n) {
    let i = this.elements;
    return Ht.subVectors(e, t), Ht.lengthSq() === 0 && (Ht.z = 1), Ht.normalize(), Yn.crossVectors(n, Ht), Yn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ht.x += 1e-4 : Ht.z += 1e-4,
 Ht.normalize(), Yn.crossVectors(n, Ht)), Yn.normalize(), Hr.crossVectors(Ht, Yn), i[0] = Yn.x, i[4] = Hr.x, i[8] = Ht.x, i[1] = Yn.y, i[5] = Hr.y,
 i[9] = Ht.y, i[2] = Yn.z, i[6] = Hr.z, i[10] = Ht.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let n = e.elements, i = t.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], u = n[5], f = n[9], d = n[13],
 g = n[2], _ = n[6], m = n[10], p = n[14], T = n[3], b = n[7], v = n[11], E = n[15], A = i[0], P = i[4], D = i[8], M = i[12], y = i[1], I = i[5],
 U = i[9], O = i[13], G = i[2], q = i[6], H = i[10], ne = i[14], W = i[3], ue = i[7], _e = i[11], ye = i[15];
    return r[0] = a * A + o * y + l * G + c * W, r[4] = a * P + o * I + l * q + c * ue, r[8] = a * D + o * U + l * H + c * _e, r[12] = a * M + o * O + l * ne + c * ye,
 r[1] = h * A + u * y + f * G + d * W, r[5] = h * P + u * I + f * q + d * ue, r[9] = h * D + u * U + f * H + d * _e, r[13] = h * M + u * O + f * ne + d * ye,
 r[2] = g * A + _ * y + m * G + p * W, r[6] = g * P + _ * I + m * q + p * ue, r[10] = g * D + _ * U + m * H + p * _e, r[14] = g * M + _ * O + m * ne + p * ye,
 r[3] = T * A + b * y + v * G + E * W, r[7] = T * P + b * I + v * q + E * ue, r[11] = T * D + b * U + v * H + E * _e, r[15] = T * M + b * O + v * ne + E * ye,
 this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e,
 t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], n = e[4], i = e[8], r = e[12], a = e[1], o = e[5], l = e[9], c = e[13], h = e[2], u = e[6], f = e[10], d = e[14],
 g = e[3], _ = e[7], m = e[11], p = e[15];
    return g * (+r * l * u - i * c * u - r * o * f + n * c * f + i * o * d - n * l * d) + _ * (+t * l * d - t * c * f + r * a * f - i * a * d + i * c * h - r * l * h) + m * (+t * c * u - t * o * d - r * a * u + n * a * d + r * o * h - n * c * h) + p * (-i * o * h - t * l * u + t * o * f + i * a * u - n * a * f + n * l * h);
  }
  transpose() {
    let e = this.elements, t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t,
 t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, n) {
    let i = this.elements;
    return e.isVector3 ? (i[12] = e.x, i[13] = e.y, i[14] = e.z) : (i[12] = e, i[13] = t, i[14] = n), this;
  }
  invert() {
    let e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8], u = e[9], f = e[10], d = e[11],
 g = e[12], _ = e[13], m = e[14], p = e[15], T = u * m * c - _ * f * c + _ * l * d - o * m * d - u * l * p + o * f * p, b = g * f * c - h * m * c - g * l * d + a * m * d + h * l * p - a * f * p,
 v = h * _ * c - g * u * c + g * o * d - a * _ * d - h * o * p + a * u * p, E = g * u * l - h * _ * l - g * o * f + a * _ * f + h * o * m - a * u * m,
 A = t * T + n * b + i * v + r * E;
    if (A === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let P = 1 / A;
    return e[0] = T * P, e[1] = (_ * f * r - u * m * r - _ * i * d + n * m * d + u * i * p - n * f * p) * P, e[2] = (o * m * r - _ * l * r + _ * i * c - n * m * c - o * i * p + n * l * p) * P,
 e[3] = (u * l * r - o * f * r - u * i * c + n * f * c + o * i * d - n * l * d) * P, e[4] = b * P, e[5] = (h * m * r - g * f * r + g * i * d - t * m * d - h * i * p + t * f * p) * P,
 e[6] = (g * l * r - a * m * r - g * i * c + t * m * c + a * i * p - t * l * p) * P, e[7] = (a * f * r - h * l * r + h * i * c - t * f * c - a * i * d + t * l * d) * P,
 e[8] = v * P, e[9] = (g * u * r - h * _ * r - g * n * d + t * _ * d + h * n * p - t * u * p) * P, e[10] = (a * _ * r - g * o * r + g * n * c - t * _ * c - a * n * p + t * o * p) * P,
 e[11] = (h * o * r - a * u * r - h * n * c + t * u * c + a * n * d - t * o * d) * P, e[12] = E * P, e[13] = (h * _ * i - g * u * i + g * n * f - t * _ * f - h * n * m + t * u * m) * P,
 e[14] = (g * o * i - a * _ * i - g * n * l + t * _ * l + a * n * m - t * o * m) * P, e[15] = (a * u * i - h * o * i + h * n * l - t * u * l - a * n * f + t * o * f) * P,
 this;
  }
  scale(e) {
    let t = this.elements, n = e.x, i = e.y, r = e.z;
    return t[0] *= n, t[4] *= i, t[8] *= r, t[1] *= n, t[5] *= i, t[9] *= r, t[2] *= n, t[6] *= i, t[10] *= r, t[3] *= n, t[7] *= i, t[11] *= r,
 this;
  }
  getMaxScaleOnAxis() {
    let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], i = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, i));
  }
  makeTranslation(e, t, n) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0,
 0, 1), this;
  }
  makeRotationX(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, t) {
    let n = Math.cos(t), i = Math.sin(t), r = 1 - n, a = e.x, o = e.y, l = e.z, c = r * a, h = r * o;
    return this.set(c * a + n, c * o - i * l, c * l + i * o, 0, c * o + i * l, h * o + n, h * l - i * a, 0, c * l - i * o, h * l + i * a, r * l * l + n,
 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, n) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, n, i, r, a) {
    return this.set(1, n, r, 0, e, 1, a, 0, t, i, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, n) {
    let i = this.elements, r = t._x, a = t._y, o = t._z, l = t._w, c = r + r, h = a + a, u = o + o, f = r * c, d = r * h, g = r * u, _ = a * h,
 m = a * u, p = o * u, T = l * c, b = l * h, v = l * u, E = n.x, A = n.y, P = n.z;
    return i[0] = (1 - (_ + p)) * E, i[1] = (d + v) * E, i[2] = (g - b) * E, i[3] = 0, i[4] = (d - v) * A, i[5] = (1 - (f + p)) * A, i[6] = (m + T) * A,
 i[7] = 0, i[8] = (g + b) * P, i[9] = (m - T) * P, i[10] = (1 - (f + _)) * P, i[11] = 0, i[12] = e.x, i[13] = e.y, i[14] = e.z, i[15] = 1, this;
  }
  decompose(e, t, n) {
    let i = this.elements, r = Li.set(i[0], i[1], i[2]).length(), a = Li.set(i[4], i[5], i[6]).length(), o = Li.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (r = -r), e.x = i[12], e.y = i[13], e.z = i[14], on.copy(this);
    let c = 1 / r, h = 1 / a, u = 1 / o;
    return on.elements[0] *= c, on.elements[1] *= c, on.elements[2] *= c, on.elements[4] *= h, on.elements[5] *= h, on.elements[6] *= h, on.elements[8] *= u,
 on.elements[9] *= u, on.elements[10] *= u, t.setFromRotationMatrix(on), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(e, t, n, i, r, a, o = cn, l = false) {
    let c = this.elements, h = 2 * r / (t - e), u = 2 * r / (n - i), f = (t + e) / (t - e), d = (n + i) / (n - i), g, _;
    if (l) g = r / (a - r), _ = a * r / (a - r);
    else if (o === cn) g = -(a + r) / (a - r), _ = -2 * a * r / (a - r);
    else if (o === Hs) g = -a / (a - r), _ = -a * r / (a - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return c[0] = h, c[4] = 0, c[8] = f, c[12] = 0, c[1] = 0, c[5] = u, c[9] = d, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = g, c[14] = _, c[3] = 0,
 c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(e, t, n, i, r, a, o = cn, l = false) {
    let c = this.elements, h = 2 / (t - e), u = 2 / (n - i), f = -(t + e) / (t - e), d = -(n + i) / (n - i), g, _;
    if (l) g = 1 / (a - r), _ = a / (a - r);
    else if (o === cn) g = -2 / (a - r), _ = -(a + r) / (a - r);
    else if (o === Hs) g = -1 / (a - r), _ = -r / (a - r);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return c[0] = h, c[4] = 0, c[8] = 0, c[12] = f, c[1] = 0, c[5] = u, c[9] = 0, c[13] = d, c[2] = 0, c[6] = 0, c[10] = g, c[14] = _, c[3] = 0,
 c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  equals(e) {
    let t = this.elements, n = e.elements;
    for (let i = 0; i < 16; i++) if (t[i] !== n[i]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    let n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7],
 e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15],
 e;
  }
}, Li = new C(), on = new et(), Ju = new C(0, 0, 0), $u = new C(1, 1, 1), Yn = new C(), Hr = new C(), Ht = new C(), Oc = new et(), zc = new On(),
 Xt = class s7 {
  constructor(e = 0, t = 0, n = 0, i = s7.DEFAULT_ORDER) {
    this.isEuler = true, this._x = e, this._y = t, this._z = n, this._order = i;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, t, n, i = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, n = true) {
    let i = e.elements, r = i[0], a = i[4], o = i[8], l = i[1], c = i[5], h = i[9], u = i[2], f = i[6], d = i[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(Xe(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, d), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(f,
 c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Xe(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, d), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u,
 r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Xe(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-u, d), this._z = Math.atan2(-a, c)) : (this._y = 0,
 this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Xe(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(f, d), this._z = Math.atan2(l, r)) : (this._x = 0,
 this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(Xe(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0,
 this._y = Math.atan2(o, d));
        break;
      case "XZY":
        this._z = Math.asin(-Xe(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(f, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h,
 d), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, n) {
    return Oc.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Oc, t, n);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return zc.setFromEuler(this), this.setFromQuaternion(zc, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
};
Xt.DEFAULT_ORDER = "XYZ";
var Ys = class {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}, Ku = 0, kc = new C(), Ui = new On(), In = new et(), Wr = new C(), Rs = new C(), Qu = new C(), ju = new On(), Vc = new C(1, 0, 0), Gc = new C(0,
 1, 0), Hc = new C(0, 0, 1), Wc = { type: "added" }, ed = { type: "removed" }, Ni = { type: "childadded", child: null }, ml = { type: "childremoved",
 child: null }, _t = class s8 extends Bn {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: Ku++ }), this.uuid = Un(), this.name = "", this.type = "Object3D",
 this.parent = null, this.children = [], this.up = s8.DEFAULT_UP.clone();
    let e = new C(), t = new Xt(), n = new On(), i = new C(1, 1, 1);
    function r() {
      n.setFromEuler(t, false);
    }
    function a() {
      t.setFromQuaternion(n, void 0, false);
    }
    t._onChange(r), n._onChange(a), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: e }, rotation: {
 configurable: true, enumerable: true, value: t }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true,
 enumerable: true, value: i }, modelViewMatrix: { value: new et() }, normalMatrix: { value: new Ve() } }), this.matrix = new et(), this.matrixWorld = new et(),
 this.matrixAutoUpdate = s8.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = s8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false,
 this.layers = new Ys(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0,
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
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, true);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return Ui.setFromAxisAngle(e, t), this.quaternion.multiply(Ui), this;
  }
  rotateOnWorldAxis(e, t) {
    return Ui.setFromAxisAngle(e, t), this.quaternion.premultiply(Ui), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(Vc, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Gc, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(Hc, e);
  }
  translateOnAxis(e, t) {
    return kc.copy(e).applyQuaternion(this.quaternion), this.position.add(kc.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(Vc, e);
  }
  translateY(e) {
    return this.translateOnAxis(Gc, e);
  }
  translateZ(e) {
    return this.translateOnAxis(Hc, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(In.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, n) {
    e.isVector3 ? Wr.copy(e) : Wr.set(e, t, n);
    let i = this.parent;
    this.updateWorldMatrix(true, false), Rs.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? In.lookAt(Rs, Wr, this.up) : In.lookAt(Wr,
 Rs, this.up), this.quaternion.setFromRotationMatrix(In), i && (In.extractRotation(i.matrixWorld), Ui.setFromRotationMatrix(In), this.quaternion.premultiply(Ui.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(),
 e.parent = this, this.children.push(e), e.dispatchEvent(Wc), Ni.child = e, this.dispatchEvent(Ni), Ni.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",
 e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    let t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(ed), ml.child = e, this.dispatchEvent(ml), ml.child = null),
 this;
  }
  removeFromParent() {
    let e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(true, false), In.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false),
 In.multiply(e.parent.matrixWorld)), e.applyMatrix4(In), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false,
 true), e.dispatchEvent(Wc), Ni.child = e, this.dispatchEvent(Ni), Ni.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, i = this.children.length; n < i; n++) {
      let a = this.children[n].getObjectByProperty(e, t);
      if (a !== void 0) return a;
    }
  }
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    let i = this.children;
    for (let r = 0, a = i.length; r < a; r++) i[r].getObjectsByProperty(e, t, n);
    return n;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Rs, e, Qu), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Rs, ju, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(true, false);
    let t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {
  }
  traverse(e) {
    e(this);
    let t = this.children;
    for (let n = 0, i = t.length; n < i; n++) t[n].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === false) return;
    e(this);
    let t = this.children;
    for (let n = 0, i = t.length; n < i; n++) t[n].traverseVisible(e);
  }
  traverseAncestors(e) {
    let t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
 this.matrix)), this.matrixWorldNeedsUpdate = false, e = true);
    let t = this.children;
    for (let n = 0, i = t.length; n < i; n++) t[n].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t) {
    let n = this.parent;
    if (e === true && n !== null && n.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
 this.matrix)), t === true) {
      let i = this.children;
      for (let r = 0, a = i.length; r < a; r++) i[r].updateWorldMatrix(false, true);
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string", n = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = {
 version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    let i = {};
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.castShadow === true && (i.castShadow = true), this.receiveShadow === true && (i.receiveShadow = true),
 this.visible === false && (i.visible = false), this.frustumCulled === false && (i.frustumCulled = false), this.renderOrder !== 0 && (i.renderOrder = this.renderOrder),
 Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(),
 this.matrixAutoUpdate === false && (i.matrixAutoUpdate = false), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(),
 this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled,
 i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.geometryInfo = this._geometryInfo.map((o) => ({
 ...o, boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0, boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0 })),
 i.instanceInfo = this._instanceInfo.map((o) => ({ ...o })), i.availableInstanceIds = this._availableInstanceIds.slice(), i.availableGeometryIds = this._availableGeometryIds.slice(),
 i.nextIndexStart = this._nextIndexStart, i.nextVertexStart = this._nextVertexStart, i.geometryCount = this._geometryCount, i.maxInstanceCount = this._maxInstanceCount,
 i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.matricesTexture = this._matricesTexture.toJSON(e),
 i.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (i.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (i.boundingSphere = this.boundingSphere.toJSON()),
 this.boundingBox !== null && (i.boundingBox = this.boundingBox.toJSON()));
    function r(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(e).uuid)),
 this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (i.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      i.geometry = r(e.geometries, this.geometry);
      let o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        let l = o.shapes;
        if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
          let u = l[c];
          r(e.shapes, u);
        }
        else r(e.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(e.skeletons,
 this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let o = [];
      for (let l = 0, c = this.material.length; l < c; l++) o.push(r(e.materials, this.material[l]));
      i.material = o;
    } else i.material = r(e.materials, this.material);
    if (this.children.length > 0) {
      i.children = [];
      for (let o = 0; o < this.children.length; o++) i.children.push(this.children[o].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      i.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        let l = this.animations[o];
        i.animations.push(r(e.animations, l));
      }
    }
    if (t) {
      let o = a(e.geometries), l = a(e.materials), c = a(e.textures), h = a(e.images), u = a(e.shapes), f = a(e.skeletons), d = a(e.animations),
 g = a(e.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h),
 u.length > 0 && (n.shapes = u), f.length > 0 && (n.skeletons = f), d.length > 0 && (n.animations = d), g.length > 0 && (n.nodes = g);
    }
    return n.object = i, n;
    function a(o) {
      let l = [];
      for (let c in o) {
        let h = o[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = true) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion),
 this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate,
 this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow,
 this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(),
 this.userData = JSON.parse(JSON.stringify(e.userData)), t === true) for (let n = 0; n < e.children.length; n++) {
      let i = e.children[n];
      this.add(i.clone());
    }
    return this;
  }
};
_t.DEFAULT_UP = new C(0, 1, 0);
_t.DEFAULT_MATRIX_AUTO_UPDATE = true;
_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var ln = new C(), Pn = new C(), gl = new C(), Dn = new C(), Fi = new C(), Bi = new C(), Xc = new C(), _l = new C(), xl = new C(), vl = new C(),
 yl = new Qe(), Ml = new Qe(), Sl = new Qe(), Ln = class s9 {
  constructor(e = new C(), t = new C(), n = new C()) {
    this.a = e, this.b = t, this.c = n;
  }
  static getNormal(e, t, n, i) {
    i.subVectors(n, t), ln.subVectors(e, t), i.cross(ln);
    let r = i.lengthSq();
    return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
  }
  static getBarycoord(e, t, n, i, r) {
    ln.subVectors(i, t), Pn.subVectors(n, t), gl.subVectors(e, t);
    let a = ln.dot(ln), o = ln.dot(Pn), l = ln.dot(gl), c = Pn.dot(Pn), h = Pn.dot(gl), u = a * c - o * o;
    if (u === 0) return r.set(0, 0, 0), null;
    let f = 1 / u, d = (c * l - o * h) * f, g = (a * h - o * l) * f;
    return r.set(1 - d - g, g, d);
  }
  static containsPoint(e, t, n, i) {
    return this.getBarycoord(e, t, n, i, Dn) === null ? false : Dn.x >= 0 && Dn.y >= 0 && Dn.x + Dn.y <= 1;
  }
  static getInterpolation(e, t, n, i, r, a, o, l) {
    return this.getBarycoord(e, t, n, i, Dn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0),
 l.addScaledVector(r, Dn.x), l.addScaledVector(a, Dn.y), l.addScaledVector(o, Dn.z), l);
  }
  static getInterpolatedAttribute(e, t, n, i, r, a) {
    return yl.setScalar(0), Ml.setScalar(0), Sl.setScalar(0), yl.fromBufferAttribute(e, t), Ml.fromBufferAttribute(e, n), Sl.fromBufferAttribute(e,
 i), a.setScalar(0), a.addScaledVector(yl, r.x), a.addScaledVector(Ml, r.y), a.addScaledVector(Sl, r.z), a;
  }
  static isFrontFacing(e, t, n, i) {
    return ln.subVectors(n, t), Pn.subVectors(e, t), ln.cross(Pn).dot(i) < 0;
  }
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  setFromPointsAndIndices(e, t, n, i) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[i]), this;
  }
  setFromAttributeAndIndices(e, t, n, i) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, i), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return ln.subVectors(this.c, this.b), Pn.subVectors(this.a, this.b), ln.cross(Pn).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return s9.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return s9.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, n, i, r) {
    return s9.getInterpolation(e, this.a, this.b, this.c, t, n, i, r);
  }
  containsPoint(e) {
    return s9.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return s9.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    let n = this.a, i = this.b, r = this.c, a, o;
    Fi.subVectors(i, n), Bi.subVectors(r, n), _l.subVectors(e, n);
    let l = Fi.dot(_l), c = Bi.dot(_l);
    if (l <= 0 && c <= 0) return t.copy(n);
    xl.subVectors(e, i);
    let h = Fi.dot(xl), u = Bi.dot(xl);
    if (h >= 0 && u <= h) return t.copy(i);
    let f = l * u - h * c;
    if (f <= 0 && l >= 0 && h <= 0) return a = l / (l - h), t.copy(n).addScaledVector(Fi, a);
    vl.subVectors(e, r);
    let d = Fi.dot(vl), g = Bi.dot(vl);
    if (g >= 0 && d <= g) return t.copy(r);
    let _ = d * c - l * g;
    if (_ <= 0 && c >= 0 && g <= 0) return o = c / (c - g), t.copy(n).addScaledVector(Bi, o);
    let m = h * g - d * u;
    if (m <= 0 && u - h >= 0 && d - g >= 0) return Xc.subVectors(r, i), o = (u - h) / (u - h + (d - g)), t.copy(i).addScaledVector(Xc, o);
    let p = 1 / (m + _ + f);
    return a = _ * p, o = f * p, t.copy(n).addScaledVector(Fi, a).addScaledVector(Bi, o);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}, Zh = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244,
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
 Zn = { h: 0, s: 0, l: 0 }, Xr = { h: 0, s: 0, l: 0 };
function bl(s30, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? s30 + (e - s30) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? s30 + (e - s30) * 6 * (2 / 3 - t) : s30;
}
var Ae = class {
  constructor(e, t, n) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      let i = e;
      i && i.isColor ? this.copy(i) : typeof i == "number" ? this.setHex(i) : typeof i == "string" && this.setStyle(i);
    } else this.setRGB(e, t, n);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = Nt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Ze.colorSpaceToWorking(this,
 t), this;
  }
  setRGB(e, t, n, i = Ze.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, Ze.colorSpaceToWorking(this, i), this;
  }
  setHSL(e, t, n, i = Ze.workingColorSpace) {
    if (e = Wu(e, 1), t = Xe(t, 0, 1), n = Xe(n, 0, 1), t === 0) this.r = this.g = this.b = n;
    else {
      let r = n <= 0.5 ? n * (1 + t) : n + t - n * t, a = 2 * n - r;
      this.r = bl(a, r, e + 1 / 3), this.g = bl(a, r, e), this.b = bl(a, r, e - 1 / 3);
    }
    return Ze.colorSpaceToWorking(this, i), this;
  }
  setStyle(e, t = Nt) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
    }
    let i;
    if (i = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let r, a = i[1], o = i[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1],
 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, t);
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1],
 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360,
 parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t);
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + e);
      }
    } else if (i = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      let r = i[1], a = r.length;
      if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, t);
      if (a === 6) return this.setHex(parseInt(r, 16), t);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = Nt) {
    let n = Zh[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : console.warn("THREE.Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = Nn(e.r), this.g = Nn(e.g), this.b = Nn(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = qi(e.r), this.g = qi(e.g), this.b = qi(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Nt) {
    return Ze.workingToColorSpace(It.copy(this), e), Math.round(Xe(It.r * 255, 0, 255)) * 65536 + Math.round(Xe(It.g * 255, 0, 255)) * 256 + Math.round(Xe(It.b * 255,
 0, 255));
  }
  getHexString(e = Nt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = Ze.workingColorSpace) {
    Ze.workingToColorSpace(It.copy(this), t);
    let n = It.r, i = It.g, r = It.b, a = Math.max(n, i, r), o = Math.min(n, i, r), l, c, h = (o + a) / 2;
    if (o === a) l = 0, c = 0;
    else {
      let u = a - o;
      switch (c = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
        case n:
          l = (i - r) / u + (i < r ? 6 : 0);
          break;
        case i:
          l = (r - n) / u + 2;
          break;
        case r:
          l = (n - i) / u + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = h, e;
  }
  getRGB(e, t = Ze.workingColorSpace) {
    return Ze.workingToColorSpace(It.copy(this), t), e.r = It.r, e.g = It.g, e.b = It.b, e;
  }
  getStyle(e = Nt) {
    Ze.workingToColorSpace(It.copy(this), e);
    let t = It.r, n = It.g, i = It.b;
    return e !== Nt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
  }
  offsetHSL(e, t, n) {
    return this.getHSL(Zn), this.setHSL(Zn.h + e, Zn.s + t, Zn.l + n);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  lerpColors(e, t, n) {
    return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
  }
  lerpHSL(e, t) {
    this.getHSL(Zn), e.getHSL(Xr);
    let n = rl(Zn.h, Xr.h, t), i = rl(Zn.s, Xr.s, t), r = rl(Zn.l, Xr.l, t);
    return this.setHSL(n, i, r), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    let t = this.r, n = this.g, i = this.b, r = e.elements;
    return this.r = r[0] * t + r[3] * n + r[6] * i, this.g = r[1] * t + r[4] * n + r[7] * i, this.b = r[2] * t + r[5] * n + r[8] * i, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}, It = new Ae();
Ae.NAMES = Zh;
var td = 0, tn = class extends Bn {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: td++ }), this.uuid = Un(), this.name = "", this.type = "Material",
 this.blending = fi, this.side = Fn, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = da,
 this.blendDst = fa, this.blendEquation = Kn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Ae(0,
 0, 0), this.blendAlpha = 0, this.depthFunc = pi, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = Bl,
 this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = ui, this.stencilZFail = ui, this.stencilZPass = ui, this.stencilWrite = false,
 this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null,
 this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false,
 this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {
}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0) for (let t in e) {
      let n = e[t];
      if (n === void 0) {
        console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);
        continue;
      }
      let i = this[t];
      if (i === void 0) {
        console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);
        continue;
      }
      i && i.isColor ? i.set(n) : i && i.isVector3 && n && n.isVector3 ? i.copy(n) : this[t] = n;
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()),
 this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen),
 this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness),
 this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity),
 this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity),
 this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess),
 this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness),
 this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid),
 this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()),
 this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid),
 this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR),
 this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid),
 this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid),
 this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation),
 this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid),
 this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid),
 this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid,
 n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale),
 this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()),
 this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale,
 n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid),
 this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid),
 this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid),
 this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid,
 this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()),
 this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
 this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid),
 this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid),
 this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid),
 this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()),
 this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation),
 this.blending !== fi && (n.blending = this.blending), this.side !== Fn && (n.side = this.side), this.vertexColors === true && (n.vertexColors = true),
 this.opacity < 1 && (n.opacity = this.opacity), this.transparent === true && (n.transparent = true), this.blendSrc !== da && (n.blendSrc = this.blendSrc),
 this.blendDst !== fa && (n.blendDst = this.blendDst), this.blendEquation !== Kn && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
 this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha),
 this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
 this.depthFunc !== pi && (n.depthFunc = this.depthFunc), this.depthTest === false && (n.depthTest = this.depthTest), this.depthWrite === false && (n.depthWrite = this.depthWrite),
 this.colorWrite === false && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask),
 this.stencilFunc !== Bl && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask),
 this.stencilFail !== ui && (n.stencilFail = this.stencilFail), this.stencilZFail !== ui && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== ui && (n.stencilZPass = this.stencilZPass),
 this.stencilWrite === true && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation),
 this.polygonOffset === true && (n.polygonOffset = true), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor),
 this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth),
 this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale),
 this.dithering === true && (n.dithering = true), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === true && (n.alphaHash = true),
 this.alphaToCoverage === true && (n.alphaToCoverage = true), this.premultipliedAlpha === true && (n.premultipliedAlpha = true), this.forceSinglePass === true && (n.forceSinglePass = true),
 this.wireframe === true && (n.wireframe = true), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap),
 this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === true && (n.flatShading = true), this.visible === false && (n.visible = false),
 this.toneMapped === false && (n.toneMapped = false), this.fog === false && (n.fog = false), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function i(r) {
      let a = [];
      for (let o in r) {
        let l = r[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (t) {
      let r = i(e.textures), a = i(e.images);
      r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent,
 this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha,
 this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc,
 this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc,
 this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail,
 this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    let t = e.clippingPlanes, n = null;
    if (t !== null) {
      let i = t.length;
      n = new Array(i);
      for (let r = 0; r !== i; ++r) n[r] = t[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide,
 this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor,
 this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage,
 this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.visible = e.visible, this.toneMapped = e.toneMapped,
 this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
}, ct = class extends tn {
  constructor(e) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new Ae(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Xt(),
 this.combine = Sr, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
 this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity,
 this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap,
 this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio,
 this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin,
 this.fog = e.fog, this;
  }
};
var yt = new C(), qr = new Q(), nd = 0, At = class {
  constructor(e, t, n = false) {
    if (Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: nd++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0,
 this.normalized = n, this.usage = ga, this.updateRanges = [], this.gpuType = pn, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized,
 this.usage = e.usage, this.gpuType = e.gpuType, this;
  }
  copyAt(e, t, n) {
    e *= this.itemSize, n *= t.itemSize;
    for (let i = 0, r = this.itemSize; i < r; i++) this.array[e + i] = t.array[n + i];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) qr.fromBufferAttribute(this, t), qr.applyMatrix3(e), this.setXY(t, qr.x,
 qr.y);
    else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) yt.fromBufferAttribute(this, t), yt.applyMatrix3(e), this.setXYZ(t,
 yt.x, yt.y, yt.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++) yt.fromBufferAttribute(this, t), yt.applyMatrix4(e), this.setXYZ(t, yt.x, yt.y, yt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++) yt.fromBufferAttribute(this, t), yt.applyNormalMatrix(e), this.setXYZ(t, yt.x, yt.y, yt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++) yt.fromBufferAttribute(this, t), yt.transformDirection(e), this.setXYZ(t, yt.x, yt.y, yt.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = vn(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = st(n, this.array)), this.array[e * this.itemSize + t] = n, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = vn(t, this.array)), t;
  }
  setX(e, t) {
    return this.normalized && (t = st(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = vn(t, this.array)), t;
  }
  setY(e, t) {
    return this.normalized && (t = st(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = vn(t, this.array)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = st(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = vn(t, this.array)), t;
  }
  setW(e, t) {
    return this.normalized && (t = st(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = st(t, this.array), n = st(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n,
 this;
  }
  setXYZ(e, t, n, i) {
    return e *= this.itemSize, this.normalized && (t = st(t, this.array), n = st(n, this.array), i = st(i, this.array)), this.array[e + 0] = t,
 this.array[e + 1] = n, this.array[e + 2] = i, this;
  }
  setXYZW(e, t, n, i, r) {
    return e *= this.itemSize, this.normalized && (t = st(t, this.array), n = st(n, this.array), i = st(i, this.array), r = st(r, this.array)),
 this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = i, this.array[e + 3] = r, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (e.name = this.name), this.usage !== ga && (e.usage = this.usage), e;
  }
};
var Zs = class extends At {
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
};
var Js = class extends At {
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
};
var He = class extends At {
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}, id = 0, jt = new et(), Tl = new _t(), Oi = new C(), Wt = new yn(), Is = new yn(), Tt = new C(), dt = class s10 extends Bn {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: id++ }), this.uuid = Un(), this.name = "", this.type = "BufferGeometry",
 this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [],
 this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (ac(e) ? Js : Zs)(e, 1) : this.index = e, this;
  }
  setIndirect(e) {
    return this.indirect = e, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, t, n = 0) {
    this.groups.push({ start: e, count: t, materialIndex: n });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  applyMatrix4(e) {
    let t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
    let n = this.attributes.normal;
    if (n !== void 0) {
      let r = new Ve().getNormalMatrix(e);
      n.applyNormalMatrix(r), n.needsUpdate = true;
    }
    let i = this.attributes.tangent;
    return i !== void 0 && (i.transformDirection(e), i.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(),
 this;
  }
  applyQuaternion(e) {
    return jt.makeRotationFromQuaternion(e), this.applyMatrix4(jt), this;
  }
  rotateX(e) {
    return jt.makeRotationX(e), this.applyMatrix4(jt), this;
  }
  rotateY(e) {
    return jt.makeRotationY(e), this.applyMatrix4(jt), this;
  }
  rotateZ(e) {
    return jt.makeRotationZ(e), this.applyMatrix4(jt), this;
  }
  translate(e, t, n) {
    return jt.makeTranslation(e, t, n), this.applyMatrix4(jt), this;
  }
  scale(e, t, n) {
    return jt.makeScale(e, t, n), this.applyMatrix4(jt), this;
  }
  lookAt(e) {
    return Tl.lookAt(e), Tl.updateMatrix(), this.applyMatrix4(Tl.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Oi).negate(), this.translate(Oi.x, Oi.y, Oi.z), this;
  }
  setFromPoints(e) {
    let t = this.getAttribute("position");
    if (t === void 0) {
      let n = [];
      for (let i = 0, r = e.length; i < r; i++) {
        let a = e[i];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new He(n, 3));
    } else {
      let n = Math.min(e.length, t.count);
      for (let i = 0; i < n; i++) {
        let r = e[i];
        t.setXYZ(i, r.x, r.y, r.z || 0);
      }
      e.length > t.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),
 t.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new yn());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new C(-1 / 0,
 -1 / 0, -1 / 0), new C(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t) for (let n = 0, i = t.length; n < i; n++) {
        let r = t[n];
        Wt.setFromBufferAttribute(r), this.morphTargetsRelative ? (Tt.addVectors(this.boundingBox.min, Wt.min), this.boundingBox.expandByPoint(Tt),
 Tt.addVectors(this.boundingBox.max, Wt.max), this.boundingBox.expandByPoint(Tt)) : (this.boundingBox.expandByPoint(Wt.min), this.boundingBox.expandByPoint(Wt.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
 this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new zn());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new C(),
 1 / 0);
      return;
    }
    if (e) {
      let n = this.boundingSphere.center;
      if (Wt.setFromBufferAttribute(e), t) for (let r = 0, a = t.length; r < a; r++) {
        let o = t[r];
        Is.setFromBufferAttribute(o), this.morphTargetsRelative ? (Tt.addVectors(Wt.min, Is.min), Wt.expandByPoint(Tt), Tt.addVectors(Wt.max,
 Is.max), Wt.expandByPoint(Tt)) : (Wt.expandByPoint(Is.min), Wt.expandByPoint(Is.max));
      }
      Wt.getCenter(n);
      let i = 0;
      for (let r = 0, a = e.count; r < a; r++) Tt.fromBufferAttribute(e, r), i = Math.max(i, n.distanceToSquared(Tt));
      if (t) for (let r = 0, a = t.length; r < a; r++) {
        let o = t[r], l = this.morphTargetsRelative;
        for (let c = 0, h = o.count; c < h; c++) Tt.fromBufferAttribute(o, c), l && (Oi.fromBufferAttribute(e, c), Tt.add(Oi)), i = Math.max(i,
 n.distanceToSquared(Tt));
      }
      this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
 this);
    }
  }
  computeTangents() {
    let e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    let n = t.position, i = t.normal, r = t.uv;
    this.hasAttribute("tangent") === false && this.setAttribute("tangent", new At(new Float32Array(4 * n.count), 4));
    let a = this.getAttribute("tangent"), o = [], l = [];
    for (let D = 0; D < n.count; D++) o[D] = new C(), l[D] = new C();
    let c = new C(), h = new C(), u = new C(), f = new Q(), d = new Q(), g = new Q(), _ = new C(), m = new C();
    function p(D, M, y) {
      c.fromBufferAttribute(n, D), h.fromBufferAttribute(n, M), u.fromBufferAttribute(n, y), f.fromBufferAttribute(r, D), d.fromBufferAttribute(r,
 M), g.fromBufferAttribute(r, y), h.sub(c), u.sub(c), d.sub(f), g.sub(f);
      let I = 1 / (d.x * g.y - g.x * d.y);
      isFinite(I) && (_.copy(h).multiplyScalar(g.y).addScaledVector(u, -d.y).multiplyScalar(I), m.copy(u).multiplyScalar(d.x).addScaledVector(h,
 -g.x).multiplyScalar(I), o[D].add(_), o[M].add(_), o[y].add(_), l[D].add(m), l[M].add(m), l[y].add(m));
    }
    let T = this.groups;
    T.length === 0 && (T = [{ start: 0, count: e.count }]);
    for (let D = 0, M = T.length; D < M; ++D) {
      let y = T[D], I = y.start, U = y.count;
      for (let O = I, G = I + U; O < G; O += 3) p(e.getX(O + 0), e.getX(O + 1), e.getX(O + 2));
    }
    let b = new C(), v = new C(), E = new C(), A = new C();
    function P(D) {
      E.fromBufferAttribute(i, D), A.copy(E);
      let M = o[D];
      b.copy(M), b.sub(E.multiplyScalar(E.dot(M))).normalize(), v.crossVectors(A, M);
      let I = v.dot(l[D]) < 0 ? -1 : 1;
      a.setXYZW(D, b.x, b.y, b.z, I);
    }
    for (let D = 0, M = T.length; D < M; ++D) {
      let y = T[D], I = y.start, U = y.count;
      for (let O = I, G = I + U; O < G; O += 3) P(e.getX(O + 0)), P(e.getX(O + 1)), P(e.getX(O + 2));
    }
  }
  computeVertexNormals() {
    let e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0) n = new At(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else for (let f = 0, d = n.count; f < d; f++) n.setXYZ(f, 0, 0, 0);
      let i = new C(), r = new C(), a = new C(), o = new C(), l = new C(), c = new C(), h = new C(), u = new C();
      if (e) for (let f = 0, d = e.count; f < d; f += 3) {
        let g = e.getX(f + 0), _ = e.getX(f + 1), m = e.getX(f + 2);
        i.fromBufferAttribute(t, g), r.fromBufferAttribute(t, _), a.fromBufferAttribute(t, m), h.subVectors(a, r), u.subVectors(i, r), h.cross(u),
 o.fromBufferAttribute(n, g), l.fromBufferAttribute(n, _), c.fromBufferAttribute(n, m), o.add(h), l.add(h), c.add(h), n.setXYZ(g, o.x, o.y, o.z),
 n.setXYZ(_, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
      }
      else for (let f = 0, d = t.count; f < d; f += 3) i.fromBufferAttribute(t, f + 0), r.fromBufferAttribute(t, f + 1), a.fromBufferAttribute(t,
 f + 2), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), n.setXYZ(f + 0, h.x, h.y, h.z), n.setXYZ(f + 1, h.x, h.y, h.z), n.setXYZ(f + 2,
 h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++) Tt.fromBufferAttribute(e, t), Tt.normalize(), e.setXYZ(t, Tt.x, Tt.y, Tt.z);
  }
  toNonIndexed() {
    function e(o, l) {
      let c = o.array, h = o.itemSize, u = o.normalized, f = new c.constructor(l.length * h), d = 0, g = 0;
      for (let _ = 0, m = l.length; _ < m; _++) {
        o.isInterleavedBufferAttribute ? d = l[_] * o.data.stride + o.offset : d = l[_] * h;
        for (let p = 0; p < h; p++) f[g++] = c[d++];
      }
      return new At(f, h, u);
    }
    if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let t = new s10(), n = this.index.array, i = this.attributes;
    for (let o in i) {
      let l = i[o], c = e(l, n);
      t.setAttribute(o, c);
    }
    let r = this.morphAttributes;
    for (let o in r) {
      let l = [], c = r[o];
      for (let h = 0, u = c.length; h < u; h++) {
        let f = c[h], d = e(f, n);
        l.push(d);
      }
      t.morphAttributes[o] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    let a = this.groups;
    for (let o = 0, l = a.length; o < l; o++) {
      let c = a[o];
      t.addGroup(c.start, c.count, c.materialIndex);
    }
    return t;
  }
  toJSON() {
    let e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData),
 this.parameters !== void 0) {
      let l = this.parameters;
      for (let c in l) l[c] !== void 0 && (e[c] = l[c]);
      return e;
    }
    e.data = { attributes: {} };
    let t = this.index;
    t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
    let n = this.attributes;
    for (let l in n) {
      let c = n[l];
      e.data.attributes[l] = c.toJSON(e.data);
    }
    let i = {}, r = false;
    for (let l in this.morphAttributes) {
      let c = this.morphAttributes[l], h = [];
      for (let u = 0, f = c.length; u < f; u++) {
        let d = c[u];
        h.push(d.toJSON(e.data));
      }
      h.length > 0 && (i[l] = h, r = true);
    }
    r && (e.data.morphAttributes = i, e.data.morphTargetsRelative = this.morphTargetsRelative);
    let a = this.groups;
    a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
    let o = this.boundingSphere;
    return o !== null && (e.data.boundingSphere = o.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    let t = {};
    this.name = e.name;
    let n = e.index;
    n !== null && this.setIndex(n.clone());
    let i = e.attributes;
    for (let c in i) {
      let h = i[c];
      this.setAttribute(c, h.clone(t));
    }
    let r = e.morphAttributes;
    for (let c in r) {
      let h = [], u = r[c];
      for (let f = 0, d = u.length; f < d; f++) h.push(u[f].clone(t));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    let a = e.groups;
    for (let c = 0, h = a.length; c < h; c++) {
      let u = a[c];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    let o = e.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    let l = e.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count,
 this.userData = e.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, qc = new et(), ci = new qs(), Yr = new zn(), Yc = new C(), Zr = new C(), Jr = new C(), $r = new C(), wl = new C(), Kr = new C(), Zc = new C(),
 Qr = new C(), rt = class extends _t {
  constructor(e = new dt(), t = new ct()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0,
 this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({
}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      let i = t[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = i.length; r < a; r++) {
          let o = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    let n = this.geometry, i = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    t.fromBufferAttribute(i, e);
    let o = this.morphTargetInfluences;
    if (r && o) {
      Kr.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        let h = o[l], u = r[l];
        h !== 0 && (wl.fromBufferAttribute(u, e), a ? Kr.addScaledVector(wl, h) : Kr.addScaledVector(wl.sub(t), h));
      }
      t.add(Kr);
    }
    return t;
  }
  raycast(e, t) {
    let n = this.geometry, i = this.material, r = this.matrixWorld;
    i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Yr.copy(n.boundingSphere), Yr.applyMatrix4(r), ci.copy(e.ray).recast(e.near),
 !(Yr.containsPoint(ci.origin) === false && (ci.intersectSphere(Yr, Yc) === null || ci.origin.distanceToSquared(Yc) > (e.far - e.near) ** 2)) && (qc.copy(r).invert(),
 ci.copy(e.ray).applyMatrix4(qc), !(n.boundingBox !== null && ci.intersectsBox(n.boundingBox) === false) && this._computeIntersections(e, t,
 ci)));
  }
  _computeIntersections(e, t, n) {
    let i, r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal,
 f = r.groups, d = r.drawRange;
    if (o !== null) if (Array.isArray(a)) for (let g = 0, _ = f.length; g < _; g++) {
      let m = f[g], p = a[m.materialIndex], T = Math.max(m.start, d.start), b = Math.min(o.count, Math.min(m.start + m.count, d.start + d.count));
      for (let v = T, E = b; v < E; v += 3) {
        let A = o.getX(v), P = o.getX(v + 1), D = o.getX(v + 2);
        i = jr(this, p, e, n, c, h, u, A, P, D), i && (i.faceIndex = Math.floor(v / 3), i.face.materialIndex = m.materialIndex, t.push(i));
      }
    }
    else {
      let g = Math.max(0, d.start), _ = Math.min(o.count, d.start + d.count);
      for (let m = g, p = _; m < p; m += 3) {
        let T = o.getX(m), b = o.getX(m + 1), v = o.getX(m + 2);
        i = jr(this, a, e, n, c, h, u, T, b, v), i && (i.faceIndex = Math.floor(m / 3), t.push(i));
      }
    }
    else if (l !== void 0) if (Array.isArray(a)) for (let g = 0, _ = f.length; g < _; g++) {
      let m = f[g], p = a[m.materialIndex], T = Math.max(m.start, d.start), b = Math.min(l.count, Math.min(m.start + m.count, d.start + d.count));
      for (let v = T, E = b; v < E; v += 3) {
        let A = v, P = v + 1, D = v + 2;
        i = jr(this, p, e, n, c, h, u, A, P, D), i && (i.faceIndex = Math.floor(v / 3), i.face.materialIndex = m.materialIndex, t.push(i));
      }
    }
    else {
      let g = Math.max(0, d.start), _ = Math.min(l.count, d.start + d.count);
      for (let m = g, p = _; m < p; m += 3) {
        let T = m, b = m + 1, v = m + 2;
        i = jr(this, a, e, n, c, h, u, T, b, v), i && (i.faceIndex = Math.floor(m / 3), t.push(i));
      }
    }
  }
};
function sd(s30, e, t, n, i, r, a, o) {
  let l;
  if (e.side === Ct ? l = n.intersectTriangle(a, r, i, true, o) : l = n.intersectTriangle(i, r, a, e.side === Fn, o), l === null) return null;
  Qr.copy(o), Qr.applyMatrix4(s30.matrixWorld);
  let c = t.ray.origin.distanceTo(Qr);
  return c < t.near || c > t.far ? null : { distance: c, point: Qr.clone(), object: s30 };
}
function jr(s30, e, t, n, i, r, a, o, l, c) {
  s30.getVertexPosition(o, Zr), s30.getVertexPosition(l, Jr), s30.getVertexPosition(c, $r);
  let h = sd(s30, e, t, n, Zr, Jr, $r, Zc);
  if (h) {
    let u = new C();
    Ln.getBarycoord(Zc, Zr, Jr, $r, u), i && (h.uv = Ln.getInterpolatedAttribute(i, o, l, c, u, new Q())), r && (h.uv1 = Ln.getInterpolatedAttribute(r,
 o, l, c, u, new Q())), a && (h.normal = Ln.getInterpolatedAttribute(a, o, l, c, u, new C()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    let f = { a: o, b: l, c, normal: new C(), materialIndex: 0 };
    Ln.getNormal(Zr, Jr, $r, f.normal), h.face = f, h.barycoord = u;
  }
  return h;
}
var vt = class s11 extends dt {
  constructor(e = 1, t = 1, n = 1, i = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: n, widthSegments: i, heightSegments: r, depthSegments: a };
    let o = this;
    i = Math.floor(i), r = Math.floor(r), a = Math.floor(a);
    let l = [], c = [], h = [], u = [], f = 0, d = 0;
    g("z", "y", "x", -1, -1, n, t, e, a, r, 0), g("z", "y", "x", 1, -1, n, t, -e, a, r, 1), g("x", "z", "y", 1, 1, e, n, t, i, a, 2), g("x",
 "z", "y", 1, -1, e, n, -t, i, a, 3), g("x", "y", "z", 1, -1, e, t, n, i, r, 4), g("x", "y", "z", -1, -1, e, t, -n, i, r, 5), this.setIndex(l),
 this.setAttribute("position", new He(c, 3)), this.setAttribute("normal", new He(h, 3)), this.setAttribute("uv", new He(u, 2));
    function g(_, m, p, T, b, v, E, A, P, D, M) {
      let y = v / P, I = E / D, U = v / 2, O = E / 2, G = A / 2, q = P + 1, H = D + 1, ne = 0, W = 0, ue = new C();
      for (let _e = 0; _e < H; _e++) {
        let ye = _e * I - O;
        for (let ke = 0; ke < q; ke++) {
          let Je = ke * y - U;
          ue[_] = Je * T, ue[m] = ye * b, ue[p] = G, c.push(ue.x, ue.y, ue.z), ue[_] = 0, ue[m] = 0, ue[p] = A > 0 ? 1 : -1, h.push(ue.x, ue.y,
 ue.z), u.push(ke / P), u.push(1 - _e / D), ne += 1;
        }
      }
      for (let _e = 0; _e < D; _e++) for (let ye = 0; ye < P; ye++) {
        let ke = f + ye + q * _e, Je = f + ye + q * (_e + 1), nt = f + (ye + 1) + q * (_e + 1), $e = f + (ye + 1) + q * _e;
        l.push(ke, Je, $e), l.push(Je, nt, $e), W += 6;
      }
      o.addGroup(d, W, M), d += W, f += ne;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s11(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
};
function bi(s30) {
  let e = {};
  for (let t in s30) {
    e[t] = {};
    for (let n in s30[t]) {
      let i = s30[t][n];
      i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? i.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),
 e[t][n] = null) : e[t][n] = i.clone() : Array.isArray(i) ? e[t][n] = i.slice() : e[t][n] = i;
    }
  }
  return e;
}
function Pt(s30) {
  let e = {};
  for (let t = 0; t < s30.length; t++) {
    let n = bi(s30[t]);
    for (let i in n) e[i] = n[i];
  }
  return e;
}
function rd(s30) {
  let e = [];
  for (let t = 0; t < s30.length; t++) e.push(s30[t].clone());
  return e;
}
function oc(s30) {
  let e = s30.getRenderTarget();
  return e === null ? s30.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : Ze.workingColorSpace;
}
var mn = { clone: bi, merge: Pt }, ad = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, od = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, xt = class extends tn {
  constructor(e) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = ad,
 this.fragmentShader = od, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false,
 this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1,
 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = bi(e.uniforms), this.uniformsGroups = rd(e.uniformsGroups),
 this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog,
 this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (let i in this.uniforms) {
      let a = this.uniforms[i].value;
      a && a.isTexture ? t.uniforms[i] = { type: "t", value: a.toJSON(e).uuid } : a && a.isColor ? t.uniforms[i] = { type: "c", value: a.getHex() } : a && a.isVector2 ? t.uniforms[i] = {
 type: "v2", value: a.toArray() } : a && a.isVector3 ? t.uniforms[i] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? t.uniforms[i] = {
 type: "v4", value: a.toArray() } : a && a.isMatrix3 ? t.uniforms[i] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? t.uniforms[i] = {
 type: "m4", value: a.toArray() } : t.uniforms[i] = { value: a };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader,
 t.lights = this.lights, t.clipping = this.clipping;
    let n = {};
    for (let i in this.extensions) this.extensions[i] === true && (n[i] = true);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
}, $s = class extends _t {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new et(), this.projectionMatrix = new et(), this.projectionMatrixInverse = new et(),
 this.coordinateSystem = cn, this._reversedDepth = false;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse),
 this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(e, t) {
    super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, Jn = new C(), Jc = new Q(), $c = new Q(), Mt = class extends $s {
  constructor(e = 50, t = 1, n = 0.1, i = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = i, this.focus = 10,
 this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect,
 this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    let t = 0.5 * this.getFilmHeight() / e;
    this.fov = _a * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let e = Math.tan(sl * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return _a * 2 * Math.atan(Math.tan(sl * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, n) {
    Jn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(Jn.x, Jn.y).multiplyScalar(-e / Jn.z), Jn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
 n.set(Jn.x, Jn.y).multiplyScalar(-e / Jn.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, Jc, $c), t.subVectors($c, Jc);
  }
  setViewOffset(e, t, n, i, r, a) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
 this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r,
 this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = this.near, t = e * Math.tan(sl * 0.5 * this.fov) / this.zoom, n = 2 * t, i = this.aspect * n, r = -0.5 * i, a = this.view;
    if (this.view !== null && this.view.enabled) {
      let l = a.fullWidth, c = a.fullHeight;
      r += a.offsetX * i / l, t -= a.offsetY * n / c, i *= a.width / l, n *= a.height / c;
    }
    let o = this.filmOffset;
    o !== 0 && (r += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + i, t, t - n, e, this.far, this.coordinateSystem,
 this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus,
 t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset,
 t;
  }
}, zi = -90, ki = 1, Ma = class extends _t {
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let i = new Mt(zi, ki, e, t);
    i.layers = this.layers, this.add(i);
    let r = new Mt(zi, ki, e, t);
    r.layers = this.layers, this.add(r);
    let a = new Mt(zi, ki, e, t);
    a.layers = this.layers, this.add(a);
    let o = new Mt(zi, ki, e, t);
    o.layers = this.layers, this.add(o);
    let l = new Mt(zi, ki, e, t);
    l.layers = this.layers, this.add(l);
    let c = new Mt(zi, ki, e, t);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    let e = this.coordinateSystem, t = this.children.concat(), [n, i, r, a, o, l] = t;
    for (let c of t) this.remove(c);
    if (e === cn) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0,
 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === Hs) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0,
 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (let c of t) this.add(c), c.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: n, activeMipmapLevel: i } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    let [r, a, o, l, c, h] = this.children, u = e.getRenderTarget(), f = e.getActiveCubeFace(), d = e.getActiveMipmapLevel(), g = e.xr.enabled;
    e.xr.enabled = false;
    let _ = n.texture.generateMipmaps;
    n.texture.generateMipmaps = false, e.setRenderTarget(n, 0, i), e.render(t, r), e.setRenderTarget(n, 1, i), e.render(t, a), e.setRenderTarget(n,
 2, i), e.render(t, o), e.setRenderTarget(n, 3, i), e.render(t, l), e.setRenderTarget(n, 4, i), e.render(t, c), n.texture.generateMipmaps = _,
 e.setRenderTarget(n, 5, i), e.render(t, h), e.setRenderTarget(u, f, d), e.xr.enabled = g, n.texture.needsPMREMUpdate = true;
  }
}, Ks = class extends Ft {
  constructor(e = [], t = Mi, n, i, r, a, o, l, c, h) {
    super(e, t, n, i, r, a, o, l, c, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}, Sa = class extends wt {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = true;
    let n = { width: e, height: e, depth: 1 }, i = [n, n, n, n, n, n];
    this.texture = new Ks(i), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter,
 this.texture.magFilter = t.magFilter;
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
			` }, i = new vt(5, 5, 5), r = new xt({ name: "CubemapFromEquirect", uniforms: bi(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader,
 side: Ct, blending: un });
    r.uniforms.tEquirect.value = t;
    let a = new rt(i, r), o = t.minFilter;
    return t.minFilter === ei && (t.minFilter = hn), new Ma(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(),
 this;
  }
  clear(e, t = true, n = true, i = true) {
    let r = e.getRenderTarget();
    for (let a = 0; a < 6; a++) e.setRenderTarget(this, a), e.clear(t, n, i);
    e.setRenderTarget(r);
  }
}, Et = class extends _t {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}, ld = { type: "move" }, Ki = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Et(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {
}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Et(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false,
 this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new C(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new C()),
 this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Et(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false,
 this._grip.linearVelocity = new C(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new C()), this._grip;
  }
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e),
 this;
  }
  connect(e) {
    if (e && e.hand) {
      let t = this._hand;
      if (t) for (let n of e.hand.values()) this._getHandJoint(t, n);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false),
 this._hand !== null && (this._hand.visible = false), this;
  }
  update(e, t, n) {
    let i = null, r = null, a = null, o = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        a = true;
        for (let _ of e.hand.values()) {
          let m = t.getJointPose(_, n), p = this._getHandJoint(c, _);
          m !== null && (p.matrix.fromArray(m.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = true,
 p.jointRadius = m.radius), p.visible = m !== null;
        }
        let h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], f = h.position.distanceTo(u.position), d = 0.02, g = 5e-3;
        c.inputState.pinching && f > d + g ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: e.handedness,
 target: this })) : !c.inputState.pinching && f <= d - g && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness,
 target: this }));
      } else l !== null && e.gripSpace && (r = t.getPose(e.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position,
 l.rotation, l.scale), l.matrixWorldNeedsUpdate = true, r.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = false,
 r.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = false));
      o !== null && (i = t.getPose(e.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (o.matrix.fromArray(i.transform.matrix),
 o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = true, i.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(i.linearVelocity)) : o.hasLinearVelocity = false,
 i.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(i.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(ld)));
    }
    return o !== null && (o.visible = i !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      let n = new Et();
      n.matrixAutoUpdate = false, n.visible = false, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}, Qs = class s12 {
  constructor(e, t = 25e-5) {
    this.isFogExp2 = true, this.name = "", this.color = new Ae(e), this.density = t;
  }
  clone() {
    return new s12(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
};
var gi = class extends _t {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0,
 this.backgroundIntensity = 1, this.backgroundRotation = new Xt(), this.environmentIntensity = 1, this.environmentRotation = new Xt(), this.overrideMaterial = null,
 typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()),
 e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity,
 this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation),
 e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness),
 this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(),
 this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(),
 t;
  }
}, js = class {
  constructor(e, t) {
    this.isInterleavedBuffer = true, this.array = e, this.stride = t, this.count = e !== void 0 ? e.length / t : 0, this.usage = ga, this.updateRanges = [],
 this.version = 0, this.uuid = Un();
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
  }
  copyAt(e, t, n) {
    e *= this.stride, n *= t.stride;
    for (let i = 0, r = this.stride; i < r; i++) this.array[e + i] = t.array[n + i];
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  clone(e) {
    e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Un()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    let t = new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(t, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  toJSON(e) {
    return e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Un()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))),
 { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride };
  }
}, Ut = new C(), Qi = class s13 {
  constructor(e, t, n, i = false) {
    this.isInterleavedBufferAttribute = true, this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = i;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(e) {
    this.data.needsUpdate = e;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.data.count; t < n; t++) Ut.fromBufferAttribute(this, t), Ut.applyMatrix4(e), this.setXYZ(t, Ut.x, Ut.y, Ut.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++) Ut.fromBufferAttribute(this, t), Ut.applyNormalMatrix(e), this.setXYZ(t, Ut.x, Ut.y, Ut.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++) Ut.fromBufferAttribute(this, t), Ut.transformDirection(e), this.setXYZ(t, Ut.x, Ut.y, Ut.z);
    return this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.data.stride + this.offset + t];
    return this.normalized && (n = vn(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = st(n, this.array)), this.data.array[e * this.data.stride + this.offset + t] = n, this;
  }
  setX(e, t) {
    return this.normalized && (t = st(t, this.array)), this.data.array[e * this.data.stride + this.offset] = t, this;
  }
  setY(e, t) {
    return this.normalized && (t = st(t, this.array)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
  }
  setZ(e, t) {
    return this.normalized && (t = st(t, this.array)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
  }
  setW(e, t) {
    return this.normalized && (t = st(t, this.array)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
  }
  getX(e) {
    let t = this.data.array[e * this.data.stride + this.offset];
    return this.normalized && (t = vn(t, this.array)), t;
  }
  getY(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 1];
    return this.normalized && (t = vn(t, this.array)), t;
  }
  getZ(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 2];
    return this.normalized && (t = vn(t, this.array)), t;
  }
  getW(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 3];
    return this.normalized && (t = vn(t, this.array)), t;
  }
  setXY(e, t, n) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = st(t, this.array), n = st(n, this.array)), this.data.array[e + 0] = t,
 this.data.array[e + 1] = n, this;
  }
  setXYZ(e, t, n, i) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = st(t, this.array), n = st(n, this.array), i = st(i, this.array)),
 this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = i, this;
  }
  setXYZW(e, t, n, i, r) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = st(t, this.array), n = st(n, this.array), i = st(i, this.array), r = st(r,
 this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = i, this.data.array[e + 3] = r, this;
  }
  clone(e) {
    if (e === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      let t = [];
      for (let n = 0; n < this.count; n++) {
        let i = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[i + r]);
      }
      return new At(new this.array.constructor(t), this.itemSize, this.normalized);
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)),
 new s13(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(e) {
    if (e === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      let t = [];
      for (let n = 0; n < this.count; n++) {
        let i = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[i + r]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: t, normalized: this.normalized };
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)),
 { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
  }
}, ji = class extends tn {
  constructor(e) {
    super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new Ae(16777215), this.map = null, this.alphaMap = null,
 this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation,
 this.fog = e.fog, this;
  }
}, Vi, Ps = new C(), Gi = new C(), Hi = new C(), Wi = new Q(), Ds = new Q(), Jh = new et(), ea = new C(), Ls = new C(), ta = new C(), Kc = new Q(),
 El = new Q(), Qc = new Q(), er = class extends _t {
  constructor(e = new ji()) {
    if (super(), this.isSprite = true, this.type = "Sprite", Vi === void 0) {
      Vi = new dt();
      let t = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), n = new js(t, 5);
      Vi.setIndex([0, 1, 2, 0, 2, 3]), Vi.setAttribute("position", new Qi(n, 3, 0, false)), Vi.setAttribute("uv", new Qi(n, 2, 3, false));
    }
    this.geometry = Vi, this.material = e, this.center = new Q(0.5, 0.5), this.count = 1;
  }
  raycast(e, t) {
    e.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), Gi.setFromMatrixScale(this.matrixWorld),
 Jh.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), Hi.setFromMatrixPosition(this.modelViewMatrix),
 e.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && Gi.multiplyScalar(-Hi.z);
    let n = this.material.rotation, i, r;
    n !== 0 && (r = Math.cos(n), i = Math.sin(n));
    let a = this.center;
    na(ea.set(-0.5, -0.5, 0), Hi, a, Gi, i, r), na(Ls.set(0.5, -0.5, 0), Hi, a, Gi, i, r), na(ta.set(0.5, 0.5, 0), Hi, a, Gi, i, r), Kc.set(0,
 0), El.set(1, 0), Qc.set(1, 1);
    let o = e.ray.intersectTriangle(ea, Ls, ta, false, Ps);
    if (o === null && (na(Ls.set(-0.5, 0.5, 0), Hi, a, Gi, i, r), El.set(0, 1), o = e.ray.intersectTriangle(ea, ta, Ls, false, Ps), o === null)) return;
    let l = e.ray.origin.distanceTo(Ps);
    l < e.near || l > e.far || t.push({ distance: l, point: Ps.clone(), uv: Ln.getInterpolation(Ps, ea, Ls, ta, Kc, El, Qc, new Q()), face: null,
 object: this });
  }
  copy(e, t) {
    return super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this;
  }
};
function na(s30, e, t, n, i, r) {
  Wi.subVectors(s30, t).addScalar(0.5).multiply(n), i !== void 0 ? (Ds.x = r * Wi.x - i * Wi.y, Ds.y = i * Wi.x + r * Wi.y) : Ds.copy(Wi), s30.copy(e),
 s30.x += Ds.x, s30.y += Ds.y, s30.applyMatrix4(Jh);
}
var ba = class extends Ft {
  constructor(e = null, t = 1, n = 1, i, r, a, o, l, c = Ot, h = Ot, u, f) {
    super(null, a, o, l, c, h, i, r, u, f), this.isDataTexture = true, this.image = { data: e, width: t, height: n }, this.generateMipmaps = false,
 this.flipY = false, this.unpackAlignment = 1;
  }
};
var es = class extends At {
  constructor(e, t, n, i = 1) {
    super(e, t, n), this.isInstancedBufferAttribute = true, this.meshPerAttribute = i;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
  }
}, Xi = new et(), jc = new et(), ia = [], eh = new yn(), cd = new et(), Us = new rt(), Ns = new zn(), _i = class extends rt {
  constructor(e, t, n) {
    super(e, t), this.isInstancedMesh = true, this.instanceMatrix = new es(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null,
 this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let i = 0; i < n; i++) this.setMatrixAt(i, cd);
  }
  computeBoundingBox() {
    let e = this.geometry, t = this.count;
    this.boundingBox === null && (this.boundingBox = new yn()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < t; n++) this.getMatrixAt(n, Xi), eh.copy(e.boundingBox).applyMatrix4(Xi), this.boundingBox.union(eh);
  }
  computeBoundingSphere() {
    let e = this.geometry, t = this.count;
    this.boundingSphere === null && (this.boundingSphere = new zn()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < t; n++) this.getMatrixAt(n, Xi), Ns.copy(e.boundingSphere).applyMatrix4(Xi), this.boundingSphere.union(Ns);
  }
  copy(e, t) {
    return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), e.morphTexture !== null && (this.morphTexture = e.morphTexture.clone()),
 e.instanceColor !== null && (this.instanceColor = e.instanceColor.clone()), this.count = e.count, e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()),
 e.boundingSphere !== null && (this.boundingSphere = e.boundingSphere.clone()), this;
  }
  getColorAt(e, t) {
    t.fromArray(this.instanceColor.array, e * 3);
  }
  getMatrixAt(e, t) {
    t.fromArray(this.instanceMatrix.array, e * 16);
  }
  getMorphAt(e, t) {
    let n = t.morphTargetInfluences, i = this.morphTexture.source.data.data, r = n.length + 1, a = e * r + 1;
    for (let o = 0; o < n.length; o++) n[o] = i[a + o];
  }
  raycast(e, t) {
    let n = this.matrixWorld, i = this.count;
    if (Us.geometry = this.geometry, Us.material = this.material, Us.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(),
 Ns.copy(this.boundingSphere), Ns.applyMatrix4(n), e.ray.intersectsSphere(Ns) !== false)) for (let r = 0; r < i; r++) {
      this.getMatrixAt(r, Xi), jc.multiplyMatrices(n, Xi), Us.matrixWorld = jc, Us.raycast(e, ia);
      for (let a = 0, o = ia.length; a < o; a++) {
        let l = ia[a];
        l.instanceId = r, l.object = this, t.push(l);
      }
      ia.length = 0;
    }
  }
  setColorAt(e, t) {
    this.instanceColor === null && (this.instanceColor = new es(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array,
 e * 3);
  }
  setMatrixAt(e, t) {
    t.toArray(this.instanceMatrix.array, e * 16);
  }
  setMorphAt(e, t) {
    let n = t.morphTargetInfluences, i = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new ba(new Float32Array(i * this.count), i, this.count, fo, pn));
    let r = this.morphTexture.source.data.data, a = 0;
    for (let c = 0; c < n.length; c++) a += n[c];
    let o = this.geometry.morphTargetsRelative ? 1 : 1 - a, l = i * e;
    r[l] = o, r.set(n, l + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}, Al = new C(), hd = new C(), ud = new Ve(), en = class {
  constructor(e = new C(1, 0, 0), t = 0) {
    this.isPlane = true, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, n, i) {
    return this.normal.set(e, t, n), this.constant = i, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, n) {
    let i = Al.subVectors(n, t).cross(hd.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(i, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    let e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t) {
    let n = e.delta(Al), i = this.normal.dot(n);
    if (i === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    let r = -(e.start.dot(this.normal) + this.constant) / i;
    return r < 0 || r > 1 ? null : t.copy(e.start).addScaledVector(n, r);
  }
  intersectsLine(e) {
    let t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
    return t < 0 && n > 0 || n < 0 && t > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    let n = t || ud.getNormalMatrix(e), i = this.coplanarPoint(Al).applyMatrix4(e), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -i.dot(r), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, hi = new zn(), dd = new Q(0.5, 0.5), sa = new C(), ts = class {
  constructor(e = new en(), t = new en(), n = new en(), i = new en(), r = new en(), a = new en()) {
    this.planes = [e, t, n, i, r, a];
  }
  set(e, t, n, i, r, a) {
    let o = this.planes;
    return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(i), o[4].copy(r), o[5].copy(a), this;
  }
  copy(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
    return this;
  }
  setFromProjectionMatrix(e, t = cn, n = false) {
    let i = this.planes, r = e.elements, a = r[0], o = r[1], l = r[2], c = r[3], h = r[4], u = r[5], f = r[6], d = r[7], g = r[8], _ = r[9],
 m = r[10], p = r[11], T = r[12], b = r[13], v = r[14], E = r[15];
    if (i[0].setComponents(c - a, d - h, p - g, E - T).normalize(), i[1].setComponents(c + a, d + h, p + g, E + T).normalize(), i[2].setComponents(c + o,
 d + u, p + _, E + b).normalize(), i[3].setComponents(c - o, d - u, p - _, E - b).normalize(), n) i[4].setComponents(l, f, m, v).normalize(),
 i[5].setComponents(c - l, d - f, p - m, E - v).normalize();
    else if (i[4].setComponents(c - l, d - f, p - m, E - v).normalize(), t === cn) i[5].setComponents(c + l, d + f, p + m, E + v).normalize();
    else if (t === Hs) i[5].setComponents(l, f, m, v).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      let t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(hi);
  }
  intersectsSprite(e) {
    hi.center.set(0, 0, 0);
    let t = dd.distanceTo(e.center);
    return hi.radius = 0.7071067811865476 + t, hi.applyMatrix4(e.matrixWorld), this.intersectsSphere(hi);
  }
  intersectsSphere(e) {
    let t = this.planes, n = e.center, i = -e.radius;
    for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(n) < i) return false;
    return true;
  }
  intersectsBox(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) {
      let i = t[n];
      if (sa.x = i.normal.x > 0 ? e.max.x : e.min.x, sa.y = i.normal.y > 0 ? e.max.y : e.min.y, sa.z = i.normal.z > 0 ? e.max.z : e.min.z, i.distanceToPoint(sa) < 0) return false;
    }
    return true;
  }
  containsPoint(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var ns = class extends tn {
  constructor(e) {
    super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new Ae(16777215), this.map = null, this.linewidth = 1,
 this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin,
 this.fog = e.fog, this;
  }
}, Ta = new C(), wa = new C(), th = new et(), Fs = new qs(), ra = new zn(), Cl = new C(), nh = new C(), Ea = class extends _t {
  constructor(e = new dt(), t = new ns()) {
    super(), this.isLine = true, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0,
 this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  computeLineDistances() {
    let e = this.geometry;
    if (e.index === null) {
      let t = e.attributes.position, n = [0];
      for (let i = 1, r = t.count; i < r; i++) Ta.fromBufferAttribute(t, i - 1), wa.fromBufferAttribute(t, i), n[i] = n[i - 1], n[i] += Ta.distanceTo(wa);
      e.setAttribute("lineDistance", new He(n, 1));
    } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(e, t) {
    let n = this.geometry, i = this.matrixWorld, r = e.params.Line.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), ra.copy(n.boundingSphere), ra.applyMatrix4(i), ra.radius += r, e.ray.intersectsSphere(ra) === false) return;
    th.copy(i).invert(), Fs.copy(e.ray).applyMatrix4(th);
    let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = this.isLineSegments ? 2 : 1, h = n.index, f = n.attributes.position;
    if (h !== null) {
      let d = Math.max(0, a.start), g = Math.min(h.count, a.start + a.count);
      for (let _ = d, m = g - 1; _ < m; _ += c) {
        let p = h.getX(_), T = h.getX(_ + 1), b = aa(this, e, Fs, l, p, T, _);
        b && t.push(b);
      }
      if (this.isLineLoop) {
        let _ = h.getX(g - 1), m = h.getX(d), p = aa(this, e, Fs, l, _, m, g - 1);
        p && t.push(p);
      }
    } else {
      let d = Math.max(0, a.start), g = Math.min(f.count, a.start + a.count);
      for (let _ = d, m = g - 1; _ < m; _ += c) {
        let p = aa(this, e, Fs, l, _, _ + 1, _);
        p && t.push(p);
      }
      if (this.isLineLoop) {
        let _ = aa(this, e, Fs, l, g - 1, d, g - 1);
        _ && t.push(_);
      }
    }
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      let i = t[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = i.length; r < a; r++) {
          let o = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
};
function aa(s30, e, t, n, i, r, a) {
  let o = s30.geometry.attributes.position;
  if (Ta.fromBufferAttribute(o, i), wa.fromBufferAttribute(o, r), t.distanceSqToSegment(Ta, wa, Cl, nh) > n) return;
  Cl.applyMatrix4(s30.matrixWorld);
  let c = e.ray.origin.distanceTo(Cl);
  if (!(c < e.near || c > e.far)) return { distance: c, point: nh.clone().applyMatrix4(s30.matrixWorld), index: a, face: null, faceIndex: null,
 barycoord: null, object: s30 };
}
var ih = new C(), sh = new C(), tr = class extends Ea {
  constructor(e, t) {
    super(e, t), this.isLineSegments = true, this.type = "LineSegments";
  }
  computeLineDistances() {
    let e = this.geometry;
    if (e.index === null) {
      let t = e.attributes.position, n = [];
      for (let i = 0, r = t.count; i < r; i += 2) ih.fromBufferAttribute(t, i), sh.fromBufferAttribute(t, i + 1), n[i] = i === 0 ? 0 : n[i - 1],
 n[i + 1] = n[i] + ih.distanceTo(sh);
      e.setAttribute("lineDistance", new He(n, 1));
    } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
};
var nr = class extends Ft {
  constructor(e, t, n, i, r, a, o, l, c) {
    super(e, t, n, i, r, a, o, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
  }
}, ir = class extends Ft {
  constructor(e, t, n = ti, i, r, a, o = Ot, l = Ot, c, h = Zi, u = 1) {
    if (h !== Zi && h !== ms) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    let f = { width: e, height: t, depth: u };
    super(f, i, r, a, o, l, h, n, c), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new $i(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}, sr = class extends Ft {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = true;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}, is = class s14 extends dt {
  constructor(e = 1, t = 1, n = 4, i = 8, r = 1) {
    super(), this.type = "CapsuleGeometry", this.parameters = { radius: e, height: t, capSegments: n, radialSegments: i, heightSegments: r },
 t = Math.max(0, t), n = Math.max(1, Math.floor(n)), i = Math.max(3, Math.floor(i)), r = Math.max(1, Math.floor(r));
    let a = [], o = [], l = [], c = [], h = t / 2, u = Math.PI / 2 * e, f = t, d = 2 * u + f, g = n * 2 + r, _ = i + 1, m = new C(), p = new C();
    for (let T = 0; T <= g; T++) {
      let b = 0, v = 0, E = 0, A = 0;
      if (T <= n) {
        let M = T / n, y = M * Math.PI / 2;
        v = -h - e * Math.cos(y), E = e * Math.sin(y), A = -e * Math.cos(y), b = M * u;
      } else if (T <= n + r) {
        let M = (T - n) / r;
        v = -h + M * t, E = e, A = 0, b = u + M * f;
      } else {
        let M = (T - n - r) / n, y = M * Math.PI / 2;
        v = h + e * Math.sin(y), E = e * Math.cos(y), A = e * Math.sin(y), b = u + f + M * u;
      }
      let P = Math.max(0, Math.min(1, b / d)), D = 0;
      T === 0 ? D = 0.5 / i : T === g && (D = -0.5 / i);
      for (let M = 0; M <= i; M++) {
        let y = M / i, I = y * Math.PI * 2, U = Math.sin(I), O = Math.cos(I);
        p.x = -E * O, p.y = v, p.z = E * U, o.push(p.x, p.y, p.z), m.set(-E * O, A, E * U), m.normalize(), l.push(m.x, m.y, m.z), c.push(y + D,
 P);
      }
      if (T > 0) {
        let M = (T - 1) * _;
        for (let y = 0; y < i; y++) {
          let I = M + y, U = M + y + 1, O = T * _ + y, G = T * _ + y + 1;
          a.push(I, U, O), a.push(U, G, O);
        }
      }
    }
    this.setIndex(a), this.setAttribute("position", new He(o, 3)), this.setAttribute("normal", new He(l, 3)), this.setAttribute("uv", new He(c,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s14(e.radius, e.height, e.capSegments, e.radialSegments, e.heightSegments);
  }
}, ss = class s15 extends dt {
  constructor(e = 1, t = 32, n = 0, i = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = { radius: e, segments: t, thetaStart: n, thetaLength: i }, t = Math.max(3, t);
    let r = [], a = [], o = [], l = [], c = new C(), h = new Q();
    a.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5);
    for (let u = 0, f = 3; u <= t; u++, f += 3) {
      let d = n + u / t * i;
      c.x = e * Math.cos(d), c.y = e * Math.sin(d), a.push(c.x, c.y, c.z), o.push(0, 0, 1), h.x = (a[f] / e + 1) / 2, h.y = (a[f + 1] / e + 1) / 2,
 l.push(h.x, h.y);
    }
    for (let u = 1; u <= t; u++) r.push(u, u + 1, 0);
    this.setIndex(r), this.setAttribute("position", new He(a, 3)), this.setAttribute("normal", new He(o, 3)), this.setAttribute("uv", new He(l,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s15(e.radius, e.segments, e.thetaStart, e.thetaLength);
  }
}, Mn = class s16 extends dt {
  constructor(e = 1, t = 1, n = 1, i = 32, r = 1, a = false, o = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: e, radiusBottom: t, height: n, radialSegments: i, heightSegments: r,
 openEnded: a, thetaStart: o, thetaLength: l };
    let c = this;
    i = Math.floor(i), r = Math.floor(r);
    let h = [], u = [], f = [], d = [], g = 0, _ = [], m = n / 2, p = 0;
    T(), a === false && (e > 0 && b(true), t > 0 && b(false)), this.setIndex(h), this.setAttribute("position", new He(u, 3)), this.setAttribute("normal",
 new He(f, 3)), this.setAttribute("uv", new He(d, 2));
    function T() {
      let v = new C(), E = new C(), A = 0, P = (t - e) / n;
      for (let D = 0; D <= r; D++) {
        let M = [], y = D / r, I = y * (t - e) + e;
        for (let U = 0; U <= i; U++) {
          let O = U / i, G = O * l + o, q = Math.sin(G), H = Math.cos(G);
          E.x = I * q, E.y = -y * n + m, E.z = I * H, u.push(E.x, E.y, E.z), v.set(q, P, H).normalize(), f.push(v.x, v.y, v.z), d.push(O, 1 - y),
 M.push(g++);
        }
        _.push(M);
      }
      for (let D = 0; D < i; D++) for (let M = 0; M < r; M++) {
        let y = _[M][D], I = _[M + 1][D], U = _[M + 1][D + 1], O = _[M][D + 1];
        (e > 0 || M !== 0) && (h.push(y, I, O), A += 3), (t > 0 || M !== r - 1) && (h.push(I, U, O), A += 3);
      }
      c.addGroup(p, A, 0), p += A;
    }
    function b(v) {
      let E = g, A = new Q(), P = new C(), D = 0, M = v === true ? e : t, y = v === true ? 1 : -1;
      for (let U = 1; U <= i; U++) u.push(0, m * y, 0), f.push(0, y, 0), d.push(0.5, 0.5), g++;
      let I = g;
      for (let U = 0; U <= i; U++) {
        let G = U / i * l + o, q = Math.cos(G), H = Math.sin(G);
        P.x = M * H, P.y = m * y, P.z = M * q, u.push(P.x, P.y, P.z), f.push(0, y, 0), A.x = q * 0.5 + 0.5, A.y = H * 0.5 * y + 0.5, d.push(A.x,
 A.y), g++;
      }
      for (let U = 0; U < i; U++) {
        let O = E + U, G = I + U;
        v === true ? h.push(G, G + 1, O) : h.push(G + 1, G, O), D += 3;
      }
      c.addGroup(p, D, v === true ? 1 : 2), p += D;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s16(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}, rs = class s17 extends Mn {
  constructor(e = 1, t = 1, n = 32, i = 1, r = false, a = 0, o = Math.PI * 2) {
    super(0, e, t, n, i, r, a, o), this.type = "ConeGeometry", this.parameters = { radius: e, height: t, radialSegments: n, heightSegments: i,
 openEnded: r, thetaStart: a, thetaLength: o };
  }
  static fromJSON(e) {
    return new s17(e.radius, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}, Aa = class s18 extends dt {
  constructor(e = [], t = [], n = 1, i = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: e, indices: t, radius: n, detail: i };
    let r = [], a = [];
    o(i), c(n), h(), this.setAttribute("position", new He(r, 3)), this.setAttribute("normal", new He(r.slice(), 3)), this.setAttribute("uv",
 new He(a, 2)), i === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(T) {
      let b = new C(), v = new C(), E = new C();
      for (let A = 0; A < t.length; A += 3) d(t[A + 0], b), d(t[A + 1], v), d(t[A + 2], E), l(b, v, E, T);
    }
    function l(T, b, v, E) {
      let A = E + 1, P = [];
      for (let D = 0; D <= A; D++) {
        P[D] = [];
        let M = T.clone().lerp(v, D / A), y = b.clone().lerp(v, D / A), I = A - D;
        for (let U = 0; U <= I; U++) U === 0 && D === A ? P[D][U] = M : P[D][U] = M.clone().lerp(y, U / I);
      }
      for (let D = 0; D < A; D++) for (let M = 0; M < 2 * (A - D) - 1; M++) {
        let y = Math.floor(M / 2);
        M % 2 === 0 ? (f(P[D][y + 1]), f(P[D + 1][y]), f(P[D][y])) : (f(P[D][y + 1]), f(P[D + 1][y + 1]), f(P[D + 1][y]));
      }
    }
    function c(T) {
      let b = new C();
      for (let v = 0; v < r.length; v += 3) b.x = r[v + 0], b.y = r[v + 1], b.z = r[v + 2], b.normalize().multiplyScalar(T), r[v + 0] = b.x,
 r[v + 1] = b.y, r[v + 2] = b.z;
    }
    function h() {
      let T = new C();
      for (let b = 0; b < r.length; b += 3) {
        T.x = r[b + 0], T.y = r[b + 1], T.z = r[b + 2];
        let v = m(T) / 2 / Math.PI + 0.5, E = p(T) / Math.PI + 0.5;
        a.push(v, 1 - E);
      }
      g(), u();
    }
    function u() {
      for (let T = 0; T < a.length; T += 6) {
        let b = a[T + 0], v = a[T + 2], E = a[T + 4], A = Math.max(b, v, E), P = Math.min(b, v, E);
        A > 0.9 && P < 0.1 && (b < 0.2 && (a[T + 0] += 1), v < 0.2 && (a[T + 2] += 1), E < 0.2 && (a[T + 4] += 1));
      }
    }
    function f(T) {
      r.push(T.x, T.y, T.z);
    }
    function d(T, b) {
      let v = T * 3;
      b.x = e[v + 0], b.y = e[v + 1], b.z = e[v + 2];
    }
    function g() {
      let T = new C(), b = new C(), v = new C(), E = new C(), A = new Q(), P = new Q(), D = new Q();
      for (let M = 0, y = 0; M < r.length; M += 9, y += 6) {
        T.set(r[M + 0], r[M + 1], r[M + 2]), b.set(r[M + 3], r[M + 4], r[M + 5]), v.set(r[M + 6], r[M + 7], r[M + 8]), A.set(a[y + 0], a[y + 1]),
 P.set(a[y + 2], a[y + 3]), D.set(a[y + 4], a[y + 5]), E.copy(T).add(b).add(v).divideScalar(3);
        let I = m(E);
        _(A, y + 0, T, I), _(P, y + 2, b, I), _(D, y + 4, v, I);
      }
    }
    function _(T, b, v, E) {
      E < 0 && T.x === 1 && (a[b] = T.x - 1), v.x === 0 && v.z === 0 && (a[b] = E / 2 / Math.PI + 0.5);
    }
    function m(T) {
      return Math.atan2(T.z, -T.x);
    }
    function p(T) {
      return Math.atan2(-T.y, Math.sqrt(T.x * T.x + T.z * T.z));
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s18(e.vertices, e.indices, e.radius, e.details);
  }
};
var qt = class {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = false, this.cacheArcLengths = null;
  }
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.");
  }
  getPointAt(e, t) {
    let n = this.getUtoTmapping(e);
    return this.getPoint(n, t);
  }
  getPoints(e = 5) {
    let t = [];
    for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
    return t;
  }
  getSpacedPoints(e = 5) {
    let t = [];
    for (let n = 0; n <= e; n++) t.push(this.getPointAt(n / e));
    return t;
  }
  getLength() {
    let e = this.getLengths();
    return e[e.length - 1];
  }
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = false;
    let t = [], n, i = this.getPoint(0), r = 0;
    t.push(0);
    for (let a = 1; a <= e; a++) n = this.getPoint(a / e), r += n.distanceTo(i), t.push(r), i = n;
    return this.cacheArcLengths = t, t;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(e, t = null) {
    let n = this.getLengths(), i = 0, r = n.length, a;
    t ? a = t : a = e * n[r - 1];
    let o = 0, l = r - 1, c;
    for (; o <= l; ) if (i = Math.floor(o + (l - o) / 2), c = n[i] - a, c < 0) o = i + 1;
    else if (c > 0) l = i - 1;
    else {
      l = i;
      break;
    }
    if (i = l, n[i] === a) return i / (r - 1);
    let h = n[i], f = n[i + 1] - h, d = (a - h) / f;
    return (i + d) / (r - 1);
  }
  getTangent(e, t) {
    let i = e - 1e-4, r = e + 1e-4;
    i < 0 && (i = 0), r > 1 && (r = 1);
    let a = this.getPoint(i), o = this.getPoint(r), l = t || (a.isVector2 ? new Q() : new C());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(e, t) {
    let n = this.getUtoTmapping(e);
    return this.getTangent(n, t);
  }
  computeFrenetFrames(e, t = false) {
    let n = new C(), i = [], r = [], a = [], o = new C(), l = new et();
    for (let d = 0; d <= e; d++) {
      let g = d / e;
      i[d] = this.getTangentAt(g, new C());
    }
    r[0] = new C(), a[0] = new C();
    let c = Number.MAX_VALUE, h = Math.abs(i[0].x), u = Math.abs(i[0].y), f = Math.abs(i[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), f <= c && n.set(0, 0, 1), o.crossVectors(i[0], n).normalize(), r[0].crossVectors(i[0],
 o), a[0].crossVectors(i[0], r[0]);
    for (let d = 1; d <= e; d++) {
      if (r[d] = r[d - 1].clone(), a[d] = a[d - 1].clone(), o.crossVectors(i[d - 1], i[d]), o.length() > Number.EPSILON) {
        o.normalize();
        let g = Math.acos(Xe(i[d - 1].dot(i[d]), -1, 1));
        r[d].applyMatrix4(l.makeRotationAxis(o, g));
      }
      a[d].crossVectors(i[d], r[d]);
    }
    if (t === true) {
      let d = Math.acos(Xe(r[0].dot(r[e]), -1, 1));
      d /= e, i[0].dot(o.crossVectors(r[0], r[e])) > 0 && (d = -d);
      for (let g = 1; g <= e; g++) r[g].applyMatrix4(l.makeRotationAxis(i[g], d * g)), a[g].crossVectors(i[g], r[g]);
    }
    return { tangents: i, normals: r, binormals: a };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
  toJSON() {
    let e = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
    return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
  }
  fromJSON(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
}, as = class extends qt {
  constructor(e = 0, t = 0, n = 1, i = 1, r = 0, a = Math.PI * 2, o = false, l = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = i, this.aStartAngle = r,
 this.aEndAngle = a, this.aClockwise = o, this.aRotation = l;
  }
  getPoint(e, t = new Q()) {
    let n = t, i = Math.PI * 2, r = this.aEndAngle - this.aStartAngle, a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += i;
    for (; r > i; ) r -= i;
    r < Number.EPSILON && (a ? r = 0 : r = i), this.aClockwise === true && !a && (r === i ? r = -i : r = r - i);
    let o = this.aStartAngle + e * r, l = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      let h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), f = l - this.aX, d = c - this.aY;
      l = f * h - d * u + this.aX, c = f * u + d * h + this.aY;
    }
    return n.set(l, c);
  }
  copy(e) {
    return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle,
 this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle,
 e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle,
 this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
}, Ca = class extends as {
  constructor(e, t, n, i, r, a) {
    super(e, t, n, n, i, r, a), this.isArcCurve = true, this.type = "ArcCurve";
  }
};
function lc() {
  let s30 = 0, e = 0, t = 0, n = 0;
  function i(r, a, o, l) {
    s30 = r, e = o, t = -3 * r + 3 * a - 2 * o - l, n = 2 * r - 2 * a + o + l;
  }
  return { initCatmullRom: function(r, a, o, l, c) {
    i(a, o, c * (o - r), c * (l - a));
  }, initNonuniformCatmullRom: function(r, a, o, l, c, h, u) {
    let f = (a - r) / c - (o - r) / (c + h) + (o - a) / h, d = (o - a) / h - (l - a) / (h + u) + (l - o) / u;
    f *= h, d *= h, i(a, o, f, d);
  }, calc: function(r) {
    let a = r * r, o = a * r;
    return s30 + e * r + t * a + n * o;
  } };
}
var oa = new C(), Rl = new lc(), Il = new lc(), Pl = new lc(), Ra = class extends qt {
  constructor(e = [], t = false, n = "centripetal", i = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = i;
  }
  getPoint(e, t = new C()) {
    let n = t, i = this.points, r = i.length, a = (r - (this.closed ? 0 : 1)) * e, o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, h;
    this.closed || o > 0 ? c = i[(o - 1) % r] : (oa.subVectors(i[0], i[1]).add(i[0]), c = oa);
    let u = i[o % r], f = i[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = i[(o + 2) % r] : (oa.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), h = oa), this.curveType === "centripetal" || this.curveType === "chordal") {

      let d = this.curveType === "chordal" ? 0.5 : 0.25, g = Math.pow(c.distanceToSquared(u), d), _ = Math.pow(u.distanceToSquared(f), d), m = Math.pow(f.distanceToSquared(h),
 d);
      _ < 1e-4 && (_ = 1), g < 1e-4 && (g = _), m < 1e-4 && (m = _), Rl.initNonuniformCatmullRom(c.x, u.x, f.x, h.x, g, _, m), Il.initNonuniformCatmullRom(c.y,
 u.y, f.y, h.y, g, _, m), Pl.initNonuniformCatmullRom(c.z, u.z, f.z, h.z, g, _, m);
    } else this.curveType === "catmullrom" && (Rl.initCatmullRom(c.x, u.x, f.x, h.x, this.tension), Il.initCatmullRom(c.y, u.y, f.y, h.y, this.tension),
 Pl.initCatmullRom(c.z, u.z, f.z, h.z, this.tension));
    return n.set(Rl.calc(l), Il.calc(l), Pl.calc(l)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let i = e.points[t];
      this.points.push(i.clone());
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
  toJSON() {
    let e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      let i = this.points[t];
      e.points.push(i.toArray());
    }
    return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let i = e.points[t];
      this.points.push(new C().fromArray(i));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
};
function rh(s30, e, t, n, i) {
  let r = (n - e) * 0.5, a = (i - t) * 0.5, o = s30 * s30, l = s30 * o;
  return (2 * t - 2 * n + r + a) * l + (-3 * t + 3 * n - 2 * r - a) * o + r * s30 + t;
}
function fd(s30, e) {
  let t = 1 - s30;
  return t * t * e;
}
function pd(s30, e) {
  return 2 * (1 - s30) * s30 * e;
}
function md(s30, e) {
  return s30 * s30 * e;
}
function zs(s30, e, t, n) {
  return fd(s30, e) + pd(s30, t) + md(s30, n);
}
function gd(s30, e) {
  let t = 1 - s30;
  return t * t * t * e;
}
function _d(s30, e) {
  let t = 1 - s30;
  return 3 * t * t * s30 * e;
}
function xd(s30, e) {
  return 3 * (1 - s30) * s30 * s30 * e;
}
function vd(s30, e) {
  return s30 * s30 * s30 * e;
}
function ks(s30, e, t, n, i) {
  return gd(s30, e) + _d(s30, t) + xd(s30, n) + vd(s30, i);
}
var rr = class extends qt {
  constructor(e = new Q(), t = new Q(), n = new Q(), i = new Q()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = i;
  }
  getPoint(e, t = new Q()) {
    let n = t, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(ks(e, i.x, r.x, a.x, o.x), ks(e, i.y, r.y, a.y, o.y)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}, Ia = class extends qt {
  constructor(e = new C(), t = new C(), n = new C(), i = new C()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = i;
  }
  getPoint(e, t = new C()) {
    let n = t, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(ks(e, i.x, r.x, a.x, o.x), ks(e, i.y, r.y, a.y, o.y), ks(e, i.z, r.z, a.z, o.z)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}, ar = class extends qt {
  constructor(e = new Q(), t = new Q()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new Q()) {
    let n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new Q()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}, Pa = class extends qt {
  constructor(e = new C(), t = new C()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new C()) {
    let n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new C()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}, or = class extends qt {
  constructor(e = new Q(), t = new Q(), n = new Q()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new Q()) {
    let n = t, i = this.v0, r = this.v1, a = this.v2;
    return n.set(zs(e, i.x, r.x, a.x), zs(e, i.y, r.y, a.y)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}, Da = class extends qt {
  constructor(e = new C(), t = new C(), n = new C()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new C()) {
    let n = t, i = this.v0, r = this.v1, a = this.v2;
    return n.set(zs(e, i.x, r.x, a.x), zs(e, i.y, r.y, a.y), zs(e, i.z, r.z, a.z)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}, lr = class extends qt {
  constructor(e = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = e;
  }
  getPoint(e, t = new Q()) {
    let n = t, i = this.points, r = (i.length - 1) * e, a = Math.floor(r), o = r - a, l = i[a === 0 ? a : a - 1], c = i[a], h = i[a > i.length - 2 ? i.length - 1 : a + 1],
 u = i[a > i.length - 3 ? i.length - 1 : a + 2];
    return n.set(rh(o, l.x, c.x, h.x, u.x), rh(o, l.y, c.y, h.y, u.y)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let i = e.points[t];
      this.points.push(i.clone());
    }
    return this;
  }
  toJSON() {
    let e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      let i = this.points[t];
      e.points.push(i.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let i = e.points[t];
      this.points.push(new Q().fromArray(i));
    }
    return this;
  }
}, Ol = Object.freeze({ __proto__: null, ArcCurve: Ca, CatmullRomCurve3: Ra, CubicBezierCurve: rr, CubicBezierCurve3: Ia, EllipseCurve: as, LineCurve: ar,
 LineCurve3: Pa, QuadraticBezierCurve: or, QuadraticBezierCurve3: Da, SplineCurve: lr }), La = class extends qt {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = false;
  }
  add(e) {
    this.curves.push(e);
  }
  closePath() {
    let e = this.curves[0].getPoint(0), t = this.curves[this.curves.length - 1].getPoint(1);
    if (!e.equals(t)) {
      let n = e.isVector2 === true ? "LineCurve" : "LineCurve3";
      this.curves.push(new Ol[n](t, e));
    }
    return this;
  }
  getPoint(e, t) {
    let n = e * this.getLength(), i = this.getCurveLengths(), r = 0;
    for (; r < i.length; ) {
      if (i[r] >= n) {
        let a = i[r] - n, o = this.curves[r], l = o.getLength(), c = l === 0 ? 0 : 1 - a / l;
        return o.getPointAt(c, t);
      }
      r++;
    }
    return null;
  }
  getLength() {
    let e = this.getCurveLengths();
    return e[e.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
    let e = [], t = 0;
    for (let n = 0, i = this.curves.length; n < i; n++) t += this.curves[n].getLength(), e.push(t);
    return this.cacheLengths = e, e;
  }
  getSpacedPoints(e = 40) {
    let t = [];
    for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
    return this.autoClose && t.push(t[0]), t;
  }
  getPoints(e = 12) {
    let t = [], n;
    for (let i = 0, r = this.curves; i < r.length; i++) {
      let a = r[i], o = a.isEllipseCurve ? e * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? e * a.points.length : e, l = a.getPoints(o);
      for (let c = 0; c < l.length; c++) {
        let h = l[c];
        n && n.equals(h) || (t.push(h), n = h);
      }
    }
    return this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t;
  }
  copy(e) {
    super.copy(e), this.curves = [];
    for (let t = 0, n = e.curves.length; t < n; t++) {
      let i = e.curves[t];
      this.curves.push(i.clone());
    }
    return this.autoClose = e.autoClose, this;
  }
  toJSON() {
    let e = super.toJSON();
    e.autoClose = this.autoClose, e.curves = [];
    for (let t = 0, n = this.curves.length; t < n; t++) {
      let i = this.curves[t];
      e.curves.push(i.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
    for (let t = 0, n = e.curves.length; t < n; t++) {
      let i = e.curves[t];
      this.curves.push(new Ol[i.type]().fromJSON(i));
    }
    return this;
  }
}, cr = class extends La {
  constructor(e) {
    super(), this.type = "Path", this.currentPoint = new Q(), e && this.setFromPoints(e);
  }
  setFromPoints(e) {
    this.moveTo(e[0].x, e[0].y);
    for (let t = 1, n = e.length; t < n; t++) this.lineTo(e[t].x, e[t].y);
    return this;
  }
  moveTo(e, t) {
    return this.currentPoint.set(e, t), this;
  }
  lineTo(e, t) {
    let n = new ar(this.currentPoint.clone(), new Q(e, t));
    return this.curves.push(n), this.currentPoint.set(e, t), this;
  }
  quadraticCurveTo(e, t, n, i) {
    let r = new or(this.currentPoint.clone(), new Q(e, t), new Q(n, i));
    return this.curves.push(r), this.currentPoint.set(n, i), this;
  }
  bezierCurveTo(e, t, n, i, r, a) {
    let o = new rr(this.currentPoint.clone(), new Q(e, t), new Q(n, i), new Q(r, a));
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(e) {
    let t = [this.currentPoint.clone()].concat(e), n = new lr(t);
    return this.curves.push(n), this.currentPoint.copy(e[e.length - 1]), this;
  }
  arc(e, t, n, i, r, a) {
    let o = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(e + o, t + l, n, i, r, a), this;
  }
  absarc(e, t, n, i, r, a) {
    return this.absellipse(e, t, n, n, i, r, a), this;
  }
  ellipse(e, t, n, i, r, a, o, l) {
    let c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(e + c, t + h, n, i, r, a, o, l), this;
  }
  absellipse(e, t, n, i, r, a, o, l) {
    let c = new as(e, t, n, i, r, a, o, l);
    if (this.curves.length > 0) {
      let u = c.getPoint(0);
      u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
    }
    this.curves.push(c);
    let h = c.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(e) {
    return super.copy(e), this.currentPoint.copy(e.currentPoint), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.currentPoint = this.currentPoint.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this;
  }
}, os = class extends cr {
  constructor(e) {
    super(e), this.uuid = Un(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(e) {
    let t = [];
    for (let n = 0, i = this.holes.length; n < i; n++) t[n] = this.holes[n].getPoints(e);
    return t;
  }
  extractPoints(e) {
    return { shape: this.getPoints(e), holes: this.getPointsHoles(e) };
  }
  copy(e) {
    super.copy(e), this.holes = [];
    for (let t = 0, n = e.holes.length; t < n; t++) {
      let i = e.holes[t];
      this.holes.push(i.clone());
    }
    return this;
  }
  toJSON() {
    let e = super.toJSON();
    e.uuid = this.uuid, e.holes = [];
    for (let t = 0, n = this.holes.length; t < n; t++) {
      let i = this.holes[t];
      e.holes.push(i.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
    for (let t = 0, n = e.holes.length; t < n; t++) {
      let i = e.holes[t];
      this.holes.push(new cr().fromJSON(i));
    }
    return this;
  }
};
function yd(s30, e, t = 2) {
  let n = e && e.length, i = n ? e[0] * t : s30.length, r = $h(s30, 0, i, t, true), a = [];
  if (!r || r.next === r.prev) return a;
  let o, l, c;
  if (n && (r = wd(s30, e, r, t)), s30.length > 80 * t) {
    o = 1 / 0, l = 1 / 0;
    let h = -1 / 0, u = -1 / 0;
    for (let f = t; f < i; f += t) {
      let d = s30[f], g = s30[f + 1];
      d < o && (o = d), g < l && (l = g), d > h && (h = d), g > u && (u = g);
    }
    c = Math.max(h - o, u - l), c = c !== 0 ? 32767 / c : 0;
  }
  return hr(r, a, t, o, l, c, 0), a;
}
function $h(s30, e, t, n, i) {
  let r;
  if (i === Fd(s30, e, t, n) > 0) for (let a = e; a < t; a += n) r = ah(a / n | 0, s30[a], s30[a + 1], r);
  else for (let a = t - n; a >= e; a -= n) r = ah(a / n | 0, s30[a], s30[a + 1], r);
  return r && ls(r, r.next) && (dr(r), r = r.next), r;
}
function xi(s30, e) {
  if (!s30) return s30;
  e || (e = s30);
  let t = s30, n;
  do
    if (n = false, !t.steiner && (ls(t, t.next) || mt(t.prev, t, t.next) === 0)) {
      if (dr(t), t = e = t.prev, t === t.next) break;
      n = true;
    } else t = t.next;
  while (n || t !== e);
  return e;
}
function hr(s30, e, t, n, i, r, a) {
  if (!s30) return;
  !a && r && Id(s30, n, i, r);
  let o = s30;
  for (; s30.prev !== s30.next; ) {
    let l = s30.prev, c = s30.next;
    if (r ? Sd(s30, n, i, r) : Md(s30)) {
      e.push(l.i, s30.i, c.i), dr(s30), s30 = c.next, o = c.next;
      continue;
    }
    if (s30 = c, s30 === o) {
      a ? a === 1 ? (s30 = bd(xi(s30), e), hr(s30, e, t, n, i, r, 2)) : a === 2 && Td(s30, e, t, n, i, r) : hr(xi(s30), e, t, n, i, r, 1);
      break;
    }
  }
}
function Md(s30) {
  let e = s30.prev, t = s30, n = s30.next;
  if (mt(e, t, n) >= 0) return false;
  let i = e.x, r = t.x, a = n.x, o = e.y, l = t.y, c = n.y, h = Math.min(i, r, a), u = Math.min(o, l, c), f = Math.max(i, r, a), d = Math.max(o,
 l, c), g = n.next;
  for (; g !== e; ) {
    if (g.x >= h && g.x <= f && g.y >= u && g.y <= d && Os(i, o, r, l, a, c, g.x, g.y) && mt(g.prev, g, g.next) >= 0) return false;
    g = g.next;
  }
  return true;
}
function Sd(s30, e, t, n) {
  let i = s30.prev, r = s30, a = s30.next;
  if (mt(i, r, a) >= 0) return false;
  let o = i.x, l = r.x, c = a.x, h = i.y, u = r.y, f = a.y, d = Math.min(o, l, c), g = Math.min(h, u, f), _ = Math.max(o, l, c), m = Math.max(h,
 u, f), p = zl(d, g, e, t, n), T = zl(_, m, e, t, n), b = s30.prevZ, v = s30.nextZ;
  for (; b && b.z >= p && v && v.z <= T; ) {
    if (b.x >= d && b.x <= _ && b.y >= g && b.y <= m && b !== i && b !== a && Os(o, h, l, u, c, f, b.x, b.y) && mt(b.prev, b, b.next) >= 0 || (b = b.prevZ,
 v.x >= d && v.x <= _ && v.y >= g && v.y <= m && v !== i && v !== a && Os(o, h, l, u, c, f, v.x, v.y) && mt(v.prev, v, v.next) >= 0)) return false;
    v = v.nextZ;
  }
  for (; b && b.z >= p; ) {
    if (b.x >= d && b.x <= _ && b.y >= g && b.y <= m && b !== i && b !== a && Os(o, h, l, u, c, f, b.x, b.y) && mt(b.prev, b, b.next) >= 0) return false;
    b = b.prevZ;
  }
  for (; v && v.z <= T; ) {
    if (v.x >= d && v.x <= _ && v.y >= g && v.y <= m && v !== i && v !== a && Os(o, h, l, u, c, f, v.x, v.y) && mt(v.prev, v, v.next) >= 0) return false;
    v = v.nextZ;
  }
  return true;
}
function bd(s30, e) {
  let t = s30;
  do {
    let n = t.prev, i = t.next.next;
    !ls(n, i) && Qh(n, t, t.next, i) && ur(n, i) && ur(i, n) && (e.push(n.i, t.i, i.i), dr(t), dr(t.next), t = s30 = i), t = t.next;
  } while (t !== s30);
  return xi(t);
}
function Td(s30, e, t, n, i, r) {
  let a = s30;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && Ld(a, o)) {
        let l = jh(a, o);
        a = xi(a, a.next), l = xi(l, l.next), hr(a, e, t, n, i, r, 0), hr(l, e, t, n, i, r, 0);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== s30);
}
function wd(s30, e, t, n) {
  let i = [];
  for (let r = 0, a = e.length; r < a; r++) {
    let o = e[r] * n, l = r < a - 1 ? e[r + 1] * n : s30.length, c = $h(s30, o, l, n, false);
    c === c.next && (c.steiner = true), i.push(Dd(c));
  }
  i.sort(Ed);
  for (let r = 0; r < i.length; r++) t = Ad(i[r], t);
  return t;
}
function Ed(s30, e) {
  let t = s30.x - e.x;
  if (t === 0 && (t = s30.y - e.y, t === 0)) {
    let n = (s30.next.y - s30.y) / (s30.next.x - s30.x), i = (e.next.y - e.y) / (e.next.x - e.x);
    t = n - i;
  }
  return t;
}
function Ad(s30, e) {
  let t = Cd(s30, e);
  if (!t) return e;
  let n = jh(t, s30);
  return xi(n, n.next), xi(t, t.next);
}
function Cd(s30, e) {
  let t = e, n = s30.x, i = s30.y, r = -1 / 0, a;
  if (ls(s30, t)) return t;
  do {
    if (ls(s30, t.next)) return t.next;
    if (i <= t.y && i >= t.next.y && t.next.y !== t.y) {
      let u = t.x + (i - t.y) * (t.next.x - t.x) / (t.next.y - t.y);
      if (u <= n && u > r && (r = u, a = t.x < t.next.x ? t : t.next, u === n)) return a;
    }
    t = t.next;
  } while (t !== e);
  if (!a) return null;
  let o = a, l = a.x, c = a.y, h = 1 / 0;
  t = a;
  do {
    if (n >= t.x && t.x >= l && n !== t.x && Kh(i < c ? n : r, i, l, c, i < c ? r : n, i, t.x, t.y)) {
      let u = Math.abs(i - t.y) / (n - t.x);
      ur(t, s30) && (u < h || u === h && (t.x > a.x || t.x === a.x && Rd(a, t))) && (a = t, h = u);
    }
    t = t.next;
  } while (t !== o);
  return a;
}
function Rd(s30, e) {
  return mt(s30.prev, s30, e.prev) < 0 && mt(e.next, s30, s30.next) < 0;
}
function Id(s30, e, t, n) {
  let i = s30;
  do
    i.z === 0 && (i.z = zl(i.x, i.y, e, t, n)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
  while (i !== s30);
  i.prevZ.nextZ = null, i.prevZ = null, Pd(i);
}
function Pd(s30) {
  let e, t = 1;
  do {
    let n = s30, i;
    s30 = null;
    let r = null;
    for (e = 0; n; ) {
      e++;
      let a = n, o = 0;
      for (let c = 0; c < t && (o++, a = a.nextZ, !!a); c++) ;
      let l = t;
      for (; o > 0 || l > 0 && a; ) o !== 0 && (l === 0 || !a || n.z <= a.z) ? (i = n, n = n.nextZ, o--) : (i = a, a = a.nextZ, l--), r ? r.nextZ = i : s30 = i,
 i.prevZ = r, r = i;
      n = a;
    }
    r.nextZ = null, t *= 2;
  } while (e > 1);
  return s30;
}
function zl(s30, e, t, n, i) {
  return s30 = (s30 - t) * i | 0, e = (e - n) * i | 0, s30 = (s30 | s30 << 8) & 16711935, s30 = (s30 | s30 << 4) & 252645135, s30 = (s30 | s30 << 2) & 858993459,
 s30 = (s30 | s30 << 1) & 1431655765, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765,
 s30 | e << 1;
}
function Dd(s30) {
  let e = s30, t = s30;
  do
    (e.x < t.x || e.x === t.x && e.y < t.y) && (t = e), e = e.next;
  while (e !== s30);
  return t;
}
function Kh(s30, e, t, n, i, r, a, o) {
  return (i - a) * (e - o) >= (s30 - a) * (r - o) && (s30 - a) * (n - o) >= (t - a) * (e - o) && (t - a) * (r - o) >= (i - a) * (n - o);
}
function Os(s30, e, t, n, i, r, a, o) {
  return !(s30 === a && e === o) && Kh(s30, e, t, n, i, r, a, o);
}
function Ld(s30, e) {
  return s30.next.i !== e.i && s30.prev.i !== e.i && !Ud(s30, e) && (ur(s30, e) && ur(e, s30) && Nd(s30, e) && (mt(s30.prev, s30, e.prev) || mt(s30,
 e.prev, e)) || ls(s30, e) && mt(s30.prev, s30, s30.next) > 0 && mt(e.prev, e, e.next) > 0);
}
function mt(s30, e, t) {
  return (e.y - s30.y) * (t.x - e.x) - (e.x - s30.x) * (t.y - e.y);
}
function ls(s30, e) {
  return s30.x === e.x && s30.y === e.y;
}
function Qh(s30, e, t, n) {
  let i = ca(mt(s30, e, t)), r = ca(mt(s30, e, n)), a = ca(mt(t, n, s30)), o = ca(mt(t, n, e));
  return !!(i !== r && a !== o || i === 0 && la(s30, t, e) || r === 0 && la(s30, n, e) || a === 0 && la(t, s30, n) || o === 0 && la(t, e, n));
}
function la(s30, e, t) {
  return e.x <= Math.max(s30.x, t.x) && e.x >= Math.min(s30.x, t.x) && e.y <= Math.max(s30.y, t.y) && e.y >= Math.min(s30.y, t.y);
}
function ca(s30) {
  return s30 > 0 ? 1 : s30 < 0 ? -1 : 0;
}
function Ud(s30, e) {
  let t = s30;
  do {
    if (t.i !== s30.i && t.next.i !== s30.i && t.i !== e.i && t.next.i !== e.i && Qh(t, t.next, s30, e)) return true;
    t = t.next;
  } while (t !== s30);
  return false;
}
function ur(s30, e) {
  return mt(s30.prev, s30, s30.next) < 0 ? mt(s30, e, s30.next) >= 0 && mt(s30, s30.prev, e) >= 0 : mt(s30, e, s30.prev) < 0 || mt(s30, s30.next,
 e) < 0;
}
function Nd(s30, e) {
  let t = s30, n = false, i = (s30.x + e.x) / 2, r = (s30.y + e.y) / 2;
  do
    t.y > r != t.next.y > r && t.next.y !== t.y && i < (t.next.x - t.x) * (r - t.y) / (t.next.y - t.y) + t.x && (n = !n), t = t.next;
  while (t !== s30);
  return n;
}
function jh(s30, e) {
  let t = kl(s30.i, s30.x, s30.y), n = kl(e.i, e.x, e.y), i = s30.next, r = e.prev;
  return s30.next = e, e.prev = s30, t.next = i, i.prev = t, n.next = t, t.prev = n, r.next = n, n.prev = r, n;
}
function ah(s30, e, t, n) {
  let i = kl(s30, e, t);
  return n ? (i.next = n.next, i.prev = n, n.next.prev = i, n.next = i) : (i.prev = i, i.next = i), i;
}
function dr(s30) {
  s30.next.prev = s30.prev, s30.prev.next = s30.next, s30.prevZ && (s30.prevZ.nextZ = s30.nextZ), s30.nextZ && (s30.nextZ.prevZ = s30.prevZ);
}
function kl(s30, e, t) {
  return { i: s30, x: e, y: t, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
}
function Fd(s30, e, t, n) {
  let i = 0;
  for (let r = e, a = t - n; r < t; r += n) i += (s30[a] - s30[r]) * (s30[r + 1] + s30[a + 1]), a = r;
  return i;
}
var Vl = class {
  static triangulate(e, t, n = 2) {
    return yd(e, t, n);
  }
}, di = class s19 {
  static area(e) {
    let t = e.length, n = 0;
    for (let i = t - 1, r = 0; r < t; i = r++) n += e[i].x * e[r].y - e[r].x * e[i].y;
    return n * 0.5;
  }
  static isClockWise(e) {
    return s19.area(e) < 0;
  }
  static triangulateShape(e, t) {
    let n = [], i = [], r = [];
    oh(e), lh(n, e);
    let a = e.length;
    t.forEach(oh);
    for (let l = 0; l < t.length; l++) i.push(a), a += t[l].length, lh(n, t[l]);
    let o = Vl.triangulate(n, i);
    for (let l = 0; l < o.length; l += 3) r.push(o.slice(l, l + 3));
    return r;
  }
};
function oh(s30) {
  let e = s30.length;
  e > 2 && s30[e - 1].equals(s30[0]) && s30.pop();
}
function lh(s30, e) {
  for (let t = 0; t < e.length; t++) s30.push(e[t].x), s30.push(e[t].y);
}
var fr = class s20 extends dt {
  constructor(e = new os([new Q(0.5, 0.5), new Q(-0.5, 0.5), new Q(-0.5, -0.5), new Q(0.5, -0.5)]), t = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: e, options: t }, e = Array.isArray(e) ? e : [e];
    let n = this, i = [], r = [];
    for (let o = 0, l = e.length; o < l; o++) {
      let c = e[o];
      a(c);
    }
    this.setAttribute("position", new He(i, 3)), this.setAttribute("uv", new He(r, 2)), this.computeVertexNormals();
    function a(o) {
      let l = [], c = t.curveSegments !== void 0 ? t.curveSegments : 12, h = t.steps !== void 0 ? t.steps : 1, u = t.depth !== void 0 ? t.depth : 1,
 f = t.bevelEnabled !== void 0 ? t.bevelEnabled : true, d = t.bevelThickness !== void 0 ? t.bevelThickness : 0.2, g = t.bevelSize !== void 0 ? t.bevelSize : d - 0.1,
 _ = t.bevelOffset !== void 0 ? t.bevelOffset : 0, m = t.bevelSegments !== void 0 ? t.bevelSegments : 3, p = t.extrudePath, T = t.UVGenerator !== void 0 ? t.UVGenerator : Bd,
 b, v = false, E, A, P, D;
      p && (b = p.getSpacedPoints(h), v = true, f = false, E = p.computeFrenetFrames(h, false), A = new C(), P = new C(), D = new C()), f || (m = 0,
 d = 0, g = 0, _ = 0);
      let M = o.extractPoints(c), y = M.shape, I = M.holes;
      if (!di.isClockWise(y)) {
        y = y.reverse();
        for (let ee = 0, $ = I.length; ee < $; ee++) {
          let J = I[ee];
          di.isClockWise(J) && (I[ee] = J.reverse());
        }
      }
      function O(ee) {
        let J = 10000000000000001e-36, Z = ee[0];
        for (let ce = 1; ce <= ee.length; ce++) {
          let ie = ce % ee.length, he = ee[ie], Oe = he.x - Z.x, Be = he.y - Z.y, w = Oe * Oe + Be * Be, x = Math.max(Math.abs(he.x), Math.abs(he.y),
 Math.abs(Z.x), Math.abs(Z.y)), B = J * x * x;
          if (w <= B) {
            ee.splice(ie, 1), ce--;
            continue;
          }
          Z = he;
        }
      }
      O(y), I.forEach(O);
      let G = I.length, q = y;
      for (let ee = 0; ee < G; ee++) {
        let $ = I[ee];
        y = y.concat($);
      }
      function H(ee, $, J) {
        return $ || console.error("THREE.ExtrudeGeometry: vec does not exist"), ee.clone().addScaledVector($, J);
      }
      let ne = y.length;
      function W(ee, $, J) {
        let Z, ce, ie, he = ee.x - $.x, Oe = ee.y - $.y, Be = J.x - ee.x, w = J.y - ee.y, x = he * he + Oe * Oe, B = he * w - Oe * Be;
        if (Math.abs(B) > Number.EPSILON) {
          let V = Math.sqrt(x), j = Math.sqrt(Be * Be + w * w), X = $.x - Oe / V, Ce = $.y + he / V, le = J.x - w / j, Te = J.y + Be / j, we = ((le - X) * w - (Te - Ce) * Be) / (he * w - Oe * Be);
          Z = X + he * we - ee.x, ce = Ce + Oe * we - ee.y;
          let se = Z * Z + ce * ce;
          if (se <= 2) return new Q(Z, ce);
          ie = Math.sqrt(se / 2);
        } else {
          let V = false;
          he > Number.EPSILON ? Be > Number.EPSILON && (V = true) : he < -Number.EPSILON ? Be < -Number.EPSILON && (V = true) : Math.sign(Oe) === Math.sign(w) && (V = true),
 V ? (Z = -Oe, ce = he, ie = Math.sqrt(x)) : (Z = he, ce = Oe, ie = Math.sqrt(x / 2));
        }
        return new Q(Z / ie, ce / ie);
      }
      let ue = [];
      for (let ee = 0, $ = q.length, J = $ - 1, Z = ee + 1; ee < $; ee++, J++, Z++) J === $ && (J = 0), Z === $ && (Z = 0), ue[ee] = W(q[ee],
 q[J], q[Z]);
      let _e = [], ye, ke = ue.concat();
      for (let ee = 0, $ = G; ee < $; ee++) {
        let J = I[ee];
        ye = [];
        for (let Z = 0, ce = J.length, ie = ce - 1, he = Z + 1; Z < ce; Z++, ie++, he++) ie === ce && (ie = 0), he === ce && (he = 0), ye[Z] = W(J[Z],
 J[ie], J[he]);
        _e.push(ye), ke = ke.concat(ye);
      }
      let Je;
      if (m === 0) Je = di.triangulateShape(q, I);
      else {
        let ee = [], $ = [];
        for (let J = 0; J < m; J++) {
          let Z = J / m, ce = d * Math.cos(Z * Math.PI / 2), ie = g * Math.sin(Z * Math.PI / 2) + _;
          for (let he = 0, Oe = q.length; he < Oe; he++) {
            let Be = H(q[he], ue[he], ie);
            Ie(Be.x, Be.y, -ce), Z === 0 && ee.push(Be);
          }
          for (let he = 0, Oe = G; he < Oe; he++) {
            let Be = I[he];
            ye = _e[he];
            let w = [];
            for (let x = 0, B = Be.length; x < B; x++) {
              let V = H(Be[x], ye[x], ie);
              Ie(V.x, V.y, -ce), Z === 0 && w.push(V);
            }
            Z === 0 && $.push(w);
          }
        }
        Je = di.triangulateShape(ee, $);
      }
      let nt = Je.length, $e = g + _;
      for (let ee = 0; ee < ne; ee++) {
        let $ = f ? H(y[ee], ke[ee], $e) : y[ee];
        v ? (P.copy(E.normals[0]).multiplyScalar($.x), A.copy(E.binormals[0]).multiplyScalar($.y), D.copy(b[0]).add(P).add(A), Ie(D.x, D.y, D.z)) : Ie($.x,
 $.y, 0);
      }
      for (let ee = 1; ee <= h; ee++) for (let $ = 0; $ < ne; $++) {
        let J = f ? H(y[$], ke[$], $e) : y[$];
        v ? (P.copy(E.normals[ee]).multiplyScalar(J.x), A.copy(E.binormals[ee]).multiplyScalar(J.y), D.copy(b[ee]).add(P).add(A), Ie(D.x, D.y,
 D.z)) : Ie(J.x, J.y, u / h * ee);
      }
      for (let ee = m - 1; ee >= 0; ee--) {
        let $ = ee / m, J = d * Math.cos($ * Math.PI / 2), Z = g * Math.sin($ * Math.PI / 2) + _;
        for (let ce = 0, ie = q.length; ce < ie; ce++) {
          let he = H(q[ce], ue[ce], Z);
          Ie(he.x, he.y, u + J);
        }
        for (let ce = 0, ie = I.length; ce < ie; ce++) {
          let he = I[ce];
          ye = _e[ce];
          for (let Oe = 0, Be = he.length; Oe < Be; Oe++) {
            let w = H(he[Oe], ye[Oe], Z);
            v ? Ie(w.x, w.y + b[h - 1].y, b[h - 1].x + J) : Ie(w.x, w.y, u + J);
          }
        }
      }
      Y(), te();
      function Y() {
        let ee = i.length / 3;
        if (f) {
          let $ = 0, J = ne * $;
          for (let Z = 0; Z < nt; Z++) {
            let ce = Je[Z];
            be(ce[2] + J, ce[1] + J, ce[0] + J);
          }
          $ = h + m * 2, J = ne * $;
          for (let Z = 0; Z < nt; Z++) {
            let ce = Je[Z];
            be(ce[0] + J, ce[1] + J, ce[2] + J);
          }
        } else {
          for (let $ = 0; $ < nt; $++) {
            let J = Je[$];
            be(J[2], J[1], J[0]);
          }
          for (let $ = 0; $ < nt; $++) {
            let J = Je[$];
            be(J[0] + ne * h, J[1] + ne * h, J[2] + ne * h);
          }
        }
        n.addGroup(ee, i.length / 3 - ee, 0);
      }
      function te() {
        let ee = i.length / 3, $ = 0;
        ve(q, $), $ += q.length;
        for (let J = 0, Z = I.length; J < Z; J++) {
          let ce = I[J];
          ve(ce, $), $ += ce.length;
        }
        n.addGroup(ee, i.length / 3 - ee, 1);
      }
      function ve(ee, $) {
        let J = ee.length;
        for (; --J >= 0; ) {
          let Z = J, ce = J - 1;
          ce < 0 && (ce = ee.length - 1);
          for (let ie = 0, he = h + m * 2; ie < he; ie++) {
            let Oe = ne * ie, Be = ne * (ie + 1), w = $ + Z + Oe, x = $ + ce + Oe, B = $ + ce + Be, V = $ + Z + Be;
            qe(w, x, B, V);
          }
        }
      }
      function Ie(ee, $, J) {
        l.push(ee), l.push($), l.push(J);
      }
      function be(ee, $, J) {
        ot(ee), ot($), ot(J);
        let Z = i.length / 3, ce = T.generateTopUV(n, i, Z - 3, Z - 2, Z - 1);
        R(ce[0]), R(ce[1]), R(ce[2]);
      }
      function qe(ee, $, J, Z) {
        ot(ee), ot($), ot(Z), ot($), ot(J), ot(Z);
        let ce = i.length / 3, ie = T.generateSideWallUV(n, i, ce - 6, ce - 3, ce - 2, ce - 1);
        R(ie[0]), R(ie[1]), R(ie[3]), R(ie[1]), R(ie[2]), R(ie[3]);
      }
      function ot(ee) {
        i.push(l[ee * 3 + 0]), i.push(l[ee * 3 + 1]), i.push(l[ee * 3 + 2]);
      }
      function R(ee) {
        r.push(ee.x), r.push(ee.y);
      }
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    let e = super.toJSON(), t = this.parameters.shapes, n = this.parameters.options;
    return Od(t, n, e);
  }
  static fromJSON(e, t) {
    let n = [];
    for (let r = 0, a = e.shapes.length; r < a; r++) {
      let o = t[e.shapes[r]];
      n.push(o);
    }
    let i = e.options.extrudePath;
    return i !== void 0 && (e.options.extrudePath = new Ol[i.type]().fromJSON(i)), new s20(n, e.options);
  }
}, Bd = { generateTopUV: function(s30, e, t, n, i) {
  let r = e[t * 3], a = e[t * 3 + 1], o = e[n * 3], l = e[n * 3 + 1], c = e[i * 3], h = e[i * 3 + 1];
  return [new Q(r, a), new Q(o, l), new Q(c, h)];
}, generateSideWallUV: function(s30, e, t, n, i, r) {
  let a = e[t * 3], o = e[t * 3 + 1], l = e[t * 3 + 2], c = e[n * 3], h = e[n * 3 + 1], u = e[n * 3 + 2], f = e[i * 3], d = e[i * 3 + 1], g = e[i * 3 + 2],
 _ = e[r * 3], m = e[r * 3 + 1], p = e[r * 3 + 2];
  return Math.abs(o - h) < Math.abs(a - c) ? [new Q(a, 1 - l), new Q(c, 1 - u), new Q(f, 1 - g), new Q(_, 1 - p)] : [new Q(o, 1 - l), new Q(h,
 1 - u), new Q(d, 1 - g), new Q(m, 1 - p)];
} };
function Od(s30, e, t) {
  if (t.shapes = [], Array.isArray(s30)) for (let n = 0, i = s30.length; n < i; n++) {
    let r = s30[n];
    t.shapes.push(r.uuid);
  }
  else t.shapes.push(s30.uuid);
  return t.options = Object.assign({}, e), e.extrudePath !== void 0 && (t.options.extrudePath = e.extrudePath.toJSON()), t;
}
var cs = class s21 extends Aa {
  constructor(e = 1, t = 0) {
    let n = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], i = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1,
 4, 2];
    super(n, i, e, t), this.type = "OctahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new s21(e.radius, e.detail);
  }
}, Sn = class s22 extends dt {
  constructor(e = 1, t = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: n, heightSegments: i };
    let r = e / 2, a = t / 2, o = Math.floor(n), l = Math.floor(i), c = o + 1, h = l + 1, u = e / o, f = t / l, d = [], g = [], _ = [], m = [];
    for (let p = 0; p < h; p++) {
      let T = p * f - a;
      for (let b = 0; b < c; b++) {
        let v = b * u - r;
        g.push(v, -T, 0), _.push(0, 0, 1), m.push(b / o), m.push(1 - p / l);
      }
    }
    for (let p = 0; p < l; p++) for (let T = 0; T < o; T++) {
      let b = T + c * p, v = T + c * (p + 1), E = T + 1 + c * (p + 1), A = T + 1 + c * p;
      d.push(b, v, A), d.push(v, E, A);
    }
    this.setIndex(d), this.setAttribute("position", new He(g, 3)), this.setAttribute("normal", new He(_, 3)), this.setAttribute("uv", new He(m,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s22(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}, pr = class s23 extends dt {
  constructor(e = 0.5, t = 1, n = 32, i = 1, r = 0, a = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = { innerRadius: e, outerRadius: t, thetaSegments: n, phiSegments: i, thetaStart: r,
 thetaLength: a }, n = Math.max(3, n), i = Math.max(1, i);
    let o = [], l = [], c = [], h = [], u = e, f = (t - e) / i, d = new C(), g = new Q();
    for (let _ = 0; _ <= i; _++) {
      for (let m = 0; m <= n; m++) {
        let p = r + m / n * a;
        d.x = u * Math.cos(p), d.y = u * Math.sin(p), l.push(d.x, d.y, d.z), c.push(0, 0, 1), g.x = (d.x / t + 1) / 2, g.y = (d.y / t + 1) / 2,
 h.push(g.x, g.y);
      }
      u += f;
    }
    for (let _ = 0; _ < i; _++) {
      let m = _ * (n + 1);
      for (let p = 0; p < n; p++) {
        let T = p + m, b = T, v = T + n + 1, E = T + n + 2, A = T + 1;
        o.push(b, v, A), o.push(v, E, A);
      }
    }
    this.setIndex(o), this.setAttribute("position", new He(l, 3)), this.setAttribute("normal", new He(c, 3)), this.setAttribute("uv", new He(h,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s23(e.innerRadius, e.outerRadius, e.thetaSegments, e.phiSegments, e.thetaStart, e.thetaLength);
  }
};
var kn = class s24 extends dt {
  constructor(e = 1, t = 32, n = 16, i = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: e, widthSegments: t, heightSegments: n, phiStart: i, phiLength: r, thetaStart: a,
 thetaLength: o }, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
    let l = Math.min(a + o, Math.PI), c = 0, h = [], u = new C(), f = new C(), d = [], g = [], _ = [], m = [];
    for (let p = 0; p <= n; p++) {
      let T = [], b = p / n, v = 0;
      p === 0 && a === 0 ? v = 0.5 / t : p === n && l === Math.PI && (v = -0.5 / t);
      for (let E = 0; E <= t; E++) {
        let A = E / t;
        u.x = -e * Math.cos(i + A * r) * Math.sin(a + b * o), u.y = e * Math.cos(a + b * o), u.z = e * Math.sin(i + A * r) * Math.sin(a + b * o),
 g.push(u.x, u.y, u.z), f.copy(u).normalize(), _.push(f.x, f.y, f.z), m.push(A + v, 1 - b), T.push(c++);
      }
      h.push(T);
    }
    for (let p = 0; p < n; p++) for (let T = 0; T < t; T++) {
      let b = h[p][T + 1], v = h[p][T], E = h[p + 1][T], A = h[p + 1][T + 1];
      (p !== 0 || a > 0) && d.push(b, v, A), (p !== n - 1 || l < Math.PI) && d.push(v, E, A);
    }
    this.setIndex(d), this.setAttribute("position", new He(g, 3)), this.setAttribute("normal", new He(_, 3)), this.setAttribute("uv", new He(m,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s24(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
  }
};
var zt = class s25 extends dt {
  constructor(e = 1, t = 0.4, n = 12, i = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: e, tube: t, radialSegments: n, tubularSegments: i, arc: r }, n = Math.floor(n),
 i = Math.floor(i);
    let a = [], o = [], l = [], c = [], h = new C(), u = new C(), f = new C();
    for (let d = 0; d <= n; d++) for (let g = 0; g <= i; g++) {
      let _ = g / i * r, m = d / n * Math.PI * 2;
      u.x = (e + t * Math.cos(m)) * Math.cos(_), u.y = (e + t * Math.cos(m)) * Math.sin(_), u.z = t * Math.sin(m), o.push(u.x, u.y, u.z), h.x = e * Math.cos(_),
 h.y = e * Math.sin(_), f.subVectors(u, h).normalize(), l.push(f.x, f.y, f.z), c.push(g / i), c.push(d / n);
    }
    for (let d = 1; d <= n; d++) for (let g = 1; g <= i; g++) {
      let _ = (i + 1) * d + g - 1, m = (i + 1) * (d - 1) + g - 1, p = (i + 1) * (d - 1) + g, T = (i + 1) * d + g;
      a.push(_, m, T), a.push(m, p, T);
    }
    this.setIndex(a), this.setAttribute("position", new He(o, 3)), this.setAttribute("normal", new He(l, 3)), this.setAttribute("uv", new He(c,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s25(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc);
  }
};
var mr = class extends xt {
  constructor(e) {
    super(e), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
  }
}, bn = class extends tn {
  constructor(e) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new Ae(16777215),
 this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1,
 this.emissive = new Ae(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null,
 this.normalMapType = Rr, this.normalScale = new Q(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0,
 this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Xt(), this.envMapIntensity = 1,
 this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false,
 this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness,
 this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity,
 this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale,
 this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap,
 this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap,
 this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe,
 this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading,
 this.fog = e.fog, this;
  }
};
var gr = class extends tn {
  constructor(e) {
    super(), this.isMeshPhongMaterial = true, this.type = "MeshPhongMaterial", this.color = new Ae(16777215), this.specular = new Ae(1118481),
 this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Ae(0),
 this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Rr,
 this.normalScale = new Q(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null,
 this.alphaMap = null, this.envMap = null, this.envMapRotation = new Xt(), this.combine = Sr, this.reflectivity = 1, this.refractionRatio = 0.98,
 this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false,
 this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.specular.copy(e.specular), this.shininess = e.shininess, this.map = e.map, this.lightMap = e.lightMap,
 this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive),
 this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap,
 this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale,
 this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation),
 this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth,
 this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog,
 this;
  }
};
var _r = class extends tn {
  constructor(e) {
    super(), this.isMeshLambertMaterial = true, this.type = "MeshLambertMaterial", this.color = new Ae(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Ae(0), this.emissiveIntensity = 1, this.emissiveMap = null,
 this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Rr, this.normalScale = new Q(1, 1), this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Xt(),
 this.combine = Sr, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
 this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity,
 this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity,
 this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale),
 this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap,
 this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity,
 this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap,
 this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}, Ua = class extends tn {
  constructor(e) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = Fh, this.map = null, this.alphaMap = null,
 this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap,
 this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth,
 this;
  }
}, Na = class extends tn {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale,
 this.displacementBias = e.displacementBias, this;
  }
};
function ha(s30, e) {
  return !s30 || s30.constructor === e ? s30 : typeof e.BYTES_PER_ELEMENT == "number" ? new e(s30) : Array.prototype.slice.call(s30);
}
function zd(s30) {
  return ArrayBuffer.isView(s30) && !(s30 instanceof DataView);
}
var vi = class {
  constructor(e, t, n, i) {
    this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = i !== void 0 ? i : new t.constructor(n), this.sampleValues = t, this.valueSize = n,
 this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(e) {
    let t = this.parameterPositions, n = this._cachedIndex, i = t[n], r = t[n - 1];
    n: {
      e: {
        let a;
        t: {
          i: if (!(e < i)) {
            for (let o = n + 2; ; ) {
              if (i === void 0) {
                if (e < r) break i;
                return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
              }
              if (n === o) break;
              if (r = i, i = t[++n], e < i) break e;
            }
            a = t.length;
            break t;
          }
          if (!(e >= r)) {
            let o = t[1];
            e < o && (n = 2, r = o);
            for (let l = n - 2; ; ) {
              if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (n === l) break;
              if (i = r, r = t[--n - 1], e >= r) break e;
            }
            a = n, n = 0;
            break t;
          }
          break n;
        }
        for (; n < a; ) {
          let o = n + a >>> 1;
          e < t[o] ? a = o : n = o + 1;
        }
        if (i = t[n], r = t[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (i === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
      }
      this._cachedIndex = n, this.intervalChanged_(n, r, i);
    }
    return this.interpolate_(n, r, e, i);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(e) {
    let t = this.resultBuffer, n = this.sampleValues, i = this.valueSize, r = e * i;
    for (let a = 0; a !== i; ++a) t[a] = n[r + a];
    return t;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {
  }
}, Fa = class extends vi {
  constructor(e, t, n, i) {
    super(e, t, n, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
 endingStart: Ul, endingEnd: Ul };
  }
  intervalChanged_(e, t, n) {
    let i = this.parameterPositions, r = e - 2, a = e + 1, o = i[r], l = i[a];
    if (o === void 0) switch (this.getSettings_().endingStart) {
      case Nl:
        r = e, o = 2 * t - n;
        break;
      case Fl:
        r = i.length - 2, o = t + i[r] - i[r + 1];
        break;
      default:
        r = e, o = n;
    }
    if (l === void 0) switch (this.getSettings_().endingEnd) {
      case Nl:
        a = e, l = 2 * n - t;
        break;
      case Fl:
        a = 1, l = n + i[1] - i[0];
        break;
      default:
        a = e - 1, l = t;
    }
    let c = (n - t) * 0.5, h = this.valueSize;
    this._weightPrev = c / (t - o), this._weightNext = c / (l - n), this._offsetPrev = r * h, this._offsetNext = a * h;
  }
  interpolate_(e, t, n, i) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = this._offsetPrev, u = this._offsetNext, f = this._weightPrev,
 d = this._weightNext, g = (n - t) / (i - t), _ = g * g, m = _ * g, p = -f * m + 2 * f * _ - f * g, T = (1 + f) * m + (-1.5 - 2 * f) * _ + (-0.5 + f) * g + 1,
 b = (-1 - d) * m + (1.5 + d) * _ + 0.5 * g, v = d * m - d * _;
    for (let E = 0; E !== o; ++E) r[E] = p * a[h + E] + T * a[c + E] + b * a[l + E] + v * a[u + E];
    return r;
  }
}, Ba = class extends vi {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
  interpolate_(e, t, n, i) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = (n - t) / (i - t), u = 1 - h;
    for (let f = 0; f !== o; ++f) r[f] = a[c + f] * u + a[l + f] * h;
    return r;
  }
}, Oa = class extends vi {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
  interpolate_(e) {
    return this.copySampleValue_(e - 1);
  }
}, Yt = class {
  constructor(e, t, n, i) {
    if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
    this.name = e, this.times = ha(t, this.TimeBufferType), this.values = ha(n, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation);
  }
  static toJSON(e) {
    let t = e.constructor, n;
    if (t.toJSON !== this.toJSON) n = t.toJSON(e);
    else {
      n = { name: e.name, times: ha(e.times, Array), values: ha(e.values, Array) };
      let i = e.getInterpolation();
      i !== e.DefaultInterpolation && (n.interpolation = i);
    }
    return n.type = e.ValueTypeName, n;
  }
  InterpolantFactoryMethodDiscrete(e) {
    return new Oa(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodLinear(e) {
    return new Ba(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodSmooth(e) {
    return new Fa(this.times, this.values, this.getValueSize(), e);
  }
  setInterpolation(e) {
    let t;
    switch (e) {
      case Vs:
        t = this.InterpolantFactoryMethodDiscrete;
        break;
      case ma:
        t = this.InterpolantFactoryMethodLinear;
        break;
      case ua:
        t = this.InterpolantFactoryMethodSmooth;
        break;
    }
    if (t === void 0) {
      let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0) if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
      else throw new Error(n);
      return console.warn("THREE.KeyframeTrack:", n), this;
    }
    return this.createInterpolant = t, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return Vs;
      case this.InterpolantFactoryMethodLinear:
        return ma;
      case this.InterpolantFactoryMethodSmooth:
        return ua;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e) {
    if (e !== 0) {
      let t = this.times;
      for (let n = 0, i = t.length; n !== i; ++n) t[n] += e;
    }
    return this;
  }
  scale(e) {
    if (e !== 1) {
      let t = this.times;
      for (let n = 0, i = t.length; n !== i; ++n) t[n] *= e;
    }
    return this;
  }
  trim(e, t) {
    let n = this.times, i = n.length, r = 0, a = i - 1;
    for (; r !== i && n[r] < e; ) ++r;
    for (; a !== -1 && n[a] > t; ) --a;
    if (++a, r !== 0 || a !== i) {
      r >= a && (a = Math.max(a, 1), r = a - 1);
      let o = this.getValueSize();
      this.times = n.slice(r, a), this.values = this.values.slice(r * o, a * o);
    }
    return this;
  }
  validate() {
    let e = true, t = this.getValueSize();
    t - Math.floor(t) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), e = false);
    let n = this.times, i = this.values, r = n.length;
    r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), e = false);
    let a = null;
    for (let o = 0; o !== r; o++) {
      let l = n[o];
      if (typeof l == "number" && isNaN(l)) {
        console.error("THREE.KeyframeTrack: Time is not a valid number.", this, o, l), e = false;
        break;
      }
      if (a !== null && a > l) {
        console.error("THREE.KeyframeTrack: Out of order keys.", this, o, l, a), e = false;
        break;
      }
      a = l;
    }
    if (i !== void 0 && zd(i)) for (let o = 0, l = i.length; o !== l; ++o) {
      let c = i[o];
      if (isNaN(c)) {
        console.error("THREE.KeyframeTrack: Value is not a valid number.", this, o, c), e = false;
        break;
      }
    }
    return e;
  }
  optimize() {
    let e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), i = this.getInterpolation() === ua, r = e.length - 1, a = 1;
    for (let o = 1; o < r; ++o) {
      let l = false, c = e[o], h = e[o + 1];
      if (c !== h && (o !== 1 || c !== e[0])) if (i) l = true;
      else {
        let u = o * n, f = u - n, d = u + n;
        for (let g = 0; g !== n; ++g) {
          let _ = t[u + g];
          if (_ !== t[f + g] || _ !== t[d + g]) {
            l = true;
            break;
          }
        }
      }
      if (l) {
        if (o !== a) {
          e[a] = e[o];
          let u = o * n, f = a * n;
          for (let d = 0; d !== n; ++d) t[f + d] = t[u + d];
        }
        ++a;
      }
    }
    if (r > 0) {
      e[a] = e[r];
      for (let o = r * n, l = a * n, c = 0; c !== n; ++c) t[l + c] = t[o + c];
      ++a;
    }
    return a !== e.length ? (this.times = e.slice(0, a), this.values = t.slice(0, a * n)) : (this.times = e, this.values = t), this;
  }
  clone() {
    let e = this.times.slice(), t = this.values.slice(), n = this.constructor, i = new n(this.name, e, t);
    return i.createInterpolant = this.createInterpolant, i;
  }
};
Yt.prototype.ValueTypeName = "";
Yt.prototype.TimeBufferType = Float32Array;
Yt.prototype.ValueBufferType = Float32Array;
Yt.prototype.DefaultInterpolation = ma;
var Qn = class extends Yt {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
Qn.prototype.ValueTypeName = "bool";
Qn.prototype.ValueBufferType = Array;
Qn.prototype.DefaultInterpolation = Vs;
Qn.prototype.InterpolantFactoryMethodLinear = void 0;
Qn.prototype.InterpolantFactoryMethodSmooth = void 0;
var za = class extends Yt {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
};
za.prototype.ValueTypeName = "color";
var ka = class extends Yt {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
};
ka.prototype.ValueTypeName = "number";
var Va = class extends vi {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
  interpolate_(e, t, n, i) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = (n - t) / (i - t), c = e * o;
    for (let h = c + o; c !== h; c += 4) On.slerpFlat(r, 0, a, c - o, a, c, l);
    return r;
  }
}, xr = class extends Yt {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
  InterpolantFactoryMethodLinear(e) {
    return new Va(this.times, this.values, this.getValueSize(), e);
  }
};
xr.prototype.ValueTypeName = "quaternion";
xr.prototype.InterpolantFactoryMethodSmooth = void 0;
var jn = class extends Yt {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
jn.prototype.ValueTypeName = "string";
jn.prototype.ValueBufferType = Array;
jn.prototype.DefaultInterpolation = Vs;
jn.prototype.InterpolantFactoryMethodLinear = void 0;
jn.prototype.InterpolantFactoryMethodSmooth = void 0;
var Ga = class extends Yt {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
};
Ga.prototype.ValueTypeName = "vector";
var Ha = class {
  constructor(e, t, n) {
    let i = this, r = false, a = 0, o = 0, l, c = [];
    this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this.abortController = new AbortController(), this.itemStart = function(h) {

      o++, r === false && i.onStart !== void 0 && i.onStart(h, a, o), r = true;
    }, this.itemEnd = function(h) {
      a++, i.onProgress !== void 0 && i.onProgress(h, a, o), a === o && (r = false, i.onLoad !== void 0 && i.onLoad());
    }, this.itemError = function(h) {
      i.onError !== void 0 && i.onError(h);
    }, this.resolveURL = function(h) {
      return l ? l(h) : h;
    }, this.setURLModifier = function(h) {
      return l = h, this;
    }, this.addHandler = function(h, u) {
      return c.push(h, u), this;
    }, this.removeHandler = function(h) {
      let u = c.indexOf(h);
      return u !== -1 && c.splice(u, 2), this;
    }, this.getHandler = function(h) {
      for (let u = 0, f = c.length; u < f; u += 2) {
        let d = c[u], g = c[u + 1];
        if (d.global && (d.lastIndex = 0), d.test(h)) return g;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this.abortController = new AbortController(), this;
    };
  }
}, eu = new Ha(), Wa = class {
  constructor(e) {
    this.manager = e !== void 0 ? e : eu, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "",
 this.requestHeader = {};
  }
  load() {
  }
  loadAsync(e, t) {
    let n = this;
    return new Promise(function(i, r) {
      n.load(e, i, t, r);
    });
  }
  parse() {
  }
  setCrossOrigin(e) {
    return this.crossOrigin = e, this;
  }
  setWithCredentials(e) {
    return this.withCredentials = e, this;
  }
  setPath(e) {
    return this.path = e, this;
  }
  setResourcePath(e) {
    return this.resourcePath = e, this;
  }
  setRequestHeader(e) {
    return this.requestHeader = e, this;
  }
  abort() {
    return this;
  }
};
Wa.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var hs = class extends _t {
  constructor(e, t = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new Ae(e), this.intensity = t;
  }
  dispose() {
  }
  copy(e, t) {
    return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, this.groundColor !== void 0 && (t.object.groundColor = this.groundColor.getHex()),
 this.distance !== void 0 && (t.object.distance = this.distance), this.angle !== void 0 && (t.object.angle = this.angle), this.decay !== void 0 && (t.object.decay = this.decay),
 this.penumbra !== void 0 && (t.object.penumbra = this.penumbra), this.shadow !== void 0 && (t.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (t.object.target = this.target.uuid),
 t;
  }
}, vr = class extends hs {
  constructor(e, t, n) {
    super(e, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(_t.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Ae(t);
  }
  copy(e, t) {
    return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
  }
}, Dl = new et(), ch = new C(), hh = new C(), Xa = class {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Q(512,
 512), this.mapType = fn, this.map = null, this.mapPass = null, this.matrix = new et(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new ts(),
 this._frameExtents = new Q(1, 1), this._viewportCount = 1, this._viewports = [new Qe(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    let t = this.camera, n = this.matrix;
    ch.setFromMatrixPosition(e.matrixWorld), t.position.copy(ch), hh.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(hh), t.updateMatrixWorld(),
 Dl.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Dl, t.coordinateSystem, t.reversedDepth),
 t.reversedDepth ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0,
 0, 1), n.multiply(Dl);
  }
  getViewport(e) {
    return this._viewports[e];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(e) {
    return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate,
 this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    let e = {};
    return this.intensity !== 1 && (e.intensity = this.intensity), this.bias !== 0 && (e.bias = this.bias), this.normalBias !== 0 && (e.normalBias = this.normalBias),
 this.radius !== 1 && (e.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (e.mapSize = this.mapSize.toArray()), e.camera = this.camera.toJSON(false).object,
 delete e.camera.matrix, e;
  }
};
var uh = new et(), Bs = new C(), Ll = new C(), Gl = class extends Xa {
  constructor() {
    super(new Mt(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new Q(4, 2), this._viewportCount = 6, this._viewports = [new Qe(2,
 1, 1, 1), new Qe(0, 1, 1, 1), new Qe(3, 1, 1, 1), new Qe(1, 1, 1, 1), new Qe(3, 0, 1, 1), new Qe(1, 0, 1, 1)], this._cubeDirections = [new C(1,
 0, 0), new C(-1, 0, 0), new C(0, 0, 1), new C(0, 0, -1), new C(0, 1, 0), new C(0, -1, 0)], this._cubeUps = [new C(0, 1, 0), new C(0, 1, 0),
 new C(0, 1, 0), new C(0, 1, 0), new C(0, 0, 1), new C(0, 0, -1)];
  }
  updateMatrices(e, t = 0) {
    let n = this.camera, i = this.matrix, r = e.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), Bs.setFromMatrixPosition(e.matrixWorld), n.position.copy(Bs), Ll.copy(n.position),
 Ll.add(this._cubeDirections[t]), n.up.copy(this._cubeUps[t]), n.lookAt(Ll), n.updateMatrixWorld(), i.makeTranslation(-Bs.x, -Bs.y, -Bs.z), uh.multiplyMatrices(n.projectionMatrix,
 n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(uh, n.coordinateSystem, n.reversedDepth);
  }
}, yr = class extends hs {
  constructor(e, t, n = 0, i = 2) {
    super(e, t), this.isPointLight = true, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new Gl();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(e) {
    this.intensity = e / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e, t) {
    return super.copy(e, t), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
  }
}, yi = class extends $s {
  constructor(e = -1, t = 1, n = 1, i = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t,
 this.top = n, this.bottom = i, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far,
 this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, n, i, r, a) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true,
 this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = a,
 this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2,
 r = n - e, a = n + e, o = i + t, l = i - t;
    if (this.view !== null && this.view.enabled) {
      let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, a = r + c * this.view.width, o -= h * this.view.offsetY, l = o - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom,
 t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}, Hl = class extends Xa {
  constructor() {
    super(new yi(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}, us = class extends hs {
  constructor(e, t) {
    super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(_t.DEFAULT_UP), this.updateMatrix(), this.target = new _t(),
 this.shadow = new Hl();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e) {
    return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
  }
};
var qa = class extends Mt {
  constructor(e = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = e;
  }
}, Mr = class {
  constructor(e = true) {
    this.autoStart = e, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = false;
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
    let e = 0;
    if (this.autoStart && !this.running) return this.start(), 0;
    if (this.running) {
      let t = performance.now();
      e = (t - this.oldTime) / 1e3, this.oldTime = t, this.elapsedTime += e;
    }
    return e;
  }
};
var cc = "\\[\\]\\.:\\/", kd = new RegExp("[" + cc + "]", "g"), hc = "[^" + cc + "]", Vd = "[^" + cc.replace("\\.", "") + "]", Gd = /((?:WC+[\/:])*)/.source.replace("WC",
 hc), Hd = /(WCOD+)?/.source.replace("WCOD", Vd), Wd = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", hc), Xd = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC",
 hc), qd = new RegExp("^" + Gd + Hd + Wd + Xd + "$"), Yd = ["material", "materials", "bones", "map"], Wl = class {
  constructor(e, t, n) {
    let i = n || ut.parseTrackName(t);
    this._targetGroup = e, this._bindings = e.subscribe_(t, i);
  }
  getValue(e, t) {
    this.bind();
    let n = this._targetGroup.nCachedObjects_, i = this._bindings[n];
    i !== void 0 && i.getValue(e, t);
  }
  setValue(e, t) {
    let n = this._bindings;
    for (let i = this._targetGroup.nCachedObjects_, r = n.length; i !== r; ++i) n[i].setValue(e, t);
  }
  bind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
  }
  unbind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
  }
}, ut = class s26 {
  constructor(e, t, n) {
    this.path = t, this.parsedPath = n || s26.parseTrackName(t), this.node = s26.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound,
 this.setValue = this._setValue_unbound;
  }
  static create(e, t, n) {
    return e && e.isAnimationObjectGroup ? new s26.Composite(e, t, n) : new s26(e, t, n);
  }
  static sanitizeNodeName(e) {
    return e.replace(/\s/g, "_").replace(kd, "");
  }
  static parseTrackName(e) {
    let t = qd.exec(e);
    if (t === null) throw new Error("PropertyBinding: Cannot parse trackName: " + e);
    let n = { nodeName: t[2], objectName: t[3], objectIndex: t[4], propertyName: t[5], propertyIndex: t[6] }, i = n.nodeName && n.nodeName.lastIndexOf(".");
    if (i !== void 0 && i !== -1) {
      let r = n.nodeName.substring(i + 1);
      Yd.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, i), n.objectName = r);
    }
    if (n.propertyName === null || n.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + e);
    return n;
  }
  static findNode(e, t) {
    if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
    if (e.skeleton) {
      let n = e.skeleton.getBoneByName(t);
      if (n !== void 0) return n;
    }
    if (e.children) {
      let n = function(r) {
        for (let a = 0; a < r.length; a++) {
          let o = r[a];
          if (o.name === t || o.uuid === t) return o;
          let l = n(o.children);
          if (l) return l;
        }
        return null;
      }, i = n(e.children);
      if (i) return i;
    }
    return null;
  }
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  _getValue_direct(e, t) {
    e[t] = this.targetObject[this.propertyName];
  }
  _getValue_array(e, t) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) e[t++] = n[i];
  }
  _getValue_arrayElement(e, t) {
    e[t] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(e, t) {
    this.resolvedProperty.toArray(e, t);
  }
  _setValue_direct(e, t) {
    this.targetObject[this.propertyName] = e[t];
  }
  _setValue_direct_setNeedsUpdate(e, t) {
    this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = true;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
    this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_array(e, t) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
  }
  _setValue_array_setNeedsUpdate(e, t) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_arrayElement(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t];
  }
  _setValue_arrayElement_setNeedsUpdate(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = true;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_fromArray(e, t) {
    this.resolvedProperty.fromArray(e, t);
  }
  _setValue_fromArray_setNeedsUpdate(e, t) {
    this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = true;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
    this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _getValue_unbound(e, t) {
    this.bind(), this.getValue(e, t);
  }
  _setValue_unbound(e, t) {
    this.bind(), this.setValue(e, t);
  }
  bind() {
    let e = this.node, t = this.parsedPath, n = t.objectName, i = t.propertyName, r = t.propertyIndex;
    if (e || (e = s26.findNode(this.rootNode, t.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable,
 !e) {
      console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
      return;
    }
    if (n) {
      let c = t.objectIndex;
      switch (n) {
        case "materials":
          if (!e.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!e.material.materials) {
            console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            return;
          }
          e = e.material.materials;
          break;
        case "bones":
          if (!e.skeleton) {
            console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          e = e.skeleton.bones;
          for (let h = 0; h < e.length; h++) if (e[h].name === c) {
            c = h;
            break;
          }
          break;
        case "map":
          if ("map" in e) {
            e = e.map;
            break;
          }
          if (!e.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!e.material.map) {
            console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            return;
          }
          e = e.material.map;
          break;
        default:
          if (e[n] === void 0) {
            console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          e = e[n];
      }
      if (c !== void 0) {
        if (e[c] === void 0) {
          console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
          return;
        }
        e = e[c];
      }
    }
    let a = e[i];
    if (a === void 0) {
      let c = t.nodeName;
      console.error("THREE.PropertyBinding: Trying to update property for track: " + c + "." + i + " but it wasn't found.", e);
      return;
    }
    let o = this.Versioning.None;
    this.targetObject = e, e.isMaterial === true ? o = this.Versioning.NeedsUpdate : e.isObject3D === true && (o = this.Versioning.MatrixWorldNeedsUpdate);
    let l = this.BindingType.Direct;
    if (r !== void 0) {
      if (i === "morphTargetInfluences") {
        if (!e.geometry) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          return;
        }
        if (!e.geometry.morphAttributes) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
 this);
          return;
        }
        e.morphTargetDictionary[r] !== void 0 && (r = e.morphTargetDictionary[r]);
      }
      l = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = r;
    } else a.fromArray !== void 0 && a.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (l = this.BindingType.EntireArray,
 this.resolvedProperty = a) : this.propertyName = i;
    this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][o];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
ut.Composite = Wl;
ut.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
ut.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
ut.prototype.GetterByBindingType = [ut.prototype._getValue_direct, ut.prototype._getValue_array, ut.prototype._getValue_arrayElement, ut.prototype._getValue_toArray];
ut.prototype.SetterByBindingTypeAndVersioning = [[ut.prototype._setValue_direct, ut.prototype._setValue_direct_setNeedsUpdate, ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],
 [ut.prototype._setValue_array, ut.prototype._setValue_array_setNeedsUpdate, ut.prototype._setValue_array_setMatrixWorldNeedsUpdate], [ut.prototype._setValue_arrayElement,
 ut.prototype._setValue_arrayElement_setNeedsUpdate, ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [ut.prototype._setValue_fromArray,
 ut.prototype._setValue_fromArray_setNeedsUpdate, ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var F_ = new Float32Array(1);
function uc(s30, e, t, n) {
  let i = Zd(n);
  switch (t) {
    case ec:
      return s30 * e;
    case fo:
      return s30 * e / i.components * i.byteLength;
    case po:
      return s30 * e / i.components * i.byteLength;
    case nc:
      return s30 * e * 2 / i.components * i.byteLength;
    case mo:
      return s30 * e * 2 / i.components * i.byteLength;
    case tc:
      return s30 * e * 3 / i.components * i.byteLength;
    case nn:
      return s30 * e * 4 / i.components * i.byteLength;
    case go:
      return s30 * e * 4 / i.components * i.byteLength;
    case wr:
    case Er:
      return Math.floor((s30 + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Ar:
    case Cr:
      return Math.floor((s30 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case xo:
    case yo:
      return Math.max(s30, 16) * Math.max(e, 8) / 4;
    case _o:
    case vo:
      return Math.max(s30, 8) * Math.max(e, 8) / 2;
    case Mo:
    case So:
      return Math.floor((s30 + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case bo:
      return Math.floor((s30 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case To:
      return Math.floor((s30 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case wo:
      return Math.floor((s30 + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case Eo:
      return Math.floor((s30 + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Ao:
      return Math.floor((s30 + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Co:
      return Math.floor((s30 + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Ro:
      return Math.floor((s30 + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Io:
      return Math.floor((s30 + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case Po:
      return Math.floor((s30 + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Do:
      return Math.floor((s30 + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case Lo:
      return Math.floor((s30 + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Uo:
      return Math.floor((s30 + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case No:
      return Math.floor((s30 + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Fo:
      return Math.floor((s30 + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Bo:
      return Math.floor((s30 + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case Oo:
    case zo:
    case ko:
      return Math.ceil(s30 / 4) * Math.ceil(e / 4) * 16;
    case Vo:
    case Go:
      return Math.ceil(s30 / 4) * Math.ceil(e / 4) * 8;
    case Ho:
    case Wo:
      return Math.ceil(s30 / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function Zd(s30) {
  switch (s30) {
    case fn:
    case $l:
      return { byteLength: 1, components: 1 };
    case fs:
    case Kl:
    case kt:
      return { byteLength: 2, components: 1 };
    case ho:
    case uo:
      return { byteLength: 2, components: 4 };
    case ti:
    case co:
    case pn:
      return { byteLength: 4, components: 1 };
    case Ql:
    case jl:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${s30}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "180" } }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");
function Tu() {
  let s30 = null, e = false, t = null, n = null;
  function i(r, a) {
    t(r, a), n = s30.requestAnimationFrame(i);
  }
  return { start: function() {
    e !== true && t !== null && (n = s30.requestAnimationFrame(i), e = true);
  }, stop: function() {
    s30.cancelAnimationFrame(n), e = false;
  }, setAnimationLoop: function(r) {
    t = r;
  }, setContext: function(r) {
    s30 = r;
  } };
}
function jd(s30) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(o, l) {
    let c = o.array, h = o.usage, u = c.byteLength, f = s30.createBuffer();
    s30.bindBuffer(l, f), s30.bufferData(l, c, h), o.onUploadCallback();
    let d;
    if (c instanceof Float32Array) d = s30.FLOAT;
    else if (typeof Float16Array < "u" && c instanceof Float16Array) d = s30.HALF_FLOAT;
    else if (c instanceof Uint16Array) o.isFloat16BufferAttribute ? d = s30.HALF_FLOAT : d = s30.UNSIGNED_SHORT;
    else if (c instanceof Int16Array) d = s30.SHORT;
    else if (c instanceof Uint32Array) d = s30.UNSIGNED_INT;
    else if (c instanceof Int32Array) d = s30.INT;
    else if (c instanceof Int8Array) d = s30.BYTE;
    else if (c instanceof Uint8Array) d = s30.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) d = s30.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: f, type: d, bytesPerElement: c.BYTES_PER_ELEMENT, version: o.version, size: u };
  }
  function n(o, l, c) {
    let h = l.array, u = l.updateRanges;
    if (s30.bindBuffer(c, o), u.length === 0) s30.bufferSubData(c, 0, h);
    else {
      u.sort((d, g) => d.start - g.start);
      let f = 0;
      for (let d = 1; d < u.length; d++) {
        let g = u[f], _ = u[d];
        _.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, _.start + _.count - g.start) : (++f, u[f] = _);
      }
      u.length = f + 1;
      for (let d = 0, g = u.length; d < g; d++) {
        let _ = u[d];
        s30.bufferSubData(c, _.start * h.BYTES_PER_ELEMENT, h, _.start, _.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function i(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), e.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    let l = e.get(o);
    l && (s30.deleteBuffer(l.buffer), e.delete(o));
  }
  function a(o, l) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      let h = e.get(o);
      (!h || h.version < o.version) && e.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    let c = e.get(o);
    if (c === void 0) e.set(o, t(o, l));
    else if (c.version < o.version) {
      if (c.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, o, l), c.version = o.version;
    }
  }
  return { get: i, remove: r, update: a };
}
var ef = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, tf = `#ifdef USE_ALPHAHASH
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
#endif`, nf = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, sf = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, rf = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, af = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, of = `#ifdef USE_AOMAP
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
#endif`, lf = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, cf = `#ifdef USE_BATCHING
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
#endif`, hf = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, uf = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, df = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, ff = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, pf = `#ifdef USE_IRIDESCENCE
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
#endif`, mf = `#ifdef USE_BUMPMAP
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
#endif`, gf = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, _f = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, xf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, vf = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, yf = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Mf = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Sf = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, bf = `#if defined( USE_COLOR_ALPHA )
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
#endif`, Tf = `#define PI 3.141592653589793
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
} // validated`, wf = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, Ef = `vec3 transformedNormal = objectNormal;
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
#endif`, Af = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Cf = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Rf = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, If = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Pf = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Df = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Lf = `#ifdef USE_ENVMAP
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
#endif`, Uf = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Nf = `#ifdef USE_ENVMAP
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
#endif`, Ff = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Bf = `#ifdef USE_ENVMAP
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
#endif`, Of = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, zf = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, kf = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Vf = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Gf = `#ifdef USE_GRADIENTMAP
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
}`, Hf = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Wf = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Xf = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, qf = `uniform bool receiveShadow;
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
#endif`, Yf = `#ifdef USE_ENVMAP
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
#endif`, Zf = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Jf = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, $f = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Kf = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Qf = `PhysicalMaterial material;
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
#endif`, jf = `struct PhysicalMaterial {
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
}`, ep = `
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
#endif`, tp = `#if defined( RE_IndirectDiffuse )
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
#endif`, np = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, ip = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, sp = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, rp = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, ap = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, op = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, lp = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, cp = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, hp = `#if defined( USE_POINTS_UV )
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
#endif`, up = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, dp = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, fp = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, pp = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, mp = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, gp = `#ifdef USE_MORPHTARGETS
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
#endif`, _p = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, xp = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, vp = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, yp = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Mp = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Sp = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, bp = `#ifdef USE_NORMALMAP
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
#endif`, Tp = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, wp = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Ep = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Ap = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Cp = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Rp = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, Ip = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Pp = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Dp = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Lp = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Up = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Np = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Fp = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Bp = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Op = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, zp = `float getShadowMask() {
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
}`, kp = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Vp = `#ifdef USE_SKINNING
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
#endif`, Gp = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Hp = `#ifdef USE_SKINNING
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
#endif`, Wp = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Xp = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, qp = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Yp = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, Zp = `#ifdef USE_TRANSMISSION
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
#endif`, Jp = `#ifdef USE_TRANSMISSION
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
#endif`, $p = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Kp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Qp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, jp = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, em = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, tm = `uniform sampler2D t2D;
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
}`, nm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, im = `#ifdef ENVMAP_TYPE_CUBE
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
}`, sm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, rm = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, am = `#include <common>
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
}`, om = `#if DEPTH_PACKING == 3200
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
}`, lm = `#define DISTANCE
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
}`, cm = `#define DISTANCE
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
}`, hm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, um = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, dm = `uniform float scale;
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
}`, fm = `uniform vec3 diffuse;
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
}`, pm = `#include <common>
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
}`, mm = `uniform vec3 diffuse;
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
}`, gm = `#define LAMBERT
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
}`, _m = `#define LAMBERT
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
}`, xm = `#define MATCAP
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
}`, vm = `#define MATCAP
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
}`, ym = `#define NORMAL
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
}`, Mm = `#define NORMAL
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
}`, Sm = `#define PHONG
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
}`, bm = `#define PHONG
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
}`, Tm = `#define STANDARD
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
}`, wm = `#define STANDARD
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
}`, Em = `#define TOON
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
}`, Am = `#define TOON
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
}`, Cm = `uniform float size;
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
}`, Rm = `uniform vec3 diffuse;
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
}`, Im = `#include <common>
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
}`, Pm = `uniform vec3 color;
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
}`, Dm = `uniform float rotation;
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
}`, Lm = `uniform vec3 diffuse;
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
}`, We = { alphahash_fragment: ef, alphahash_pars_fragment: tf, alphamap_fragment: nf, alphamap_pars_fragment: sf, alphatest_fragment: rf, alphatest_pars_fragment: af,
 aomap_fragment: of, aomap_pars_fragment: lf, batching_pars_vertex: cf, batching_vertex: hf, begin_vertex: uf, beginnormal_vertex: df, bsdfs: ff,
 iridescence_fragment: pf, bumpmap_pars_fragment: mf, clipping_planes_fragment: gf, clipping_planes_pars_fragment: _f, clipping_planes_pars_vertex: xf,
 clipping_planes_vertex: vf, color_fragment: yf, color_pars_fragment: Mf, color_pars_vertex: Sf, color_vertex: bf, common: Tf, cube_uv_reflection_fragment: wf,
 defaultnormal_vertex: Ef, displacementmap_pars_vertex: Af, displacementmap_vertex: Cf, emissivemap_fragment: Rf, emissivemap_pars_fragment: If,
 colorspace_fragment: Pf, colorspace_pars_fragment: Df, envmap_fragment: Lf, envmap_common_pars_fragment: Uf, envmap_pars_fragment: Nf, envmap_pars_vertex: Ff,
 envmap_physical_pars_fragment: Yf, envmap_vertex: Bf, fog_vertex: Of, fog_pars_vertex: zf, fog_fragment: kf, fog_pars_fragment: Vf, gradientmap_pars_fragment: Gf,
 lightmap_pars_fragment: Hf, lights_lambert_fragment: Wf, lights_lambert_pars_fragment: Xf, lights_pars_begin: qf, lights_toon_fragment: Zf,
 lights_toon_pars_fragment: Jf, lights_phong_fragment: $f, lights_phong_pars_fragment: Kf, lights_physical_fragment: Qf, lights_physical_pars_fragment: jf,
 lights_fragment_begin: ep, lights_fragment_maps: tp, lights_fragment_end: np, logdepthbuf_fragment: ip, logdepthbuf_pars_fragment: sp, logdepthbuf_pars_vertex: rp,
 logdepthbuf_vertex: ap, map_fragment: op, map_pars_fragment: lp, map_particle_fragment: cp, map_particle_pars_fragment: hp, metalnessmap_fragment: up,
 metalnessmap_pars_fragment: dp, morphinstance_vertex: fp, morphcolor_vertex: pp, morphnormal_vertex: mp, morphtarget_pars_vertex: gp, morphtarget_vertex: _p,
 normal_fragment_begin: xp, normal_fragment_maps: vp, normal_pars_fragment: yp, normal_pars_vertex: Mp, normal_vertex: Sp, normalmap_pars_fragment: bp,
 clearcoat_normal_fragment_begin: Tp, clearcoat_normal_fragment_maps: wp, clearcoat_pars_fragment: Ep, iridescence_pars_fragment: Ap, opaque_fragment: Cp,
 packing: Rp, premultiplied_alpha_fragment: Ip, project_vertex: Pp, dithering_fragment: Dp, dithering_pars_fragment: Lp, roughnessmap_fragment: Up,
 roughnessmap_pars_fragment: Np, shadowmap_pars_fragment: Fp, shadowmap_pars_vertex: Bp, shadowmap_vertex: Op, shadowmask_pars_fragment: zp,
 skinbase_vertex: kp, skinning_pars_vertex: Vp, skinning_vertex: Gp, skinnormal_vertex: Hp, specularmap_fragment: Wp, specularmap_pars_fragment: Xp,
 tonemapping_fragment: qp, tonemapping_pars_fragment: Yp, transmission_fragment: Zp, transmission_pars_fragment: Jp, uv_pars_fragment: $p, uv_pars_vertex: Kp,
 uv_vertex: Qp, worldpos_vertex: jp, background_vert: em, background_frag: tm, backgroundCube_vert: nm, backgroundCube_frag: im, cube_vert: sm,
 cube_frag: rm, depth_vert: am, depth_frag: om, distanceRGBA_vert: lm, distanceRGBA_frag: cm, equirect_vert: hm, equirect_frag: um, linedashed_vert: dm,
 linedashed_frag: fm, meshbasic_vert: pm, meshbasic_frag: mm, meshlambert_vert: gm, meshlambert_frag: _m, meshmatcap_vert: xm, meshmatcap_frag: vm,
 meshnormal_vert: ym, meshnormal_frag: Mm, meshphong_vert: Sm, meshphong_frag: bm, meshphysical_vert: Tm, meshphysical_frag: wm, meshtoon_vert: Em,
 meshtoon_frag: Am, points_vert: Cm, points_frag: Rm, shadow_vert: Im, shadow_frag: Pm, sprite_vert: Dm, sprite_frag: Lm }, fe = { common: {
 diffuse: { value: new Ae(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Ve() }, alphaMap: { value: null },
 alphaMapTransform: { value: new Ve() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Ve() } },
 envmap: { envMap: { value: null }, envMapRotation: { value: new Ve() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 },
 refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Ve() } }, lightmap: {
 lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Ve() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: {
 value: new Ve() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Ve() }, normalScale: {
 value: new Q(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Ve() }, displacementScale: {
 value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Ve() } }, metalnessmap: {
 metalnessMap: { value: null }, metalnessMapTransform: { value: new Ve() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: {
 value: new Ve() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 },
 fogColor: { value: new Ae(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [],
 properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {
}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [],
 properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [],
 properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] },
 spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {
} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {
}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [],
 properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {
}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new Ae(16777215) }, opacity: { value: 1 }, size: {
 value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Ve() }, alphaTest: { value: 0 },
 uvTransform: { value: new Ve() } }, sprite: { diffuse: { value: new Ae(16777215) }, opacity: { value: 1 }, center: { value: new Q(0.5, 0.5) },
 rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Ve() }, alphaMap: { value: null }, alphaMapTransform: { value: new Ve() },
 alphaTest: { value: 0 } } }, wn = { basic: { uniforms: Pt([fe.common, fe.specularmap, fe.envmap, fe.aomap, fe.lightmap, fe.fog]), vertexShader: We.meshbasic_vert,
 fragmentShader: We.meshbasic_frag }, lambert: { uniforms: Pt([fe.common, fe.specularmap, fe.envmap, fe.aomap, fe.lightmap, fe.emissivemap, fe.bumpmap,
 fe.normalmap, fe.displacementmap, fe.fog, fe.lights, { emissive: { value: new Ae(0) } }]), vertexShader: We.meshlambert_vert, fragmentShader: We.meshlambert_frag },
 phong: { uniforms: Pt([fe.common, fe.specularmap, fe.envmap, fe.aomap, fe.lightmap, fe.emissivemap, fe.bumpmap, fe.normalmap, fe.displacementmap,
 fe.fog, fe.lights, { emissive: { value: new Ae(0) }, specular: { value: new Ae(1118481) }, shininess: { value: 30 } }]), vertexShader: We.meshphong_vert,
 fragmentShader: We.meshphong_frag }, standard: { uniforms: Pt([fe.common, fe.envmap, fe.aomap, fe.lightmap, fe.emissivemap, fe.bumpmap, fe.normalmap,
 fe.displacementmap, fe.roughnessmap, fe.metalnessmap, fe.fog, fe.lights, { emissive: { value: new Ae(0) }, roughness: { value: 1 }, metalness: {
 value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: We.meshphysical_vert, fragmentShader: We.meshphysical_frag }, toon: { uniforms: Pt([fe.common,
 fe.aomap, fe.lightmap, fe.emissivemap, fe.bumpmap, fe.normalmap, fe.displacementmap, fe.gradientmap, fe.fog, fe.lights, { emissive: { value: new Ae(0) } }]),
 vertexShader: We.meshtoon_vert, fragmentShader: We.meshtoon_frag }, matcap: { uniforms: Pt([fe.common, fe.bumpmap, fe.normalmap, fe.displacementmap,
 fe.fog, { matcap: { value: null } }]), vertexShader: We.meshmatcap_vert, fragmentShader: We.meshmatcap_frag }, points: { uniforms: Pt([fe.points,
 fe.fog]), vertexShader: We.points_vert, fragmentShader: We.points_frag }, dashed: { uniforms: Pt([fe.common, fe.fog, { scale: { value: 1 },
 dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: We.linedashed_vert, fragmentShader: We.linedashed_frag }, depth: { uniforms: Pt([fe.common,
 fe.displacementmap]), vertexShader: We.depth_vert, fragmentShader: We.depth_frag }, normal: { uniforms: Pt([fe.common, fe.bumpmap, fe.normalmap,
 fe.displacementmap, { opacity: { value: 1 } }]), vertexShader: We.meshnormal_vert, fragmentShader: We.meshnormal_frag }, sprite: { uniforms: Pt([fe.sprite,
 fe.fog]), vertexShader: We.sprite_vert, fragmentShader: We.sprite_frag }, background: { uniforms: { uvTransform: { value: new Ve() }, t2D: {
 value: null }, backgroundIntensity: { value: 1 } }, vertexShader: We.background_vert, fragmentShader: We.background_frag }, backgroundCube: {
 uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: {
 value: new Ve() } }, vertexShader: We.backgroundCube_vert, fragmentShader: We.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null },
 tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: We.cube_vert, fragmentShader: We.cube_frag }, equirect: { uniforms: { tEquirect: {
 value: null } }, vertexShader: We.equirect_vert, fragmentShader: We.equirect_frag }, distanceRGBA: { uniforms: Pt([fe.common, fe.displacementmap,
 { referencePosition: { value: new C() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: We.distanceRGBA_vert, fragmentShader: We.distanceRGBA_frag },
 shadow: { uniforms: Pt([fe.lights, fe.fog, { color: { value: new Ae(0) }, opacity: { value: 1 } }]), vertexShader: We.shadow_vert, fragmentShader: We.shadow_frag } };
wn.physical = { uniforms: Pt([wn.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Ve() },
 clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Ve() }, clearcoatNormalScale: { value: new Q(1, 1) }, clearcoatRoughness: {
 value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Ve() }, dispersion: { value: 0 }, iridescence: {
 value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Ve() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: {
 value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Ve() },
 sheen: { value: 0 }, sheenColor: { value: new Ae(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Ve() }, sheenRoughness: {
 value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Ve() }, transmission: { value: 0 }, transmissionMap: {
 value: null }, transmissionMapTransform: { value: new Ve() }, transmissionSamplerSize: { value: new Q() }, transmissionSamplerMap: { value: null },
 thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Ve() }, attenuationDistance: { value: 0 }, attenuationColor: {
 value: new Ae(0) }, specularColor: { value: new Ae(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Ve() },
 specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Ve() }, anisotropyVector: {
 value: new Q() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Ve() } }]), vertexShader: We.meshphysical_vert, fragmentShader: We.meshphysical_frag };
var Xo = { r: 0, b: 0, g: 0 }, Ti = new Xt(), Um = new et();
function Nm(s30, e, t, n, i, r, a) {
  let o = new Ae(0), l = r === true ? 0 : 1, c, h, u = null, f = 0, d = null;
  function g(b) {
    let v = b.isScene === true ? b.background : null;
    return v && v.isTexture && (v = (b.backgroundBlurriness > 0 ? t : e).get(v)), v;
  }
  function _(b) {
    let v = false, E = g(b);
    E === null ? p(o, l) : E && E.isColor && (p(E, 1), v = true);
    let A = s30.xr.getEnvironmentBlendMode();
    A === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : A === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (s30.autoClear || v) && (n.buffers.depth.setTest(true),
 n.buffers.depth.setMask(true), n.buffers.color.setMask(true), s30.clear(s30.autoClearColor, s30.autoClearDepth, s30.autoClearStencil));
  }
  function m(b, v) {
    let E = g(v);
    E && (E.isCubeTexture || E.mapping === br) ? (h === void 0 && (h = new rt(new vt(1, 1, 1), new xt({ name: "BackgroundCubeMaterial", uniforms: bi(wn.backgroundCube.uniforms),
 vertexShader: wn.backgroundCube.vertexShader, fragmentShader: wn.backgroundCube.fragmentShader, side: Ct, depthTest: false, depthWrite: false,
 fog: false, allowOverride: false })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(A,
 P, D) {
      this.matrixWorld.copyPosition(D.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), i.update(h)), Ti.copy(v.backgroundRotation), Ti.x *= -1, Ti.y *= -1, Ti.z *= -1, E.isCubeTexture && E.isRenderTargetTexture === false && (Ti.y *= -1,
 Ti.z *= -1), h.material.uniforms.envMap.value = E, h.material.uniforms.flipEnvMap.value = E.isCubeTexture && E.isRenderTargetTexture === false ? -1 : 1,
 h.material.uniforms.backgroundBlurriness.value = v.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = v.backgroundIntensity,
 h.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(Ti)), h.material.toneMapped = Ze.getTransfer(E.colorSpace) !== je,
 (u !== E || f !== E.version || d !== s30.toneMapping) && (h.material.needsUpdate = true, u = E, f = E.version, d = s30.toneMapping), h.layers.enableAll(),
 b.unshift(h, h.geometry, h.material, 0, 0, null)) : E && E.isTexture && (c === void 0 && (c = new rt(new Sn(2, 2), new xt({ name: "BackgroundMaterial",
 uniforms: bi(wn.background.uniforms), vertexShader: wn.background.vertexShader, fragmentShader: wn.background.fragmentShader, side: Fn, depthTest: false,
 depthWrite: false, fog: false, allowOverride: false })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {

      return this.uniforms.t2D.value;
    } }), i.update(c)), c.material.uniforms.t2D.value = E, c.material.uniforms.backgroundIntensity.value = v.backgroundIntensity, c.material.toneMapped = Ze.getTransfer(E.colorSpace) !== je,
 E.matrixAutoUpdate === true && E.updateMatrix(), c.material.uniforms.uvTransform.value.copy(E.matrix), (u !== E || f !== E.version || d !== s30.toneMapping) && (c.material.needsUpdate = true,
 u = E, f = E.version, d = s30.toneMapping), c.layers.enableAll(), b.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function p(b, v) {
    b.getRGB(Xo, oc(s30)), n.buffers.color.setClear(Xo.r, Xo.g, Xo.b, v, a);
  }
  function T() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose(), h = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return { getClearColor: function() {
    return o;
  }, setClearColor: function(b, v = 1) {
    o.set(b), l = v, p(o, l);
  }, getClearAlpha: function() {
    return l;
  }, setClearAlpha: function(b) {
    l = b, p(o, l);
  }, render: _, addToRenderList: m, dispose: T };
}
function Fm(s30, e) {
  let t = s30.getParameter(s30.MAX_VERTEX_ATTRIBS), n = {}, i = f(null), r = i, a = false;
  function o(y, I, U, O, G) {
    let q = false, H = u(O, U, I);
    r !== H && (r = H, c(r.object)), q = d(y, O, U, G), q && g(y, O, U, G), G !== null && e.update(G, s30.ELEMENT_ARRAY_BUFFER), (q || a) && (a = false,
 v(y, I, U, O), G !== null && s30.bindBuffer(s30.ELEMENT_ARRAY_BUFFER, e.get(G).buffer));
  }
  function l() {
    return s30.createVertexArray();
  }
  function c(y) {
    return s30.bindVertexArray(y);
  }
  function h(y) {
    return s30.deleteVertexArray(y);
  }
  function u(y, I, U) {
    let O = U.wireframe === true, G = n[y.id];
    G === void 0 && (G = {}, n[y.id] = G);
    let q = G[I.id];
    q === void 0 && (q = {}, G[I.id] = q);
    let H = q[O];
    return H === void 0 && (H = f(l()), q[O] = H), H;
  }
  function f(y) {
    let I = [], U = [], O = [];
    for (let G = 0; G < t; G++) I[G] = 0, U[G] = 0, O[G] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: I, enabledAttributes: U, attributeDivisors: O, object: y, attributes: {
}, index: null };
  }
  function d(y, I, U, O) {
    let G = r.attributes, q = I.attributes, H = 0, ne = U.getAttributes();
    for (let W in ne) if (ne[W].location >= 0) {
      let _e = G[W], ye = q[W];
      if (ye === void 0 && (W === "instanceMatrix" && y.instanceMatrix && (ye = y.instanceMatrix), W === "instanceColor" && y.instanceColor && (ye = y.instanceColor)),
 _e === void 0 || _e.attribute !== ye || ye && _e.data !== ye.data) return true;
      H++;
    }
    return r.attributesNum !== H || r.index !== O;
  }
  function g(y, I, U, O) {
    let G = {}, q = I.attributes, H = 0, ne = U.getAttributes();
    for (let W in ne) if (ne[W].location >= 0) {
      let _e = q[W];
      _e === void 0 && (W === "instanceMatrix" && y.instanceMatrix && (_e = y.instanceMatrix), W === "instanceColor" && y.instanceColor && (_e = y.instanceColor));
      let ye = {};
      ye.attribute = _e, _e && _e.data && (ye.data = _e.data), G[W] = ye, H++;
    }
    r.attributes = G, r.attributesNum = H, r.index = O;
  }
  function _() {
    let y = r.newAttributes;
    for (let I = 0, U = y.length; I < U; I++) y[I] = 0;
  }
  function m(y) {
    p(y, 0);
  }
  function p(y, I) {
    let U = r.newAttributes, O = r.enabledAttributes, G = r.attributeDivisors;
    U[y] = 1, O[y] === 0 && (s30.enableVertexAttribArray(y), O[y] = 1), G[y] !== I && (s30.vertexAttribDivisor(y, I), G[y] = I);
  }
  function T() {
    let y = r.newAttributes, I = r.enabledAttributes;
    for (let U = 0, O = I.length; U < O; U++) I[U] !== y[U] && (s30.disableVertexAttribArray(U), I[U] = 0);
  }
  function b(y, I, U, O, G, q, H) {
    H === true ? s30.vertexAttribIPointer(y, I, U, G, q) : s30.vertexAttribPointer(y, I, U, O, G, q);
  }
  function v(y, I, U, O) {
    _();
    let G = O.attributes, q = U.getAttributes(), H = I.defaultAttributeValues;
    for (let ne in q) {
      let W = q[ne];
      if (W.location >= 0) {
        let ue = G[ne];
        if (ue === void 0 && (ne === "instanceMatrix" && y.instanceMatrix && (ue = y.instanceMatrix), ne === "instanceColor" && y.instanceColor && (ue = y.instanceColor)),
 ue !== void 0) {
          let _e = ue.normalized, ye = ue.itemSize, ke = e.get(ue);
          if (ke === void 0) continue;
          let Je = ke.buffer, nt = ke.type, $e = ke.bytesPerElement, Y = nt === s30.INT || nt === s30.UNSIGNED_INT || ue.gpuType === co;
          if (ue.isInterleavedBufferAttribute) {
            let te = ue.data, ve = te.stride, Ie = ue.offset;
            if (te.isInstancedInterleavedBuffer) {
              for (let be = 0; be < W.locationSize; be++) p(W.location + be, te.meshPerAttribute);
              y.isInstancedMesh !== true && O._maxInstanceCount === void 0 && (O._maxInstanceCount = te.meshPerAttribute * te.count);
            } else for (let be = 0; be < W.locationSize; be++) m(W.location + be);
            s30.bindBuffer(s30.ARRAY_BUFFER, Je);
            for (let be = 0; be < W.locationSize; be++) b(W.location + be, ye / W.locationSize, nt, _e, ve * $e, (Ie + ye / W.locationSize * be) * $e,
 Y);
          } else {
            if (ue.isInstancedBufferAttribute) {
              for (let te = 0; te < W.locationSize; te++) p(W.location + te, ue.meshPerAttribute);
              y.isInstancedMesh !== true && O._maxInstanceCount === void 0 && (O._maxInstanceCount = ue.meshPerAttribute * ue.count);
            } else for (let te = 0; te < W.locationSize; te++) m(W.location + te);
            s30.bindBuffer(s30.ARRAY_BUFFER, Je);
            for (let te = 0; te < W.locationSize; te++) b(W.location + te, ye / W.locationSize, nt, _e, ye * $e, ye / W.locationSize * te * $e,
 Y);
          }
        } else if (H !== void 0) {
          let _e = H[ne];
          if (_e !== void 0) switch (_e.length) {
            case 2:
              s30.vertexAttrib2fv(W.location, _e);
              break;
            case 3:
              s30.vertexAttrib3fv(W.location, _e);
              break;
            case 4:
              s30.vertexAttrib4fv(W.location, _e);
              break;
            default:
              s30.vertexAttrib1fv(W.location, _e);
          }
        }
      }
    }
    T();
  }
  function E() {
    D();
    for (let y in n) {
      let I = n[y];
      for (let U in I) {
        let O = I[U];
        for (let G in O) h(O[G].object), delete O[G];
        delete I[U];
      }
      delete n[y];
    }
  }
  function A(y) {
    if (n[y.id] === void 0) return;
    let I = n[y.id];
    for (let U in I) {
      let O = I[U];
      for (let G in O) h(O[G].object), delete O[G];
      delete I[U];
    }
    delete n[y.id];
  }
  function P(y) {
    for (let I in n) {
      let U = n[I];
      if (U[y.id] === void 0) continue;
      let O = U[y.id];
      for (let G in O) h(O[G].object), delete O[G];
      delete U[y.id];
    }
  }
  function D() {
    M(), a = true, r !== i && (r = i, c(r.object));
  }
  function M() {
    i.geometry = null, i.program = null, i.wireframe = false;
  }
  return { setup: o, reset: D, resetDefaultState: M, dispose: E, releaseStatesOfGeometry: A, releaseStatesOfProgram: P, initAttributes: _, enableAttribute: m,
 disableUnusedAttributes: T };
}
function Bm(s30, e, t) {
  let n;
  function i(c) {
    n = c;
  }
  function r(c, h) {
    s30.drawArrays(n, c, h), t.update(h, n, 1);
  }
  function a(c, h, u) {
    u !== 0 && (s30.drawArraysInstanced(n, c, h, u), t.update(h, n, u));
  }
  function o(c, h, u) {
    if (u === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
    let d = 0;
    for (let g = 0; g < u; g++) d += h[g];
    t.update(d, n, 1);
  }
  function l(c, h, u, f) {
    if (u === 0) return;
    let d = e.get("WEBGL_multi_draw");
    if (d === null) for (let g = 0; g < c.length; g++) a(c[g], h[g], f[g]);
    else {
      d.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, f, 0, u);
      let g = 0;
      for (let _ = 0; _ < u; _++) g += h[_] * f[_];
      t.update(g, n, 1);
    }
  }
  this.setMode = i, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function Om(s30, e, t, n) {
  let i;
  function r() {
    if (i !== void 0) return i;
    if (e.has("EXT_texture_filter_anisotropic") === true) {
      let P = e.get("EXT_texture_filter_anisotropic");
      i = s30.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else i = 0;
    return i;
  }
  function a(P) {
    return !(P !== nn && n.convert(P) !== s30.getParameter(s30.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(P) {
    let D = P === kt && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(P !== fn && n.convert(P) !== s30.getParameter(s30.IMPLEMENTATION_COLOR_READ_TYPE) && P !== pn && !D);
  }
  function l(P) {
    if (P === "highp") {
      if (s30.getShaderPrecisionFormat(s30.VERTEX_SHADER, s30.HIGH_FLOAT).precision > 0 && s30.getShaderPrecisionFormat(s30.FRAGMENT_SHADER,
 s30.HIGH_FLOAT).precision > 0) return "highp";
      P = "mediump";
    }
    return P === "mediump" && s30.getShaderPrecisionFormat(s30.VERTEX_SHADER, s30.MEDIUM_FLOAT).precision > 0 && s30.getShaderPrecisionFormat(s30.FRAGMENT_SHADER,
 s30.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp", h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  let u = t.logarithmicDepthBuffer === true, f = t.reversedDepthBuffer === true && e.has("EXT_clip_control"), d = s30.getParameter(s30.MAX_TEXTURE_IMAGE_UNITS),
 g = s30.getParameter(s30.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = s30.getParameter(s30.MAX_TEXTURE_SIZE), m = s30.getParameter(s30.MAX_CUBE_MAP_TEXTURE_SIZE),
 p = s30.getParameter(s30.MAX_VERTEX_ATTRIBS), T = s30.getParameter(s30.MAX_VERTEX_UNIFORM_VECTORS), b = s30.getParameter(s30.MAX_VARYING_VECTORS),
 v = s30.getParameter(s30.MAX_FRAGMENT_UNIFORM_VECTORS), E = g > 0, A = s30.getParameter(s30.MAX_SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: l, textureFormatReadable: a, textureTypeReadable: o, precision: c, logarithmicDepthBuffer: u,
 reversedDepthBuffer: f, maxTextures: d, maxVertexTextures: g, maxTextureSize: _, maxCubemapSize: m, maxAttributes: p, maxVertexUniforms: T,
 maxVaryings: b, maxFragmentUniforms: v, vertexTextures: E, maxSamples: A };
}
function zm(s30) {
  let e = this, t = null, n = 0, i = false, r = false, a = new en(), o = new Ve(), l = { value: null, needsUpdate: false };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, f) {
    let d = u.length !== 0 || f || n !== 0 || i;
    return i = f, n = u.length, d;
  }, this.beginShadows = function() {
    r = true, h(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(u, f) {
    t = h(u, f, 0);
  }, this.setState = function(u, f, d) {
    let g = u.clippingPlanes, _ = u.clipIntersection, m = u.clipShadows, p = s30.get(u);
    if (!i || g === null || g.length === 0 || r && !m) r ? h(null) : c();
    else {
      let T = r ? 0 : n, b = T * 4, v = p.clippingState || null;
      l.value = v, v = h(g, f, b, d);
      for (let E = 0; E !== b; ++E) v[E] = t[E];
      p.clippingState = v, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += T;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function h(u, f, d, g) {
    let _ = u !== null ? u.length : 0, m = null;
    if (_ !== 0) {
      if (m = l.value, g !== true || m === null) {
        let p = d + _ * 4, T = f.matrixWorldInverse;
        o.getNormalMatrix(T), (m === null || m.length < p) && (m = new Float32Array(p));
        for (let b = 0, v = d; b !== _; ++b, v += 4) a.copy(u[b]).applyMatrix4(T, o), a.normal.toArray(m, v), m[v + 3] = a.constant;
      }
      l.value = m, l.needsUpdate = true;
    }
    return e.numPlanes = _, e.numIntersection = 0, m;
  }
}
function km(s30) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(a, o) {
    return o === ao ? a.mapping = Mi : o === oo && (a.mapping = Si), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      let o = a.mapping;
      if (o === ao || o === oo) if (e.has(a)) {
        let l = e.get(a).texture;
        return t(l, a.mapping);
      } else {
        let l = a.image;
        if (l && l.height > 0) {
          let c = new Sa(l.height);
          return c.fromEquirectangularTexture(s30, a), e.set(a, c), a.addEventListener("dispose", i), t(c.texture, a.mapping);
        } else return null;
      }
    }
    return a;
  }
  function i(a) {
    let o = a.target;
    o.removeEventListener("dispose", i);
    let l = e.get(o);
    l !== void 0 && (e.delete(o), l.dispose());
  }
  function r() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: n, dispose: r };
}
var _s = 4, tu = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Ai = 20, dc = new yi(), nu = new Ae(), fc = null, pc = 0, mc = 0, gc = false, Ei = (1 + Math.sqrt(5)) / 2,
 gs = 1 / Ei, iu = [new C(-Ei, gs, 0), new C(Ei, gs, 0), new C(-gs, 0, Ei), new C(gs, 0, Ei), new C(0, Ei, -gs), new C(0, Ei, gs), new C(-1,
 1, -1), new C(1, 1, -1), new C(-1, 1, 1), new C(1, 1, 1)], Vm = new C(), vs = class {
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [],
 this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  fromScene(e, t = 0, n = 0.1, i = 100, r = {}) {
    let { size: a = 256, position: o = Vm } = r;
    fc = this._renderer.getRenderTarget(), pc = this._renderer.getActiveCubeFace(), mc = this._renderer.getActiveMipmapLevel(), gc = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false, this._setSize(a);
    let l = this._allocateTargets();
    return l.depthBuffer = true, this._sceneToCubeUV(e, n, i, l, o), t > 0 && this._blur(l, 0, 0, t), this._applyPMREM(l), this._cleanup(l),
 l;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = au(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = ru(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  _setSize(e) {
    this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let e = 0; e < this._lodPlanes.length; e++) this._lodPlanes[e].dispose();
  }
  _cleanup(e) {
    this._renderer.setRenderTarget(fc, pc, mc), this._renderer.xr.enabled = gc, e.scissorTest = false, qo(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === Mi || e.mapping === Si ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4),
 fc = this._renderer.getRenderTarget(), pc = this._renderer.getActiveCubeFace(), mc = this._renderer.getActiveMipmapLevel(), gc = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false;
    let n = t || this._allocateTargets();
    return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    let e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = { magFilter: hn, minFilter: hn, generateMipmaps: false, type: kt,
 format: nn, colorSpace: mi, depthBuffer: false }, i = su(e, t, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = su(e, t, n);
      let { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Gm(r)), this._blurMaterial = Hm(r, e, t);
    }
    return i;
  }
  _compileMaterial(e) {
    let t = new rt(this._lodPlanes[0], e);
    this._renderer.compile(t, dc);
  }
  _sceneToCubeUV(e, t, n, i, r) {
    let l = new Mt(90, 1, t, n), c = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], u = this._renderer, f = u.autoClear, d = u.toneMapping;
    u.getClearColor(nu), u.toneMapping = Vn, u.autoClear = false, u.state.buffers.depth.getReversed() && (u.setRenderTarget(i), u.clearDepth(),
 u.setRenderTarget(null));
    let _ = new ct({ name: "PMREM.Background", side: Ct, depthWrite: false, depthTest: false }), m = new rt(new vt(), _), p = false, T = e.background;
    T ? T.isColor && (_.color.copy(T), e.background = null, p = true) : (_.color.copy(nu), p = true);
    for (let b = 0; b < 6; b++) {
      let v = b % 3;
      v === 0 ? (l.up.set(0, c[b], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x + h[b], r.y, r.z)) : v === 1 ? (l.up.set(0, 0, c[b]), l.position.set(r.x,
 r.y, r.z), l.lookAt(r.x, r.y + h[b], r.z)) : (l.up.set(0, c[b], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y, r.z + h[b]));
      let E = this._cubeSize;
      qo(i, v * E, b > 2 ? E : 0, E, E), u.setRenderTarget(i), p && u.render(m, l), u.render(e, l);
    }
    m.geometry.dispose(), m.material.dispose(), u.toneMapping = d, u.autoClear = f, e.background = T;
  }
  _textureToCubeUV(e, t) {
    let n = this._renderer, i = e.mapping === Mi || e.mapping === Si;
    i ? (this._cubemapMaterial === null && (this._cubemapMaterial = au()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = ru());
    let r = i ? this._cubemapMaterial : this._equirectMaterial, a = new rt(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = e;
    let l = this._cubeSize;
    qo(t, 0, 0, 3 * l, 2 * l), n.setRenderTarget(t), n.render(a, dc);
  }
  _applyPMREM(e) {
    let t = this._renderer, n = t.autoClear;
    t.autoClear = false;
    let i = this._lodPlanes.length;
    for (let r = 1; r < i; r++) {
      let a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = iu[(i - r - 1) % iu.length];
      this._blur(e, r - 1, r, a, o);
    }
    t.autoClear = n;
  }
  _blur(e, t, n, i, r) {
    let a = this._pingPongRenderTarget;
    this._halfBlur(e, a, t, n, i, "latitudinal", r), this._halfBlur(a, e, n, n, i, "longitudinal", r);
  }
  _halfBlur(e, t, n, i, r, a, o) {
    let l = this._renderer, c = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
    let h = 3, u = new rt(this._lodPlanes[i], c), f = c.uniforms, d = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * d) : 2 * Math.PI / (2 * Ai - 1),
 _ = r / g, m = isFinite(r) ? 1 + Math.floor(h * _) : Ai;
    m > Ai && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);
    let p = [], T = 0;
    for (let P = 0; P < Ai; ++P) {
      let D = P / _, M = Math.exp(-D * D / 2);
      p.push(M), P === 0 ? T += M : P < m && (T += 2 * M);
    }
    for (let P = 0; P < p.length; P++) p[P] = p[P] / T;
    f.envMap.value = e.texture, f.samples.value = m, f.weights.value = p, f.latitudinal.value = a === "latitudinal", o && (f.poleAxis.value = o);
    let { _lodMax: b } = this;
    f.dTheta.value = g, f.mipInt.value = b - n;
    let v = this._sizeLods[i], E = 3 * v * (i > b - _s ? i - b + _s : 0), A = 4 * (this._cubeSize - v);
    qo(t, E, A, 3 * v, 2 * v), l.setRenderTarget(t), l.render(u, dc);
  }
};
function Gm(s30) {
  let e = [], t = [], n = [], i = s30, r = s30 - _s + 1 + tu.length;
  for (let a = 0; a < r; a++) {
    let o = Math.pow(2, i);
    t.push(o);
    let l = 1 / o;
    a > s30 - _s ? l = tu[a - s30 + _s - 1] : a === 0 && (l = 0), n.push(l);
    let c = 1 / (o - 2), h = -c, u = 1 + c, f = [h, h, u, h, u, u, h, h, u, u, h, u], d = 6, g = 6, _ = 3, m = 2, p = 1, T = new Float32Array(_ * g * d),
 b = new Float32Array(m * g * d), v = new Float32Array(p * g * d);
    for (let A = 0; A < d; A++) {
      let P = A % 3 * 2 / 3 - 1, D = A > 2 ? 0 : -1, M = [P, D, 0, P + 2 / 3, D, 0, P + 2 / 3, D + 1, 0, P, D, 0, P + 2 / 3, D + 1, 0, P, D + 1,
 0];
      T.set(M, _ * g * A), b.set(f, m * g * A);
      let y = [A, A, A, A, A, A];
      v.set(y, p * g * A);
    }
    let E = new dt();
    E.setAttribute("position", new At(T, _)), E.setAttribute("uv", new At(b, m)), E.setAttribute("faceIndex", new At(v, p)), e.push(E), i > _s && i--;
  }
  return { lodPlanes: e, sizeLods: t, sigmas: n };
}
function su(s30, e, t) {
  let n = new wt(s30, e, t);
  return n.texture.mapping = br, n.texture.name = "PMREM.cubeUv", n.scissorTest = true, n;
}
function qo(s30, e, t, n, i) {
  s30.viewport.set(e, t, n, i), s30.scissor.set(e, t, n, i);
}
function Hm(s30, e, t) {
  let n = new Float32Array(Ai), i = new C(0, 1, 0);
  return new xt({ name: "SphericalGaussianBlur", defines: { n: Ai, CUBEUV_TEXEL_WIDTH: 1 / e, CUBEUV_TEXEL_HEIGHT: 1 / t, CUBEUV_MAX_MIP: `${s30}.0` },
 uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: {
 value: 0 }, poleAxis: { value: i } }, vertexShader: Ec(), fragmentShader: `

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
		`, blending: un, depthTest: false, depthWrite: false });
}
function ru() {
  return new xt({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: Ec(), fragmentShader: `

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
		`, blending: un, depthTest: false, depthWrite: false });
}
function au() {
  return new xt({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: Ec(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: un, depthTest: false, depthWrite: false });
}
function Ec() {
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
function Wm(s30) {
  let e = /* @__PURE__ */ new WeakMap(), t = null;
  function n(o) {
    if (o && o.isTexture) {
      let l = o.mapping, c = l === ao || l === oo, h = l === Mi || l === Si;
      if (c || h) {
        let u = e.get(o), f = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== f) return t === null && (t = new vs(s30)), u = c ? t.fromEquirectangular(o, u) : t.fromCubemap(o,
 u), u.texture.pmremVersion = o.pmremVersion, e.set(o, u), u.texture;
        if (u !== void 0) return u.texture;
        {
          let d = o.image;
          return c && d && d.height > 0 || h && d && i(d) ? (t === null && (t = new vs(s30)), u = c ? t.fromEquirectangular(o) : t.fromCubemap(o),
 u.texture.pmremVersion = o.pmremVersion, e.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return o;
  }
  function i(o) {
    let l = 0, c = 6;
    for (let h = 0; h < c; h++) o[h] !== void 0 && l++;
    return l === c;
  }
  function r(o) {
    let l = o.target;
    l.removeEventListener("dispose", r);
    let c = e.get(l);
    c !== void 0 && (e.delete(l), c.dispose());
  }
  function a() {
    e = /* @__PURE__ */ new WeakMap(), t !== null && (t.dispose(), t = null);
  }
  return { get: n, dispose: a };
}
function Xm(s30) {
  let e = {};
  function t(n) {
    if (e[n] !== void 0) return e[n];
    let i;
    switch (n) {
      case "WEBGL_depth_texture":
        i = s30.getExtension("WEBGL_depth_texture") || s30.getExtension("MOZ_WEBGL_depth_texture") || s30.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        i = s30.getExtension("EXT_texture_filter_anisotropic") || s30.getExtension("MOZ_EXT_texture_filter_anisotropic") || s30.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        i = s30.getExtension("WEBGL_compressed_texture_s3tc") || s30.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || s30.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        i = s30.getExtension("WEBGL_compressed_texture_pvrtc") || s30.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        i = s30.getExtension(n);
    }
    return e[n] = i, i;
  }
  return { has: function(n) {
    return t(n) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"),
 t("WEBGL_render_shared_exponent");
  }, get: function(n) {
    let i = t(n);
    return i === null && Ji("THREE.WebGLRenderer: " + n + " extension not supported."), i;
  } };
}
function qm(s30, e, t, n) {
  let i = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    let f = u.target;
    f.index !== null && e.remove(f.index);
    for (let g in f.attributes) e.remove(f.attributes[g]);
    f.removeEventListener("dispose", a), delete i[f.id];
    let d = r.get(f);
    d && (e.remove(d), r.delete(f)), n.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === true && delete f._maxInstanceCount, t.memory.geometries--;
  }
  function o(u, f) {
    return i[f.id] === true || (f.addEventListener("dispose", a), i[f.id] = true, t.memory.geometries++), f;
  }
  function l(u) {
    let f = u.attributes;
    for (let d in f) e.update(f[d], s30.ARRAY_BUFFER);
  }
  function c(u) {
    let f = [], d = u.index, g = u.attributes.position, _ = 0;
    if (d !== null) {
      let T = d.array;
      _ = d.version;
      for (let b = 0, v = T.length; b < v; b += 3) {
        let E = T[b + 0], A = T[b + 1], P = T[b + 2];
        f.push(E, A, A, P, P, E);
      }
    } else if (g !== void 0) {
      let T = g.array;
      _ = g.version;
      for (let b = 0, v = T.length / 3 - 1; b < v; b += 3) {
        let E = b + 0, A = b + 1, P = b + 2;
        f.push(E, A, A, P, P, E);
      }
    } else return;
    let m = new (ac(f) ? Js : Zs)(f, 1);
    m.version = _;
    let p = r.get(u);
    p && e.remove(p), r.set(u, m);
  }
  function h(u) {
    let f = r.get(u);
    if (f) {
      let d = u.index;
      d !== null && f.version < d.version && c(u);
    } else c(u);
    return r.get(u);
  }
  return { get: o, update: l, getWireframeAttribute: h };
}
function Ym(s30, e, t) {
  let n;
  function i(f) {
    n = f;
  }
  let r, a;
  function o(f) {
    r = f.type, a = f.bytesPerElement;
  }
  function l(f, d) {
    s30.drawElements(n, d, r, f * a), t.update(d, n, 1);
  }
  function c(f, d, g) {
    g !== 0 && (s30.drawElementsInstanced(n, d, r, f * a, g), t.update(d, n, g));
  }
  function h(f, d, g) {
    if (g === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, d, 0, r, f, 0, g);
    let m = 0;
    for (let p = 0; p < g; p++) m += d[p];
    t.update(m, n, 1);
  }
  function u(f, d, g, _) {
    if (g === 0) return;
    let m = e.get("WEBGL_multi_draw");
    if (m === null) for (let p = 0; p < f.length; p++) c(f[p] / a, d[p], _[p]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, d, 0, r, f, 0, _, 0, g);
      let p = 0;
      for (let T = 0; T < g; T++) p += d[T] * _[T];
      t.update(p, n, 1);
    }
  }
  this.setMode = i, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function Zm(s30) {
  let e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, a, o) {
    switch (t.calls++, a) {
      case s30.TRIANGLES:
        t.triangles += o * (r / 3);
        break;
      case s30.LINES:
        t.lines += o * (r / 2);
        break;
      case s30.LINE_STRIP:
        t.lines += o * (r - 1);
        break;
      case s30.LINE_LOOP:
        t.lines += o * r;
        break;
      case s30.POINTS:
        t.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function i() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: true, reset: i, update: n };
}
function Jm(s30, e, t) {
  let n = /* @__PURE__ */ new WeakMap(), i = new Qe();
  function r(a, o, l) {
    let c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0,
 f = n.get(o);
    if (f === void 0 || f.count !== u) {
      let M = function() {
        P.dispose(), n.delete(o), o.removeEventListener("dispose", M);
      };
      f !== void 0 && f.texture.dispose();
      let d = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, _ = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [],
 p = o.morphAttributes.normal || [], T = o.morphAttributes.color || [], b = 0;
      d === true && (b = 1), g === true && (b = 2), _ === true && (b = 3);
      let v = o.attributes.position.count * b, E = 1;
      v > e.maxTextureSize && (E = Math.ceil(v / e.maxTextureSize), v = e.maxTextureSize);
      let A = new Float32Array(v * E * 4 * u), P = new Xs(A, v, E, u);
      P.type = pn, P.needsUpdate = true;
      let D = b * 4;
      for (let y = 0; y < u; y++) {
        let I = m[y], U = p[y], O = T[y], G = v * E * 4 * y;
        for (let q = 0; q < I.count; q++) {
          let H = q * D;
          d === true && (i.fromBufferAttribute(I, q), A[G + H + 0] = i.x, A[G + H + 1] = i.y, A[G + H + 2] = i.z, A[G + H + 3] = 0), g === true && (i.fromBufferAttribute(U,
 q), A[G + H + 4] = i.x, A[G + H + 5] = i.y, A[G + H + 6] = i.z, A[G + H + 7] = 0), _ === true && (i.fromBufferAttribute(O, q), A[G + H + 8] = i.x,
 A[G + H + 9] = i.y, A[G + H + 10] = i.z, A[G + H + 11] = O.itemSize === 4 ? i.w : 1);
        }
      }
      f = { count: u, texture: P, size: new Q(v, E) }, n.set(o, f), o.addEventListener("dispose", M);
    }
    if (a.isInstancedMesh === true && a.morphTexture !== null) l.getUniforms().setValue(s30, "morphTexture", a.morphTexture, t);
    else {
      let d = 0;
      for (let _ = 0; _ < c.length; _++) d += c[_];
      let g = o.morphTargetsRelative ? 1 : 1 - d;
      l.getUniforms().setValue(s30, "morphTargetBaseInfluence", g), l.getUniforms().setValue(s30, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(s30, "morphTargetsTexture", f.texture, t), l.getUniforms().setValue(s30, "morphTargetsTextureSize", f.size);
  }
  return { update: r };
}
function $m(s30, e, t, n) {
  let i = /* @__PURE__ */ new WeakMap();
  function r(l) {
    let c = n.render.frame, h = l.geometry, u = e.get(l, h);
    if (i.get(u) !== c && (e.update(u), i.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === false && l.addEventListener("dispose",
 o), i.get(l) !== c && (t.update(l.instanceMatrix, s30.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, s30.ARRAY_BUFFER),
 i.set(l, c))), l.isSkinnedMesh) {
      let f = l.skeleton;
      i.get(f) !== c && (f.update(), i.set(f, c));
    }
    return u;
  }
  function a() {
    i = /* @__PURE__ */ new WeakMap();
  }
  function o(l) {
    let c = l.target;
    c.removeEventListener("dispose", o), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
  }
  return { update: r, dispose: a };
}
var wu = new Ft(), ou = new ir(1, 1), Eu = new Xs(), Au = new ya(), Cu = new Ks(), lu = [], cu = [], hu = new Float32Array(16), uu = new Float32Array(9),
 du = new Float32Array(4);
function ys(s30, e, t) {
  let n = s30[0];
  if (n <= 0 || n > 0) return s30;
  let i = e * t, r = lu[i];
  if (r === void 0 && (r = new Float32Array(i), lu[i] = r), e !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== e; ++a) o += t, s30[a].toArray(r, o);
  }
  return r;
}
function St(s30, e) {
  if (s30.length !== e.length) return false;
  for (let t = 0, n = s30.length; t < n; t++) if (s30[t] !== e[t]) return false;
  return true;
}
function bt(s30, e) {
  for (let t = 0, n = e.length; t < n; t++) s30[t] = e[t];
}
function Jo(s30, e) {
  let t = cu[e];
  t === void 0 && (t = new Int32Array(e), cu[e] = t);
  for (let n = 0; n !== e; ++n) t[n] = s30.allocateTextureUnit();
  return t;
}
function Km(s30, e) {
  let t = this.cache;
  t[0] !== e && (s30.uniform1f(this.addr, e), t[0] = e);
}
function Qm(s30, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (s30.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (St(t, e)) return;
    s30.uniform2fv(this.addr, e), bt(t, e);
  }
}
function jm(s30, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (s30.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (s30.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g,
 t[2] = e.b);
  else {
    if (St(t, e)) return;
    s30.uniform3fv(this.addr, e), bt(t, e);
  }
}
function eg(s30, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (s30.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (St(t, e)) return;
    s30.uniform4fv(this.addr, e), bt(t, e);
  }
}
function tg(s30, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (St(t, e)) return;
    s30.uniformMatrix2fv(this.addr, false, e), bt(t, e);
  } else {
    if (St(t, n)) return;
    du.set(n), s30.uniformMatrix2fv(this.addr, false, du), bt(t, n);
  }
}
function ng(s30, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (St(t, e)) return;
    s30.uniformMatrix3fv(this.addr, false, e), bt(t, e);
  } else {
    if (St(t, n)) return;
    uu.set(n), s30.uniformMatrix3fv(this.addr, false, uu), bt(t, n);
  }
}
function ig(s30, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (St(t, e)) return;
    s30.uniformMatrix4fv(this.addr, false, e), bt(t, e);
  } else {
    if (St(t, n)) return;
    hu.set(n), s30.uniformMatrix4fv(this.addr, false, hu), bt(t, n);
  }
}
function sg(s30, e) {
  let t = this.cache;
  t[0] !== e && (s30.uniform1i(this.addr, e), t[0] = e);
}
function rg(s30, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (s30.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (St(t, e)) return;
    s30.uniform2iv(this.addr, e), bt(t, e);
  }
}
function ag(s30, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (s30.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (St(t, e)) return;
    s30.uniform3iv(this.addr, e), bt(t, e);
  }
}
function og(s30, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (s30.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (St(t, e)) return;
    s30.uniform4iv(this.addr, e), bt(t, e);
  }
}
function lg(s30, e) {
  let t = this.cache;
  t[0] !== e && (s30.uniform1ui(this.addr, e), t[0] = e);
}
function cg(s30, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (s30.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (St(t, e)) return;
    s30.uniform2uiv(this.addr, e), bt(t, e);
  }
}
function hg(s30, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (s30.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (St(t, e)) return;
    s30.uniform3uiv(this.addr, e), bt(t, e);
  }
}
function ug(s30, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (s30.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (St(t, e)) return;
    s30.uniform4uiv(this.addr, e), bt(t, e);
  }
}
function dg(s30, e, t) {
  let n = this.cache, i = t.allocateTextureUnit();
  n[0] !== i && (s30.uniform1i(this.addr, i), n[0] = i);
  let r;
  this.type === s30.SAMPLER_2D_SHADOW ? (ou.compareFunction = ic, r = ou) : r = wu, t.setTexture2D(e || r, i);
}
function fg(s30, e, t) {
  let n = this.cache, i = t.allocateTextureUnit();
  n[0] !== i && (s30.uniform1i(this.addr, i), n[0] = i), t.setTexture3D(e || Au, i);
}
function pg(s30, e, t) {
  let n = this.cache, i = t.allocateTextureUnit();
  n[0] !== i && (s30.uniform1i(this.addr, i), n[0] = i), t.setTextureCube(e || Cu, i);
}
function mg(s30, e, t) {
  let n = this.cache, i = t.allocateTextureUnit();
  n[0] !== i && (s30.uniform1i(this.addr, i), n[0] = i), t.setTexture2DArray(e || Eu, i);
}
function gg(s30) {
  switch (s30) {
    case 5126:
      return Km;
    case 35664:
      return Qm;
    case 35665:
      return jm;
    case 35666:
      return eg;
    case 35674:
      return tg;
    case 35675:
      return ng;
    case 35676:
      return ig;
    case 5124:
    case 35670:
      return sg;
    case 35667:
    case 35671:
      return rg;
    case 35668:
    case 35672:
      return ag;
    case 35669:
    case 35673:
      return og;
    case 5125:
      return lg;
    case 36294:
      return cg;
    case 36295:
      return hg;
    case 36296:
      return ug;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return dg;
    case 35679:
    case 36299:
    case 36307:
      return fg;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return pg;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return mg;
  }
}
function _g(s30, e) {
  s30.uniform1fv(this.addr, e);
}
function xg(s30, e) {
  let t = ys(e, this.size, 2);
  s30.uniform2fv(this.addr, t);
}
function vg(s30, e) {
  let t = ys(e, this.size, 3);
  s30.uniform3fv(this.addr, t);
}
function yg(s30, e) {
  let t = ys(e, this.size, 4);
  s30.uniform4fv(this.addr, t);
}
function Mg(s30, e) {
  let t = ys(e, this.size, 4);
  s30.uniformMatrix2fv(this.addr, false, t);
}
function Sg(s30, e) {
  let t = ys(e, this.size, 9);
  s30.uniformMatrix3fv(this.addr, false, t);
}
function bg(s30, e) {
  let t = ys(e, this.size, 16);
  s30.uniformMatrix4fv(this.addr, false, t);
}
function Tg(s30, e) {
  s30.uniform1iv(this.addr, e);
}
function wg(s30, e) {
  s30.uniform2iv(this.addr, e);
}
function Eg(s30, e) {
  s30.uniform3iv(this.addr, e);
}
function Ag(s30, e) {
  s30.uniform4iv(this.addr, e);
}
function Cg(s30, e) {
  s30.uniform1uiv(this.addr, e);
}
function Rg(s30, e) {
  s30.uniform2uiv(this.addr, e);
}
function Ig(s30, e) {
  s30.uniform3uiv(this.addr, e);
}
function Pg(s30, e) {
  s30.uniform4uiv(this.addr, e);
}
function Dg(s30, e, t) {
  let n = this.cache, i = e.length, r = Jo(t, i);
  St(n, r) || (s30.uniform1iv(this.addr, r), bt(n, r));
  for (let a = 0; a !== i; ++a) t.setTexture2D(e[a] || wu, r[a]);
}
function Lg(s30, e, t) {
  let n = this.cache, i = e.length, r = Jo(t, i);
  St(n, r) || (s30.uniform1iv(this.addr, r), bt(n, r));
  for (let a = 0; a !== i; ++a) t.setTexture3D(e[a] || Au, r[a]);
}
function Ug(s30, e, t) {
  let n = this.cache, i = e.length, r = Jo(t, i);
  St(n, r) || (s30.uniform1iv(this.addr, r), bt(n, r));
  for (let a = 0; a !== i; ++a) t.setTextureCube(e[a] || Cu, r[a]);
}
function Ng(s30, e, t) {
  let n = this.cache, i = e.length, r = Jo(t, i);
  St(n, r) || (s30.uniform1iv(this.addr, r), bt(n, r));
  for (let a = 0; a !== i; ++a) t.setTexture2DArray(e[a] || Eu, r[a]);
}
function Fg(s30) {
  switch (s30) {
    case 5126:
      return _g;
    case 35664:
      return xg;
    case 35665:
      return vg;
    case 35666:
      return yg;
    case 35674:
      return Mg;
    case 35675:
      return Sg;
    case 35676:
      return bg;
    case 5124:
    case 35670:
      return Tg;
    case 35667:
    case 35671:
      return wg;
    case 35668:
    case 35672:
      return Eg;
    case 35669:
    case 35673:
      return Ag;
    case 5125:
      return Cg;
    case 36294:
      return Rg;
    case 36295:
      return Ig;
    case 36296:
      return Pg;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Dg;
    case 35679:
    case 36299:
    case 36307:
      return Lg;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Ug;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Ng;
  }
}
var xc = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = gg(t.type);
  }
}, vc = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = Fg(t.type);
  }
}, yc = class {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    let i = this.seq;
    for (let r = 0, a = i.length; r !== a; ++r) {
      let o = i[r];
      o.setValue(e, t[o.id], n);
    }
  }
}, _c = /(\w+)(\])?(\[|\.)?/g;
function fu(s30, e) {
  s30.seq.push(e), s30.map[e.id] = e;
}
function Bg(s30, e, t) {
  let n = s30.name, i = n.length;
  for (_c.lastIndex = 0; ; ) {
    let r = _c.exec(n), a = _c.lastIndex, o = r[1], l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === i) {
      fu(t, c === void 0 ? new xc(o, s30, e) : new vc(o, s30, e));
      break;
    } else {
      let u = t.map[o];
      u === void 0 && (u = new yc(o), fu(t, u)), t = u;
    }
  }
}
var xs = class {
  constructor(e, t) {
    this.seq = [], this.map = {};
    let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; ++i) {
      let r = e.getActiveUniform(t, i), a = e.getUniformLocation(t, r.name);
      Bg(r, a, this);
    }
  }
  setValue(e, t, n, i) {
    let r = this.map[t];
    r !== void 0 && r.setValue(e, n, i);
  }
  setOptional(e, t, n) {
    let i = t[n];
    i !== void 0 && this.setValue(e, n, i);
  }
  static upload(e, t, n, i) {
    for (let r = 0, a = t.length; r !== a; ++r) {
      let o = t[r], l = n[o.id];
      l.needsUpdate !== false && o.setValue(e, l.value, i);
    }
  }
  static seqWithValue(e, t) {
    let n = [];
    for (let i = 0, r = e.length; i !== r; ++i) {
      let a = e[i];
      a.id in t && n.push(a);
    }
    return n;
  }
};
function pu(s30, e, t) {
  let n = s30.createShader(e);
  return s30.shaderSource(n, t), s30.compileShader(n), n;
}
var Og = 37297, zg = 0;
function kg(s30, e) {
  let t = s30.split(`
`), n = [], i = Math.max(e - 6, 0), r = Math.min(e + 6, t.length);
  for (let a = i; a < r; a++) {
    let o = a + 1;
    n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
  }
  return n.join(`
`);
}
var mu = new Ve();
function Vg(s30) {
  Ze._getMatrix(mu, Ze.workingColorSpace, s30);
  let e = `mat3( ${mu.elements.map((t) => t.toFixed(4))} )`;
  switch (Ze.getTransfer(s30)) {
    case Gs:
      return [e, "LinearTransferOETF"];
    case je:
      return [e, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", s30), [e, "LinearTransferOETF"];
  }
}
function gu(s30, e, t) {
  let n = s30.getShaderParameter(e, s30.COMPILE_STATUS), r = (s30.getShaderInfoLog(e) || "").trim();
  if (n && r === "") return "";
  let a = /ERROR: 0:(\d+)/.exec(r);
  if (a) {
    let o = parseInt(a[1]);
    return t.toUpperCase() + `

` + r + `

` + kg(s30.getShaderSource(e), o);
  } else return r;
}
function Gg(s30, e) {
  let t = Vg(e);
  return [`vec4 ${s30}( vec4 value ) {`, `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`, "}"].join(`
`);
}
function Hg(s30, e) {
  let t;
  switch (e) {
    case eo:
      t = "Linear";
      break;
    case to:
      t = "Reinhard";
      break;
    case no:
      t = "Cineon";
      break;
    case ds:
      t = "ACESFilmic";
      break;
    case so:
      t = "AgX";
      break;
    case ro:
      t = "Neutral";
      break;
    case io:
      t = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
  }
  return "vec3 " + s30 + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
var Yo = new C();
function Wg() {
  Ze.getLuminanceCoefficients(Yo);
  let s30 = Yo.x.toFixed(4), e = Yo.y.toFixed(4), t = Yo.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${s30}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function Xg(s30) {
  return [s30.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", s30.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Ir).join(`
`);
}
function qg(s30) {
  let e = [];
  for (let t in s30) {
    let n = s30[t];
    n !== false && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function Yg(s30, e) {
  let t = {}, n = s30.getProgramParameter(e, s30.ACTIVE_ATTRIBUTES);
  for (let i = 0; i < n; i++) {
    let r = s30.getActiveAttrib(e, i), a = r.name, o = 1;
    r.type === s30.FLOAT_MAT2 && (o = 2), r.type === s30.FLOAT_MAT3 && (o = 3), r.type === s30.FLOAT_MAT4 && (o = 4), t[a] = { type: r.type,
 location: s30.getAttribLocation(e, a), locationSize: o };
  }
  return t;
}
function Ir(s30) {
  return s30 !== "";
}
function _u(s30, e) {
  let t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return s30.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,
 t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
 e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,
 e.numPointLightShadows);
}
function xu(s30, e) {
  return s30.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
var Zg = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Mc(s30) {
  return s30.replace(Zg, $g);
}
var Jg = /* @__PURE__ */ new Map();
function $g(s30, e) {
  let t = We[e];
  if (t === void 0) {
    let n = Jg.get(e);
    if (n !== void 0) t = We[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
    else throw new Error("Can not resolve #include <" + e + ">");
  }
  return Mc(t);
}
var Kg = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function vu(s30) {
  return s30.replace(Kg, Qg);
}
function Qg(s30, e, t, n) {
  let i = "";
  for (let r = parseInt(e); r < parseInt(t); r++) i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return i;
}
function yu(s30) {
  let e = `precision ${s30.precision} float;
	precision ${s30.precision} int;
	precision ${s30.precision} sampler2D;
	precision ${s30.precision} samplerCube;
	precision ${s30.precision} sampler3D;
	precision ${s30.precision} sampler2DArray;
	precision ${s30.precision} sampler2DShadow;
	precision ${s30.precision} samplerCubeShadow;
	precision ${s30.precision} sampler2DArrayShadow;
	precision ${s30.precision} isampler2D;
	precision ${s30.precision} isampler3D;
	precision ${s30.precision} isamplerCube;
	precision ${s30.precision} isampler2DArray;
	precision ${s30.precision} usampler2D;
	precision ${s30.precision} usampler3D;
	precision ${s30.precision} usamplerCube;
	precision ${s30.precision} usampler2DArray;
	`;
  return s30.precision === "highp" ? e += `
#define HIGH_PRECISION` : s30.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : s30.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
function jg(s30) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return s30.shadowMapType === ql ? e = "SHADOWMAP_TYPE_PCF" : s30.shadowMapType === ph ? e = "SHADOWMAP_TYPE_PCF_SOFT" : s30.shadowMapType === Tn && (e = "SHADOWMAP_TYPE_VSM"),
 e;
}
function e_(s30) {
  let e = "ENVMAP_TYPE_CUBE";
  if (s30.envMap) switch (s30.envMapMode) {
    case Mi:
    case Si:
      e = "ENVMAP_TYPE_CUBE";
      break;
    case br:
      e = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return e;
}
function t_(s30) {
  let e = "ENVMAP_MODE_REFLECTION";
  return s30.envMap && s30.envMapMode === Si && (e = "ENVMAP_MODE_REFRACTION"), e;
}
function n_(s30) {
  let e = "ENVMAP_BLENDING_NONE";
  if (s30.envMap) switch (s30.combine) {
    case Sr:
      e = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case Lh:
      e = "ENVMAP_BLENDING_MIX";
      break;
    case Uh:
      e = "ENVMAP_BLENDING_ADD";
      break;
  }
  return e;
}
function i_(s30) {
  let e = s30.envMapCubeUVHeight;
  if (e === null) return null;
  let t = Math.log2(e) - 2, n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: n, maxMip: t };
}
function s_(s30, e, t, n) {
  let i = s30.getContext(), r = t.defines, a = t.vertexShader, o = t.fragmentShader, l = jg(t), c = e_(t), h = t_(t), u = n_(t), f = i_(t), d = Xg(t),
 g = qg(r), _ = i.createProgram(), m, p, T = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (m = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(Ir).join(`
`), m.length > 0 && (m += `
`), p = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(Ir).join(`
`), p.length > 0 && (p += `
`)) : (m = [yu(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
 t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "",
 t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "",
 t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + h : "",
 t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "",
 t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
 t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
 t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
 t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "",
 t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
 t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "",
 t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
 t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
 t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
 t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "",
 t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
 t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
 t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "",
 t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "",
 t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "",
 t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "",
 t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "",
 t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "",
 t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "",
 t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "",
 t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "",
 t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "",
 t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "",
 t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
 t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;",
 "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING",
 "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH",
 "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1",
 "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT",
 "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;",
 "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(Ir).join(`
`), p = [yu(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.useFog && t.fog ? "#define USE_FOG" : "",
 t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "",
 t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + c : "", t.envMap ? "#define " + h : "", t.envMap ? "#define " + u : "", f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
 f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "", f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "",
 t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
 t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "",
 t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
 t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "",
 t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
 t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
 t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "",
 t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
 t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
 t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor || t.batchingColor ? "#define USE_COLOR" : "",
 t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "",
 t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "",
 t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
 t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
 t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;",
 "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== Vn ? "#define TONE_MAPPING" : "", t.toneMapping !== Vn ? We.tonemapping_pars_fragment : "",
 t.toneMapping !== Vn ? Hg("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", We.colorspace_pars_fragment,
 Gg("linearToOutputTexel", t.outputColorSpace), Wg(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(Ir).join(`
`)), a = Mc(a), a = _u(a, t), a = xu(a, t), o = Mc(o), o = _u(o, t), o = xu(o, t), a = vu(a), o = vu(o), t.isRawShaderMaterial !== true && (T = `#version 300 es
`, m = [d, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + m, p = ["#define varying in", t.glslVersion === rc ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === rc ? "" : "#define gl_FragColor pc_fragColor",
 "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod",
 "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad",
 "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + p);
  let b = T + m + a, v = T + p + o, E = pu(i, i.VERTEX_SHADER, b), A = pu(i, i.FRAGMENT_SHADER, v);
  i.attachShader(_, E), i.attachShader(_, A), t.index0AttributeName !== void 0 ? i.bindAttribLocation(_, 0, t.index0AttributeName) : t.morphTargets === true && i.bindAttribLocation(_,
 0, "position"), i.linkProgram(_);
  function P(I) {
    if (s30.debug.checkShaderErrors) {
      let U = i.getProgramInfoLog(_) || "", O = i.getShaderInfoLog(E) || "", G = i.getShaderInfoLog(A) || "", q = U.trim(), H = O.trim(), ne = G.trim(),
 W = true, ue = true;
      if (i.getProgramParameter(_, i.LINK_STATUS) === false) if (W = false, typeof s30.debug.onShaderError == "function") s30.debug.onShaderError(i,
 _, E, A);
      else {
        let _e = gu(i, E, "vertex"), ye = gu(i, A, "fragment");
        console.error("THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(_, i.VALIDATE_STATUS) + `

Material Name: ` + I.name + `
Material Type: ` + I.type + `

Program Info Log: ` + q + `
` + _e + `
` + ye);
      }
      else q !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", q) : (H === "" || ne === "") && (ue = false);
      ue && (I.diagnostics = { runnable: W, programLog: q, vertexShader: { log: H, prefix: m }, fragmentShader: { log: ne, prefix: p } });
    }
    i.deleteShader(E), i.deleteShader(A), D = new xs(i, _), M = Yg(i, _);
  }
  let D;
  this.getUniforms = function() {
    return D === void 0 && P(this), D;
  };
  let M;
  this.getAttributes = function() {
    return M === void 0 && P(this), M;
  };
  let y = t.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return y === false && (y = i.getProgramParameter(_, Og)), y;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(_), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = zg++, this.cacheKey = e, this.usedTimes = 1, this.program = _, this.vertexShader = E,
 this.fragmentShader = A, this;
}
var r_ = 0, Sc = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e) {
    let t = e.vertexShader, n = e.fragmentShader, i = this._getShaderStage(t), r = this._getShaderStage(n), a = this._getShaderCacheForMaterial(e);
    return a.has(i) === false && (a.add(i), i.usedTimes++), a.has(r) === false && (a.add(r), r.usedTimes++), this;
  }
  remove(e) {
    let t = this.materialCache.get(e);
    for (let n of t) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderID(e) {
    return this._getShaderStage(e.vertexShader).id;
  }
  getFragmentShaderID(e) {
    return this._getShaderStage(e.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    let t = this.materialCache, n = t.get(e);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
  }
  _getShaderStage(e) {
    let t = this.shaderCache, n = t.get(e);
    return n === void 0 && (n = new bc(e), t.set(e, n)), n;
  }
}, bc = class {
  constructor(e) {
    this.id = r_++, this.code = e, this.usedTimes = 0;
  }
};
function a_(s30, e, t, n, i, r, a) {
  let o = new Ys(), l = new Sc(), c = /* @__PURE__ */ new Set(), h = [], u = i.logarithmicDepthBuffer, f = i.vertexTextures, d = i.precision,
 g = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert",
 MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap",
 LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function _(M) {
    return c.add(M), M === 0 ? "uv" : `uv${M}`;
  }
  function m(M, y, I, U, O) {
    let G = U.fog, q = O.geometry, H = M.isMeshStandardMaterial ? U.environment : null, ne = (M.isMeshStandardMaterial ? t : e).get(M.envMap || H),
 W = ne && ne.mapping === br ? ne.image.height : null, ue = g[M.type];
    M.precision !== null && (d = i.getMaxPrecision(M.precision), d !== M.precision && console.warn("THREE.WebGLProgram.getParameters:", M.precision,
 "not supported, using", d, "instead."));
    let _e = q.morphAttributes.position || q.morphAttributes.normal || q.morphAttributes.color, ye = _e !== void 0 ? _e.length : 0, ke = 0;
    q.morphAttributes.position !== void 0 && (ke = 1), q.morphAttributes.normal !== void 0 && (ke = 2), q.morphAttributes.color !== void 0 && (ke = 3);
    let Je, nt, $e, Y;
    if (ue) {
      let tt = wn[ue];
      Je = tt.vertexShader, nt = tt.fragmentShader;
    } else Je = M.vertexShader, nt = M.fragmentShader, l.update(M), $e = l.getVertexShaderID(M), Y = l.getFragmentShaderID(M);
    let te = s30.getRenderTarget(), ve = s30.state.buffers.depth.getReversed(), Ie = O.isInstancedMesh === true, be = O.isBatchedMesh === true,
 qe = !!M.map, ot = !!M.matcap, R = !!ne, ee = !!M.aoMap, $ = !!M.lightMap, J = !!M.bumpMap, Z = !!M.normalMap, ce = !!M.displacementMap, ie = !!M.emissiveMap,
 he = !!M.metalnessMap, Oe = !!M.roughnessMap, Be = M.anisotropy > 0, w = M.clearcoat > 0, x = M.dispersion > 0, B = M.iridescence > 0, V = M.sheen > 0,
 j = M.transmission > 0, X = Be && !!M.anisotropyMap, Ce = w && !!M.clearcoatMap, le = w && !!M.clearcoatNormalMap, Te = w && !!M.clearcoatRoughnessMap,
 we = B && !!M.iridescenceMap, se = B && !!M.iridescenceThicknessMap, ge = V && !!M.sheenColorMap, Ne = V && !!M.sheenRoughnessMap, Re = !!M.specularMap,
 pe = !!M.specularColorMap, Ge = !!M.specularIntensityMap, L = j && !!M.transmissionMap, oe = j && !!M.thicknessMap, de = !!M.gradientMap, Me = !!M.alphaMap,
 re = M.alphaTest > 0, K = !!M.alphaHash, Ee = !!M.extensions, ze = Vn;
    M.toneMapped && (te === null || te.isXRRenderTarget === true) && (ze = s30.toneMapping);
    let lt = { shaderID: ue, shaderType: M.type, shaderName: M.name, vertexShader: Je, fragmentShader: nt, defines: M.defines, customVertexShaderID: $e,
 customFragmentShaderID: Y, isRawShaderMaterial: M.isRawShaderMaterial === true, glslVersion: M.glslVersion, precision: d, batching: be, batchingColor: be && O._colorsTexture !== null,
 instancing: Ie, instancingColor: Ie && O.instanceColor !== null, instancingMorph: Ie && O.morphTexture !== null, supportsVertexTextures: f,
 outputColorSpace: te === null ? s30.outputColorSpace : te.isXRRenderTarget === true ? te.texture.colorSpace : mi, alphaToCoverage: !!M.alphaToCoverage,
 map: qe, matcap: ot, envMap: R, envMapMode: R && ne.mapping, envMapCubeUVHeight: W, aoMap: ee, lightMap: $, bumpMap: J, normalMap: Z, displacementMap: f && ce,
 emissiveMap: ie, normalMapObjectSpace: Z && M.normalMapType === Oh, normalMapTangentSpace: Z && M.normalMapType === Rr, metalnessMap: he, roughnessMap: Oe,
 anisotropy: Be, anisotropyMap: X, clearcoat: w, clearcoatMap: Ce, clearcoatNormalMap: le, clearcoatRoughnessMap: Te, dispersion: x, iridescence: B,
 iridescenceMap: we, iridescenceThicknessMap: se, sheen: V, sheenColorMap: ge, sheenRoughnessMap: Ne, specularMap: Re, specularColorMap: pe,
 specularIntensityMap: Ge, transmission: j, transmissionMap: L, thicknessMap: oe, gradientMap: de, opaque: M.transparent === false && M.blending === fi && M.alphaToCoverage === false,
 alphaMap: Me, alphaTest: re, alphaHash: K, combine: M.combine, mapUv: qe && _(M.map.channel), aoMapUv: ee && _(M.aoMap.channel), lightMapUv: $ && _(M.lightMap.channel),
 bumpMapUv: J && _(M.bumpMap.channel), normalMapUv: Z && _(M.normalMap.channel), displacementMapUv: ce && _(M.displacementMap.channel), emissiveMapUv: ie && _(M.emissiveMap.channel),
 metalnessMapUv: he && _(M.metalnessMap.channel), roughnessMapUv: Oe && _(M.roughnessMap.channel), anisotropyMapUv: X && _(M.anisotropyMap.channel),
 clearcoatMapUv: Ce && _(M.clearcoatMap.channel), clearcoatNormalMapUv: le && _(M.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: Te && _(M.clearcoatRoughnessMap.channel),
 iridescenceMapUv: we && _(M.iridescenceMap.channel), iridescenceThicknessMapUv: se && _(M.iridescenceThicknessMap.channel), sheenColorMapUv: ge && _(M.sheenColorMap.channel),
 sheenRoughnessMapUv: Ne && _(M.sheenRoughnessMap.channel), specularMapUv: Re && _(M.specularMap.channel), specularColorMapUv: pe && _(M.specularColorMap.channel),
 specularIntensityMapUv: Ge && _(M.specularIntensityMap.channel), transmissionMapUv: L && _(M.transmissionMap.channel), thicknessMapUv: oe && _(M.thicknessMap.channel),
 alphaMapUv: Me && _(M.alphaMap.channel), vertexTangents: !!q.attributes.tangent && (Z || Be), vertexColors: M.vertexColors, vertexAlphas: M.vertexColors === true && !!q.attributes.color && q.attributes.color.itemSize === 4,
 pointsUvs: O.isPoints === true && !!q.attributes.uv && (qe || Me), fog: !!G, useFog: M.fog === true, fogExp2: !!G && G.isFogExp2, flatShading: M.flatShading === true && M.wireframe === false,
 sizeAttenuation: M.sizeAttenuation === true, logarithmicDepthBuffer: u, reversedDepthBuffer: ve, skinning: O.isSkinnedMesh === true, morphTargets: q.morphAttributes.position !== void 0,
 morphNormals: q.morphAttributes.normal !== void 0, morphColors: q.morphAttributes.color !== void 0, morphTargetsCount: ye, morphTextureStride: ke,
 numDirLights: y.directional.length, numPointLights: y.point.length, numSpotLights: y.spot.length, numSpotLightMaps: y.spotLightMap.length, numRectAreaLights: y.rectArea.length,
 numHemiLights: y.hemi.length, numDirLightShadows: y.directionalShadowMap.length, numPointLightShadows: y.pointShadowMap.length, numSpotLightShadows: y.spotShadowMap.length,
 numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps, numLightProbes: y.numLightProbes, numClippingPlanes: a.numPlanes, numClipIntersection: a.numIntersection,
 dithering: M.dithering, shadowMapEnabled: s30.shadowMap.enabled && I.length > 0, shadowMapType: s30.shadowMap.type, toneMapping: ze, decodeVideoTexture: qe && M.map.isVideoTexture === true && Ze.getTransfer(M.map.colorSpace) === je,
 decodeVideoTextureEmissive: ie && M.emissiveMap.isVideoTexture === true && Ze.getTransfer(M.emissiveMap.colorSpace) === je, premultipliedAlpha: M.premultipliedAlpha,
 doubleSided: M.side === Zt, flipSided: M.side === Ct, useDepthPacking: M.depthPacking >= 0, depthPacking: M.depthPacking || 0, index0AttributeName: M.index0AttributeName,
 extensionClipCullDistance: Ee && M.extensions.clipCullDistance === true && n.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Ee && M.extensions.multiDraw === true || be) && n.has("WEBGL_multi_draw"),
 rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"), customProgramCacheKey: M.customProgramCacheKey() };
    return lt.vertexUv1s = c.has(1), lt.vertexUv2s = c.has(2), lt.vertexUv3s = c.has(3), c.clear(), lt;
  }
  function p(M) {
    let y = [];
    if (M.shaderID ? y.push(M.shaderID) : (y.push(M.customVertexShaderID), y.push(M.customFragmentShaderID)), M.defines !== void 0) for (let I in M.defines) y.push(I),
 y.push(M.defines[I]);
    return M.isRawShaderMaterial === false && (T(y, M), b(y, M), y.push(s30.outputColorSpace)), y.push(M.customProgramCacheKey), y.join();
  }
  function T(M, y) {
    M.push(y.precision), M.push(y.outputColorSpace), M.push(y.envMapMode), M.push(y.envMapCubeUVHeight), M.push(y.mapUv), M.push(y.alphaMapUv),
 M.push(y.lightMapUv), M.push(y.aoMapUv), M.push(y.bumpMapUv), M.push(y.normalMapUv), M.push(y.displacementMapUv), M.push(y.emissiveMapUv), M.push(y.metalnessMapUv),
 M.push(y.roughnessMapUv), M.push(y.anisotropyMapUv), M.push(y.clearcoatMapUv), M.push(y.clearcoatNormalMapUv), M.push(y.clearcoatRoughnessMapUv),
 M.push(y.iridescenceMapUv), M.push(y.iridescenceThicknessMapUv), M.push(y.sheenColorMapUv), M.push(y.sheenRoughnessMapUv), M.push(y.specularMapUv),
 M.push(y.specularColorMapUv), M.push(y.specularIntensityMapUv), M.push(y.transmissionMapUv), M.push(y.thicknessMapUv), M.push(y.combine), M.push(y.fogExp2),
 M.push(y.sizeAttenuation), M.push(y.morphTargetsCount), M.push(y.morphAttributeCount), M.push(y.numDirLights), M.push(y.numPointLights), M.push(y.numSpotLights),
 M.push(y.numSpotLightMaps), M.push(y.numHemiLights), M.push(y.numRectAreaLights), M.push(y.numDirLightShadows), M.push(y.numPointLightShadows),
 M.push(y.numSpotLightShadows), M.push(y.numSpotLightShadowsWithMaps), M.push(y.numLightProbes), M.push(y.shadowMapType), M.push(y.toneMapping),
 M.push(y.numClippingPlanes), M.push(y.numClipIntersection), M.push(y.depthPacking);
  }
  function b(M, y) {
    o.disableAll(), y.supportsVertexTextures && o.enable(0), y.instancing && o.enable(1), y.instancingColor && o.enable(2), y.instancingMorph && o.enable(3),
 y.matcap && o.enable(4), y.envMap && o.enable(5), y.normalMapObjectSpace && o.enable(6), y.normalMapTangentSpace && o.enable(7), y.clearcoat && o.enable(8),
 y.iridescence && o.enable(9), y.alphaTest && o.enable(10), y.vertexColors && o.enable(11), y.vertexAlphas && o.enable(12), y.vertexUv1s && o.enable(13),
 y.vertexUv2s && o.enable(14), y.vertexUv3s && o.enable(15), y.vertexTangents && o.enable(16), y.anisotropy && o.enable(17), y.alphaHash && o.enable(18),
 y.batching && o.enable(19), y.dispersion && o.enable(20), y.batchingColor && o.enable(21), y.gradientMap && o.enable(22), M.push(o.mask), o.disableAll(),
 y.fog && o.enable(0), y.useFog && o.enable(1), y.flatShading && o.enable(2), y.logarithmicDepthBuffer && o.enable(3), y.reversedDepthBuffer && o.enable(4),
 y.skinning && o.enable(5), y.morphTargets && o.enable(6), y.morphNormals && o.enable(7), y.morphColors && o.enable(8), y.premultipliedAlpha && o.enable(9),
 y.shadowMapEnabled && o.enable(10), y.doubleSided && o.enable(11), y.flipSided && o.enable(12), y.useDepthPacking && o.enable(13), y.dithering && o.enable(14),
 y.transmission && o.enable(15), y.sheen && o.enable(16), y.opaque && o.enable(17), y.pointsUvs && o.enable(18), y.decodeVideoTexture && o.enable(19),
 y.decodeVideoTextureEmissive && o.enable(20), y.alphaToCoverage && o.enable(21), M.push(o.mask);
  }
  function v(M) {
    let y = g[M.type], I;
    if (y) {
      let U = wn[y];
      I = mn.clone(U.uniforms);
    } else I = M.uniforms;
    return I;
  }
  function E(M, y) {
    let I;
    for (let U = 0, O = h.length; U < O; U++) {
      let G = h[U];
      if (G.cacheKey === y) {
        I = G, ++I.usedTimes;
        break;
      }
    }
    return I === void 0 && (I = new s_(s30, y, M, r), h.push(I)), I;
  }
  function A(M) {
    if (--M.usedTimes === 0) {
      let y = h.indexOf(M);
      h[y] = h[h.length - 1], h.pop(), M.destroy();
    }
  }
  function P(M) {
    l.remove(M);
  }
  function D() {
    l.dispose();
  }
  return { getParameters: m, getProgramCacheKey: p, getUniforms: v, acquireProgram: E, releaseProgram: A, releaseShaderCache: P, programs: h,
 dispose: D };
}
function o_() {
  let s30 = /* @__PURE__ */ new WeakMap();
  function e(a) {
    return s30.has(a);
  }
  function t(a) {
    let o = s30.get(a);
    return o === void 0 && (o = {}, s30.set(a, o)), o;
  }
  function n(a) {
    s30.delete(a);
  }
  function i(a, o, l) {
    s30.get(a)[o] = l;
  }
  function r() {
    s30 = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: n, update: i, dispose: r };
}
function l_(s30, e) {
  return s30.groupOrder !== e.groupOrder ? s30.groupOrder - e.groupOrder : s30.renderOrder !== e.renderOrder ? s30.renderOrder - e.renderOrder : s30.material.id !== e.material.id ? s30.material.id - e.material.id : s30.z !== e.z ? s30.z - e.z : s30.id - e.id;
}
function Mu(s30, e) {
  return s30.groupOrder !== e.groupOrder ? s30.groupOrder - e.groupOrder : s30.renderOrder !== e.renderOrder ? s30.renderOrder - e.renderOrder : s30.z !== e.z ? e.z - s30.z : s30.id - e.id;
}
function Su() {
  let s30 = [], e = 0, t = [], n = [], i = [];
  function r() {
    e = 0, t.length = 0, n.length = 0, i.length = 0;
  }
  function a(u, f, d, g, _, m) {
    let p = s30[e];
    return p === void 0 ? (p = { id: u.id, object: u, geometry: f, material: d, groupOrder: g, renderOrder: u.renderOrder, z: _, group: m },
 s30[e] = p) : (p.id = u.id, p.object = u, p.geometry = f, p.material = d, p.groupOrder = g, p.renderOrder = u.renderOrder, p.z = _, p.group = m),
 e++, p;
  }
  function o(u, f, d, g, _, m) {
    let p = a(u, f, d, g, _, m);
    d.transmission > 0 ? n.push(p) : d.transparent === true ? i.push(p) : t.push(p);
  }
  function l(u, f, d, g, _, m) {
    let p = a(u, f, d, g, _, m);
    d.transmission > 0 ? n.unshift(p) : d.transparent === true ? i.unshift(p) : t.unshift(p);
  }
  function c(u, f) {
    t.length > 1 && t.sort(u || l_), n.length > 1 && n.sort(f || Mu), i.length > 1 && i.sort(f || Mu);
  }
  function h() {
    for (let u = e, f = s30.length; u < f; u++) {
      let d = s30[u];
      if (d.id === null) break;
      d.id = null, d.object = null, d.geometry = null, d.material = null, d.group = null;
    }
  }
  return { opaque: t, transmissive: n, transparent: i, init: r, push: o, unshift: l, finish: h, sort: c };
}
function c_() {
  let s30 = /* @__PURE__ */ new WeakMap();
  function e(n, i) {
    let r = s30.get(n), a;
    return r === void 0 ? (a = new Su(), s30.set(n, [a])) : i >= r.length ? (a = new Su(), r.push(a)) : a = r[i], a;
  }
  function t() {
    s30 = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: t };
}
function h_() {
  let s30 = {};
  return { get: function(e) {
    if (s30[e.id] !== void 0) return s30[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { direction: new C(), color: new Ae() };
        break;
      case "SpotLight":
        t = { position: new C(), direction: new C(), color: new Ae(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new C(), color: new Ae(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new C(), skyColor: new Ae(), groundColor: new Ae() };
        break;
      case "RectAreaLight":
        t = { color: new Ae(), position: new C(), halfWidth: new C(), halfHeight: new C() };
        break;
    }
    return s30[e.id] = t, t;
  } };
}
function u_() {
  let s30 = {};
  return { get: function(e) {
    if (s30[e.id] !== void 0) return s30[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Q() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Q() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Q(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return s30[e.id] = t, t;
  } };
}
var d_ = 0;
function f_(s30, e) {
  return (e.castShadow ? 2 : 0) - (s30.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (s30.map ? 1 : 0);
}
function p_(s30) {
  let e = new h_(), t = u_(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1,
 numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [],
 directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [],
 spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [],
 hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let c = 0; c < 9; c++) n.probe.push(new C());
  let i = new C(), r = new et(), a = new et();
  function o(c) {
    let h = 0, u = 0, f = 0;
    for (let M = 0; M < 9; M++) n.probe[M].set(0, 0, 0);
    let d = 0, g = 0, _ = 0, m = 0, p = 0, T = 0, b = 0, v = 0, E = 0, A = 0, P = 0;
    c.sort(f_);
    for (let M = 0, y = c.length; M < y; M++) {
      let I = c[M], U = I.color, O = I.intensity, G = I.distance, q = I.shadow && I.shadow.map ? I.shadow.map.texture : null;
      if (I.isAmbientLight) h += U.r * O, u += U.g * O, f += U.b * O;
      else if (I.isLightProbe) {
        for (let H = 0; H < 9; H++) n.probe[H].addScaledVector(I.sh.coefficients[H], O);
        P++;
      } else if (I.isDirectionalLight) {
        let H = e.get(I);
        if (H.color.copy(I.color).multiplyScalar(I.intensity), I.castShadow) {
          let ne = I.shadow, W = t.get(I);
          W.shadowIntensity = ne.intensity, W.shadowBias = ne.bias, W.shadowNormalBias = ne.normalBias, W.shadowRadius = ne.radius, W.shadowMapSize = ne.mapSize,
 n.directionalShadow[d] = W, n.directionalShadowMap[d] = q, n.directionalShadowMatrix[d] = I.shadow.matrix, T++;
        }
        n.directional[d] = H, d++;
      } else if (I.isSpotLight) {
        let H = e.get(I);
        H.position.setFromMatrixPosition(I.matrixWorld), H.color.copy(U).multiplyScalar(O), H.distance = G, H.coneCos = Math.cos(I.angle), H.penumbraCos = Math.cos(I.angle * (1 - I.penumbra)),
 H.decay = I.decay, n.spot[_] = H;
        let ne = I.shadow;
        if (I.map && (n.spotLightMap[E] = I.map, E++, ne.updateMatrices(I), I.castShadow && A++), n.spotLightMatrix[_] = ne.matrix, I.castShadow) {

          let W = t.get(I);
          W.shadowIntensity = ne.intensity, W.shadowBias = ne.bias, W.shadowNormalBias = ne.normalBias, W.shadowRadius = ne.radius, W.shadowMapSize = ne.mapSize,
 n.spotShadow[_] = W, n.spotShadowMap[_] = q, v++;
        }
        _++;
      } else if (I.isRectAreaLight) {
        let H = e.get(I);
        H.color.copy(U).multiplyScalar(O), H.halfWidth.set(I.width * 0.5, 0, 0), H.halfHeight.set(0, I.height * 0.5, 0), n.rectArea[m] = H, m++;
      } else if (I.isPointLight) {
        let H = e.get(I);
        if (H.color.copy(I.color).multiplyScalar(I.intensity), H.distance = I.distance, H.decay = I.decay, I.castShadow) {
          let ne = I.shadow, W = t.get(I);
          W.shadowIntensity = ne.intensity, W.shadowBias = ne.bias, W.shadowNormalBias = ne.normalBias, W.shadowRadius = ne.radius, W.shadowMapSize = ne.mapSize,
 W.shadowCameraNear = ne.camera.near, W.shadowCameraFar = ne.camera.far, n.pointShadow[g] = W, n.pointShadowMap[g] = q, n.pointShadowMatrix[g] = I.shadow.matrix,
 b++;
        }
        n.point[g] = H, g++;
      } else if (I.isHemisphereLight) {
        let H = e.get(I);
        H.skyColor.copy(I.color).multiplyScalar(O), H.groundColor.copy(I.groundColor).multiplyScalar(O), n.hemi[p] = H, p++;
      }
    }
    m > 0 && (s30.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = fe.LTC_FLOAT_1, n.rectAreaLTC2 = fe.LTC_FLOAT_2) : (n.rectAreaLTC1 = fe.LTC_HALF_1,
 n.rectAreaLTC2 = fe.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = f;
    let D = n.hash;
    (D.directionalLength !== d || D.pointLength !== g || D.spotLength !== _ || D.rectAreaLength !== m || D.hemiLength !== p || D.numDirectionalShadows !== T || D.numPointShadows !== b || D.numSpotShadows !== v || D.numSpotMaps !== E || D.numLightProbes !== P) && (n.directional.length = d,
 n.spot.length = _, n.rectArea.length = m, n.point.length = g, n.hemi.length = p, n.directionalShadow.length = T, n.directionalShadowMap.length = T,
 n.pointShadow.length = b, n.pointShadowMap.length = b, n.spotShadow.length = v, n.spotShadowMap.length = v, n.directionalShadowMatrix.length = T,
 n.pointShadowMatrix.length = b, n.spotLightMatrix.length = v + E - A, n.spotLightMap.length = E, n.numSpotLightShadowsWithMaps = A, n.numLightProbes = P,
 D.directionalLength = d, D.pointLength = g, D.spotLength = _, D.rectAreaLength = m, D.hemiLength = p, D.numDirectionalShadows = T, D.numPointShadows = b,
 D.numSpotShadows = v, D.numSpotMaps = E, D.numLightProbes = P, n.version = d_++);
  }
  function l(c, h) {
    let u = 0, f = 0, d = 0, g = 0, _ = 0, m = h.matrixWorldInverse;
    for (let p = 0, T = c.length; p < T; p++) {
      let b = c[p];
      if (b.isDirectionalLight) {
        let v = n.directional[u];
        v.direction.setFromMatrixPosition(b.matrixWorld), i.setFromMatrixPosition(b.target.matrixWorld), v.direction.sub(i), v.direction.transformDirection(m),
 u++;
      } else if (b.isSpotLight) {
        let v = n.spot[d];
        v.position.setFromMatrixPosition(b.matrixWorld), v.position.applyMatrix4(m), v.direction.setFromMatrixPosition(b.matrixWorld), i.setFromMatrixPosition(b.target.matrixWorld),
 v.direction.sub(i), v.direction.transformDirection(m), d++;
      } else if (b.isRectAreaLight) {
        let v = n.rectArea[g];
        v.position.setFromMatrixPosition(b.matrixWorld), v.position.applyMatrix4(m), a.identity(), r.copy(b.matrixWorld), r.premultiply(m), a.extractRotation(r),
 v.halfWidth.set(b.width * 0.5, 0, 0), v.halfHeight.set(0, b.height * 0.5, 0), v.halfWidth.applyMatrix4(a), v.halfHeight.applyMatrix4(a), g++;
      } else if (b.isPointLight) {
        let v = n.point[f];
        v.position.setFromMatrixPosition(b.matrixWorld), v.position.applyMatrix4(m), f++;
      } else if (b.isHemisphereLight) {
        let v = n.hemi[_];
        v.direction.setFromMatrixPosition(b.matrixWorld), v.direction.transformDirection(m), _++;
      }
    }
  }
  return { setup: o, setupView: l, state: n };
}
function bu(s30) {
  let e = new p_(s30), t = [], n = [];
  function i(h) {
    c.camera = h, t.length = 0, n.length = 0;
  }
  function r(h) {
    t.push(h);
  }
  function a(h) {
    n.push(h);
  }
  function o() {
    e.setup(t);
  }
  function l(h) {
    e.setupView(t, h);
  }
  let c = { lightsArray: t, shadowsArray: n, camera: null, lights: e, transmissionRenderTarget: {} };
  return { init: i, state: c, setupLights: o, setupLightsView: l, pushLight: r, pushShadow: a };
}
function m_(s30) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(i, r = 0) {
    let a = e.get(i), o;
    return a === void 0 ? (o = new bu(s30), e.set(i, [o])) : r >= a.length ? (o = new bu(s30), a.push(o)) : o = a[r], o;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: n };
}
var g_ = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, __ = `uniform sampler2D shadow_pass;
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
function x_(s30, e, t) {
  let n = new ts(), i = new Q(), r = new Q(), a = new Qe(), o = new Ua({ depthPacking: Bh }), l = new Na(), c = {}, h = t.maxTextureSize, u = {
 [Fn]: Ct, [Ct]: Fn, [Zt]: Zt }, f = new xt({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Q() },
 radius: { value: 4 } }, vertexShader: g_, fragmentShader: __ }), d = f.clone();
  d.defines.HORIZONTAL_PASS = 1;
  let g = new dt();
  g.setAttribute("position", new At(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let _ = new rt(g, f), m = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = ql;
  let p = this.type;
  this.render = function(A, P, D) {
    if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || A.length === 0) return;
    let M = s30.getRenderTarget(), y = s30.getActiveCubeFace(), I = s30.getActiveMipmapLevel(), U = s30.state;
    U.setBlending(un), U.buffers.depth.getReversed() === true ? U.buffers.color.setClear(0, 0, 0, 0) : U.buffers.color.setClear(1, 1, 1, 1),
 U.buffers.depth.setTest(true), U.setScissorTest(false);
    let O = p !== Tn && this.type === Tn, G = p === Tn && this.type !== Tn;
    for (let q = 0, H = A.length; q < H; q++) {
      let ne = A[q], W = ne.shadow;
      if (W === void 0) {
        console.warn("THREE.WebGLShadowMap:", ne, "has no shadow.");
        continue;
      }
      if (W.autoUpdate === false && W.needsUpdate === false) continue;
      i.copy(W.mapSize);
      let ue = W.getFrameExtents();
      if (i.multiply(ue), r.copy(W.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / ue.x), i.x = r.x * ue.x, W.mapSize.x = r.x),
 i.y > h && (r.y = Math.floor(h / ue.y), i.y = r.y * ue.y, W.mapSize.y = r.y)), W.map === null || O === true || G === true) {
        let ye = this.type !== Tn ? { minFilter: Ot, magFilter: Ot } : {};
        W.map !== null && W.map.dispose(), W.map = new wt(i.x, i.y, ye), W.map.texture.name = ne.name + ".shadowMap", W.camera.updateProjectionMatrix();
      }
      s30.setRenderTarget(W.map), s30.clear();
      let _e = W.getViewportCount();
      for (let ye = 0; ye < _e; ye++) {
        let ke = W.getViewport(ye);
        a.set(r.x * ke.x, r.y * ke.y, r.x * ke.z, r.y * ke.w), U.viewport(a), W.updateMatrices(ne, ye), n = W.getFrustum(), v(P, D, W.camera,
 ne, this.type);
      }
      W.isPointLightShadow !== true && this.type === Tn && T(W, D), W.needsUpdate = false;
    }
    p = this.type, m.needsUpdate = false, s30.setRenderTarget(M, y, I);
  };
  function T(A, P) {
    let D = e.update(_);
    f.defines.VSM_SAMPLES !== A.blurSamples && (f.defines.VSM_SAMPLES = A.blurSamples, d.defines.VSM_SAMPLES = A.blurSamples, f.needsUpdate = true,
 d.needsUpdate = true), A.mapPass === null && (A.mapPass = new wt(i.x, i.y)), f.uniforms.shadow_pass.value = A.map.texture, f.uniforms.resolution.value = A.mapSize,
 f.uniforms.radius.value = A.radius, s30.setRenderTarget(A.mapPass), s30.clear(), s30.renderBufferDirect(P, null, D, f, _, null), d.uniforms.shadow_pass.value = A.mapPass.texture,
 d.uniforms.resolution.value = A.mapSize, d.uniforms.radius.value = A.radius, s30.setRenderTarget(A.map), s30.clear(), s30.renderBufferDirect(P,
 null, D, d, _, null);
  }
  function b(A, P, D, M) {
    let y = null, I = D.isPointLight === true ? A.customDistanceMaterial : A.customDepthMaterial;
    if (I !== void 0) y = I;
    else if (y = D.isPointLight === true ? l : o, s30.localClippingEnabled && P.clipShadows === true && Array.isArray(P.clippingPlanes) && P.clippingPlanes.length !== 0 || P.displacementMap && P.displacementScale !== 0 || P.alphaMap && P.alphaTest > 0 || P.map && P.alphaTest > 0 || P.alphaToCoverage === true) {

      let U = y.uuid, O = P.uuid, G = c[U];
      G === void 0 && (G = {}, c[U] = G);
      let q = G[O];
      q === void 0 && (q = y.clone(), G[O] = q, P.addEventListener("dispose", E)), y = q;
    }
    if (y.visible = P.visible, y.wireframe = P.wireframe, M === Tn ? y.side = P.shadowSide !== null ? P.shadowSide : P.side : y.side = P.shadowSide !== null ? P.shadowSide : u[P.side],
 y.alphaMap = P.alphaMap, y.alphaTest = P.alphaToCoverage === true ? 0.5 : P.alphaTest, y.map = P.map, y.clipShadows = P.clipShadows, y.clippingPlanes = P.clippingPlanes,
 y.clipIntersection = P.clipIntersection, y.displacementMap = P.displacementMap, y.displacementScale = P.displacementScale, y.displacementBias = P.displacementBias,
 y.wireframeLinewidth = P.wireframeLinewidth, y.linewidth = P.linewidth, D.isPointLight === true && y.isMeshDistanceMaterial === true) {
      let U = s30.properties.get(y);
      U.light = D;
    }
    return y;
  }
  function v(A, P, D, M, y) {
    if (A.visible === false) return;
    if (A.layers.test(P.layers) && (A.isMesh || A.isLine || A.isPoints) && (A.castShadow || A.receiveShadow && y === Tn) && (!A.frustumCulled || n.intersectsObject(A))) {

      A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse, A.matrixWorld);
      let O = e.update(A), G = A.material;
      if (Array.isArray(G)) {
        let q = O.groups;
        for (let H = 0, ne = q.length; H < ne; H++) {
          let W = q[H], ue = G[W.materialIndex];
          if (ue && ue.visible) {
            let _e = b(A, ue, M, y);
            A.onBeforeShadow(s30, A, P, D, O, _e, W), s30.renderBufferDirect(D, null, O, _e, A, W), A.onAfterShadow(s30, A, P, D, O, _e, W);
          }
        }
      } else if (G.visible) {
        let q = b(A, G, M, y);
        A.onBeforeShadow(s30, A, P, D, O, q, null), s30.renderBufferDirect(D, null, O, q, A, null), A.onAfterShadow(s30, A, P, D, O, q, null);
      }
    }
    let U = A.children;
    for (let O = 0, G = U.length; O < G; O++) v(U[O], P, D, M, y);
  }
  function E(A) {
    A.target.removeEventListener("dispose", E);
    for (let D in c) {
      let M = c[D], y = A.target.uuid;
      y in M && (M[y].dispose(), delete M[y]);
    }
  }
}
var v_ = { [Ya]: Za, [Ja]: Qa, [$a]: ja, [pi]: Ka, [Za]: Ya, [Qa]: Ja, [ja]: $a, [Ka]: pi };
function y_(s30, e) {
  function t() {
    let L = false, oe = new Qe(), de = null, Me = new Qe(0, 0, 0, 0);
    return { setMask: function(re) {
      de !== re && !L && (s30.colorMask(re, re, re, re), de = re);
    }, setLocked: function(re) {
      L = re;
    }, setClear: function(re, K, Ee, ze, lt) {
      lt === true && (re *= ze, K *= ze, Ee *= ze), oe.set(re, K, Ee, ze), Me.equals(oe) === false && (s30.clearColor(re, K, Ee, ze), Me.copy(oe));
    }, reset: function() {
      L = false, de = null, Me.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let L = false, oe = false, de = null, Me = null, re = null;
    return { setReversed: function(K) {
      if (oe !== K) {
        let Ee = e.get("EXT_clip_control");
        K ? Ee.clipControlEXT(Ee.LOWER_LEFT_EXT, Ee.ZERO_TO_ONE_EXT) : Ee.clipControlEXT(Ee.LOWER_LEFT_EXT, Ee.NEGATIVE_ONE_TO_ONE_EXT), oe = K;
        let ze = re;
        re = null, this.setClear(ze);
      }
    }, getReversed: function() {
      return oe;
    }, setTest: function(K) {
      K ? te(s30.DEPTH_TEST) : ve(s30.DEPTH_TEST);
    }, setMask: function(K) {
      de !== K && !L && (s30.depthMask(K), de = K);
    }, setFunc: function(K) {
      if (oe && (K = v_[K]), Me !== K) {
        switch (K) {
          case Ya:
            s30.depthFunc(s30.NEVER);
            break;
          case Za:
            s30.depthFunc(s30.ALWAYS);
            break;
          case Ja:
            s30.depthFunc(s30.LESS);
            break;
          case pi:
            s30.depthFunc(s30.LEQUAL);
            break;
          case $a:
            s30.depthFunc(s30.EQUAL);
            break;
          case Ka:
            s30.depthFunc(s30.GEQUAL);
            break;
          case Qa:
            s30.depthFunc(s30.GREATER);
            break;
          case ja:
            s30.depthFunc(s30.NOTEQUAL);
            break;
          default:
            s30.depthFunc(s30.LEQUAL);
        }
        Me = K;
      }
    }, setLocked: function(K) {
      L = K;
    }, setClear: function(K) {
      re !== K && (oe && (K = 1 - K), s30.clearDepth(K), re = K);
    }, reset: function() {
      L = false, de = null, Me = null, re = null, oe = false;
    } };
  }
  function i() {
    let L = false, oe = null, de = null, Me = null, re = null, K = null, Ee = null, ze = null, lt = null;
    return { setTest: function(tt) {
      L || (tt ? te(s30.STENCIL_TEST) : ve(s30.STENCIL_TEST));
    }, setMask: function(tt) {
      oe !== tt && !L && (s30.stencilMask(tt), oe = tt);
    }, setFunc: function(tt, An, xn) {
      (de !== tt || Me !== An || re !== xn) && (s30.stencilFunc(tt, An, xn), de = tt, Me = An, re = xn);
    }, setOp: function(tt, An, xn) {
      (K !== tt || Ee !== An || ze !== xn) && (s30.stencilOp(tt, An, xn), K = tt, Ee = An, ze = xn);
    }, setLocked: function(tt) {
      L = tt;
    }, setClear: function(tt) {
      lt !== tt && (s30.clearStencil(tt), lt = tt);
    }, reset: function() {
      L = false, oe = null, de = null, Me = null, re = null, K = null, Ee = null, ze = null, lt = null;
    } };
  }
  let r = new t(), a = new n(), o = new i(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), h = {}, u = {}, f = /* @__PURE__ */ new WeakMap(),
 d = [], g = null, _ = false, m = null, p = null, T = null, b = null, v = null, E = null, A = null, P = new Ae(0, 0, 0), D = 0, M = false, y = null,
 I = null, U = null, O = null, G = null, q = s30.getParameter(s30.MAX_COMBINED_TEXTURE_IMAGE_UNITS), H = false, ne = 0, W = s30.getParameter(s30.VERSION);
  W.indexOf("WebGL") !== -1 ? (ne = parseFloat(/^WebGL (\d)/.exec(W)[1]), H = ne >= 1) : W.indexOf("OpenGL ES") !== -1 && (ne = parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),
 H = ne >= 2);
  let ue = null, _e = {}, ye = s30.getParameter(s30.SCISSOR_BOX), ke = s30.getParameter(s30.VIEWPORT), Je = new Qe().fromArray(ye), nt = new Qe().fromArray(ke);
  function $e(L, oe, de, Me) {
    let re = new Uint8Array(4), K = s30.createTexture();
    s30.bindTexture(L, K), s30.texParameteri(L, s30.TEXTURE_MIN_FILTER, s30.NEAREST), s30.texParameteri(L, s30.TEXTURE_MAG_FILTER, s30.NEAREST);
    for (let Ee = 0; Ee < de; Ee++) L === s30.TEXTURE_3D || L === s30.TEXTURE_2D_ARRAY ? s30.texImage3D(oe, 0, s30.RGBA, 1, 1, Me, 0, s30.RGBA,
 s30.UNSIGNED_BYTE, re) : s30.texImage2D(oe + Ee, 0, s30.RGBA, 1, 1, 0, s30.RGBA, s30.UNSIGNED_BYTE, re);
    return K;
  }
  let Y = {};
  Y[s30.TEXTURE_2D] = $e(s30.TEXTURE_2D, s30.TEXTURE_2D, 1), Y[s30.TEXTURE_CUBE_MAP] = $e(s30.TEXTURE_CUBE_MAP, s30.TEXTURE_CUBE_MAP_POSITIVE_X,
 6), Y[s30.TEXTURE_2D_ARRAY] = $e(s30.TEXTURE_2D_ARRAY, s30.TEXTURE_2D_ARRAY, 1, 1), Y[s30.TEXTURE_3D] = $e(s30.TEXTURE_3D, s30.TEXTURE_3D, 1,
 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), te(s30.DEPTH_TEST), a.setFunc(pi), J(false), Z(Xl), te(s30.CULL_FACE), ee(un);
  function te(L) {
    h[L] !== true && (s30.enable(L), h[L] = true);
  }
  function ve(L) {
    h[L] !== false && (s30.disable(L), h[L] = false);
  }
  function Ie(L, oe) {
    return u[L] !== oe ? (s30.bindFramebuffer(L, oe), u[L] = oe, L === s30.DRAW_FRAMEBUFFER && (u[s30.FRAMEBUFFER] = oe), L === s30.FRAMEBUFFER && (u[s30.DRAW_FRAMEBUFFER] = oe),
 true) : false;
  }
  function be(L, oe) {
    let de = d, Me = false;
    if (L) {
      de = f.get(oe), de === void 0 && (de = [], f.set(oe, de));
      let re = L.textures;
      if (de.length !== re.length || de[0] !== s30.COLOR_ATTACHMENT0) {
        for (let K = 0, Ee = re.length; K < Ee; K++) de[K] = s30.COLOR_ATTACHMENT0 + K;
        de.length = re.length, Me = true;
      }
    } else de[0] !== s30.BACK && (de[0] = s30.BACK, Me = true);
    Me && s30.drawBuffers(de);
  }
  function qe(L) {
    return g !== L ? (s30.useProgram(L), g = L, true) : false;
  }
  let ot = { [Kn]: s30.FUNC_ADD, [gh]: s30.FUNC_SUBTRACT, [_h]: s30.FUNC_REVERSE_SUBTRACT };
  ot[xh] = s30.MIN, ot[vh] = s30.MAX;
  let R = { [yh]: s30.ZERO, [Mh]: s30.ONE, [Sh]: s30.SRC_COLOR, [da]: s30.SRC_ALPHA, [Ch]: s30.SRC_ALPHA_SATURATE, [Eh]: s30.DST_COLOR, [Th]: s30.DST_ALPHA,
 [bh]: s30.ONE_MINUS_SRC_COLOR, [fa]: s30.ONE_MINUS_SRC_ALPHA, [Ah]: s30.ONE_MINUS_DST_COLOR, [wh]: s30.ONE_MINUS_DST_ALPHA, [Rh]: s30.CONSTANT_COLOR,
 [Ih]: s30.ONE_MINUS_CONSTANT_COLOR, [Ph]: s30.CONSTANT_ALPHA, [Dh]: s30.ONE_MINUS_CONSTANT_ALPHA };
  function ee(L, oe, de, Me, re, K, Ee, ze, lt, tt) {
    if (L === un) {
      _ === true && (ve(s30.BLEND), _ = false);
      return;
    }
    if (_ === false && (te(s30.BLEND), _ = true), L !== mh) {
      if (L !== m || tt !== M) {
        if ((p !== Kn || v !== Kn) && (s30.blendEquation(s30.FUNC_ADD), p = Kn, v = Kn), tt) switch (L) {
          case fi:
            s30.blendFuncSeparate(s30.ONE, s30.ONE_MINUS_SRC_ALPHA, s30.ONE, s30.ONE_MINUS_SRC_ALPHA);
            break;
          case dn:
            s30.blendFunc(s30.ONE, s30.ONE);
            break;
          case Yl:
            s30.blendFuncSeparate(s30.ZERO, s30.ONE_MINUS_SRC_COLOR, s30.ZERO, s30.ONE);
            break;
          case Zl:
            s30.blendFuncSeparate(s30.DST_COLOR, s30.ONE_MINUS_SRC_ALPHA, s30.ZERO, s30.ONE);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", L);
            break;
        }
        else switch (L) {
          case fi:
            s30.blendFuncSeparate(s30.SRC_ALPHA, s30.ONE_MINUS_SRC_ALPHA, s30.ONE, s30.ONE_MINUS_SRC_ALPHA);
            break;
          case dn:
            s30.blendFuncSeparate(s30.SRC_ALPHA, s30.ONE, s30.ONE, s30.ONE);
            break;
          case Yl:
            console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case Zl:
            console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", L);
            break;
        }
        T = null, b = null, E = null, A = null, P.set(0, 0, 0), D = 0, m = L, M = tt;
      }
      return;
    }
    re = re || oe, K = K || de, Ee = Ee || Me, (oe !== p || re !== v) && (s30.blendEquationSeparate(ot[oe], ot[re]), p = oe, v = re), (de !== T || Me !== b || K !== E || Ee !== A) && (s30.blendFuncSeparate(R[de],
 R[Me], R[K], R[Ee]), T = de, b = Me, E = K, A = Ee), (ze.equals(P) === false || lt !== D) && (s30.blendColor(ze.r, ze.g, ze.b, lt), P.copy(ze),
 D = lt), m = L, M = false;
  }
  function $(L, oe) {
    L.side === Zt ? ve(s30.CULL_FACE) : te(s30.CULL_FACE);
    let de = L.side === Ct;
    oe && (de = !de), J(de), L.blending === fi && L.transparent === false ? ee(un) : ee(L.blending, L.blendEquation, L.blendSrc, L.blendDst,
 L.blendEquationAlpha, L.blendSrcAlpha, L.blendDstAlpha, L.blendColor, L.blendAlpha, L.premultipliedAlpha), a.setFunc(L.depthFunc), a.setTest(L.depthTest),
 a.setMask(L.depthWrite), r.setMask(L.colorWrite);
    let Me = L.stencilWrite;
    o.setTest(Me), Me && (o.setMask(L.stencilWriteMask), o.setFunc(L.stencilFunc, L.stencilRef, L.stencilFuncMask), o.setOp(L.stencilFail, L.stencilZFail,
 L.stencilZPass)), ie(L.polygonOffset, L.polygonOffsetFactor, L.polygonOffsetUnits), L.alphaToCoverage === true ? te(s30.SAMPLE_ALPHA_TO_COVERAGE) : ve(s30.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function J(L) {
    y !== L && (L ? s30.frontFace(s30.CW) : s30.frontFace(s30.CCW), y = L);
  }
  function Z(L) {
    L !== dh ? (te(s30.CULL_FACE), L !== I && (L === Xl ? s30.cullFace(s30.BACK) : L === fh ? s30.cullFace(s30.FRONT) : s30.cullFace(s30.FRONT_AND_BACK))) : ve(s30.CULL_FACE),
 I = L;
  }
  function ce(L) {
    L !== U && (H && s30.lineWidth(L), U = L);
  }
  function ie(L, oe, de) {
    L ? (te(s30.POLYGON_OFFSET_FILL), (O !== oe || G !== de) && (s30.polygonOffset(oe, de), O = oe, G = de)) : ve(s30.POLYGON_OFFSET_FILL);
  }
  function he(L) {
    L ? te(s30.SCISSOR_TEST) : ve(s30.SCISSOR_TEST);
  }
  function Oe(L) {
    L === void 0 && (L = s30.TEXTURE0 + q - 1), ue !== L && (s30.activeTexture(L), ue = L);
  }
  function Be(L, oe, de) {
    de === void 0 && (ue === null ? de = s30.TEXTURE0 + q - 1 : de = ue);
    let Me = _e[de];
    Me === void 0 && (Me = { type: void 0, texture: void 0 }, _e[de] = Me), (Me.type !== L || Me.texture !== oe) && (ue !== de && (s30.activeTexture(de),
 ue = de), s30.bindTexture(L, oe || Y[L]), Me.type = L, Me.texture = oe);
  }
  function w() {
    let L = _e[ue];
    L !== void 0 && L.type !== void 0 && (s30.bindTexture(L.type, null), L.type = void 0, L.texture = void 0);
  }
  function x() {
    try {
      s30.compressedTexImage2D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function B() {
    try {
      s30.compressedTexImage3D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function V() {
    try {
      s30.texSubImage2D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function j() {
    try {
      s30.texSubImage3D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function X() {
    try {
      s30.compressedTexSubImage2D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function Ce() {
    try {
      s30.compressedTexSubImage3D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function le() {
    try {
      s30.texStorage2D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function Te() {
    try {
      s30.texStorage3D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function we() {
    try {
      s30.texImage2D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function se() {
    try {
      s30.texImage3D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function ge(L) {
    Je.equals(L) === false && (s30.scissor(L.x, L.y, L.z, L.w), Je.copy(L));
  }
  function Ne(L) {
    nt.equals(L) === false && (s30.viewport(L.x, L.y, L.z, L.w), nt.copy(L));
  }
  function Re(L, oe) {
    let de = c.get(oe);
    de === void 0 && (de = /* @__PURE__ */ new WeakMap(), c.set(oe, de));
    let Me = de.get(L);
    Me === void 0 && (Me = s30.getUniformBlockIndex(oe, L.name), de.set(L, Me));
  }
  function pe(L, oe) {
    let Me = c.get(oe).get(L);
    l.get(oe) !== Me && (s30.uniformBlockBinding(oe, Me, L.__bindingPointIndex), l.set(oe, Me));
  }
  function Ge() {
    s30.disable(s30.BLEND), s30.disable(s30.CULL_FACE), s30.disable(s30.DEPTH_TEST), s30.disable(s30.POLYGON_OFFSET_FILL), s30.disable(s30.SCISSOR_TEST),
 s30.disable(s30.STENCIL_TEST), s30.disable(s30.SAMPLE_ALPHA_TO_COVERAGE), s30.blendEquation(s30.FUNC_ADD), s30.blendFunc(s30.ONE, s30.ZERO),
 s30.blendFuncSeparate(s30.ONE, s30.ZERO, s30.ONE, s30.ZERO), s30.blendColor(0, 0, 0, 0), s30.colorMask(true, true, true, true), s30.clearColor(0,
 0, 0, 0), s30.depthMask(true), s30.depthFunc(s30.LESS), a.setReversed(false), s30.clearDepth(1), s30.stencilMask(4294967295), s30.stencilFunc(s30.ALWAYS,
 0, 4294967295), s30.stencilOp(s30.KEEP, s30.KEEP, s30.KEEP), s30.clearStencil(0), s30.cullFace(s30.BACK), s30.frontFace(s30.CCW), s30.polygonOffset(0,
 0), s30.activeTexture(s30.TEXTURE0), s30.bindFramebuffer(s30.FRAMEBUFFER, null), s30.bindFramebuffer(s30.DRAW_FRAMEBUFFER, null), s30.bindFramebuffer(s30.READ_FRAMEBUFFER,
 null), s30.useProgram(null), s30.lineWidth(1), s30.scissor(0, 0, s30.canvas.width, s30.canvas.height), s30.viewport(0, 0, s30.canvas.width,
 s30.canvas.height), h = {}, ue = null, _e = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), d = [], g = null, _ = false, m = null, p = null,
 T = null, b = null, v = null, E = null, A = null, P = new Ae(0, 0, 0), D = 0, M = false, y = null, I = null, U = null, O = null, G = null, Je.set(0,
 0, s30.canvas.width, s30.canvas.height), nt.set(0, 0, s30.canvas.width, s30.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return { buffers: { color: r, depth: a, stencil: o }, enable: te, disable: ve, bindFramebuffer: Ie, drawBuffers: be, useProgram: qe, setBlending: ee,
 setMaterial: $, setFlipSided: J, setCullFace: Z, setLineWidth: ce, setPolygonOffset: ie, setScissorTest: he, activeTexture: Oe, bindTexture: Be,
 unbindTexture: w, compressedTexImage2D: x, compressedTexImage3D: B, texImage2D: we, texImage3D: se, updateUBOMapping: Re, uniformBlockBinding: pe,
 texStorage2D: le, texStorage3D: Te, texSubImage2D: V, texSubImage3D: j, compressedTexSubImage2D: X, compressedTexSubImage3D: Ce, scissor: ge,
 viewport: Ne, reset: Ge };
}
function M_(s30, e, t, n, i, r, a) {
  let o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent),
 c = new Q(), h = /* @__PURE__ */ new WeakMap(), u, f = /* @__PURE__ */ new WeakMap(), d = false;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(w, x) {
    return d ? new OffscreenCanvas(w, x) : Ws("canvas");
  }
  function _(w, x, B) {
    let V = 1, j = Be(w);
    if ((j.width > B || j.height > B) && (V = B / Math.max(j.width, j.height)), V < 1) if (typeof HTMLImageElement < "u" && w instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && w instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && w instanceof ImageBitmap || typeof VideoFrame < "u" && w instanceof VideoFrame) {

      let X = Math.floor(V * j.width), Ce = Math.floor(V * j.height);
      u === void 0 && (u = g(X, Ce));
      let le = x ? g(X, Ce) : u;
      return le.width = X, le.height = Ce, le.getContext("2d").drawImage(w, 0, 0, X, Ce), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + j.width + "x" + j.height + ") to (" + X + "x" + Ce + ")."),
 le;
    } else return "data" in w && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + j.width + "x" + j.height + ")."), w;
    return w;
  }
  function m(w) {
    return w.generateMipmaps;
  }
  function p(w) {
    s30.generateMipmap(w);
  }
  function T(w) {
    return w.isWebGLCubeRenderTarget ? s30.TEXTURE_CUBE_MAP : w.isWebGL3DRenderTarget ? s30.TEXTURE_3D : w.isWebGLArrayRenderTarget || w.isCompressedArrayTexture ? s30.TEXTURE_2D_ARRAY : s30.TEXTURE_2D;
  }
  function b(w, x, B, V, j = false) {
    if (w !== null) {
      if (s30[w] !== void 0) return s30[w];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + w + "'");
    }
    let X = x;
    if (x === s30.RED && (B === s30.FLOAT && (X = s30.R32F), B === s30.HALF_FLOAT && (X = s30.R16F), B === s30.UNSIGNED_BYTE && (X = s30.R8)),
 x === s30.RED_INTEGER && (B === s30.UNSIGNED_BYTE && (X = s30.R8UI), B === s30.UNSIGNED_SHORT && (X = s30.R16UI), B === s30.UNSIGNED_INT && (X = s30.R32UI),
 B === s30.BYTE && (X = s30.R8I), B === s30.SHORT && (X = s30.R16I), B === s30.INT && (X = s30.R32I)), x === s30.RG && (B === s30.FLOAT && (X = s30.RG32F),
 B === s30.HALF_FLOAT && (X = s30.RG16F), B === s30.UNSIGNED_BYTE && (X = s30.RG8)), x === s30.RG_INTEGER && (B === s30.UNSIGNED_BYTE && (X = s30.RG8UI),
 B === s30.UNSIGNED_SHORT && (X = s30.RG16UI), B === s30.UNSIGNED_INT && (X = s30.RG32UI), B === s30.BYTE && (X = s30.RG8I), B === s30.SHORT && (X = s30.RG16I),
 B === s30.INT && (X = s30.RG32I)), x === s30.RGB_INTEGER && (B === s30.UNSIGNED_BYTE && (X = s30.RGB8UI), B === s30.UNSIGNED_SHORT && (X = s30.RGB16UI),
 B === s30.UNSIGNED_INT && (X = s30.RGB32UI), B === s30.BYTE && (X = s30.RGB8I), B === s30.SHORT && (X = s30.RGB16I), B === s30.INT && (X = s30.RGB32I)),
 x === s30.RGBA_INTEGER && (B === s30.UNSIGNED_BYTE && (X = s30.RGBA8UI), B === s30.UNSIGNED_SHORT && (X = s30.RGBA16UI), B === s30.UNSIGNED_INT && (X = s30.RGBA32UI),
 B === s30.BYTE && (X = s30.RGBA8I), B === s30.SHORT && (X = s30.RGBA16I), B === s30.INT && (X = s30.RGBA32I)), x === s30.RGB && (B === s30.UNSIGNED_INT_5_9_9_9_REV && (X = s30.RGB9_E5),
 B === s30.UNSIGNED_INT_10F_11F_11F_REV && (X = s30.R11F_G11F_B10F)), x === s30.RGBA) {
      let Ce = j ? Gs : Ze.getTransfer(V);
      B === s30.FLOAT && (X = s30.RGBA32F), B === s30.HALF_FLOAT && (X = s30.RGBA16F), B === s30.UNSIGNED_BYTE && (X = Ce === je ? s30.SRGB8_ALPHA8 : s30.RGBA8),
 B === s30.UNSIGNED_SHORT_4_4_4_4 && (X = s30.RGBA4), B === s30.UNSIGNED_SHORT_5_5_5_1 && (X = s30.RGB5_A1);
    }
    return (X === s30.R16F || X === s30.R32F || X === s30.RG16F || X === s30.RG32F || X === s30.RGBA16F || X === s30.RGBA32F) && e.get("EXT_color_buffer_float"),
 X;
  }
  function v(w, x) {
    let B;
    return w ? x === null || x === ti || x === ps ? B = s30.DEPTH24_STENCIL8 : x === pn ? B = s30.DEPTH32F_STENCIL8 : x === fs && (B = s30.DEPTH24_STENCIL8,
 console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : x === null || x === ti || x === ps ? B = s30.DEPTH_COMPONENT24 : x === pn ? B = s30.DEPTH_COMPONENT32F : x === fs && (B = s30.DEPTH_COMPONENT16),
 B;
  }
  function E(w, x) {
    return m(w) === true || w.isFramebufferTexture && w.minFilter !== Ot && w.minFilter !== hn ? Math.log2(Math.max(x.width, x.height)) + 1 : w.mipmaps !== void 0 && w.mipmaps.length > 0 ? w.mipmaps.length : w.isCompressedTexture && Array.isArray(w.image) ? x.mipmaps.length : 1;
  }
  function A(w) {
    let x = w.target;
    x.removeEventListener("dispose", A), D(x), x.isVideoTexture && h.delete(x);
  }
  function P(w) {
    let x = w.target;
    x.removeEventListener("dispose", P), y(x);
  }
  function D(w) {
    let x = n.get(w);
    if (x.__webglInit === void 0) return;
    let B = w.source, V = f.get(B);
    if (V) {
      let j = V[x.__cacheKey];
      j.usedTimes--, j.usedTimes === 0 && M(w), Object.keys(V).length === 0 && f.delete(B);
    }
    n.remove(w);
  }
  function M(w) {
    let x = n.get(w);
    s30.deleteTexture(x.__webglTexture);
    let B = w.source, V = f.get(B);
    delete V[x.__cacheKey], a.memory.textures--;
  }
  function y(w) {
    let x = n.get(w);
    if (w.depthTexture && (w.depthTexture.dispose(), n.remove(w.depthTexture)), w.isWebGLCubeRenderTarget) for (let V = 0; V < 6; V++) {
      if (Array.isArray(x.__webglFramebuffer[V])) for (let j = 0; j < x.__webglFramebuffer[V].length; j++) s30.deleteFramebuffer(x.__webglFramebuffer[V][j]);
      else s30.deleteFramebuffer(x.__webglFramebuffer[V]);
      x.__webglDepthbuffer && s30.deleteRenderbuffer(x.__webglDepthbuffer[V]);
    }
    else {
      if (Array.isArray(x.__webglFramebuffer)) for (let V = 0; V < x.__webglFramebuffer.length; V++) s30.deleteFramebuffer(x.__webglFramebuffer[V]);
      else s30.deleteFramebuffer(x.__webglFramebuffer);
      if (x.__webglDepthbuffer && s30.deleteRenderbuffer(x.__webglDepthbuffer), x.__webglMultisampledFramebuffer && s30.deleteFramebuffer(x.__webglMultisampledFramebuffer),
 x.__webglColorRenderbuffer) for (let V = 0; V < x.__webglColorRenderbuffer.length; V++) x.__webglColorRenderbuffer[V] && s30.deleteRenderbuffer(x.__webglColorRenderbuffer[V]);
      x.__webglDepthRenderbuffer && s30.deleteRenderbuffer(x.__webglDepthRenderbuffer);
    }
    let B = w.textures;
    for (let V = 0, j = B.length; V < j; V++) {
      let X = n.get(B[V]);
      X.__webglTexture && (s30.deleteTexture(X.__webglTexture), a.memory.textures--), n.remove(B[V]);
    }
    n.remove(w);
  }
  let I = 0;
  function U() {
    I = 0;
  }
  function O() {
    let w = I;
    return w >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + w + " texture units while this GPU supports only " + i.maxTextures),
 I += 1, w;
  }
  function G(w) {
    let x = [];
    return x.push(w.wrapS), x.push(w.wrapT), x.push(w.wrapR || 0), x.push(w.magFilter), x.push(w.minFilter), x.push(w.anisotropy), x.push(w.internalFormat),
 x.push(w.format), x.push(w.type), x.push(w.generateMipmaps), x.push(w.premultiplyAlpha), x.push(w.flipY), x.push(w.unpackAlignment), x.push(w.colorSpace),
 x.join();
  }
  function q(w, x) {
    let B = n.get(w);
    if (w.isVideoTexture && he(w), w.isRenderTargetTexture === false && w.isExternalTexture !== true && w.version > 0 && B.__version !== w.version) {

      let V = w.image;
      if (V === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (V.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Y(B, w, x);
        return;
      }
    } else w.isExternalTexture && (B.__webglTexture = w.sourceTexture ? w.sourceTexture : null);
    t.bindTexture(s30.TEXTURE_2D, B.__webglTexture, s30.TEXTURE0 + x);
  }
  function H(w, x) {
    let B = n.get(w);
    if (w.isRenderTargetTexture === false && w.version > 0 && B.__version !== w.version) {
      Y(B, w, x);
      return;
    }
    t.bindTexture(s30.TEXTURE_2D_ARRAY, B.__webglTexture, s30.TEXTURE0 + x);
  }
  function ne(w, x) {
    let B = n.get(w);
    if (w.isRenderTargetTexture === false && w.version > 0 && B.__version !== w.version) {
      Y(B, w, x);
      return;
    }
    t.bindTexture(s30.TEXTURE_3D, B.__webglTexture, s30.TEXTURE0 + x);
  }
  function W(w, x) {
    let B = n.get(w);
    if (w.version > 0 && B.__version !== w.version) {
      te(B, w, x);
      return;
    }
    t.bindTexture(s30.TEXTURE_CUBE_MAP, B.__webglTexture, s30.TEXTURE0 + x);
  }
  let ue = { [Yi]: s30.REPEAT, [$n]: s30.CLAMP_TO_EDGE, [pa]: s30.MIRRORED_REPEAT }, _e = { [Ot]: s30.NEAREST, [Nh]: s30.NEAREST_MIPMAP_NEAREST,
 [Tr]: s30.NEAREST_MIPMAP_LINEAR, [hn]: s30.LINEAR, [lo]: s30.LINEAR_MIPMAP_NEAREST, [ei]: s30.LINEAR_MIPMAP_LINEAR }, ye = { [zh]: s30.NEVER,
 [Xh]: s30.ALWAYS, [kh]: s30.LESS, [ic]: s30.LEQUAL, [Vh]: s30.EQUAL, [Wh]: s30.GEQUAL, [Gh]: s30.GREATER, [Hh]: s30.NOTEQUAL };
  function ke(w, x) {
    if (x.type === pn && e.has("OES_texture_float_linear") === false && (x.magFilter === hn || x.magFilter === lo || x.magFilter === Tr || x.magFilter === ei || x.minFilter === hn || x.minFilter === lo || x.minFilter === Tr || x.minFilter === ei) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),
 s30.texParameteri(w, s30.TEXTURE_WRAP_S, ue[x.wrapS]), s30.texParameteri(w, s30.TEXTURE_WRAP_T, ue[x.wrapT]), (w === s30.TEXTURE_3D || w === s30.TEXTURE_2D_ARRAY) && s30.texParameteri(w,
 s30.TEXTURE_WRAP_R, ue[x.wrapR]), s30.texParameteri(w, s30.TEXTURE_MAG_FILTER, _e[x.magFilter]), s30.texParameteri(w, s30.TEXTURE_MIN_FILTER,
 _e[x.minFilter]), x.compareFunction && (s30.texParameteri(w, s30.TEXTURE_COMPARE_MODE, s30.COMPARE_REF_TO_TEXTURE), s30.texParameteri(w, s30.TEXTURE_COMPARE_FUNC,
 ye[x.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
      if (x.magFilter === Ot || x.minFilter !== Tr && x.minFilter !== ei || x.type === pn && e.has("OES_texture_float_linear") === false) return;
      if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) {
        let B = e.get("EXT_texture_filter_anisotropic");
        s30.texParameterf(w, B.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, i.getMaxAnisotropy())), n.get(x).__currentAnisotropy = x.anisotropy;
      }
    }
  }
  function Je(w, x) {
    let B = false;
    w.__webglInit === void 0 && (w.__webglInit = true, x.addEventListener("dispose", A));
    let V = x.source, j = f.get(V);
    j === void 0 && (j = {}, f.set(V, j));
    let X = G(x);
    if (X !== w.__cacheKey) {
      j[X] === void 0 && (j[X] = { texture: s30.createTexture(), usedTimes: 0 }, a.memory.textures++, B = true), j[X].usedTimes++;
      let Ce = j[w.__cacheKey];
      Ce !== void 0 && (j[w.__cacheKey].usedTimes--, Ce.usedTimes === 0 && M(x)), w.__cacheKey = X, w.__webglTexture = j[X].texture;
    }
    return B;
  }
  function nt(w, x, B) {
    return Math.floor(Math.floor(w / B) / x);
  }
  function $e(w, x, B, V) {
    let X = w.updateRanges;
    if (X.length === 0) t.texSubImage2D(s30.TEXTURE_2D, 0, 0, 0, x.width, x.height, B, V, x.data);
    else {
      X.sort((se, ge) => se.start - ge.start);
      let Ce = 0;
      for (let se = 1; se < X.length; se++) {
        let ge = X[Ce], Ne = X[se], Re = ge.start + ge.count, pe = nt(Ne.start, x.width, 4), Ge = nt(ge.start, x.width, 4);
        Ne.start <= Re + 1 && pe === Ge && nt(Ne.start + Ne.count - 1, x.width, 4) === pe ? ge.count = Math.max(ge.count, Ne.start + Ne.count - ge.start) : (++Ce,
 X[Ce] = Ne);
      }
      X.length = Ce + 1;
      let le = s30.getParameter(s30.UNPACK_ROW_LENGTH), Te = s30.getParameter(s30.UNPACK_SKIP_PIXELS), we = s30.getParameter(s30.UNPACK_SKIP_ROWS);
      s30.pixelStorei(s30.UNPACK_ROW_LENGTH, x.width);
      for (let se = 0, ge = X.length; se < ge; se++) {
        let Ne = X[se], Re = Math.floor(Ne.start / 4), pe = Math.ceil(Ne.count / 4), Ge = Re % x.width, L = Math.floor(Re / x.width), oe = pe,
 de = 1;
        s30.pixelStorei(s30.UNPACK_SKIP_PIXELS, Ge), s30.pixelStorei(s30.UNPACK_SKIP_ROWS, L), t.texSubImage2D(s30.TEXTURE_2D, 0, Ge, L, oe,
 de, B, V, x.data);
      }
      w.clearUpdateRanges(), s30.pixelStorei(s30.UNPACK_ROW_LENGTH, le), s30.pixelStorei(s30.UNPACK_SKIP_PIXELS, Te), s30.pixelStorei(s30.UNPACK_SKIP_ROWS,
 we);
    }
  }
  function Y(w, x, B) {
    let V = s30.TEXTURE_2D;
    (x.isDataArrayTexture || x.isCompressedArrayTexture) && (V = s30.TEXTURE_2D_ARRAY), x.isData3DTexture && (V = s30.TEXTURE_3D);
    let j = Je(w, x), X = x.source;
    t.bindTexture(V, w.__webglTexture, s30.TEXTURE0 + B);
    let Ce = n.get(X);
    if (X.version !== Ce.__version || j === true) {
      t.activeTexture(s30.TEXTURE0 + B);
      let le = Ze.getPrimaries(Ze.workingColorSpace), Te = x.colorSpace === Gn ? null : Ze.getPrimaries(x.colorSpace), we = x.colorSpace === Gn || le === Te ? s30.NONE : s30.BROWSER_DEFAULT_WEBGL;
      s30.pixelStorei(s30.UNPACK_FLIP_Y_WEBGL, x.flipY), s30.pixelStorei(s30.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), s30.pixelStorei(s30.UNPACK_ALIGNMENT,
 x.unpackAlignment), s30.pixelStorei(s30.UNPACK_COLORSPACE_CONVERSION_WEBGL, we);
      let se = _(x.image, false, i.maxTextureSize);
      se = Oe(x, se);
      let ge = r.convert(x.format, x.colorSpace), Ne = r.convert(x.type), Re = b(x.internalFormat, ge, Ne, x.colorSpace, x.isVideoTexture);
      ke(V, x);
      let pe, Ge = x.mipmaps, L = x.isVideoTexture !== true, oe = Ce.__version === void 0 || j === true, de = X.dataReady, Me = E(x, se);
      if (x.isDepthTexture) Re = v(x.format === ms, x.type), oe && (L ? t.texStorage2D(s30.TEXTURE_2D, 1, Re, se.width, se.height) : t.texImage2D(s30.TEXTURE_2D,
 0, Re, se.width, se.height, 0, ge, Ne, null));
      else if (x.isDataTexture) if (Ge.length > 0) {
        L && oe && t.texStorage2D(s30.TEXTURE_2D, Me, Re, Ge[0].width, Ge[0].height);
        for (let re = 0, K = Ge.length; re < K; re++) pe = Ge[re], L ? de && t.texSubImage2D(s30.TEXTURE_2D, re, 0, 0, pe.width, pe.height, ge,
 Ne, pe.data) : t.texImage2D(s30.TEXTURE_2D, re, Re, pe.width, pe.height, 0, ge, Ne, pe.data);
        x.generateMipmaps = false;
      } else L ? (oe && t.texStorage2D(s30.TEXTURE_2D, Me, Re, se.width, se.height), de && $e(x, se, ge, Ne)) : t.texImage2D(s30.TEXTURE_2D,
 0, Re, se.width, se.height, 0, ge, Ne, se.data);
      else if (x.isCompressedTexture) if (x.isCompressedArrayTexture) {
        L && oe && t.texStorage3D(s30.TEXTURE_2D_ARRAY, Me, Re, Ge[0].width, Ge[0].height, se.depth);
        for (let re = 0, K = Ge.length; re < K; re++) if (pe = Ge[re], x.format !== nn) if (ge !== null) if (L) {
          if (de) if (x.layerUpdates.size > 0) {
            let Ee = uc(pe.width, pe.height, x.format, x.type);
            for (let ze of x.layerUpdates) {
              let lt = pe.data.subarray(ze * Ee / pe.data.BYTES_PER_ELEMENT, (ze + 1) * Ee / pe.data.BYTES_PER_ELEMENT);
              t.compressedTexSubImage3D(s30.TEXTURE_2D_ARRAY, re, 0, 0, ze, pe.width, pe.height, 1, ge, lt);
            }
            x.clearLayerUpdates();
          } else t.compressedTexSubImage3D(s30.TEXTURE_2D_ARRAY, re, 0, 0, 0, pe.width, pe.height, se.depth, ge, pe.data);
        } else t.compressedTexImage3D(s30.TEXTURE_2D_ARRAY, re, Re, pe.width, pe.height, se.depth, 0, pe.data, 0, 0);
        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else L ? de && t.texSubImage3D(s30.TEXTURE_2D_ARRAY, re, 0, 0, 0, pe.width, pe.height, se.depth, ge, Ne, pe.data) : t.texImage3D(s30.TEXTURE_2D_ARRAY,
 re, Re, pe.width, pe.height, se.depth, 0, ge, Ne, pe.data);
      } else {
        L && oe && t.texStorage2D(s30.TEXTURE_2D, Me, Re, Ge[0].width, Ge[0].height);
        for (let re = 0, K = Ge.length; re < K; re++) pe = Ge[re], x.format !== nn ? ge !== null ? L ? de && t.compressedTexSubImage2D(s30.TEXTURE_2D,
 re, 0, 0, pe.width, pe.height, ge, pe.data) : t.compressedTexImage2D(s30.TEXTURE_2D, re, Re, pe.width, pe.height, 0, pe.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : L ? de && t.texSubImage2D(s30.TEXTURE_2D,
 re, 0, 0, pe.width, pe.height, ge, Ne, pe.data) : t.texImage2D(s30.TEXTURE_2D, re, Re, pe.width, pe.height, 0, ge, Ne, pe.data);
      }
      else if (x.isDataArrayTexture) if (L) {
        if (oe && t.texStorage3D(s30.TEXTURE_2D_ARRAY, Me, Re, se.width, se.height, se.depth), de) if (x.layerUpdates.size > 0) {
          let re = uc(se.width, se.height, x.format, x.type);
          for (let K of x.layerUpdates) {
            let Ee = se.data.subarray(K * re / se.data.BYTES_PER_ELEMENT, (K + 1) * re / se.data.BYTES_PER_ELEMENT);
            t.texSubImage3D(s30.TEXTURE_2D_ARRAY, 0, 0, 0, K, se.width, se.height, 1, ge, Ne, Ee);
          }
          x.clearLayerUpdates();
        } else t.texSubImage3D(s30.TEXTURE_2D_ARRAY, 0, 0, 0, 0, se.width, se.height, se.depth, ge, Ne, se.data);
      } else t.texImage3D(s30.TEXTURE_2D_ARRAY, 0, Re, se.width, se.height, se.depth, 0, ge, Ne, se.data);
      else if (x.isData3DTexture) L ? (oe && t.texStorage3D(s30.TEXTURE_3D, Me, Re, se.width, se.height, se.depth), de && t.texSubImage3D(s30.TEXTURE_3D,
 0, 0, 0, 0, se.width, se.height, se.depth, ge, Ne, se.data)) : t.texImage3D(s30.TEXTURE_3D, 0, Re, se.width, se.height, se.depth, 0, ge, Ne,
 se.data);
      else if (x.isFramebufferTexture) {
        if (oe) if (L) t.texStorage2D(s30.TEXTURE_2D, Me, Re, se.width, se.height);
        else {
          let re = se.width, K = se.height;
          for (let Ee = 0; Ee < Me; Ee++) t.texImage2D(s30.TEXTURE_2D, Ee, Re, re, K, 0, ge, Ne, null), re >>= 1, K >>= 1;
        }
      } else if (Ge.length > 0) {
        if (L && oe) {
          let re = Be(Ge[0]);
          t.texStorage2D(s30.TEXTURE_2D, Me, Re, re.width, re.height);
        }
        for (let re = 0, K = Ge.length; re < K; re++) pe = Ge[re], L ? de && t.texSubImage2D(s30.TEXTURE_2D, re, 0, 0, ge, Ne, pe) : t.texImage2D(s30.TEXTURE_2D,
 re, Re, ge, Ne, pe);
        x.generateMipmaps = false;
      } else if (L) {
        if (oe) {
          let re = Be(se);
          t.texStorage2D(s30.TEXTURE_2D, Me, Re, re.width, re.height);
        }
        de && t.texSubImage2D(s30.TEXTURE_2D, 0, 0, 0, ge, Ne, se);
      } else t.texImage2D(s30.TEXTURE_2D, 0, Re, ge, Ne, se);
      m(x) && p(V), Ce.__version = X.version, x.onUpdate && x.onUpdate(x);
    }
    w.__version = x.version;
  }
  function te(w, x, B) {
    if (x.image.length !== 6) return;
    let V = Je(w, x), j = x.source;
    t.bindTexture(s30.TEXTURE_CUBE_MAP, w.__webglTexture, s30.TEXTURE0 + B);
    let X = n.get(j);
    if (j.version !== X.__version || V === true) {
      t.activeTexture(s30.TEXTURE0 + B);
      let Ce = Ze.getPrimaries(Ze.workingColorSpace), le = x.colorSpace === Gn ? null : Ze.getPrimaries(x.colorSpace), Te = x.colorSpace === Gn || Ce === le ? s30.NONE : s30.BROWSER_DEFAULT_WEBGL;
      s30.pixelStorei(s30.UNPACK_FLIP_Y_WEBGL, x.flipY), s30.pixelStorei(s30.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), s30.pixelStorei(s30.UNPACK_ALIGNMENT,
 x.unpackAlignment), s30.pixelStorei(s30.UNPACK_COLORSPACE_CONVERSION_WEBGL, Te);
      let we = x.isCompressedTexture || x.image[0].isCompressedTexture, se = x.image[0] && x.image[0].isDataTexture, ge = [];
      for (let K = 0; K < 6; K++) !we && !se ? ge[K] = _(x.image[K], true, i.maxCubemapSize) : ge[K] = se ? x.image[K].image : x.image[K], ge[K] = Oe(x,
 ge[K]);
      let Ne = ge[0], Re = r.convert(x.format, x.colorSpace), pe = r.convert(x.type), Ge = b(x.internalFormat, Re, pe, x.colorSpace), L = x.isVideoTexture !== true,
 oe = X.__version === void 0 || V === true, de = j.dataReady, Me = E(x, Ne);
      ke(s30.TEXTURE_CUBE_MAP, x);
      let re;
      if (we) {
        L && oe && t.texStorage2D(s30.TEXTURE_CUBE_MAP, Me, Ge, Ne.width, Ne.height);
        for (let K = 0; K < 6; K++) {
          re = ge[K].mipmaps;
          for (let Ee = 0; Ee < re.length; Ee++) {
            let ze = re[Ee];
            x.format !== nn ? Re !== null ? L ? de && t.compressedTexSubImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K, Ee, 0, 0, ze.width, ze.height,
 Re, ze.data) : t.compressedTexImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K, Ee, Ge, ze.width, ze.height, 0, ze.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : L ? de && t.texSubImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K,
 Ee, 0, 0, ze.width, ze.height, Re, pe, ze.data) : t.texImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K, Ee, Ge, ze.width, ze.height, 0, Re, pe,
 ze.data);
          }
        }
      } else {
        if (re = x.mipmaps, L && oe) {
          re.length > 0 && Me++;
          let K = Be(ge[0]);
          t.texStorage2D(s30.TEXTURE_CUBE_MAP, Me, Ge, K.width, K.height);
        }
        for (let K = 0; K < 6; K++) if (se) {
          L ? de && t.texSubImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, ge[K].width, ge[K].height, Re, pe, ge[K].data) : t.texImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K,
 0, Ge, ge[K].width, ge[K].height, 0, Re, pe, ge[K].data);
          for (let Ee = 0; Ee < re.length; Ee++) {
            let lt = re[Ee].image[K].image;
            L ? de && t.texSubImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K, Ee + 1, 0, 0, lt.width, lt.height, Re, pe, lt.data) : t.texImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K,
 Ee + 1, Ge, lt.width, lt.height, 0, Re, pe, lt.data);
          }
        } else {
          L ? de && t.texSubImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, Re, pe, ge[K]) : t.texImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K,
 0, Ge, Re, pe, ge[K]);
          for (let Ee = 0; Ee < re.length; Ee++) {
            let ze = re[Ee];
            L ? de && t.texSubImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K, Ee + 1, 0, 0, Re, pe, ze.image[K]) : t.texImage2D(s30.TEXTURE_CUBE_MAP_POSITIVE_X + K,
 Ee + 1, Ge, Re, pe, ze.image[K]);
          }
        }
      }
      m(x) && p(s30.TEXTURE_CUBE_MAP), X.__version = j.version, x.onUpdate && x.onUpdate(x);
    }
    w.__version = x.version;
  }
  function ve(w, x, B, V, j, X) {
    let Ce = r.convert(B.format, B.colorSpace), le = r.convert(B.type), Te = b(B.internalFormat, Ce, le, B.colorSpace), we = n.get(x), se = n.get(B);
    if (se.__renderTarget = x, !we.__hasExternalTextures) {
      let ge = Math.max(1, x.width >> X), Ne = Math.max(1, x.height >> X);
      j === s30.TEXTURE_3D || j === s30.TEXTURE_2D_ARRAY ? t.texImage3D(j, X, Te, ge, Ne, x.depth, 0, Ce, le, null) : t.texImage2D(j, X, Te,
 ge, Ne, 0, Ce, le, null);
    }
    t.bindFramebuffer(s30.FRAMEBUFFER, w), ie(x) ? o.framebufferTexture2DMultisampleEXT(s30.FRAMEBUFFER, V, j, se.__webglTexture, 0, ce(x)) : (j === s30.TEXTURE_2D || j >= s30.TEXTURE_CUBE_MAP_POSITIVE_X && j <= s30.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s30.framebufferTexture2D(s30.FRAMEBUFFER,
 V, j, se.__webglTexture, X), t.bindFramebuffer(s30.FRAMEBUFFER, null);
  }
  function Ie(w, x, B) {
    if (s30.bindRenderbuffer(s30.RENDERBUFFER, w), x.depthBuffer) {
      let V = x.depthTexture, j = V && V.isDepthTexture ? V.type : null, X = v(x.stencilBuffer, j), Ce = x.stencilBuffer ? s30.DEPTH_STENCIL_ATTACHMENT : s30.DEPTH_ATTACHMENT,
 le = ce(x);
      ie(x) ? o.renderbufferStorageMultisampleEXT(s30.RENDERBUFFER, le, X, x.width, x.height) : B ? s30.renderbufferStorageMultisample(s30.RENDERBUFFER,
 le, X, x.width, x.height) : s30.renderbufferStorage(s30.RENDERBUFFER, X, x.width, x.height), s30.framebufferRenderbuffer(s30.FRAMEBUFFER, Ce,
 s30.RENDERBUFFER, w);
    } else {
      let V = x.textures;
      for (let j = 0; j < V.length; j++) {
        let X = V[j], Ce = r.convert(X.format, X.colorSpace), le = r.convert(X.type), Te = b(X.internalFormat, Ce, le, X.colorSpace), we = ce(x);
        B && ie(x) === false ? s30.renderbufferStorageMultisample(s30.RENDERBUFFER, we, Te, x.width, x.height) : ie(x) ? o.renderbufferStorageMultisampleEXT(s30.RENDERBUFFER,
 we, Te, x.width, x.height) : s30.renderbufferStorage(s30.RENDERBUFFER, Te, x.width, x.height);
      }
    }
    s30.bindRenderbuffer(s30.RENDERBUFFER, null);
  }
  function be(w, x) {
    if (x && x.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (t.bindFramebuffer(s30.FRAMEBUFFER, w), !(x.depthTexture && x.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let V = n.get(x.depthTexture);
    V.__renderTarget = x, (!V.__webglTexture || x.depthTexture.image.width !== x.width || x.depthTexture.image.height !== x.height) && (x.depthTexture.image.width = x.width,
 x.depthTexture.image.height = x.height, x.depthTexture.needsUpdate = true), q(x.depthTexture, 0);
    let j = V.__webglTexture, X = ce(x);
    if (x.depthTexture.format === Zi) ie(x) ? o.framebufferTexture2DMultisampleEXT(s30.FRAMEBUFFER, s30.DEPTH_ATTACHMENT, s30.TEXTURE_2D, j,
 0, X) : s30.framebufferTexture2D(s30.FRAMEBUFFER, s30.DEPTH_ATTACHMENT, s30.TEXTURE_2D, j, 0);
    else if (x.depthTexture.format === ms) ie(x) ? o.framebufferTexture2DMultisampleEXT(s30.FRAMEBUFFER, s30.DEPTH_STENCIL_ATTACHMENT, s30.TEXTURE_2D,
 j, 0, X) : s30.framebufferTexture2D(s30.FRAMEBUFFER, s30.DEPTH_STENCIL_ATTACHMENT, s30.TEXTURE_2D, j, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function qe(w) {
    let x = n.get(w), B = w.isWebGLCubeRenderTarget === true;
    if (x.__boundDepthTexture !== w.depthTexture) {
      let V = w.depthTexture;
      if (x.__depthDisposeCallback && x.__depthDisposeCallback(), V) {
        let j = () => {
          delete x.__boundDepthTexture, delete x.__depthDisposeCallback, V.removeEventListener("dispose", j);
        };
        V.addEventListener("dispose", j), x.__depthDisposeCallback = j;
      }
      x.__boundDepthTexture = V;
    }
    if (w.depthTexture && !x.__autoAllocateDepthBuffer) {
      if (B) throw new Error("target.depthTexture not supported in Cube render targets");
      let V = w.texture.mipmaps;
      V && V.length > 0 ? be(x.__webglFramebuffer[0], w) : be(x.__webglFramebuffer, w);
    } else if (B) {
      x.__webglDepthbuffer = [];
      for (let V = 0; V < 6; V++) if (t.bindFramebuffer(s30.FRAMEBUFFER, x.__webglFramebuffer[V]), x.__webglDepthbuffer[V] === void 0) x.__webglDepthbuffer[V] = s30.createRenderbuffer(),
 Ie(x.__webglDepthbuffer[V], w, false);
      else {
        let j = w.stencilBuffer ? s30.DEPTH_STENCIL_ATTACHMENT : s30.DEPTH_ATTACHMENT, X = x.__webglDepthbuffer[V];
        s30.bindRenderbuffer(s30.RENDERBUFFER, X), s30.framebufferRenderbuffer(s30.FRAMEBUFFER, j, s30.RENDERBUFFER, X);
      }
    } else {
      let V = w.texture.mipmaps;
      if (V && V.length > 0 ? t.bindFramebuffer(s30.FRAMEBUFFER, x.__webglFramebuffer[0]) : t.bindFramebuffer(s30.FRAMEBUFFER, x.__webglFramebuffer),
 x.__webglDepthbuffer === void 0) x.__webglDepthbuffer = s30.createRenderbuffer(), Ie(x.__webglDepthbuffer, w, false);
      else {
        let j = w.stencilBuffer ? s30.DEPTH_STENCIL_ATTACHMENT : s30.DEPTH_ATTACHMENT, X = x.__webglDepthbuffer;
        s30.bindRenderbuffer(s30.RENDERBUFFER, X), s30.framebufferRenderbuffer(s30.FRAMEBUFFER, j, s30.RENDERBUFFER, X);
      }
    }
    t.bindFramebuffer(s30.FRAMEBUFFER, null);
  }
  function ot(w, x, B) {
    let V = n.get(w);
    x !== void 0 && ve(V.__webglFramebuffer, w, w.texture, s30.COLOR_ATTACHMENT0, s30.TEXTURE_2D, 0), B !== void 0 && qe(w);
  }
  function R(w) {
    let x = w.texture, B = n.get(w), V = n.get(x);
    w.addEventListener("dispose", P);
    let j = w.textures, X = w.isWebGLCubeRenderTarget === true, Ce = j.length > 1;
    if (Ce || (V.__webglTexture === void 0 && (V.__webglTexture = s30.createTexture()), V.__version = x.version, a.memory.textures++), X) {
      B.__webglFramebuffer = [];
      for (let le = 0; le < 6; le++) if (x.mipmaps && x.mipmaps.length > 0) {
        B.__webglFramebuffer[le] = [];
        for (let Te = 0; Te < x.mipmaps.length; Te++) B.__webglFramebuffer[le][Te] = s30.createFramebuffer();
      } else B.__webglFramebuffer[le] = s30.createFramebuffer();
    } else {
      if (x.mipmaps && x.mipmaps.length > 0) {
        B.__webglFramebuffer = [];
        for (let le = 0; le < x.mipmaps.length; le++) B.__webglFramebuffer[le] = s30.createFramebuffer();
      } else B.__webglFramebuffer = s30.createFramebuffer();
      if (Ce) for (let le = 0, Te = j.length; le < Te; le++) {
        let we = n.get(j[le]);
        we.__webglTexture === void 0 && (we.__webglTexture = s30.createTexture(), a.memory.textures++);
      }
      if (w.samples > 0 && ie(w) === false) {
        B.__webglMultisampledFramebuffer = s30.createFramebuffer(), B.__webglColorRenderbuffer = [], t.bindFramebuffer(s30.FRAMEBUFFER, B.__webglMultisampledFramebuffer);
        for (let le = 0; le < j.length; le++) {
          let Te = j[le];
          B.__webglColorRenderbuffer[le] = s30.createRenderbuffer(), s30.bindRenderbuffer(s30.RENDERBUFFER, B.__webglColorRenderbuffer[le]);
          let we = r.convert(Te.format, Te.colorSpace), se = r.convert(Te.type), ge = b(Te.internalFormat, we, se, Te.colorSpace, w.isXRRenderTarget === true),
 Ne = ce(w);
          s30.renderbufferStorageMultisample(s30.RENDERBUFFER, Ne, ge, w.width, w.height), s30.framebufferRenderbuffer(s30.FRAMEBUFFER, s30.COLOR_ATTACHMENT0 + le,
 s30.RENDERBUFFER, B.__webglColorRenderbuffer[le]);
        }
        s30.bindRenderbuffer(s30.RENDERBUFFER, null), w.depthBuffer && (B.__webglDepthRenderbuffer = s30.createRenderbuffer(), Ie(B.__webglDepthRenderbuffer,
 w, true)), t.bindFramebuffer(s30.FRAMEBUFFER, null);
      }
    }
    if (X) {
      t.bindTexture(s30.TEXTURE_CUBE_MAP, V.__webglTexture), ke(s30.TEXTURE_CUBE_MAP, x);
      for (let le = 0; le < 6; le++) if (x.mipmaps && x.mipmaps.length > 0) for (let Te = 0; Te < x.mipmaps.length; Te++) ve(B.__webglFramebuffer[le][Te],
 w, x, s30.COLOR_ATTACHMENT0, s30.TEXTURE_CUBE_MAP_POSITIVE_X + le, Te);
      else ve(B.__webglFramebuffer[le], w, x, s30.COLOR_ATTACHMENT0, s30.TEXTURE_CUBE_MAP_POSITIVE_X + le, 0);
      m(x) && p(s30.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (Ce) {
      for (let le = 0, Te = j.length; le < Te; le++) {
        let we = j[le], se = n.get(we), ge = s30.TEXTURE_2D;
        (w.isWebGL3DRenderTarget || w.isWebGLArrayRenderTarget) && (ge = w.isWebGL3DRenderTarget ? s30.TEXTURE_3D : s30.TEXTURE_2D_ARRAY), t.bindTexture(ge,
 se.__webglTexture), ke(ge, we), ve(B.__webglFramebuffer, w, we, s30.COLOR_ATTACHMENT0 + le, ge, 0), m(we) && p(ge);
      }
      t.unbindTexture();
    } else {
      let le = s30.TEXTURE_2D;
      if ((w.isWebGL3DRenderTarget || w.isWebGLArrayRenderTarget) && (le = w.isWebGL3DRenderTarget ? s30.TEXTURE_3D : s30.TEXTURE_2D_ARRAY),
 t.bindTexture(le, V.__webglTexture), ke(le, x), x.mipmaps && x.mipmaps.length > 0) for (let Te = 0; Te < x.mipmaps.length; Te++) ve(B.__webglFramebuffer[Te],
 w, x, s30.COLOR_ATTACHMENT0, le, Te);
      else ve(B.__webglFramebuffer, w, x, s30.COLOR_ATTACHMENT0, le, 0);
      m(x) && p(le), t.unbindTexture();
    }
    w.depthBuffer && qe(w);
  }
  function ee(w) {
    let x = w.textures;
    for (let B = 0, V = x.length; B < V; B++) {
      let j = x[B];
      if (m(j)) {
        let X = T(w), Ce = n.get(j).__webglTexture;
        t.bindTexture(X, Ce), p(X), t.unbindTexture();
      }
    }
  }
  let $ = [], J = [];
  function Z(w) {
    if (w.samples > 0) {
      if (ie(w) === false) {
        let x = w.textures, B = w.width, V = w.height, j = s30.COLOR_BUFFER_BIT, X = w.stencilBuffer ? s30.DEPTH_STENCIL_ATTACHMENT : s30.DEPTH_ATTACHMENT,
 Ce = n.get(w), le = x.length > 1;
        if (le) for (let we = 0; we < x.length; we++) t.bindFramebuffer(s30.FRAMEBUFFER, Ce.__webglMultisampledFramebuffer), s30.framebufferRenderbuffer(s30.FRAMEBUFFER,
 s30.COLOR_ATTACHMENT0 + we, s30.RENDERBUFFER, null), t.bindFramebuffer(s30.FRAMEBUFFER, Ce.__webglFramebuffer), s30.framebufferTexture2D(s30.DRAW_FRAMEBUFFER,
 s30.COLOR_ATTACHMENT0 + we, s30.TEXTURE_2D, null, 0);
        t.bindFramebuffer(s30.READ_FRAMEBUFFER, Ce.__webglMultisampledFramebuffer);
        let Te = w.texture.mipmaps;
        Te && Te.length > 0 ? t.bindFramebuffer(s30.DRAW_FRAMEBUFFER, Ce.__webglFramebuffer[0]) : t.bindFramebuffer(s30.DRAW_FRAMEBUFFER, Ce.__webglFramebuffer);
        for (let we = 0; we < x.length; we++) {
          if (w.resolveDepthBuffer && (w.depthBuffer && (j |= s30.DEPTH_BUFFER_BIT), w.stencilBuffer && w.resolveStencilBuffer && (j |= s30.STENCIL_BUFFER_BIT)),
 le) {
            s30.framebufferRenderbuffer(s30.READ_FRAMEBUFFER, s30.COLOR_ATTACHMENT0, s30.RENDERBUFFER, Ce.__webglColorRenderbuffer[we]);
            let se = n.get(x[we]).__webglTexture;
            s30.framebufferTexture2D(s30.DRAW_FRAMEBUFFER, s30.COLOR_ATTACHMENT0, s30.TEXTURE_2D, se, 0);
          }
          s30.blitFramebuffer(0, 0, B, V, 0, 0, B, V, j, s30.NEAREST), l === true && ($.length = 0, J.length = 0, $.push(s30.COLOR_ATTACHMENT0 + we),
 w.depthBuffer && w.resolveDepthBuffer === false && ($.push(X), J.push(X), s30.invalidateFramebuffer(s30.DRAW_FRAMEBUFFER, J)), s30.invalidateFramebuffer(s30.READ_FRAMEBUFFER,
 $));
        }
        if (t.bindFramebuffer(s30.READ_FRAMEBUFFER, null), t.bindFramebuffer(s30.DRAW_FRAMEBUFFER, null), le) for (let we = 0; we < x.length;
 we++) {
          t.bindFramebuffer(s30.FRAMEBUFFER, Ce.__webglMultisampledFramebuffer), s30.framebufferRenderbuffer(s30.FRAMEBUFFER, s30.COLOR_ATTACHMENT0 + we,
 s30.RENDERBUFFER, Ce.__webglColorRenderbuffer[we]);
          let se = n.get(x[we]).__webglTexture;
          t.bindFramebuffer(s30.FRAMEBUFFER, Ce.__webglFramebuffer), s30.framebufferTexture2D(s30.DRAW_FRAMEBUFFER, s30.COLOR_ATTACHMENT0 + we,
 s30.TEXTURE_2D, se, 0);
        }
        t.bindFramebuffer(s30.DRAW_FRAMEBUFFER, Ce.__webglMultisampledFramebuffer);
      } else if (w.depthBuffer && w.resolveDepthBuffer === false && l) {
        let x = w.stencilBuffer ? s30.DEPTH_STENCIL_ATTACHMENT : s30.DEPTH_ATTACHMENT;
        s30.invalidateFramebuffer(s30.DRAW_FRAMEBUFFER, [x]);
      }
    }
  }
  function ce(w) {
    return Math.min(i.maxSamples, w.samples);
  }
  function ie(w) {
    let x = n.get(w);
    return w.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && x.__useRenderToTexture !== false;
  }
  function he(w) {
    let x = a.render.frame;
    h.get(w) !== x && (h.set(w, x), w.update());
  }
  function Oe(w, x) {
    let B = w.colorSpace, V = w.format, j = w.type;
    return w.isCompressedTexture === true || w.isVideoTexture === true || B !== mi && B !== Gn && (Ze.getTransfer(B) === je ? (V !== nn || j !== fn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:",
 B)), x;
  }
  function Be(w) {
    return typeof HTMLImageElement < "u" && w instanceof HTMLImageElement ? (c.width = w.naturalWidth || w.width, c.height = w.naturalHeight || w.height) : typeof VideoFrame < "u" && w instanceof VideoFrame ? (c.width = w.displayWidth,
 c.height = w.displayHeight) : (c.width = w.width, c.height = w.height), c;
  }
  this.allocateTextureUnit = O, this.resetTextureUnits = U, this.setTexture2D = q, this.setTexture2DArray = H, this.setTexture3D = ne, this.setTextureCube = W,
 this.rebindTextures = ot, this.setupRenderTarget = R, this.updateRenderTargetMipmap = ee, this.updateMultisampleRenderTarget = Z, this.setupDepthRenderbuffer = qe,
 this.setupFrameBufferTexture = ve, this.useMultisampledRTT = ie;
}
function S_(s30, e) {
  function t(n, i = Gn) {
    let r, a = Ze.getTransfer(i);
    if (n === fn) return s30.UNSIGNED_BYTE;
    if (n === ho) return s30.UNSIGNED_SHORT_4_4_4_4;
    if (n === uo) return s30.UNSIGNED_SHORT_5_5_5_1;
    if (n === Ql) return s30.UNSIGNED_INT_5_9_9_9_REV;
    if (n === jl) return s30.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === $l) return s30.BYTE;
    if (n === Kl) return s30.SHORT;
    if (n === fs) return s30.UNSIGNED_SHORT;
    if (n === co) return s30.INT;
    if (n === ti) return s30.UNSIGNED_INT;
    if (n === pn) return s30.FLOAT;
    if (n === kt) return s30.HALF_FLOAT;
    if (n === ec) return s30.ALPHA;
    if (n === tc) return s30.RGB;
    if (n === nn) return s30.RGBA;
    if (n === Zi) return s30.DEPTH_COMPONENT;
    if (n === ms) return s30.DEPTH_STENCIL;
    if (n === fo) return s30.RED;
    if (n === po) return s30.RED_INTEGER;
    if (n === nc) return s30.RG;
    if (n === mo) return s30.RG_INTEGER;
    if (n === go) return s30.RGBA_INTEGER;
    if (n === wr || n === Er || n === Ar || n === Cr) if (a === je) if (r = e.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (n === wr) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (n === Er) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (n === Ar) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (n === Cr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = e.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (n === wr) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (n === Er) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (n === Ar) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (n === Cr) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (n === _o || n === xo || n === vo || n === yo) if (r = e.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (n === _o) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (n === xo) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (n === vo) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (n === yo) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (n === Mo || n === So || n === bo) if (r = e.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (n === Mo || n === So) return a === je ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (n === bo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (n === To || n === wo || n === Eo || n === Ao || n === Co || n === Ro || n === Io || n === Po || n === Do || n === Lo || n === Uo || n === No || n === Fo || n === Bo) if (r = e.get("WEBGL_compressed_texture_astc"),
 r !== null) {
      if (n === To) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (n === wo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (n === Eo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (n === Ao) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (n === Co) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (n === Ro) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (n === Io) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (n === Po) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (n === Do) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (n === Lo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (n === Uo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (n === No) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (n === Fo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (n === Bo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (n === Oo || n === zo || n === ko) if (r = e.get("EXT_texture_compression_bptc"), r !== null) {
      if (n === Oo) return a === je ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (n === zo) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (n === ko) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (n === Vo || n === Go || n === Ho || n === Wo) if (r = e.get("EXT_texture_compression_rgtc"), r !== null) {
      if (n === Vo) return r.COMPRESSED_RED_RGTC1_EXT;
      if (n === Go) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (n === Ho) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (n === Wo) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return n === ps ? s30.UNSIGNED_INT_24_8 : s30[n] !== void 0 ? s30[n] : null;
  }
  return { convert: t };
}
var b_ = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, T_ = `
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

}`, Tc = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      let n = new sr(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      let t = e.cameras[0].viewport, n = new xt({ vertexShader: b_, fragmentShader: T_, uniforms: { depthColor: { value: this.texture }, depthWidth: {
 value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new rt(new Sn(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}, wc = class extends Bn {
  constructor(e, t) {
    super();
    let n = this, i = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, f = null, d = null, g = null, _ = typeof XRWebGLBinding < "u",
 m = new Tc(), p = {}, T = t.getContextAttributes(), b = null, v = null, E = [], A = [], P = new Q(), D = null, M = new Mt();
    M.viewport = new Qe();
    let y = new Mt();
    y.viewport = new Qe();
    let I = [M, y], U = new qa(), O = null, G = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(Y) {
      let te = E[Y];
      return te === void 0 && (te = new Ki(), E[Y] = te), te.getTargetRaySpace();
    }, this.getControllerGrip = function(Y) {
      let te = E[Y];
      return te === void 0 && (te = new Ki(), E[Y] = te), te.getGripSpace();
    }, this.getHand = function(Y) {
      let te = E[Y];
      return te === void 0 && (te = new Ki(), E[Y] = te), te.getHandSpace();
    };
    function q(Y) {
      let te = A.indexOf(Y.inputSource);
      if (te === -1) return;
      let ve = E[te];
      ve !== void 0 && (ve.update(Y.inputSource, Y.frame, c || a), ve.dispatchEvent({ type: Y.type, data: Y.inputSource }));
    }
    function H() {
      i.removeEventListener("select", q), i.removeEventListener("selectstart", q), i.removeEventListener("selectend", q), i.removeEventListener("squeeze",
 q), i.removeEventListener("squeezestart", q), i.removeEventListener("squeezeend", q), i.removeEventListener("end", H), i.removeEventListener("inputsourceschange",
 ne);
      for (let Y = 0; Y < E.length; Y++) {
        let te = A[Y];
        te !== null && (A[Y] = null, E[Y].disconnect(te));
      }
      O = null, G = null, m.reset();
      for (let Y in p) delete p[Y];
      e.setRenderTarget(b), d = null, f = null, u = null, i = null, v = null, $e.stop(), n.isPresenting = false, e.setPixelRatio(D), e.setSize(P.width,
 P.height, false), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Y) {
      r = Y, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Y) {
      o = Y, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(Y) {
      c = Y;
    }, this.getBaseLayer = function() {
      return f !== null ? f : d;
    }, this.getBinding = function() {
      return u === null && _ && (u = new XRWebGLBinding(i, t)), u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(Y) {
      if (i = Y, i !== null) {
        if (b = e.getRenderTarget(), i.addEventListener("select", q), i.addEventListener("selectstart", q), i.addEventListener("selectend", q),
 i.addEventListener("squeeze", q), i.addEventListener("squeezestart", q), i.addEventListener("squeezeend", q), i.addEventListener("end", H),
 i.addEventListener("inputsourceschange", ne), T.xrCompatible !== true && await t.makeXRCompatible(), D = e.getPixelRatio(), e.getSize(P), _ && "createProjectionLayer" in XRWebGLBinding.prototype) {

          let ve = null, Ie = null, be = null;
          T.depth && (be = T.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, ve = T.stencil ? ms : Zi, Ie = T.stencil ? ps : ti);
          let qe = { colorFormat: t.RGBA8, depthFormat: be, scaleFactor: r };
          u = this.getBinding(), f = u.createProjectionLayer(qe), i.updateRenderState({ layers: [f] }), e.setPixelRatio(1), e.setSize(f.textureWidth,
 f.textureHeight, false), v = new wt(f.textureWidth, f.textureHeight, { format: nn, type: fn, depthTexture: new ir(f.textureWidth, f.textureHeight,
 Ie, void 0, void 0, void 0, void 0, void 0, void 0, ve), stencilBuffer: T.stencil, colorSpace: e.outputColorSpace, samples: T.antialias ? 4 : 0,
 resolveDepthBuffer: f.ignoreDepthValues === false, resolveStencilBuffer: f.ignoreDepthValues === false });
        } else {
          let ve = { antialias: T.antialias, alpha: true, depth: T.depth, stencil: T.stencil, framebufferScaleFactor: r };
          d = new XRWebGLLayer(i, t, ve), i.updateRenderState({ baseLayer: d }), e.setPixelRatio(1), e.setSize(d.framebufferWidth, d.framebufferHeight,
 false), v = new wt(d.framebufferWidth, d.framebufferHeight, { format: nn, type: fn, colorSpace: e.outputColorSpace, stencilBuffer: T.stencil,
 resolveDepthBuffer: d.ignoreDepthValues === false, resolveStencilBuffer: d.ignoreDepthValues === false });
        }
        v.isXRRenderTarget = true, this.setFoveation(l), c = null, a = await i.requestReferenceSpace(o), $e.setContext(i), $e.start(), n.isPresenting = true,
 n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null) return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return m.getDepthTexture();
    };
    function ne(Y) {
      for (let te = 0; te < Y.removed.length; te++) {
        let ve = Y.removed[te], Ie = A.indexOf(ve);
        Ie >= 0 && (A[Ie] = null, E[Ie].disconnect(ve));
      }
      for (let te = 0; te < Y.added.length; te++) {
        let ve = Y.added[te], Ie = A.indexOf(ve);
        if (Ie === -1) {
          for (let qe = 0; qe < E.length; qe++) if (qe >= A.length) {
            A.push(ve), Ie = qe;
            break;
          } else if (A[qe] === null) {
            A[qe] = ve, Ie = qe;
            break;
          }
          if (Ie === -1) break;
        }
        let be = E[Ie];
        be && be.connect(ve);
      }
    }
    let W = new C(), ue = new C();
    function _e(Y, te, ve) {
      W.setFromMatrixPosition(te.matrixWorld), ue.setFromMatrixPosition(ve.matrixWorld);
      let Ie = W.distanceTo(ue), be = te.projectionMatrix.elements, qe = ve.projectionMatrix.elements, ot = be[14] / (be[10] - 1), R = be[14] / (be[10] + 1),
 ee = (be[9] + 1) / be[5], $ = (be[9] - 1) / be[5], J = (be[8] - 1) / be[0], Z = (qe[8] + 1) / qe[0], ce = ot * J, ie = ot * Z, he = Ie / (-J + Z),
 Oe = he * -J;
      if (te.matrixWorld.decompose(Y.position, Y.quaternion, Y.scale), Y.translateX(Oe), Y.translateZ(he), Y.matrixWorld.compose(Y.position,
 Y.quaternion, Y.scale), Y.matrixWorldInverse.copy(Y.matrixWorld).invert(), be[10] === -1) Y.projectionMatrix.copy(te.projectionMatrix), Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);
      else {
        let Be = ot + he, w = R + he, x = ce - Oe, B = ie + (Ie - Oe), V = ee * R / w * Be, j = $ * R / w * Be;
        Y.projectionMatrix.makePerspective(x, B, V, j, Be, w), Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert();
      }
    }
    function ye(Y, te) {
      te === null ? Y.matrixWorld.copy(Y.matrix) : Y.matrixWorld.multiplyMatrices(te.matrixWorld, Y.matrix), Y.matrixWorldInverse.copy(Y.matrixWorld).invert();
    }
    this.updateCamera = function(Y) {
      if (i === null) return;
      let te = Y.near, ve = Y.far;
      m.texture !== null && (m.depthNear > 0 && (te = m.depthNear), m.depthFar > 0 && (ve = m.depthFar)), U.near = y.near = M.near = te, U.far = y.far = M.far = ve,
 (O !== U.near || G !== U.far) && (i.updateRenderState({ depthNear: U.near, depthFar: U.far }), O = U.near, G = U.far), U.layers.mask = Y.layers.mask | 6,
 M.layers.mask = U.layers.mask & 3, y.layers.mask = U.layers.mask & 5;
      let Ie = Y.parent, be = U.cameras;
      ye(U, Ie);
      for (let qe = 0; qe < be.length; qe++) ye(be[qe], Ie);
      be.length === 2 ? _e(U, M, y) : U.projectionMatrix.copy(M.projectionMatrix), ke(Y, U, Ie);
    };
    function ke(Y, te, ve) {
      ve === null ? Y.matrix.copy(te.matrixWorld) : (Y.matrix.copy(ve.matrixWorld), Y.matrix.invert(), Y.matrix.multiply(te.matrixWorld)), Y.matrix.decompose(Y.position,
 Y.quaternion, Y.scale), Y.updateMatrixWorld(true), Y.projectionMatrix.copy(te.projectionMatrix), Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),
 Y.isPerspectiveCamera && (Y.fov = _a * 2 * Math.atan(1 / Y.projectionMatrix.elements[5]), Y.zoom = 1);
    }
    this.getCamera = function() {
      return U;
    }, this.getFoveation = function() {
      if (!(f === null && d === null)) return l;
    }, this.setFoveation = function(Y) {
      l = Y, f !== null && (f.fixedFoveation = Y), d !== null && d.fixedFoveation !== void 0 && (d.fixedFoveation = Y);
    }, this.hasDepthSensing = function() {
      return m.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return m.getMesh(U);
    }, this.getCameraTexture = function(Y) {
      return p[Y];
    };
    let Je = null;
    function nt(Y, te) {
      if (h = te.getViewerPose(c || a), g = te, h !== null) {
        let ve = h.views;
        d !== null && (e.setRenderTargetFramebuffer(v, d.framebuffer), e.setRenderTarget(v));
        let Ie = false;
        ve.length !== U.cameras.length && (U.cameras.length = 0, Ie = true);
        for (let R = 0; R < ve.length; R++) {
          let ee = ve[R], $ = null;
          if (d !== null) $ = d.getViewport(ee);
          else {
            let Z = u.getViewSubImage(f, ee);
            $ = Z.viewport, R === 0 && (e.setRenderTargetTextures(v, Z.colorTexture, Z.depthStencilTexture), e.setRenderTarget(v));
          }
          let J = I[R];
          J === void 0 && (J = new Mt(), J.layers.enable(R), J.viewport = new Qe(), I[R] = J), J.matrix.fromArray(ee.transform.matrix), J.matrix.decompose(J.position,
 J.quaternion, J.scale), J.projectionMatrix.fromArray(ee.projectionMatrix), J.projectionMatrixInverse.copy(J.projectionMatrix).invert(), J.viewport.set($.x,
 $.y, $.width, $.height), R === 0 && (U.matrix.copy(J.matrix), U.matrix.decompose(U.position, U.quaternion, U.scale)), Ie === true && U.cameras.push(J);
        }
        let be = i.enabledFeatures;
        if (be && be.includes("depth-sensing") && i.depthUsage == "gpu-optimized" && _) {
          u = n.getBinding();
          let R = u.getDepthInformation(ve[0]);
          R && R.isValid && R.texture && m.init(R, i.renderState);
        }
        if (be && be.includes("camera-access") && _) {
          e.state.unbindTexture(), u = n.getBinding();
          for (let R = 0; R < ve.length; R++) {
            let ee = ve[R].camera;
            if (ee) {
              let $ = p[ee];
              $ || ($ = new sr(), p[ee] = $);
              let J = u.getCameraImage(ee);
              $.sourceTexture = J;
            }
          }
        }
      }
      for (let ve = 0; ve < E.length; ve++) {
        let Ie = A[ve], be = E[ve];
        Ie !== null && be !== void 0 && be.update(Ie, te, c || a);
      }
      Je && Je(Y, te), te.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: te }), g = null;
    }
    let $e = new Tu();
    $e.setAnimationLoop(nt), this.setAnimationLoop = function(Y) {
      Je = Y;
    }, this.dispose = function() {
    };
  }
}, wi = new Xt(), w_ = new et();
function E_(s30, e) {
  function t(m, p) {
    m.matrixAutoUpdate === true && m.updateMatrix(), p.value.copy(m.matrix);
  }
  function n(m, p) {
    p.color.getRGB(m.fogColor.value, oc(s30)), p.isFog ? (m.fogNear.value = p.near, m.fogFar.value = p.far) : p.isFogExp2 && (m.fogDensity.value = p.density);
  }
  function i(m, p, T, b, v) {
    p.isMeshBasicMaterial || p.isMeshLambertMaterial ? r(m, p) : p.isMeshToonMaterial ? (r(m, p), u(m, p)) : p.isMeshPhongMaterial ? (r(m, p),
 h(m, p)) : p.isMeshStandardMaterial ? (r(m, p), f(m, p), p.isMeshPhysicalMaterial && d(m, p, v)) : p.isMeshMatcapMaterial ? (r(m, p), g(m, p)) : p.isMeshDepthMaterial ? r(m,
 p) : p.isMeshDistanceMaterial ? (r(m, p), _(m, p)) : p.isMeshNormalMaterial ? r(m, p) : p.isLineBasicMaterial ? (a(m, p), p.isLineDashedMaterial && o(m,
 p)) : p.isPointsMaterial ? l(m, p, T, b) : p.isSpriteMaterial ? c(m, p) : p.isShadowMaterial ? (m.color.value.copy(p.color), m.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = false);
  }
  function r(m, p) {
    m.opacity.value = p.opacity, p.color && m.diffuse.value.copy(p.color), p.emissive && m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),
 p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)),
 p.bumpMap && (m.bumpMap.value = p.bumpMap, t(p.bumpMap, m.bumpMapTransform), m.bumpScale.value = p.bumpScale, p.side === Ct && (m.bumpScale.value *= -1)),
 p.normalMap && (m.normalMap.value = p.normalMap, t(p.normalMap, m.normalMapTransform), m.normalScale.value.copy(p.normalScale), p.side === Ct && m.normalScale.value.negate()),
 p.displacementMap && (m.displacementMap.value = p.displacementMap, t(p.displacementMap, m.displacementMapTransform), m.displacementScale.value = p.displacementScale,
 m.displacementBias.value = p.displacementBias), p.emissiveMap && (m.emissiveMap.value = p.emissiveMap, t(p.emissiveMap, m.emissiveMapTransform)),
 p.specularMap && (m.specularMap.value = p.specularMap, t(p.specularMap, m.specularMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
    let T = e.get(p), b = T.envMap, v = T.envMapRotation;
    b && (m.envMap.value = b, wi.copy(v), wi.x *= -1, wi.y *= -1, wi.z *= -1, b.isCubeTexture && b.isRenderTargetTexture === false && (wi.y *= -1,
 wi.z *= -1), m.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(wi)), m.flipEnvMap.value = b.isCubeTexture && b.isRenderTargetTexture === false ? -1 : 1,
 m.reflectivity.value = p.reflectivity, m.ior.value = p.ior, m.refractionRatio.value = p.refractionRatio), p.lightMap && (m.lightMap.value = p.lightMap,
 m.lightMapIntensity.value = p.lightMapIntensity, t(p.lightMap, m.lightMapTransform)), p.aoMap && (m.aoMap.value = p.aoMap, m.aoMapIntensity.value = p.aoMapIntensity,
 t(p.aoMap, m.aoMapTransform));
  }
  function a(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, p.map && (m.map.value = p.map, t(p.map, m.mapTransform));
  }
  function o(m, p) {
    m.dashSize.value = p.dashSize, m.totalSize.value = p.dashSize + p.gapSize, m.scale.value = p.scale;
  }
  function l(m, p, T, b) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.size.value = p.size * T, m.scale.value = b * 0.5, p.map && (m.map.value = p.map,
 t(p.map, m.uvTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function c(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.rotation.value = p.rotation, p.map && (m.map.value = p.map, t(p.map, m.mapTransform)),
 p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function h(m, p) {
    m.specular.value.copy(p.specular), m.shininess.value = Math.max(p.shininess, 1e-4);
  }
  function u(m, p) {
    p.gradientMap && (m.gradientMap.value = p.gradientMap);
  }
  function f(m, p) {
    m.metalness.value = p.metalness, p.metalnessMap && (m.metalnessMap.value = p.metalnessMap, t(p.metalnessMap, m.metalnessMapTransform)), m.roughness.value = p.roughness,
 p.roughnessMap && (m.roughnessMap.value = p.roughnessMap, t(p.roughnessMap, m.roughnessMapTransform)), p.envMap && (m.envMapIntensity.value = p.envMapIntensity);
  }
  function d(m, p, T) {
    m.ior.value = p.ior, p.sheen > 0 && (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), m.sheenRoughness.value = p.sheenRoughness,
 p.sheenColorMap && (m.sheenColorMap.value = p.sheenColorMap, t(p.sheenColorMap, m.sheenColorMapTransform)), p.sheenRoughnessMap && (m.sheenRoughnessMap.value = p.sheenRoughnessMap,
 t(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))), p.clearcoat > 0 && (m.clearcoat.value = p.clearcoat, m.clearcoatRoughness.value = p.clearcoatRoughness,
 p.clearcoatMap && (m.clearcoatMap.value = p.clearcoatMap, t(p.clearcoatMap, m.clearcoatMapTransform)), p.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap,
 t(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (m.clearcoatNormalMap.value = p.clearcoatNormalMap, t(p.clearcoatNormalMap,
 m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === Ct && m.clearcoatNormalScale.value.negate())),
 p.dispersion > 0 && (m.dispersion.value = p.dispersion), p.iridescence > 0 && (m.iridescence.value = p.iridescence, m.iridescenceIOR.value = p.iridescenceIOR,
 m.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1],
 p.iridescenceMap && (m.iridescenceMap.value = p.iridescenceMap, t(p.iridescenceMap, m.iridescenceMapTransform)), p.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = p.iridescenceThicknessMap,
 t(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), p.transmission > 0 && (m.transmission.value = p.transmission, m.transmissionSamplerMap.value = T.texture,
 m.transmissionSamplerSize.value.set(T.width, T.height), p.transmissionMap && (m.transmissionMap.value = p.transmissionMap, t(p.transmissionMap,
 m.transmissionMapTransform)), m.thickness.value = p.thickness, p.thicknessMap && (m.thicknessMap.value = p.thicknessMap, t(p.thicknessMap, m.thicknessMapTransform)),
 m.attenuationDistance.value = p.attenuationDistance, m.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (m.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation),
 p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (m.anisotropyMap.value = p.anisotropyMap, t(p.anisotropyMap, m.anisotropyMapTransform))),
 m.specularIntensity.value = p.specularIntensity, m.specularColor.value.copy(p.specularColor), p.specularColorMap && (m.specularColorMap.value = p.specularColorMap,
 t(p.specularColorMap, m.specularColorMapTransform)), p.specularIntensityMap && (m.specularIntensityMap.value = p.specularIntensityMap, t(p.specularIntensityMap,
 m.specularIntensityMapTransform));
  }
  function g(m, p) {
    p.matcap && (m.matcap.value = p.matcap);
  }
  function _(m, p) {
    let T = e.get(p).light;
    m.referencePosition.value.setFromMatrixPosition(T.matrixWorld), m.nearDistance.value = T.shadow.camera.near, m.farDistance.value = T.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: i };
}
function A_(s30, e, t, n) {
  let i = {}, r = {}, a = [], o = s30.getParameter(s30.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(T, b) {
    let v = b.program;
    n.uniformBlockBinding(T, v);
  }
  function c(T, b) {
    let v = i[T.id];
    v === void 0 && (g(T), v = h(T), i[T.id] = v, T.addEventListener("dispose", m));
    let E = b.program;
    n.updateUBOMapping(T, E);
    let A = e.render.frame;
    r[T.id] !== A && (f(T), r[T.id] = A);
  }
  function h(T) {
    let b = u();
    T.__bindingPointIndex = b;
    let v = s30.createBuffer(), E = T.__size, A = T.usage;
    return s30.bindBuffer(s30.UNIFORM_BUFFER, v), s30.bufferData(s30.UNIFORM_BUFFER, E, A), s30.bindBuffer(s30.UNIFORM_BUFFER, null), s30.bindBufferBase(s30.UNIFORM_BUFFER,
 b, v), v;
  }
  function u() {
    for (let T = 0; T < o; T++) if (a.indexOf(T) === -1) return a.push(T), T;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(T) {
    let b = i[T.id], v = T.uniforms, E = T.__cache;
    s30.bindBuffer(s30.UNIFORM_BUFFER, b);
    for (let A = 0, P = v.length; A < P; A++) {
      let D = Array.isArray(v[A]) ? v[A] : [v[A]];
      for (let M = 0, y = D.length; M < y; M++) {
        let I = D[M];
        if (d(I, A, M, E) === true) {
          let U = I.__offset, O = Array.isArray(I.value) ? I.value : [I.value], G = 0;
          for (let q = 0; q < O.length; q++) {
            let H = O[q], ne = _(H);
            typeof H == "number" || typeof H == "boolean" ? (I.__data[0] = H, s30.bufferSubData(s30.UNIFORM_BUFFER, U + G, I.__data)) : H.isMatrix3 ? (I.__data[0] = H.elements[0],
 I.__data[1] = H.elements[1], I.__data[2] = H.elements[2], I.__data[3] = 0, I.__data[4] = H.elements[3], I.__data[5] = H.elements[4], I.__data[6] = H.elements[5],
 I.__data[7] = 0, I.__data[8] = H.elements[6], I.__data[9] = H.elements[7], I.__data[10] = H.elements[8], I.__data[11] = 0) : (H.toArray(I.__data,
 G), G += ne.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          s30.bufferSubData(s30.UNIFORM_BUFFER, U, I.__data);
        }
      }
    }
    s30.bindBuffer(s30.UNIFORM_BUFFER, null);
  }
  function d(T, b, v, E) {
    let A = T.value, P = b + "_" + v;
    if (E[P] === void 0) return typeof A == "number" || typeof A == "boolean" ? E[P] = A : E[P] = A.clone(), true;
    {
      let D = E[P];
      if (typeof A == "number" || typeof A == "boolean") {
        if (D !== A) return E[P] = A, true;
      } else if (D.equals(A) === false) return D.copy(A), true;
    }
    return false;
  }
  function g(T) {
    let b = T.uniforms, v = 0, E = 16;
    for (let P = 0, D = b.length; P < D; P++) {
      let M = Array.isArray(b[P]) ? b[P] : [b[P]];
      for (let y = 0, I = M.length; y < I; y++) {
        let U = M[y], O = Array.isArray(U.value) ? U.value : [U.value];
        for (let G = 0, q = O.length; G < q; G++) {
          let H = O[G], ne = _(H), W = v % E, ue = W % ne.boundary, _e = W + ue;
          v += ue, _e !== 0 && E - _e < ne.storage && (v += E - _e), U.__data = new Float32Array(ne.storage / Float32Array.BYTES_PER_ELEMENT),
 U.__offset = v, v += ne.storage;
        }
      }
    }
    let A = v % E;
    return A > 0 && (v += E - A), T.__size = v, T.__cache = {}, this;
  }
  function _(T) {
    let b = { boundary: 0, storage: 0 };
    return typeof T == "number" || typeof T == "boolean" ? (b.boundary = 4, b.storage = 4) : T.isVector2 ? (b.boundary = 8, b.storage = 8) : T.isVector3 || T.isColor ? (b.boundary = 16,
 b.storage = 12) : T.isVector4 ? (b.boundary = 16, b.storage = 16) : T.isMatrix3 ? (b.boundary = 48, b.storage = 48) : T.isMatrix4 ? (b.boundary = 64,
 b.storage = 64) : T.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",
 T), b;
  }
  function m(T) {
    let b = T.target;
    b.removeEventListener("dispose", m);
    let v = a.indexOf(b.__bindingPointIndex);
    a.splice(v, 1), s30.deleteBuffer(i[b.id]), delete i[b.id], delete r[b.id];
  }
  function p() {
    for (let T in i) s30.deleteBuffer(i[T]);
    a = [], i = {}, r = {};
  }
  return { bind: l, update: c, dispose: p };
}
var Zo = class {
  constructor(e = {}) {
    let { canvas: t = qh(), context: n = null, depth: i = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: l = true,
 preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: u = false, reversedDepthBuffer: f = false } = e;
    this.isWebGLRenderer = true;
    let d;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      d = n.getContextAttributes().alpha;
    } else d = a;
    let g = new Uint32Array(4), _ = new Int32Array(4), m = null, p = null, T = [], b = [];
    this.domElement = t, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true,
 this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = Vn, this.toneMappingExposure = 1,
 this.transmissionResolutionScale = 1;
    let v = this, E = false;
    this._outputColorSpace = Nt;
    let A = 0, P = 0, D = null, M = -1, y = null, I = new Qe(), U = new Qe(), O = null, G = new Ae(0), q = 0, H = t.width, ne = t.height, W = 1,
 ue = null, _e = null, ye = new Qe(0, 0, H, ne), ke = new Qe(0, 0, H, ne), Je = false, nt = new ts(), $e = false, Y = false, te = new et(), ve = new C(),
 Ie = new Qe(), be = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, qe = false;
    function ot() {
      return D === null ? W : 1;
    }
    let R = n;
    function ee(S, N) {
      return t.getContext(S, N);
    }
    try {
      let S = { alpha: true, depth: i, stencil: r, antialias: o, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: u };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${"180"}`), t.addEventListener("webglcontextlost", de, false), t.addEventListener("webglcontextrestored",
 Me, false), t.addEventListener("webglcontextcreationerror", re, false), R === null) {
        let N = "webgl2";
        if (R = ee(N, S), R === null) throw ee(N) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (S) {
      throw console.error("THREE.WebGLRenderer: " + S.message), S;
    }
    let $, J, Z, ce, ie, he, Oe, Be, w, x, B, V, j, X, Ce, le, Te, we, se, ge, Ne, Re, pe, Ge;
    function L() {
      $ = new Xm(R), $.init(), Re = new S_(R, $), J = new Om(R, $, e, Re), Z = new y_(R, $), J.reversedDepthBuffer && f && Z.buffers.depth.setReversed(true),
 ce = new Zm(R), ie = new o_(), he = new M_(R, $, Z, ie, J, Re, ce), Oe = new km(v), Be = new Wm(v), w = new jd(R), pe = new Fm(R, w), x = new qm(R,
 w, ce, pe), B = new $m(R, x, w, ce), se = new Jm(R, J, he), le = new zm(ie), V = new a_(v, Oe, Be, $, J, pe, le), j = new E_(v, ie), X = new c_(),
 Ce = new m_($), we = new Nm(v, Oe, Be, Z, B, d, l), Te = new x_(v, B, J), Ge = new A_(R, ce, J, Z), ge = new Bm(R, $, ce), Ne = new Ym(R, $,
 ce), ce.programs = V.programs, v.capabilities = J, v.extensions = $, v.properties = ie, v.renderLists = X, v.shadowMap = Te, v.state = Z, v.info = ce;
    }
    L();
    let oe = new wc(v, R);
    this.xr = oe, this.getContext = function() {
      return R;
    }, this.getContextAttributes = function() {
      return R.getContextAttributes();
    }, this.forceContextLoss = function() {
      let S = $.get("WEBGL_lose_context");
      S && S.loseContext();
    }, this.forceContextRestore = function() {
      let S = $.get("WEBGL_lose_context");
      S && S.restoreContext();
    }, this.getPixelRatio = function() {
      return W;
    }, this.setPixelRatio = function(S) {
      S !== void 0 && (W = S, this.setSize(H, ne, false));
    }, this.getSize = function(S) {
      return S.set(H, ne);
    }, this.setSize = function(S, N, z = true) {
      if (oe.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      H = S, ne = N, t.width = Math.floor(S * W), t.height = Math.floor(N * W), z === true && (t.style.width = S + "px", t.style.height = N + "px"),
 this.setViewport(0, 0, S, N);
    }, this.getDrawingBufferSize = function(S) {
      return S.set(H * W, ne * W).floor();
    }, this.setDrawingBufferSize = function(S, N, z) {
      H = S, ne = N, W = z, t.width = Math.floor(S * z), t.height = Math.floor(N * z), this.setViewport(0, 0, S, N);
    }, this.getCurrentViewport = function(S) {
      return S.copy(I);
    }, this.getViewport = function(S) {
      return S.copy(ye);
    }, this.setViewport = function(S, N, z, k) {
      S.isVector4 ? ye.set(S.x, S.y, S.z, S.w) : ye.set(S, N, z, k), Z.viewport(I.copy(ye).multiplyScalar(W).round());
    }, this.getScissor = function(S) {
      return S.copy(ke);
    }, this.setScissor = function(S, N, z, k) {
      S.isVector4 ? ke.set(S.x, S.y, S.z, S.w) : ke.set(S, N, z, k), Z.scissor(U.copy(ke).multiplyScalar(W).round());
    }, this.getScissorTest = function() {
      return Je;
    }, this.setScissorTest = function(S) {
      Z.setScissorTest(Je = S);
    }, this.setOpaqueSort = function(S) {
      ue = S;
    }, this.setTransparentSort = function(S) {
      _e = S;
    }, this.getClearColor = function(S) {
      return S.copy(we.getClearColor());
    }, this.setClearColor = function() {
      we.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return we.getClearAlpha();
    }, this.setClearAlpha = function() {
      we.setClearAlpha(...arguments);
    }, this.clear = function(S = true, N = true, z = true) {
      let k = 0;
      if (S) {
        let F = false;
        if (D !== null) {
          let ae = D.texture.format;
          F = ae === go || ae === mo || ae === po;
        }
        if (F) {
          let ae = D.texture.type, me = ae === fn || ae === ti || ae === fs || ae === ps || ae === ho || ae === uo, Se = we.getClearColor(),
 xe = we.getClearAlpha(), Ue = Se.r, Fe = Se.g, De = Se.b;
          me ? (g[0] = Ue, g[1] = Fe, g[2] = De, g[3] = xe, R.clearBufferuiv(R.COLOR, 0, g)) : (_[0] = Ue, _[1] = Fe, _[2] = De, _[3] = xe, R.clearBufferiv(R.COLOR,
 0, _));
        } else k |= R.COLOR_BUFFER_BIT;
      }
      N && (k |= R.DEPTH_BUFFER_BIT), z && (k |= R.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), R.clear(k);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", de, false), t.removeEventListener("webglcontextrestored", Me, false), t.removeEventListener("webglcontextcreationerror",
 re, false), we.dispose(), X.dispose(), Ce.dispose(), ie.dispose(), Oe.dispose(), Be.dispose(), B.dispose(), pe.dispose(), Ge.dispose(), V.dispose(),
 oe.dispose(), oe.removeEventListener("sessionstart", xn), oe.removeEventListener("sessionend", Cc), ri.stop();
    };
    function de(S) {
      S.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), E = true;
    }
    function Me() {
      console.log("THREE.WebGLRenderer: Context Restored."), E = false;
      let S = ce.autoReset, N = Te.enabled, z = Te.autoUpdate, k = Te.needsUpdate, F = Te.type;
      L(), ce.autoReset = S, Te.enabled = N, Te.autoUpdate = z, Te.needsUpdate = k, Te.type = F;
    }
    function re(S) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", S.statusMessage);
    }
    function K(S) {
      let N = S.target;
      N.removeEventListener("dispose", K), Ee(N);
    }
    function Ee(S) {
      ze(S), ie.remove(S);
    }
    function ze(S) {
      let N = ie.get(S).programs;
      N !== void 0 && (N.forEach(function(z) {
        V.releaseProgram(z);
      }), S.isShaderMaterial && V.releaseShaderCache(S));
    }
    this.renderBufferDirect = function(S, N, z, k, F, ae) {
      N === null && (N = be);
      let me = F.isMesh && F.matrixWorld.determinant() < 0, Se = Ou(S, N, z, k, F);
      Z.setMaterial(k, me);
      let xe = z.index, Ue = 1;
      if (k.wireframe === true) {
        if (xe = x.getWireframeAttribute(z), xe === void 0) return;
        Ue = 2;
      }
      let Fe = z.drawRange, De = z.attributes.position, Ye = Fe.start * Ue, it = (Fe.start + Fe.count) * Ue;
      ae !== null && (Ye = Math.max(Ye, ae.start * Ue), it = Math.min(it, (ae.start + ae.count) * Ue)), xe !== null ? (Ye = Math.max(Ye, 0),
 it = Math.min(it, xe.count)) : De != null && (Ye = Math.max(Ye, 0), it = Math.min(it, De.count));
      let gt = it - Ye;
      if (gt < 0 || gt === 1 / 0) return;
      pe.setup(F, k, Se, z, xe);
      let ht, at = ge;
      if (xe !== null && (ht = w.get(xe), at = Ne, at.setIndex(ht)), F.isMesh) k.wireframe === true ? (Z.setLineWidth(k.wireframeLinewidth * ot()),
 at.setMode(R.LINES)) : at.setMode(R.TRIANGLES);
      else if (F.isLine) {
        let Le = k.linewidth;
        Le === void 0 && (Le = 1), Z.setLineWidth(Le * ot()), F.isLineSegments ? at.setMode(R.LINES) : F.isLineLoop ? at.setMode(R.LINE_LOOP) : at.setMode(R.LINE_STRIP);
      } else F.isPoints ? at.setMode(R.POINTS) : F.isSprite && at.setMode(R.TRIANGLES);
      if (F.isBatchedMesh) if (F._multiDrawInstances !== null) Ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),
 at.renderMultiDrawInstances(F._multiDrawStarts, F._multiDrawCounts, F._multiDrawCount, F._multiDrawInstances);
      else if ($.get("WEBGL_multi_draw")) at.renderMultiDraw(F._multiDrawStarts, F._multiDrawCounts, F._multiDrawCount);
      else {
        let Le = F._multiDrawStarts, ft = F._multiDrawCounts, Ke = F._multiDrawCount, Vt = xe ? w.get(xe).bytesPerElement : 1, Ci = ie.get(k).currentProgram.getUniforms();
        for (let Gt = 0; Gt < Ke; Gt++) Ci.setValue(R, "_gl_DrawID", Gt), at.render(Le[Gt] / Vt, ft[Gt]);
      }
      else if (F.isInstancedMesh) at.renderInstances(Ye, gt, F.count);
      else if (z.isInstancedBufferGeometry) {
        let Le = z._maxInstanceCount !== void 0 ? z._maxInstanceCount : 1 / 0, ft = Math.min(z.instanceCount, Le);
        at.renderInstances(Ye, gt, ft);
      } else at.render(Ye, gt);
    };
    function lt(S, N, z) {
      S.transparent === true && S.side === Zt && S.forceSinglePass === false ? (S.side = Ct, S.needsUpdate = true, Br(S, N, z), S.side = Fn,
 S.needsUpdate = true, Br(S, N, z), S.side = Zt) : Br(S, N, z);
    }
    this.compile = function(S, N, z = null) {
      z === null && (z = S), p = Ce.get(z), p.init(N), b.push(p), z.traverseVisible(function(F) {
        F.isLight && F.layers.test(N.layers) && (p.pushLight(F), F.castShadow && p.pushShadow(F));
      }), S !== z && S.traverseVisible(function(F) {
        F.isLight && F.layers.test(N.layers) && (p.pushLight(F), F.castShadow && p.pushShadow(F));
      }), p.setupLights();
      let k = /* @__PURE__ */ new Set();
      return S.traverse(function(F) {
        if (!(F.isMesh || F.isPoints || F.isLine || F.isSprite)) return;
        let ae = F.material;
        if (ae) if (Array.isArray(ae)) for (let me = 0; me < ae.length; me++) {
          let Se = ae[me];
          lt(Se, z, F), k.add(Se);
        }
        else lt(ae, z, F), k.add(ae);
      }), p = b.pop(), k;
    }, this.compileAsync = function(S, N, z = null) {
      let k = this.compile(S, N, z);
      return new Promise((F) => {
        function ae() {
          if (k.forEach(function(me) {
            ie.get(me).currentProgram.isReady() && k.delete(me);
          }), k.size === 0) {
            F(S);
            return;
          }
          setTimeout(ae, 10);
        }
        $.get("KHR_parallel_shader_compile") !== null ? ae() : setTimeout(ae, 10);
      });
    };
    let tt = null;
    function An(S) {
      tt && tt(S);
    }
    function xn() {
      ri.stop();
    }
    function Cc() {
      ri.start();
    }
    let ri = new Tu();
    ri.setAnimationLoop(An), typeof self < "u" && ri.setContext(self), this.setAnimationLoop = function(S) {
      tt = S, oe.setAnimationLoop(S), S === null ? ri.stop() : ri.start();
    }, oe.addEventListener("sessionstart", xn), oe.addEventListener("sessionend", Cc), this.render = function(S, N) {
      if (N !== void 0 && N.isCamera !== true) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (E === true) return;
      if (S.matrixWorldAutoUpdate === true && S.updateMatrixWorld(), N.parent === null && N.matrixWorldAutoUpdate === true && N.updateMatrixWorld(),
 oe.enabled === true && oe.isPresenting === true && (oe.cameraAutoUpdate === true && oe.updateCamera(N), N = oe.getCamera()), S.isScene === true && S.onBeforeRender(v,
 S, N, D), p = Ce.get(S, b.length), p.init(N), b.push(p), te.multiplyMatrices(N.projectionMatrix, N.matrixWorldInverse), nt.setFromProjectionMatrix(te,
 cn, N.reversedDepth), Y = this.localClippingEnabled, $e = le.init(this.clippingPlanes, Y), m = X.get(S, T.length), m.init(), T.push(m), oe.enabled === true && oe.isPresenting === true) {

        let ae = v.xr.getDepthSensingMesh();
        ae !== null && nl(ae, N, -1 / 0, v.sortObjects);
      }
      nl(S, N, 0, v.sortObjects), m.finish(), v.sortObjects === true && m.sort(ue, _e), qe = oe.enabled === false || oe.isPresenting === false || oe.hasDepthSensing() === false,
 qe && we.addToRenderList(m, S), this.info.render.frame++, $e === true && le.beginShadows();
      let z = p.state.shadowsArray;
      Te.render(z, S, N), $e === true && le.endShadows(), this.info.autoReset === true && this.info.reset();
      let k = m.opaque, F = m.transmissive;
      if (p.setupLights(), N.isArrayCamera) {
        let ae = N.cameras;
        if (F.length > 0) for (let me = 0, Se = ae.length; me < Se; me++) {
          let xe = ae[me];
          Ic(k, F, S, xe);
        }
        qe && we.render(S);
        for (let me = 0, Se = ae.length; me < Se; me++) {
          let xe = ae[me];
          Rc(m, S, xe, xe.viewport);
        }
      } else F.length > 0 && Ic(k, F, S, N), qe && we.render(S), Rc(m, S, N);
      D !== null && P === 0 && (he.updateMultisampleRenderTarget(D), he.updateRenderTargetMipmap(D)), S.isScene === true && S.onAfterRender(v,
 S, N), pe.resetDefaultState(), M = -1, y = null, b.pop(), b.length > 0 ? (p = b[b.length - 1], $e === true && le.setGlobalState(v.clippingPlanes,
 p.state.camera)) : p = null, T.pop(), T.length > 0 ? m = T[T.length - 1] : m = null;
    };
    function nl(S, N, z, k) {
      if (S.visible === false) return;
      if (S.layers.test(N.layers)) {
        if (S.isGroup) z = S.renderOrder;
        else if (S.isLOD) S.autoUpdate === true && S.update(N);
        else if (S.isLight) p.pushLight(S), S.castShadow && p.pushShadow(S);
        else if (S.isSprite) {
          if (!S.frustumCulled || nt.intersectsSprite(S)) {
            k && Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(te);
            let me = B.update(S), Se = S.material;
            Se.visible && m.push(S, me, Se, z, Ie.z, null);
          }
        } else if ((S.isMesh || S.isLine || S.isPoints) && (!S.frustumCulled || nt.intersectsObject(S))) {
          let me = B.update(S), Se = S.material;
          if (k && (S.boundingSphere !== void 0 ? (S.boundingSphere === null && S.computeBoundingSphere(), Ie.copy(S.boundingSphere.center)) : (me.boundingSphere === null && me.computeBoundingSphere(),
 Ie.copy(me.boundingSphere.center)), Ie.applyMatrix4(S.matrixWorld).applyMatrix4(te)), Array.isArray(Se)) {
            let xe = me.groups;
            for (let Ue = 0, Fe = xe.length; Ue < Fe; Ue++) {
              let De = xe[Ue], Ye = Se[De.materialIndex];
              Ye && Ye.visible && m.push(S, me, Ye, z, Ie.z, De);
            }
          } else Se.visible && m.push(S, me, Se, z, Ie.z, null);
        }
      }
      let ae = S.children;
      for (let me = 0, Se = ae.length; me < Se; me++) nl(ae[me], N, z, k);
    }
    function Rc(S, N, z, k) {
      let F = S.opaque, ae = S.transmissive, me = S.transparent;
      p.setupLightsView(z), $e === true && le.setGlobalState(v.clippingPlanes, z), k && Z.viewport(I.copy(k)), F.length > 0 && Fr(F, N, z), ae.length > 0 && Fr(ae,
 N, z), me.length > 0 && Fr(me, N, z), Z.buffers.depth.setTest(true), Z.buffers.depth.setMask(true), Z.buffers.color.setMask(true), Z.setPolygonOffset(false);
    }
    function Ic(S, N, z, k) {
      if ((z.isScene === true ? z.overrideMaterial : null) !== null) return;
      p.state.transmissionRenderTarget[k.id] === void 0 && (p.state.transmissionRenderTarget[k.id] = new wt(1, 1, { generateMipmaps: true, type: $.has("EXT_color_buffer_half_float") || $.has("EXT_color_buffer_float") ? kt : fn,
 minFilter: ei, samples: 4, stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: Ze.workingColorSpace }));
      let ae = p.state.transmissionRenderTarget[k.id], me = k.viewport || I;
      ae.setSize(me.z * v.transmissionResolutionScale, me.w * v.transmissionResolutionScale);
      let Se = v.getRenderTarget(), xe = v.getActiveCubeFace(), Ue = v.getActiveMipmapLevel();
      v.setRenderTarget(ae), v.getClearColor(G), q = v.getClearAlpha(), q < 1 && v.setClearColor(16777215, 0.5), v.clear(), qe && we.render(z);
      let Fe = v.toneMapping;
      v.toneMapping = Vn;
      let De = k.viewport;
      if (k.viewport !== void 0 && (k.viewport = void 0), p.setupLightsView(k), $e === true && le.setGlobalState(v.clippingPlanes, k), Fr(S,
 z, k), he.updateMultisampleRenderTarget(ae), he.updateRenderTargetMipmap(ae), $.has("WEBGL_multisampled_render_to_texture") === false) {
        let Ye = false;
        for (let it = 0, gt = N.length; it < gt; it++) {
          let ht = N[it], at = ht.object, Le = ht.geometry, ft = ht.material, Ke = ht.group;
          if (ft.side === Zt && at.layers.test(k.layers)) {
            let Vt = ft.side;
            ft.side = Ct, ft.needsUpdate = true, Pc(at, z, k, Le, ft, Ke), ft.side = Vt, ft.needsUpdate = true, Ye = true;
          }
        }
        Ye === true && (he.updateMultisampleRenderTarget(ae), he.updateRenderTargetMipmap(ae));
      }
      v.setRenderTarget(Se, xe, Ue), v.setClearColor(G, q), De !== void 0 && (k.viewport = De), v.toneMapping = Fe;
    }
    function Fr(S, N, z) {
      let k = N.isScene === true ? N.overrideMaterial : null;
      for (let F = 0, ae = S.length; F < ae; F++) {
        let me = S[F], Se = me.object, xe = me.geometry, Ue = me.group, Fe = me.material;
        Fe.allowOverride === true && k !== null && (Fe = k), Se.layers.test(z.layers) && Pc(Se, N, z, xe, Fe, Ue);
      }
    }
    function Pc(S, N, z, k, F, ae) {
      S.onBeforeRender(v, N, z, k, F, ae), S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse, S.matrixWorld), S.normalMatrix.getNormalMatrix(S.modelViewMatrix),
 F.onBeforeRender(v, N, z, k, S, ae), F.transparent === true && F.side === Zt && F.forceSinglePass === false ? (F.side = Ct, F.needsUpdate = true,
 v.renderBufferDirect(z, N, k, F, S, ae), F.side = Fn, F.needsUpdate = true, v.renderBufferDirect(z, N, k, F, S, ae), F.side = Zt) : v.renderBufferDirect(z,
 N, k, F, S, ae), S.onAfterRender(v, N, z, k, F, ae);
    }
    function Br(S, N, z) {
      N.isScene !== true && (N = be);
      let k = ie.get(S), F = p.state.lights, ae = p.state.shadowsArray, me = F.state.version, Se = V.getParameters(S, F.state, ae, N, z), xe = V.getProgramCacheKey(Se),
 Ue = k.programs;
      k.environment = S.isMeshStandardMaterial ? N.environment : null, k.fog = N.fog, k.envMap = (S.isMeshStandardMaterial ? Be : Oe).get(S.envMap || k.environment),
 k.envMapRotation = k.environment !== null && S.envMap === null ? N.environmentRotation : S.envMapRotation, Ue === void 0 && (S.addEventListener("dispose",
 K), Ue = /* @__PURE__ */ new Map(), k.programs = Ue);
      let Fe = Ue.get(xe);
      if (Fe !== void 0) {
        if (k.currentProgram === Fe && k.lightsStateVersion === me) return Lc(S, Se), Fe;
      } else Se.uniforms = V.getUniforms(S), S.onBeforeCompile(Se, v), Fe = V.acquireProgram(Se, xe), Ue.set(xe, Fe), k.uniforms = Se.uniforms;
      let De = k.uniforms;
      return (!S.isShaderMaterial && !S.isRawShaderMaterial || S.clipping === true) && (De.clippingPlanes = le.uniform), Lc(S, Se), k.needsLights = ku(S),
 k.lightsStateVersion = me, k.needsLights && (De.ambientLightColor.value = F.state.ambient, De.lightProbe.value = F.state.probe, De.directionalLights.value = F.state.directional,
 De.directionalLightShadows.value = F.state.directionalShadow, De.spotLights.value = F.state.spot, De.spotLightShadows.value = F.state.spotShadow,
 De.rectAreaLights.value = F.state.rectArea, De.ltc_1.value = F.state.rectAreaLTC1, De.ltc_2.value = F.state.rectAreaLTC2, De.pointLights.value = F.state.point,
 De.pointLightShadows.value = F.state.pointShadow, De.hemisphereLights.value = F.state.hemi, De.directionalShadowMap.value = F.state.directionalShadowMap,
 De.directionalShadowMatrix.value = F.state.directionalShadowMatrix, De.spotShadowMap.value = F.state.spotShadowMap, De.spotLightMatrix.value = F.state.spotLightMatrix,
 De.spotLightMap.value = F.state.spotLightMap, De.pointShadowMap.value = F.state.pointShadowMap, De.pointShadowMatrix.value = F.state.pointShadowMatrix),
 k.currentProgram = Fe, k.uniformsList = null, Fe;
    }
    function Dc(S) {
      if (S.uniformsList === null) {
        let N = S.currentProgram.getUniforms();
        S.uniformsList = xs.seqWithValue(N.seq, S.uniforms);
      }
      return S.uniformsList;
    }
    function Lc(S, N) {
      let z = ie.get(S);
      z.outputColorSpace = N.outputColorSpace, z.batching = N.batching, z.batchingColor = N.batchingColor, z.instancing = N.instancing, z.instancingColor = N.instancingColor,
 z.instancingMorph = N.instancingMorph, z.skinning = N.skinning, z.morphTargets = N.morphTargets, z.morphNormals = N.morphNormals, z.morphColors = N.morphColors,
 z.morphTargetsCount = N.morphTargetsCount, z.numClippingPlanes = N.numClippingPlanes, z.numIntersection = N.numClipIntersection, z.vertexAlphas = N.vertexAlphas,
 z.vertexTangents = N.vertexTangents, z.toneMapping = N.toneMapping;
    }
    function Ou(S, N, z, k, F) {
      N.isScene !== true && (N = be), he.resetTextureUnits();
      let ae = N.fog, me = k.isMeshStandardMaterial ? N.environment : null, Se = D === null ? v.outputColorSpace : D.isXRRenderTarget === true ? D.texture.colorSpace : mi,
 xe = (k.isMeshStandardMaterial ? Be : Oe).get(k.envMap || me), Ue = k.vertexColors === true && !!z.attributes.color && z.attributes.color.itemSize === 4,
 Fe = !!z.attributes.tangent && (!!k.normalMap || k.anisotropy > 0), De = !!z.morphAttributes.position, Ye = !!z.morphAttributes.normal, it = !!z.morphAttributes.color,
 gt = Vn;
      k.toneMapped && (D === null || D.isXRRenderTarget === true) && (gt = v.toneMapping);
      let ht = z.morphAttributes.position || z.morphAttributes.normal || z.morphAttributes.color, at = ht !== void 0 ? ht.length : 0, Le = ie.get(k),
 ft = p.state.lights;
      if ($e === true && (Y === true || S !== y)) {
        let Lt = S === y && k.id === M;
        le.setState(k, S, Lt);
      }
      let Ke = false;
      k.version === Le.__version ? (Le.needsLights && Le.lightsStateVersion !== ft.state.version || Le.outputColorSpace !== Se || F.isBatchedMesh && Le.batching === false || !F.isBatchedMesh && Le.batching === true || F.isBatchedMesh && Le.batchingColor === true && F.colorTexture === null || F.isBatchedMesh && Le.batchingColor === false && F.colorTexture !== null || F.isInstancedMesh && Le.instancing === false || !F.isInstancedMesh && Le.instancing === true || F.isSkinnedMesh && Le.skinning === false || !F.isSkinnedMesh && Le.skinning === true || F.isInstancedMesh && Le.instancingColor === true && F.instanceColor === null || F.isInstancedMesh && Le.instancingColor === false && F.instanceColor !== null || F.isInstancedMesh && Le.instancingMorph === true && F.morphTexture === null || F.isInstancedMesh && Le.instancingMorph === false && F.morphTexture !== null || Le.envMap !== xe || k.fog === true && Le.fog !== ae || Le.numClippingPlanes !== void 0 && (Le.numClippingPlanes !== le.numPlanes || Le.numIntersection !== le.numIntersection) || Le.vertexAlphas !== Ue || Le.vertexTangents !== Fe || Le.morphTargets !== De || Le.morphNormals !== Ye || Le.morphColors !== it || Le.toneMapping !== gt || Le.morphTargetsCount !== at) && (Ke = true) : (Ke = true,
 Le.__version = k.version);
      let Vt = Le.currentProgram;
      Ke === true && (Vt = Br(k, N, F));
      let Ci = false, Gt = false, Es = false, pt = Vt.getUniforms(), Kt = Le.uniforms;
      if (Z.useProgram(Vt.program) && (Ci = true, Gt = true, Es = true), k.id !== M && (M = k.id, Gt = true), Ci || y !== S) {
        Z.buffers.depth.getReversed() && S.reversedDepth !== true && (S._reversedDepth = true, S.updateProjectionMatrix()), pt.setValue(R, "projectionMatrix",
 S.projectionMatrix), pt.setValue(R, "viewMatrix", S.matrixWorldInverse);
        let Bt = pt.map.cameraPosition;
        Bt !== void 0 && Bt.setValue(R, ve.setFromMatrixPosition(S.matrixWorld)), J.logarithmicDepthBuffer && pt.setValue(R, "logDepthBufFC",
 2 / (Math.log(S.far + 1) / Math.LN2)), (k.isMeshPhongMaterial || k.isMeshToonMaterial || k.isMeshLambertMaterial || k.isMeshBasicMaterial || k.isMeshStandardMaterial || k.isShaderMaterial) && pt.setValue(R,
 "isOrthographic", S.isOrthographicCamera === true), y !== S && (y = S, Gt = true, Es = true);
      }
      if (F.isSkinnedMesh) {
        pt.setOptional(R, F, "bindMatrix"), pt.setOptional(R, F, "bindMatrixInverse");
        let Lt = F.skeleton;
        Lt && (Lt.boneTexture === null && Lt.computeBoneTexture(), pt.setValue(R, "boneTexture", Lt.boneTexture, he));
      }
      F.isBatchedMesh && (pt.setOptional(R, F, "batchingTexture"), pt.setValue(R, "batchingTexture", F._matricesTexture, he), pt.setOptional(R,
 F, "batchingIdTexture"), pt.setValue(R, "batchingIdTexture", F._indirectTexture, he), pt.setOptional(R, F, "batchingColorTexture"), F._colorsTexture !== null && pt.setValue(R,
 "batchingColorTexture", F._colorsTexture, he));
      let Qt = z.morphAttributes;
      if ((Qt.position !== void 0 || Qt.normal !== void 0 || Qt.color !== void 0) && se.update(F, z, Vt), (Gt || Le.receiveShadow !== F.receiveShadow) && (Le.receiveShadow = F.receiveShadow,
 pt.setValue(R, "receiveShadow", F.receiveShadow)), k.isMeshGouraudMaterial && k.envMap !== null && (Kt.envMap.value = xe, Kt.flipEnvMap.value = xe.isCubeTexture && xe.isRenderTargetTexture === false ? -1 : 1),
 k.isMeshStandardMaterial && k.envMap === null && N.environment !== null && (Kt.envMapIntensity.value = N.environmentIntensity), Gt && (pt.setValue(R,
 "toneMappingExposure", v.toneMappingExposure), Le.needsLights && zu(Kt, Es), ae && k.fog === true && j.refreshFogUniforms(Kt, ae), j.refreshMaterialUniforms(Kt,
 k, W, ne, p.state.transmissionRenderTarget[S.id]), xs.upload(R, Dc(Le), Kt, he)), k.isShaderMaterial && k.uniformsNeedUpdate === true && (xs.upload(R,
 Dc(Le), Kt, he), k.uniformsNeedUpdate = false), k.isSpriteMaterial && pt.setValue(R, "center", F.center), pt.setValue(R, "modelViewMatrix",
 F.modelViewMatrix), pt.setValue(R, "normalMatrix", F.normalMatrix), pt.setValue(R, "modelMatrix", F.matrixWorld), k.isShaderMaterial || k.isRawShaderMaterial) {

        let Lt = k.uniformsGroups;
        for (let Bt = 0, il = Lt.length; Bt < il; Bt++) {
          let ai = Lt[Bt];
          Ge.update(ai, Vt), Ge.bind(ai, Vt);
        }
      }
      return Vt;
    }
    function zu(S, N) {
      S.ambientLightColor.needsUpdate = N, S.lightProbe.needsUpdate = N, S.directionalLights.needsUpdate = N, S.directionalLightShadows.needsUpdate = N,
 S.pointLights.needsUpdate = N, S.pointLightShadows.needsUpdate = N, S.spotLights.needsUpdate = N, S.spotLightShadows.needsUpdate = N, S.rectAreaLights.needsUpdate = N,
 S.hemisphereLights.needsUpdate = N;
    }
    function ku(S) {
      return S.isMeshLambertMaterial || S.isMeshToonMaterial || S.isMeshPhongMaterial || S.isMeshStandardMaterial || S.isShadowMaterial || S.isShaderMaterial && S.lights === true;
    }
    this.getActiveCubeFace = function() {
      return A;
    }, this.getActiveMipmapLevel = function() {
      return P;
    }, this.getRenderTarget = function() {
      return D;
    }, this.setRenderTargetTextures = function(S, N, z) {
      let k = ie.get(S);
      k.__autoAllocateDepthBuffer = S.resolveDepthBuffer === false, k.__autoAllocateDepthBuffer === false && (k.__useRenderToTexture = false),
 ie.get(S.texture).__webglTexture = N, ie.get(S.depthTexture).__webglTexture = k.__autoAllocateDepthBuffer ? void 0 : z, k.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(S, N) {
      let z = ie.get(S);
      z.__webglFramebuffer = N, z.__useDefaultFramebuffer = N === void 0;
    };
    let Vu = R.createFramebuffer();
    this.setRenderTarget = function(S, N = 0, z = 0) {
      D = S, A = N, P = z;
      let k = true, F = null, ae = false, me = false;
      if (S) {
        let xe = ie.get(S);
        if (xe.__useDefaultFramebuffer !== void 0) Z.bindFramebuffer(R.FRAMEBUFFER, null), k = false;
        else if (xe.__webglFramebuffer === void 0) he.setupRenderTarget(S);
        else if (xe.__hasExternalTextures) he.rebindTextures(S, ie.get(S.texture).__webglTexture, ie.get(S.depthTexture).__webglTexture);
        else if (S.depthBuffer) {
          let De = S.depthTexture;
          if (xe.__boundDepthTexture !== De) {
            if (De !== null && ie.has(De) && (S.width !== De.image.width || S.height !== De.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            he.setupDepthRenderbuffer(S);
          }
        }
        let Ue = S.texture;
        (Ue.isData3DTexture || Ue.isDataArrayTexture || Ue.isCompressedArrayTexture) && (me = true);
        let Fe = ie.get(S).__webglFramebuffer;
        S.isWebGLCubeRenderTarget ? (Array.isArray(Fe[N]) ? F = Fe[N][z] : F = Fe[N], ae = true) : S.samples > 0 && he.useMultisampledRTT(S) === false ? F = ie.get(S).__webglMultisampledFramebuffer : Array.isArray(Fe) ? F = Fe[z] : F = Fe,
 I.copy(S.viewport), U.copy(S.scissor), O = S.scissorTest;
      } else I.copy(ye).multiplyScalar(W).floor(), U.copy(ke).multiplyScalar(W).floor(), O = Je;
      if (z !== 0 && (F = Vu), Z.bindFramebuffer(R.FRAMEBUFFER, F) && k && Z.drawBuffers(S, F), Z.viewport(I), Z.scissor(U), Z.setScissorTest(O),
 ae) {
        let xe = ie.get(S.texture);
        R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_CUBE_MAP_POSITIVE_X + N, xe.__webglTexture, z);
      } else if (me) {
        let xe = N;
        for (let Ue = 0; Ue < S.textures.length; Ue++) {
          let Fe = ie.get(S.textures[Ue]);
          R.framebufferTextureLayer(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0 + Ue, Fe.__webglTexture, z, xe);
        }
      } else if (S !== null && z !== 0) {
        let xe = ie.get(S.texture);
        R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, xe.__webglTexture, z);
      }
      M = -1;
    }, this.readRenderTargetPixels = function(S, N, z, k, F, ae, me, Se = 0) {
      if (!(S && S.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let xe = ie.get(S).__webglFramebuffer;
      if (S.isWebGLCubeRenderTarget && me !== void 0 && (xe = xe[me]), xe) {
        Z.bindFramebuffer(R.FRAMEBUFFER, xe);
        try {
          let Ue = S.textures[Se], Fe = Ue.format, De = Ue.type;
          if (!J.textureFormatReadable(Fe)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!J.textureTypeReadable(De)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          N >= 0 && N <= S.width - k && z >= 0 && z <= S.height - F && (S.textures.length > 1 && R.readBuffer(R.COLOR_ATTACHMENT0 + Se), R.readPixels(N,
 z, k, F, Re.convert(Fe), Re.convert(De), ae));
        } finally {
          let Ue = D !== null ? ie.get(D).__webglFramebuffer : null;
          Z.bindFramebuffer(R.FRAMEBUFFER, Ue);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(S, N, z, k, F, ae, me, Se = 0) {
      if (!(S && S.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let xe = ie.get(S).__webglFramebuffer;
      if (S.isWebGLCubeRenderTarget && me !== void 0 && (xe = xe[me]), xe) if (N >= 0 && N <= S.width - k && z >= 0 && z <= S.height - F) {
        Z.bindFramebuffer(R.FRAMEBUFFER, xe);
        let Ue = S.textures[Se], Fe = Ue.format, De = Ue.type;
        if (!J.textureFormatReadable(Fe)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!J.textureTypeReadable(De)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        let Ye = R.createBuffer();
        R.bindBuffer(R.PIXEL_PACK_BUFFER, Ye), R.bufferData(R.PIXEL_PACK_BUFFER, ae.byteLength, R.STREAM_READ), S.textures.length > 1 && R.readBuffer(R.COLOR_ATTACHMENT0 + Se),
 R.readPixels(N, z, k, F, Re.convert(Fe), Re.convert(De), 0);
        let it = D !== null ? ie.get(D).__webglFramebuffer : null;
        Z.bindFramebuffer(R.FRAMEBUFFER, it);
        let gt = R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return R.flush(), await Yh(R, gt, 4), R.bindBuffer(R.PIXEL_PACK_BUFFER, Ye), R.getBufferSubData(R.PIXEL_PACK_BUFFER, 0, ae), R.deleteBuffer(Ye),
 R.deleteSync(gt), ae;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(S, N = null, z = 0) {
      let k = Math.pow(2, -z), F = Math.floor(S.image.width * k), ae = Math.floor(S.image.height * k), me = N !== null ? N.x : 0, Se = N !== null ? N.y : 0;
      he.setTexture2D(S, 0), R.copyTexSubImage2D(R.TEXTURE_2D, z, 0, 0, me, Se, F, ae), Z.unbindTexture();
    };
    let Gu = R.createFramebuffer(), Hu = R.createFramebuffer();
    this.copyTextureToTexture = function(S, N, z = null, k = null, F = 0, ae = null) {
      ae === null && (F !== 0 ? (Ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),
 ae = F, F = 0) : ae = 0);
      let me, Se, xe, Ue, Fe, De, Ye, it, gt, ht = S.isCompressedTexture ? S.mipmaps[ae] : S.image;
      if (z !== null) me = z.max.x - z.min.x, Se = z.max.y - z.min.y, xe = z.isBox3 ? z.max.z - z.min.z : 1, Ue = z.min.x, Fe = z.min.y, De = z.isBox3 ? z.min.z : 0;
      else {
        let Qt = Math.pow(2, -F);
        me = Math.floor(ht.width * Qt), Se = Math.floor(ht.height * Qt), S.isDataArrayTexture ? xe = ht.depth : S.isData3DTexture ? xe = Math.floor(ht.depth * Qt) : xe = 1,
 Ue = 0, Fe = 0, De = 0;
      }
      k !== null ? (Ye = k.x, it = k.y, gt = k.z) : (Ye = 0, it = 0, gt = 0);
      let at = Re.convert(N.format), Le = Re.convert(N.type), ft;
      N.isData3DTexture ? (he.setTexture3D(N, 0), ft = R.TEXTURE_3D) : N.isDataArrayTexture || N.isCompressedArrayTexture ? (he.setTexture2DArray(N,
 0), ft = R.TEXTURE_2D_ARRAY) : (he.setTexture2D(N, 0), ft = R.TEXTURE_2D), R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL, N.flipY), R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
 N.premultiplyAlpha), R.pixelStorei(R.UNPACK_ALIGNMENT, N.unpackAlignment);
      let Ke = R.getParameter(R.UNPACK_ROW_LENGTH), Vt = R.getParameter(R.UNPACK_IMAGE_HEIGHT), Ci = R.getParameter(R.UNPACK_SKIP_PIXELS), Gt = R.getParameter(R.UNPACK_SKIP_ROWS),
 Es = R.getParameter(R.UNPACK_SKIP_IMAGES);
      R.pixelStorei(R.UNPACK_ROW_LENGTH, ht.width), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, ht.height), R.pixelStorei(R.UNPACK_SKIP_PIXELS, Ue),
 R.pixelStorei(R.UNPACK_SKIP_ROWS, Fe), R.pixelStorei(R.UNPACK_SKIP_IMAGES, De);
      let pt = S.isDataArrayTexture || S.isData3DTexture, Kt = N.isDataArrayTexture || N.isData3DTexture;
      if (S.isDepthTexture) {
        let Qt = ie.get(S), Lt = ie.get(N), Bt = ie.get(Qt.__renderTarget), il = ie.get(Lt.__renderTarget);
        Z.bindFramebuffer(R.READ_FRAMEBUFFER, Bt.__webglFramebuffer), Z.bindFramebuffer(R.DRAW_FRAMEBUFFER, il.__webglFramebuffer);
        for (let ai = 0; ai < xe; ai++) pt && (R.framebufferTextureLayer(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, ie.get(S).__webglTexture, F,
 De + ai), R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, ie.get(N).__webglTexture, ae, gt + ai)), R.blitFramebuffer(Ue,
 Fe, me, Se, Ye, it, me, Se, R.DEPTH_BUFFER_BIT, R.NEAREST);
        Z.bindFramebuffer(R.READ_FRAMEBUFFER, null), Z.bindFramebuffer(R.DRAW_FRAMEBUFFER, null);
      } else if (F !== 0 || S.isRenderTargetTexture || ie.has(S)) {
        let Qt = ie.get(S), Lt = ie.get(N);
        Z.bindFramebuffer(R.READ_FRAMEBUFFER, Gu), Z.bindFramebuffer(R.DRAW_FRAMEBUFFER, Hu);
        for (let Bt = 0; Bt < xe; Bt++) pt ? R.framebufferTextureLayer(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, Qt.__webglTexture, F, De + Bt) : R.framebufferTexture2D(R.READ_FRAMEBUFFER,
 R.COLOR_ATTACHMENT0, R.TEXTURE_2D, Qt.__webglTexture, F), Kt ? R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, Lt.__webglTexture,
 ae, gt + Bt) : R.framebufferTexture2D(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, Lt.__webglTexture, ae), F !== 0 ? R.blitFramebuffer(Ue,
 Fe, me, Se, Ye, it, me, Se, R.COLOR_BUFFER_BIT, R.NEAREST) : Kt ? R.copyTexSubImage3D(ft, ae, Ye, it, gt + Bt, Ue, Fe, me, Se) : R.copyTexSubImage2D(ft,
 ae, Ye, it, Ue, Fe, me, Se);
        Z.bindFramebuffer(R.READ_FRAMEBUFFER, null), Z.bindFramebuffer(R.DRAW_FRAMEBUFFER, null);
      } else Kt ? S.isDataTexture || S.isData3DTexture ? R.texSubImage3D(ft, ae, Ye, it, gt, me, Se, xe, at, Le, ht.data) : N.isCompressedArrayTexture ? R.compressedTexSubImage3D(ft,
 ae, Ye, it, gt, me, Se, xe, at, ht.data) : R.texSubImage3D(ft, ae, Ye, it, gt, me, Se, xe, at, Le, ht) : S.isDataTexture ? R.texSubImage2D(R.TEXTURE_2D,
 ae, Ye, it, me, Se, at, Le, ht.data) : S.isCompressedTexture ? R.compressedTexSubImage2D(R.TEXTURE_2D, ae, Ye, it, ht.width, ht.height, at,
 ht.data) : R.texSubImage2D(R.TEXTURE_2D, ae, Ye, it, me, Se, at, Le, ht);
      R.pixelStorei(R.UNPACK_ROW_LENGTH, Ke), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, Vt), R.pixelStorei(R.UNPACK_SKIP_PIXELS, Ci), R.pixelStorei(R.UNPACK_SKIP_ROWS,
 Gt), R.pixelStorei(R.UNPACK_SKIP_IMAGES, Es), ae === 0 && N.generateMipmaps && R.generateMipmap(ft), Z.unbindTexture();
    }, this.initRenderTarget = function(S) {
      ie.get(S).__webglFramebuffer === void 0 && he.setupRenderTarget(S);
    }, this.initTexture = function(S) {
      S.isCubeTexture ? he.setTextureCube(S, 0) : S.isData3DTexture ? he.setTexture3D(S, 0) : S.isDataArrayTexture || S.isCompressedArrayTexture ? he.setTexture2DArray(S,
 0) : he.setTexture2D(S, 0), Z.unbindTexture();
    }, this.resetState = function() {
      A = 0, P = 0, D = null, Z.reset(), pe.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return cn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    let t = this.getContext();
    t.drawingBufferColorSpace = Ze._getDrawingBufferColorSpace(e), t.unpackColorSpace = Ze._getUnpackColorSpace();
  }
};
var Ms = { name: "CopyShader", uniforms: { tDiffuse: { value: null }, opacity: { value: 1 } }, vertexShader: `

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
var Jt = class {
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
}, R_ = new yi(-1, 1, 1, -1, 0, 1), Ac = class extends dt {
  constructor() {
    super(), this.setAttribute("position", new He([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new He([0, 2, 0, 0, 2, 0], 2));
  }
}, I_ = new Ac(), ni = class {
  constructor(e) {
    this._mesh = new rt(I_, e);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(e) {
    e.render(this._mesh, R_);
  }
  get material() {
    return this._mesh.material;
  }
  set material(e) {
    this._mesh.material = e;
  }
};
var Ss = class extends Jt {
  constructor(e, t = "tDiffuse") {
    super(), this.textureID = t, this.uniforms = null, this.material = null, e instanceof xt ? (this.uniforms = e.uniforms, this.material = e) : e && (this.uniforms = mn.clone(e.uniforms),
 this.material = new xt({ name: e.name !== void 0 ? e.name : "unspecified", defines: Object.assign({}, e.defines), uniforms: this.uniforms, vertexShader: e.vertexShader,
 fragmentShader: e.fragmentShader })), this._fsQuad = new ni(this.material);
  }
  render(e, t, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this._fsQuad.material = this.material, this.renderToScreen ? (e.setRenderTarget(null),
 this._fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
var Pr = class extends Jt {
  constructor(e, t) {
    super(), this.scene = e, this.camera = t, this.clear = true, this.needsSwap = false, this.inverse = false;
  }
  render(e, t, n) {
    let i = e.getContext(), r = e.state;
    r.buffers.color.setMask(false), r.buffers.depth.setMask(false), r.buffers.color.setLocked(true), r.buffers.depth.setLocked(true);
    let a, o;
    this.inverse ? (a = 0, o = 1) : (a = 1, o = 0), r.buffers.stencil.setTest(true), r.buffers.stencil.setOp(i.REPLACE, i.REPLACE, i.REPLACE),
 r.buffers.stencil.setFunc(i.ALWAYS, a, 4294967295), r.buffers.stencil.setClear(o), r.buffers.stencil.setLocked(true), e.setRenderTarget(n),
 this.clear && e.clear(), e.render(this.scene, this.camera), e.setRenderTarget(t), this.clear && e.clear(), e.render(this.scene, this.camera),
 r.buffers.color.setLocked(false), r.buffers.depth.setLocked(false), r.buffers.color.setMask(true), r.buffers.depth.setMask(true), r.buffers.stencil.setLocked(false),
 r.buffers.stencil.setFunc(i.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(i.KEEP, i.KEEP, i.KEEP), r.buffers.stencil.setLocked(true);
  }
}, $o = class extends Jt {
  constructor() {
    super(), this.needsSwap = false;
  }
  render(e) {
    e.state.buffers.stencil.setLocked(false), e.state.buffers.stencil.setTest(false);
  }
};
var Ko = class {
  constructor(e, t) {
    if (this.renderer = e, this._pixelRatio = e.getPixelRatio(), t === void 0) {
      let n = e.getSize(new Q());
      this._width = n.width, this._height = n.height, t = new wt(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: kt }),
 t.texture.name = "EffectComposer.rt1";
    } else this._width = t.width, this._height = t.height;
    this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2, this.renderToScreen = true, this.passes = [], this.copyPass = new Ss(Ms), this.copyPass.material.blending = un,
 this.clock = new Mr();
  }
  swapBuffers() {
    let e = this.readBuffer;
    this.readBuffer = this.writeBuffer, this.writeBuffer = e;
  }
  addPass(e) {
    this.passes.push(e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  insertPass(e, t) {
    this.passes.splice(t, 0, e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  removePass(e) {
    let t = this.passes.indexOf(e);
    t !== -1 && this.passes.splice(t, 1);
  }
  isLastEnabledPass(e) {
    for (let t = e + 1; t < this.passes.length; t++) if (this.passes[t].enabled) return false;
    return true;
  }
  render(e) {
    e === void 0 && (e = this.clock.getDelta());
    let t = this.renderer.getRenderTarget(), n = false;
    for (let i = 0, r = this.passes.length; i < r; i++) {
      let a = this.passes[i];
      if (a.enabled !== false) {
        if (a.renderToScreen = this.renderToScreen && this.isLastEnabledPass(i), a.render(this.renderer, this.writeBuffer, this.readBuffer, e,
 n), a.needsSwap) {
          if (n) {
            let o = this.renderer.getContext(), l = this.renderer.state.buffers.stencil;
            l.setFunc(o.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e), l.setFunc(o.EQUAL,
 1, 4294967295);
          }
          this.swapBuffers();
        }
        Pr !== void 0 && (a instanceof Pr ? n = true : a instanceof $o && (n = false));
      }
    }
    this.renderer.setRenderTarget(t);
  }
  reset(e) {
    if (e === void 0) {
      let t = this.renderer.getSize(new Q());
      this._pixelRatio = this.renderer.getPixelRatio(), this._width = t.width, this._height = t.height, e = this.renderTarget1.clone(), e.setSize(this._width * this._pixelRatio,
 this._height * this._pixelRatio);
    }
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2;
  }
  setSize(e, t) {
    this._width = e, this._height = t;
    let n = this._width * this._pixelRatio, i = this._height * this._pixelRatio;
    this.renderTarget1.setSize(n, i), this.renderTarget2.setSize(n, i);
    for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(n, i);
  }
  setPixelRatio(e) {
    this._pixelRatio = e, this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
  }
};
var Qo = class extends Jt {
  constructor(e, t, n = null, i = null, r = null) {
    super(), this.scene = e, this.camera = t, this.overrideMaterial = n, this.clearColor = i, this.clearAlpha = r, this.clear = true, this.clearDepth = false,
 this.needsSwap = false, this._oldClearColor = new Ae();
  }
  render(e, t, n) {
    let i = e.autoClear;
    e.autoClear = false;
    let r, a;
    this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (e.getClearColor(this._oldClearColor),
 e.setClearColor(this.clearColor, e.getClearAlpha())), this.clearAlpha !== null && (r = e.getClearAlpha(), e.setClearAlpha(this.clearAlpha)),
 this.clearDepth == true && e.clearDepth(), e.setRenderTarget(this.renderToScreen ? null : n), this.clear === true && e.clear(e.autoClearColor,
 e.autoClearDepth, e.autoClearStencil), e.render(this.scene, this.camera), this.clearColor !== null && e.setClearColor(this._oldClearColor),
 this.clearAlpha !== null && e.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), e.autoClear = i;
  }
};
var Ru = { name: "LuminosityHighPassShader", uniforms: { tDiffuse: { value: null }, luminosityThreshold: { value: 1 }, smoothWidth: { value: 1 },
 defaultColor: { value: new Ae(0) }, defaultOpacity: { value: 0 } }, vertexShader: `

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
var bs = class s27 extends Jt {
  constructor(e, t = 1, n, i) {
    super(), this.strength = t, this.radius = n, this.threshold = i, this.resolution = e !== void 0 ? new Q(e.x, e.y) : new Q(256, 256), this.clearColor = new Ae(0,
 0, 0), this.needsSwap = false, this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new wt(r, a, { type: kt }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = false;
    for (let h = 0; h < this.nMips; h++) {
      let u = new wt(r, a, { type: kt });
      u.texture.name = "UnrealBloomPass.h" + h, u.texture.generateMipmaps = false, this.renderTargetsHorizontal.push(u);
      let f = new wt(r, a, { type: kt });
      f.texture.name = "UnrealBloomPass.v" + h, f.texture.generateMipmaps = false, this.renderTargetsVertical.push(f), r = Math.round(r / 2),
 a = Math.round(a / 2);
    }
    let o = Ru;
    this.highPassUniforms = mn.clone(o.uniforms), this.highPassUniforms.luminosityThreshold.value = i, this.highPassUniforms.smoothWidth.value = 0.01,
 this.materialHighPassFilter = new xt({ uniforms: this.highPassUniforms, vertexShader: o.vertexShader, fragmentShader: o.fragmentShader }), this.separableBlurMaterials = [];
    let l = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    for (let h = 0; h < this.nMips; h++) this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])), this.separableBlurMaterials[h].uniforms.invSize.value = new Q(1 / r,
 1 / a), r = Math.round(r / 2), a = Math.round(a / 2);
    this.compositeMaterial = this._getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture,
 this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture,
 this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture,
 this.compositeMaterial.uniforms.bloomStrength.value = t, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    let c = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [new C(1, 1, 1), new C(1, 1, 1), new C(1, 1, 1), new C(1,
 1, 1), new C(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, this.copyUniforms = mn.clone(Ms.uniforms),
 this.blendMaterial = new xt({ uniforms: this.copyUniforms, vertexShader: Ms.vertexShader, fragmentShader: Ms.fragmentShader, blending: dn, depthTest: false,
 depthWrite: false, transparent: true }), this._oldClearColor = new Ae(), this._oldClearAlpha = 1, this._basic = new ct(), this._fsQuad = new ni(null);
  }
  dispose() {
    for (let e = 0; e < this.renderTargetsHorizontal.length; e++) this.renderTargetsHorizontal[e].dispose();
    for (let e = 0; e < this.renderTargetsVertical.length; e++) this.renderTargetsVertical[e].dispose();
    this.renderTargetBright.dispose();
    for (let e = 0; e < this.separableBlurMaterials.length; e++) this.separableBlurMaterials[e].dispose();
    this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this._basic.dispose(), this._fsQuad.dispose();
  }
  setSize(e, t) {
    let n = Math.round(e / 2), i = Math.round(t / 2);
    this.renderTargetBright.setSize(n, i);
    for (let r = 0; r < this.nMips; r++) this.renderTargetsHorizontal[r].setSize(n, i), this.renderTargetsVertical[r].setSize(n, i), this.separableBlurMaterials[r].uniforms.invSize.value = new Q(1 / n,
 1 / i), n = Math.round(n / 2), i = Math.round(i / 2);
  }
  render(e, t, n, i, r) {
    e.getClearColor(this._oldClearColor), this._oldClearAlpha = e.getClearAlpha();
    let a = e.autoClear;
    e.autoClear = false, e.setClearColor(this.clearColor, 0), r && e.state.buffers.stencil.setTest(false), this.renderToScreen && (this._fsQuad.material = this._basic,
 this._basic.map = n.texture, e.setRenderTarget(null), e.clear(), this._fsQuad.render(e)), this.highPassUniforms.tDiffuse.value = n.texture,
 this.highPassUniforms.luminosityThreshold.value = this.threshold, this._fsQuad.material = this.materialHighPassFilter, e.setRenderTarget(this.renderTargetBright),
 e.clear(), this._fsQuad.render(e);
    let o = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++) this._fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = o.texture,
 this.separableBlurMaterials[l].uniforms.direction.value = s27.BlurDirectionX, e.setRenderTarget(this.renderTargetsHorizontal[l]), e.clear(),
 this._fsQuad.render(e), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = s27.BlurDirectionY,
 e.setRenderTarget(this.renderTargetsVertical[l]), e.clear(), this._fsQuad.render(e), o = this.renderTargetsVertical[l];
    this._fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius,
 this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, e.setRenderTarget(this.renderTargetsHorizontal[0]), e.clear(),
 this._fsQuad.render(e), this._fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture,
 r && e.state.buffers.stencil.setTest(true), this.renderToScreen ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(n),
 this._fsQuad.render(e)), e.setClearColor(this._oldClearColor, this._oldClearAlpha), e.autoClear = a;
  }
  _getSeparableBlurMaterial(e) {
    let t = [];
    for (let n = 0; n < e; n++) t.push(0.39894 * Math.exp(-0.5 * n * n / (e * e)) / e);
    return new xt({ defines: { KERNEL_RADIUS: e }, uniforms: { colorTexture: { value: null }, invSize: { value: new Q(0.5, 0.5) }, direction: {
 value: new Q(0.5, 0.5) }, gaussianCoefficients: { value: t } }, vertexShader: `varying vec2 vUv;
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
  _getCompositeMaterial(e) {
    return new xt({ defines: { NUM_MIPS: e }, uniforms: { blurTexture1: { value: null }, blurTexture2: { value: null }, blurTexture3: { value: null },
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
bs.BlurDirectionX = new Q(1, 0);
bs.BlurDirectionY = new Q(0, 1);
var Iu = { name: "FXAAShader", uniforms: { tDiffuse: { value: null }, resolution: { value: new Q(1 / 1024, 1 / 512) } }, vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`, fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}` };
var Dr = { name: "OutputShader", uniforms: { tDiffuse: { value: null }, toneMappingExposure: { value: 1 } }, vertexShader: `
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
var jo = class extends Jt {
  constructor() {
    super(), this.uniforms = mn.clone(Dr.uniforms), this.material = new mr({ name: Dr.name, uniforms: this.uniforms, vertexShader: Dr.vertexShader,
 fragmentShader: Dr.fragmentShader }), this._fsQuad = new ni(this.material), this._outputColorSpace = null, this._toneMapping = null;
  }
  render(e, t, n) {
    this.uniforms.tDiffuse.value = n.texture, this.uniforms.toneMappingExposure.value = e.toneMappingExposure, (this._outputColorSpace !== e.outputColorSpace || this._toneMapping !== e.toneMapping) && (this._outputColorSpace = e.outputColorSpace,
 this._toneMapping = e.toneMapping, this.material.defines = {}, Ze.getTransfer(this._outputColorSpace) === je && (this.material.defines.SRGB_TRANSFER = ""),
 this._toneMapping === eo ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === to ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === no ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === ds ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === so ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === ro ? this.material.defines.NEUTRAL_TONE_MAPPING = "" : this._toneMapping === io && (this.material.defines.CUSTOM_TONE_MAPPING = ""),
 this.material.needsUpdate = true), this.renderToScreen === true ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(t),
 this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
var Lr = class s28 extends rt {
  constructor(e, t = {}) {
    super(e), this.isReflector = true, this.type = "Reflector", this.forceUpdate = false, this.camera = new Mt();
    let n = this, i = t.color !== void 0 ? new Ae(t.color) : new Ae(8355711), r = t.textureWidth || 512, a = t.textureHeight || 512, o = t.clipBias || 0,
 l = t.shader || s28.ReflectorShader, c = t.multisample !== void 0 ? t.multisample : 4, h = new en(), u = new C(), f = new C(), d = new C(),
 g = new et(), _ = new C(0, 0, -1), m = new Qe(), p = new C(), T = new C(), b = new Qe(), v = new et(), E = this.camera, A = new wt(r, a, { samples: c,
 type: kt }), P = new xt({ name: l.name !== void 0 ? l.name : "unspecified", uniforms: mn.clone(l.uniforms), fragmentShader: l.fragmentShader,
 vertexShader: l.vertexShader });
    P.uniforms.tDiffuse.value = A.texture, P.uniforms.color.value = i, P.uniforms.textureMatrix.value = v, this.material = P, this.onBeforeRender = function(D,
 M, y) {
      if (f.setFromMatrixPosition(n.matrixWorld), d.setFromMatrixPosition(y.matrixWorld), g.extractRotation(n.matrixWorld), u.set(0, 0, 1), u.applyMatrix4(g),
 p.subVectors(f, d), p.dot(u) > 0 === true && this.forceUpdate === false) return;
      p.reflect(u).negate(), p.add(f), g.extractRotation(y.matrixWorld), _.set(0, 0, -1), _.applyMatrix4(g), _.add(d), T.subVectors(f, _), T.reflect(u).negate(),
 T.add(f), E.position.copy(p), E.up.set(0, 1, 0), E.up.applyMatrix4(g), E.up.reflect(u), E.lookAt(T), E.far = y.far, E.updateMatrixWorld(), E.projectionMatrix.copy(y.projectionMatrix),
 v.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), v.multiply(E.projectionMatrix), v.multiply(E.matrixWorldInverse), v.multiply(n.matrixWorld),
 h.setFromNormalAndCoplanarPoint(u, f), h.applyMatrix4(E.matrixWorldInverse), m.set(h.normal.x, h.normal.y, h.normal.z, h.constant);
      let U = E.projectionMatrix;
      b.x = (Math.sign(m.x) + U.elements[8]) / U.elements[0], b.y = (Math.sign(m.y) + U.elements[9]) / U.elements[5], b.z = -1, b.w = (1 + U.elements[10]) / U.elements[14],
 m.multiplyScalar(2 / m.dot(b)), U.elements[2] = m.x, U.elements[6] = m.y, U.elements[10] = m.z + 1 - o, U.elements[14] = m.w, n.visible = false;
      let O = D.getRenderTarget(), G = D.xr.enabled, q = D.shadowMap.autoUpdate;
      D.xr.enabled = false, D.shadowMap.autoUpdate = false, D.setRenderTarget(A), D.state.buffers.depth.setMask(true), D.autoClear === false && D.clear(),
 D.render(M, E), D.xr.enabled = G, D.shadowMap.autoUpdate = q, D.setRenderTarget(O);
      let H = y.viewport;
      H !== void 0 && D.state.viewport(H), n.visible = true, this.forceUpdate = false;
    }, this.getRenderTarget = function() {
      return A;
    }, this.dispose = function() {
      A.dispose(), n.material.dispose();
    };
  }
};
Lr.ReflectorShader = { name: "ReflectorShader", uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
 vertexShader: `
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`, fragmentShader: `
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}` };
var el = class extends gi {
  constructor() {
    super();
    let e = new vt();
    e.deleteAttribute("uv");
    let t = new bn({ side: Ct }), n = new bn(), i = new yr(16777215, 900, 28, 2);
    i.position.set(0.418, 16.199, 0.3), this.add(i);
    let r = new rt(e, t);
    r.position.set(-0.757, 13.219, 0.717), r.scale.set(31.713, 28.305, 28.591), this.add(r);
    let a = new _i(e, n, 6), o = new _t();
    o.position.set(-10.906, 2.009, 1.846), o.rotation.set(0, -0.195, 0), o.scale.set(2.328, 7.905, 4.651), o.updateMatrix(), a.setMatrixAt(0,
 o.matrix), o.position.set(-5.607, -0.754, -0.758), o.rotation.set(0, 0.994, 0), o.scale.set(1.97, 1.534, 3.955), o.updateMatrix(), a.setMatrixAt(1,
 o.matrix), o.position.set(6.167, 0.857, 7.803), o.rotation.set(0, 0.561, 0), o.scale.set(3.927, 6.285, 3.687), o.updateMatrix(), a.setMatrixAt(2,
 o.matrix), o.position.set(-2.017, 0.018, 6.124), o.rotation.set(0, 0.333, 0), o.scale.set(2.002, 4.566, 2.064), o.updateMatrix(), a.setMatrixAt(3,
 o.matrix), o.position.set(2.291, -0.756, -2.621), o.rotation.set(0, -0.286, 0), o.scale.set(1.546, 1.552, 1.496), o.updateMatrix(), a.setMatrixAt(4,
 o.matrix), o.position.set(-2.193, -0.369, -5.547), o.rotation.set(0, 0.516, 0), o.scale.set(3.875, 3.487, 2.986), o.updateMatrix(), a.setMatrixAt(5,
 o.matrix), this.add(a);
    let l = new rt(e, Ts(50));
    l.position.set(-16.116, 14.37, 8.208), l.scale.set(0.1, 2.428, 2.739), this.add(l);
    let c = new rt(e, Ts(50));
    c.position.set(-16.109, 18.021, -8.207), c.scale.set(0.1, 2.425, 2.751), this.add(c);
    let h = new rt(e, Ts(17));
    h.position.set(14.904, 12.198, -1.832), h.scale.set(0.15, 4.265, 6.331), this.add(h);
    let u = new rt(e, Ts(43));
    u.position.set(-0.462, 8.89, 14.52), u.scale.set(4.38, 5.441, 0.088), this.add(u);
    let f = new rt(e, Ts(20));
    f.position.set(3.235, 11.486, -12.541), f.scale.set(2.5, 2, 0.1), this.add(f);
    let d = new rt(e, Ts(100));
    d.position.set(0, 20, 0), d.scale.set(1, 0.1, 1), this.add(d);
  }
  dispose() {
    let e = /* @__PURE__ */ new Set();
    this.traverse((t) => {
      t.isMesh && (e.add(t.geometry), e.add(t.material));
    });
    for (let t of e) t.dispose();
  }
};
function Ts(s30) {
  return new _r({ color: 0, emissive: 16777215, emissiveIntensity: s30 });
}
var Ur = new C();
function sn(s30, e, t, n, i, r) {
  let a = 2 * Math.PI * i / 4, o = Math.max(r - 2 * i, 0), l = Math.PI / 4;
  Ur.copy(e), Ur[n] = 0, Ur.normalize();
  let c = 0.5 * a / (a + o), h = 1 - Ur.angleTo(s30) / l;
  return Math.sign(Ur[t]) === 1 ? h * c : o / (a + o) + c + c * (1 - h);
}
var ii = class s29 extends vt {
  constructor(e = 1, t = 1, n = 1, i = 2, r = 0.1) {
    let a = i * 2 + 1;
    if (r = Math.min(e / 2, t / 2, n / 2, r), super(1, 1, 1, a, a, a), this.type = "RoundedBoxGeometry", this.parameters = { width: e, height: t,
 depth: n, segments: i, radius: r }, a === 1) return;
    let o = this.toNonIndexed();
    this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
    let l = new C(), c = new C(), h = new C(e, t, n).divideScalar(2).subScalar(r), u = this.attributes.position.array, f = this.attributes.normal.array,
 d = this.attributes.uv.array, g = u.length / 6, _ = new C(), m = 0.5 / a;
    for (let p = 0, T = 0; p < u.length; p += 3, T += 2) switch (l.fromArray(u, p), c.copy(l), c.x -= Math.sign(c.x) * m, c.y -= Math.sign(c.y) * m,
 c.z -= Math.sign(c.z) * m, c.normalize(), u[p + 0] = h.x * Math.sign(l.x) + c.x * r, u[p + 1] = h.y * Math.sign(l.y) + c.y * r, u[p + 2] = h.z * Math.sign(l.z) + c.z * r,
 f[p + 0] = c.x, f[p + 1] = c.y, f[p + 2] = c.z, Math.floor(p / g)) {
      case 0:
        _.set(1, 0, 0), d[T + 0] = sn(_, c, "z", "y", r, n), d[T + 1] = 1 - sn(_, c, "y", "z", r, t);
        break;
      case 1:
        _.set(-1, 0, 0), d[T + 0] = 1 - sn(_, c, "z", "y", r, n), d[T + 1] = 1 - sn(_, c, "y", "z", r, t);
        break;
      case 2:
        _.set(0, 1, 0), d[T + 0] = 1 - sn(_, c, "x", "z", r, e), d[T + 1] = sn(_, c, "z", "x", r, n);
        break;
      case 3:
        _.set(0, -1, 0), d[T + 0] = 1 - sn(_, c, "x", "z", r, e), d[T + 1] = 1 - sn(_, c, "z", "x", r, n);
        break;
      case 4:
        _.set(0, 0, 1), d[T + 0] = 1 - sn(_, c, "x", "y", r, e), d[T + 1] = 1 - sn(_, c, "y", "x", r, t);
        break;
      case 5:
        _.set(0, 0, -1), d[T + 0] = sn(_, c, "x", "y", r, e), d[T + 1] = 1 - sn(_, c, "y", "x", r, t);
        break;
    }
  }
  static fromJSON(e) {
    return new s29(e.width, e.height, e.depth, e.segments, e.radius);
  }
};
function Du(s30, e = false) {
  let t = s30[0].index !== null, n = new Set(Object.keys(s30[0].attributes)), i = new Set(Object.keys(s30[0].morphAttributes)), r = {}, a = {
}, o = s30[0].morphTargetsRelative, l = new dt(), c = 0;
  for (let h = 0; h < s30.length; ++h) {
    let u = s30[h], f = 0;
    if (t !== (u.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),
 null;
    for (let d in u.attributes) {
      if (!n.has(d)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + '. All geometries must have compatible attributes; make sure "' + d + '" attribute exists among all geometries, or in none of them.'),
 null;
      r[d] === void 0 && (r[d] = []), r[d].push(u.attributes[d]), f++;
    }
    if (f !== n.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". Make sure all geometries have the same number of attributes."),
 null;
    if (o !== u.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". .morphTargetsRelative must be consistent throughout all geometries."),
 null;
    for (let d in u.morphAttributes) {
      if (!i.has(d)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ".  .morphAttributes must be consistent throughout all geometries."),
 null;
      a[d] === void 0 && (a[d] = []), a[d].push(u.morphAttributes[d]);
    }
    if (e) {
      let d;
      if (t) d = u.index.count;
      else if (u.attributes.position !== void 0) d = u.attributes.position.count;
      else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". The geometry must have either an index or a position attribute"),
 null;
      l.addGroup(c, d, h), c += d;
    }
  }
  if (t) {
    let h = 0, u = [];
    for (let f = 0; f < s30.length; ++f) {
      let d = s30[f].index;
      for (let g = 0; g < d.count; ++g) u.push(d.getX(g) + h);
      h += s30[f].attributes.position.count;
    }
    l.setIndex(u);
  }
  for (let h in r) {
    let u = Pu(r[h]);
    if (!u) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " attribute."), null;
    l.setAttribute(h, u);
  }
  for (let h in a) {
    let u = a[h][0].length;
    if (u === 0) break;
    l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[h] = [];
    for (let f = 0; f < u; ++f) {
      let d = [];
      for (let _ = 0; _ < a[h].length; ++_) d.push(a[h][_][f]);
      let g = Pu(d);
      if (!g) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " morphAttribute."),
 null;
      l.morphAttributes[h].push(g);
    }
  }
  return l;
}
function Pu(s30) {
  let e, t, n, i = -1, r = 0;
  for (let c = 0; c < s30.length; ++c) {
    let h = s30[c];
    if (e === void 0 && (e = h.array.constructor), e !== h.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),
 null;
    if (t === void 0 && (t = h.itemSize), t !== h.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),
 null;
    if (n === void 0 && (n = h.normalized), n !== h.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),
 null;
    if (i === -1 && (i = h.gpuType), i !== h.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),
 null;
    r += h.count * t;
  }
  let a = new e(r), o = new At(a, t, n), l = 0;
  for (let c = 0; c < s30.length; ++c) {
    let h = s30[c];
    if (h.isInterleavedBufferAttribute) {
      let u = l / t;
      for (let f = 0, d = h.count; f < d; f++) for (let g = 0; g < t; g++) {
        let _ = h.getComponent(f, g);
        o.setComponent(f + u, g, _);
      }
    } else a.set(h.array, l);
    l += h.count * t;
  }
  return i !== void 0 && (o.gpuType = i), o;
}
import { SECTORS as D_ } from "./core.js";
var P_ = (s30, e) => e > s30;
function Lu() {
  let s30 = getComputedStyle(document.documentElement);
  return Object.fromEntries(["top", "right", "bottom", "left"].map((e) => [e, parseFloat(s30.getPropertyValue("--safe-" + e)) || 0]));
}
function Uu(s30, e, t = false, n = {}) {
  let i = P_(s30, e), r = e <= 550, a = Math.max(r ? 58 : 88, (n.top || 0) + (r ? 48 : 70)) + (t ? r ? 64 : 100 : 0), o = Math.max(i ? 172 : r ? 76 : 104,
 (n.bottom || 0) + (i ? 150 : r ? 66 : 84)), l = Math.max(s30 < 650 ? 12 : 24, n.left || 0, n.right || 0);
  return { portrait: i, top: a, bottom: o, side: l, width: Math.max(1, s30 - l * 2), height: Math.max(1, e - a - o) };
}
var Hn = "#c8ff55", ws = "#5ef8ff", L_ = "#ff4eac", rn = (s30) => new C(s30.x - 23.5, 0, s30.y - 14.5), Dt = new vt(1, 1, 1), Nu = new Sn(1,
 1), Nr = new _t(), U_ = new Ae("#ffffff"), gn = (s30, e = 0.6, t = 0.3) => new bn({ color: s30, metalness: e, roughness: t }), _n = (s30, e = 2) => new bn({
 color: new Ae(s30).multiplyScalar(0.12), emissive: s30, emissiveIntensity: e * 0.4, metalness: 0.2, roughness: 0.3 });
function Pe(s30, e, t, n = 0, i = 0, r = 0, a = 1, o = 1, l = 1) {
  let c = new rt(e, t);
  return c.position.set(n, i, r), c.scale.set(a, o, l), s30.add(c), c;
}
function En(s30, e, t, n) {
  let i = new _i(e, t, n);
  return i.instanceMatrix.setUsage(sc), i.count = 0, i.frustumCulled = false, s30.add(i), i;
}
function $t(s30, e, t, n, i, r, a, o, l, c = 0) {
  Nr.position.set(t, n, i), Nr.rotation.set(0, c, 0), Nr.scale.set(r, a, o), Nr.updateMatrix(), s30.setMatrixAt(e, Nr.matrix), l && s30.setColorAt(e,
 l);
}
function si(s30, e) {
  s30.count = e, s30.instanceMatrix.needsUpdate = true, s30.instanceColor && (s30.instanceColor.needsUpdate = true);
}
function tl(s30, e = 256, t = e) {
  let n = document.createElement("canvas");
  n.width = e, n.height = t, s30(n.getContext("2d"), e, t);
  let i = new nr(n);
  return i.colorSpace = Nt, i;
}
function Bu(s30) {
  s30.updateMatrixWorld(true);
  let e = /* @__PURE__ */ new Map();
  s30.traverse((n) => {
    if (!n.isMesh) return;
    let i = n.geometry.clone().applyMatrix4(n.matrixWorld);
    if (i.index) {
      let a = i;
      i = i.toNonIndexed(), a.dispose();
    }
    let r = e.get(n.material) || [];
    r.push(i), e.set(n.material, r);
  });
  let t = new Et();
  for (let [n, i] of e) {
    let r = Du(i);
    Pe(t, r, n);
    for (let a of i) a.dispose();
  }
  return s30.traverse((n) => {
    n.isMesh && n.geometry.dispose();
  }), t;
}
function N_(s30, e = false) {
  let t = new Et(), n = gn("#223542", 0.88, 0.24), i = gn("#050a10", 0.5, 0.36), r = gn("#9aaab0", 0.95, 0.2), a = _n(s30, 3), o = _n("#a5efff",
 0.6), l = new os();
  l.moveTo(-0.69, 0.24), l.lineTo(-0.45, 0.44), l.lineTo(-0.1, 0.42), l.lineTo(0.24, 0.54), l.lineTo(0.52, 0.45), l.lineTo(0.76, 0.28), l.lineTo(0.3,
 0.19), l.closePath();
  let c = new fr(l, { depth: 0.31, bevelEnabled: true, bevelSize: 0.055, bevelThickness: 0.04, bevelSegments: 2, steps: 1 });
  c.translate(0, 0, -0.155), Pe(t, c, n);
  for (let _ of [-0.48, 0.49]) {
    let m = Pe(t, new Mn(0.27, 0.27, 0.24, 24), i, _, 0.27);
    m.rotation.x = Math.PI / 2;
    for (let p of [-0.135, 0.135]) Pe(t, new zt(0.205, 0.033, 6, 24), a, _, 0.27, p), Pe(t, new ss(0.145, 16), r, _, 0.27, p).rotation.y = p < 0 ? Math.PI : 0,
 Pe(t, new zt(0.07, 0.014, 4, 12), a, _, 0.27, p * 1.02);
  }
  Pe(t, new kn(1, 16, 10), o, 0.3, 0.51, 0, 0.22, 0.05, 0.14);
  for (let _ of [-0.205, 0.205]) {
    let m = Pe(t, new vt(0.83, 0.035, 0.026), a, -0.04, 0.42, _);
    m.rotation.z = 0.08, Pe(t, new vt(0.36, 0.08, 0.06), i, -0.45, 0.53, _), Pe(t, new vt(0.22, 0.03, 0.025), a, -0.48, 0.58, _);
  }
  let h = gn("#101a23", 0.4, 0.35), u = _n("#99eaff", 1.2);
  Pe(t, new kn(1, 12, 8), h, -0.22, 0.54, 0, 0.18, 0.14, 0.14);
  let f = Pe(t, new ii(0.3, 0.38, 0.26, 2, 0.06), n, -0.05, 0.72);
  f.rotation.z = -0.55, Pe(t, new kn(0.16, 20, 12), i, 0.14, 0.96);
  let d = Pe(t, new kn(0.163, 20, 10, -Math.PI * 0.4, Math.PI * 0.8, 0.8, 0.55), u, 0.14, 0.96);
  d.rotation.y = Math.PI / 2;
  for (let _ of [-0.17, 0.17]) {
    let m = Pe(t, new is(0.055, 0.24, 3, 8), h, 0.2, 0.71, _);
    m.rotation.z = 0.8;
    let p = Pe(t, new is(0.075, 0.24, 3, 8), i, -0.1, 0.36, _);
    p.rotation.z = -0.6, Pe(t, new vt(0.24, 0.035, 0.04), a, -0.12, 0.8, _ * 0.85).rotation.z = -0.55, Pe(t, new vt(0.1, 0.05, 0.06), r, 0.32,
 0.6, _);
  }
  if (Pe(t, new vt(0.035, 0.08, 0.23), _n("#e7fcff", 3), 0.71, 0.31), Pe(t, new Mn(0.11, 0.11, 0.18, 12), r, -0.7, 0.25).rotation.z = Math.PI / 2,
 Pe(t, new ss(0.085, 12), a, -0.8, 0.25).rotation.y = -Math.PI / 2, e) for (let _ of [-0.35, 0.35]) {
    let m = Pe(t, new vt(0.65, 0.16, 0.2), n, -0.18, 0.38, _);
    m.rotation.x = _ > 0 ? -0.25 : 0.25, Pe(t, new vt(0.5, 0.035, 0.04), a, -0.18, 0.49, _);
  }
  let g = Bu(t);
  return g.userData.light = a, g;
}
var Fu = class {
  constructor(e) {
    this.canvas = e, this.kind = "webgl2", this.reduced = false, this.time = 0, this.shake = 0, this.title = true, this.particles = [], this.rings = [],
 this.captures = [], this.labels = [], this.tracks = /* @__PURE__ */ new Map(), this.bikes = /* @__PURE__ */ new Map(), this.itemObjects = /* @__PURE__ */ new Map(),
 this.wallKey = "", this.frames = 0, this.simpleMaterials = /* @__PURE__ */ new WeakMap(), this.gpu = new Zo({ canvas: e, antialias: false, alpha: false,
 powerPreference: "high-performance" }), e.dataset.renderer = this.kind, this.gpu.toneMapping = ds, this.gpu.toneMappingExposure = 1.1;
    let t = this.gpu.getContext(), n = t.getExtension("WEBGL_debug_renderer_info");
    this.software = /swiftshader|llvmpipe|software/i.test(n ? t.getParameter(n.UNMASKED_RENDERER_WEBGL) : ""), this.scene = new gi(), this.scene.background = new Ae("#03070d"),
 this.scene.fog = new Qs("#03070d", 0.011), this.camera = new Mt(36, 1.6, 0.1, 200), this.restoreEnvironment(), e.addEventListener("webglcontextrestored",
 () => this.restoreEnvironment()), this.scene.add(new vr("#d3ebff", "#0a111c", 2.3));
    let i = new us("#d8edff", 3.5);
    i.position.set(-12, 25, 12), this.scene.add(i), this.rim = new us("#67d8ff", 2.8), this.rim.position.set(15, 8, -12), this.scene.add(this.rim),
 this.radial = tl((r, a) => {
      let o = r.createRadialGradient(a / 2, a / 2, 0, a / 2, a / 2, a / 2);
      o.addColorStop(0, "#ffffff"), o.addColorStop(0.14, "#ffffffb0"), o.addColorStop(0.45, "#ffffff35"), o.addColorStop(1, "#ffffff00"), r.fillStyle = o,
 r.fillRect(0, 0, a, a);
    }), this.buildArena(), this.trailWall = En(this.scene, Dt, new ct({ color: "#ffffff", transparent: true, opacity: 0.58, depthWrite: false }),
 500), this.trailCore = En(this.scene, Dt, new ct({ color: "#ffffff", toneMapped: false }), 500), this.trailFoot = En(this.scene, Dt, new ct({
 color: "#ffffff", transparent: true, opacity: 0.12, depthWrite: false, blending: dn }), 500), this.wallBodies = En(this.scene, new ii(0.94,
 0.85, 0.94, 2, 0.07), gn("#526471", 0.85, 0.28), 250), this.wallTops = En(this.scene, Dt, _n("#88b5c6", 0.65), 250), this.shards = En(this.scene,
 new cs(1, 0), new ct({ color: "#ffffff", toneMapped: false }), 300), this.captureTiles = En(this.scene, Dt, new ct({ color: ws, transparent: true,
 opacity: 0.22, depthWrite: false, blending: dn }), 1440), this.encounterTiles = En(this.scene, Dt, new ct({ color: "#ffffff", toneMapped: false,
 transparent: true, opacity: 0.72 }), 96), this.mirrorFaces = En(this.scene, Dt, new ct({ color: "#e6a3ff", toneMapped: false }), 4), this.mirrorBases = En(this.scene,
 new zt(0.72, 0.035, 5, 24), new ct({ color: "#bd83ff", toneMapped: false }), 4), this.encounterSet = new Et(), this.scene.add(this.encounterSet),
 this.encounterKind = "", this.buildGate(), this.composer = new Ko(this.gpu), this.composer.addPass(new Qo(this.scene, this.camera)), this.bloom = new bs(new Q(800,
 500), 0.62, 0.35, 0.95), this.composer.addPass(this.bloom), this.composer.addPass(new jo()), this.fxaa = new Ss(Iu), this.composer.addPass(this.fxaa),
 this.simplify(this.scene), this.resize(), this.observer = new ResizeObserver(() => this.resize()), this.observer.observe(e);
  }
  restoreEnvironment() {
    if (this.software) return;
    this.environment?.dispose();
    let e = new vs(this.gpu), t = new el();
    this.environment = e.fromScene(t, 0.04), this.scene.environment = this.environment.texture, t.dispose(), e.dispose();
  }
  simplify(e) {
    if (this.software) {
      e.traverse((t) => {
        if (!t.isMesh || !t.material.isMeshStandardMaterial) return;
        let n = t.material;
        this.simpleMaterials.has(n) || this.simpleMaterials.set(n, new gr({ color: n.color, emissive: n.emissive, emissiveIntensity: n.emissiveIntensity * 1.6,
 map: n.map, transparent: n.transparent, opacity: n.opacity, depthWrite: n.depthWrite, side: n.side, specular: "#496275", shininess: 65 })),
 t.material = this.simpleMaterials.get(n);
      });
      for (let t of ["edgeMaterial", "gateLight"]) this.simpleMaterials.has(this[t]) && (this[t] = this.simpleMaterials.get(this[t]));
    }
  }
  buildArena() {
    let e = this.scene, t = gn("#16232e", 0.85, 0.32), n = gn("#080f19", 0.8, 0.28), i = gn("#6a8392", 0.85, 0.35);
    Pe(e, new ii(52, 1.1, 34, 2, 0.25), t, 0, -0.62), Pe(e, new ii(50.2, 0.16, 32.2, 2, 0.12), n, 0, -0.12), this.reflector = new Lr(new Sn(50,
 32), { clipBias: 3e-3, textureWidth: this.software ? 256 : 768, textureHeight: this.software ? 256 : 768, color: "#576c7b", multisample: 0 }),
 this.reflector.rotation.x = -Math.PI / 2, this.reflector.position.y = -0.015, e.add(this.reflector);
    let r = tl((u, f) => {
      u.fillStyle = "#101a23", u.fillRect(0, 0, f, f), u.strokeStyle = "#1d2d38", u.lineWidth = 1, u.strokeRect(0.5, 0.5, f - 1, f - 1), u.fillStyle = "#253844";
      for (let d = 0; d < f; d += 64) for (let g = 0; g < f; g += 64) u.fillRect(d + 8, g + 8, 1, 1), u.fillRect(d + 10, g + 8, 1, 1);
      u.strokeStyle = "#182732", u.beginPath(), u.moveTo(1, 12), u.lineTo(12, 1), u.moveTo(f - 12, f - 1), u.lineTo(f - 1, f - 12), u.stroke();
    });
    r.wrapS = r.wrapT = Yi, r.repeat.set(12, 7.5), r.anisotropy = Math.min(4, this.gpu.capabilities.getMaxAnisotropy()), this.floor = Pe(e, new Sn(48,
 30), new bn({ map: r, color: "#8da4b7", metalness: 0.65, roughness: 0.32, transparent: true, opacity: 0.74 }), 0, 1e-3), this.floor.rotation.x = -Math.PI / 2;
    let a = [];
    for (let u = -24; u <= 24; u++) a.push(u, 8e-3, -15, u, 8e-3, 15);
    for (let u = -15; u <= 15; u++) a.push(-24, 8e-3, u, 24, 8e-3, u);
    let o = new dt();
    o.setAttribute("position", new He(a, 3)), this.gridLines = new tr(o, new ns({ color: "#345363", transparent: true, opacity: 0.28 })), e.add(this.gridLines),
 this.edgeMaterial = _n("#79e8f2", 1.5);
    let l = new Et();
    for (let u of [-15.35, 15.35]) {
      Pe(l, Dt.clone(), n, 0, 0.06, u, 49.5, 0.34, 0.55), Pe(l, Dt.clone(), this.edgeMaterial, 0, 0.25, u, 48, 0.035, 0.065);
      for (let f = -23; f <= 23; f += 2) Pe(l, Dt.clone(), i, f, 0.24, u + Math.sign(u) * 0.25, 0.34, 0.06, 0.32), Pe(l, Dt.clone(), this.edgeMaterial,
 f, -0.42, u + Math.sign(u) * 1.12, 0.55, 0.045, 0.035);
    }
    for (let u of [-24.35, 24.35]) {
      Pe(l, Dt.clone(), n, u, 0.06, 0, 0.55, 0.34, 30.4), Pe(l, Dt.clone(), this.edgeMaterial, u, 0.25, 0, 0.065, 0.035, 30);
      for (let f = -14; f <= 14; f += 2) Pe(l, Dt.clone(), i, u + Math.sign(u) * 0.25, 0.24, f, 0.32, 0.06, 0.34);
    }
    for (let u of [-25, 25]) for (let f of [-16, 16]) {
      Pe(l, new ii(1.5, 1.4, 1.5, 2, 0.12), t, u, 0.25, f), Pe(l, Dt.clone(), this.edgeMaterial, u, 1, f, 0.7, 0.06, 0.7);
      for (let d = 0; d < 4; d++) Pe(l, Dt.clone(), n, u, 0.15 + d * 0.17, f + Math.sign(f) * 0.76, 1.1, 0.07, 0.03);
    }
    e.add(Bu(l));
    let c = tl((u, f, d) => {
      u.fillStyle = "#9fc1cb", u.font = "600 28px monospace", u.fillText("C S  /  0 1", 20, 45), u.font = "13px monospace", u.fillStyle = "#526f7b",
 u.fillText("CLOSED CIRCUIT  //  KEEP MOVING", 20, 78), u.fillRect(20, 100, 350, 2);
      for (let g = 0; g < 28; g++) u.fillRect(20 + g * 12, 110, g % 3 ? 3 : 6, 16);
    }, 512, 160), h = Pe(e, new Sn(10, 3.1), new ct({ map: c, transparent: true, opacity: 0.4, depthWrite: false }), -17, 0.02, -10.5);
    h.rotation.x = -Math.PI / 2;
  }
  buildGate() {
    this.gate = new Et(), this.scene.add(this.gate), this.gateLight = _n("#48616c", 0.3), Pe(this.gate, new Mn(1.35, 1.5, 0.15, 48), gn("#20343e",
 0.85, 0.2), 0, 0.07);
    for (let [e, t] of [[1.17, 0.15], [0.9, 0.2]]) Pe(this.gate, new zt(e, 0.045, 6, 48), this.gateLight, 0, t).rotation.x = -Math.PI / 2;
    this.gateSpinner = new Et(), this.gate.add(this.gateSpinner);
    for (let e = 0; e < 4; e++) {
      let t = e * Math.PI / 2;
      Pe(this.gateSpinner, new zt(1.18, 0.13, 5, 12, 0.55), this.gateLight, 0, 0.35).rotation.set(-Math.PI / 2, 0, t);
    }
    this.gateBeam = Pe(this.gate, new Mn(0.7, 0.7, 2.5, 24, 1, true), new ct({ color: Hn, transparent: true, opacity: 0.1, depthWrite: false,
 side: Zt, blending: dn }), 0, 1.3), this.gateLabel = this.makeLabel("EXIT LOCKED", "#92aebc", 0.65), this.gateLabel.position.set(0, 2.4, 0),
 this.gate.add(this.gateLabel);
  }
  resize() {
    this.insets = Lu();
    let e = this.canvas.getBoundingClientRect();
    this.width = Math.max(1, e.width), this.height = Math.max(1, e.height), this.gpu.setPixelRatio(this.software ? Math.min(1, 800 / this.width) : Math.min(window.devicePixelRatio || 1,
 this.width < 650 ? 1.5 : 1.35)), this.gpu.setSize(this.width, this.height, false), this.composer?.setPixelRatio(this.gpu.getPixelRatio()), this.composer?.setSize(this.width,
 this.height), this.fxaa?.material.uniforms.resolution.value.set(1 / (this.width * this.gpu.getPixelRatio()), 1 / (this.height * this.gpu.getPixelRatio()));
  }
  groundGlow(e, t, n, i = 0.4) {
    let r = Pe(e, Nu, new ct({ map: this.radial, color: t, transparent: true, opacity: i, depthWrite: false, blending: dn }), 0, 0.025, 0, n,
 n, 1);
    return r.rotation.x = -Math.PI / 2, r;
  }
  bike(e, t, n = false) {
    if (this.bikes.has(e)) return this.bikes.get(e);
    let i = new Et(), r = N_(t, n);
    i.add(r);
    let a = this.groundGlow(i, t, 3, 0.52), o = Pe(i, new kn(0.95, 20, 12), new ct({ color: "#bca8ff", transparent: true, opacity: 0.13, wireframe: true,
 depthWrite: false }), 0, 0.3);
    o.visible = false;
    let l = Pe(r, new rs(0.14, 0.7, 8), _n(t, 3), -1, 0.25);
    l.rotation.z = Math.PI / 2, e.startsWith("echo") && r.traverse((u) => {
      u.isMesh && u !== l && (u.material = new ct({ color: t, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false }), u.castShadow = false);
    });
    let c = e.startsWith("echo") ? this.makeLabel("YOUR GHOST", t, 0.65) : n ? this.makeLabel("WARDEN  ◆◆", "#ffd2a1", 0.7) : e === "player" ? this.makeLabel("YOU",
 Hn, 0.65) : null;
    c && (i.add(c), c.position.set(0, 1.7, 0)), this.simplify(i), this.simpleMaterials.has(r.userData.light) && (r.userData.light = this.simpleMaterials.get(r.userData.light)),
 this.scene.add(i);
    let h = { root: i, model: r, aura: a, shield: o, flame: l, badge: c, color: t, warden: n };
    return this.bikes.set(e, h), h;
  }
  makeLabel(e, t, n = 0.7) {
    let i = Math.max(128, Math.min(512, e.length * 24 + 32)), r = tl((o, l, c) => {
      o.font = "bold 38px monospace";
      let h = o.measureText(e).width;
      h > l - 24 && (o.font = `bold ${Math.floor(38 * (l - 24) / h)}px monospace`), o.textAlign = "center", o.textBaseline = "middle", o.fillStyle = "#07131de6",
 o.fillRect(0, 4, l, c - 8), o.fillStyle = t, o.fillText(e, l / 2, c / 2);
    }, i, 64), a = new er(new ji({ map: r, transparent: true, depthTest: false, toneMapped: false }));
    return a.scale.set(n * i / 64, n, 1), a.renderOrder = 10, a.userData.text = e, a.userData.baseScale = a.scale.clone(), a;
  }
  label(e, t, n) {
    let i = this.makeLabel(e, n, 0.8);
    i.position.copy(rn(t)), i.position.y = 2.1, this.scene.add(i), this.labels.push({ sprite: i, life: 1.25 });
  }
  disposeLabel(e) {
    e.removeFromParent(), e.material.map.dispose(), e.material.dispose();
  }
  effect(e, t = {}) {
    if (!Number.isFinite(t.x)) return;
    let n = t.color || (e === "death" ? "#ff557a" : e === "phase" ? "#b598ff" : e === "overdrive" ? ws : Hn), i = new Ae(n), r = rn(t), a = this.reduced ? 4 : ["death",
 "kill", "loop"].includes(e) ? 55 : e === "phase" ? 25 : 14;
    for (let l = 0; l < a; l++) {
      let c = Math.random() * Math.PI * 2, h = 2 + Math.random() * 8;
      this.particles.push({ x: r.x, y: 0.4, z: r.z, vx: Math.cos(c) * h, vz: Math.sin(c) * h, vy: 1 + Math.random() * 6, life: 0.4 + Math.random() * 0.5,
 color: i, size: 0.04 + Math.random() * 0.1 });
    }
    this.particles = this.particles.slice(-300);
    let o = Pe(this.scene, new pr(0.9, 1, 48), new ct({ color: n, side: Zt, transparent: true, opacity: 0.65, depthWrite: false, blending: dn }),
 r.x, 0.08, r.z);
    for (o.rotation.x = -Math.PI / 2, this.rings.push({ mesh: o, life: 0.7, radius: e === "overdrive" ? 2 : 0.25 }), this.rings.length > 16 && this.removeRing(this.rings.shift()),
 e === "loop" && (this.captures.push({ cells: t.cells, life: 1.2 }), this.captures = this.captures.slice(-3), this.label("CIRCUIT CLOSED", t,
 ws)), e === "echo" && this.label("SHEDSKIN", t, "#d3b3ff"), e === "armor" && this.label("ARMOR BREAK", t, "#ffbd75"), t.points && this.label((t.ghost ? "GHOST KILL  " : t.trapped ? "TRAPPED  " : "") + "+" + t.points,
 t, n), ["death", "kill", "phase", "overdrive"].includes(e) && !this.reduced && (this.shake = e === "death" ? 0.22 : 0.09); this.labels.length > 12;
 ) this.disposeLabel(this.labels.shift().sprite);
  }
  removeRing(e) {
    e.mesh.removeFromParent(), e.mesh.geometry.dispose(), e.mesh.material.dispose();
  }
  smooth(e, t, n, i, r) {
    let a = this.tracks.get(e), o = rn(t);
    return (!a || r !== a.title || a.target.distanceTo(o) > 2) && (a = { from: o.clone(), target: o, position: o.clone(), elapsed: i, title: r },
 this.tracks.set(e, a)), a.target.equals(o) || (a.from.copy(a.position), a.target.copy(o), a.elapsed = 0), a.elapsed += n, a.position.lerpVectors(a.from,
 a.target, Math.min(1, a.elapsed / i)), a.position;
  }
  renderTrail(e, t, n, i, r = false, a = false) {
    if (!e?.length) return i;
    let o = new Ae(t), l = o.clone().lerp(U_, 0.3), c = a ? 0.12 : r ? 0.7 : 0.48;
    for (let h = e.length - 1; h >= 1 && i < 500; h--) {
      let u = rn(e[h]), f = h === 1 ? n : rn(e[h - 1]);
      if (Math.abs(e[h].x - e[h - 1].x) + Math.abs(e[h].y - e[h - 1].y) > 1) continue;
      let d = f.clone().sub(u), g = d.length(), _ = u.clone().add(f).multiplyScalar(0.5), m = -Math.atan2(d.z, d.x);
      if (!(g < 0.01)) {
        if (a) {
          $t(this.trailWall, i, _.x, 0.55, _.z, g * 0.38, 0.06, 0.08, o, m), $t(this.trailCore, i, _.x, 0.6, _.z, g * 0.38, 0.035, 0.045, l,
 m), $t(this.trailFoot, i++, _.x, 0.018, _.z, g * 0.38, 0.015, 0.28, o, m);
          continue;
        }
        $t(this.trailWall, i, _.x, c / 2 + 0.03, _.z, g + 0.06, c, 0.15, o, m), $t(this.trailCore, i, _.x, c + 0.04, _.z, g + 0.06, 0.035, 0.055,
 l, m), $t(this.trailFoot, i, _.x, 0.018, _.z, g + 0.12, 0.015, 0.7, o, m), i++;
      }
    }
    return i;
  }
  renderItems(e, t) {
    let n = /* @__PURE__ */ new Set();
    for (let i of e.items || []) {
      let r = `${i.x},${i.y},${i.kind}`;
      n.add(r);
      let a = this.itemObjects.get(r);
      if (!a) {
        let o = new Et(), l = i.kind === "shield" ? "#bd96ff" : i.kind === "rush" ? "#ffbb49" : Hn;
        o.position.copy(rn(i)), this.scene.add(o);
        let c = Pe(o, new cs(i.kind === "rush" ? 0.36 : 0.3), _n(l, 1.6), 0, 0.65, 0, 1, 1.45, 1), h = Pe(o, new zt(0.42, 0.018, 4, i.kind === "shield" ? 6 : 24),
 _n(l, 1), 0, 0.08);
        h.rotation.x = -Math.PI / 2;
        let u = this.groundGlow(o, l, 1.7, 0.38);
        this.simplify(o), a = { root: o, crystal: c, ring: h, aura: u }, this.itemObjects.set(r, a);
      }
      a.crystal.rotation.y = this.reduced ? 0.5 : t + i.x, a.crystal.position.y = 0.58 + (this.reduced ? 0 : Math.sin(t * 3 + i.x) * 0.12);
    }
    for (let [i, r] of this.itemObjects) n.has(i) || (r.root.removeFromParent(), r.root.traverse((a) => {
      a.isMesh && (a.geometry !== Nu && a.geometry.dispose(), a.material.dispose());
    }), this.itemObjects.delete(i));
  }
  renderEffects(e) {
    this.particles = this.particles.filter((n) => n.life > 0);
    let t = 0;
    for (let n of this.particles) {
      n.life -= e, n.x += n.vx * e, n.z += n.vz * e, n.y = Math.max(0.04, n.y + n.vy * e), n.vy -= e * 15;
      let i = n.size * Math.min(1, n.life * 4);
      $t(this.shards, t++, n.x, n.y, n.z, i, i * 2, i, n.color, this.time * 3);
    }
    si(this.shards, t);
    for (let n of this.rings) n.life -= e, n.radius += e * 8, n.mesh.scale.setScalar(n.radius), n.mesh.material.opacity = Math.max(0, n.life * 0.7);
    this.rings = this.rings.filter((n) => n.life > 0 ? true : (this.removeRing(n), false));
    for (let n of this.labels) n.life -= e, n.sprite.position.y += e * 0.8, n.sprite.material.opacity = Math.min(1, Math.max(0, n.life * 2));
    this.labels = this.labels.filter((n) => n.life > 0 ? true : (this.disposeLabel(n.sprite), false)), t = 0;
    for (let n of this.captures) {
      n.life -= e;
      for (let i of n.cells || []) {
        if (t >= 1440) break;
        let r = rn(i);
        $t(this.captureTiles, t++, r.x, 0.025, r.z, 0.93, 0.015, 0.93, null);
      }
    }
    si(this.captureTiles, t), this.captures = this.captures.filter((n) => n.life > 0);
  }
  draw(e, t = 0, n = false) {
    this.time += t, this.title = n;
    let i = this.time, r = this.width / this.height, a = n && r < 1;
    if (this.camera.aspect = r, n) this.camera.clearViewOffset(), this.camera.fov = a ? 50 : 36, a ? (this.camera.position.set(16, 25, 38), this.camera.lookAt(11,
 0, 8)) : (this.camera.position.set(10, 22, 38), this.camera.lookAt(1, 0, 3));
    else {
      let d = Uu(this.width, this.height, e.guide !== "done" && !e.lastChance, this.insets);
      this.camera.position.set(d.portrait ? 22 : 0, 65, d.portrait ? 0 : 22), this.camera.lookAt(0, 0, 0), this.camera.updateMatrixWorld();
      let g = 0, _ = new C();
      for (let m of [-24.8, 24.8]) for (let p of [-15.8, 15.8]) for (let T of [0, 2]) _.set(m, T, p).applyMatrix4(this.camera.matrixWorldInverse),
 g = Math.max(g, Math.abs(_.x) / (-_.z * r * d.width / this.width), Math.abs(_.y) / (-_.z * d.height / this.height));
      this.camera.fov = 2 * Math.atan(g) * 180 / Math.PI, this.camera.setViewOffset(this.width, this.height, 0, (d.bottom - d.top) / 2, this.width,
 this.height);
    }
    !this.reduced && this.shake > 1e-3 && (this.camera.position.x += Math.sin(i * 75) * this.shake, this.camera.position.z += Math.cos(i * 91) * this.shake,
 this.shake *= Math.exp(-t * 12)), this.camera.updateProjectionMatrix();
    let o = e.overdriveLeft > 0, l = o ? ws : D_[(e.sector - 1) % 8]?.color || Hn;
    this.edgeMaterial.color.set(l).multiplyScalar(0.12), this.edgeMaterial.emissive.set(l), this.edgeMaterial.emissiveIntensity = this.reduced ? 0.35 : 0.65 + 0.06 * Math.max(0,
 1 - i * 128 / 60 % 1 * 4), this.rim.color.set(o ? "#57efff" : "#74c8ff"), this.bloom.strength = this.reduced ? 0.12 : o ? 0.42 : 0.28;
    let c = `${e.sector}:${e.walls?.map((d) => d.x + "," + d.y).join(";")}`;
    if (c !== this.wallKey) {
      let d = 0;
      for (let g of e.walls || []) {
        let _ = rn(g);
        if (d >= 250) break;
        $t(this.wallBodies, d, _.x, 0.43, _.z, 1, 1, 1), $t(this.wallTops, d++, _.x, 0.87, _.z, 0.64, 0.025, 0.055);
      }
      si(this.wallBodies, d), si(this.wallTops, d), this.wallKey = c;
    }
    if (this.gate.visible = !!e.gate, e.gate) {
      this.gate.position.copy(rn(e.gate));
      let d = e.gateOpen;
      this.gateLight.color.set(d ? Hn : "#375566").multiplyScalar(0.12), this.gateLight.emissive.set(d ? Hn : "#375566"), this.gateLight.emissiveIntensity = d ? 1.2 : 0.18,
 this.gateBeam.visible = d, this.gateSpinner.rotation.y = this.reduced ? 0 : i * (d ? 1 : 0.2);
      let g = d ? "EXIT  ↗" : "EXIT LOCKED";
      this.gateLabel.userData.text !== g && (this.disposeLabel(this.gateLabel), this.gateLabel = this.makeLabel(g, d ? Hn : "#92aebc", 0.65),
 this.gateLabel.position.set(0, 2.4, 0), this.gate.add(this.gateLabel));
    }
    this.renderEncounter(e, i), this.renderItems(e, i);
    let h = /* @__PURE__ */ new Set(), u = 0, f = [{ id: "player", body: e.player, direction: e.direction, color: o ? ws : Hn, player: true },
 ...(e.bots || []).filter((d) => d.alive).map((d, g) => ({ ...d, color: d.electricUntil > e.time ? ws : d.color, id: "bot-" + (d.id ?? g) }))];
    for (let d of e.echoes || (e.echo ? [e.echo] : [])) f.push({ ...d, id: "echo-" + (d.id || 0), spectral: true });
    for (let d of f) {
      if (!d.body?.length) continue;
      let g = d.id + (d.warden ? "-warden" : "");
      h.add(g);
      let _ = this.bike(g, d.color, d.warden), m = n && d.player ? 7 : d.warden ? 1.35 : d.player ? 1.2 : 1, p = n ? 0.16 : 1 / (d.player ? (e.speed || 8) * (e.phaseLeft > 0 ? 1.55 : 1) : 8),
 T = this.smooth(d.id, d.body[0], t, p, n);
      if (_.root.visible = !(d.player && e.lastChance), _.root.position.copy(T), _.model.rotation.y = -(d.direction || 0) * Math.PI / 2, _.model.scale.setScalar(m),
 _.model.userData.light.color.set(d.color).multiplyScalar(0.12), _.model.userData.light.emissive.set(d.color), _.aura.material.color.set(d.color),
 _.aura.scale.setScalar(n && d.player ? 8 : 3), _.flame.material.color.set(d.color).multiplyScalar(0.12), _.flame.material.emissive.set(d.color),
 _.flame.scale.y = this.reduced ? 1 : (d.player && e.phaseLeft > 0 ? 2.6 : 1) + Math.sin(i * 40) * 0.17, _.shield.visible = !!(d.spectral || d.player && (e.shield || e.phaseLeft > 0)),
 _.shield.material.color.set(d.spectral ? "#c69cff" : e.phaseLeft > 0 ? "#b59cff" : "#d8ffaa"), _.shield.rotation.y = this.reduced ? 0 : i, _.badge && d.spectral) {

        let b = d.returning ? "CATCH ME" : "YOUR GHOST";
        _.badge.userData.text !== b && (this.disposeLabel(_.badge), _.badge = this.makeLabel(b, d.color, 0.65), _.badge.position.set(0, 1.7,
 0), _.root.add(_.badge));
      }
      if (_.badge && (_.badge.scale.copy(_.badge.userData.baseScale).multiplyScalar(Math.max(1, Math.min(2.8, 950 / this.width))), _.badge.visible = !n && (d.warden || d.spectral || d.player),
 d.warden)) {
        let b = (e.encounter === "remixer" ? "REMIXER  " : "WARDEN  ") + "◆".repeat(d.armor) + "◇".repeat(2 - d.armor);
        _.badge.userData.text !== b && (this.disposeLabel(_.badge), _.badge = this.makeLabel(b, "#ffd2a1", 0.7), _.badge.position.set(0, 1.8,
 0), _.root.add(_.badge));
      }
      d.player && e.lastChance || (u = this.renderTrail(d.body, d.color, T, u, d.player, d.spectral));
    }
    for (let [d, g] of this.bikes) h.has(d) || (g.root.visible = false);
    for (let d of [this.trailWall, this.trailCore, this.trailFoot]) si(d, u);
    this.renderSignals(e.spawnSignals || [], i), this.renderEffects(t), this.software ? this.gpu.render(this.scene, this.camera) : this.composer.render(),
 this.frames++;
  }
  renderEncounter(e, t) {
    let n = e.encounter || "open";
    if (n !== this.encounterKind) {
      this.encounterSet.traverse((a) => {
        a.isMesh && (a.geometry.dispose(), a.material.dispose());
      }), this.encounterSet.clear(), this.encounterKind = n;
      let r = n === "mirror" ? "#d0a0ff" : n === "blackout" ? "#4acfe5" : "#ffb85c";
      if (n !== "open") for (let a of [-21, -10, 1, 12, 23]) if (n === "mirror") {
        for (let l of [-1, 1]) {
          let c = Pe(this.encounterSet, new rs(0.7, 5, 4), gn("#38384d", 0.95, 0.16), a + l * 1.7, 1.7, -17.4);
          c.rotation.y = Math.PI / 4;
        }
        let o = Pe(this.encounterSet, new zt(1.8, 0.06, 6, 32, Math.PI), new ct({ color: r, toneMapped: false }), a, 3.2, -17.4);
        o.rotation.z = 0;
      } else if (n === "blackout") Pe(this.encounterSet, new Mn(0.8, 1, 2.8, 8), gn("#102631", 0.7, 0.4), a, 1, -17.3), Pe(this.encounterSet,
 new zt(0.81, 0.04, 5, 24), new ct({ color: r, toneMapped: false }), a, 2, -17.3).rotation.x = Math.PI / 2;
      else {
        let o = Pe(this.encounterSet, new zt(1.5, 0.09, 6, 32), new ct({ color: r, toneMapped: false }), a, 1.9, -17.3);
        o.rotation.y = 0.2;
        for (let l = 0; l < 5; l++) Pe(this.encounterSet, new vt(0.16, 0.5 + l % 3 * 0.5, 0.18), new ct({ color: r, toneMapped: false }), a - 1 + l * 0.5,
 1.8, -17.3);
      }
      this.simplify(this.encounterSet);
    }
    this.floor.material.color.set(e.blackout ? "#17232b" : "#8da4b7"), this.gridLines.material.opacity = e.blackout ? 0.07 : 0.28, this.reflector.visible = !e.blackout,
 this.encounterSet.visible = !e.blackout, this.scene.background.set(e.blackout ? "#010205" : n === "mirror" ? "#090612" : n === "remixer" ? "#100a06" : "#03070d");
    let i = 0;
    for (let r of e.mirrors || []) {
      let a = rn(r);
      $t(this.mirrorFaces, i, a.x, 0.22, a.z, 1.35, 0.38, 0.07, null, r.slash ? Math.PI / 4 : -Math.PI / 4), $t(this.mirrorBases, i++, a.x, 0.1,
 a.z, 1, 1, 1);
    }
    if (si(this.mirrorFaces, i), si(this.mirrorBases, i), i = 0, e.remix) for (let r of e.remix.cells) {
      let a = rn(r), o = e.time >= e.remix.fires;
      $t(this.encounterTiles, i++, a.x, o ? 0.25 : 0.045, a.z, 0.88, o ? 0.45 : 0.035, 0.88, new Ae(o ? "#ff4864" : "#ffbc61"));
    }
    si(this.encounterTiles, i);
  }
  renderSignals(e, t) {
    this.signalObjects ||= [];
    for (let n = 0; n < e.length; n++) {
      let i = this.signalObjects[n];
      if (!i) {
        i = new Et();
        let r = Pe(i, new zt(0.8, 0.045, 5, 32), _n("#ff6d8d", 1.7), 0, 0.08);
        r.rotation.x = -Math.PI / 2;
        let a = this.makeLabel("INCOMING", "#ff9ab3", 0.7);
        a.position.y = 1.8, i.add(a), this.simplify(i), this.scene.add(i), this.signalObjects[n] = i;
      }
      i.visible = true, i.position.copy(rn(e[n])), i.children[0].scale.setScalar(this.reduced ? 1 : 1 + Math.sin(t * 7) * 0.15);
    }
    for (let n = e.length; n < this.signalObjects.length; n++) this.signalObjects[n].visible = false;
  }
  attract(e) {
    let t = [];
    for (let a = 35; a >= 27; a--) t.push({ x: a, y: 17 });
    for (let a = 16; a >= 6; a--) t.push({ x: 27, y: a });
    for (let a = 28; a <= 43; a++) t.push({ x: a, y: 6 });
    let n = [[2, 24], [44, 24], [44, 3], [2, 3]], i = [];
    for (let a = 0; a < n.length; a++) {
      let [o, l] = n[a], [c, h] = n[(a + 1) % n.length];
      for (; o !== c || l !== h; ) i.push({ x: o, y: l }), o += Math.sign(c - o), l += Math.sign(h - l);
    }
    let r = (a, o) => {
      let l = (Math.floor(e * 6) + a) % i.length, c = Array.from({ length: 35 }, (f, d) => i[(l - d + i.length) % i.length]), h = c[0], u = c[1];
      return { id: a, alive: true, body: c, color: o, direction: h.x > u.x ? 0 : h.y > u.y ? 1 : h.x < u.x ? 2 : 3 };
    };
    return { sector: 1, player: t, direction: 0, time: 10, walls: [{ x: 40, y: 9 }, { x: 41, y: 9 }, { x: 40, y: 10 }, { x: 20, y: 22 }, { x: 20,
 y: 23 }], items: [{ x: 38, y: 15 }, { x: 40, y: 15 }, { x: 42, y: 15 }, { x: 34, y: 22, kind: "shield" }, { x: 29, y: 10 }], bots: [r(35, L_),
 r(94, "#52beff")], gate: { x: 44, y: 20 }, gateOpen: true };
  }
};
export { Fu as Renderer3D };
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
