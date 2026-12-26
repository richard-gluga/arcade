var Zh = 0, xc = 1, Kh = 2;
var vc = 1, $h = 2, Fn = 3, Yn = 0, Ft = 1, bt = 2, bn = 0, qn = 1, it = 2, _c = 3, Mc = 4, Jh = 5, ai = 100, Qh = 101, jh = 102, eu = 103, tu = 104,
 nu = 200, iu = 201, su = 202, ru = 203, Ca = 204, Ra = 205, au = 206, ou = 207, lu = 208, cu = 209, hu = 210, uu = 211, fu = 212, du = 213,
 pu = 214, lo = 0, co = 1, ho = 2, Ei = 3, uo = 4, fo = 5, po = 6, mo = 7, go = 0, mu = 1, gu = 2, $n = 0, yo = 1, xo = 2, vo = 3, Ms = 4, _o = 5,
 Mo = 6, So = 7;
var Sc = 300, Ni = 301, Ui = 302, bo = 303, To = 304, Ir = 306, Ai = 1e3, ri = 1001, wa = 1002, qt = 1003, yu = 1004;
var Pr = 1005;
var vn = 1006, Eo = 1007;
var fi = 1008;
var Tn = 1009, bc = 1010, Tc = 1011, Ss = 1012, Ao = 1013, di = 1014, En = 1015, un = 1016, Co = 1017, Ro = 1018, bs = 1020, Ec = 35902, Ac = 35899,
 Cc = 1021, Rc = 1022, fn = 1023, ls = 1026, Ts = 1027, wo = 1028, Io = 1029, wc = 1030, Po = 1031;
var Do = 1033, Dr = 33776, Lr = 33777, Nr = 33778, Ur = 33779, Lo = 35840, No = 35841, Uo = 35842, Fo = 35843, Oo = 36196, Bo = 37492, ko = 37496,
 zo = 37808, Go = 37809, Vo = 37810, Ho = 37811, Wo = 37812, Xo = 37813, Yo = 37814, qo = 37815, Zo = 37816, Ko = 37817, $o = 37818, Jo = 37819,
 Qo = 37820, jo = 37821, el = 36492, tl = 36494, nl = 36495, il = 36283, sl = 36284, rl = 36285, al = 36286;
var Js = 2300, Ia = 2301, Ea = 2302, ac = 2400, oc = 2401, lc = 2402;
var xu = 3200, vu = 3201;
var ol = 0, _u = 1, Jn = "", Nt = "srgb", Ci = "srgb-linear", Qs = "linear", et = "srgb";
var bi = 7680;
var cc = 519, Mu = 512, Su = 513, bu = 514, Ic = 515, Tu = 516, Eu = 517, Au = 518, Cu = 519, Pa = 35044, Es = 35048;
var Pc = "300 es", xn = 2e3, js = 2001;
var Zn = class {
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
    let s = n[e];
    if (s !== void 0) {
      let r = s.indexOf(t);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(e) {
    let t = this._listeners;
    if (t === void 0) return;
    let n = t[e.type];
    if (n !== void 0) {
      e.target = this;
      let s = n.slice(0);
      for (let r = 0, a = s.length; r < a; r++) s[r].call(this, e);
      e.target = null;
    }
  }
}, Bt = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15",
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
var Aa = Math.PI / 180, Da = 180 / Math.PI;
function Wn() {
  let i31 = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Bt[i31 & 255] + Bt[i31 >> 8 & 255] + Bt[i31 >> 16 & 255] + Bt[i31 >> 24 & 255] + "-" + Bt[e & 255] + Bt[e >> 8 & 255] + "-" + Bt[e >> 16 & 15 | 64] + Bt[e >> 24 & 255] + "-" + Bt[t & 63 | 128] + Bt[t >> 8 & 255] + "-" + Bt[t >> 16 & 255] + Bt[t >> 24 & 255] + Bt[n & 255] + Bt[n >> 8 & 255] + Bt[n >> 16 & 255] + Bt[n >> 24 & 255]).toLowerCase();
}
function Ye(i31, e, t) {
  return Math.max(e, Math.min(t, i31));
}
function Wf(i31, e) {
  return (i31 % e + e) % e;
}
function Il(i31, e, t) {
  return (1 - t) * i31 + t * e;
}
function Rn(i31, e) {
  switch (e.constructor) {
    case Float32Array:
      return i31;
    case Uint32Array:
      return i31 / 4294967295;
    case Uint16Array:
      return i31 / 65535;
    case Uint8Array:
      return i31 / 255;
    case Int32Array:
      return Math.max(i31 / 2147483647, -1);
    case Int16Array:
      return Math.max(i31 / 32767, -1);
    case Int8Array:
      return Math.max(i31 / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function ct(i31, e) {
  switch (e.constructor) {
    case Float32Array:
      return i31;
    case Uint32Array:
      return Math.round(i31 * 4294967295);
    case Uint16Array:
      return Math.round(i31 * 65535);
    case Uint8Array:
      return Math.round(i31 * 255);
    case Int32Array:
      return Math.round(i31 * 2147483647);
    case Int16Array:
      return Math.round(i31 * 32767);
    case Int8Array:
      return Math.round(i31 * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var j = class i {
  constructor(e = 0, t = 0) {
    i.prototype.isVector2 = true, this.x = e, this.y = t;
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
    let t = this.x, n = this.y, s = e.elements;
    return this.x = s[0] * t + s[3] * n + s[6], this.y = s[1] * t + s[4] * n + s[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = Ye(this.x, e.x, t.x), this.y = Ye(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = Ye(this.x, e, t), this.y = Ye(this.y, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ye(n, e, t));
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
    return Math.acos(Ye(n, -1, 1));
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
    let n = Math.cos(t), s = Math.sin(t), r = this.x - e.x, a = this.y - e.y;
    return this.x = r * n - a * s + e.x, this.y = r * s + a * n + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, Kn = class {
  constructor(e = 0, t = 0, n = 0, s = 1) {
    this.isQuaternion = true, this._x = e, this._y = t, this._z = n, this._w = s;
  }
  static slerpFlat(e, t, n, s, r, a, o) {
    let l = n[s + 0], c = n[s + 1], h = n[s + 2], u = n[s + 3], f = r[a + 0], d = r[a + 1], g = r[a + 2], y = r[a + 3];
    if (o === 0) {
      e[t + 0] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = u;
      return;
    }
    if (o === 1) {
      e[t + 0] = f, e[t + 1] = d, e[t + 2] = g, e[t + 3] = y;
      return;
    }
    if (u !== y || l !== f || c !== d || h !== g) {
      let m = 1 - o, p = l * f + c * d + h * g + u * y, b = p >= 0 ? 1 : -1, M = 1 - p * p;
      if (M > Number.EPSILON) {
        let C = Math.sqrt(M), A = Math.atan2(C, p * b);
        m = Math.sin(m * A) / C, o = Math.sin(o * A) / C;
      }
      let x = o * b;
      if (l = l * m + f * x, c = c * m + d * x, h = h * m + g * x, u = u * m + y * x, m === 1 - o) {
        let C = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= C, c *= C, h *= C, u *= C;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = u;
  }
  static multiplyQuaternionsFlat(e, t, n, s, r, a) {
    let o = n[s], l = n[s + 1], c = n[s + 2], h = n[s + 3], u = r[a], f = r[a + 1], d = r[a + 2], g = r[a + 3];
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
  set(e, t, n, s) {
    return this._x = e, this._y = t, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = true) {
    let n = e._x, s = e._y, r = e._z, a = e._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(s / 2), u = o(r / 2), f = l(n / 2), d = l(s / 2),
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
    let n = t / 2, s = Math.sin(n);
    return this._x = e.x * s, this._y = e.y * s, this._z = e.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    let t = e.elements, n = t[0], s = t[4], r = t[8], a = t[1], o = t[5], l = t[9], c = t[2], h = t[6], u = t[10], f = n + o + u;
    if (f > 0) {
      let d = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / d, this._x = (h - l) * d, this._y = (r - c) * d, this._z = (a - s) * d;
    } else if (n > o && n > u) {
      let d = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - l) / d, this._x = 0.25 * d, this._y = (s + a) / d, this._z = (r + c) / d;
    } else if (o > u) {
      let d = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - c) / d, this._x = (s + a) / d, this._y = 0.25 * d, this._z = (l + h) / d;
    } else {
      let d = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - s) / d, this._x = (r + c) / d, this._y = (l + h) / d, this._z = 0.25 * d;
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
    return 2 * Math.acos(Math.abs(Ye(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    let n = this.angleTo(e);
    if (n === 0) return this;
    let s = Math.min(1, t / n);
    return this.slerp(e, s), this;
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
    let n = e._x, s = e._y, r = e._z, a = e._w, o = t._x, l = t._y, c = t._z, h = t._w;
    return this._x = n * h + a * o + s * c - r * l, this._y = s * h + a * l + r * o - n * c, this._z = r * h + a * c + n * l - s * o, this._w = a * h - n * o - s * l - r * c,
 this._onChangeCallback(), this;
  }
  slerp(e, t) {
    if (t === 0) return this;
    if (t === 1) return this.copy(e);
    let n = this._x, s = this._y, r = this._z, a = this._w, o = a * e._w + n * e._x + s * e._y + r * e._z;
    if (o < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, o = -o) : this.copy(e), o >= 1) return this._w = a, this._x = n,
 this._y = s, this._z = r, this;
    let l = 1 - o * o;
    if (l <= Number.EPSILON) {
      let d = 1 - t;
      return this._w = d * a + t * this._w, this._x = d * n + t * this._x, this._y = d * s + t * this._y, this._z = d * r + t * this._z, this.normalize(),
 this;
    }
    let c = Math.sqrt(l), h = Math.atan2(c, o), u = Math.sin((1 - t) * h) / c, f = Math.sin(t * h) / c;
    return this._w = a * u + this._w * f, this._x = n * u + this._x * f, this._y = s * u + this._y * f, this._z = r * u + this._z * f, this._onChangeCallback(),
 this;
  }
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  random() {
    let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(s * Math.sin(e), s * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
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
}, R = class i2 {
  constructor(e = 0, t = 0, n = 0) {
    i2.prototype.isVector3 = true, this.x = e, this.y = t, this.z = n;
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
    return this.applyQuaternion(ph.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(ph.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    let t = this.x, n = this.y, s = this.z, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6] * s, this.y = r[1] * t + r[4] * n + r[7] * s, this.z = r[2] * t + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    let t = this.x, n = this.y, s = this.z, r = e.elements, a = 1 / (r[3] * t + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * t + r[4] * n + r[8] * s + r[12]) * a, this.y = (r[1] * t + r[5] * n + r[9] * s + r[13]) * a, this.z = (r[2] * t + r[6] * n + r[10] * s + r[14]) * a,
 this;
  }
  applyQuaternion(e) {
    let t = this.x, n = this.y, s = this.z, r = e.x, a = e.y, o = e.z, l = e.w, c = 2 * (a * s - o * n), h = 2 * (o * t - r * s), u = 2 * (r * n - a * t);
    return this.x = t + l * c + a * u - o * h, this.y = n + l * h + o * c - r * u, this.z = s + l * u + r * h - a * c, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    let t = this.x, n = this.y, s = this.z, r = e.elements;
    return this.x = r[0] * t + r[4] * n + r[8] * s, this.y = r[1] * t + r[5] * n + r[9] * s, this.z = r[2] * t + r[6] * n + r[10] * s, this.normalize();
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
    return this.x = Ye(this.x, e.x, t.x), this.y = Ye(this.y, e.y, t.y), this.z = Ye(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = Ye(this.x, e, t), this.y = Ye(this.y, e, t), this.z = Ye(this.z, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ye(n, e, t));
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
    let n = e.x, s = e.y, r = e.z, a = t.x, o = t.y, l = t.z;
    return this.x = s * l - r * o, this.y = r * a - n * l, this.z = n * o - s * a, this;
  }
  projectOnVector(e) {
    let t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    let n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  projectOnPlane(e) {
    return Pl.copy(this).projectOnVector(e), this.sub(Pl);
  }
  reflect(e) {
    return this.sub(Pl.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    let n = this.dot(e) / t;
    return Math.acos(Ye(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x, n = this.y - e.y, s = this.z - e.z;
    return t * t + n * n + s * s;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, n) {
    let s = Math.sin(t) * e;
    return this.x = s * Math.sin(n), this.y = Math.cos(t) * e, this.z = s * Math.cos(n), this;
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
    let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), s = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = s, this;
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
}, Pl = new R(), ph = new Kn(), Ge = class i3 {
  constructor(e, t, n, s, r, a, o, l, c) {
    i3.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, s, r, a, o, l, c);
  }
  set(e, t, n, s, r, a, o, l, c) {
    let h = this.elements;
    return h[0] = e, h[1] = s, h[2] = o, h[3] = t, h[4] = r, h[5] = l, h[6] = n, h[7] = a, h[8] = c, this;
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
    let n = e.elements, s = t.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], u = n[7], f = n[2], d = n[5], g = n[8],
 y = s[0], m = s[3], p = s[6], b = s[1], M = s[4], x = s[7], C = s[2], A = s[5], I = s[8];
    return r[0] = a * y + o * b + l * C, r[3] = a * m + o * M + l * A, r[6] = a * p + o * x + l * I, r[1] = c * y + h * b + u * C, r[4] = c * m + h * M + u * A,
 r[7] = c * p + h * x + u * I, r[2] = f * y + d * b + g * C, r[5] = f * m + d * M + g * A, r[8] = f * p + d * x + g * I, this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8];
    return t * a * h - t * o * c - n * r * h + n * o * l + s * r * c - s * a * l;
  }
  invert() {
    let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8], u = h * a - o * c, f = o * l - h * r,
 d = c * r - a * l, g = t * u + n * f + s * d;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let y = 1 / g;
    return e[0] = u * y, e[1] = (s * c - h * n) * y, e[2] = (o * n - s * a) * y, e[3] = f * y, e[4] = (h * t - s * l) * y, e[5] = (s * r - o * t) * y,
 e[6] = d * y, e[7] = (n * l - c * t) * y, e[8] = (a * t - n * r) * y, this;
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
  setUvTransform(e, t, n, s, r, a, o) {
    let l = Math.cos(r), c = Math.sin(r);
    return this.set(n * l, n * c, -n * (l * a + c * o) + a + e, -s * c, s * l, -s * (-c * a + l * o) + o + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return this.premultiply(Dl.makeScale(e, t)), this;
  }
  rotate(e) {
    return this.premultiply(Dl.makeRotation(-e)), this;
  }
  translate(e, t) {
    return this.premultiply(Dl.makeTranslation(e, t)), this;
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
    for (let s = 0; s < 9; s++) if (t[s] !== n[s]) return false;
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
}, Dl = new Ge();
function Dc(i31) {
  for (let e = i31.length - 1; e >= 0; --e) if (i31[e] >= 65535) return true;
  return false;
}
function er(i31) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i31);
}
function Ru() {
  let i31 = er("canvas");
  return i31.style.display = "block", i31;
}
var mh = {};
function cs(i31) {
  i31 in mh || (mh[i31] = true, console.warn(i31));
}
function wu(i31, e, t) {
  return new Promise(function(n, s) {
    function r() {
      switch (i31.clientWaitSync(e, i31.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i31.WAIT_FAILED:
          s();
          break;
        case i31.TIMEOUT_EXPIRED:
          setTimeout(r, t);
          break;
        default:
          n();
      }
    }
    setTimeout(r, t);
  });
}
var gh = new Ge().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), yh = new Ge().set(3.2409699,
 -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function Xf() {
  let i31 = { enabled: true, workingColorSpace: Ci, spaces: {}, convert: function(s, r, a) {
    return this.enabled === false || r === a || !r || !a || (this.spaces[r].transfer === et && (s.r = Xn(s.r), s.g = Xn(s.g), s.b = Xn(s.b)),
 this.spaces[r].primaries !== this.spaces[a].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === et && (s.r = os(s.r),
 s.g = os(s.g), s.b = os(s.b))), s;
  }, workingToColorSpace: function(s, r) {
    return this.convert(s, this.workingColorSpace, r);
  }, colorSpaceToWorking: function(s, r) {
    return this.convert(s, r, this.workingColorSpace);
  }, getPrimaries: function(s) {
    return this.spaces[s].primaries;
  }, getTransfer: function(s) {
    return s === Jn ? Qs : this.spaces[s].transfer;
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
    return cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i31.workingToColorSpace(s, r);
  }, toWorkingColorSpace: function(s, r) {
    return cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i31.colorSpaceToWorking(s, r);
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i31.define({ [Ci]: { primaries: e, whitePoint: n, transfer: Qs, toXYZ: gh, fromXYZ: yh, luminanceCoefficients: t, workingColorSpaceConfig: {
 unpackColorSpace: Nt }, outputColorSpaceConfig: { drawingBufferColorSpace: Nt } }, [Nt]: { primaries: e, whitePoint: n, transfer: et, toXYZ: gh,
 fromXYZ: yh, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: Nt } } }), i31;
}
var $e = Xf();
function Xn(i31) {
  return i31 < 0.04045 ? i31 * 0.0773993808 : Math.pow(i31 * 0.9478672986 + 0.0521327014, 2.4);
}
function os(i31) {
  return i31 < 31308e-7 ? i31 * 12.92 : 1.055 * Math.pow(i31, 0.41666) - 0.055;
}
var Wi, La = class {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let n;
    if (e instanceof HTMLCanvasElement) n = e;
    else {
      Wi === void 0 && (Wi = er("canvas")), Wi.width = e.width, Wi.height = e.height;
      let s = Wi.getContext("2d");
      e instanceof ImageData ? s.putImageData(e, 0, 0) : s.drawImage(e, 0, 0, e.width, e.height), n = Wi;
    }
    return n.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {

      let t = er("canvas");
      t.width = e.width, t.height = e.height;
      let n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      let s = n.getImageData(0, 0, e.width, e.height), r = s.data;
      for (let a = 0; a < r.length; a++) r[a] = Xn(r[a] / 255) * 255;
      return n.putImageData(s, 0, 0), t;
    } else if (e.data) {
      let t = e.data.slice(0);
      for (let n = 0; n < t.length; n++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(Xn(t[n] / 255) * 255) : t[n] = Xn(t[n]);
      return { data: t, width: e.width, height: e.height };
    } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}, Yf = 0, hs = class {
  constructor(e = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: Yf++ }), this.uuid = Wn(), this.data = e, this.dataReady = true, this.version = 0;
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
    let n = { uuid: this.uuid, url: "" }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let a = 0, o = s.length; a < o; a++) s[a].isDataTexture ? r.push(Ll(s[a].image)) : r.push(Ll(s[a]));
      } else r = Ll(s);
      n.url = r;
    }
    return t || (e.images[this.uuid] = n), n;
  }
};
function Ll(i31) {
  return typeof HTMLImageElement < "u" && i31 instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i31 instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i31 instanceof ImageBitmap ? La.getDataURL(i31) : i31.data ? {
 data: Array.from(i31.data), width: i31.width, height: i31.height, type: i31.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."),
 {});
}
var qf = 0, Nl = new R(), Wt = class i4 extends Zn {
  constructor(e = i4.DEFAULT_IMAGE, t = i4.DEFAULT_MAPPING, n = ri, s = ri, r = vn, a = fi, o = fn, l = Tn, c = i4.DEFAULT_ANISOTROPY, h = Jn) {

    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: qf++ }), this.uuid = Wn(), this.name = "", this.source = new hs(e),
 this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = c,
 this.format = o, this.internalFormat = null, this.type = l, this.offset = new j(0, 0), this.repeat = new j(1, 1), this.center = new j(0, 0),
 this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Ge(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true,
 this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null,
 this.isRenderTargetTexture = false, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0;
  }
  get width() {
    return this.source.getSize(Nl).x;
  }
  get height() {
    return this.source.getSize(Nl).y;
  }
  get depth() {
    return this.source.getSize(Nl).z;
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
      let s = this[t];
      if (s === void 0) {
        console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      s && n && s.isVector2 && n.isVector2 || s && n && s.isVector3 && n.isVector3 || s && n && s.isMatrix3 && n.isMatrix3 ? s.copy(n) : this[t] = n;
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
    if (this.mapping !== Sc) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case Ai:
        e.x = e.x - Math.floor(e.x);
        break;
      case ri:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case wa:
        Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
        break;
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case Ai:
        e.y = e.y - Math.floor(e.y);
        break;
      case ri:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case wa:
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
Wt.DEFAULT_IMAGE = null;
Wt.DEFAULT_MAPPING = Sc;
Wt.DEFAULT_ANISOTROPY = 1;
var rt = class i5 {
  constructor(e = 0, t = 0, n = 0, s = 1) {
    i5.prototype.isVector4 = true, this.x = e, this.y = t, this.z = n, this.w = s;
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
  set(e, t, n, s) {
    return this.x = e, this.y = t, this.z = n, this.w = s, this;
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
    let t = this.x, n = this.y, s = this.z, r = this.w, a = e.elements;
    return this.x = a[0] * t + a[4] * n + a[8] * s + a[12] * r, this.y = a[1] * t + a[5] * n + a[9] * s + a[13] * r, this.z = a[2] * t + a[6] * n + a[10] * s + a[14] * r,
 this.w = a[3] * t + a[7] * n + a[11] * s + a[15] * r, this;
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
    let t, n, s, r, l = e.elements, c = l[0], h = l[4], u = l[8], f = l[1], d = l[5], g = l[9], y = l[2], m = l[6], p = l[10];
    if (Math.abs(h - f) < 0.01 && Math.abs(u - y) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + f) < 0.1 && Math.abs(u + y) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + d + p - 3) < 0.1) return this.set(1, 0, 0,
 0), this;
      t = Math.PI;
      let M = (c + 1) / 2, x = (d + 1) / 2, C = (p + 1) / 2, A = (h + f) / 4, I = (u + y) / 4, D = (g + m) / 4;
      return M > x && M > C ? M < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(M), s = A / n, r = I / n) : x > C ? x < 0.01 ? (n = 0.707106781,
 s = 0, r = 0.707106781) : (s = Math.sqrt(x), n = A / s, r = D / s) : C < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(C),
 n = I / r, s = D / r), this.set(n, s, r, t), this;
    }
    let b = Math.sqrt((m - g) * (m - g) + (u - y) * (u - y) + (f - h) * (f - h));
    return Math.abs(b) < 1e-3 && (b = 1), this.x = (m - g) / b, this.y = (u - y) / b, this.z = (f - h) / b, this.w = Math.acos((c + d + p - 1) / 2),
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
    return this.x = Ye(this.x, e.x, t.x), this.y = Ye(this.y, e.y, t.y), this.z = Ye(this.z, e.z, t.z), this.w = Ye(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = Ye(this.x, e, t), this.y = Ye(this.y, e, t), this.z = Ye(this.z, e, t), this.w = Ye(this.w, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ye(n, e, t));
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
}, Na = class extends Zn {
  constructor(e = 1, t = 1, n = {}) {
    super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: vn, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true,
 resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false }, n), this.isRenderTarget = true, this.width = e,
 this.height = t, this.depth = n.depth, this.scissor = new rt(0, 0, e, t), this.scissorTest = false, this.viewport = new rt(0, 0, e, t);
    let s = { width: e, height: t, depth: n.depth }, r = new Wt(s);
    this.textures = [];
    let a = n.count;
    for (let o = 0; o < a; o++) this.textures[o] = r.clone(), this.textures[o].isRenderTargetTexture = true, this.textures[o].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer,
 this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples,
 this.multiview = n.multiview;
  }
  _setTextureOptions(e = {}) {
    let t = { minFilter: vn, generateMipmaps: false, flipY: false, internalFormat: null };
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
      for (let s = 0, r = this.textures.length; s < r; s++) this.textures[s].image.width = e, this.textures[s].image.height = t, this.textures[s].image.depth = n,
 this.textures[s].isArrayTexture = this.textures[s].image.depth > 1;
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
      let s = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new hs(s);
    }
    return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer,
 e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, zt = class extends Na {
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = true;
  }
}, tr = class extends Wt {
  constructor(e = null, t = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = qt, this.minFilter = qt,
 this.wrapR = ri, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
};
var Ua = class extends Wt {
  constructor(e = null, t = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = qt, this.minFilter = qt,
 this.wrapR = ri, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var In = class {
  constructor(e = new R(1 / 0, 1 / 0, 1 / 0), t = new R(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(mn.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(mn.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    let n = mn.copy(t).multiplyScalar(0.5);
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
 mn) : mn.fromBufferAttribute(r, a), mn.applyMatrix4(e.matrixWorld), this.expandByPoint(mn);
      else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), qr.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(),
 qr.copy(n.boundingBox)), qr.applyMatrix4(e.matrixWorld), this.union(qr);
    }
    let s = e.children;
    for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], t);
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
    return this.clampPoint(e.center, mn), mn.distanceToSquared(e.center) <= e.radius * e.radius;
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
    this.getCenter(Os), Zr.subVectors(this.max, Os), Xi.subVectors(e.a, Os), Yi.subVectors(e.b, Os), qi.subVectors(e.c, Os), jn.subVectors(Yi,
 Xi), ei.subVectors(qi, Yi), vi.subVectors(Xi, qi);
    let t = [0, -jn.z, jn.y, 0, -ei.z, ei.y, 0, -vi.z, vi.y, jn.z, 0, -jn.x, ei.z, 0, -ei.x, vi.z, 0, -vi.x, -jn.y, jn.x, 0, -ei.y, ei.x, 0,
 -vi.y, vi.x, 0];
    return !Ul(t, Xi, Yi, qi, Zr) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Ul(t, Xi, Yi, qi, Zr)) ? false : (Kr.crossVectors(jn, ei), t = [Kr.x,
 Kr.y, Kr.z], Ul(t, Xi, Yi, qi, Zr));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, mn).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(mn).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (kn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), kn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
 kn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), kn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), kn[4].set(this.max.x,
 this.min.y, this.min.z).applyMatrix4(e), kn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), kn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
 kn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(kn), this);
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
}, kn = [new R(), new R(), new R(), new R(), new R(), new R(), new R(), new R()], mn = new R(), qr = new In(), Xi = new R(), Yi = new R(), qi = new R(),
 jn = new R(), ei = new R(), vi = new R(), Os = new R(), Zr = new R(), Kr = new R(), _i = new R();
function Ul(i31, e, t, n, s) {
  for (let r = 0, a = i31.length - 3; r <= a; r += 3) {
    _i.fromArray(i31, r);
    let o = s.x * Math.abs(_i.x) + s.y * Math.abs(_i.y) + s.z * Math.abs(_i.z), l = e.dot(_i), c = t.dot(_i), h = n.dot(_i);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o) return false;
  }
  return true;
}
var Zf = new In(), Bs = new R(), Fl = new R(), Pn = class {
  constructor(e = new R(), t = -1) {
    this.isSphere = true, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    let n = this.center;
    t !== void 0 ? n.copy(t) : Zf.setFromPoints(e).getCenter(n);
    let s = 0;
    for (let r = 0, a = e.length; r < a; r++) s = Math.max(s, n.distanceToSquared(e[r]));
    return this.radius = Math.sqrt(s), this;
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
    Bs.subVectors(e, this.center);
    let t = Bs.lengthSq();
    if (t > this.radius * this.radius) {
      let n = Math.sqrt(t), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(Bs, s / n), this.radius += s;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius,
 e.radius) : (Fl.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Bs.copy(e.center).add(Fl)), this.expandByPoint(Bs.copy(e.center).sub(Fl))),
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
}, zn = new R(), Ol = new R(), $r = new R(), ti = new R(), Bl = new R(), Jr = new R(), kl = new R(), us = class {
  constructor(e = new R(), t = new R(0, 0, -1)) {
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
    return this.origin.copy(this.at(e, zn)), this;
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
    let t = zn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (zn.copy(this.origin).addScaledVector(this.direction, t), zn.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, n, s) {
    Ol.copy(e).add(t).multiplyScalar(0.5), $r.copy(t).sub(e).normalize(), ti.copy(this.origin).sub(Ol);
    let r = e.distanceTo(t) * 0.5, a = -this.direction.dot($r), o = ti.dot(this.direction), l = -ti.dot($r), c = ti.lengthSq(), h = Math.abs(1 - a * a),
 u, f, d, g;
    if (h > 0) if (u = a * l - o, f = a * o - l, g = r * h, u >= 0) if (f >= -g) if (f <= g) {
      let y = 1 / h;
      u *= y, f *= y, d = u * (u + a * f + 2 * o) + f * (a * u + f + 2 * l) + c;
    } else f = r, u = Math.max(0, -(a * f + o)), d = -u * u + f * (f + 2 * l) + c;
    else f = -r, u = Math.max(0, -(a * f + o)), d = -u * u + f * (f + 2 * l) + c;
    else f <= -g ? (u = Math.max(0, -(-a * r + o)), f = u > 0 ? -r : Math.min(Math.max(-r, -l), r), d = -u * u + f * (f + 2 * l) + c) : f <= g ? (u = 0,
 f = Math.min(Math.max(-r, -l), r), d = f * (f + 2 * l) + c) : (u = Math.max(0, -(a * r + o)), f = u > 0 ? r : Math.min(Math.max(-r, -l), r),
 d = -u * u + f * (f + 2 * l) + c);
    else f = a > 0 ? -r : r, u = Math.max(0, -(a * f + o)), d = -u * u + f * (f + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(Ol).addScaledVector($r, f), d;
  }
  intersectSphere(e, t) {
    zn.subVectors(e.center, this.origin);
    let n = zn.dot(this.direction), s = zn.dot(zn) - n * n, r = e.radius * e.radius;
    if (s > r) return null;
    let a = Math.sqrt(r - s), o = n - a, l = n + a;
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
    let n, s, r, a, o, l, c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, f = this.origin;
    return c >= 0 ? (n = (e.min.x - f.x) * c, s = (e.max.x - f.x) * c) : (n = (e.max.x - f.x) * c, s = (e.min.x - f.x) * c), h >= 0 ? (r = (e.min.y - f.y) * h,
 a = (e.max.y - f.y) * h) : (r = (e.max.y - f.y) * h, a = (e.min.y - f.y) * h), n > a || r > s || ((r > n || isNaN(n)) && (n = r), (a < s || isNaN(s)) && (s = a),
 u >= 0 ? (o = (e.min.z - f.z) * u, l = (e.max.z - f.z) * u) : (o = (e.max.z - f.z) * u, l = (e.min.z - f.z) * u), n > l || o > s) || ((o > n || n !== n) && (n = o),
 (l < s || s !== s) && (s = l), s < 0) ? null : this.at(n >= 0 ? n : s, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, zn) !== null;
  }
  intersectTriangle(e, t, n, s, r) {
    Bl.subVectors(t, e), Jr.subVectors(n, e), kl.crossVectors(Bl, Jr);
    let a = this.direction.dot(kl), o;
    if (a > 0) {
      if (s) return null;
      o = 1;
    } else if (a < 0) o = -1, a = -a;
    else return null;
    ti.subVectors(this.origin, e);
    let l = o * this.direction.dot(Jr.crossVectors(ti, Jr));
    if (l < 0) return null;
    let c = o * this.direction.dot(Bl.cross(ti));
    if (c < 0 || l + c > a) return null;
    let h = -o * ti.dot(kl);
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
}, tt = class i6 {
  constructor(e, t, n, s, r, a, o, l, c, h, u, f, d, g, y, m) {
    i6.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, s, r,
 a, o, l, c, h, u, f, d, g, y, m);
  }
  set(e, t, n, s, r, a, o, l, c, h, u, f, d, g, y, m) {
    let p = this.elements;
    return p[0] = e, p[4] = t, p[8] = n, p[12] = s, p[1] = r, p[5] = a, p[9] = o, p[13] = l, p[2] = c, p[6] = h, p[10] = u, p[14] = f, p[3] = d,
 p[7] = g, p[11] = y, p[15] = m, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new i6().fromArray(this.elements);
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
    let t = this.elements, n = e.elements, s = 1 / Zi.setFromMatrixColumn(e, 0).length(), r = 1 / Zi.setFromMatrixColumn(e, 1).length(), a = 1 / Zi.setFromMatrixColumn(e,
 2).length();
    return t[0] = n[0] * s, t[1] = n[1] * s, t[2] = n[2] * s, t[3] = 0, t[4] = n[4] * r, t[5] = n[5] * r, t[6] = n[6] * r, t[7] = 0, t[8] = n[8] * a,
 t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    let t = this.elements, n = e.x, s = e.y, r = e.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), u = Math.sin(r);
    if (e.order === "XYZ") {
      let f = a * h, d = a * u, g = o * h, y = o * u;
      t[0] = l * h, t[4] = -l * u, t[8] = c, t[1] = d + g * c, t[5] = f - y * c, t[9] = -o * l, t[2] = y - f * c, t[6] = g + d * c, t[10] = a * l;
    } else if (e.order === "YXZ") {
      let f = l * h, d = l * u, g = c * h, y = c * u;
      t[0] = f + y * o, t[4] = g * o - d, t[8] = a * c, t[1] = a * u, t[5] = a * h, t[9] = -o, t[2] = d * o - g, t[6] = y + f * o, t[10] = a * l;
    } else if (e.order === "ZXY") {
      let f = l * h, d = l * u, g = c * h, y = c * u;
      t[0] = f - y * o, t[4] = -a * u, t[8] = g + d * o, t[1] = d + g * o, t[5] = a * h, t[9] = y - f * o, t[2] = -a * c, t[6] = o, t[10] = a * l;
    } else if (e.order === "ZYX") {
      let f = a * h, d = a * u, g = o * h, y = o * u;
      t[0] = l * h, t[4] = g * c - d, t[8] = f * c + y, t[1] = l * u, t[5] = y * c + f, t[9] = d * c - g, t[2] = -c, t[6] = o * l, t[10] = a * l;
    } else if (e.order === "YZX") {
      let f = a * l, d = a * c, g = o * l, y = o * c;
      t[0] = l * h, t[4] = y - f * u, t[8] = g * u + d, t[1] = u, t[5] = a * h, t[9] = -o * h, t[2] = -c * h, t[6] = d * u + g, t[10] = f - y * u;
    } else if (e.order === "XZY") {
      let f = a * l, d = a * c, g = o * l, y = o * c;
      t[0] = l * h, t[4] = -u, t[8] = c * h, t[1] = f * u + y, t[5] = a * h, t[9] = d * u - g, t[2] = g * u - d, t[6] = o * h, t[10] = y * u + f;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(Kf, e, $f);
  }
  lookAt(e, t, n) {
    let s = this.elements;
    return jt.subVectors(e, t), jt.lengthSq() === 0 && (jt.z = 1), jt.normalize(), ni.crossVectors(n, jt), ni.lengthSq() === 0 && (Math.abs(n.z) === 1 ? jt.x += 1e-4 : jt.z += 1e-4,
 jt.normalize(), ni.crossVectors(n, jt)), ni.normalize(), Qr.crossVectors(jt, ni), s[0] = ni.x, s[4] = Qr.x, s[8] = jt.x, s[1] = ni.y, s[5] = Qr.y,
 s[9] = jt.y, s[2] = ni.z, s[6] = Qr.z, s[10] = jt.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let n = e.elements, s = t.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], u = n[5], f = n[9], d = n[13],
 g = n[2], y = n[6], m = n[10], p = n[14], b = n[3], M = n[7], x = n[11], C = n[15], A = s[0], I = s[4], D = s[8], S = s[12], _ = s[1], P = s[5],
 F = s[9], k = s[13], H = s[2], Y = s[6], W = s[10], ie = s[14], V = s[3], de = s[7], ve = s[11], Se = s[15];
    return r[0] = a * A + o * _ + l * H + c * V, r[4] = a * I + o * P + l * Y + c * de, r[8] = a * D + o * F + l * W + c * ve, r[12] = a * S + o * k + l * ie + c * Se,
 r[1] = h * A + u * _ + f * H + d * V, r[5] = h * I + u * P + f * Y + d * de, r[9] = h * D + u * F + f * W + d * ve, r[13] = h * S + u * k + f * ie + d * Se,
 r[2] = g * A + y * _ + m * H + p * V, r[6] = g * I + y * P + m * Y + p * de, r[10] = g * D + y * F + m * W + p * ve, r[14] = g * S + y * k + m * ie + p * Se,
 r[3] = b * A + M * _ + x * H + C * V, r[7] = b * I + M * P + x * Y + C * de, r[11] = b * D + M * F + x * W + C * ve, r[15] = b * S + M * k + x * ie + C * Se,
 this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e,
 t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], n = e[4], s = e[8], r = e[12], a = e[1], o = e[5], l = e[9], c = e[13], h = e[2], u = e[6], f = e[10], d = e[14],
 g = e[3], y = e[7], m = e[11], p = e[15];
    return g * (+r * l * u - s * c * u - r * o * f + n * c * f + s * o * d - n * l * d) + y * (+t * l * d - t * c * f + r * a * f - s * a * d + s * c * h - r * l * h) + m * (+t * c * u - t * o * d - r * a * u + n * a * d + r * o * h - n * c * h) + p * (-s * o * h - t * l * u + t * o * f + s * a * u - n * a * f + n * l * h);
  }
  transpose() {
    let e = this.elements, t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t,
 t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, n) {
    let s = this.elements;
    return e.isVector3 ? (s[12] = e.x, s[13] = e.y, s[14] = e.z) : (s[12] = e, s[13] = t, s[14] = n), this;
  }
  invert() {
    let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8], u = e[9], f = e[10], d = e[11],
 g = e[12], y = e[13], m = e[14], p = e[15], b = u * m * c - y * f * c + y * l * d - o * m * d - u * l * p + o * f * p, M = g * f * c - h * m * c - g * l * d + a * m * d + h * l * p - a * f * p,
 x = h * y * c - g * u * c + g * o * d - a * y * d - h * o * p + a * u * p, C = g * u * l - h * y * l - g * o * f + a * y * f + h * o * m - a * u * m,
 A = t * b + n * M + s * x + r * C;
    if (A === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let I = 1 / A;
    return e[0] = b * I, e[1] = (y * f * r - u * m * r - y * s * d + n * m * d + u * s * p - n * f * p) * I, e[2] = (o * m * r - y * l * r + y * s * c - n * m * c - o * s * p + n * l * p) * I,
 e[3] = (u * l * r - o * f * r - u * s * c + n * f * c + o * s * d - n * l * d) * I, e[4] = M * I, e[5] = (h * m * r - g * f * r + g * s * d - t * m * d - h * s * p + t * f * p) * I,
 e[6] = (g * l * r - a * m * r - g * s * c + t * m * c + a * s * p - t * l * p) * I, e[7] = (a * f * r - h * l * r + h * s * c - t * f * c - a * s * d + t * l * d) * I,
 e[8] = x * I, e[9] = (g * u * r - h * y * r - g * n * d + t * y * d + h * n * p - t * u * p) * I, e[10] = (a * y * r - g * o * r + g * n * c - t * y * c - a * n * p + t * o * p) * I,
 e[11] = (h * o * r - a * u * r - h * n * c + t * u * c + a * n * d - t * o * d) * I, e[12] = C * I, e[13] = (h * y * s - g * u * s + g * n * f - t * y * f - h * n * m + t * u * m) * I,
 e[14] = (g * o * s - a * y * s - g * n * l + t * y * l + a * n * m - t * o * m) * I, e[15] = (a * u * s - h * o * s + h * n * l - t * u * l - a * n * f + t * o * f) * I,
 this;
  }
  scale(e) {
    let t = this.elements, n = e.x, s = e.y, r = e.z;
    return t[0] *= n, t[4] *= s, t[8] *= r, t[1] *= n, t[5] *= s, t[9] *= r, t[2] *= n, t[6] *= s, t[10] *= r, t[3] *= n, t[7] *= s, t[11] *= r,
 this;
  }
  getMaxScaleOnAxis() {
    let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, s));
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
    let n = Math.cos(t), s = Math.sin(t), r = 1 - n, a = e.x, o = e.y, l = e.z, c = r * a, h = r * o;
    return this.set(c * a + n, c * o - s * l, c * l + s * o, 0, c * o + s * l, h * o + n, h * l - s * a, 0, c * l - s * o, h * l + s * a, r * l * l + n,
 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, n) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, n, s, r, a) {
    return this.set(1, n, r, 0, e, 1, a, 0, t, s, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, n) {
    let s = this.elements, r = t._x, a = t._y, o = t._z, l = t._w, c = r + r, h = a + a, u = o + o, f = r * c, d = r * h, g = r * u, y = a * h,
 m = a * u, p = o * u, b = l * c, M = l * h, x = l * u, C = n.x, A = n.y, I = n.z;
    return s[0] = (1 - (y + p)) * C, s[1] = (d + x) * C, s[2] = (g - M) * C, s[3] = 0, s[4] = (d - x) * A, s[5] = (1 - (f + p)) * A, s[6] = (m + b) * A,
 s[7] = 0, s[8] = (g + M) * I, s[9] = (m - b) * I, s[10] = (1 - (f + y)) * I, s[11] = 0, s[12] = e.x, s[13] = e.y, s[14] = e.z, s[15] = 1, this;
  }
  decompose(e, t, n) {
    let s = this.elements, r = Zi.set(s[0], s[1], s[2]).length(), a = Zi.set(s[4], s[5], s[6]).length(), o = Zi.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), e.x = s[12], e.y = s[13], e.z = s[14], gn.copy(this);
    let c = 1 / r, h = 1 / a, u = 1 / o;
    return gn.elements[0] *= c, gn.elements[1] *= c, gn.elements[2] *= c, gn.elements[4] *= h, gn.elements[5] *= h, gn.elements[6] *= h, gn.elements[8] *= u,
 gn.elements[9] *= u, gn.elements[10] *= u, t.setFromRotationMatrix(gn), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(e, t, n, s, r, a, o = xn, l = false) {
    let c = this.elements, h = 2 * r / (t - e), u = 2 * r / (n - s), f = (t + e) / (t - e), d = (n + s) / (n - s), g, y;
    if (l) g = r / (a - r), y = a * r / (a - r);
    else if (o === xn) g = -(a + r) / (a - r), y = -2 * a * r / (a - r);
    else if (o === js) g = -a / (a - r), y = -a * r / (a - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return c[0] = h, c[4] = 0, c[8] = f, c[12] = 0, c[1] = 0, c[5] = u, c[9] = d, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = g, c[14] = y, c[3] = 0,
 c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(e, t, n, s, r, a, o = xn, l = false) {
    let c = this.elements, h = 2 / (t - e), u = 2 / (n - s), f = -(t + e) / (t - e), d = -(n + s) / (n - s), g, y;
    if (l) g = 1 / (a - r), y = a / (a - r);
    else if (o === xn) g = -2 / (a - r), y = -(a + r) / (a - r);
    else if (o === js) g = -1 / (a - r), y = -r / (a - r);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return c[0] = h, c[4] = 0, c[8] = 0, c[12] = f, c[1] = 0, c[5] = u, c[9] = 0, c[13] = d, c[2] = 0, c[6] = 0, c[10] = g, c[14] = y, c[3] = 0,
 c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  equals(e) {
    let t = this.elements, n = e.elements;
    for (let s = 0; s < 16; s++) if (t[s] !== n[s]) return false;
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
}, Zi = new R(), gn = new tt(), Kf = new R(0, 0, 0), $f = new R(1, 1, 1), ni = new R(), Qr = new R(), jt = new R(), xh = new tt(), vh = new Kn(),
 cn = class i7 {
  constructor(e = 0, t = 0, n = 0, s = i7.DEFAULT_ORDER) {
    this.isEuler = true, this._x = e, this._y = t, this._z = n, this._order = s;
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
  set(e, t, n, s = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, n = true) {
    let s = e.elements, r = s[0], a = s[4], o = s[8], l = s[1], c = s[5], h = s[9], u = s[2], f = s[6], d = s[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(Ye(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, d), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(f,
 c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Ye(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, d), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u,
 r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Ye(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-u, d), this._z = Math.atan2(-a, c)) : (this._y = 0,
 this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Ye(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(f, d), this._z = Math.atan2(l, r)) : (this._x = 0,
 this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(Ye(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0,
 this._y = Math.atan2(o, d));
        break;
      case "XZY":
        this._z = Math.asin(-Ye(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(f, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h,
 d), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, n) {
    return xh.makeRotationFromQuaternion(e), this.setFromRotationMatrix(xh, t, n);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return vh.setFromEuler(this), this.setFromQuaternion(vh, e);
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
cn.DEFAULT_ORDER = "XYZ";
var nr = class {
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
}, Jf = 0, _h = new R(), Ki = new Kn(), Gn = new tt(), jr = new R(), ks = new R(), Qf = new R(), jf = new Kn(), Mh = new R(1, 0, 0), Sh = new R(0,
 1, 0), bh = new R(0, 0, 1), Th = { type: "added" }, ed = { type: "removed" }, $i = { type: "childadded", child: null }, zl = { type: "childremoved",
 child: null }, pt = class i8 extends Zn {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: Jf++ }), this.uuid = Wn(), this.name = "", this.type = "Object3D",
 this.parent = null, this.children = [], this.up = i8.DEFAULT_UP.clone();
    let e = new R(), t = new cn(), n = new Kn(), s = new R(1, 1, 1);
    function r() {
      n.setFromEuler(t, false);
    }
    function a() {
      t.setFromQuaternion(n, void 0, false);
    }
    t._onChange(r), n._onChange(a), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: e }, rotation: {
 configurable: true, enumerable: true, value: t }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true,
 enumerable: true, value: s }, modelViewMatrix: { value: new tt() }, normalMatrix: { value: new Ge() } }), this.matrix = new tt(), this.matrixWorld = new tt(),
 this.matrixAutoUpdate = i8.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = i8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false,
 this.layers = new nr(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0,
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
    return Ki.setFromAxisAngle(e, t), this.quaternion.multiply(Ki), this;
  }
  rotateOnWorldAxis(e, t) {
    return Ki.setFromAxisAngle(e, t), this.quaternion.premultiply(Ki), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(Mh, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Sh, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(bh, e);
  }
  translateOnAxis(e, t) {
    return _h.copy(e).applyQuaternion(this.quaternion), this.position.add(_h.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(Mh, e);
  }
  translateY(e) {
    return this.translateOnAxis(Sh, e);
  }
  translateZ(e) {
    return this.translateOnAxis(bh, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(Gn.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, n) {
    e.isVector3 ? jr.copy(e) : jr.set(e, t, n);
    let s = this.parent;
    this.updateWorldMatrix(true, false), ks.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Gn.lookAt(ks, jr, this.up) : Gn.lookAt(jr,
 ks, this.up), this.quaternion.setFromRotationMatrix(Gn), s && (Gn.extractRotation(s.matrixWorld), Ki.setFromRotationMatrix(Gn), this.quaternion.premultiply(Ki.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(),
 e.parent = this, this.children.push(e), e.dispatchEvent(Th), $i.child = e, this.dispatchEvent($i), $i.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",
 e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    let t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(ed), zl.child = e, this.dispatchEvent(zl), zl.child = null),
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
    return this.updateWorldMatrix(true, false), Gn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false),
 Gn.multiply(e.parent.matrixWorld)), e.applyMatrix4(Gn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false,
 true), e.dispatchEvent(Th), $i.child = e, this.dispatchEvent($i), $i.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      let a = this.children[n].getObjectByProperty(e, t);
      if (a !== void 0) return a;
    }
  }
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    let s = this.children;
    for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(e, t, n);
    return n;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(ks, e, Qf), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(ks, jf, e), e;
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
    for (let n = 0, s = t.length; n < s; n++) t[n].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === false) return;
    e(this);
    let t = this.children;
    for (let n = 0, s = t.length; n < s; n++) t[n].traverseVisible(e);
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
    for (let n = 0, s = t.length; n < s; n++) t[n].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t) {
    let n = this.parent;
    if (e === true && n !== null && n.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
 this.matrix)), t === true) {
      let s = this.children;
      for (let r = 0, a = s.length; r < a; r++) s[r].updateWorldMatrix(false, true);
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string", n = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = {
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
 s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(e),
 s.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()),
 this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));
    function r(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(e).uuid)),
 this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (s.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(e.geometries, this.geometry);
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
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(e.skeletons,
 this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let o = [];
      for (let l = 0, c = this.material.length; l < c; l++) o.push(r(e.materials, this.material[l]));
      s.material = o;
    } else s.material = r(e.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        let l = this.animations[o];
        s.animations.push(r(e.animations, l));
      }
    }
    if (t) {
      let o = a(e.geometries), l = a(e.materials), c = a(e.textures), h = a(e.images), u = a(e.shapes), f = a(e.skeletons), d = a(e.animations),
 g = a(e.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h),
 u.length > 0 && (n.shapes = u), f.length > 0 && (n.skeletons = f), d.length > 0 && (n.animations = d), g.length > 0 && (n.nodes = g);
    }
    return n.object = s, n;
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
      let s = e.children[n];
      this.add(s.clone());
    }
    return this;
  }
};
pt.DEFAULT_UP = new R(0, 1, 0);
pt.DEFAULT_MATRIX_AUTO_UPDATE = true;
pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var yn = new R(), Vn = new R(), Gl = new R(), Hn = new R(), Ji = new R(), Qi = new R(), Eh = new R(), Vl = new R(), Hl = new R(), Wl = new R(),
 Xl = new rt(), Yl = new rt(), ql = new rt(), wn = class i9 {
  constructor(e = new R(), t = new R(), n = new R()) {
    this.a = e, this.b = t, this.c = n;
  }
  static getNormal(e, t, n, s) {
    s.subVectors(n, t), yn.subVectors(e, t), s.cross(yn);
    let r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  static getBarycoord(e, t, n, s, r) {
    yn.subVectors(s, t), Vn.subVectors(n, t), Gl.subVectors(e, t);
    let a = yn.dot(yn), o = yn.dot(Vn), l = yn.dot(Gl), c = Vn.dot(Vn), h = Vn.dot(Gl), u = a * c - o * o;
    if (u === 0) return r.set(0, 0, 0), null;
    let f = 1 / u, d = (c * l - o * h) * f, g = (a * h - o * l) * f;
    return r.set(1 - d - g, g, d);
  }
  static containsPoint(e, t, n, s) {
    return this.getBarycoord(e, t, n, s, Hn) === null ? false : Hn.x >= 0 && Hn.y >= 0 && Hn.x + Hn.y <= 1;
  }
  static getInterpolation(e, t, n, s, r, a, o, l) {
    return this.getBarycoord(e, t, n, s, Hn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0),
 l.addScaledVector(r, Hn.x), l.addScaledVector(a, Hn.y), l.addScaledVector(o, Hn.z), l);
  }
  static getInterpolatedAttribute(e, t, n, s, r, a) {
    return Xl.setScalar(0), Yl.setScalar(0), ql.setScalar(0), Xl.fromBufferAttribute(e, t), Yl.fromBufferAttribute(e, n), ql.fromBufferAttribute(e,
 s), a.setScalar(0), a.addScaledVector(Xl, r.x), a.addScaledVector(Yl, r.y), a.addScaledVector(ql, r.z), a;
  }
  static isFrontFacing(e, t, n, s) {
    return yn.subVectors(n, t), Vn.subVectors(e, t), yn.cross(Vn).dot(s) < 0;
  }
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  setFromPointsAndIndices(e, t, n, s) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[s]), this;
  }
  setFromAttributeAndIndices(e, t, n, s) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return yn.subVectors(this.c, this.b), Vn.subVectors(this.a, this.b), yn.cross(Vn).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return i9.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return i9.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, n, s, r) {
    return i9.getInterpolation(e, this.a, this.b, this.c, t, n, s, r);
  }
  containsPoint(e) {
    return i9.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return i9.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    let n = this.a, s = this.b, r = this.c, a, o;
    Ji.subVectors(s, n), Qi.subVectors(r, n), Vl.subVectors(e, n);
    let l = Ji.dot(Vl), c = Qi.dot(Vl);
    if (l <= 0 && c <= 0) return t.copy(n);
    Hl.subVectors(e, s);
    let h = Ji.dot(Hl), u = Qi.dot(Hl);
    if (h >= 0 && u <= h) return t.copy(s);
    let f = l * u - h * c;
    if (f <= 0 && l >= 0 && h <= 0) return a = l / (l - h), t.copy(n).addScaledVector(Ji, a);
    Wl.subVectors(e, r);
    let d = Ji.dot(Wl), g = Qi.dot(Wl);
    if (g >= 0 && d <= g) return t.copy(r);
    let y = d * c - l * g;
    if (y <= 0 && c >= 0 && g <= 0) return o = c / (c - g), t.copy(n).addScaledVector(Qi, o);
    let m = h * g - d * u;
    if (m <= 0 && u - h >= 0 && d - g >= 0) return Eh.subVectors(r, s), o = (u - h) / (u - h + (d - g)), t.copy(s).addScaledVector(Eh, o);
    let p = 1 / (m + y + f);
    return a = y * p, o = f * p, t.copy(n).addScaledVector(Ji, a).addScaledVector(Qi, o);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}, Iu = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244,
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
 ii = { h: 0, s: 0, l: 0 }, ea = { h: 0, s: 0, l: 0 };
function Zl(i31, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i31 + (e - i31) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i31 + (e - i31) * 6 * (2 / 3 - t) : i31;
}
var ce = class {
  constructor(e, t, n) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      let s = e;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else this.setRGB(e, t, n);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = Nt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, $e.colorSpaceToWorking(this,
 t), this;
  }
  setRGB(e, t, n, s = $e.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, $e.colorSpaceToWorking(this, s), this;
  }
  setHSL(e, t, n, s = $e.workingColorSpace) {
    if (e = Wf(e, 1), t = Ye(t, 0, 1), n = Ye(n, 0, 1), t === 0) this.r = this.g = this.b = n;
    else {
      let r = n <= 0.5 ? n * (1 + t) : n + t - n * t, a = 2 * n - r;
      this.r = Zl(a, r, e + 1 / 3), this.g = Zl(a, r, e), this.b = Zl(a, r, e - 1 / 3);
    }
    return $e.colorSpaceToWorking(this, s), this;
  }
  setStyle(e, t = Nt) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let r, a = s[1], o = s[2];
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
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      let r = s[1], a = r.length;
      if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, t);
      if (a === 6) return this.setHex(parseInt(r, 16), t);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = Nt) {
    let n = Iu[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : console.warn("THREE.Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = Xn(e.r), this.g = Xn(e.g), this.b = Xn(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = os(e.r), this.g = os(e.g), this.b = os(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Nt) {
    return $e.workingToColorSpace(kt.copy(this), e), Math.round(Ye(kt.r * 255, 0, 255)) * 65536 + Math.round(Ye(kt.g * 255, 0, 255)) * 256 + Math.round(Ye(kt.b * 255,
 0, 255));
  }
  getHexString(e = Nt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = $e.workingColorSpace) {
    $e.workingToColorSpace(kt.copy(this), t);
    let n = kt.r, s = kt.g, r = kt.b, a = Math.max(n, s, r), o = Math.min(n, s, r), l, c, h = (o + a) / 2;
    if (o === a) l = 0, c = 0;
    else {
      let u = a - o;
      switch (c = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
        case n:
          l = (s - r) / u + (s < r ? 6 : 0);
          break;
        case s:
          l = (r - n) / u + 2;
          break;
        case r:
          l = (n - s) / u + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = h, e;
  }
  getRGB(e, t = $e.workingColorSpace) {
    return $e.workingToColorSpace(kt.copy(this), t), e.r = kt.r, e.g = kt.g, e.b = kt.b, e;
  }
  getStyle(e = Nt) {
    $e.workingToColorSpace(kt.copy(this), e);
    let t = kt.r, n = kt.g, s = kt.b;
    return e !== Nt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(e, t, n) {
    return this.getHSL(ii), this.setHSL(ii.h + e, ii.s + t, ii.l + n);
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
    this.getHSL(ii), e.getHSL(ea);
    let n = Il(ii.h, ea.h, t), s = Il(ii.s, ea.s, t), r = Il(ii.l, ea.l, t);
    return this.setHSL(n, s, r), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    let t = this.r, n = this.g, s = this.b, r = e.elements;
    return this.r = r[0] * t + r[3] * n + r[6] * s, this.g = r[1] * t + r[4] * n + r[7] * s, this.b = r[2] * t + r[5] * n + r[8] * s, this;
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
}, kt = new ce();
ce.NAMES = Iu;
var td = 0, hn = class extends Zn {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: td++ }), this.uuid = Wn(), this.name = "", this.type = "Material",
 this.blending = qn, this.side = Yn, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Ca,
 this.blendDst = Ra, this.blendEquation = ai, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new ce(0,
 0, 0), this.blendAlpha = 0, this.depthFunc = Ei, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = cc,
 this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = bi, this.stencilZFail = bi, this.stencilZPass = bi, this.stencilWrite = false,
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
      let s = this[t];
      if (s === void 0) {
        console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);
        continue;
      }
      s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[t] = n;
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
 this.blending !== qn && (n.blending = this.blending), this.side !== Yn && (n.side = this.side), this.vertexColors === true && (n.vertexColors = true),
 this.opacity < 1 && (n.opacity = this.opacity), this.transparent === true && (n.transparent = true), this.blendSrc !== Ca && (n.blendSrc = this.blendSrc),
 this.blendDst !== Ra && (n.blendDst = this.blendDst), this.blendEquation !== ai && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
 this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha),
 this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
 this.depthFunc !== Ei && (n.depthFunc = this.depthFunc), this.depthTest === false && (n.depthTest = this.depthTest), this.depthWrite === false && (n.depthWrite = this.depthWrite),
 this.colorWrite === false && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask),
 this.stencilFunc !== cc && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask),
 this.stencilFail !== bi && (n.stencilFail = this.stencilFail), this.stencilZFail !== bi && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== bi && (n.stencilZPass = this.stencilZPass),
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
        let l = r[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (t) {
      let r = s(e.textures), a = s(e.images);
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
      let s = t.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r) n[r] = t[r].clone();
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
}, at = class extends hn {
  constructor(e) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new ce(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new cn(),
 this.combine = go, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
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
var Ct = new R(), ta = new j(), nd = 0, Et = class {
  constructor(e, t, n = false) {
    if (Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: nd++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0,
 this.normalized = n, this.usage = Pa, this.updateRanges = [], this.gpuType = En, this.version = 0;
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
    for (let s = 0, r = this.itemSize; s < r; s++) this.array[e + s] = t.array[n + s];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) ta.fromBufferAttribute(this, t), ta.applyMatrix3(e), this.setXY(t, ta.x,
 ta.y);
    else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) Ct.fromBufferAttribute(this, t), Ct.applyMatrix3(e), this.setXYZ(t,
 Ct.x, Ct.y, Ct.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++) Ct.fromBufferAttribute(this, t), Ct.applyMatrix4(e), this.setXYZ(t, Ct.x, Ct.y, Ct.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++) Ct.fromBufferAttribute(this, t), Ct.applyNormalMatrix(e), this.setXYZ(t, Ct.x, Ct.y, Ct.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++) Ct.fromBufferAttribute(this, t), Ct.transformDirection(e), this.setXYZ(t, Ct.x, Ct.y, Ct.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = Rn(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = ct(n, this.array)), this.array[e * this.itemSize + t] = n, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = Rn(t, this.array)), t;
  }
  setX(e, t) {
    return this.normalized && (t = ct(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = Rn(t, this.array)), t;
  }
  setY(e, t) {
    return this.normalized && (t = ct(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = Rn(t, this.array)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = ct(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = Rn(t, this.array)), t;
  }
  setW(e, t) {
    return this.normalized && (t = ct(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = ct(t, this.array), n = ct(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n,
 this;
  }
  setXYZ(e, t, n, s) {
    return e *= this.itemSize, this.normalized && (t = ct(t, this.array), n = ct(n, this.array), s = ct(s, this.array)), this.array[e + 0] = t,
 this.array[e + 1] = n, this.array[e + 2] = s, this;
  }
  setXYZW(e, t, n, s, r) {
    return e *= this.itemSize, this.normalized && (t = ct(t, this.array), n = ct(n, this.array), s = ct(s, this.array), r = ct(r, this.array)),
 this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = s, this.array[e + 3] = r, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (e.name = this.name), this.usage !== Pa && (e.usage = this.usage), e;
  }
};
var ir = class extends Et {
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
};
var sr = class extends Et {
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
};
var Xe = class extends Et {
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}, id = 0, ln = new tt(), Kl = new pt(), ji = new R(), en = new In(), zs = new In(), Lt = new R(), mt = class i10 extends Zn {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: id++ }), this.uuid = Wn(), this.name = "", this.type = "BufferGeometry",
 this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [],
 this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (Dc(e) ? sr : ir)(e, 1) : this.index = e, this;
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
      let r = new Ge().getNormalMatrix(e);
      n.applyNormalMatrix(r), n.needsUpdate = true;
    }
    let s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(e), s.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(),
 this;
  }
  applyQuaternion(e) {
    return ln.makeRotationFromQuaternion(e), this.applyMatrix4(ln), this;
  }
  rotateX(e) {
    return ln.makeRotationX(e), this.applyMatrix4(ln), this;
  }
  rotateY(e) {
    return ln.makeRotationY(e), this.applyMatrix4(ln), this;
  }
  rotateZ(e) {
    return ln.makeRotationZ(e), this.applyMatrix4(ln), this;
  }
  translate(e, t, n) {
    return ln.makeTranslation(e, t, n), this.applyMatrix4(ln), this;
  }
  scale(e, t, n) {
    return ln.makeScale(e, t, n), this.applyMatrix4(ln), this;
  }
  lookAt(e) {
    return Kl.lookAt(e), Kl.updateMatrix(), this.applyMatrix4(Kl.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ji).negate(), this.translate(ji.x, ji.y, ji.z), this;
  }
  setFromPoints(e) {
    let t = this.getAttribute("position");
    if (t === void 0) {
      let n = [];
      for (let s = 0, r = e.length; s < r; s++) {
        let a = e[s];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new Xe(n, 3));
    } else {
      let n = Math.min(e.length, t.count);
      for (let s = 0; s < n; s++) {
        let r = e[s];
        t.setXYZ(s, r.x, r.y, r.z || 0);
      }
      e.length > t.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),
 t.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new In());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new R(-1 / 0,
 -1 / 0, -1 / 0), new R(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t) for (let n = 0, s = t.length; n < s; n++) {
        let r = t[n];
        en.setFromBufferAttribute(r), this.morphTargetsRelative ? (Lt.addVectors(this.boundingBox.min, en.min), this.boundingBox.expandByPoint(Lt),
 Lt.addVectors(this.boundingBox.max, en.max), this.boundingBox.expandByPoint(Lt)) : (this.boundingBox.expandByPoint(en.min), this.boundingBox.expandByPoint(en.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
 this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Pn());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new R(),
 1 / 0);
      return;
    }
    if (e) {
      let n = this.boundingSphere.center;
      if (en.setFromBufferAttribute(e), t) for (let r = 0, a = t.length; r < a; r++) {
        let o = t[r];
        zs.setFromBufferAttribute(o), this.morphTargetsRelative ? (Lt.addVectors(en.min, zs.min), en.expandByPoint(Lt), Lt.addVectors(en.max,
 zs.max), en.expandByPoint(Lt)) : (en.expandByPoint(zs.min), en.expandByPoint(zs.max));
      }
      en.getCenter(n);
      let s = 0;
      for (let r = 0, a = e.count; r < a; r++) Lt.fromBufferAttribute(e, r), s = Math.max(s, n.distanceToSquared(Lt));
      if (t) for (let r = 0, a = t.length; r < a; r++) {
        let o = t[r], l = this.morphTargetsRelative;
        for (let c = 0, h = o.count; c < h; c++) Lt.fromBufferAttribute(o, c), l && (ji.fromBufferAttribute(e, c), Lt.add(ji)), s = Math.max(s,
 n.distanceToSquared(Lt));
      }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
 this);
    }
  }
  computeTangents() {
    let e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    let n = t.position, s = t.normal, r = t.uv;
    this.hasAttribute("tangent") === false && this.setAttribute("tangent", new Et(new Float32Array(4 * n.count), 4));
    let a = this.getAttribute("tangent"), o = [], l = [];
    for (let D = 0; D < n.count; D++) o[D] = new R(), l[D] = new R();
    let c = new R(), h = new R(), u = new R(), f = new j(), d = new j(), g = new j(), y = new R(), m = new R();
    function p(D, S, _) {
      c.fromBufferAttribute(n, D), h.fromBufferAttribute(n, S), u.fromBufferAttribute(n, _), f.fromBufferAttribute(r, D), d.fromBufferAttribute(r,
 S), g.fromBufferAttribute(r, _), h.sub(c), u.sub(c), d.sub(f), g.sub(f);
      let P = 1 / (d.x * g.y - g.x * d.y);
      isFinite(P) && (y.copy(h).multiplyScalar(g.y).addScaledVector(u, -d.y).multiplyScalar(P), m.copy(u).multiplyScalar(d.x).addScaledVector(h,
 -g.x).multiplyScalar(P), o[D].add(y), o[S].add(y), o[_].add(y), l[D].add(m), l[S].add(m), l[_].add(m));
    }
    let b = this.groups;
    b.length === 0 && (b = [{ start: 0, count: e.count }]);
    for (let D = 0, S = b.length; D < S; ++D) {
      let _ = b[D], P = _.start, F = _.count;
      for (let k = P, H = P + F; k < H; k += 3) p(e.getX(k + 0), e.getX(k + 1), e.getX(k + 2));
    }
    let M = new R(), x = new R(), C = new R(), A = new R();
    function I(D) {
      C.fromBufferAttribute(s, D), A.copy(C);
      let S = o[D];
      M.copy(S), M.sub(C.multiplyScalar(C.dot(S))).normalize(), x.crossVectors(A, S);
      let P = x.dot(l[D]) < 0 ? -1 : 1;
      a.setXYZW(D, M.x, M.y, M.z, P);
    }
    for (let D = 0, S = b.length; D < S; ++D) {
      let _ = b[D], P = _.start, F = _.count;
      for (let k = P, H = P + F; k < H; k += 3) I(e.getX(k + 0)), I(e.getX(k + 1)), I(e.getX(k + 2));
    }
  }
  computeVertexNormals() {
    let e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0) n = new Et(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else for (let f = 0, d = n.count; f < d; f++) n.setXYZ(f, 0, 0, 0);
      let s = new R(), r = new R(), a = new R(), o = new R(), l = new R(), c = new R(), h = new R(), u = new R();
      if (e) for (let f = 0, d = e.count; f < d; f += 3) {
        let g = e.getX(f + 0), y = e.getX(f + 1), m = e.getX(f + 2);
        s.fromBufferAttribute(t, g), r.fromBufferAttribute(t, y), a.fromBufferAttribute(t, m), h.subVectors(a, r), u.subVectors(s, r), h.cross(u),
 o.fromBufferAttribute(n, g), l.fromBufferAttribute(n, y), c.fromBufferAttribute(n, m), o.add(h), l.add(h), c.add(h), n.setXYZ(g, o.x, o.y, o.z),
 n.setXYZ(y, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
      }
      else for (let f = 0, d = t.count; f < d; f += 3) s.fromBufferAttribute(t, f + 0), r.fromBufferAttribute(t, f + 1), a.fromBufferAttribute(t,
 f + 2), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), n.setXYZ(f + 0, h.x, h.y, h.z), n.setXYZ(f + 1, h.x, h.y, h.z), n.setXYZ(f + 2,
 h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++) Lt.fromBufferAttribute(e, t), Lt.normalize(), e.setXYZ(t, Lt.x, Lt.y, Lt.z);
  }
  toNonIndexed() {
    function e(o, l) {
      let c = o.array, h = o.itemSize, u = o.normalized, f = new c.constructor(l.length * h), d = 0, g = 0;
      for (let y = 0, m = l.length; y < m; y++) {
        o.isInterleavedBufferAttribute ? d = l[y] * o.data.stride + o.offset : d = l[y] * h;
        for (let p = 0; p < h; p++) f[g++] = c[d++];
      }
      return new Et(f, h, u);
    }
    if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let t = new i10(), n = this.index.array, s = this.attributes;
    for (let o in s) {
      let l = s[o], c = e(l, n);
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
    let s = {}, r = false;
    for (let l in this.morphAttributes) {
      let c = this.morphAttributes[l], h = [];
      for (let u = 0, f = c.length; u < f; u++) {
        let d = c[u];
        h.push(d.toJSON(e.data));
      }
      h.length > 0 && (s[l] = h, r = true);
    }
    r && (e.data.morphAttributes = s, e.data.morphTargetsRelative = this.morphTargetsRelative);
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
    let s = e.attributes;
    for (let c in s) {
      let h = s[c];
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
}, Ah = new tt(), Mi = new us(), na = new Pn(), Ch = new R(), ia = new R(), sa = new R(), ra = new R(), $l = new R(), aa = new R(), Rh = new R(),
 oa = new R(), q = class extends pt {
  constructor(e = new mt(), t = new at()) {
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
      let s = t[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          let o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    let n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    t.fromBufferAttribute(s, e);
    let o = this.morphTargetInfluences;
    if (r && o) {
      aa.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        let h = o[l], u = r[l];
        h !== 0 && ($l.fromBufferAttribute(u, e), a ? aa.addScaledVector($l, h) : aa.addScaledVector($l.sub(t), h));
      }
      t.add(aa);
    }
    return t;
  }
  raycast(e, t) {
    let n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), na.copy(n.boundingSphere), na.applyMatrix4(r), Mi.copy(e.ray).recast(e.near),
 !(na.containsPoint(Mi.origin) === false && (Mi.intersectSphere(na, Ch) === null || Mi.origin.distanceToSquared(Ch) > (e.far - e.near) ** 2)) && (Ah.copy(r).invert(),
 Mi.copy(e.ray).applyMatrix4(Ah), !(n.boundingBox !== null && Mi.intersectsBox(n.boundingBox) === false) && this._computeIntersections(e, t,
 Mi)));
  }
  _computeIntersections(e, t, n) {
    let s, r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal,
 f = r.groups, d = r.drawRange;
    if (o !== null) if (Array.isArray(a)) for (let g = 0, y = f.length; g < y; g++) {
      let m = f[g], p = a[m.materialIndex], b = Math.max(m.start, d.start), M = Math.min(o.count, Math.min(m.start + m.count, d.start + d.count));
      for (let x = b, C = M; x < C; x += 3) {
        let A = o.getX(x), I = o.getX(x + 1), D = o.getX(x + 2);
        s = la(this, p, e, n, c, h, u, A, I, D), s && (s.faceIndex = Math.floor(x / 3), s.face.materialIndex = m.materialIndex, t.push(s));
      }
    }
    else {
      let g = Math.max(0, d.start), y = Math.min(o.count, d.start + d.count);
      for (let m = g, p = y; m < p; m += 3) {
        let b = o.getX(m), M = o.getX(m + 1), x = o.getX(m + 2);
        s = la(this, a, e, n, c, h, u, b, M, x), s && (s.faceIndex = Math.floor(m / 3), t.push(s));
      }
    }
    else if (l !== void 0) if (Array.isArray(a)) for (let g = 0, y = f.length; g < y; g++) {
      let m = f[g], p = a[m.materialIndex], b = Math.max(m.start, d.start), M = Math.min(l.count, Math.min(m.start + m.count, d.start + d.count));
      for (let x = b, C = M; x < C; x += 3) {
        let A = x, I = x + 1, D = x + 2;
        s = la(this, p, e, n, c, h, u, A, I, D), s && (s.faceIndex = Math.floor(x / 3), s.face.materialIndex = m.materialIndex, t.push(s));
      }
    }
    else {
      let g = Math.max(0, d.start), y = Math.min(l.count, d.start + d.count);
      for (let m = g, p = y; m < p; m += 3) {
        let b = m, M = m + 1, x = m + 2;
        s = la(this, a, e, n, c, h, u, b, M, x), s && (s.faceIndex = Math.floor(m / 3), t.push(s));
      }
    }
  }
};
function sd(i31, e, t, n, s, r, a, o) {
  let l;
  if (e.side === Ft ? l = n.intersectTriangle(a, r, s, true, o) : l = n.intersectTriangle(s, r, a, e.side === Yn, o), l === null) return null;
  oa.copy(o), oa.applyMatrix4(i31.matrixWorld);
  let c = t.ray.origin.distanceTo(oa);
  return c < t.near || c > t.far ? null : { distance: c, point: oa.clone(), object: i31 };
}
function la(i31, e, t, n, s, r, a, o, l, c) {
  i31.getVertexPosition(o, ia), i31.getVertexPosition(l, sa), i31.getVertexPosition(c, ra);
  let h = sd(i31, e, t, n, ia, sa, ra, Rh);
  if (h) {
    let u = new R();
    wn.getBarycoord(Rh, ia, sa, ra, u), s && (h.uv = wn.getInterpolatedAttribute(s, o, l, c, u, new j())), r && (h.uv1 = wn.getInterpolatedAttribute(r,
 o, l, c, u, new j())), a && (h.normal = wn.getInterpolatedAttribute(a, o, l, c, u, new R()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    let f = { a: o, b: l, c, normal: new R(), materialIndex: 0 };
    wn.getNormal(ia, sa, ra, f.normal), h.face = f, h.barycoord = u;
  }
  return h;
}
var vt = class i11 extends mt {
  constructor(e = 1, t = 1, n = 1, s = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: n, widthSegments: s, heightSegments: r, depthSegments: a };
    let o = this;
    s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
    let l = [], c = [], h = [], u = [], f = 0, d = 0;
    g("z", "y", "x", -1, -1, n, t, e, a, r, 0), g("z", "y", "x", 1, -1, n, t, -e, a, r, 1), g("x", "z", "y", 1, 1, e, n, t, s, a, 2), g("x",
 "z", "y", 1, -1, e, n, -t, s, a, 3), g("x", "y", "z", 1, -1, e, t, n, s, r, 4), g("x", "y", "z", -1, -1, e, t, -n, s, r, 5), this.setIndex(l),
 this.setAttribute("position", new Xe(c, 3)), this.setAttribute("normal", new Xe(h, 3)), this.setAttribute("uv", new Xe(u, 2));
    function g(y, m, p, b, M, x, C, A, I, D, S) {
      let _ = x / I, P = C / D, F = x / 2, k = C / 2, H = A / 2, Y = I + 1, W = D + 1, ie = 0, V = 0, de = new R();
      for (let ve = 0; ve < W; ve++) {
        let Se = ve * P - k;
        for (let ze = 0; ze < Y; ze++) {
          let Je = ze * _ - F;
          de[y] = Je * b, de[m] = Se * M, de[p] = H, c.push(de.x, de.y, de.z), de[y] = 0, de[m] = 0, de[p] = A > 0 ? 1 : -1, h.push(de.x, de.y,
 de.z), u.push(ze / I), u.push(1 - ve / D), ie += 1;
        }
      }
      for (let ve = 0; ve < D; ve++) for (let Se = 0; Se < I; Se++) {
        let ze = f + Se + Y * ve, Je = f + Se + Y * (ve + 1), st = f + (Se + 1) + Y * (ve + 1), Qe = f + (Se + 1) + Y * ve;
        l.push(ze, Je, Qe), l.push(Je, st, Qe), V += 6;
      }
      o.addGroup(d, V, S), d += V, f += ie;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i11(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
};
function Fi(i31) {
  let e = {};
  for (let t in i31) {
    e[t] = {};
    for (let n in i31[t]) {
      let s = i31[t][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),
 e[t][n] = null) : e[t][n] = s.clone() : Array.isArray(s) ? e[t][n] = s.slice() : e[t][n] = s;
    }
  }
  return e;
}
function Gt(i31) {
  let e = {};
  for (let t = 0; t < i31.length; t++) {
    let n = Fi(i31[t]);
    for (let s in n) e[s] = n[s];
  }
  return e;
}
function rd(i31) {
  let e = [];
  for (let t = 0; t < i31.length; t++) e.push(i31[t].clone());
  return e;
}
function Lc(i31) {
  let e = i31.getRenderTarget();
  return e === null ? i31.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : $e.workingColorSpace;
}
var Qn = { clone: Fi, merge: Gt }, ad = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, od = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, ut = class extends hn {
  constructor(e) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = ad,
 this.fragmentShader = od, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false,
 this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1,
 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Fi(e.uniforms), this.uniformsGroups = rd(e.uniformsGroups),
 this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog,
 this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (let s in this.uniforms) {
      let a = this.uniforms[s].value;
      a && a.isTexture ? t.uniforms[s] = { type: "t", value: a.toJSON(e).uuid } : a && a.isColor ? t.uniforms[s] = { type: "c", value: a.getHex() } : a && a.isVector2 ? t.uniforms[s] = {
 type: "v2", value: a.toArray() } : a && a.isVector3 ? t.uniforms[s] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? t.uniforms[s] = {
 type: "v4", value: a.toArray() } : a && a.isMatrix3 ? t.uniforms[s] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? t.uniforms[s] = {
 type: "m4", value: a.toArray() } : t.uniforms[s] = { value: a };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader,
 t.lights = this.lights, t.clipping = this.clipping;
    let n = {};
    for (let s in this.extensions) this.extensions[s] === true && (n[s] = true);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
}, rr = class extends pt {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new tt(), this.projectionMatrix = new tt(), this.projectionMatrixInverse = new tt(),
 this.coordinateSystem = xn, this._reversedDepth = false;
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
}, si = new R(), wh = new j(), Ih = new j(), Ut = class extends rr {
  constructor(e = 50, t = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = s, this.focus = 10,
 this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect,
 this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    let t = 0.5 * this.getFilmHeight() / e;
    this.fov = Da * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let e = Math.tan(Aa * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return Da * 2 * Math.atan(Math.tan(Aa * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, n) {
    si.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(si.x, si.y).multiplyScalar(-e / si.z), si.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
 n.set(si.x, si.y).multiplyScalar(-e / si.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, wh, Ih), t.subVectors(Ih, wh);
  }
  setViewOffset(e, t, n, s, r, a) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
 this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r,
 this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = this.near, t = e * Math.tan(Aa * 0.5 * this.fov) / this.zoom, n = 2 * t, s = this.aspect * n, r = -0.5 * s, a = this.view;
    if (this.view !== null && this.view.enabled) {
      let l = a.fullWidth, c = a.fullHeight;
      r += a.offsetX * s / l, t -= a.offsetY * n / c, s *= a.width / l, n *= a.height / c;
    }
    let o = this.filmOffset;
    o !== 0 && (r += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, t, t - n, e, this.far, this.coordinateSystem,
 this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus,
 t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset,
 t;
  }
}, es = -90, ts = 1, Fa = class extends pt {
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let s = new Ut(es, ts, e, t);
    s.layers = this.layers, this.add(s);
    let r = new Ut(es, ts, e, t);
    r.layers = this.layers, this.add(r);
    let a = new Ut(es, ts, e, t);
    a.layers = this.layers, this.add(a);
    let o = new Ut(es, ts, e, t);
    o.layers = this.layers, this.add(o);
    let l = new Ut(es, ts, e, t);
    l.layers = this.layers, this.add(l);
    let c = new Ut(es, ts, e, t);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    let e = this.coordinateSystem, t = this.children.concat(), [n, s, r, a, o, l] = t;
    for (let c of t) this.remove(c);
    if (e === xn) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0,
 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === js) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0,
 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (let c of t) this.add(c), c.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    let [r, a, o, l, c, h] = this.children, u = e.getRenderTarget(), f = e.getActiveCubeFace(), d = e.getActiveMipmapLevel(), g = e.xr.enabled;
    e.xr.enabled = false;
    let y = n.texture.generateMipmaps;
    n.texture.generateMipmaps = false, e.setRenderTarget(n, 0, s), e.render(t, r), e.setRenderTarget(n, 1, s), e.render(t, a), e.setRenderTarget(n,
 2, s), e.render(t, o), e.setRenderTarget(n, 3, s), e.render(t, l), e.setRenderTarget(n, 4, s), e.render(t, c), n.texture.generateMipmaps = y,
 e.setRenderTarget(n, 5, s), e.render(t, h), e.setRenderTarget(u, f, d), e.xr.enabled = g, n.texture.needsPMREMUpdate = true;
  }
}, ar = class extends Wt {
  constructor(e = [], t = Ni, n, s, r, a, o, l, c, h) {
    super(e, t, n, s, r, a, o, l, c, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}, Oa = class extends zt {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = true;
    let n = { width: e, height: e, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new ar(s), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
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
			` }, s = new vt(5, 5, 5), r = new ut({ name: "CubemapFromEquirect", uniforms: Fi(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader,
 side: Ft, blending: bn });
    r.uniforms.tEquirect.value = t;
    let a = new q(s, r), o = t.minFilter;
    return t.minFilter === fi && (t.minFilter = vn), new Fa(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(),
 this;
  }
  clear(e, t = true, n = true, s = true) {
    let r = e.getRenderTarget();
    for (let a = 0; a < 6; a++) e.setRenderTarget(this, a), e.clear(t, n, s);
    e.setRenderTarget(r);
  }
}, We = class extends pt {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}, ld = { type: "move" }, fs = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new We(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {
}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new We(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false,
 this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new R(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new R()),
 this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new We(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false,
 this._grip.linearVelocity = new R(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new R()), this._grip;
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
    let s = null, r = null, a = null, o = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        a = true;
        for (let y of e.hand.values()) {
          let m = t.getJointPose(y, n), p = this._getHandJoint(c, y);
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
      o !== null && (s = t.getPose(e.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix),
 o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = true, s.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = false,
 s.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(ld)));
    }
    return o !== null && (o.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      let n = new We();
      n.matrixAutoUpdate = false, n.visible = false, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}, or = class i12 {
  constructor(e, t = 25e-5) {
    this.isFogExp2 = true, this.name = "", this.color = new ce(e), this.density = t;
  }
  clone() {
    return new i12(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
};
var Ri = class extends pt {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0,
 this.backgroundIntensity = 1, this.backgroundRotation = new cn(), this.environmentIntensity = 1, this.environmentRotation = new cn(), this.overrideMaterial = null,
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
}, Ba = class {
  constructor(e, t) {
    this.isInterleavedBuffer = true, this.array = e, this.stride = t, this.count = e !== void 0 ? e.length / t : 0, this.usage = Pa, this.updateRanges = [],
 this.version = 0, this.uuid = Wn();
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
    for (let s = 0, r = this.stride; s < r; s++) this.array[e + s] = t.array[n + s];
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  clone(e) {
    e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Wn()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    let t = new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(t, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  toJSON(e) {
    return e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Wn()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))),
 { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride };
  }
}, Ht = new R(), lr = class i13 {
  constructor(e, t, n, s = false) {
    this.isInterleavedBufferAttribute = true, this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = s;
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
    for (let t = 0, n = this.data.count; t < n; t++) Ht.fromBufferAttribute(this, t), Ht.applyMatrix4(e), this.setXYZ(t, Ht.x, Ht.y, Ht.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++) Ht.fromBufferAttribute(this, t), Ht.applyNormalMatrix(e), this.setXYZ(t, Ht.x, Ht.y, Ht.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++) Ht.fromBufferAttribute(this, t), Ht.transformDirection(e), this.setXYZ(t, Ht.x, Ht.y, Ht.z);
    return this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.data.stride + this.offset + t];
    return this.normalized && (n = Rn(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = ct(n, this.array)), this.data.array[e * this.data.stride + this.offset + t] = n, this;
  }
  setX(e, t) {
    return this.normalized && (t = ct(t, this.array)), this.data.array[e * this.data.stride + this.offset] = t, this;
  }
  setY(e, t) {
    return this.normalized && (t = ct(t, this.array)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
  }
  setZ(e, t) {
    return this.normalized && (t = ct(t, this.array)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
  }
  setW(e, t) {
    return this.normalized && (t = ct(t, this.array)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
  }
  getX(e) {
    let t = this.data.array[e * this.data.stride + this.offset];
    return this.normalized && (t = Rn(t, this.array)), t;
  }
  getY(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 1];
    return this.normalized && (t = Rn(t, this.array)), t;
  }
  getZ(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 2];
    return this.normalized && (t = Rn(t, this.array)), t;
  }
  getW(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 3];
    return this.normalized && (t = Rn(t, this.array)), t;
  }
  setXY(e, t, n) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = ct(t, this.array), n = ct(n, this.array)), this.data.array[e + 0] = t,
 this.data.array[e + 1] = n, this;
  }
  setXYZ(e, t, n, s) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = ct(t, this.array), n = ct(n, this.array), s = ct(s, this.array)),
 this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = s, this;
  }
  setXYZW(e, t, n, s, r) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = ct(t, this.array), n = ct(n, this.array), s = ct(s, this.array), r = ct(r,
 this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = s, this.data.array[e + 3] = r, this;
  }
  clone(e) {
    if (e === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      let t = [];
      for (let n = 0; n < this.count; n++) {
        let s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
      }
      return new Et(new this.array.constructor(t), this.itemSize, this.normalized);
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)),
 new i13(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(e) {
    if (e === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      let t = [];
      for (let n = 0; n < this.count; n++) {
        let s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: t, normalized: this.normalized };
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)),
 { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
  }
}, _n = class extends hn {
  constructor(e) {
    super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new ce(16777215), this.map = null, this.alphaMap = null,
 this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation,
 this.fog = e.fog, this;
  }
}, ns, Gs = new R(), is = new R(), ss = new R(), rs = new j(), Vs = new j(), Pu = new tt(), ca = new R(), Hs = new R(), ha = new R(), Ph = new j(),
 Jl = new j(), Dh = new j(), Dn = class extends pt {
  constructor(e = new _n()) {
    if (super(), this.isSprite = true, this.type = "Sprite", ns === void 0) {
      ns = new mt();
      let t = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), n = new Ba(t, 5);
      ns.setIndex([0, 1, 2, 0, 2, 3]), ns.setAttribute("position", new lr(n, 3, 0, false)), ns.setAttribute("uv", new lr(n, 2, 3, false));
    }
    this.geometry = ns, this.material = e, this.center = new j(0.5, 0.5), this.count = 1;
  }
  raycast(e, t) {
    e.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), is.setFromMatrixScale(this.matrixWorld),
 Pu.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), ss.setFromMatrixPosition(this.modelViewMatrix),
 e.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && is.multiplyScalar(-ss.z);
    let n = this.material.rotation, s, r;
    n !== 0 && (r = Math.cos(n), s = Math.sin(n));
    let a = this.center;
    ua(ca.set(-0.5, -0.5, 0), ss, a, is, s, r), ua(Hs.set(0.5, -0.5, 0), ss, a, is, s, r), ua(ha.set(0.5, 0.5, 0), ss, a, is, s, r), Ph.set(0,
 0), Jl.set(1, 0), Dh.set(1, 1);
    let o = e.ray.intersectTriangle(ca, Hs, ha, false, Gs);
    if (o === null && (ua(Hs.set(-0.5, 0.5, 0), ss, a, is, s, r), Jl.set(0, 1), o = e.ray.intersectTriangle(ca, ha, Hs, false, Gs), o === null)) return;
    let l = e.ray.origin.distanceTo(Gs);
    l < e.near || l > e.far || t.push({ distance: l, point: Gs.clone(), uv: wn.getInterpolation(Gs, ca, Hs, ha, Ph, Jl, Dh, new j()), face: null,
 object: this });
  }
  copy(e, t) {
    return super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this;
  }
};
function ua(i31, e, t, n, s, r) {
  rs.subVectors(i31, t).addScalar(0.5).multiply(n), s !== void 0 ? (Vs.x = r * rs.x - s * rs.y, Vs.y = s * rs.x + r * rs.y) : Vs.copy(rs), i31.copy(e),
 i31.x += Vs.x, i31.y += Vs.y, i31.applyMatrix4(Pu);
}
var ka = class extends Wt {
  constructor(e = null, t = 1, n = 1, s, r, a, o, l, c = qt, h = qt, u, f) {
    super(null, a, o, l, c, h, s, r, u, f), this.isDataTexture = true, this.image = { data: e, width: t, height: n }, this.generateMipmaps = false,
 this.flipY = false, this.unpackAlignment = 1;
  }
};
var cr = class extends Et {
  constructor(e, t, n, s = 1) {
    super(e, t, n), this.isInstancedBufferAttribute = true, this.meshPerAttribute = s;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
  }
}, as = new tt(), Lh = new tt(), fa = [], Nh = new In(), cd = new tt(), Ws = new q(), Xs = new Pn(), Zt = class extends q {
  constructor(e, t, n) {
    super(e, t), this.isInstancedMesh = true, this.instanceMatrix = new cr(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null,
 this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++) this.setMatrixAt(s, cd);
  }
  computeBoundingBox() {
    let e = this.geometry, t = this.count;
    this.boundingBox === null && (this.boundingBox = new In()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < t; n++) this.getMatrixAt(n, as), Nh.copy(e.boundingBox).applyMatrix4(as), this.boundingBox.union(Nh);
  }
  computeBoundingSphere() {
    let e = this.geometry, t = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Pn()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < t; n++) this.getMatrixAt(n, as), Xs.copy(e.boundingSphere).applyMatrix4(as), this.boundingSphere.union(Xs);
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
    let n = t.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, a = e * r + 1;
    for (let o = 0; o < n.length; o++) n[o] = s[a + o];
  }
  raycast(e, t) {
    let n = this.matrixWorld, s = this.count;
    if (Ws.geometry = this.geometry, Ws.material = this.material, Ws.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(),
 Xs.copy(this.boundingSphere), Xs.applyMatrix4(n), e.ray.intersectsSphere(Xs) !== false)) for (let r = 0; r < s; r++) {
      this.getMatrixAt(r, as), Lh.multiplyMatrices(n, as), Ws.matrixWorld = Lh, Ws.raycast(e, fa);
      for (let a = 0, o = fa.length; a < o; a++) {
        let l = fa[a];
        l.instanceId = r, l.object = this, t.push(l);
      }
      fa.length = 0;
    }
  }
  setColorAt(e, t) {
    this.instanceColor === null && (this.instanceColor = new cr(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array,
 e * 3);
  }
  setMatrixAt(e, t) {
    t.toArray(this.instanceMatrix.array, e * 16);
  }
  setMorphAt(e, t) {
    let n = t.morphTargetInfluences, s = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new ka(new Float32Array(s * this.count), s, this.count, wo, En));
    let r = this.morphTexture.source.data.data, a = 0;
    for (let c = 0; c < n.length; c++) a += n[c];
    let o = this.geometry.morphTargetsRelative ? 1 : 1 - a, l = s * e;
    r[l] = o, r.set(n, l + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}, Ql = new R(), hd = new R(), ud = new Ge(), Cn = class {
  constructor(e = new R(1, 0, 0), t = 0) {
    this.isPlane = true, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, n, s) {
    return this.normal.set(e, t, n), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, n) {
    let s = Ql.subVectors(n, t).cross(hd.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, e), this;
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
    let n = e.delta(Ql), s = this.normal.dot(n);
    if (s === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    let r = -(e.start.dot(this.normal) + this.constant) / s;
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
    let n = t || ud.getNormalMatrix(e), s = this.coplanarPoint(Ql).applyMatrix4(e), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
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
}, Si = new Pn(), fd = new j(0.5, 0.5), da = new R(), ds = class {
  constructor(e = new Cn(), t = new Cn(), n = new Cn(), s = new Cn(), r = new Cn(), a = new Cn()) {
    this.planes = [e, t, n, s, r, a];
  }
  set(e, t, n, s, r, a) {
    let o = this.planes;
    return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
  }
  copy(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
    return this;
  }
  setFromProjectionMatrix(e, t = xn, n = false) {
    let s = this.planes, r = e.elements, a = r[0], o = r[1], l = r[2], c = r[3], h = r[4], u = r[5], f = r[6], d = r[7], g = r[8], y = r[9],
 m = r[10], p = r[11], b = r[12], M = r[13], x = r[14], C = r[15];
    if (s[0].setComponents(c - a, d - h, p - g, C - b).normalize(), s[1].setComponents(c + a, d + h, p + g, C + b).normalize(), s[2].setComponents(c + o,
 d + u, p + y, C + M).normalize(), s[3].setComponents(c - o, d - u, p - y, C - M).normalize(), n) s[4].setComponents(l, f, m, x).normalize(),
 s[5].setComponents(c - l, d - f, p - m, C - x).normalize();
    else if (s[4].setComponents(c - l, d - f, p - m, C - x).normalize(), t === xn) s[5].setComponents(c + l, d + f, p + m, C + x).normalize();
    else if (t === js) s[5].setComponents(l, f, m, x).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      let t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(Si);
  }
  intersectsSprite(e) {
    Si.center.set(0, 0, 0);
    let t = fd.distanceTo(e.center);
    return Si.radius = 0.7071067811865476 + t, Si.applyMatrix4(e.matrixWorld), this.intersectsSphere(Si);
  }
  intersectsSphere(e) {
    let t = this.planes, n = e.center, s = -e.radius;
    for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(n) < s) return false;
    return true;
  }
  intersectsBox(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) {
      let s = t[n];
      if (da.x = s.normal.x > 0 ? e.max.x : e.min.x, da.y = s.normal.y > 0 ? e.max.y : e.min.y, da.z = s.normal.z > 0 ? e.max.z : e.min.z, s.distanceToPoint(da) < 0) return false;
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
var Mn = class extends hn {
  constructor(e) {
    super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new ce(16777215), this.map = null, this.linewidth = 1,
 this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin,
 this.fog = e.fog, this;
  }
}, za = new R(), Ga = new R(), Uh = new tt(), Ys = new us(), pa = new Pn(), jl = new R(), Fh = new R(), Va = class extends pt {
  constructor(e = new mt(), t = new Mn()) {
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
      for (let s = 1, r = t.count; s < r; s++) za.fromBufferAttribute(t, s - 1), Ga.fromBufferAttribute(t, s), n[s] = n[s - 1], n[s] += za.distanceTo(Ga);
      e.setAttribute("lineDistance", new Xe(n, 1));
    } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(e, t) {
    let n = this.geometry, s = this.matrixWorld, r = e.params.Line.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), pa.copy(n.boundingSphere), pa.applyMatrix4(s), pa.radius += r, e.ray.intersectsSphere(pa) === false) return;
    Uh.copy(s).invert(), Ys.copy(e.ray).applyMatrix4(Uh);
    let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = this.isLineSegments ? 2 : 1, h = n.index, f = n.attributes.position;
    if (h !== null) {
      let d = Math.max(0, a.start), g = Math.min(h.count, a.start + a.count);
      for (let y = d, m = g - 1; y < m; y += c) {
        let p = h.getX(y), b = h.getX(y + 1), M = ma(this, e, Ys, l, p, b, y);
        M && t.push(M);
      }
      if (this.isLineLoop) {
        let y = h.getX(g - 1), m = h.getX(d), p = ma(this, e, Ys, l, y, m, g - 1);
        p && t.push(p);
      }
    } else {
      let d = Math.max(0, a.start), g = Math.min(f.count, a.start + a.count);
      for (let y = d, m = g - 1; y < m; y += c) {
        let p = ma(this, e, Ys, l, y, y + 1, y);
        p && t.push(p);
      }
      if (this.isLineLoop) {
        let y = ma(this, e, Ys, l, g - 1, d, g - 1);
        y && t.push(y);
      }
    }
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      let s = t[n[0]];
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
function ma(i31, e, t, n, s, r, a) {
  let o = i31.geometry.attributes.position;
  if (za.fromBufferAttribute(o, s), Ga.fromBufferAttribute(o, r), t.distanceSqToSegment(za, Ga, jl, Fh) > n) return;
  jl.applyMatrix4(i31.matrixWorld);
  let c = e.ray.origin.distanceTo(jl);
  if (!(c < e.near || c > e.far)) return { distance: c, point: Fh.clone().applyMatrix4(i31.matrixWorld), index: a, face: null, faceIndex: null,
 barycoord: null, object: i31 };
}
var Oh = new R(), Bh = new R(), Ln = class extends Va {
  constructor(e, t) {
    super(e, t), this.isLineSegments = true, this.type = "LineSegments";
  }
  computeLineDistances() {
    let e = this.geometry;
    if (e.index === null) {
      let t = e.attributes.position, n = [];
      for (let s = 0, r = t.count; s < r; s += 2) Oh.fromBufferAttribute(t, s), Bh.fromBufferAttribute(t, s + 1), n[s] = s === 0 ? 0 : n[s - 1],
 n[s + 1] = n[s] + Oh.distanceTo(Bh);
      e.setAttribute("lineDistance", new Xe(n, 1));
    } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
};
var ps = class extends hn {
  constructor(e) {
    super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new ce(16777215), this.map = null, this.alphaMap = null,
 this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation,
 this.fog = e.fog, this;
  }
}, kh = new tt(), hc = new us(), ga = new Pn(), ya = new R(), hr = class extends pt {
  constructor(e = new mt(), t = new ps()) {
    super(), this.isPoints = true, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0,
 this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  raycast(e, t) {
    let n = this.geometry, s = this.matrixWorld, r = e.params.Points.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), ga.copy(n.boundingSphere), ga.applyMatrix4(s), ga.radius += r, e.ray.intersectsSphere(ga) === false) return;
    kh.copy(s).invert(), hc.copy(e.ray).applyMatrix4(kh);
    let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = n.index, u = n.attributes.position;
    if (c !== null) {
      let f = Math.max(0, a.start), d = Math.min(c.count, a.start + a.count);
      for (let g = f, y = d; g < y; g++) {
        let m = c.getX(g);
        ya.fromBufferAttribute(u, m), zh(ya, m, l, s, e, t, this);
      }
    } else {
      let f = Math.max(0, a.start), d = Math.min(u.count, a.start + a.count);
      for (let g = f, y = d; g < y; g++) ya.fromBufferAttribute(u, g), zh(ya, g, l, s, e, t, this);
    }
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      let s = t[n[0]];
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
function zh(i31, e, t, n, s, r, a) {
  let o = hc.distanceSqToPoint(i31);
  if (o < t) {
    let l = new R();
    hc.closestPointToPoint(i31, l), l.applyMatrix4(n);
    let c = s.ray.origin.distanceTo(l);
    if (c < s.near || c > s.far) return;
    r.push({ distance: c, distanceToRay: Math.sqrt(o), point: l, index: e, face: null, faceIndex: null, barycoord: null, object: a });
  }
}
var ms = class extends Wt {
  constructor(e, t, n, s, r, a, o, l, c) {
    super(e, t, n, s, r, a, o, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
  }
}, ur = class extends Wt {
  constructor(e, t, n = di, s, r, a, o = qt, l = qt, c, h = ls, u = 1) {
    if (h !== ls && h !== Ts) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    let f = { width: e, height: t, depth: u };
    super(f, s, r, a, o, l, h, n, c), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new hs(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}, fr = class extends Wt {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = true;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}, dr = class i14 extends mt {
  constructor(e = 1, t = 1, n = 4, s = 8, r = 1) {
    super(), this.type = "CapsuleGeometry", this.parameters = { radius: e, height: t, capSegments: n, radialSegments: s, heightSegments: r },
 t = Math.max(0, t), n = Math.max(1, Math.floor(n)), s = Math.max(3, Math.floor(s)), r = Math.max(1, Math.floor(r));
    let a = [], o = [], l = [], c = [], h = t / 2, u = Math.PI / 2 * e, f = t, d = 2 * u + f, g = n * 2 + r, y = s + 1, m = new R(), p = new R();
    for (let b = 0; b <= g; b++) {
      let M = 0, x = 0, C = 0, A = 0;
      if (b <= n) {
        let S = b / n, _ = S * Math.PI / 2;
        x = -h - e * Math.cos(_), C = e * Math.sin(_), A = -e * Math.cos(_), M = S * u;
      } else if (b <= n + r) {
        let S = (b - n) / r;
        x = -h + S * t, C = e, A = 0, M = u + S * f;
      } else {
        let S = (b - n - r) / n, _ = S * Math.PI / 2;
        x = h + e * Math.sin(_), C = e * Math.cos(_), A = e * Math.sin(_), M = u + f + S * u;
      }
      let I = Math.max(0, Math.min(1, M / d)), D = 0;
      b === 0 ? D = 0.5 / s : b === g && (D = -0.5 / s);
      for (let S = 0; S <= s; S++) {
        let _ = S / s, P = _ * Math.PI * 2, F = Math.sin(P), k = Math.cos(P);
        p.x = -C * k, p.y = x, p.z = C * F, o.push(p.x, p.y, p.z), m.set(-C * k, A, C * F), m.normalize(), l.push(m.x, m.y, m.z), c.push(_ + D,
 I);
      }
      if (b > 0) {
        let S = (b - 1) * y;
        for (let _ = 0; _ < s; _++) {
          let P = S + _, F = S + _ + 1, k = b * y + _, H = b * y + _ + 1;
          a.push(P, F, k), a.push(F, H, k);
        }
      }
    }
    this.setIndex(a), this.setAttribute("position", new Xe(o, 3)), this.setAttribute("normal", new Xe(l, 3)), this.setAttribute("uv", new Xe(c,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i14(e.radius, e.height, e.capSegments, e.radialSegments, e.heightSegments);
  }
}, oi = class i15 extends mt {
  constructor(e = 1, t = 32, n = 0, s = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = { radius: e, segments: t, thetaStart: n, thetaLength: s }, t = Math.max(3, t);
    let r = [], a = [], o = [], l = [], c = new R(), h = new j();
    a.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5);
    for (let u = 0, f = 3; u <= t; u++, f += 3) {
      let d = n + u / t * s;
      c.x = e * Math.cos(d), c.y = e * Math.sin(d), a.push(c.x, c.y, c.z), o.push(0, 0, 1), h.x = (a[f] / e + 1) / 2, h.y = (a[f + 1] / e + 1) / 2,
 l.push(h.x, h.y);
    }
    for (let u = 1; u <= t; u++) r.push(u, u + 1, 0);
    this.setIndex(r), this.setAttribute("position", new Xe(a, 3)), this.setAttribute("normal", new Xe(o, 3)), this.setAttribute("uv", new Xe(l,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i15(e.radius, e.segments, e.thetaStart, e.thetaLength);
  }
}, Xt = class i16 extends mt {
  constructor(e = 1, t = 1, n = 1, s = 32, r = 1, a = false, o = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: e, radiusBottom: t, height: n, radialSegments: s, heightSegments: r,
 openEnded: a, thetaStart: o, thetaLength: l };
    let c = this;
    s = Math.floor(s), r = Math.floor(r);
    let h = [], u = [], f = [], d = [], g = 0, y = [], m = n / 2, p = 0;
    b(), a === false && (e > 0 && M(true), t > 0 && M(false)), this.setIndex(h), this.setAttribute("position", new Xe(u, 3)), this.setAttribute("normal",
 new Xe(f, 3)), this.setAttribute("uv", new Xe(d, 2));
    function b() {
      let x = new R(), C = new R(), A = 0, I = (t - e) / n;
      for (let D = 0; D <= r; D++) {
        let S = [], _ = D / r, P = _ * (t - e) + e;
        for (let F = 0; F <= s; F++) {
          let k = F / s, H = k * l + o, Y = Math.sin(H), W = Math.cos(H);
          C.x = P * Y, C.y = -_ * n + m, C.z = P * W, u.push(C.x, C.y, C.z), x.set(Y, I, W).normalize(), f.push(x.x, x.y, x.z), d.push(k, 1 - _),
 S.push(g++);
        }
        y.push(S);
      }
      for (let D = 0; D < s; D++) for (let S = 0; S < r; S++) {
        let _ = y[S][D], P = y[S + 1][D], F = y[S + 1][D + 1], k = y[S][D + 1];
        (e > 0 || S !== 0) && (h.push(_, P, k), A += 3), (t > 0 || S !== r - 1) && (h.push(P, F, k), A += 3);
      }
      c.addGroup(p, A, 0), p += A;
    }
    function M(x) {
      let C = g, A = new j(), I = new R(), D = 0, S = x === true ? e : t, _ = x === true ? 1 : -1;
      for (let F = 1; F <= s; F++) u.push(0, m * _, 0), f.push(0, _, 0), d.push(0.5, 0.5), g++;
      let P = g;
      for (let F = 0; F <= s; F++) {
        let H = F / s * l + o, Y = Math.cos(H), W = Math.sin(H);
        I.x = S * W, I.y = m * _, I.z = S * Y, u.push(I.x, I.y, I.z), f.push(0, _, 0), A.x = Y * 0.5 + 0.5, A.y = W * 0.5 * _ + 0.5, d.push(A.x,
 A.y), g++;
      }
      for (let F = 0; F < s; F++) {
        let k = C + F, H = P + F;
        x === true ? h.push(H, H + 1, k) : h.push(H + 1, H, k), D += 3;
      }
      c.addGroup(p, D, x === true ? 1 : 2), p += D;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i16(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}, Nn = class i17 extends Xt {
  constructor(e = 1, t = 1, n = 32, s = 1, r = false, a = 0, o = Math.PI * 2) {
    super(0, e, t, n, s, r, a, o), this.type = "ConeGeometry", this.parameters = { radius: e, height: t, radialSegments: n, heightSegments: s,
 openEnded: r, thetaStart: a, thetaLength: o };
  }
  static fromJSON(e) {
    return new i17(e.radius, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}, wi = class i18 extends mt {
  constructor(e = [], t = [], n = 1, s = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: e, indices: t, radius: n, detail: s };
    let r = [], a = [];
    o(s), c(n), h(), this.setAttribute("position", new Xe(r, 3)), this.setAttribute("normal", new Xe(r.slice(), 3)), this.setAttribute("uv",
 new Xe(a, 2)), s === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(b) {
      let M = new R(), x = new R(), C = new R();
      for (let A = 0; A < t.length; A += 3) d(t[A + 0], M), d(t[A + 1], x), d(t[A + 2], C), l(M, x, C, b);
    }
    function l(b, M, x, C) {
      let A = C + 1, I = [];
      for (let D = 0; D <= A; D++) {
        I[D] = [];
        let S = b.clone().lerp(x, D / A), _ = M.clone().lerp(x, D / A), P = A - D;
        for (let F = 0; F <= P; F++) F === 0 && D === A ? I[D][F] = S : I[D][F] = S.clone().lerp(_, F / P);
      }
      for (let D = 0; D < A; D++) for (let S = 0; S < 2 * (A - D) - 1; S++) {
        let _ = Math.floor(S / 2);
        S % 2 === 0 ? (f(I[D][_ + 1]), f(I[D + 1][_]), f(I[D][_])) : (f(I[D][_ + 1]), f(I[D + 1][_ + 1]), f(I[D + 1][_]));
      }
    }
    function c(b) {
      let M = new R();
      for (let x = 0; x < r.length; x += 3) M.x = r[x + 0], M.y = r[x + 1], M.z = r[x + 2], M.normalize().multiplyScalar(b), r[x + 0] = M.x,
 r[x + 1] = M.y, r[x + 2] = M.z;
    }
    function h() {
      let b = new R();
      for (let M = 0; M < r.length; M += 3) {
        b.x = r[M + 0], b.y = r[M + 1], b.z = r[M + 2];
        let x = m(b) / 2 / Math.PI + 0.5, C = p(b) / Math.PI + 0.5;
        a.push(x, 1 - C);
      }
      g(), u();
    }
    function u() {
      for (let b = 0; b < a.length; b += 6) {
        let M = a[b + 0], x = a[b + 2], C = a[b + 4], A = Math.max(M, x, C), I = Math.min(M, x, C);
        A > 0.9 && I < 0.1 && (M < 0.2 && (a[b + 0] += 1), x < 0.2 && (a[b + 2] += 1), C < 0.2 && (a[b + 4] += 1));
      }
    }
    function f(b) {
      r.push(b.x, b.y, b.z);
    }
    function d(b, M) {
      let x = b * 3;
      M.x = e[x + 0], M.y = e[x + 1], M.z = e[x + 2];
    }
    function g() {
      let b = new R(), M = new R(), x = new R(), C = new R(), A = new j(), I = new j(), D = new j();
      for (let S = 0, _ = 0; S < r.length; S += 9, _ += 6) {
        b.set(r[S + 0], r[S + 1], r[S + 2]), M.set(r[S + 3], r[S + 4], r[S + 5]), x.set(r[S + 6], r[S + 7], r[S + 8]), A.set(a[_ + 0], a[_ + 1]),
 I.set(a[_ + 2], a[_ + 3]), D.set(a[_ + 4], a[_ + 5]), C.copy(b).add(M).add(x).divideScalar(3);
        let P = m(C);
        y(A, _ + 0, b, P), y(I, _ + 2, M, P), y(D, _ + 4, x, P);
      }
    }
    function y(b, M, x, C) {
      C < 0 && b.x === 1 && (a[M] = b.x - 1), x.x === 0 && x.z === 0 && (a[M] = C / 2 / Math.PI + 0.5);
    }
    function m(b) {
      return Math.atan2(b.z, -b.x);
    }
    function p(b) {
      return Math.atan2(-b.y, Math.sqrt(b.x * b.x + b.z * b.z));
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i18(e.vertices, e.indices, e.radius, e.details);
  }
}, li = class i19 extends wi {
  constructor(e = 1, t = 0) {
    let n = (1 + Math.sqrt(5)) / 2, s = 1 / n, r = [-1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -s,
 -n, 0, -s, n, 0, s, -n, 0, s, n, -s, -n, 0, -s, n, 0, s, -n, 0, s, n, 0, -n, 0, -s, n, 0, -s, -n, 0, s, n, 0, s], a = [3, 11, 7, 3, 7, 15, 3,
 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2,
 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19,
 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9];
    super(r, a, e, t), this.type = "DodecahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new i19(e.radius, e.detail);
  }
}, xa = new R(), va = new R(), ec = new R(), _a = new wn(), Ii = class extends mt {
  constructor(e = null, t = 1) {
    if (super(), this.type = "EdgesGeometry", this.parameters = { geometry: e, thresholdAngle: t }, e !== null) {
      let s = Math.pow(10, 4), r = Math.cos(Aa * t), a = e.getIndex(), o = e.getAttribute("position"), l = a ? a.count : o.count, c = [0, 0,
 0], h = ["a", "b", "c"], u = new Array(3), f = {}, d = [];
      for (let g = 0; g < l; g += 3) {
        a ? (c[0] = a.getX(g), c[1] = a.getX(g + 1), c[2] = a.getX(g + 2)) : (c[0] = g, c[1] = g + 1, c[2] = g + 2);
        let { a: y, b: m, c: p } = _a;
        if (y.fromBufferAttribute(o, c[0]), m.fromBufferAttribute(o, c[1]), p.fromBufferAttribute(o, c[2]), _a.getNormal(ec), u[0] = `${Math.round(y.x * s)},${Math.round(y.y * s)},${Math.round(y.z * s)}`,
 u[1] = `${Math.round(m.x * s)},${Math.round(m.y * s)},${Math.round(m.z * s)}`, u[2] = `${Math.round(p.x * s)},${Math.round(p.y * s)},${Math.round(p.z * s)}`,
 !(u[0] === u[1] || u[1] === u[2] || u[2] === u[0])) for (let b = 0; b < 3; b++) {
          let M = (b + 1) % 3, x = u[b], C = u[M], A = _a[h[b]], I = _a[h[M]], D = `${x}_${C}`, S = `${C}_${x}`;
          S in f && f[S] ? (ec.dot(f[S].normal) <= r && (d.push(A.x, A.y, A.z), d.push(I.x, I.y, I.z)), f[S] = null) : D in f || (f[D] = { index0: c[b],
 index1: c[M], normal: ec.clone() });
        }
      }
      for (let g in f) if (f[g]) {
        let { index0: y, index1: m } = f[g];
        xa.fromBufferAttribute(o, y), va.fromBufferAttribute(o, m), d.push(xa.x, xa.y, xa.z), d.push(va.x, va.y, va.z);
      }
      this.setAttribute("position", new Xe(d, 3));
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
}, tn = class {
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
    let t = [], n, s = this.getPoint(0), r = 0;
    t.push(0);
    for (let a = 1; a <= e; a++) n = this.getPoint(a / e), r += n.distanceTo(s), t.push(r), s = n;
    return this.cacheArcLengths = t, t;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(e, t = null) {
    let n = this.getLengths(), s = 0, r = n.length, a;
    t ? a = t : a = e * n[r - 1];
    let o = 0, l = r - 1, c;
    for (; o <= l; ) if (s = Math.floor(o + (l - o) / 2), c = n[s] - a, c < 0) o = s + 1;
    else if (c > 0) l = s - 1;
    else {
      l = s;
      break;
    }
    if (s = l, n[s] === a) return s / (r - 1);
    let h = n[s], f = n[s + 1] - h, d = (a - h) / f;
    return (s + d) / (r - 1);
  }
  getTangent(e, t) {
    let s = e - 1e-4, r = e + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    let a = this.getPoint(s), o = this.getPoint(r), l = t || (a.isVector2 ? new j() : new R());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(e, t) {
    let n = this.getUtoTmapping(e);
    return this.getTangent(n, t);
  }
  computeFrenetFrames(e, t = false) {
    let n = new R(), s = [], r = [], a = [], o = new R(), l = new tt();
    for (let d = 0; d <= e; d++) {
      let g = d / e;
      s[d] = this.getTangentAt(g, new R());
    }
    r[0] = new R(), a[0] = new R();
    let c = Number.MAX_VALUE, h = Math.abs(s[0].x), u = Math.abs(s[0].y), f = Math.abs(s[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), f <= c && n.set(0, 0, 1), o.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0],
 o), a[0].crossVectors(s[0], r[0]);
    for (let d = 1; d <= e; d++) {
      if (r[d] = r[d - 1].clone(), a[d] = a[d - 1].clone(), o.crossVectors(s[d - 1], s[d]), o.length() > Number.EPSILON) {
        o.normalize();
        let g = Math.acos(Ye(s[d - 1].dot(s[d]), -1, 1));
        r[d].applyMatrix4(l.makeRotationAxis(o, g));
      }
      a[d].crossVectors(s[d], r[d]);
    }
    if (t === true) {
      let d = Math.acos(Ye(r[0].dot(r[e]), -1, 1));
      d /= e, s[0].dot(o.crossVectors(r[0], r[e])) > 0 && (d = -d);
      for (let g = 1; g <= e; g++) r[g].applyMatrix4(l.makeRotationAxis(s[g], d * g)), a[g].crossVectors(s[g], r[g]);
    }
    return { tangents: s, normals: r, binormals: a };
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
}, gs = class extends tn {
  constructor(e = 0, t = 0, n = 1, s = 1, r = 0, a = Math.PI * 2, o = false, l = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = s, this.aStartAngle = r,
 this.aEndAngle = a, this.aClockwise = o, this.aRotation = l;
  }
  getPoint(e, t = new j()) {
    let n = t, s = Math.PI * 2, r = this.aEndAngle - this.aStartAngle, a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (a ? r = 0 : r = s), this.aClockwise === true && !a && (r === s ? r = -s : r = r - s);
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
}, Ha = class extends gs {
  constructor(e, t, n, s, r, a) {
    super(e, t, n, n, s, r, a), this.isArcCurve = true, this.type = "ArcCurve";
  }
};
function Nc() {
  let i31 = 0, e = 0, t = 0, n = 0;
  function s(r, a, o, l) {
    i31 = r, e = o, t = -3 * r + 3 * a - 2 * o - l, n = 2 * r - 2 * a + o + l;
  }
  return { initCatmullRom: function(r, a, o, l, c) {
    s(a, o, c * (o - r), c * (l - a));
  }, initNonuniformCatmullRom: function(r, a, o, l, c, h, u) {
    let f = (a - r) / c - (o - r) / (c + h) + (o - a) / h, d = (o - a) / h - (l - a) / (h + u) + (l - o) / u;
    f *= h, d *= h, s(a, o, f, d);
  }, calc: function(r) {
    let a = r * r, o = a * r;
    return i31 + e * r + t * a + n * o;
  } };
}
var Ma = new R(), tc = new Nc(), nc = new Nc(), ic = new Nc(), Wa = class extends tn {
  constructor(e = [], t = false, n = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = s;
  }
  getPoint(e, t = new R()) {
    let n = t, s = this.points, r = s.length, a = (r - (this.closed ? 0 : 1)) * e, o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, h;
    this.closed || o > 0 ? c = s[(o - 1) % r] : (Ma.subVectors(s[0], s[1]).add(s[0]), c = Ma);
    let u = s[o % r], f = s[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = s[(o + 2) % r] : (Ma.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = Ma), this.curveType === "centripetal" || this.curveType === "chordal") {

      let d = this.curveType === "chordal" ? 0.5 : 0.25, g = Math.pow(c.distanceToSquared(u), d), y = Math.pow(u.distanceToSquared(f), d), m = Math.pow(f.distanceToSquared(h),
 d);
      y < 1e-4 && (y = 1), g < 1e-4 && (g = y), m < 1e-4 && (m = y), tc.initNonuniformCatmullRom(c.x, u.x, f.x, h.x, g, y, m), nc.initNonuniformCatmullRom(c.y,
 u.y, f.y, h.y, g, y, m), ic.initNonuniformCatmullRom(c.z, u.z, f.z, h.z, g, y, m);
    } else this.curveType === "catmullrom" && (tc.initCatmullRom(c.x, u.x, f.x, h.x, this.tension), nc.initCatmullRom(c.y, u.y, f.y, h.y, this.tension),
 ic.initCatmullRom(c.z, u.z, f.z, h.z, this.tension));
    return n.set(tc.calc(l), nc.calc(l), ic.calc(l)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let s = e.points[t];
      this.points.push(s.clone());
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
  toJSON() {
    let e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      let s = this.points[t];
      e.points.push(s.toArray());
    }
    return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let s = e.points[t];
      this.points.push(new R().fromArray(s));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
};
function Gh(i31, e, t, n, s) {
  let r = (n - e) * 0.5, a = (s - t) * 0.5, o = i31 * i31, l = i31 * o;
  return (2 * t - 2 * n + r + a) * l + (-3 * t + 3 * n - 2 * r - a) * o + r * i31 + t;
}
function dd(i31, e) {
  let t = 1 - i31;
  return t * t * e;
}
function pd(i31, e) {
  return 2 * (1 - i31) * i31 * e;
}
function md(i31, e) {
  return i31 * i31 * e;
}
function Ks(i31, e, t, n) {
  return dd(i31, e) + pd(i31, t) + md(i31, n);
}
function gd(i31, e) {
  let t = 1 - i31;
  return t * t * t * e;
}
function yd(i31, e) {
  let t = 1 - i31;
  return 3 * t * t * i31 * e;
}
function xd(i31, e) {
  return 3 * (1 - i31) * i31 * i31 * e;
}
function vd(i31, e) {
  return i31 * i31 * i31 * e;
}
function $s(i31, e, t, n, s) {
  return gd(i31, e) + yd(i31, t) + xd(i31, n) + vd(i31, s);
}
var pr = class extends tn {
  constructor(e = new j(), t = new j(), n = new j(), s = new j()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = s;
  }
  getPoint(e, t = new j()) {
    let n = t, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set($s(e, s.x, r.x, a.x, o.x), $s(e, s.y, r.y, a.y, o.y)), n;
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
}, Xa = class extends tn {
  constructor(e = new R(), t = new R(), n = new R(), s = new R()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = s;
  }
  getPoint(e, t = new R()) {
    let n = t, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set($s(e, s.x, r.x, a.x, o.x), $s(e, s.y, r.y, a.y, o.y), $s(e, s.z, r.z, a.z, o.z)), n;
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
}, mr = class extends tn {
  constructor(e = new j(), t = new j()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new j()) {
    let n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new j()) {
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
}, Ya = class extends tn {
  constructor(e = new R(), t = new R()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new R()) {
    let n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new R()) {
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
}, gr = class extends tn {
  constructor(e = new j(), t = new j(), n = new j()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new j()) {
    let n = t, s = this.v0, r = this.v1, a = this.v2;
    return n.set(Ks(e, s.x, r.x, a.x), Ks(e, s.y, r.y, a.y)), n;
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
}, qa = class extends tn {
  constructor(e = new R(), t = new R(), n = new R()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new R()) {
    let n = t, s = this.v0, r = this.v1, a = this.v2;
    return n.set(Ks(e, s.x, r.x, a.x), Ks(e, s.y, r.y, a.y), Ks(e, s.z, r.z, a.z)), n;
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
}, yr = class extends tn {
  constructor(e = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = e;
  }
  getPoint(e, t = new j()) {
    let n = t, s = this.points, r = (s.length - 1) * e, a = Math.floor(r), o = r - a, l = s[a === 0 ? a : a - 1], c = s[a], h = s[a > s.length - 2 ? s.length - 1 : a + 1],
 u = s[a > s.length - 3 ? s.length - 1 : a + 2];
    return n.set(Gh(o, l.x, c.x, h.x, u.x), Gh(o, l.y, c.y, h.y, u.y)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let s = e.points[t];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    let e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      let s = this.points[t];
      e.points.push(s.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let s = e.points[t];
      this.points.push(new j().fromArray(s));
    }
    return this;
  }
}, uc = Object.freeze({ __proto__: null, ArcCurve: Ha, CatmullRomCurve3: Wa, CubicBezierCurve: pr, CubicBezierCurve3: Xa, EllipseCurve: gs, LineCurve: mr,
 LineCurve3: Ya, QuadraticBezierCurve: gr, QuadraticBezierCurve3: qa, SplineCurve: yr }), Za = class extends tn {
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
      this.curves.push(new uc[n](t, e));
    }
    return this;
  }
  getPoint(e, t) {
    let n = e * this.getLength(), s = this.getCurveLengths(), r = 0;
    for (; r < s.length; ) {
      if (s[r] >= n) {
        let a = s[r] - n, o = this.curves[r], l = o.getLength(), c = l === 0 ? 0 : 1 - a / l;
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
    for (let n = 0, s = this.curves.length; n < s; n++) t += this.curves[n].getLength(), e.push(t);
    return this.cacheLengths = e, e;
  }
  getSpacedPoints(e = 40) {
    let t = [];
    for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
    return this.autoClose && t.push(t[0]), t;
  }
  getPoints(e = 12) {
    let t = [], n;
    for (let s = 0, r = this.curves; s < r.length; s++) {
      let a = r[s], o = a.isEllipseCurve ? e * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? e * a.points.length : e, l = a.getPoints(o);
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
      let s = e.curves[t];
      this.curves.push(s.clone());
    }
    return this.autoClose = e.autoClose, this;
  }
  toJSON() {
    let e = super.toJSON();
    e.autoClose = this.autoClose, e.curves = [];
    for (let t = 0, n = this.curves.length; t < n; t++) {
      let s = this.curves[t];
      e.curves.push(s.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
    for (let t = 0, n = e.curves.length; t < n; t++) {
      let s = e.curves[t];
      this.curves.push(new uc[s.type]().fromJSON(s));
    }
    return this;
  }
}, xr = class extends Za {
  constructor(e) {
    super(), this.type = "Path", this.currentPoint = new j(), e && this.setFromPoints(e);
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
    let n = new mr(this.currentPoint.clone(), new j(e, t));
    return this.curves.push(n), this.currentPoint.set(e, t), this;
  }
  quadraticCurveTo(e, t, n, s) {
    let r = new gr(this.currentPoint.clone(), new j(e, t), new j(n, s));
    return this.curves.push(r), this.currentPoint.set(n, s), this;
  }
  bezierCurveTo(e, t, n, s, r, a) {
    let o = new pr(this.currentPoint.clone(), new j(e, t), new j(n, s), new j(r, a));
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(e) {
    let t = [this.currentPoint.clone()].concat(e), n = new yr(t);
    return this.curves.push(n), this.currentPoint.copy(e[e.length - 1]), this;
  }
  arc(e, t, n, s, r, a) {
    let o = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(e + o, t + l, n, s, r, a), this;
  }
  absarc(e, t, n, s, r, a) {
    return this.absellipse(e, t, n, n, s, r, a), this;
  }
  ellipse(e, t, n, s, r, a, o, l) {
    let c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(e + c, t + h, n, s, r, a, o, l), this;
  }
  absellipse(e, t, n, s, r, a, o, l) {
    let c = new gs(e, t, n, s, r, a, o, l);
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
}, ys = class extends xr {
  constructor(e) {
    super(e), this.uuid = Wn(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(e) {
    let t = [];
    for (let n = 0, s = this.holes.length; n < s; n++) t[n] = this.holes[n].getPoints(e);
    return t;
  }
  extractPoints(e) {
    return { shape: this.getPoints(e), holes: this.getPointsHoles(e) };
  }
  copy(e) {
    super.copy(e), this.holes = [];
    for (let t = 0, n = e.holes.length; t < n; t++) {
      let s = e.holes[t];
      this.holes.push(s.clone());
    }
    return this;
  }
  toJSON() {
    let e = super.toJSON();
    e.uuid = this.uuid, e.holes = [];
    for (let t = 0, n = this.holes.length; t < n; t++) {
      let s = this.holes[t];
      e.holes.push(s.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
    for (let t = 0, n = e.holes.length; t < n; t++) {
      let s = e.holes[t];
      this.holes.push(new xr().fromJSON(s));
    }
    return this;
  }
};
function _d(i31, e, t = 2) {
  let n = e && e.length, s = n ? e[0] * t : i31.length, r = Du(i31, 0, s, t, true), a = [];
  if (!r || r.next === r.prev) return a;
  let o, l, c;
  if (n && (r = Ed(i31, e, r, t)), i31.length > 80 * t) {
    o = 1 / 0, l = 1 / 0;
    let h = -1 / 0, u = -1 / 0;
    for (let f = t; f < s; f += t) {
      let d = i31[f], g = i31[f + 1];
      d < o && (o = d), g < l && (l = g), d > h && (h = d), g > u && (u = g);
    }
    c = Math.max(h - o, u - l), c = c !== 0 ? 32767 / c : 0;
  }
  return vr(r, a, t, o, l, c, 0), a;
}
function Du(i31, e, t, n, s) {
  let r;
  if (s === Fd(i31, e, t, n) > 0) for (let a = e; a < t; a += n) r = Vh(a / n | 0, i31[a], i31[a + 1], r);
  else for (let a = t - n; a >= e; a -= n) r = Vh(a / n | 0, i31[a], i31[a + 1], r);
  return r && xs(r, r.next) && (Mr(r), r = r.next), r;
}
function Pi(i31, e) {
  if (!i31) return i31;
  e || (e = i31);
  let t = i31, n;
  do
    if (n = false, !t.steiner && (xs(t, t.next) || St(t.prev, t, t.next) === 0)) {
      if (Mr(t), t = e = t.prev, t === t.next) break;
      n = true;
    } else t = t.next;
  while (n || t !== e);
  return e;
}
function vr(i31, e, t, n, s, r, a) {
  if (!i31) return;
  !a && r && Id(i31, n, s, r);
  let o = i31;
  for (; i31.prev !== i31.next; ) {
    let l = i31.prev, c = i31.next;
    if (r ? Sd(i31, n, s, r) : Md(i31)) {
      e.push(l.i, i31.i, c.i), Mr(i31), i31 = c.next, o = c.next;
      continue;
    }
    if (i31 = c, i31 === o) {
      a ? a === 1 ? (i31 = bd(Pi(i31), e), vr(i31, e, t, n, s, r, 2)) : a === 2 && Td(i31, e, t, n, s, r) : vr(Pi(i31), e, t, n, s, r, 1);
      break;
    }
  }
}
function Md(i31) {
  let e = i31.prev, t = i31, n = i31.next;
  if (St(e, t, n) >= 0) return false;
  let s = e.x, r = t.x, a = n.x, o = e.y, l = t.y, c = n.y, h = Math.min(s, r, a), u = Math.min(o, l, c), f = Math.max(s, r, a), d = Math.max(o,
 l, c), g = n.next;
  for (; g !== e; ) {
    if (g.x >= h && g.x <= f && g.y >= u && g.y <= d && Zs(s, o, r, l, a, c, g.x, g.y) && St(g.prev, g, g.next) >= 0) return false;
    g = g.next;
  }
  return true;
}
function Sd(i31, e, t, n) {
  let s = i31.prev, r = i31, a = i31.next;
  if (St(s, r, a) >= 0) return false;
  let o = s.x, l = r.x, c = a.x, h = s.y, u = r.y, f = a.y, d = Math.min(o, l, c), g = Math.min(h, u, f), y = Math.max(o, l, c), m = Math.max(h,
 u, f), p = fc(d, g, e, t, n), b = fc(y, m, e, t, n), M = i31.prevZ, x = i31.nextZ;
  for (; M && M.z >= p && x && x.z <= b; ) {
    if (M.x >= d && M.x <= y && M.y >= g && M.y <= m && M !== s && M !== a && Zs(o, h, l, u, c, f, M.x, M.y) && St(M.prev, M, M.next) >= 0 || (M = M.prevZ,
 x.x >= d && x.x <= y && x.y >= g && x.y <= m && x !== s && x !== a && Zs(o, h, l, u, c, f, x.x, x.y) && St(x.prev, x, x.next) >= 0)) return false;
    x = x.nextZ;
  }
  for (; M && M.z >= p; ) {
    if (M.x >= d && M.x <= y && M.y >= g && M.y <= m && M !== s && M !== a && Zs(o, h, l, u, c, f, M.x, M.y) && St(M.prev, M, M.next) >= 0) return false;
    M = M.prevZ;
  }
  for (; x && x.z <= b; ) {
    if (x.x >= d && x.x <= y && x.y >= g && x.y <= m && x !== s && x !== a && Zs(o, h, l, u, c, f, x.x, x.y) && St(x.prev, x, x.next) >= 0) return false;
    x = x.nextZ;
  }
  return true;
}
function bd(i31, e) {
  let t = i31;
  do {
    let n = t.prev, s = t.next.next;
    !xs(n, s) && Nu(n, t, t.next, s) && _r(n, s) && _r(s, n) && (e.push(n.i, t.i, s.i), Mr(t), Mr(t.next), t = i31 = s), t = t.next;
  } while (t !== i31);
  return Pi(t);
}
function Td(i31, e, t, n, s, r) {
  let a = i31;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && Ld(a, o)) {
        let l = Uu(a, o);
        a = Pi(a, a.next), l = Pi(l, l.next), vr(a, e, t, n, s, r, 0), vr(l, e, t, n, s, r, 0);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== i31);
}
function Ed(i31, e, t, n) {
  let s = [];
  for (let r = 0, a = e.length; r < a; r++) {
    let o = e[r] * n, l = r < a - 1 ? e[r + 1] * n : i31.length, c = Du(i31, o, l, n, false);
    c === c.next && (c.steiner = true), s.push(Dd(c));
  }
  s.sort(Ad);
  for (let r = 0; r < s.length; r++) t = Cd(s[r], t);
  return t;
}
function Ad(i31, e) {
  let t = i31.x - e.x;
  if (t === 0 && (t = i31.y - e.y, t === 0)) {
    let n = (i31.next.y - i31.y) / (i31.next.x - i31.x), s = (e.next.y - e.y) / (e.next.x - e.x);
    t = n - s;
  }
  return t;
}
function Cd(i31, e) {
  let t = Rd(i31, e);
  if (!t) return e;
  let n = Uu(t, i31);
  return Pi(n, n.next), Pi(t, t.next);
}
function Rd(i31, e) {
  let t = e, n = i31.x, s = i31.y, r = -1 / 0, a;
  if (xs(i31, t)) return t;
  do {
    if (xs(i31, t.next)) return t.next;
    if (s <= t.y && s >= t.next.y && t.next.y !== t.y) {
      let u = t.x + (s - t.y) * (t.next.x - t.x) / (t.next.y - t.y);
      if (u <= n && u > r && (r = u, a = t.x < t.next.x ? t : t.next, u === n)) return a;
    }
    t = t.next;
  } while (t !== e);
  if (!a) return null;
  let o = a, l = a.x, c = a.y, h = 1 / 0;
  t = a;
  do {
    if (n >= t.x && t.x >= l && n !== t.x && Lu(s < c ? n : r, s, l, c, s < c ? r : n, s, t.x, t.y)) {
      let u = Math.abs(s - t.y) / (n - t.x);
      _r(t, i31) && (u < h || u === h && (t.x > a.x || t.x === a.x && wd(a, t))) && (a = t, h = u);
    }
    t = t.next;
  } while (t !== o);
  return a;
}
function wd(i31, e) {
  return St(i31.prev, i31, e.prev) < 0 && St(e.next, i31, i31.next) < 0;
}
function Id(i31, e, t, n) {
  let s = i31;
  do
    s.z === 0 && (s.z = fc(s.x, s.y, e, t, n)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
  while (s !== i31);
  s.prevZ.nextZ = null, s.prevZ = null, Pd(s);
}
function Pd(i31) {
  let e, t = 1;
  do {
    let n = i31, s;
    i31 = null;
    let r = null;
    for (e = 0; n; ) {
      e++;
      let a = n, o = 0;
      for (let c = 0; c < t && (o++, a = a.nextZ, !!a); c++) ;
      let l = t;
      for (; o > 0 || l > 0 && a; ) o !== 0 && (l === 0 || !a || n.z <= a.z) ? (s = n, n = n.nextZ, o--) : (s = a, a = a.nextZ, l--), r ? r.nextZ = s : i31 = s,
 s.prevZ = r, r = s;
      n = a;
    }
    r.nextZ = null, t *= 2;
  } while (e > 1);
  return i31;
}
function fc(i31, e, t, n, s) {
  return i31 = (i31 - t) * s | 0, e = (e - n) * s | 0, i31 = (i31 | i31 << 8) & 16711935, i31 = (i31 | i31 << 4) & 252645135, i31 = (i31 | i31 << 2) & 858993459,
 i31 = (i31 | i31 << 1) & 1431655765, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765,
 i31 | e << 1;
}
function Dd(i31) {
  let e = i31, t = i31;
  do
    (e.x < t.x || e.x === t.x && e.y < t.y) && (t = e), e = e.next;
  while (e !== i31);
  return t;
}
function Lu(i31, e, t, n, s, r, a, o) {
  return (s - a) * (e - o) >= (i31 - a) * (r - o) && (i31 - a) * (n - o) >= (t - a) * (e - o) && (t - a) * (r - o) >= (s - a) * (n - o);
}
function Zs(i31, e, t, n, s, r, a, o) {
  return !(i31 === a && e === o) && Lu(i31, e, t, n, s, r, a, o);
}
function Ld(i31, e) {
  return i31.next.i !== e.i && i31.prev.i !== e.i && !Nd(i31, e) && (_r(i31, e) && _r(e, i31) && Ud(i31, e) && (St(i31.prev, i31, e.prev) || St(i31,
 e.prev, e)) || xs(i31, e) && St(i31.prev, i31, i31.next) > 0 && St(e.prev, e, e.next) > 0);
}
function St(i31, e, t) {
  return (e.y - i31.y) * (t.x - e.x) - (e.x - i31.x) * (t.y - e.y);
}
function xs(i31, e) {
  return i31.x === e.x && i31.y === e.y;
}
function Nu(i31, e, t, n) {
  let s = ba(St(i31, e, t)), r = ba(St(i31, e, n)), a = ba(St(t, n, i31)), o = ba(St(t, n, e));
  return !!(s !== r && a !== o || s === 0 && Sa(i31, t, e) || r === 0 && Sa(i31, n, e) || a === 0 && Sa(t, i31, n) || o === 0 && Sa(t, e, n));
}
function Sa(i31, e, t) {
  return e.x <= Math.max(i31.x, t.x) && e.x >= Math.min(i31.x, t.x) && e.y <= Math.max(i31.y, t.y) && e.y >= Math.min(i31.y, t.y);
}
function ba(i31) {
  return i31 > 0 ? 1 : i31 < 0 ? -1 : 0;
}
function Nd(i31, e) {
  let t = i31;
  do {
    if (t.i !== i31.i && t.next.i !== i31.i && t.i !== e.i && t.next.i !== e.i && Nu(t, t.next, i31, e)) return true;
    t = t.next;
  } while (t !== i31);
  return false;
}
function _r(i31, e) {
  return St(i31.prev, i31, i31.next) < 0 ? St(i31, e, i31.next) >= 0 && St(i31, i31.prev, e) >= 0 : St(i31, e, i31.prev) < 0 || St(i31, i31.next,
 e) < 0;
}
function Ud(i31, e) {
  let t = i31, n = false, s = (i31.x + e.x) / 2, r = (i31.y + e.y) / 2;
  do
    t.y > r != t.next.y > r && t.next.y !== t.y && s < (t.next.x - t.x) * (r - t.y) / (t.next.y - t.y) + t.x && (n = !n), t = t.next;
  while (t !== i31);
  return n;
}
function Uu(i31, e) {
  let t = dc(i31.i, i31.x, i31.y), n = dc(e.i, e.x, e.y), s = i31.next, r = e.prev;
  return i31.next = e, e.prev = i31, t.next = s, s.prev = t, n.next = t, t.prev = n, r.next = n, n.prev = r, n;
}
function Vh(i31, e, t, n) {
  let s = dc(i31, e, t);
  return n ? (s.next = n.next, s.prev = n, n.next.prev = s, n.next = s) : (s.prev = s, s.next = s), s;
}
function Mr(i31) {
  i31.next.prev = i31.prev, i31.prev.next = i31.next, i31.prevZ && (i31.prevZ.nextZ = i31.nextZ), i31.nextZ && (i31.nextZ.prevZ = i31.prevZ);
}
function dc(i31, e, t) {
  return { i: i31, x: e, y: t, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
}
function Fd(i31, e, t, n) {
  let s = 0;
  for (let r = e, a = t - n; r < t; r += n) s += (i31[a] - i31[r]) * (i31[r + 1] + i31[a + 1]), a = r;
  return s;
}
var pc = class {
  static triangulate(e, t, n = 2) {
    return _d(e, t, n);
  }
}, Ti = class i20 {
  static area(e) {
    let t = e.length, n = 0;
    for (let s = t - 1, r = 0; r < t; s = r++) n += e[s].x * e[r].y - e[r].x * e[s].y;
    return n * 0.5;
  }
  static isClockWise(e) {
    return i20.area(e) < 0;
  }
  static triangulateShape(e, t) {
    let n = [], s = [], r = [];
    Hh(e), Wh(n, e);
    let a = e.length;
    t.forEach(Hh);
    for (let l = 0; l < t.length; l++) s.push(a), a += t[l].length, Wh(n, t[l]);
    let o = pc.triangulate(n, s);
    for (let l = 0; l < o.length; l += 3) r.push(o.slice(l, l + 3));
    return r;
  }
};
function Hh(i31) {
  let e = i31.length;
  e > 2 && i31[e - 1].equals(i31[0]) && i31.pop();
}
function Wh(i31, e) {
  for (let t = 0; t < e.length; t++) i31.push(e[t].x), i31.push(e[t].y);
}
var Sr = class i21 extends mt {
  constructor(e = new ys([new j(0.5, 0.5), new j(-0.5, 0.5), new j(-0.5, -0.5), new j(0.5, -0.5)]), t = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: e, options: t }, e = Array.isArray(e) ? e : [e];
    let n = this, s = [], r = [];
    for (let o = 0, l = e.length; o < l; o++) {
      let c = e[o];
      a(c);
    }
    this.setAttribute("position", new Xe(s, 3)), this.setAttribute("uv", new Xe(r, 2)), this.computeVertexNormals();
    function a(o) {
      let l = [], c = t.curveSegments !== void 0 ? t.curveSegments : 12, h = t.steps !== void 0 ? t.steps : 1, u = t.depth !== void 0 ? t.depth : 1,
 f = t.bevelEnabled !== void 0 ? t.bevelEnabled : true, d = t.bevelThickness !== void 0 ? t.bevelThickness : 0.2, g = t.bevelSize !== void 0 ? t.bevelSize : d - 0.1,
 y = t.bevelOffset !== void 0 ? t.bevelOffset : 0, m = t.bevelSegments !== void 0 ? t.bevelSegments : 3, p = t.extrudePath, b = t.UVGenerator !== void 0 ? t.UVGenerator : Od,
 M, x = false, C, A, I, D;
      p && (M = p.getSpacedPoints(h), x = true, f = false, C = p.computeFrenetFrames(h, false), A = new R(), I = new R(), D = new R()), f || (m = 0,
 d = 0, g = 0, y = 0);
      let S = o.extractPoints(c), _ = S.shape, P = S.holes;
      if (!Ti.isClockWise(_)) {
        _ = _.reverse();
        for (let te = 0, J = P.length; te < J; te++) {
          let $ = P[te];
          Ti.isClockWise($) && (P[te] = $.reverse());
        }
      }
      function k(te) {
        let $ = 10000000000000001e-36, K = te[0];
        for (let ue = 1; ue <= te.length; ue++) {
          let se = ue % te.length, fe = te[se], Be = fe.x - K.x, Oe = fe.y - K.y, E = Be * Be + Oe * Oe, v = Math.max(Math.abs(fe.x), Math.abs(fe.y),
 Math.abs(K.x), Math.abs(K.y)), O = $ * v * v;
          if (E <= O) {
            te.splice(se, 1), ue--;
            continue;
          }
          K = fe;
        }
      }
      k(_), P.forEach(k);
      let H = P.length, Y = _;
      for (let te = 0; te < H; te++) {
        let J = P[te];
        _ = _.concat(J);
      }
      function W(te, J, $) {
        return J || console.error("THREE.ExtrudeGeometry: vec does not exist"), te.clone().addScaledVector(J, $);
      }
      let ie = _.length;
      function V(te, J, $) {
        let K, ue, se, fe = te.x - J.x, Be = te.y - J.y, Oe = $.x - te.x, E = $.y - te.y, v = fe * fe + Be * Be, O = fe * E - Be * Oe;
        if (Math.abs(O) > Number.EPSILON) {
          let G = Math.sqrt(v), ee = Math.sqrt(Oe * Oe + E * E), X = J.x - Be / G, we = J.y + fe / G, he = $.x - E / ee, Ae = $.y + Oe / ee,
 Ce = ((he - X) * E - (Ae - we) * Oe) / (fe * E - Be * Oe);
          K = X + fe * Ce - te.x, ue = we + Be * Ce - te.y;
          let re = K * K + ue * ue;
          if (re <= 2) return new j(K, ue);
          se = Math.sqrt(re / 2);
        } else {
          let G = false;
          fe > Number.EPSILON ? Oe > Number.EPSILON && (G = true) : fe < -Number.EPSILON ? Oe < -Number.EPSILON && (G = true) : Math.sign(Be) === Math.sign(E) && (G = true),
 G ? (K = -Be, ue = fe, se = Math.sqrt(v)) : (K = fe, ue = Be, se = Math.sqrt(v / 2));
        }
        return new j(K / se, ue / se);
      }
      let de = [];
      for (let te = 0, J = Y.length, $ = J - 1, K = te + 1; te < J; te++, $++, K++) $ === J && ($ = 0), K === J && (K = 0), de[te] = V(Y[te],
 Y[$], Y[K]);
      let ve = [], Se, ze = de.concat();
      for (let te = 0, J = H; te < J; te++) {
        let $ = P[te];
        Se = [];
        for (let K = 0, ue = $.length, se = ue - 1, fe = K + 1; K < ue; K++, se++, fe++) se === ue && (se = 0), fe === ue && (fe = 0), Se[K] = V($[K],
 $[se], $[fe]);
        ve.push(Se), ze = ze.concat(Se);
      }
      let Je;
      if (m === 0) Je = Ti.triangulateShape(Y, P);
      else {
        let te = [], J = [];
        for (let $ = 0; $ < m; $++) {
          let K = $ / m, ue = d * Math.cos(K * Math.PI / 2), se = g * Math.sin(K * Math.PI / 2) + y;
          for (let fe = 0, Be = Y.length; fe < Be; fe++) {
            let Oe = W(Y[fe], de[fe], se);
            Pe(Oe.x, Oe.y, -ue), K === 0 && te.push(Oe);
          }
          for (let fe = 0, Be = H; fe < Be; fe++) {
            let Oe = P[fe];
            Se = ve[fe];
            let E = [];
            for (let v = 0, O = Oe.length; v < O; v++) {
              let G = W(Oe[v], Se[v], se);
              Pe(G.x, G.y, -ue), K === 0 && E.push(G);
            }
            K === 0 && J.push(E);
          }
        }
        Je = Ti.triangulateShape(te, J);
      }
      let st = Je.length, Qe = g + y;
      for (let te = 0; te < ie; te++) {
        let J = f ? W(_[te], ze[te], Qe) : _[te];
        x ? (I.copy(C.normals[0]).multiplyScalar(J.x), A.copy(C.binormals[0]).multiplyScalar(J.y), D.copy(M[0]).add(I).add(A), Pe(D.x, D.y, D.z)) : Pe(J.x,
 J.y, 0);
      }
      for (let te = 1; te <= h; te++) for (let J = 0; J < ie; J++) {
        let $ = f ? W(_[J], ze[J], Qe) : _[J];
        x ? (I.copy(C.normals[te]).multiplyScalar($.x), A.copy(C.binormals[te]).multiplyScalar($.y), D.copy(M[te]).add(I).add(A), Pe(D.x, D.y,
 D.z)) : Pe($.x, $.y, u / h * te);
      }
      for (let te = m - 1; te >= 0; te--) {
        let J = te / m, $ = d * Math.cos(J * Math.PI / 2), K = g * Math.sin(J * Math.PI / 2) + y;
        for (let ue = 0, se = Y.length; ue < se; ue++) {
          let fe = W(Y[ue], de[ue], K);
          Pe(fe.x, fe.y, u + $);
        }
        for (let ue = 0, se = P.length; ue < se; ue++) {
          let fe = P[ue];
          Se = ve[ue];
          for (let Be = 0, Oe = fe.length; Be < Oe; Be++) {
            let E = W(fe[Be], Se[Be], K);
            x ? Pe(E.x, E.y + M[h - 1].y, M[h - 1].x + $) : Pe(E.x, E.y, u + $);
          }
        }
      }
      Z(), ne();
      function Z() {
        let te = s.length / 3;
        if (f) {
          let J = 0, $ = ie * J;
          for (let K = 0; K < st; K++) {
            let ue = Je[K];
            Ee(ue[2] + $, ue[1] + $, ue[0] + $);
          }
          J = h + m * 2, $ = ie * J;
          for (let K = 0; K < st; K++) {
            let ue = Je[K];
            Ee(ue[0] + $, ue[1] + $, ue[2] + $);
          }
        } else {
          for (let J = 0; J < st; J++) {
            let $ = Je[J];
            Ee($[2], $[1], $[0]);
          }
          for (let J = 0; J < st; J++) {
            let $ = Je[J];
            Ee($[0] + ie * h, $[1] + ie * h, $[2] + ie * h);
          }
        }
        n.addGroup(te, s.length / 3 - te, 0);
      }
      function ne() {
        let te = s.length / 3, J = 0;
        Me(Y, J), J += Y.length;
        for (let $ = 0, K = P.length; $ < K; $++) {
          let ue = P[$];
          Me(ue, J), J += ue.length;
        }
        n.addGroup(te, s.length / 3 - te, 1);
      }
      function Me(te, J) {
        let $ = te.length;
        for (; --$ >= 0; ) {
          let K = $, ue = $ - 1;
          ue < 0 && (ue = te.length - 1);
          for (let se = 0, fe = h + m * 2; se < fe; se++) {
            let Be = ie * se, Oe = ie * (se + 1), E = J + K + Be, v = J + ue + Be, O = J + ue + Oe, G = J + K + Oe;
            qe(E, v, O, G);
          }
        }
      }
      function Pe(te, J, $) {
        l.push(te), l.push(J), l.push($);
      }
      function Ee(te, J, $) {
        ft(te), ft(J), ft($);
        let K = s.length / 3, ue = b.generateTopUV(n, s, K - 3, K - 2, K - 1);
        w(ue[0]), w(ue[1]), w(ue[2]);
      }
      function qe(te, J, $, K) {
        ft(te), ft(J), ft(K), ft(J), ft($), ft(K);
        let ue = s.length / 3, se = b.generateSideWallUV(n, s, ue - 6, ue - 3, ue - 2, ue - 1);
        w(se[0]), w(se[1]), w(se[3]), w(se[1]), w(se[2]), w(se[3]);
      }
      function ft(te) {
        s.push(l[te * 3 + 0]), s.push(l[te * 3 + 1]), s.push(l[te * 3 + 2]);
      }
      function w(te) {
        r.push(te.x), r.push(te.y);
      }
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    let e = super.toJSON(), t = this.parameters.shapes, n = this.parameters.options;
    return Bd(t, n, e);
  }
  static fromJSON(e, t) {
    let n = [];
    for (let r = 0, a = e.shapes.length; r < a; r++) {
      let o = t[e.shapes[r]];
      n.push(o);
    }
    let s = e.options.extrudePath;
    return s !== void 0 && (e.options.extrudePath = new uc[s.type]().fromJSON(s)), new i21(n, e.options);
  }
}, Od = { generateTopUV: function(i31, e, t, n, s) {
  let r = e[t * 3], a = e[t * 3 + 1], o = e[n * 3], l = e[n * 3 + 1], c = e[s * 3], h = e[s * 3 + 1];
  return [new j(r, a), new j(o, l), new j(c, h)];
}, generateSideWallUV: function(i31, e, t, n, s, r) {
  let a = e[t * 3], o = e[t * 3 + 1], l = e[t * 3 + 2], c = e[n * 3], h = e[n * 3 + 1], u = e[n * 3 + 2], f = e[s * 3], d = e[s * 3 + 1], g = e[s * 3 + 2],
 y = e[r * 3], m = e[r * 3 + 1], p = e[r * 3 + 2];
  return Math.abs(o - h) < Math.abs(a - c) ? [new j(a, 1 - l), new j(c, 1 - u), new j(f, 1 - g), new j(y, 1 - p)] : [new j(o, 1 - l), new j(h,
 1 - u), new j(d, 1 - g), new j(m, 1 - p)];
} };
function Bd(i31, e, t) {
  if (t.shapes = [], Array.isArray(i31)) for (let n = 0, s = i31.length; n < s; n++) {
    let r = i31[n];
    t.shapes.push(r.uuid);
  }
  else t.shapes.push(i31.uuid);
  return t.options = Object.assign({}, e), e.extrudePath !== void 0 && (t.options.extrudePath = e.extrudePath.toJSON()), t;
}
var Sn = class i22 extends wi {
  constructor(e = 1, t = 0) {
    let n = (1 + Math.sqrt(5)) / 2, s = [-1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, 0, 0, -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, n, 0, -1, n, 0, 1, -n,
 0, -1, -n, 0, 1], r = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3,
 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
    super(s, r, e, t), this.type = "IcosahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new i22(e.radius, e.detail);
  }
};
var At = class i23 extends wi {
  constructor(e = 1, t = 0) {
    let n = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], s = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1,
 4, 2];
    super(n, s, e, t), this.type = "OctahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new i23(e.radius, e.detail);
  }
}, Un = class i24 extends mt {
  constructor(e = 1, t = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: n, heightSegments: s };
    let r = e / 2, a = t / 2, o = Math.floor(n), l = Math.floor(s), c = o + 1, h = l + 1, u = e / o, f = t / l, d = [], g = [], y = [], m = [];
    for (let p = 0; p < h; p++) {
      let b = p * f - a;
      for (let M = 0; M < c; M++) {
        let x = M * u - r;
        g.push(x, -b, 0), y.push(0, 0, 1), m.push(M / o), m.push(1 - p / l);
      }
    }
    for (let p = 0; p < l; p++) for (let b = 0; b < o; b++) {
      let M = b + c * p, x = b + c * (p + 1), C = b + 1 + c * (p + 1), A = b + 1 + c * p;
      d.push(M, x, A), d.push(x, C, A);
    }
    this.setIndex(d), this.setAttribute("position", new Xe(g, 3)), this.setAttribute("normal", new Xe(y, 3)), this.setAttribute("uv", new Xe(m,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i24(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}, vs = class i25 extends mt {
  constructor(e = 0.5, t = 1, n = 32, s = 1, r = 0, a = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = { innerRadius: e, outerRadius: t, thetaSegments: n, phiSegments: s, thetaStart: r,
 thetaLength: a }, n = Math.max(3, n), s = Math.max(1, s);
    let o = [], l = [], c = [], h = [], u = e, f = (t - e) / s, d = new R(), g = new j();
    for (let y = 0; y <= s; y++) {
      for (let m = 0; m <= n; m++) {
        let p = r + m / n * a;
        d.x = u * Math.cos(p), d.y = u * Math.sin(p), l.push(d.x, d.y, d.z), c.push(0, 0, 1), g.x = (d.x / t + 1) / 2, g.y = (d.y / t + 1) / 2,
 h.push(g.x, g.y);
      }
      u += f;
    }
    for (let y = 0; y < s; y++) {
      let m = y * (n + 1);
      for (let p = 0; p < n; p++) {
        let b = p + m, M = b, x = b + n + 1, C = b + n + 2, A = b + 1;
        o.push(M, x, A), o.push(x, C, A);
      }
    }
    this.setIndex(o), this.setAttribute("position", new Xe(l, 3)), this.setAttribute("normal", new Xe(c, 3)), this.setAttribute("uv", new Xe(h,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i25(e.innerRadius, e.outerRadius, e.thetaSegments, e.phiSegments, e.thetaStart, e.thetaLength);
  }
};
var ot = class i26 extends mt {
  constructor(e = 1, t = 32, n = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: e, widthSegments: t, heightSegments: n, phiStart: s, phiLength: r, thetaStart: a,
 thetaLength: o }, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
    let l = Math.min(a + o, Math.PI), c = 0, h = [], u = new R(), f = new R(), d = [], g = [], y = [], m = [];
    for (let p = 0; p <= n; p++) {
      let b = [], M = p / n, x = 0;
      p === 0 && a === 0 ? x = 0.5 / t : p === n && l === Math.PI && (x = -0.5 / t);
      for (let C = 0; C <= t; C++) {
        let A = C / t;
        u.x = -e * Math.cos(s + A * r) * Math.sin(a + M * o), u.y = e * Math.cos(a + M * o), u.z = e * Math.sin(s + A * r) * Math.sin(a + M * o),
 g.push(u.x, u.y, u.z), f.copy(u).normalize(), y.push(f.x, f.y, f.z), m.push(A + x, 1 - M), b.push(c++);
      }
      h.push(b);
    }
    for (let p = 0; p < n; p++) for (let b = 0; b < t; b++) {
      let M = h[p][b + 1], x = h[p][b], C = h[p + 1][b], A = h[p + 1][b + 1];
      (p !== 0 || a > 0) && d.push(M, x, A), (p !== n - 1 || l < Math.PI) && d.push(x, C, A);
    }
    this.setIndex(d), this.setAttribute("position", new Xe(g, 3)), this.setAttribute("normal", new Xe(y, 3)), this.setAttribute("uv", new Xe(m,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i26(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
  }
}, br = class i27 extends wi {
  constructor(e = 1, t = 0) {
    let n = [1, 1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1], s = [2, 1, 0, 0, 3, 2, 1, 3, 0, 2, 3, 1];
    super(n, s, e, t), this.type = "TetrahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new i27(e.radius, e.detail);
  }
}, gt = class i28 extends mt {
  constructor(e = 1, t = 0.4, n = 12, s = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: e, tube: t, radialSegments: n, tubularSegments: s, arc: r }, n = Math.floor(n),
 s = Math.floor(s);
    let a = [], o = [], l = [], c = [], h = new R(), u = new R(), f = new R();
    for (let d = 0; d <= n; d++) for (let g = 0; g <= s; g++) {
      let y = g / s * r, m = d / n * Math.PI * 2;
      u.x = (e + t * Math.cos(m)) * Math.cos(y), u.y = (e + t * Math.cos(m)) * Math.sin(y), u.z = t * Math.sin(m), o.push(u.x, u.y, u.z), h.x = e * Math.cos(y),
 h.y = e * Math.sin(y), f.subVectors(u, h).normalize(), l.push(f.x, f.y, f.z), c.push(g / s), c.push(d / n);
    }
    for (let d = 1; d <= n; d++) for (let g = 1; g <= s; g++) {
      let y = (s + 1) * d + g - 1, m = (s + 1) * (d - 1) + g - 1, p = (s + 1) * (d - 1) + g, b = (s + 1) * d + g;
      a.push(y, m, b), a.push(m, p, b);
    }
    this.setIndex(a), this.setAttribute("position", new Xe(o, 3)), this.setAttribute("normal", new Xe(l, 3)), this.setAttribute("uv", new Xe(c,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i28(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc);
  }
};
var Tr = class extends ut {
  constructor(e) {
    super(e), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
  }
}, Kt = class extends hn {
  constructor(e) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new ce(16777215),
 this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1,
 this.emissive = new ce(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null,
 this.normalMapType = ol, this.normalScale = new j(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0,
 this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new cn(), this.envMapIntensity = 1,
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
var Er = class extends hn {
  constructor(e) {
    super(), this.isMeshLambertMaterial = true, this.type = "MeshLambertMaterial", this.color = new ce(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ce(0), this.emissiveIntensity = 1, this.emissiveMap = null,
 this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = ol, this.normalScale = new j(1, 1), this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new cn(),
 this.combine = go, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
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
}, Ka = class extends hn {
  constructor(e) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = xu, this.map = null, this.alphaMap = null,
 this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap,
 this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth,
 this;
  }
}, $a = class extends hn {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale,
 this.displacementBias = e.displacementBias, this;
  }
};
function Ta(i31, e) {
  return !i31 || i31.constructor === e ? i31 : typeof e.BYTES_PER_ELEMENT == "number" ? new e(i31) : Array.prototype.slice.call(i31);
}
function kd(i31) {
  return ArrayBuffer.isView(i31) && !(i31 instanceof DataView);
}
var Di = class {
  constructor(e, t, n, s) {
    this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = s !== void 0 ? s : new t.constructor(n), this.sampleValues = t, this.valueSize = n,
 this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(e) {
    let t = this.parameterPositions, n = this._cachedIndex, s = t[n], r = t[n - 1];
    n: {
      e: {
        let a;
        t: {
          i: if (!(e < s)) {
            for (let o = n + 2; ; ) {
              if (s === void 0) {
                if (e < r) break i;
                return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
              }
              if (n === o) break;
              if (r = s, s = t[++n], e < s) break e;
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
              if (s = r, r = t[--n - 1], e >= r) break e;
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
        if (s = t[n], r = t[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (s === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
      }
      this._cachedIndex = n, this.intervalChanged_(n, r, s);
    }
    return this.interpolate_(n, r, e, s);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(e) {
    let t = this.resultBuffer, n = this.sampleValues, s = this.valueSize, r = e * s;
    for (let a = 0; a !== s; ++a) t[a] = n[r + a];
    return t;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {
  }
}, Ja = class extends Di {
  constructor(e, t, n, s) {
    super(e, t, n, s), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
 endingStart: ac, endingEnd: ac };
  }
  intervalChanged_(e, t, n) {
    let s = this.parameterPositions, r = e - 2, a = e + 1, o = s[r], l = s[a];
    if (o === void 0) switch (this.getSettings_().endingStart) {
      case oc:
        r = e, o = 2 * t - n;
        break;
      case lc:
        r = s.length - 2, o = t + s[r] - s[r + 1];
        break;
      default:
        r = e, o = n;
    }
    if (l === void 0) switch (this.getSettings_().endingEnd) {
      case oc:
        a = e, l = 2 * n - t;
        break;
      case lc:
        a = 1, l = n + s[1] - s[0];
        break;
      default:
        a = e - 1, l = t;
    }
    let c = (n - t) * 0.5, h = this.valueSize;
    this._weightPrev = c / (t - o), this._weightNext = c / (l - n), this._offsetPrev = r * h, this._offsetNext = a * h;
  }
  interpolate_(e, t, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = this._offsetPrev, u = this._offsetNext, f = this._weightPrev,
 d = this._weightNext, g = (n - t) / (s - t), y = g * g, m = y * g, p = -f * m + 2 * f * y - f * g, b = (1 + f) * m + (-1.5 - 2 * f) * y + (-0.5 + f) * g + 1,
 M = (-1 - d) * m + (1.5 + d) * y + 0.5 * g, x = d * m - d * y;
    for (let C = 0; C !== o; ++C) r[C] = p * a[h + C] + b * a[c + C] + M * a[l + C] + x * a[u + C];
    return r;
  }
}, Qa = class extends Di {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  interpolate_(e, t, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = (n - t) / (s - t), u = 1 - h;
    for (let f = 0; f !== o; ++f) r[f] = a[c + f] * u + a[l + f] * h;
    return r;
  }
}, ja = class extends Di {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  interpolate_(e) {
    return this.copySampleValue_(e - 1);
  }
}, nn = class {
  constructor(e, t, n, s) {
    if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
    this.name = e, this.times = Ta(t, this.TimeBufferType), this.values = Ta(n, this.ValueBufferType), this.setInterpolation(s || this.DefaultInterpolation);
  }
  static toJSON(e) {
    let t = e.constructor, n;
    if (t.toJSON !== this.toJSON) n = t.toJSON(e);
    else {
      n = { name: e.name, times: Ta(e.times, Array), values: Ta(e.values, Array) };
      let s = e.getInterpolation();
      s !== e.DefaultInterpolation && (n.interpolation = s);
    }
    return n.type = e.ValueTypeName, n;
  }
  InterpolantFactoryMethodDiscrete(e) {
    return new ja(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodLinear(e) {
    return new Qa(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodSmooth(e) {
    return new Ja(this.times, this.values, this.getValueSize(), e);
  }
  setInterpolation(e) {
    let t;
    switch (e) {
      case Js:
        t = this.InterpolantFactoryMethodDiscrete;
        break;
      case Ia:
        t = this.InterpolantFactoryMethodLinear;
        break;
      case Ea:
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
        return Js;
      case this.InterpolantFactoryMethodLinear:
        return Ia;
      case this.InterpolantFactoryMethodSmooth:
        return Ea;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e) {
    if (e !== 0) {
      let t = this.times;
      for (let n = 0, s = t.length; n !== s; ++n) t[n] += e;
    }
    return this;
  }
  scale(e) {
    if (e !== 1) {
      let t = this.times;
      for (let n = 0, s = t.length; n !== s; ++n) t[n] *= e;
    }
    return this;
  }
  trim(e, t) {
    let n = this.times, s = n.length, r = 0, a = s - 1;
    for (; r !== s && n[r] < e; ) ++r;
    for (; a !== -1 && n[a] > t; ) --a;
    if (++a, r !== 0 || a !== s) {
      r >= a && (a = Math.max(a, 1), r = a - 1);
      let o = this.getValueSize();
      this.times = n.slice(r, a), this.values = this.values.slice(r * o, a * o);
    }
    return this;
  }
  validate() {
    let e = true, t = this.getValueSize();
    t - Math.floor(t) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), e = false);
    let n = this.times, s = this.values, r = n.length;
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
    if (s !== void 0 && kd(s)) for (let o = 0, l = s.length; o !== l; ++o) {
      let c = s[o];
      if (isNaN(c)) {
        console.error("THREE.KeyframeTrack: Value is not a valid number.", this, o, c), e = false;
        break;
      }
    }
    return e;
  }
  optimize() {
    let e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), s = this.getInterpolation() === Ea, r = e.length - 1, a = 1;
    for (let o = 1; o < r; ++o) {
      let l = false, c = e[o], h = e[o + 1];
      if (c !== h && (o !== 1 || c !== e[0])) if (s) l = true;
      else {
        let u = o * n, f = u - n, d = u + n;
        for (let g = 0; g !== n; ++g) {
          let y = t[u + g];
          if (y !== t[f + g] || y !== t[d + g]) {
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
    let e = this.times.slice(), t = this.values.slice(), n = this.constructor, s = new n(this.name, e, t);
    return s.createInterpolant = this.createInterpolant, s;
  }
};
nn.prototype.ValueTypeName = "";
nn.prototype.TimeBufferType = Float32Array;
nn.prototype.ValueBufferType = Float32Array;
nn.prototype.DefaultInterpolation = Ia;
var ci = class extends nn {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
ci.prototype.ValueTypeName = "bool";
ci.prototype.ValueBufferType = Array;
ci.prototype.DefaultInterpolation = Js;
ci.prototype.InterpolantFactoryMethodLinear = void 0;
ci.prototype.InterpolantFactoryMethodSmooth = void 0;
var eo = class extends nn {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
eo.prototype.ValueTypeName = "color";
var to = class extends nn {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
to.prototype.ValueTypeName = "number";
var no = class extends Di {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  interpolate_(e, t, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = (n - t) / (s - t), c = e * o;
    for (let h = c + o; c !== h; c += 4) Kn.slerpFlat(r, 0, a, c - o, a, c, l);
    return r;
  }
}, Ar = class extends nn {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  InterpolantFactoryMethodLinear(e) {
    return new no(this.times, this.values, this.getValueSize(), e);
  }
};
Ar.prototype.ValueTypeName = "quaternion";
Ar.prototype.InterpolantFactoryMethodSmooth = void 0;
var hi = class extends nn {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
hi.prototype.ValueTypeName = "string";
hi.prototype.ValueBufferType = Array;
hi.prototype.DefaultInterpolation = Js;
hi.prototype.InterpolantFactoryMethodLinear = void 0;
hi.prototype.InterpolantFactoryMethodSmooth = void 0;
var io = class extends nn {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
io.prototype.ValueTypeName = "vector";
var so = class {
  constructor(e, t, n) {
    let s = this, r = false, a = 0, o = 0, l, c = [];
    this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this.abortController = new AbortController(), this.itemStart = function(h) {

      o++, r === false && s.onStart !== void 0 && s.onStart(h, a, o), r = true;
    }, this.itemEnd = function(h) {
      a++, s.onProgress !== void 0 && s.onProgress(h, a, o), a === o && (r = false, s.onLoad !== void 0 && s.onLoad());
    }, this.itemError = function(h) {
      s.onError !== void 0 && s.onError(h);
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
}, Fu = new so(), ro = class {
  constructor(e) {
    this.manager = e !== void 0 ? e : Fu, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "",
 this.requestHeader = {};
  }
  load() {
  }
  loadAsync(e, t) {
    let n = this;
    return new Promise(function(s, r) {
      n.load(e, s, t, r);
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
ro.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var _s = class extends pt {
  constructor(e, t = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new ce(e), this.intensity = t;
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
}, Cr = class extends _s {
  constructor(e, t, n) {
    super(e, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(pt.DEFAULT_UP), this.updateMatrix(), this.groundColor = new ce(t);
  }
  copy(e, t) {
    return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
  }
}, sc = new tt(), Xh = new R(), Yh = new R(), ao = class {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new j(512,
 512), this.mapType = Tn, this.map = null, this.mapPass = null, this.matrix = new tt(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new ds(),
 this._frameExtents = new j(1, 1), this._viewportCount = 1, this._viewports = [new rt(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    let t = this.camera, n = this.matrix;
    Xh.setFromMatrixPosition(e.matrixWorld), t.position.copy(Xh), Yh.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Yh), t.updateMatrixWorld(),
 sc.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(sc, t.coordinateSystem, t.reversedDepth),
 t.reversedDepth ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0,
 0, 1), n.multiply(sc);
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
var qh = new tt(), qs = new R(), rc = new R(), mc = class extends ao {
  constructor() {
    super(new Ut(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new j(4, 2), this._viewportCount = 6, this._viewports = [new rt(2,
 1, 1, 1), new rt(0, 1, 1, 1), new rt(3, 1, 1, 1), new rt(1, 1, 1, 1), new rt(3, 0, 1, 1), new rt(1, 0, 1, 1)], this._cubeDirections = [new R(1,
 0, 0), new R(-1, 0, 0), new R(0, 0, 1), new R(0, 0, -1), new R(0, 1, 0), new R(0, -1, 0)], this._cubeUps = [new R(0, 1, 0), new R(0, 1, 0),
 new R(0, 1, 0), new R(0, 1, 0), new R(0, 0, 1), new R(0, 0, -1)];
  }
  updateMatrices(e, t = 0) {
    let n = this.camera, s = this.matrix, r = e.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), qs.setFromMatrixPosition(e.matrixWorld), n.position.copy(qs), rc.copy(n.position),
 rc.add(this._cubeDirections[t]), n.up.copy(this._cubeUps[t]), n.lookAt(rc), n.updateMatrixWorld(), s.makeTranslation(-qs.x, -qs.y, -qs.z), qh.multiplyMatrices(n.projectionMatrix,
 n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(qh, n.coordinateSystem, n.reversedDepth);
  }
}, ui = class extends _s {
  constructor(e, t, n = 0, s = 2) {
    super(e, t), this.isPointLight = true, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new mc();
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
}, Li = class extends rr {
  constructor(e = -1, t = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t,
 this.top = n, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far,
 this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, n, s, r, a) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true,
 this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a,
 this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2,
 r = n - e, a = n + e, o = s + t, l = s - t;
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
}, gc = class extends ao {
  constructor() {
    super(new Li(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}, Rr = class extends _s {
  constructor(e, t) {
    super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(pt.DEFAULT_UP), this.updateMatrix(), this.target = new pt(),
 this.shadow = new gc();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e) {
    return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
  }
};
var oo = class extends Ut {
  constructor(e = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = e;
  }
}, wr = class {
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
var Uc = "\\[\\]\\.:\\/", zd = new RegExp("[" + Uc + "]", "g"), Fc = "[^" + Uc + "]", Gd = "[^" + Uc.replace("\\.", "") + "]", Vd = /((?:WC+[\/:])*)/.source.replace("WC",
 Fc), Hd = /(WCOD+)?/.source.replace("WCOD", Gd), Wd = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Fc), Xd = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC",
 Fc), Yd = new RegExp("^" + Vd + Hd + Wd + Xd + "$"), qd = ["material", "materials", "bones", "map"], yc = class {
  constructor(e, t, n) {
    let s = n || xt.parseTrackName(t);
    this._targetGroup = e, this._bindings = e.subscribe_(t, s);
  }
  getValue(e, t) {
    this.bind();
    let n = this._targetGroup.nCachedObjects_, s = this._bindings[n];
    s !== void 0 && s.getValue(e, t);
  }
  setValue(e, t) {
    let n = this._bindings;
    for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s) n[s].setValue(e, t);
  }
  bind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
  }
  unbind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
  }
}, xt = class i29 {
  constructor(e, t, n) {
    this.path = t, this.parsedPath = n || i29.parseTrackName(t), this.node = i29.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound,
 this.setValue = this._setValue_unbound;
  }
  static create(e, t, n) {
    return e && e.isAnimationObjectGroup ? new i29.Composite(e, t, n) : new i29(e, t, n);
  }
  static sanitizeNodeName(e) {
    return e.replace(/\s/g, "_").replace(zd, "");
  }
  static parseTrackName(e) {
    let t = Yd.exec(e);
    if (t === null) throw new Error("PropertyBinding: Cannot parse trackName: " + e);
    let n = { nodeName: t[2], objectName: t[3], objectIndex: t[4], propertyName: t[5], propertyIndex: t[6] }, s = n.nodeName && n.nodeName.lastIndexOf(".");
    if (s !== void 0 && s !== -1) {
      let r = n.nodeName.substring(s + 1);
      qd.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, s), n.objectName = r);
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
      }, s = n(e.children);
      if (s) return s;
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
    for (let s = 0, r = n.length; s !== r; ++s) e[t++] = n[s];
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
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
  }
  _setValue_array_setNeedsUpdate(e, t) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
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
    let e = this.node, t = this.parsedPath, n = t.objectName, s = t.propertyName, r = t.propertyIndex;
    if (e || (e = i29.findNode(this.rootNode, t.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable,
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
    let a = e[s];
    if (a === void 0) {
      let c = t.nodeName;
      console.error("THREE.PropertyBinding: Trying to update property for track: " + c + "." + s + " but it wasn't found.", e);
      return;
    }
    let o = this.Versioning.None;
    this.targetObject = e, e.isMaterial === true ? o = this.Versioning.NeedsUpdate : e.isObject3D === true && (o = this.Versioning.MatrixWorldNeedsUpdate);
    let l = this.BindingType.Direct;
    if (r !== void 0) {
      if (s === "morphTargetInfluences") {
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
 this.resolvedProperty = a) : this.propertyName = s;
    this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][o];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
xt.Composite = yc;
xt.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
xt.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
xt.prototype.GetterByBindingType = [xt.prototype._getValue_direct, xt.prototype._getValue_array, xt.prototype._getValue_arrayElement, xt.prototype._getValue_toArray];
xt.prototype.SetterByBindingTypeAndVersioning = [[xt.prototype._setValue_direct, xt.prototype._setValue_direct_setNeedsUpdate, xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],
 [xt.prototype._setValue_array, xt.prototype._setValue_array_setNeedsUpdate, xt.prototype._setValue_array_setMatrixWorldNeedsUpdate], [xt.prototype._setValue_arrayElement,
 xt.prototype._setValue_arrayElement_setNeedsUpdate, xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [xt.prototype._setValue_fromArray,
 xt.prototype._setValue_fromArray_setNeedsUpdate, xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var Ky = new Float32Array(1);
function Oc(i31, e, t, n) {
  let s = Zd(n);
  switch (t) {
    case Cc:
      return i31 * e;
    case wo:
      return i31 * e / s.components * s.byteLength;
    case Io:
      return i31 * e / s.components * s.byteLength;
    case wc:
      return i31 * e * 2 / s.components * s.byteLength;
    case Po:
      return i31 * e * 2 / s.components * s.byteLength;
    case Rc:
      return i31 * e * 3 / s.components * s.byteLength;
    case fn:
      return i31 * e * 4 / s.components * s.byteLength;
    case Do:
      return i31 * e * 4 / s.components * s.byteLength;
    case Dr:
    case Lr:
      return Math.floor((i31 + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Nr:
    case Ur:
      return Math.floor((i31 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case No:
    case Fo:
      return Math.max(i31, 16) * Math.max(e, 8) / 4;
    case Lo:
    case Uo:
      return Math.max(i31, 8) * Math.max(e, 8) / 2;
    case Oo:
    case Bo:
      return Math.floor((i31 + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case ko:
      return Math.floor((i31 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case zo:
      return Math.floor((i31 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Go:
      return Math.floor((i31 + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case Vo:
      return Math.floor((i31 + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Ho:
      return Math.floor((i31 + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Wo:
      return Math.floor((i31 + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Xo:
      return Math.floor((i31 + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Yo:
      return Math.floor((i31 + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case qo:
      return Math.floor((i31 + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Zo:
      return Math.floor((i31 + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case Ko:
      return Math.floor((i31 + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case $o:
      return Math.floor((i31 + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Jo:
      return Math.floor((i31 + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Qo:
      return Math.floor((i31 + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case jo:
      return Math.floor((i31 + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case el:
    case tl:
    case nl:
      return Math.ceil(i31 / 4) * Math.ceil(e / 4) * 16;
    case il:
    case sl:
      return Math.ceil(i31 / 4) * Math.ceil(e / 4) * 8;
    case rl:
    case al:
      return Math.ceil(i31 / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function Zd(i31) {
  switch (i31) {
    case Tn:
    case bc:
      return { byteLength: 1, components: 1 };
    case Ss:
    case Tc:
    case un:
      return { byteLength: 2, components: 1 };
    case Co:
    case Ro:
      return { byteLength: 2, components: 4 };
    case di:
    case Ao:
    case En:
      return { byteLength: 4, components: 1 };
    case Ec:
    case Ac:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i31}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "180" } }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");
function of() {
  let i31 = null, e = false, t = null, n = null;
  function s(r, a) {
    t(r, a), n = i31.requestAnimationFrame(s);
  }
  return { start: function() {
    e !== true && t !== null && (n = i31.requestAnimationFrame(s), e = true);
  }, stop: function() {
    i31.cancelAnimationFrame(n), e = false;
  }, setAnimationLoop: function(r) {
    t = r;
  }, setContext: function(r) {
    i31 = r;
  } };
}
function $d(i31) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(o, l) {
    let c = o.array, h = o.usage, u = c.byteLength, f = i31.createBuffer();
    i31.bindBuffer(l, f), i31.bufferData(l, c, h), o.onUploadCallback();
    let d;
    if (c instanceof Float32Array) d = i31.FLOAT;
    else if (typeof Float16Array < "u" && c instanceof Float16Array) d = i31.HALF_FLOAT;
    else if (c instanceof Uint16Array) o.isFloat16BufferAttribute ? d = i31.HALF_FLOAT : d = i31.UNSIGNED_SHORT;
    else if (c instanceof Int16Array) d = i31.SHORT;
    else if (c instanceof Uint32Array) d = i31.UNSIGNED_INT;
    else if (c instanceof Int32Array) d = i31.INT;
    else if (c instanceof Int8Array) d = i31.BYTE;
    else if (c instanceof Uint8Array) d = i31.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) d = i31.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: f, type: d, bytesPerElement: c.BYTES_PER_ELEMENT, version: o.version, size: u };
  }
  function n(o, l, c) {
    let h = l.array, u = l.updateRanges;
    if (i31.bindBuffer(c, o), u.length === 0) i31.bufferSubData(c, 0, h);
    else {
      u.sort((d, g) => d.start - g.start);
      let f = 0;
      for (let d = 1; d < u.length; d++) {
        let g = u[f], y = u[d];
        y.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, y.start + y.count - g.start) : (++f, u[f] = y);
      }
      u.length = f + 1;
      for (let d = 0, g = u.length; d < g; d++) {
        let y = u[d];
        i31.bufferSubData(c, y.start * h.BYTES_PER_ELEMENT, h, y.start, y.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), e.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    let l = e.get(o);
    l && (i31.deleteBuffer(l.buffer), e.delete(o));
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
  return { get: s, remove: r, update: a };
}
var Jd = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Qd = `#ifdef USE_ALPHAHASH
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
#endif`, jd = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, ep = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, tp = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, np = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, ip = `#ifdef USE_AOMAP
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
#endif`, sp = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, rp = `#ifdef USE_BATCHING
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
#endif`, ap = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, op = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, lp = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, cp = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, hp = `#ifdef USE_IRIDESCENCE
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
#endif`, up = `#ifdef USE_BUMPMAP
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
#endif`, fp = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, dp = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, pp = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, mp = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, gp = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, yp = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, xp = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, vp = `#if defined( USE_COLOR_ALPHA )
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
#endif`, _p = `#define PI 3.141592653589793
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
} // validated`, Mp = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, Sp = `vec3 transformedNormal = objectNormal;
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
#endif`, bp = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Tp = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Ep = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Ap = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Cp = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Rp = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, wp = `#ifdef USE_ENVMAP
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
#endif`, Ip = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Pp = `#ifdef USE_ENVMAP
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
#endif`, Dp = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Lp = `#ifdef USE_ENVMAP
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
#endif`, Np = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Up = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Fp = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Op = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Bp = `#ifdef USE_GRADIENTMAP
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
}`, kp = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, zp = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Gp = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Vp = `uniform bool receiveShadow;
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
#endif`, Hp = `#ifdef USE_ENVMAP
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
#endif`, Wp = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Xp = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Yp = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, qp = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Zp = `PhysicalMaterial material;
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
#endif`, Kp = `struct PhysicalMaterial {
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
}`, $p = `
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
#endif`, Jp = `#if defined( RE_IndirectDiffuse )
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
#endif`, Qp = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, jp = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, em = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, tm = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, nm = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, im = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, sm = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, rm = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, am = `#if defined( USE_POINTS_UV )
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
#endif`, om = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, lm = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, cm = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, hm = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, um = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, fm = `#ifdef USE_MORPHTARGETS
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
#endif`, dm = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, pm = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, mm = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, gm = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, ym = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, xm = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, vm = `#ifdef USE_NORMALMAP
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
#endif`, _m = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Mm = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Sm = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, bm = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Tm = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Em = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, Am = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Cm = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Rm = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, wm = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Im = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Pm = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Dm = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Lm = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Nm = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, Um = `float getShadowMask() {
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
}`, Fm = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Om = `#ifdef USE_SKINNING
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
#endif`, Bm = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, km = `#ifdef USE_SKINNING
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
#endif`, zm = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Gm = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Vm = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Hm = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, Wm = `#ifdef USE_TRANSMISSION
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
#endif`, Xm = `#ifdef USE_TRANSMISSION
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
#endif`, Ym = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, qm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Zm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Km = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, $m = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Jm = `uniform sampler2D t2D;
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
}`, Qm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, jm = `#ifdef ENVMAP_TYPE_CUBE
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
}`, eg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, tg = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, ng = `#include <common>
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
}`, ig = `#if DEPTH_PACKING == 3200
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
}`, sg = `#define DISTANCE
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
}`, rg = `#define DISTANCE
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
}`, ag = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, og = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, lg = `uniform float scale;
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
}`, cg = `uniform vec3 diffuse;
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
}`, hg = `#include <common>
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
}`, ug = `uniform vec3 diffuse;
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
}`, fg = `#define LAMBERT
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
}`, dg = `#define LAMBERT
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
}`, pg = `#define MATCAP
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
}`, mg = `#define MATCAP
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
}`, gg = `#define NORMAL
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
}`, yg = `#define NORMAL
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
}`, xg = `#define PHONG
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
}`, vg = `#define PHONG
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
}`, _g = `#define STANDARD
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
}`, Mg = `#define STANDARD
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
}`, Sg = `#define TOON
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
}`, bg = `#define TOON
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
}`, Tg = `uniform float size;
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
}`, Eg = `uniform vec3 diffuse;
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
}`, Ag = `#include <common>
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
}`, Cg = `uniform vec3 color;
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
}`, Rg = `uniform float rotation;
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
}`, wg = `uniform vec3 diffuse;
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
}`, He = { alphahash_fragment: Jd, alphahash_pars_fragment: Qd, alphamap_fragment: jd, alphamap_pars_fragment: ep, alphatest_fragment: tp, alphatest_pars_fragment: np,
 aomap_fragment: ip, aomap_pars_fragment: sp, batching_pars_vertex: rp, batching_vertex: ap, begin_vertex: op, beginnormal_vertex: lp, bsdfs: cp,
 iridescence_fragment: hp, bumpmap_pars_fragment: up, clipping_planes_fragment: fp, clipping_planes_pars_fragment: dp, clipping_planes_pars_vertex: pp,
 clipping_planes_vertex: mp, color_fragment: gp, color_pars_fragment: yp, color_pars_vertex: xp, color_vertex: vp, common: _p, cube_uv_reflection_fragment: Mp,
 defaultnormal_vertex: Sp, displacementmap_pars_vertex: bp, displacementmap_vertex: Tp, emissivemap_fragment: Ep, emissivemap_pars_fragment: Ap,
 colorspace_fragment: Cp, colorspace_pars_fragment: Rp, envmap_fragment: wp, envmap_common_pars_fragment: Ip, envmap_pars_fragment: Pp, envmap_pars_vertex: Dp,
 envmap_physical_pars_fragment: Hp, envmap_vertex: Lp, fog_vertex: Np, fog_pars_vertex: Up, fog_fragment: Fp, fog_pars_fragment: Op, gradientmap_pars_fragment: Bp,
 lightmap_pars_fragment: kp, lights_lambert_fragment: zp, lights_lambert_pars_fragment: Gp, lights_pars_begin: Vp, lights_toon_fragment: Wp,
 lights_toon_pars_fragment: Xp, lights_phong_fragment: Yp, lights_phong_pars_fragment: qp, lights_physical_fragment: Zp, lights_physical_pars_fragment: Kp,
 lights_fragment_begin: $p, lights_fragment_maps: Jp, lights_fragment_end: Qp, logdepthbuf_fragment: jp, logdepthbuf_pars_fragment: em, logdepthbuf_pars_vertex: tm,
 logdepthbuf_vertex: nm, map_fragment: im, map_pars_fragment: sm, map_particle_fragment: rm, map_particle_pars_fragment: am, metalnessmap_fragment: om,
 metalnessmap_pars_fragment: lm, morphinstance_vertex: cm, morphcolor_vertex: hm, morphnormal_vertex: um, morphtarget_pars_vertex: fm, morphtarget_vertex: dm,
 normal_fragment_begin: pm, normal_fragment_maps: mm, normal_pars_fragment: gm, normal_pars_vertex: ym, normal_vertex: xm, normalmap_pars_fragment: vm,
 clearcoat_normal_fragment_begin: _m, clearcoat_normal_fragment_maps: Mm, clearcoat_pars_fragment: Sm, iridescence_pars_fragment: bm, opaque_fragment: Tm,
 packing: Em, premultiplied_alpha_fragment: Am, project_vertex: Cm, dithering_fragment: Rm, dithering_pars_fragment: wm, roughnessmap_fragment: Im,
 roughnessmap_pars_fragment: Pm, shadowmap_pars_fragment: Dm, shadowmap_pars_vertex: Lm, shadowmap_vertex: Nm, shadowmask_pars_fragment: Um,
 skinbase_vertex: Fm, skinning_pars_vertex: Om, skinning_vertex: Bm, skinnormal_vertex: km, specularmap_fragment: zm, specularmap_pars_fragment: Gm,
 tonemapping_fragment: Vm, tonemapping_pars_fragment: Hm, transmission_fragment: Wm, transmission_pars_fragment: Xm, uv_pars_fragment: Ym, uv_pars_vertex: qm,
 uv_vertex: Zm, worldpos_vertex: Km, background_vert: $m, background_frag: Jm, backgroundCube_vert: Qm, backgroundCube_frag: jm, cube_vert: eg,
 cube_frag: tg, depth_vert: ng, depth_frag: ig, distanceRGBA_vert: sg, distanceRGBA_frag: rg, equirect_vert: ag, equirect_frag: og, linedashed_vert: lg,
 linedashed_frag: cg, meshbasic_vert: hg, meshbasic_frag: ug, meshlambert_vert: fg, meshlambert_frag: dg, meshmatcap_vert: pg, meshmatcap_frag: mg,
 meshnormal_vert: gg, meshnormal_frag: yg, meshphong_vert: xg, meshphong_frag: vg, meshphysical_vert: _g, meshphysical_frag: Mg, meshtoon_vert: Sg,
 meshtoon_frag: bg, points_vert: Tg, points_frag: Eg, shadow_vert: Ag, shadow_frag: Cg, sprite_vert: Rg, sprite_frag: wg }, me = { common: {
 diffuse: { value: new ce(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Ge() }, alphaMap: { value: null },
 alphaMapTransform: { value: new Ge() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Ge() } },
 envmap: { envMap: { value: null }, envMapRotation: { value: new Ge() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 },
 refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Ge() } }, lightmap: {
 lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Ge() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: {
 value: new Ge() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Ge() }, normalScale: {
 value: new j(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Ge() }, displacementScale: {
 value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Ge() } }, metalnessmap: {
 metalnessMap: { value: null }, metalnessMapTransform: { value: new Ge() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: {
 value: new Ge() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 },
 fogColor: { value: new ce(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [],
 properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {
}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [],
 properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [],
 properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] },
 spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {
} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {
}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [],
 properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {
}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new ce(16777215) }, opacity: { value: 1 }, size: {
 value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Ge() }, alphaTest: { value: 0 },
 uvTransform: { value: new Ge() } }, sprite: { diffuse: { value: new ce(16777215) }, opacity: { value: 1 }, center: { value: new j(0.5, 0.5) },
 rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Ge() }, alphaMap: { value: null }, alphaMapTransform: { value: new Ge() },
 alphaTest: { value: 0 } } }, On = { basic: { uniforms: Gt([me.common, me.specularmap, me.envmap, me.aomap, me.lightmap, me.fog]), vertexShader: He.meshbasic_vert,
 fragmentShader: He.meshbasic_frag }, lambert: { uniforms: Gt([me.common, me.specularmap, me.envmap, me.aomap, me.lightmap, me.emissivemap, me.bumpmap,
 me.normalmap, me.displacementmap, me.fog, me.lights, { emissive: { value: new ce(0) } }]), vertexShader: He.meshlambert_vert, fragmentShader: He.meshlambert_frag },
 phong: { uniforms: Gt([me.common, me.specularmap, me.envmap, me.aomap, me.lightmap, me.emissivemap, me.bumpmap, me.normalmap, me.displacementmap,
 me.fog, me.lights, { emissive: { value: new ce(0) }, specular: { value: new ce(1118481) }, shininess: { value: 30 } }]), vertexShader: He.meshphong_vert,
 fragmentShader: He.meshphong_frag }, standard: { uniforms: Gt([me.common, me.envmap, me.aomap, me.lightmap, me.emissivemap, me.bumpmap, me.normalmap,
 me.displacementmap, me.roughnessmap, me.metalnessmap, me.fog, me.lights, { emissive: { value: new ce(0) }, roughness: { value: 1 }, metalness: {
 value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: He.meshphysical_vert, fragmentShader: He.meshphysical_frag }, toon: { uniforms: Gt([me.common,
 me.aomap, me.lightmap, me.emissivemap, me.bumpmap, me.normalmap, me.displacementmap, me.gradientmap, me.fog, me.lights, { emissive: { value: new ce(0) } }]),
 vertexShader: He.meshtoon_vert, fragmentShader: He.meshtoon_frag }, matcap: { uniforms: Gt([me.common, me.bumpmap, me.normalmap, me.displacementmap,
 me.fog, { matcap: { value: null } }]), vertexShader: He.meshmatcap_vert, fragmentShader: He.meshmatcap_frag }, points: { uniforms: Gt([me.points,
 me.fog]), vertexShader: He.points_vert, fragmentShader: He.points_frag }, dashed: { uniforms: Gt([me.common, me.fog, { scale: { value: 1 },
 dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: He.linedashed_vert, fragmentShader: He.linedashed_frag }, depth: { uniforms: Gt([me.common,
 me.displacementmap]), vertexShader: He.depth_vert, fragmentShader: He.depth_frag }, normal: { uniforms: Gt([me.common, me.bumpmap, me.normalmap,
 me.displacementmap, { opacity: { value: 1 } }]), vertexShader: He.meshnormal_vert, fragmentShader: He.meshnormal_frag }, sprite: { uniforms: Gt([me.sprite,
 me.fog]), vertexShader: He.sprite_vert, fragmentShader: He.sprite_frag }, background: { uniforms: { uvTransform: { value: new Ge() }, t2D: {
 value: null }, backgroundIntensity: { value: 1 } }, vertexShader: He.background_vert, fragmentShader: He.background_frag }, backgroundCube: {
 uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: {
 value: new Ge() } }, vertexShader: He.backgroundCube_vert, fragmentShader: He.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null },
 tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: He.cube_vert, fragmentShader: He.cube_frag }, equirect: { uniforms: { tEquirect: {
 value: null } }, vertexShader: He.equirect_vert, fragmentShader: He.equirect_frag }, distanceRGBA: { uniforms: Gt([me.common, me.displacementmap,
 { referencePosition: { value: new R() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: He.distanceRGBA_vert, fragmentShader: He.distanceRGBA_frag },
 shadow: { uniforms: Gt([me.lights, me.fog, { color: { value: new ce(0) }, opacity: { value: 1 } }]), vertexShader: He.shadow_vert, fragmentShader: He.shadow_frag } };
On.physical = { uniforms: Gt([On.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Ge() },
 clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Ge() }, clearcoatNormalScale: { value: new j(1, 1) }, clearcoatRoughness: {
 value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Ge() }, dispersion: { value: 0 }, iridescence: {
 value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Ge() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: {
 value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Ge() },
 sheen: { value: 0 }, sheenColor: { value: new ce(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Ge() }, sheenRoughness: {
 value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Ge() }, transmission: { value: 0 }, transmissionMap: {
 value: null }, transmissionMapTransform: { value: new Ge() }, transmissionSamplerSize: { value: new j() }, transmissionSamplerMap: { value: null },
 thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Ge() }, attenuationDistance: { value: 0 }, attenuationColor: {
 value: new ce(0) }, specularColor: { value: new ce(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Ge() },
 specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Ge() }, anisotropyVector: {
 value: new j() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Ge() } }]), vertexShader: He.meshphysical_vert, fragmentShader: He.meshphysical_frag };
var ll = { r: 0, b: 0, g: 0 }, Oi = new cn(), Ig = new tt();
function Pg(i31, e, t, n, s, r, a) {
  let o = new ce(0), l = r === true ? 0 : 1, c, h, u = null, f = 0, d = null;
  function g(M) {
    let x = M.isScene === true ? M.background : null;
    return x && x.isTexture && (x = (M.backgroundBlurriness > 0 ? t : e).get(x)), x;
  }
  function y(M) {
    let x = false, C = g(M);
    C === null ? p(o, l) : C && C.isColor && (p(C, 1), x = true);
    let A = i31.xr.getEnvironmentBlendMode();
    A === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : A === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (i31.autoClear || x) && (n.buffers.depth.setTest(true),
 n.buffers.depth.setMask(true), n.buffers.color.setMask(true), i31.clear(i31.autoClearColor, i31.autoClearDepth, i31.autoClearStencil));
  }
  function m(M, x) {
    let C = g(x);
    C && (C.isCubeTexture || C.mapping === Ir) ? (h === void 0 && (h = new q(new vt(1, 1, 1), new ut({ name: "BackgroundCubeMaterial", uniforms: Fi(On.backgroundCube.uniforms),
 vertexShader: On.backgroundCube.vertexShader, fragmentShader: On.backgroundCube.fragmentShader, side: Ft, depthTest: false, depthWrite: false,
 fog: false, allowOverride: false })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(A,
 I, D) {
      this.matrixWorld.copyPosition(D.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), s.update(h)), Oi.copy(x.backgroundRotation), Oi.x *= -1, Oi.y *= -1, Oi.z *= -1, C.isCubeTexture && C.isRenderTargetTexture === false && (Oi.y *= -1,
 Oi.z *= -1), h.material.uniforms.envMap.value = C, h.material.uniforms.flipEnvMap.value = C.isCubeTexture && C.isRenderTargetTexture === false ? -1 : 1,
 h.material.uniforms.backgroundBlurriness.value = x.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = x.backgroundIntensity,
 h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(Oi)), h.material.toneMapped = $e.getTransfer(C.colorSpace) !== et,
 (u !== C || f !== C.version || d !== i31.toneMapping) && (h.material.needsUpdate = true, u = C, f = C.version, d = i31.toneMapping), h.layers.enableAll(),
 M.unshift(h, h.geometry, h.material, 0, 0, null)) : C && C.isTexture && (c === void 0 && (c = new q(new Un(2, 2), new ut({ name: "BackgroundMaterial",
 uniforms: Fi(On.background.uniforms), vertexShader: On.background.vertexShader, fragmentShader: On.background.fragmentShader, side: Yn, depthTest: false,
 depthWrite: false, fog: false, allowOverride: false })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {

      return this.uniforms.t2D.value;
    } }), s.update(c)), c.material.uniforms.t2D.value = C, c.material.uniforms.backgroundIntensity.value = x.backgroundIntensity, c.material.toneMapped = $e.getTransfer(C.colorSpace) !== et,
 C.matrixAutoUpdate === true && C.updateMatrix(), c.material.uniforms.uvTransform.value.copy(C.matrix), (u !== C || f !== C.version || d !== i31.toneMapping) && (c.material.needsUpdate = true,
 u = C, f = C.version, d = i31.toneMapping), c.layers.enableAll(), M.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function p(M, x) {
    M.getRGB(ll, Lc(i31)), n.buffers.color.setClear(ll.r, ll.g, ll.b, x, a);
  }
  function b() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose(), h = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return { getClearColor: function() {
    return o;
  }, setClearColor: function(M, x = 1) {
    o.set(M), l = x, p(o, l);
  }, getClearAlpha: function() {
    return l;
  }, setClearAlpha: function(M) {
    l = M, p(o, l);
  }, render: y, addToRenderList: m, dispose: b };
}
function Dg(i31, e) {
  let t = i31.getParameter(i31.MAX_VERTEX_ATTRIBS), n = {}, s = f(null), r = s, a = false;
  function o(_, P, F, k, H) {
    let Y = false, W = u(k, F, P);
    r !== W && (r = W, c(r.object)), Y = d(_, k, F, H), Y && g(_, k, F, H), H !== null && e.update(H, i31.ELEMENT_ARRAY_BUFFER), (Y || a) && (a = false,
 x(_, P, F, k), H !== null && i31.bindBuffer(i31.ELEMENT_ARRAY_BUFFER, e.get(H).buffer));
  }
  function l() {
    return i31.createVertexArray();
  }
  function c(_) {
    return i31.bindVertexArray(_);
  }
  function h(_) {
    return i31.deleteVertexArray(_);
  }
  function u(_, P, F) {
    let k = F.wireframe === true, H = n[_.id];
    H === void 0 && (H = {}, n[_.id] = H);
    let Y = H[P.id];
    Y === void 0 && (Y = {}, H[P.id] = Y);
    let W = Y[k];
    return W === void 0 && (W = f(l()), Y[k] = W), W;
  }
  function f(_) {
    let P = [], F = [], k = [];
    for (let H = 0; H < t; H++) P[H] = 0, F[H] = 0, k[H] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: P, enabledAttributes: F, attributeDivisors: k, object: _, attributes: {
}, index: null };
  }
  function d(_, P, F, k) {
    let H = r.attributes, Y = P.attributes, W = 0, ie = F.getAttributes();
    for (let V in ie) if (ie[V].location >= 0) {
      let ve = H[V], Se = Y[V];
      if (Se === void 0 && (V === "instanceMatrix" && _.instanceMatrix && (Se = _.instanceMatrix), V === "instanceColor" && _.instanceColor && (Se = _.instanceColor)),
 ve === void 0 || ve.attribute !== Se || Se && ve.data !== Se.data) return true;
      W++;
    }
    return r.attributesNum !== W || r.index !== k;
  }
  function g(_, P, F, k) {
    let H = {}, Y = P.attributes, W = 0, ie = F.getAttributes();
    for (let V in ie) if (ie[V].location >= 0) {
      let ve = Y[V];
      ve === void 0 && (V === "instanceMatrix" && _.instanceMatrix && (ve = _.instanceMatrix), V === "instanceColor" && _.instanceColor && (ve = _.instanceColor));
      let Se = {};
      Se.attribute = ve, ve && ve.data && (Se.data = ve.data), H[V] = Se, W++;
    }
    r.attributes = H, r.attributesNum = W, r.index = k;
  }
  function y() {
    let _ = r.newAttributes;
    for (let P = 0, F = _.length; P < F; P++) _[P] = 0;
  }
  function m(_) {
    p(_, 0);
  }
  function p(_, P) {
    let F = r.newAttributes, k = r.enabledAttributes, H = r.attributeDivisors;
    F[_] = 1, k[_] === 0 && (i31.enableVertexAttribArray(_), k[_] = 1), H[_] !== P && (i31.vertexAttribDivisor(_, P), H[_] = P);
  }
  function b() {
    let _ = r.newAttributes, P = r.enabledAttributes;
    for (let F = 0, k = P.length; F < k; F++) P[F] !== _[F] && (i31.disableVertexAttribArray(F), P[F] = 0);
  }
  function M(_, P, F, k, H, Y, W) {
    W === true ? i31.vertexAttribIPointer(_, P, F, H, Y) : i31.vertexAttribPointer(_, P, F, k, H, Y);
  }
  function x(_, P, F, k) {
    y();
    let H = k.attributes, Y = F.getAttributes(), W = P.defaultAttributeValues;
    for (let ie in Y) {
      let V = Y[ie];
      if (V.location >= 0) {
        let de = H[ie];
        if (de === void 0 && (ie === "instanceMatrix" && _.instanceMatrix && (de = _.instanceMatrix), ie === "instanceColor" && _.instanceColor && (de = _.instanceColor)),
 de !== void 0) {
          let ve = de.normalized, Se = de.itemSize, ze = e.get(de);
          if (ze === void 0) continue;
          let Je = ze.buffer, st = ze.type, Qe = ze.bytesPerElement, Z = st === i31.INT || st === i31.UNSIGNED_INT || de.gpuType === Ao;
          if (de.isInterleavedBufferAttribute) {
            let ne = de.data, Me = ne.stride, Pe = de.offset;
            if (ne.isInstancedInterleavedBuffer) {
              for (let Ee = 0; Ee < V.locationSize; Ee++) p(V.location + Ee, ne.meshPerAttribute);
              _.isInstancedMesh !== true && k._maxInstanceCount === void 0 && (k._maxInstanceCount = ne.meshPerAttribute * ne.count);
            } else for (let Ee = 0; Ee < V.locationSize; Ee++) m(V.location + Ee);
            i31.bindBuffer(i31.ARRAY_BUFFER, Je);
            for (let Ee = 0; Ee < V.locationSize; Ee++) M(V.location + Ee, Se / V.locationSize, st, ve, Me * Qe, (Pe + Se / V.locationSize * Ee) * Qe,
 Z);
          } else {
            if (de.isInstancedBufferAttribute) {
              for (let ne = 0; ne < V.locationSize; ne++) p(V.location + ne, de.meshPerAttribute);
              _.isInstancedMesh !== true && k._maxInstanceCount === void 0 && (k._maxInstanceCount = de.meshPerAttribute * de.count);
            } else for (let ne = 0; ne < V.locationSize; ne++) m(V.location + ne);
            i31.bindBuffer(i31.ARRAY_BUFFER, Je);
            for (let ne = 0; ne < V.locationSize; ne++) M(V.location + ne, Se / V.locationSize, st, ve, Se * Qe, Se / V.locationSize * ne * Qe,
 Z);
          }
        } else if (W !== void 0) {
          let ve = W[ie];
          if (ve !== void 0) switch (ve.length) {
            case 2:
              i31.vertexAttrib2fv(V.location, ve);
              break;
            case 3:
              i31.vertexAttrib3fv(V.location, ve);
              break;
            case 4:
              i31.vertexAttrib4fv(V.location, ve);
              break;
            default:
              i31.vertexAttrib1fv(V.location, ve);
          }
        }
      }
    }
    b();
  }
  function C() {
    D();
    for (let _ in n) {
      let P = n[_];
      for (let F in P) {
        let k = P[F];
        for (let H in k) h(k[H].object), delete k[H];
        delete P[F];
      }
      delete n[_];
    }
  }
  function A(_) {
    if (n[_.id] === void 0) return;
    let P = n[_.id];
    for (let F in P) {
      let k = P[F];
      for (let H in k) h(k[H].object), delete k[H];
      delete P[F];
    }
    delete n[_.id];
  }
  function I(_) {
    for (let P in n) {
      let F = n[P];
      if (F[_.id] === void 0) continue;
      let k = F[_.id];
      for (let H in k) h(k[H].object), delete k[H];
      delete F[_.id];
    }
  }
  function D() {
    S(), a = true, r !== s && (r = s, c(r.object));
  }
  function S() {
    s.geometry = null, s.program = null, s.wireframe = false;
  }
  return { setup: o, reset: D, resetDefaultState: S, dispose: C, releaseStatesOfGeometry: A, releaseStatesOfProgram: I, initAttributes: y, enableAttribute: m,
 disableUnusedAttributes: b };
}
function Lg(i31, e, t) {
  let n;
  function s(c) {
    n = c;
  }
  function r(c, h) {
    i31.drawArrays(n, c, h), t.update(h, n, 1);
  }
  function a(c, h, u) {
    u !== 0 && (i31.drawArraysInstanced(n, c, h, u), t.update(h, n, u));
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
      for (let y = 0; y < u; y++) g += h[y] * f[y];
      t.update(g, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function Ng(i31, e, t, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (e.has("EXT_texture_filter_anisotropic") === true) {
      let I = e.get("EXT_texture_filter_anisotropic");
      s = i31.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(I) {
    return !(I !== fn && n.convert(I) !== i31.getParameter(i31.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(I) {
    let D = I === un && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(I !== Tn && n.convert(I) !== i31.getParameter(i31.IMPLEMENTATION_COLOR_READ_TYPE) && I !== En && !D);
  }
  function l(I) {
    if (I === "highp") {
      if (i31.getShaderPrecisionFormat(i31.VERTEX_SHADER, i31.HIGH_FLOAT).precision > 0 && i31.getShaderPrecisionFormat(i31.FRAGMENT_SHADER,
 i31.HIGH_FLOAT).precision > 0) return "highp";
      I = "mediump";
    }
    return I === "mediump" && i31.getShaderPrecisionFormat(i31.VERTEX_SHADER, i31.MEDIUM_FLOAT).precision > 0 && i31.getShaderPrecisionFormat(i31.FRAGMENT_SHADER,
 i31.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp", h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  let u = t.logarithmicDepthBuffer === true, f = t.reversedDepthBuffer === true && e.has("EXT_clip_control"), d = i31.getParameter(i31.MAX_TEXTURE_IMAGE_UNITS),
 g = i31.getParameter(i31.MAX_VERTEX_TEXTURE_IMAGE_UNITS), y = i31.getParameter(i31.MAX_TEXTURE_SIZE), m = i31.getParameter(i31.MAX_CUBE_MAP_TEXTURE_SIZE),
 p = i31.getParameter(i31.MAX_VERTEX_ATTRIBS), b = i31.getParameter(i31.MAX_VERTEX_UNIFORM_VECTORS), M = i31.getParameter(i31.MAX_VARYING_VECTORS),
 x = i31.getParameter(i31.MAX_FRAGMENT_UNIFORM_VECTORS), C = g > 0, A = i31.getParameter(i31.MAX_SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: l, textureFormatReadable: a, textureTypeReadable: o, precision: c, logarithmicDepthBuffer: u,
 reversedDepthBuffer: f, maxTextures: d, maxVertexTextures: g, maxTextureSize: y, maxCubemapSize: m, maxAttributes: p, maxVertexUniforms: b,
 maxVaryings: M, maxFragmentUniforms: x, vertexTextures: C, maxSamples: A };
}
function Ug(i31) {
  let e = this, t = null, n = 0, s = false, r = false, a = new Cn(), o = new Ge(), l = { value: null, needsUpdate: false };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, f) {
    let d = u.length !== 0 || f || n !== 0 || s;
    return s = f, n = u.length, d;
  }, this.beginShadows = function() {
    r = true, h(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(u, f) {
    t = h(u, f, 0);
  }, this.setState = function(u, f, d) {
    let g = u.clippingPlanes, y = u.clipIntersection, m = u.clipShadows, p = i31.get(u);
    if (!s || g === null || g.length === 0 || r && !m) r ? h(null) : c();
    else {
      let b = r ? 0 : n, M = b * 4, x = p.clippingState || null;
      l.value = x, x = h(g, f, M, d);
      for (let C = 0; C !== M; ++C) x[C] = t[C];
      p.clippingState = x, this.numIntersection = y ? this.numPlanes : 0, this.numPlanes += b;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function h(u, f, d, g) {
    let y = u !== null ? u.length : 0, m = null;
    if (y !== 0) {
      if (m = l.value, g !== true || m === null) {
        let p = d + y * 4, b = f.matrixWorldInverse;
        o.getNormalMatrix(b), (m === null || m.length < p) && (m = new Float32Array(p));
        for (let M = 0, x = d; M !== y; ++M, x += 4) a.copy(u[M]).applyMatrix4(b, o), a.normal.toArray(m, x), m[x + 3] = a.constant;
      }
      l.value = m, l.needsUpdate = true;
    }
    return e.numPlanes = y, e.numIntersection = 0, m;
  }
}
function Fg(i31) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(a, o) {
    return o === bo ? a.mapping = Ni : o === To && (a.mapping = Ui), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      let o = a.mapping;
      if (o === bo || o === To) if (e.has(a)) {
        let l = e.get(a).texture;
        return t(l, a.mapping);
      } else {
        let l = a.image;
        if (l && l.height > 0) {
          let c = new Oa(l.height);
          return c.fromEquirectangularTexture(i31, a), e.set(a, c), a.addEventListener("dispose", s), t(c.texture, a.mapping);
        } else return null;
      }
    }
    return a;
  }
  function s(a) {
    let o = a.target;
    o.removeEventListener("dispose", s);
    let l = e.get(o);
    l !== void 0 && (e.delete(o), l.dispose());
  }
  function r() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: n, dispose: r };
}
var Cs = 4, Ou = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], zi = 20, Bc = new Li(), Bu = new ce(), kc = null, zc = 0, Gc = 0, Vc = false, ki = (1 + Math.sqrt(5)) / 2,
 As = 1 / ki, ku = [new R(-ki, As, 0), new R(ki, As, 0), new R(-As, 0, ki), new R(As, 0, ki), new R(0, ki, -As), new R(0, ki, As), new R(-1,
 1, -1), new R(1, 1, -1), new R(-1, 1, 1), new R(1, 1, 1)], Og = new R(), ws = class {
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [],
 this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  fromScene(e, t = 0, n = 0.1, s = 100, r = {}) {
    let { size: a = 256, position: o = Og } = r;
    kc = this._renderer.getRenderTarget(), zc = this._renderer.getActiveCubeFace(), Gc = this._renderer.getActiveMipmapLevel(), Vc = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false, this._setSize(a);
    let l = this._allocateTargets();
    return l.depthBuffer = true, this._sceneToCubeUV(e, n, s, l, o), t > 0 && this._blur(l, 0, 0, t), this._applyPMREM(l), this._cleanup(l),
 l;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Vu(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Gu(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(kc, zc, Gc), this._renderer.xr.enabled = Vc, e.scissorTest = false, cl(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === Ni || e.mapping === Ui ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4),
 kc = this._renderer.getRenderTarget(), zc = this._renderer.getActiveCubeFace(), Gc = this._renderer.getActiveMipmapLevel(), Vc = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false;
    let n = t || this._allocateTargets();
    return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    let e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = { magFilter: vn, minFilter: vn, generateMipmaps: false, type: un,
 format: fn, colorSpace: Ci, depthBuffer: false }, s = zu(e, t, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = zu(e, t, n);
      let { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Bg(r)), this._blurMaterial = kg(r, e, t);
    }
    return s;
  }
  _compileMaterial(e) {
    let t = new q(this._lodPlanes[0], e);
    this._renderer.compile(t, Bc);
  }
  _sceneToCubeUV(e, t, n, s, r) {
    let l = new Ut(90, 1, t, n), c = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], u = this._renderer, f = u.autoClear, d = u.toneMapping;
    u.getClearColor(Bu), u.toneMapping = $n, u.autoClear = false, u.state.buffers.depth.getReversed() && (u.setRenderTarget(s), u.clearDepth(),
 u.setRenderTarget(null));
    let y = new at({ name: "PMREM.Background", side: Ft, depthWrite: false, depthTest: false }), m = new q(new vt(), y), p = false, b = e.background;
    b ? b.isColor && (y.color.copy(b), e.background = null, p = true) : (y.color.copy(Bu), p = true);
    for (let M = 0; M < 6; M++) {
      let x = M % 3;
      x === 0 ? (l.up.set(0, c[M], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x + h[M], r.y, r.z)) : x === 1 ? (l.up.set(0, 0, c[M]), l.position.set(r.x,
 r.y, r.z), l.lookAt(r.x, r.y + h[M], r.z)) : (l.up.set(0, c[M], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y, r.z + h[M]));
      let C = this._cubeSize;
      cl(s, x * C, M > 2 ? C : 0, C, C), u.setRenderTarget(s), p && u.render(m, l), u.render(e, l);
    }
    m.geometry.dispose(), m.material.dispose(), u.toneMapping = d, u.autoClear = f, e.background = b;
  }
  _textureToCubeUV(e, t) {
    let n = this._renderer, s = e.mapping === Ni || e.mapping === Ui;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = Vu()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Gu());
    let r = s ? this._cubemapMaterial : this._equirectMaterial, a = new q(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = e;
    let l = this._cubeSize;
    cl(t, 0, 0, 3 * l, 2 * l), n.setRenderTarget(t), n.render(a, Bc);
  }
  _applyPMREM(e) {
    let t = this._renderer, n = t.autoClear;
    t.autoClear = false;
    let s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      let a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = ku[(s - r - 1) % ku.length];
      this._blur(e, r - 1, r, a, o);
    }
    t.autoClear = n;
  }
  _blur(e, t, n, s, r) {
    let a = this._pingPongRenderTarget;
    this._halfBlur(e, a, t, n, s, "latitudinal", r), this._halfBlur(a, e, n, n, s, "longitudinal", r);
  }
  _halfBlur(e, t, n, s, r, a, o) {
    let l = this._renderer, c = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
    let h = 3, u = new q(this._lodPlanes[s], c), f = c.uniforms, d = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * d) : 2 * Math.PI / (2 * zi - 1),
 y = r / g, m = isFinite(r) ? 1 + Math.floor(h * y) : zi;
    m > zi && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zi}`);
    let p = [], b = 0;
    for (let I = 0; I < zi; ++I) {
      let D = I / y, S = Math.exp(-D * D / 2);
      p.push(S), I === 0 ? b += S : I < m && (b += 2 * S);
    }
    for (let I = 0; I < p.length; I++) p[I] = p[I] / b;
    f.envMap.value = e.texture, f.samples.value = m, f.weights.value = p, f.latitudinal.value = a === "latitudinal", o && (f.poleAxis.value = o);
    let { _lodMax: M } = this;
    f.dTheta.value = g, f.mipInt.value = M - n;
    let x = this._sizeLods[s], C = 3 * x * (s > M - Cs ? s - M + Cs : 0), A = 4 * (this._cubeSize - x);
    cl(t, C, A, 3 * x, 2 * x), l.setRenderTarget(t), l.render(u, Bc);
  }
};
function Bg(i31) {
  let e = [], t = [], n = [], s = i31, r = i31 - Cs + 1 + Ou.length;
  for (let a = 0; a < r; a++) {
    let o = Math.pow(2, s);
    t.push(o);
    let l = 1 / o;
    a > i31 - Cs ? l = Ou[a - i31 + Cs - 1] : a === 0 && (l = 0), n.push(l);
    let c = 1 / (o - 2), h = -c, u = 1 + c, f = [h, h, u, h, u, u, h, h, u, u, h, u], d = 6, g = 6, y = 3, m = 2, p = 1, b = new Float32Array(y * g * d),
 M = new Float32Array(m * g * d), x = new Float32Array(p * g * d);
    for (let A = 0; A < d; A++) {
      let I = A % 3 * 2 / 3 - 1, D = A > 2 ? 0 : -1, S = [I, D, 0, I + 2 / 3, D, 0, I + 2 / 3, D + 1, 0, I, D, 0, I + 2 / 3, D + 1, 0, I, D + 1,
 0];
      b.set(S, y * g * A), M.set(f, m * g * A);
      let _ = [A, A, A, A, A, A];
      x.set(_, p * g * A);
    }
    let C = new mt();
    C.setAttribute("position", new Et(b, y)), C.setAttribute("uv", new Et(M, m)), C.setAttribute("faceIndex", new Et(x, p)), e.push(C), s > Cs && s--;
  }
  return { lodPlanes: e, sizeLods: t, sigmas: n };
}
function zu(i31, e, t) {
  let n = new zt(i31, e, t);
  return n.texture.mapping = Ir, n.texture.name = "PMREM.cubeUv", n.scissorTest = true, n;
}
function cl(i31, e, t, n, s) {
  i31.viewport.set(e, t, n, s), i31.scissor.set(e, t, n, s);
}
function kg(i31, e, t) {
  let n = new Float32Array(zi), s = new R(0, 1, 0);
  return new ut({ name: "SphericalGaussianBlur", defines: { n: zi, CUBEUV_TEXEL_WIDTH: 1 / e, CUBEUV_TEXEL_HEIGHT: 1 / t, CUBEUV_MAX_MIP: `${i31}.0` },
 uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: {
 value: 0 }, poleAxis: { value: s } }, vertexShader: Qc(), fragmentShader: `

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
function Gu() {
  return new ut({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: Qc(), fragmentShader: `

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
function Vu() {
  return new ut({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: Qc(), fragmentShader: `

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
function Qc() {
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
function zg(i31) {
  let e = /* @__PURE__ */ new WeakMap(), t = null;
  function n(o) {
    if (o && o.isTexture) {
      let l = o.mapping, c = l === bo || l === To, h = l === Ni || l === Ui;
      if (c || h) {
        let u = e.get(o), f = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== f) return t === null && (t = new ws(i31)), u = c ? t.fromEquirectangular(o, u) : t.fromCubemap(o,
 u), u.texture.pmremVersion = o.pmremVersion, e.set(o, u), u.texture;
        if (u !== void 0) return u.texture;
        {
          let d = o.image;
          return c && d && d.height > 0 || h && d && s(d) ? (t === null && (t = new ws(i31)), u = c ? t.fromEquirectangular(o) : t.fromCubemap(o),
 u.texture.pmremVersion = o.pmremVersion, e.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return o;
  }
  function s(o) {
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
function Gg(i31) {
  let e = {};
  function t(n) {
    if (e[n] !== void 0) return e[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i31.getExtension("WEBGL_depth_texture") || i31.getExtension("MOZ_WEBGL_depth_texture") || i31.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i31.getExtension("EXT_texture_filter_anisotropic") || i31.getExtension("MOZ_EXT_texture_filter_anisotropic") || i31.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i31.getExtension("WEBGL_compressed_texture_s3tc") || i31.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i31.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i31.getExtension("WEBGL_compressed_texture_pvrtc") || i31.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i31.getExtension(n);
    }
    return e[n] = s, s;
  }
  return { has: function(n) {
    return t(n) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"),
 t("WEBGL_render_shared_exponent");
  }, get: function(n) {
    let s = t(n);
    return s === null && cs("THREE.WebGLRenderer: " + n + " extension not supported."), s;
  } };
}
function Vg(i31, e, t, n) {
  let s = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    let f = u.target;
    f.index !== null && e.remove(f.index);
    for (let g in f.attributes) e.remove(f.attributes[g]);
    f.removeEventListener("dispose", a), delete s[f.id];
    let d = r.get(f);
    d && (e.remove(d), r.delete(f)), n.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === true && delete f._maxInstanceCount, t.memory.geometries--;
  }
  function o(u, f) {
    return s[f.id] === true || (f.addEventListener("dispose", a), s[f.id] = true, t.memory.geometries++), f;
  }
  function l(u) {
    let f = u.attributes;
    for (let d in f) e.update(f[d], i31.ARRAY_BUFFER);
  }
  function c(u) {
    let f = [], d = u.index, g = u.attributes.position, y = 0;
    if (d !== null) {
      let b = d.array;
      y = d.version;
      for (let M = 0, x = b.length; M < x; M += 3) {
        let C = b[M + 0], A = b[M + 1], I = b[M + 2];
        f.push(C, A, A, I, I, C);
      }
    } else if (g !== void 0) {
      let b = g.array;
      y = g.version;
      for (let M = 0, x = b.length / 3 - 1; M < x; M += 3) {
        let C = M + 0, A = M + 1, I = M + 2;
        f.push(C, A, A, I, I, C);
      }
    } else return;
    let m = new (Dc(f) ? sr : ir)(f, 1);
    m.version = y;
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
function Hg(i31, e, t) {
  let n;
  function s(f) {
    n = f;
  }
  let r, a;
  function o(f) {
    r = f.type, a = f.bytesPerElement;
  }
  function l(f, d) {
    i31.drawElements(n, d, r, f * a), t.update(d, n, 1);
  }
  function c(f, d, g) {
    g !== 0 && (i31.drawElementsInstanced(n, d, r, f * a, g), t.update(d, n, g));
  }
  function h(f, d, g) {
    if (g === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, d, 0, r, f, 0, g);
    let m = 0;
    for (let p = 0; p < g; p++) m += d[p];
    t.update(m, n, 1);
  }
  function u(f, d, g, y) {
    if (g === 0) return;
    let m = e.get("WEBGL_multi_draw");
    if (m === null) for (let p = 0; p < f.length; p++) c(f[p] / a, d[p], y[p]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, d, 0, r, f, 0, y, 0, g);
      let p = 0;
      for (let b = 0; b < g; b++) p += d[b] * y[b];
      t.update(p, n, 1);
    }
  }
  this.setMode = s, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function Wg(i31) {
  let e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, a, o) {
    switch (t.calls++, a) {
      case i31.TRIANGLES:
        t.triangles += o * (r / 3);
        break;
      case i31.LINES:
        t.lines += o * (r / 2);
        break;
      case i31.LINE_STRIP:
        t.lines += o * (r - 1);
        break;
      case i31.LINE_LOOP:
        t.lines += o * r;
        break;
      case i31.POINTS:
        t.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: true, reset: s, update: n };
}
function Xg(i31, e, t) {
  let n = /* @__PURE__ */ new WeakMap(), s = new rt();
  function r(a, o, l) {
    let c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0,
 f = n.get(o);
    if (f === void 0 || f.count !== u) {
      let S = function() {
        I.dispose(), n.delete(o), o.removeEventListener("dispose", S);
      };
      f !== void 0 && f.texture.dispose();
      let d = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, y = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [],
 p = o.morphAttributes.normal || [], b = o.morphAttributes.color || [], M = 0;
      d === true && (M = 1), g === true && (M = 2), y === true && (M = 3);
      let x = o.attributes.position.count * M, C = 1;
      x > e.maxTextureSize && (C = Math.ceil(x / e.maxTextureSize), x = e.maxTextureSize);
      let A = new Float32Array(x * C * 4 * u), I = new tr(A, x, C, u);
      I.type = En, I.needsUpdate = true;
      let D = M * 4;
      for (let _ = 0; _ < u; _++) {
        let P = m[_], F = p[_], k = b[_], H = x * C * 4 * _;
        for (let Y = 0; Y < P.count; Y++) {
          let W = Y * D;
          d === true && (s.fromBufferAttribute(P, Y), A[H + W + 0] = s.x, A[H + W + 1] = s.y, A[H + W + 2] = s.z, A[H + W + 3] = 0), g === true && (s.fromBufferAttribute(F,
 Y), A[H + W + 4] = s.x, A[H + W + 5] = s.y, A[H + W + 6] = s.z, A[H + W + 7] = 0), y === true && (s.fromBufferAttribute(k, Y), A[H + W + 8] = s.x,
 A[H + W + 9] = s.y, A[H + W + 10] = s.z, A[H + W + 11] = k.itemSize === 4 ? s.w : 1);
        }
      }
      f = { count: u, texture: I, size: new j(x, C) }, n.set(o, f), o.addEventListener("dispose", S);
    }
    if (a.isInstancedMesh === true && a.morphTexture !== null) l.getUniforms().setValue(i31, "morphTexture", a.morphTexture, t);
    else {
      let d = 0;
      for (let y = 0; y < c.length; y++) d += c[y];
      let g = o.morphTargetsRelative ? 1 : 1 - d;
      l.getUniforms().setValue(i31, "morphTargetBaseInfluence", g), l.getUniforms().setValue(i31, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i31, "morphTargetsTexture", f.texture, t), l.getUniforms().setValue(i31, "morphTargetsTextureSize", f.size);
  }
  return { update: r };
}
function Yg(i31, e, t, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(l) {
    let c = n.render.frame, h = l.geometry, u = e.get(l, h);
    if (s.get(u) !== c && (e.update(u), s.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === false && l.addEventListener("dispose",
 o), s.get(l) !== c && (t.update(l.instanceMatrix, i31.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, i31.ARRAY_BUFFER),
 s.set(l, c))), l.isSkinnedMesh) {
      let f = l.skeleton;
      s.get(f) !== c && (f.update(), s.set(f, c));
    }
    return u;
  }
  function a() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function o(l) {
    let c = l.target;
    c.removeEventListener("dispose", o), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
  }
  return { update: r, dispose: a };
}
var lf = new Wt(), Hu = new ur(1, 1), cf = new tr(), hf = new Ua(), uf = new ar(), Wu = [], Xu = [], Yu = new Float32Array(16), qu = new Float32Array(9),
 Zu = new Float32Array(4);
function Is(i31, e, t) {
  let n = i31[0];
  if (n <= 0 || n > 0) return i31;
  let s = e * t, r = Wu[s];
  if (r === void 0 && (r = new Float32Array(s), Wu[s] = r), e !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== e; ++a) o += t, i31[a].toArray(r, o);
  }
  return r;
}
function It(i31, e) {
  if (i31.length !== e.length) return false;
  for (let t = 0, n = i31.length; t < n; t++) if (i31[t] !== e[t]) return false;
  return true;
}
function Pt(i31, e) {
  for (let t = 0, n = e.length; t < n; t++) i31[t] = e[t];
}
function fl(i31, e) {
  let t = Xu[e];
  t === void 0 && (t = new Int32Array(e), Xu[e] = t);
  for (let n = 0; n !== e; ++n) t[n] = i31.allocateTextureUnit();
  return t;
}
function qg(i31, e) {
  let t = this.cache;
  t[0] !== e && (i31.uniform1f(this.addr, e), t[0] = e);
}
function Zg(i31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i31.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (It(t, e)) return;
    i31.uniform2fv(this.addr, e), Pt(t, e);
  }
}
function Kg(i31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i31.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i31.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g,
 t[2] = e.b);
  else {
    if (It(t, e)) return;
    i31.uniform3fv(this.addr, e), Pt(t, e);
  }
}
function $g(i31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i31.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (It(t, e)) return;
    i31.uniform4fv(this.addr, e), Pt(t, e);
  }
}
function Jg(i31, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (It(t, e)) return;
    i31.uniformMatrix2fv(this.addr, false, e), Pt(t, e);
  } else {
    if (It(t, n)) return;
    Zu.set(n), i31.uniformMatrix2fv(this.addr, false, Zu), Pt(t, n);
  }
}
function Qg(i31, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (It(t, e)) return;
    i31.uniformMatrix3fv(this.addr, false, e), Pt(t, e);
  } else {
    if (It(t, n)) return;
    qu.set(n), i31.uniformMatrix3fv(this.addr, false, qu), Pt(t, n);
  }
}
function jg(i31, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (It(t, e)) return;
    i31.uniformMatrix4fv(this.addr, false, e), Pt(t, e);
  } else {
    if (It(t, n)) return;
    Yu.set(n), i31.uniformMatrix4fv(this.addr, false, Yu), Pt(t, n);
  }
}
function e0(i31, e) {
  let t = this.cache;
  t[0] !== e && (i31.uniform1i(this.addr, e), t[0] = e);
}
function t0(i31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i31.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (It(t, e)) return;
    i31.uniform2iv(this.addr, e), Pt(t, e);
  }
}
function n0(i31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i31.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (It(t, e)) return;
    i31.uniform3iv(this.addr, e), Pt(t, e);
  }
}
function i0(i31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i31.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (It(t, e)) return;
    i31.uniform4iv(this.addr, e), Pt(t, e);
  }
}
function s0(i31, e) {
  let t = this.cache;
  t[0] !== e && (i31.uniform1ui(this.addr, e), t[0] = e);
}
function r0(i31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i31.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (It(t, e)) return;
    i31.uniform2uiv(this.addr, e), Pt(t, e);
  }
}
function a0(i31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i31.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (It(t, e)) return;
    i31.uniform3uiv(this.addr, e), Pt(t, e);
  }
}
function o0(i31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i31.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (It(t, e)) return;
    i31.uniform4uiv(this.addr, e), Pt(t, e);
  }
}
function l0(i31, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i31.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i31.SAMPLER_2D_SHADOW ? (Hu.compareFunction = Ic, r = Hu) : r = lf, t.setTexture2D(e || r, s);
}
function c0(i31, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i31.uniform1i(this.addr, s), n[0] = s), t.setTexture3D(e || hf, s);
}
function h0(i31, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i31.uniform1i(this.addr, s), n[0] = s), t.setTextureCube(e || uf, s);
}
function u0(i31, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i31.uniform1i(this.addr, s), n[0] = s), t.setTexture2DArray(e || cf, s);
}
function f0(i31) {
  switch (i31) {
    case 5126:
      return qg;
    case 35664:
      return Zg;
    case 35665:
      return Kg;
    case 35666:
      return $g;
    case 35674:
      return Jg;
    case 35675:
      return Qg;
    case 35676:
      return jg;
    case 5124:
    case 35670:
      return e0;
    case 35667:
    case 35671:
      return t0;
    case 35668:
    case 35672:
      return n0;
    case 35669:
    case 35673:
      return i0;
    case 5125:
      return s0;
    case 36294:
      return r0;
    case 36295:
      return a0;
    case 36296:
      return o0;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return l0;
    case 35679:
    case 36299:
    case 36307:
      return c0;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return h0;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return u0;
  }
}
function d0(i31, e) {
  i31.uniform1fv(this.addr, e);
}
function p0(i31, e) {
  let t = Is(e, this.size, 2);
  i31.uniform2fv(this.addr, t);
}
function m0(i31, e) {
  let t = Is(e, this.size, 3);
  i31.uniform3fv(this.addr, t);
}
function g0(i31, e) {
  let t = Is(e, this.size, 4);
  i31.uniform4fv(this.addr, t);
}
function y0(i31, e) {
  let t = Is(e, this.size, 4);
  i31.uniformMatrix2fv(this.addr, false, t);
}
function x0(i31, e) {
  let t = Is(e, this.size, 9);
  i31.uniformMatrix3fv(this.addr, false, t);
}
function v0(i31, e) {
  let t = Is(e, this.size, 16);
  i31.uniformMatrix4fv(this.addr, false, t);
}
function _0(i31, e) {
  i31.uniform1iv(this.addr, e);
}
function M0(i31, e) {
  i31.uniform2iv(this.addr, e);
}
function S0(i31, e) {
  i31.uniform3iv(this.addr, e);
}
function b0(i31, e) {
  i31.uniform4iv(this.addr, e);
}
function T0(i31, e) {
  i31.uniform1uiv(this.addr, e);
}
function E0(i31, e) {
  i31.uniform2uiv(this.addr, e);
}
function A0(i31, e) {
  i31.uniform3uiv(this.addr, e);
}
function C0(i31, e) {
  i31.uniform4uiv(this.addr, e);
}
function R0(i31, e, t) {
  let n = this.cache, s = e.length, r = fl(t, s);
  It(n, r) || (i31.uniform1iv(this.addr, r), Pt(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture2D(e[a] || lf, r[a]);
}
function w0(i31, e, t) {
  let n = this.cache, s = e.length, r = fl(t, s);
  It(n, r) || (i31.uniform1iv(this.addr, r), Pt(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture3D(e[a] || hf, r[a]);
}
function I0(i31, e, t) {
  let n = this.cache, s = e.length, r = fl(t, s);
  It(n, r) || (i31.uniform1iv(this.addr, r), Pt(n, r));
  for (let a = 0; a !== s; ++a) t.setTextureCube(e[a] || uf, r[a]);
}
function P0(i31, e, t) {
  let n = this.cache, s = e.length, r = fl(t, s);
  It(n, r) || (i31.uniform1iv(this.addr, r), Pt(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture2DArray(e[a] || cf, r[a]);
}
function D0(i31) {
  switch (i31) {
    case 5126:
      return d0;
    case 35664:
      return p0;
    case 35665:
      return m0;
    case 35666:
      return g0;
    case 35674:
      return y0;
    case 35675:
      return x0;
    case 35676:
      return v0;
    case 5124:
    case 35670:
      return _0;
    case 35667:
    case 35671:
      return M0;
    case 35668:
    case 35672:
      return S0;
    case 35669:
    case 35673:
      return b0;
    case 5125:
      return T0;
    case 36294:
      return E0;
    case 36295:
      return A0;
    case 36296:
      return C0;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return R0;
    case 35679:
    case 36299:
    case 36307:
      return w0;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return I0;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return P0;
  }
}
var Wc = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = f0(t.type);
  }
}, Xc = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = D0(t.type);
  }
}, Yc = class {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    let s = this.seq;
    for (let r = 0, a = s.length; r !== a; ++r) {
      let o = s[r];
      o.setValue(e, t[o.id], n);
    }
  }
}, Hc = /(\w+)(\])?(\[|\.)?/g;
function Ku(i31, e) {
  i31.seq.push(e), i31.map[e.id] = e;
}
function L0(i31, e, t) {
  let n = i31.name, s = n.length;
  for (Hc.lastIndex = 0; ; ) {
    let r = Hc.exec(n), a = Hc.lastIndex, o = r[1], l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === s) {
      Ku(t, c === void 0 ? new Wc(o, i31, e) : new Xc(o, i31, e));
      break;
    } else {
      let u = t.map[o];
      u === void 0 && (u = new Yc(o), Ku(t, u)), t = u;
    }
  }
}
var Rs = class {
  constructor(e, t) {
    this.seq = [], this.map = {};
    let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      let r = e.getActiveUniform(t, s), a = e.getUniformLocation(t, r.name);
      L0(r, a, this);
    }
  }
  setValue(e, t, n, s) {
    let r = this.map[t];
    r !== void 0 && r.setValue(e, n, s);
  }
  setOptional(e, t, n) {
    let s = t[n];
    s !== void 0 && this.setValue(e, n, s);
  }
  static upload(e, t, n, s) {
    for (let r = 0, a = t.length; r !== a; ++r) {
      let o = t[r], l = n[o.id];
      l.needsUpdate !== false && o.setValue(e, l.value, s);
    }
  }
  static seqWithValue(e, t) {
    let n = [];
    for (let s = 0, r = e.length; s !== r; ++s) {
      let a = e[s];
      a.id in t && n.push(a);
    }
    return n;
  }
};
function $u(i31, e, t) {
  let n = i31.createShader(e);
  return i31.shaderSource(n, t), i31.compileShader(n), n;
}
var N0 = 37297, U0 = 0;
function F0(i31, e) {
  let t = i31.split(`
`), n = [], s = Math.max(e - 6, 0), r = Math.min(e + 6, t.length);
  for (let a = s; a < r; a++) {
    let o = a + 1;
    n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
  }
  return n.join(`
`);
}
var Ju = new Ge();
function O0(i31) {
  $e._getMatrix(Ju, $e.workingColorSpace, i31);
  let e = `mat3( ${Ju.elements.map((t) => t.toFixed(4))} )`;
  switch ($e.getTransfer(i31)) {
    case Qs:
      return [e, "LinearTransferOETF"];
    case et:
      return [e, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i31), [e, "LinearTransferOETF"];
  }
}
function Qu(i31, e, t) {
  let n = i31.getShaderParameter(e, i31.COMPILE_STATUS), r = (i31.getShaderInfoLog(e) || "").trim();
  if (n && r === "") return "";
  let a = /ERROR: 0:(\d+)/.exec(r);
  if (a) {
    let o = parseInt(a[1]);
    return t.toUpperCase() + `

` + r + `

` + F0(i31.getShaderSource(e), o);
  } else return r;
}
function B0(i31, e) {
  let t = O0(e);
  return [`vec4 ${i31}( vec4 value ) {`, `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`, "}"].join(`
`);
}
function k0(i31, e) {
  let t;
  switch (e) {
    case yo:
      t = "Linear";
      break;
    case xo:
      t = "Reinhard";
      break;
    case vo:
      t = "Cineon";
      break;
    case Ms:
      t = "ACESFilmic";
      break;
    case Mo:
      t = "AgX";
      break;
    case So:
      t = "Neutral";
      break;
    case _o:
      t = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
  }
  return "vec3 " + i31 + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
var hl = new R();
function z0() {
  $e.getLuminanceCoefficients(hl);
  let i31 = hl.x.toFixed(4), e = hl.y.toFixed(4), t = hl.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i31}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function G0(i31) {
  return [i31.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i31.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Fr).join(`
`);
}
function V0(i31) {
  let e = [];
  for (let t in i31) {
    let n = i31[t];
    n !== false && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function H0(i31, e) {
  let t = {}, n = i31.getProgramParameter(e, i31.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    let r = i31.getActiveAttrib(e, s), a = r.name, o = 1;
    r.type === i31.FLOAT_MAT2 && (o = 2), r.type === i31.FLOAT_MAT3 && (o = 3), r.type === i31.FLOAT_MAT4 && (o = 4), t[a] = { type: r.type,
 location: i31.getAttribLocation(e, a), locationSize: o };
  }
  return t;
}
function Fr(i31) {
  return i31 !== "";
}
function ju(i31, e) {
  let t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i31.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,
 t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
 e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,
 e.numPointLightShadows);
}
function ef(i31, e) {
  return i31.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
var W0 = /^[ \t]*#include +<([\w\d./]+)>/gm;
function qc(i31) {
  return i31.replace(W0, Y0);
}
var X0 = /* @__PURE__ */ new Map();
function Y0(i31, e) {
  let t = He[e];
  if (t === void 0) {
    let n = X0.get(e);
    if (n !== void 0) t = He[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
    else throw new Error("Can not resolve #include <" + e + ">");
  }
  return qc(t);
}
var q0 = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function tf(i31) {
  return i31.replace(q0, Z0);
}
function Z0(i31, e, t, n) {
  let s = "";
  for (let r = parseInt(e); r < parseInt(t); r++) s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function nf(i31) {
  let e = `precision ${i31.precision} float;
	precision ${i31.precision} int;
	precision ${i31.precision} sampler2D;
	precision ${i31.precision} samplerCube;
	precision ${i31.precision} sampler3D;
	precision ${i31.precision} sampler2DArray;
	precision ${i31.precision} sampler2DShadow;
	precision ${i31.precision} samplerCubeShadow;
	precision ${i31.precision} sampler2DArrayShadow;
	precision ${i31.precision} isampler2D;
	precision ${i31.precision} isampler3D;
	precision ${i31.precision} isamplerCube;
	precision ${i31.precision} isampler2DArray;
	precision ${i31.precision} usampler2D;
	precision ${i31.precision} usampler3D;
	precision ${i31.precision} usamplerCube;
	precision ${i31.precision} usampler2DArray;
	`;
  return i31.precision === "highp" ? e += `
#define HIGH_PRECISION` : i31.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : i31.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
function K0(i31) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return i31.shadowMapType === vc ? e = "SHADOWMAP_TYPE_PCF" : i31.shadowMapType === $h ? e = "SHADOWMAP_TYPE_PCF_SOFT" : i31.shadowMapType === Fn && (e = "SHADOWMAP_TYPE_VSM"),
 e;
}
function $0(i31) {
  let e = "ENVMAP_TYPE_CUBE";
  if (i31.envMap) switch (i31.envMapMode) {
    case Ni:
    case Ui:
      e = "ENVMAP_TYPE_CUBE";
      break;
    case Ir:
      e = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return e;
}
function J0(i31) {
  let e = "ENVMAP_MODE_REFLECTION";
  return i31.envMap && i31.envMapMode === Ui && (e = "ENVMAP_MODE_REFRACTION"), e;
}
function Q0(i31) {
  let e = "ENVMAP_BLENDING_NONE";
  if (i31.envMap) switch (i31.combine) {
    case go:
      e = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case mu:
      e = "ENVMAP_BLENDING_MIX";
      break;
    case gu:
      e = "ENVMAP_BLENDING_ADD";
      break;
  }
  return e;
}
function j0(i31) {
  let e = i31.envMapCubeUVHeight;
  if (e === null) return null;
  let t = Math.log2(e) - 2, n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: n, maxMip: t };
}
function ey(i31, e, t, n) {
  let s = i31.getContext(), r = t.defines, a = t.vertexShader, o = t.fragmentShader, l = K0(t), c = $0(t), h = J0(t), u = Q0(t), f = j0(t), d = G0(t),
 g = V0(r), y = s.createProgram(), m, p, b = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (m = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(Fr).join(`
`), m.length > 0 && (m += `
`), p = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(Fr).join(`
`), p.length > 0 && (p += `
`)) : (m = [nf(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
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
`].filter(Fr).join(`
`), p = [nf(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.useFog && t.fog ? "#define USE_FOG" : "",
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
 "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== $n ? "#define TONE_MAPPING" : "", t.toneMapping !== $n ? He.tonemapping_pars_fragment : "",
 t.toneMapping !== $n ? k0("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", He.colorspace_pars_fragment,
 B0("linearToOutputTexel", t.outputColorSpace), z0(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(Fr).join(`
`)), a = qc(a), a = ju(a, t), a = ef(a, t), o = qc(o), o = ju(o, t), o = ef(o, t), a = tf(a), o = tf(o), t.isRawShaderMaterial !== true && (b = `#version 300 es
`, m = [d, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + m, p = ["#define varying in", t.glslVersion === Pc ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === Pc ? "" : "#define gl_FragColor pc_fragColor",
 "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod",
 "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad",
 "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + p);
  let M = b + m + a, x = b + p + o, C = $u(s, s.VERTEX_SHADER, M), A = $u(s, s.FRAGMENT_SHADER, x);
  s.attachShader(y, C), s.attachShader(y, A), t.index0AttributeName !== void 0 ? s.bindAttribLocation(y, 0, t.index0AttributeName) : t.morphTargets === true && s.bindAttribLocation(y,
 0, "position"), s.linkProgram(y);
  function I(P) {
    if (i31.debug.checkShaderErrors) {
      let F = s.getProgramInfoLog(y) || "", k = s.getShaderInfoLog(C) || "", H = s.getShaderInfoLog(A) || "", Y = F.trim(), W = k.trim(), ie = H.trim(),
 V = true, de = true;
      if (s.getProgramParameter(y, s.LINK_STATUS) === false) if (V = false, typeof i31.debug.onShaderError == "function") i31.debug.onShaderError(s,
 y, C, A);
      else {
        let ve = Qu(s, C, "vertex"), Se = Qu(s, A, "fragment");
        console.error("THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(y, s.VALIDATE_STATUS) + `

Material Name: ` + P.name + `
Material Type: ` + P.type + `

Program Info Log: ` + Y + `
` + ve + `
` + Se);
      }
      else Y !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", Y) : (W === "" || ie === "") && (de = false);
      de && (P.diagnostics = { runnable: V, programLog: Y, vertexShader: { log: W, prefix: m }, fragmentShader: { log: ie, prefix: p } });
    }
    s.deleteShader(C), s.deleteShader(A), D = new Rs(s, y), S = H0(s, y);
  }
  let D;
  this.getUniforms = function() {
    return D === void 0 && I(this), D;
  };
  let S;
  this.getAttributes = function() {
    return S === void 0 && I(this), S;
  };
  let _ = t.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return _ === false && (_ = s.getProgramParameter(y, N0)), _;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(y), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = U0++, this.cacheKey = e, this.usedTimes = 1, this.program = y, this.vertexShader = C,
 this.fragmentShader = A, this;
}
var ty = 0, Zc = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e) {
    let t = e.vertexShader, n = e.fragmentShader, s = this._getShaderStage(t), r = this._getShaderStage(n), a = this._getShaderCacheForMaterial(e);
    return a.has(s) === false && (a.add(s), s.usedTimes++), a.has(r) === false && (a.add(r), r.usedTimes++), this;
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
    return n === void 0 && (n = new Kc(e), t.set(e, n)), n;
  }
}, Kc = class {
  constructor(e) {
    this.id = ty++, this.code = e, this.usedTimes = 0;
  }
};
function ny(i31, e, t, n, s, r, a) {
  let o = new nr(), l = new Zc(), c = /* @__PURE__ */ new Set(), h = [], u = s.logarithmicDepthBuffer, f = s.vertexTextures, d = s.precision,
 g = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert",
 MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap",
 LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function y(S) {
    return c.add(S), S === 0 ? "uv" : `uv${S}`;
  }
  function m(S, _, P, F, k) {
    let H = F.fog, Y = k.geometry, W = S.isMeshStandardMaterial ? F.environment : null, ie = (S.isMeshStandardMaterial ? t : e).get(S.envMap || W),
 V = ie && ie.mapping === Ir ? ie.image.height : null, de = g[S.type];
    S.precision !== null && (d = s.getMaxPrecision(S.precision), d !== S.precision && console.warn("THREE.WebGLProgram.getParameters:", S.precision,
 "not supported, using", d, "instead."));
    let ve = Y.morphAttributes.position || Y.morphAttributes.normal || Y.morphAttributes.color, Se = ve !== void 0 ? ve.length : 0, ze = 0;
    Y.morphAttributes.position !== void 0 && (ze = 1), Y.morphAttributes.normal !== void 0 && (ze = 2), Y.morphAttributes.color !== void 0 && (ze = 3);
    let Je, st, Qe, Z;
    if (de) {
      let nt = On[de];
      Je = nt.vertexShader, st = nt.fragmentShader;
    } else Je = S.vertexShader, st = S.fragmentShader, l.update(S), Qe = l.getVertexShaderID(S), Z = l.getFragmentShaderID(S);
    let ne = i31.getRenderTarget(), Me = i31.state.buffers.depth.getReversed(), Pe = k.isInstancedMesh === true, Ee = k.isBatchedMesh === true,
 qe = !!S.map, ft = !!S.matcap, w = !!ie, te = !!S.aoMap, J = !!S.lightMap, $ = !!S.bumpMap, K = !!S.normalMap, ue = !!S.displacementMap, se = !!S.emissiveMap,
 fe = !!S.metalnessMap, Be = !!S.roughnessMap, Oe = S.anisotropy > 0, E = S.clearcoat > 0, v = S.dispersion > 0, O = S.iridescence > 0, G = S.sheen > 0,
 ee = S.transmission > 0, X = Oe && !!S.anisotropyMap, we = E && !!S.clearcoatMap, he = E && !!S.clearcoatNormalMap, Ae = E && !!S.clearcoatRoughnessMap,
 Ce = O && !!S.iridescenceMap, re = O && !!S.iridescenceThicknessMap, xe = G && !!S.sheenColorMap, Ue = G && !!S.sheenRoughnessMap, Ie = !!S.specularMap,
 ge = !!S.specularColorMap, Ve = !!S.specularIntensityMap, L = ee && !!S.transmissionMap, le = ee && !!S.thicknessMap, pe = !!S.gradientMap,
 be = !!S.alphaMap, ae = S.alphaTest > 0, Q = !!S.alphaHash, Re = !!S.extensions, ke = $n;
    S.toneMapped && (ne === null || ne.isXRRenderTarget === true) && (ke = i31.toneMapping);
    let dt = { shaderID: de, shaderType: S.type, shaderName: S.name, vertexShader: Je, fragmentShader: st, defines: S.defines, customVertexShaderID: Qe,
 customFragmentShaderID: Z, isRawShaderMaterial: S.isRawShaderMaterial === true, glslVersion: S.glslVersion, precision: d, batching: Ee, batchingColor: Ee && k._colorsTexture !== null,
 instancing: Pe, instancingColor: Pe && k.instanceColor !== null, instancingMorph: Pe && k.morphTexture !== null, supportsVertexTextures: f,
 outputColorSpace: ne === null ? i31.outputColorSpace : ne.isXRRenderTarget === true ? ne.texture.colorSpace : Ci, alphaToCoverage: !!S.alphaToCoverage,
 map: qe, matcap: ft, envMap: w, envMapMode: w && ie.mapping, envMapCubeUVHeight: V, aoMap: te, lightMap: J, bumpMap: $, normalMap: K, displacementMap: f && ue,
 emissiveMap: se, normalMapObjectSpace: K && S.normalMapType === _u, normalMapTangentSpace: K && S.normalMapType === ol, metalnessMap: fe, roughnessMap: Be,
 anisotropy: Oe, anisotropyMap: X, clearcoat: E, clearcoatMap: we, clearcoatNormalMap: he, clearcoatRoughnessMap: Ae, dispersion: v, iridescence: O,
 iridescenceMap: Ce, iridescenceThicknessMap: re, sheen: G, sheenColorMap: xe, sheenRoughnessMap: Ue, specularMap: Ie, specularColorMap: ge,
 specularIntensityMap: Ve, transmission: ee, transmissionMap: L, thicknessMap: le, gradientMap: pe, opaque: S.transparent === false && S.blending === qn && S.alphaToCoverage === false,
 alphaMap: be, alphaTest: ae, alphaHash: Q, combine: S.combine, mapUv: qe && y(S.map.channel), aoMapUv: te && y(S.aoMap.channel), lightMapUv: J && y(S.lightMap.channel),
 bumpMapUv: $ && y(S.bumpMap.channel), normalMapUv: K && y(S.normalMap.channel), displacementMapUv: ue && y(S.displacementMap.channel), emissiveMapUv: se && y(S.emissiveMap.channel),
 metalnessMapUv: fe && y(S.metalnessMap.channel), roughnessMapUv: Be && y(S.roughnessMap.channel), anisotropyMapUv: X && y(S.anisotropyMap.channel),
 clearcoatMapUv: we && y(S.clearcoatMap.channel), clearcoatNormalMapUv: he && y(S.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: Ae && y(S.clearcoatRoughnessMap.channel),
 iridescenceMapUv: Ce && y(S.iridescenceMap.channel), iridescenceThicknessMapUv: re && y(S.iridescenceThicknessMap.channel), sheenColorMapUv: xe && y(S.sheenColorMap.channel),
 sheenRoughnessMapUv: Ue && y(S.sheenRoughnessMap.channel), specularMapUv: Ie && y(S.specularMap.channel), specularColorMapUv: ge && y(S.specularColorMap.channel),
 specularIntensityMapUv: Ve && y(S.specularIntensityMap.channel), transmissionMapUv: L && y(S.transmissionMap.channel), thicknessMapUv: le && y(S.thicknessMap.channel),
 alphaMapUv: be && y(S.alphaMap.channel), vertexTangents: !!Y.attributes.tangent && (K || Oe), vertexColors: S.vertexColors, vertexAlphas: S.vertexColors === true && !!Y.attributes.color && Y.attributes.color.itemSize === 4,
 pointsUvs: k.isPoints === true && !!Y.attributes.uv && (qe || be), fog: !!H, useFog: S.fog === true, fogExp2: !!H && H.isFogExp2, flatShading: S.flatShading === true && S.wireframe === false,
 sizeAttenuation: S.sizeAttenuation === true, logarithmicDepthBuffer: u, reversedDepthBuffer: Me, skinning: k.isSkinnedMesh === true, morphTargets: Y.morphAttributes.position !== void 0,
 morphNormals: Y.morphAttributes.normal !== void 0, morphColors: Y.morphAttributes.color !== void 0, morphTargetsCount: Se, morphTextureStride: ze,
 numDirLights: _.directional.length, numPointLights: _.point.length, numSpotLights: _.spot.length, numSpotLightMaps: _.spotLightMap.length, numRectAreaLights: _.rectArea.length,
 numHemiLights: _.hemi.length, numDirLightShadows: _.directionalShadowMap.length, numPointLightShadows: _.pointShadowMap.length, numSpotLightShadows: _.spotShadowMap.length,
 numSpotLightShadowsWithMaps: _.numSpotLightShadowsWithMaps, numLightProbes: _.numLightProbes, numClippingPlanes: a.numPlanes, numClipIntersection: a.numIntersection,
 dithering: S.dithering, shadowMapEnabled: i31.shadowMap.enabled && P.length > 0, shadowMapType: i31.shadowMap.type, toneMapping: ke, decodeVideoTexture: qe && S.map.isVideoTexture === true && $e.getTransfer(S.map.colorSpace) === et,
 decodeVideoTextureEmissive: se && S.emissiveMap.isVideoTexture === true && $e.getTransfer(S.emissiveMap.colorSpace) === et, premultipliedAlpha: S.premultipliedAlpha,
 doubleSided: S.side === bt, flipSided: S.side === Ft, useDepthPacking: S.depthPacking >= 0, depthPacking: S.depthPacking || 0, index0AttributeName: S.index0AttributeName,
 extensionClipCullDistance: Re && S.extensions.clipCullDistance === true && n.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Re && S.extensions.multiDraw === true || Ee) && n.has("WEBGL_multi_draw"),
 rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"), customProgramCacheKey: S.customProgramCacheKey() };
    return dt.vertexUv1s = c.has(1), dt.vertexUv2s = c.has(2), dt.vertexUv3s = c.has(3), c.clear(), dt;
  }
  function p(S) {
    let _ = [];
    if (S.shaderID ? _.push(S.shaderID) : (_.push(S.customVertexShaderID), _.push(S.customFragmentShaderID)), S.defines !== void 0) for (let P in S.defines) _.push(P),
 _.push(S.defines[P]);
    return S.isRawShaderMaterial === false && (b(_, S), M(_, S), _.push(i31.outputColorSpace)), _.push(S.customProgramCacheKey), _.join();
  }
  function b(S, _) {
    S.push(_.precision), S.push(_.outputColorSpace), S.push(_.envMapMode), S.push(_.envMapCubeUVHeight), S.push(_.mapUv), S.push(_.alphaMapUv),
 S.push(_.lightMapUv), S.push(_.aoMapUv), S.push(_.bumpMapUv), S.push(_.normalMapUv), S.push(_.displacementMapUv), S.push(_.emissiveMapUv), S.push(_.metalnessMapUv),
 S.push(_.roughnessMapUv), S.push(_.anisotropyMapUv), S.push(_.clearcoatMapUv), S.push(_.clearcoatNormalMapUv), S.push(_.clearcoatRoughnessMapUv),
 S.push(_.iridescenceMapUv), S.push(_.iridescenceThicknessMapUv), S.push(_.sheenColorMapUv), S.push(_.sheenRoughnessMapUv), S.push(_.specularMapUv),
 S.push(_.specularColorMapUv), S.push(_.specularIntensityMapUv), S.push(_.transmissionMapUv), S.push(_.thicknessMapUv), S.push(_.combine), S.push(_.fogExp2),
 S.push(_.sizeAttenuation), S.push(_.morphTargetsCount), S.push(_.morphAttributeCount), S.push(_.numDirLights), S.push(_.numPointLights), S.push(_.numSpotLights),
 S.push(_.numSpotLightMaps), S.push(_.numHemiLights), S.push(_.numRectAreaLights), S.push(_.numDirLightShadows), S.push(_.numPointLightShadows),
 S.push(_.numSpotLightShadows), S.push(_.numSpotLightShadowsWithMaps), S.push(_.numLightProbes), S.push(_.shadowMapType), S.push(_.toneMapping),
 S.push(_.numClippingPlanes), S.push(_.numClipIntersection), S.push(_.depthPacking);
  }
  function M(S, _) {
    o.disableAll(), _.supportsVertexTextures && o.enable(0), _.instancing && o.enable(1), _.instancingColor && o.enable(2), _.instancingMorph && o.enable(3),
 _.matcap && o.enable(4), _.envMap && o.enable(5), _.normalMapObjectSpace && o.enable(6), _.normalMapTangentSpace && o.enable(7), _.clearcoat && o.enable(8),
 _.iridescence && o.enable(9), _.alphaTest && o.enable(10), _.vertexColors && o.enable(11), _.vertexAlphas && o.enable(12), _.vertexUv1s && o.enable(13),
 _.vertexUv2s && o.enable(14), _.vertexUv3s && o.enable(15), _.vertexTangents && o.enable(16), _.anisotropy && o.enable(17), _.alphaHash && o.enable(18),
 _.batching && o.enable(19), _.dispersion && o.enable(20), _.batchingColor && o.enable(21), _.gradientMap && o.enable(22), S.push(o.mask), o.disableAll(),
 _.fog && o.enable(0), _.useFog && o.enable(1), _.flatShading && o.enable(2), _.logarithmicDepthBuffer && o.enable(3), _.reversedDepthBuffer && o.enable(4),
 _.skinning && o.enable(5), _.morphTargets && o.enable(6), _.morphNormals && o.enable(7), _.morphColors && o.enable(8), _.premultipliedAlpha && o.enable(9),
 _.shadowMapEnabled && o.enable(10), _.doubleSided && o.enable(11), _.flipSided && o.enable(12), _.useDepthPacking && o.enable(13), _.dithering && o.enable(14),
 _.transmission && o.enable(15), _.sheen && o.enable(16), _.opaque && o.enable(17), _.pointsUvs && o.enable(18), _.decodeVideoTexture && o.enable(19),
 _.decodeVideoTextureEmissive && o.enable(20), _.alphaToCoverage && o.enable(21), S.push(o.mask);
  }
  function x(S) {
    let _ = g[S.type], P;
    if (_) {
      let F = On[_];
      P = Qn.clone(F.uniforms);
    } else P = S.uniforms;
    return P;
  }
  function C(S, _) {
    let P;
    for (let F = 0, k = h.length; F < k; F++) {
      let H = h[F];
      if (H.cacheKey === _) {
        P = H, ++P.usedTimes;
        break;
      }
    }
    return P === void 0 && (P = new ey(i31, _, S, r), h.push(P)), P;
  }
  function A(S) {
    if (--S.usedTimes === 0) {
      let _ = h.indexOf(S);
      h[_] = h[h.length - 1], h.pop(), S.destroy();
    }
  }
  function I(S) {
    l.remove(S);
  }
  function D() {
    l.dispose();
  }
  return { getParameters: m, getProgramCacheKey: p, getUniforms: x, acquireProgram: C, releaseProgram: A, releaseShaderCache: I, programs: h,
 dispose: D };
}
function iy() {
  let i31 = /* @__PURE__ */ new WeakMap();
  function e(a) {
    return i31.has(a);
  }
  function t(a) {
    let o = i31.get(a);
    return o === void 0 && (o = {}, i31.set(a, o)), o;
  }
  function n(a) {
    i31.delete(a);
  }
  function s(a, o, l) {
    i31.get(a)[o] = l;
  }
  function r() {
    i31 = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: n, update: s, dispose: r };
}
function sy(i31, e) {
  return i31.groupOrder !== e.groupOrder ? i31.groupOrder - e.groupOrder : i31.renderOrder !== e.renderOrder ? i31.renderOrder - e.renderOrder : i31.material.id !== e.material.id ? i31.material.id - e.material.id : i31.z !== e.z ? i31.z - e.z : i31.id - e.id;
}
function sf(i31, e) {
  return i31.groupOrder !== e.groupOrder ? i31.groupOrder - e.groupOrder : i31.renderOrder !== e.renderOrder ? i31.renderOrder - e.renderOrder : i31.z !== e.z ? e.z - i31.z : i31.id - e.id;
}
function rf() {
  let i31 = [], e = 0, t = [], n = [], s = [];
  function r() {
    e = 0, t.length = 0, n.length = 0, s.length = 0;
  }
  function a(u, f, d, g, y, m) {
    let p = i31[e];
    return p === void 0 ? (p = { id: u.id, object: u, geometry: f, material: d, groupOrder: g, renderOrder: u.renderOrder, z: y, group: m },
 i31[e] = p) : (p.id = u.id, p.object = u, p.geometry = f, p.material = d, p.groupOrder = g, p.renderOrder = u.renderOrder, p.z = y, p.group = m),
 e++, p;
  }
  function o(u, f, d, g, y, m) {
    let p = a(u, f, d, g, y, m);
    d.transmission > 0 ? n.push(p) : d.transparent === true ? s.push(p) : t.push(p);
  }
  function l(u, f, d, g, y, m) {
    let p = a(u, f, d, g, y, m);
    d.transmission > 0 ? n.unshift(p) : d.transparent === true ? s.unshift(p) : t.unshift(p);
  }
  function c(u, f) {
    t.length > 1 && t.sort(u || sy), n.length > 1 && n.sort(f || sf), s.length > 1 && s.sort(f || sf);
  }
  function h() {
    for (let u = e, f = i31.length; u < f; u++) {
      let d = i31[u];
      if (d.id === null) break;
      d.id = null, d.object = null, d.geometry = null, d.material = null, d.group = null;
    }
  }
  return { opaque: t, transmissive: n, transparent: s, init: r, push: o, unshift: l, finish: h, sort: c };
}
function ry() {
  let i31 = /* @__PURE__ */ new WeakMap();
  function e(n, s) {
    let r = i31.get(n), a;
    return r === void 0 ? (a = new rf(), i31.set(n, [a])) : s >= r.length ? (a = new rf(), r.push(a)) : a = r[s], a;
  }
  function t() {
    i31 = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: t };
}
function ay() {
  let i31 = {};
  return { get: function(e) {
    if (i31[e.id] !== void 0) return i31[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { direction: new R(), color: new ce() };
        break;
      case "SpotLight":
        t = { position: new R(), direction: new R(), color: new ce(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new R(), color: new ce(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new R(), skyColor: new ce(), groundColor: new ce() };
        break;
      case "RectAreaLight":
        t = { color: new ce(), position: new R(), halfWidth: new R(), halfHeight: new R() };
        break;
    }
    return i31[e.id] = t, t;
  } };
}
function oy() {
  let i31 = {};
  return { get: function(e) {
    if (i31[e.id] !== void 0) return i31[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new j() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new j() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new j(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return i31[e.id] = t, t;
  } };
}
var ly = 0;
function cy(i31, e) {
  return (e.castShadow ? 2 : 0) - (i31.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i31.map ? 1 : 0);
}
function hy(i31) {
  let e = new ay(), t = oy(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1,
 numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [],
 directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [],
 spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [],
 hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let c = 0; c < 9; c++) n.probe.push(new R());
  let s = new R(), r = new tt(), a = new tt();
  function o(c) {
    let h = 0, u = 0, f = 0;
    for (let S = 0; S < 9; S++) n.probe[S].set(0, 0, 0);
    let d = 0, g = 0, y = 0, m = 0, p = 0, b = 0, M = 0, x = 0, C = 0, A = 0, I = 0;
    c.sort(cy);
    for (let S = 0, _ = c.length; S < _; S++) {
      let P = c[S], F = P.color, k = P.intensity, H = P.distance, Y = P.shadow && P.shadow.map ? P.shadow.map.texture : null;
      if (P.isAmbientLight) h += F.r * k, u += F.g * k, f += F.b * k;
      else if (P.isLightProbe) {
        for (let W = 0; W < 9; W++) n.probe[W].addScaledVector(P.sh.coefficients[W], k);
        I++;
      } else if (P.isDirectionalLight) {
        let W = e.get(P);
        if (W.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) {
          let ie = P.shadow, V = t.get(P);
          V.shadowIntensity = ie.intensity, V.shadowBias = ie.bias, V.shadowNormalBias = ie.normalBias, V.shadowRadius = ie.radius, V.shadowMapSize = ie.mapSize,
 n.directionalShadow[d] = V, n.directionalShadowMap[d] = Y, n.directionalShadowMatrix[d] = P.shadow.matrix, b++;
        }
        n.directional[d] = W, d++;
      } else if (P.isSpotLight) {
        let W = e.get(P);
        W.position.setFromMatrixPosition(P.matrixWorld), W.color.copy(F).multiplyScalar(k), W.distance = H, W.coneCos = Math.cos(P.angle), W.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)),
 W.decay = P.decay, n.spot[y] = W;
        let ie = P.shadow;
        if (P.map && (n.spotLightMap[C] = P.map, C++, ie.updateMatrices(P), P.castShadow && A++), n.spotLightMatrix[y] = ie.matrix, P.castShadow) {

          let V = t.get(P);
          V.shadowIntensity = ie.intensity, V.shadowBias = ie.bias, V.shadowNormalBias = ie.normalBias, V.shadowRadius = ie.radius, V.shadowMapSize = ie.mapSize,
 n.spotShadow[y] = V, n.spotShadowMap[y] = Y, x++;
        }
        y++;
      } else if (P.isRectAreaLight) {
        let W = e.get(P);
        W.color.copy(F).multiplyScalar(k), W.halfWidth.set(P.width * 0.5, 0, 0), W.halfHeight.set(0, P.height * 0.5, 0), n.rectArea[m] = W, m++;
      } else if (P.isPointLight) {
        let W = e.get(P);
        if (W.color.copy(P.color).multiplyScalar(P.intensity), W.distance = P.distance, W.decay = P.decay, P.castShadow) {
          let ie = P.shadow, V = t.get(P);
          V.shadowIntensity = ie.intensity, V.shadowBias = ie.bias, V.shadowNormalBias = ie.normalBias, V.shadowRadius = ie.radius, V.shadowMapSize = ie.mapSize,
 V.shadowCameraNear = ie.camera.near, V.shadowCameraFar = ie.camera.far, n.pointShadow[g] = V, n.pointShadowMap[g] = Y, n.pointShadowMatrix[g] = P.shadow.matrix,
 M++;
        }
        n.point[g] = W, g++;
      } else if (P.isHemisphereLight) {
        let W = e.get(P);
        W.skyColor.copy(P.color).multiplyScalar(k), W.groundColor.copy(P.groundColor).multiplyScalar(k), n.hemi[p] = W, p++;
      }
    }
    m > 0 && (i31.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = me.LTC_FLOAT_1, n.rectAreaLTC2 = me.LTC_FLOAT_2) : (n.rectAreaLTC1 = me.LTC_HALF_1,
 n.rectAreaLTC2 = me.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = f;
    let D = n.hash;
    (D.directionalLength !== d || D.pointLength !== g || D.spotLength !== y || D.rectAreaLength !== m || D.hemiLength !== p || D.numDirectionalShadows !== b || D.numPointShadows !== M || D.numSpotShadows !== x || D.numSpotMaps !== C || D.numLightProbes !== I) && (n.directional.length = d,
 n.spot.length = y, n.rectArea.length = m, n.point.length = g, n.hemi.length = p, n.directionalShadow.length = b, n.directionalShadowMap.length = b,
 n.pointShadow.length = M, n.pointShadowMap.length = M, n.spotShadow.length = x, n.spotShadowMap.length = x, n.directionalShadowMatrix.length = b,
 n.pointShadowMatrix.length = M, n.spotLightMatrix.length = x + C - A, n.spotLightMap.length = C, n.numSpotLightShadowsWithMaps = A, n.numLightProbes = I,
 D.directionalLength = d, D.pointLength = g, D.spotLength = y, D.rectAreaLength = m, D.hemiLength = p, D.numDirectionalShadows = b, D.numPointShadows = M,
 D.numSpotShadows = x, D.numSpotMaps = C, D.numLightProbes = I, n.version = ly++);
  }
  function l(c, h) {
    let u = 0, f = 0, d = 0, g = 0, y = 0, m = h.matrixWorldInverse;
    for (let p = 0, b = c.length; p < b; p++) {
      let M = c[p];
      if (M.isDirectionalLight) {
        let x = n.directional[u];
        x.direction.setFromMatrixPosition(M.matrixWorld), s.setFromMatrixPosition(M.target.matrixWorld), x.direction.sub(s), x.direction.transformDirection(m),
 u++;
      } else if (M.isSpotLight) {
        let x = n.spot[d];
        x.position.setFromMatrixPosition(M.matrixWorld), x.position.applyMatrix4(m), x.direction.setFromMatrixPosition(M.matrixWorld), s.setFromMatrixPosition(M.target.matrixWorld),
 x.direction.sub(s), x.direction.transformDirection(m), d++;
      } else if (M.isRectAreaLight) {
        let x = n.rectArea[g];
        x.position.setFromMatrixPosition(M.matrixWorld), x.position.applyMatrix4(m), a.identity(), r.copy(M.matrixWorld), r.premultiply(m), a.extractRotation(r),
 x.halfWidth.set(M.width * 0.5, 0, 0), x.halfHeight.set(0, M.height * 0.5, 0), x.halfWidth.applyMatrix4(a), x.halfHeight.applyMatrix4(a), g++;
      } else if (M.isPointLight) {
        let x = n.point[f];
        x.position.setFromMatrixPosition(M.matrixWorld), x.position.applyMatrix4(m), f++;
      } else if (M.isHemisphereLight) {
        let x = n.hemi[y];
        x.direction.setFromMatrixPosition(M.matrixWorld), x.direction.transformDirection(m), y++;
      }
    }
  }
  return { setup: o, setupView: l, state: n };
}
function af(i31) {
  let e = new hy(i31), t = [], n = [];
  function s(h) {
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
  return { init: s, state: c, setupLights: o, setupLightsView: l, pushLight: r, pushShadow: a };
}
function uy(i31) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(s, r = 0) {
    let a = e.get(s), o;
    return a === void 0 ? (o = new af(i31), e.set(s, [o])) : r >= a.length ? (o = new af(i31), a.push(o)) : o = a[r], o;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: n };
}
var fy = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, dy = `uniform sampler2D shadow_pass;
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
function py(i31, e, t) {
  let n = new ds(), s = new j(), r = new j(), a = new rt(), o = new Ka({ depthPacking: vu }), l = new $a(), c = {}, h = t.maxTextureSize, u = {
 [Yn]: Ft, [Ft]: Yn, [bt]: bt }, f = new ut({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new j() },
 radius: { value: 4 } }, vertexShader: fy, fragmentShader: dy }), d = f.clone();
  d.defines.HORIZONTAL_PASS = 1;
  let g = new mt();
  g.setAttribute("position", new Et(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let y = new q(g, f), m = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = vc;
  let p = this.type;
  this.render = function(A, I, D) {
    if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || A.length === 0) return;
    let S = i31.getRenderTarget(), _ = i31.getActiveCubeFace(), P = i31.getActiveMipmapLevel(), F = i31.state;
    F.setBlending(bn), F.buffers.depth.getReversed() === true ? F.buffers.color.setClear(0, 0, 0, 0) : F.buffers.color.setClear(1, 1, 1, 1),
 F.buffers.depth.setTest(true), F.setScissorTest(false);
    let k = p !== Fn && this.type === Fn, H = p === Fn && this.type !== Fn;
    for (let Y = 0, W = A.length; Y < W; Y++) {
      let ie = A[Y], V = ie.shadow;
      if (V === void 0) {
        console.warn("THREE.WebGLShadowMap:", ie, "has no shadow.");
        continue;
      }
      if (V.autoUpdate === false && V.needsUpdate === false) continue;
      s.copy(V.mapSize);
      let de = V.getFrameExtents();
      if (s.multiply(de), r.copy(V.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / de.x), s.x = r.x * de.x, V.mapSize.x = r.x),
 s.y > h && (r.y = Math.floor(h / de.y), s.y = r.y * de.y, V.mapSize.y = r.y)), V.map === null || k === true || H === true) {
        let Se = this.type !== Fn ? { minFilter: qt, magFilter: qt } : {};
        V.map !== null && V.map.dispose(), V.map = new zt(s.x, s.y, Se), V.map.texture.name = ie.name + ".shadowMap", V.camera.updateProjectionMatrix();
      }
      i31.setRenderTarget(V.map), i31.clear();
      let ve = V.getViewportCount();
      for (let Se = 0; Se < ve; Se++) {
        let ze = V.getViewport(Se);
        a.set(r.x * ze.x, r.y * ze.y, r.x * ze.z, r.y * ze.w), F.viewport(a), V.updateMatrices(ie, Se), n = V.getFrustum(), x(I, D, V.camera,
 ie, this.type);
      }
      V.isPointLightShadow !== true && this.type === Fn && b(V, D), V.needsUpdate = false;
    }
    p = this.type, m.needsUpdate = false, i31.setRenderTarget(S, _, P);
  };
  function b(A, I) {
    let D = e.update(y);
    f.defines.VSM_SAMPLES !== A.blurSamples && (f.defines.VSM_SAMPLES = A.blurSamples, d.defines.VSM_SAMPLES = A.blurSamples, f.needsUpdate = true,
 d.needsUpdate = true), A.mapPass === null && (A.mapPass = new zt(s.x, s.y)), f.uniforms.shadow_pass.value = A.map.texture, f.uniforms.resolution.value = A.mapSize,
 f.uniforms.radius.value = A.radius, i31.setRenderTarget(A.mapPass), i31.clear(), i31.renderBufferDirect(I, null, D, f, y, null), d.uniforms.shadow_pass.value = A.mapPass.texture,
 d.uniforms.resolution.value = A.mapSize, d.uniforms.radius.value = A.radius, i31.setRenderTarget(A.map), i31.clear(), i31.renderBufferDirect(I,
 null, D, d, y, null);
  }
  function M(A, I, D, S) {
    let _ = null, P = D.isPointLight === true ? A.customDistanceMaterial : A.customDepthMaterial;
    if (P !== void 0) _ = P;
    else if (_ = D.isPointLight === true ? l : o, i31.localClippingEnabled && I.clipShadows === true && Array.isArray(I.clippingPlanes) && I.clippingPlanes.length !== 0 || I.displacementMap && I.displacementScale !== 0 || I.alphaMap && I.alphaTest > 0 || I.map && I.alphaTest > 0 || I.alphaToCoverage === true) {

      let F = _.uuid, k = I.uuid, H = c[F];
      H === void 0 && (H = {}, c[F] = H);
      let Y = H[k];
      Y === void 0 && (Y = _.clone(), H[k] = Y, I.addEventListener("dispose", C)), _ = Y;
    }
    if (_.visible = I.visible, _.wireframe = I.wireframe, S === Fn ? _.side = I.shadowSide !== null ? I.shadowSide : I.side : _.side = I.shadowSide !== null ? I.shadowSide : u[I.side],
 _.alphaMap = I.alphaMap, _.alphaTest = I.alphaToCoverage === true ? 0.5 : I.alphaTest, _.map = I.map, _.clipShadows = I.clipShadows, _.clippingPlanes = I.clippingPlanes,
 _.clipIntersection = I.clipIntersection, _.displacementMap = I.displacementMap, _.displacementScale = I.displacementScale, _.displacementBias = I.displacementBias,
 _.wireframeLinewidth = I.wireframeLinewidth, _.linewidth = I.linewidth, D.isPointLight === true && _.isMeshDistanceMaterial === true) {
      let F = i31.properties.get(_);
      F.light = D;
    }
    return _;
  }
  function x(A, I, D, S, _) {
    if (A.visible === false) return;
    if (A.layers.test(I.layers) && (A.isMesh || A.isLine || A.isPoints) && (A.castShadow || A.receiveShadow && _ === Fn) && (!A.frustumCulled || n.intersectsObject(A))) {

      A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse, A.matrixWorld);
      let k = e.update(A), H = A.material;
      if (Array.isArray(H)) {
        let Y = k.groups;
        for (let W = 0, ie = Y.length; W < ie; W++) {
          let V = Y[W], de = H[V.materialIndex];
          if (de && de.visible) {
            let ve = M(A, de, S, _);
            A.onBeforeShadow(i31, A, I, D, k, ve, V), i31.renderBufferDirect(D, null, k, ve, A, V), A.onAfterShadow(i31, A, I, D, k, ve, V);
          }
        }
      } else if (H.visible) {
        let Y = M(A, H, S, _);
        A.onBeforeShadow(i31, A, I, D, k, Y, null), i31.renderBufferDirect(D, null, k, Y, A, null), A.onAfterShadow(i31, A, I, D, k, Y, null);
      }
    }
    let F = A.children;
    for (let k = 0, H = F.length; k < H; k++) x(F[k], I, D, S, _);
  }
  function C(A) {
    A.target.removeEventListener("dispose", C);
    for (let D in c) {
      let S = c[D], _ = A.target.uuid;
      _ in S && (S[_].dispose(), delete S[_]);
    }
  }
}
var my = { [lo]: co, [ho]: po, [uo]: mo, [Ei]: fo, [co]: lo, [po]: ho, [mo]: uo, [fo]: Ei };
function gy(i31, e) {
  function t() {
    let L = false, le = new rt(), pe = null, be = new rt(0, 0, 0, 0);
    return { setMask: function(ae) {
      pe !== ae && !L && (i31.colorMask(ae, ae, ae, ae), pe = ae);
    }, setLocked: function(ae) {
      L = ae;
    }, setClear: function(ae, Q, Re, ke, dt) {
      dt === true && (ae *= ke, Q *= ke, Re *= ke), le.set(ae, Q, Re, ke), be.equals(le) === false && (i31.clearColor(ae, Q, Re, ke), be.copy(le));
    }, reset: function() {
      L = false, pe = null, be.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let L = false, le = false, pe = null, be = null, ae = null;
    return { setReversed: function(Q) {
      if (le !== Q) {
        let Re = e.get("EXT_clip_control");
        Q ? Re.clipControlEXT(Re.LOWER_LEFT_EXT, Re.ZERO_TO_ONE_EXT) : Re.clipControlEXT(Re.LOWER_LEFT_EXT, Re.NEGATIVE_ONE_TO_ONE_EXT), le = Q;
        let ke = ae;
        ae = null, this.setClear(ke);
      }
    }, getReversed: function() {
      return le;
    }, setTest: function(Q) {
      Q ? ne(i31.DEPTH_TEST) : Me(i31.DEPTH_TEST);
    }, setMask: function(Q) {
      pe !== Q && !L && (i31.depthMask(Q), pe = Q);
    }, setFunc: function(Q) {
      if (le && (Q = my[Q]), be !== Q) {
        switch (Q) {
          case lo:
            i31.depthFunc(i31.NEVER);
            break;
          case co:
            i31.depthFunc(i31.ALWAYS);
            break;
          case ho:
            i31.depthFunc(i31.LESS);
            break;
          case Ei:
            i31.depthFunc(i31.LEQUAL);
            break;
          case uo:
            i31.depthFunc(i31.EQUAL);
            break;
          case fo:
            i31.depthFunc(i31.GEQUAL);
            break;
          case po:
            i31.depthFunc(i31.GREATER);
            break;
          case mo:
            i31.depthFunc(i31.NOTEQUAL);
            break;
          default:
            i31.depthFunc(i31.LEQUAL);
        }
        be = Q;
      }
    }, setLocked: function(Q) {
      L = Q;
    }, setClear: function(Q) {
      ae !== Q && (le && (Q = 1 - Q), i31.clearDepth(Q), ae = Q);
    }, reset: function() {
      L = false, pe = null, be = null, ae = null, le = false;
    } };
  }
  function s() {
    let L = false, le = null, pe = null, be = null, ae = null, Q = null, Re = null, ke = null, dt = null;
    return { setTest: function(nt) {
      L || (nt ? ne(i31.STENCIL_TEST) : Me(i31.STENCIL_TEST));
    }, setMask: function(nt) {
      le !== nt && !L && (i31.stencilMask(nt), le = nt);
    }, setFunc: function(nt, Bn, An) {
      (pe !== nt || be !== Bn || ae !== An) && (i31.stencilFunc(nt, Bn, An), pe = nt, be = Bn, ae = An);
    }, setOp: function(nt, Bn, An) {
      (Q !== nt || Re !== Bn || ke !== An) && (i31.stencilOp(nt, Bn, An), Q = nt, Re = Bn, ke = An);
    }, setLocked: function(nt) {
      L = nt;
    }, setClear: function(nt) {
      dt !== nt && (i31.clearStencil(nt), dt = nt);
    }, reset: function() {
      L = false, le = null, pe = null, be = null, ae = null, Q = null, Re = null, ke = null, dt = null;
    } };
  }
  let r = new t(), a = new n(), o = new s(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), h = {}, u = {}, f = /* @__PURE__ */ new WeakMap(),
 d = [], g = null, y = false, m = null, p = null, b = null, M = null, x = null, C = null, A = null, I = new ce(0, 0, 0), D = 0, S = false, _ = null,
 P = null, F = null, k = null, H = null, Y = i31.getParameter(i31.MAX_COMBINED_TEXTURE_IMAGE_UNITS), W = false, ie = 0, V = i31.getParameter(i31.VERSION);
  V.indexOf("WebGL") !== -1 ? (ie = parseFloat(/^WebGL (\d)/.exec(V)[1]), W = ie >= 1) : V.indexOf("OpenGL ES") !== -1 && (ie = parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),
 W = ie >= 2);
  let de = null, ve = {}, Se = i31.getParameter(i31.SCISSOR_BOX), ze = i31.getParameter(i31.VIEWPORT), Je = new rt().fromArray(Se), st = new rt().fromArray(ze);
  function Qe(L, le, pe, be) {
    let ae = new Uint8Array(4), Q = i31.createTexture();
    i31.bindTexture(L, Q), i31.texParameteri(L, i31.TEXTURE_MIN_FILTER, i31.NEAREST), i31.texParameteri(L, i31.TEXTURE_MAG_FILTER, i31.NEAREST);
    for (let Re = 0; Re < pe; Re++) L === i31.TEXTURE_3D || L === i31.TEXTURE_2D_ARRAY ? i31.texImage3D(le, 0, i31.RGBA, 1, 1, be, 0, i31.RGBA,
 i31.UNSIGNED_BYTE, ae) : i31.texImage2D(le + Re, 0, i31.RGBA, 1, 1, 0, i31.RGBA, i31.UNSIGNED_BYTE, ae);
    return Q;
  }
  let Z = {};
  Z[i31.TEXTURE_2D] = Qe(i31.TEXTURE_2D, i31.TEXTURE_2D, 1), Z[i31.TEXTURE_CUBE_MAP] = Qe(i31.TEXTURE_CUBE_MAP, i31.TEXTURE_CUBE_MAP_POSITIVE_X,
 6), Z[i31.TEXTURE_2D_ARRAY] = Qe(i31.TEXTURE_2D_ARRAY, i31.TEXTURE_2D_ARRAY, 1, 1), Z[i31.TEXTURE_3D] = Qe(i31.TEXTURE_3D, i31.TEXTURE_3D, 1,
 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), ne(i31.DEPTH_TEST), a.setFunc(Ei), $(false), K(xc), ne(i31.CULL_FACE), te(bn);
  function ne(L) {
    h[L] !== true && (i31.enable(L), h[L] = true);
  }
  function Me(L) {
    h[L] !== false && (i31.disable(L), h[L] = false);
  }
  function Pe(L, le) {
    return u[L] !== le ? (i31.bindFramebuffer(L, le), u[L] = le, L === i31.DRAW_FRAMEBUFFER && (u[i31.FRAMEBUFFER] = le), L === i31.FRAMEBUFFER && (u[i31.DRAW_FRAMEBUFFER] = le),
 true) : false;
  }
  function Ee(L, le) {
    let pe = d, be = false;
    if (L) {
      pe = f.get(le), pe === void 0 && (pe = [], f.set(le, pe));
      let ae = L.textures;
      if (pe.length !== ae.length || pe[0] !== i31.COLOR_ATTACHMENT0) {
        for (let Q = 0, Re = ae.length; Q < Re; Q++) pe[Q] = i31.COLOR_ATTACHMENT0 + Q;
        pe.length = ae.length, be = true;
      }
    } else pe[0] !== i31.BACK && (pe[0] = i31.BACK, be = true);
    be && i31.drawBuffers(pe);
  }
  function qe(L) {
    return g !== L ? (i31.useProgram(L), g = L, true) : false;
  }
  let ft = { [ai]: i31.FUNC_ADD, [Qh]: i31.FUNC_SUBTRACT, [jh]: i31.FUNC_REVERSE_SUBTRACT };
  ft[eu] = i31.MIN, ft[tu] = i31.MAX;
  let w = { [nu]: i31.ZERO, [iu]: i31.ONE, [su]: i31.SRC_COLOR, [Ca]: i31.SRC_ALPHA, [hu]: i31.SRC_ALPHA_SATURATE, [lu]: i31.DST_COLOR, [au]: i31.DST_ALPHA,
 [ru]: i31.ONE_MINUS_SRC_COLOR, [Ra]: i31.ONE_MINUS_SRC_ALPHA, [cu]: i31.ONE_MINUS_DST_COLOR, [ou]: i31.ONE_MINUS_DST_ALPHA, [uu]: i31.CONSTANT_COLOR,
 [fu]: i31.ONE_MINUS_CONSTANT_COLOR, [du]: i31.CONSTANT_ALPHA, [pu]: i31.ONE_MINUS_CONSTANT_ALPHA };
  function te(L, le, pe, be, ae, Q, Re, ke, dt, nt) {
    if (L === bn) {
      y === true && (Me(i31.BLEND), y = false);
      return;
    }
    if (y === false && (ne(i31.BLEND), y = true), L !== Jh) {
      if (L !== m || nt !== S) {
        if ((p !== ai || x !== ai) && (i31.blendEquation(i31.FUNC_ADD), p = ai, x = ai), nt) switch (L) {
          case qn:
            i31.blendFuncSeparate(i31.ONE, i31.ONE_MINUS_SRC_ALPHA, i31.ONE, i31.ONE_MINUS_SRC_ALPHA);
            break;
          case it:
            i31.blendFunc(i31.ONE, i31.ONE);
            break;
          case _c:
            i31.blendFuncSeparate(i31.ZERO, i31.ONE_MINUS_SRC_COLOR, i31.ZERO, i31.ONE);
            break;
          case Mc:
            i31.blendFuncSeparate(i31.DST_COLOR, i31.ONE_MINUS_SRC_ALPHA, i31.ZERO, i31.ONE);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", L);
            break;
        }
        else switch (L) {
          case qn:
            i31.blendFuncSeparate(i31.SRC_ALPHA, i31.ONE_MINUS_SRC_ALPHA, i31.ONE, i31.ONE_MINUS_SRC_ALPHA);
            break;
          case it:
            i31.blendFuncSeparate(i31.SRC_ALPHA, i31.ONE, i31.ONE, i31.ONE);
            break;
          case _c:
            console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case Mc:
            console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", L);
            break;
        }
        b = null, M = null, C = null, A = null, I.set(0, 0, 0), D = 0, m = L, S = nt;
      }
      return;
    }
    ae = ae || le, Q = Q || pe, Re = Re || be, (le !== p || ae !== x) && (i31.blendEquationSeparate(ft[le], ft[ae]), p = le, x = ae), (pe !== b || be !== M || Q !== C || Re !== A) && (i31.blendFuncSeparate(w[pe],
 w[be], w[Q], w[Re]), b = pe, M = be, C = Q, A = Re), (ke.equals(I) === false || dt !== D) && (i31.blendColor(ke.r, ke.g, ke.b, dt), I.copy(ke),
 D = dt), m = L, S = false;
  }
  function J(L, le) {
    L.side === bt ? Me(i31.CULL_FACE) : ne(i31.CULL_FACE);
    let pe = L.side === Ft;
    le && (pe = !pe), $(pe), L.blending === qn && L.transparent === false ? te(bn) : te(L.blending, L.blendEquation, L.blendSrc, L.blendDst,
 L.blendEquationAlpha, L.blendSrcAlpha, L.blendDstAlpha, L.blendColor, L.blendAlpha, L.premultipliedAlpha), a.setFunc(L.depthFunc), a.setTest(L.depthTest),
 a.setMask(L.depthWrite), r.setMask(L.colorWrite);
    let be = L.stencilWrite;
    o.setTest(be), be && (o.setMask(L.stencilWriteMask), o.setFunc(L.stencilFunc, L.stencilRef, L.stencilFuncMask), o.setOp(L.stencilFail, L.stencilZFail,
 L.stencilZPass)), se(L.polygonOffset, L.polygonOffsetFactor, L.polygonOffsetUnits), L.alphaToCoverage === true ? ne(i31.SAMPLE_ALPHA_TO_COVERAGE) : Me(i31.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function $(L) {
    _ !== L && (L ? i31.frontFace(i31.CW) : i31.frontFace(i31.CCW), _ = L);
  }
  function K(L) {
    L !== Zh ? (ne(i31.CULL_FACE), L !== P && (L === xc ? i31.cullFace(i31.BACK) : L === Kh ? i31.cullFace(i31.FRONT) : i31.cullFace(i31.FRONT_AND_BACK))) : Me(i31.CULL_FACE),
 P = L;
  }
  function ue(L) {
    L !== F && (W && i31.lineWidth(L), F = L);
  }
  function se(L, le, pe) {
    L ? (ne(i31.POLYGON_OFFSET_FILL), (k !== le || H !== pe) && (i31.polygonOffset(le, pe), k = le, H = pe)) : Me(i31.POLYGON_OFFSET_FILL);
  }
  function fe(L) {
    L ? ne(i31.SCISSOR_TEST) : Me(i31.SCISSOR_TEST);
  }
  function Be(L) {
    L === void 0 && (L = i31.TEXTURE0 + Y - 1), de !== L && (i31.activeTexture(L), de = L);
  }
  function Oe(L, le, pe) {
    pe === void 0 && (de === null ? pe = i31.TEXTURE0 + Y - 1 : pe = de);
    let be = ve[pe];
    be === void 0 && (be = { type: void 0, texture: void 0 }, ve[pe] = be), (be.type !== L || be.texture !== le) && (de !== pe && (i31.activeTexture(pe),
 de = pe), i31.bindTexture(L, le || Z[L]), be.type = L, be.texture = le);
  }
  function E() {
    let L = ve[de];
    L !== void 0 && L.type !== void 0 && (i31.bindTexture(L.type, null), L.type = void 0, L.texture = void 0);
  }
  function v() {
    try {
      i31.compressedTexImage2D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function O() {
    try {
      i31.compressedTexImage3D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function G() {
    try {
      i31.texSubImage2D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function ee() {
    try {
      i31.texSubImage3D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function X() {
    try {
      i31.compressedTexSubImage2D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function we() {
    try {
      i31.compressedTexSubImage3D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function he() {
    try {
      i31.texStorage2D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function Ae() {
    try {
      i31.texStorage3D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function Ce() {
    try {
      i31.texImage2D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function re() {
    try {
      i31.texImage3D(...arguments);
    } catch (L) {
      console.error("THREE.WebGLState:", L);
    }
  }
  function xe(L) {
    Je.equals(L) === false && (i31.scissor(L.x, L.y, L.z, L.w), Je.copy(L));
  }
  function Ue(L) {
    st.equals(L) === false && (i31.viewport(L.x, L.y, L.z, L.w), st.copy(L));
  }
  function Ie(L, le) {
    let pe = c.get(le);
    pe === void 0 && (pe = /* @__PURE__ */ new WeakMap(), c.set(le, pe));
    let be = pe.get(L);
    be === void 0 && (be = i31.getUniformBlockIndex(le, L.name), pe.set(L, be));
  }
  function ge(L, le) {
    let be = c.get(le).get(L);
    l.get(le) !== be && (i31.uniformBlockBinding(le, be, L.__bindingPointIndex), l.set(le, be));
  }
  function Ve() {
    i31.disable(i31.BLEND), i31.disable(i31.CULL_FACE), i31.disable(i31.DEPTH_TEST), i31.disable(i31.POLYGON_OFFSET_FILL), i31.disable(i31.SCISSOR_TEST),
 i31.disable(i31.STENCIL_TEST), i31.disable(i31.SAMPLE_ALPHA_TO_COVERAGE), i31.blendEquation(i31.FUNC_ADD), i31.blendFunc(i31.ONE, i31.ZERO),
 i31.blendFuncSeparate(i31.ONE, i31.ZERO, i31.ONE, i31.ZERO), i31.blendColor(0, 0, 0, 0), i31.colorMask(true, true, true, true), i31.clearColor(0,
 0, 0, 0), i31.depthMask(true), i31.depthFunc(i31.LESS), a.setReversed(false), i31.clearDepth(1), i31.stencilMask(4294967295), i31.stencilFunc(i31.ALWAYS,
 0, 4294967295), i31.stencilOp(i31.KEEP, i31.KEEP, i31.KEEP), i31.clearStencil(0), i31.cullFace(i31.BACK), i31.frontFace(i31.CCW), i31.polygonOffset(0,
 0), i31.activeTexture(i31.TEXTURE0), i31.bindFramebuffer(i31.FRAMEBUFFER, null), i31.bindFramebuffer(i31.DRAW_FRAMEBUFFER, null), i31.bindFramebuffer(i31.READ_FRAMEBUFFER,
 null), i31.useProgram(null), i31.lineWidth(1), i31.scissor(0, 0, i31.canvas.width, i31.canvas.height), i31.viewport(0, 0, i31.canvas.width,
 i31.canvas.height), h = {}, de = null, ve = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), d = [], g = null, y = false, m = null, p = null,
 b = null, M = null, x = null, C = null, A = null, I = new ce(0, 0, 0), D = 0, S = false, _ = null, P = null, F = null, k = null, H = null, Je.set(0,
 0, i31.canvas.width, i31.canvas.height), st.set(0, 0, i31.canvas.width, i31.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return { buffers: { color: r, depth: a, stencil: o }, enable: ne, disable: Me, bindFramebuffer: Pe, drawBuffers: Ee, useProgram: qe, setBlending: te,
 setMaterial: J, setFlipSided: $, setCullFace: K, setLineWidth: ue, setPolygonOffset: se, setScissorTest: fe, activeTexture: Be, bindTexture: Oe,
 unbindTexture: E, compressedTexImage2D: v, compressedTexImage3D: O, texImage2D: Ce, texImage3D: re, updateUBOMapping: Ie, uniformBlockBinding: ge,
 texStorage2D: he, texStorage3D: Ae, texSubImage2D: G, texSubImage3D: ee, compressedTexSubImage2D: X, compressedTexSubImage3D: we, scissor: xe,
 viewport: Ue, reset: Ve };
}
function yy(i31, e, t, n, s, r, a) {
  let o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent),
 c = new j(), h = /* @__PURE__ */ new WeakMap(), u, f = /* @__PURE__ */ new WeakMap(), d = false;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(E, v) {
    return d ? new OffscreenCanvas(E, v) : er("canvas");
  }
  function y(E, v, O) {
    let G = 1, ee = Oe(E);
    if ((ee.width > O || ee.height > O) && (G = O / Math.max(ee.width, ee.height)), G < 1) if (typeof HTMLImageElement < "u" && E instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && E instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && E instanceof ImageBitmap || typeof VideoFrame < "u" && E instanceof VideoFrame) {

      let X = Math.floor(G * ee.width), we = Math.floor(G * ee.height);
      u === void 0 && (u = g(X, we));
      let he = v ? g(X, we) : u;
      return he.width = X, he.height = we, he.getContext("2d").drawImage(E, 0, 0, X, we), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + ee.width + "x" + ee.height + ") to (" + X + "x" + we + ")."),
 he;
    } else return "data" in E && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + ee.width + "x" + ee.height + ")."),
 E;
    return E;
  }
  function m(E) {
    return E.generateMipmaps;
  }
  function p(E) {
    i31.generateMipmap(E);
  }
  function b(E) {
    return E.isWebGLCubeRenderTarget ? i31.TEXTURE_CUBE_MAP : E.isWebGL3DRenderTarget ? i31.TEXTURE_3D : E.isWebGLArrayRenderTarget || E.isCompressedArrayTexture ? i31.TEXTURE_2D_ARRAY : i31.TEXTURE_2D;
  }
  function M(E, v, O, G, ee = false) {
    if (E !== null) {
      if (i31[E] !== void 0) return i31[E];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + E + "'");
    }
    let X = v;
    if (v === i31.RED && (O === i31.FLOAT && (X = i31.R32F), O === i31.HALF_FLOAT && (X = i31.R16F), O === i31.UNSIGNED_BYTE && (X = i31.R8)),
 v === i31.RED_INTEGER && (O === i31.UNSIGNED_BYTE && (X = i31.R8UI), O === i31.UNSIGNED_SHORT && (X = i31.R16UI), O === i31.UNSIGNED_INT && (X = i31.R32UI),
 O === i31.BYTE && (X = i31.R8I), O === i31.SHORT && (X = i31.R16I), O === i31.INT && (X = i31.R32I)), v === i31.RG && (O === i31.FLOAT && (X = i31.RG32F),
 O === i31.HALF_FLOAT && (X = i31.RG16F), O === i31.UNSIGNED_BYTE && (X = i31.RG8)), v === i31.RG_INTEGER && (O === i31.UNSIGNED_BYTE && (X = i31.RG8UI),
 O === i31.UNSIGNED_SHORT && (X = i31.RG16UI), O === i31.UNSIGNED_INT && (X = i31.RG32UI), O === i31.BYTE && (X = i31.RG8I), O === i31.SHORT && (X = i31.RG16I),
 O === i31.INT && (X = i31.RG32I)), v === i31.RGB_INTEGER && (O === i31.UNSIGNED_BYTE && (X = i31.RGB8UI), O === i31.UNSIGNED_SHORT && (X = i31.RGB16UI),
 O === i31.UNSIGNED_INT && (X = i31.RGB32UI), O === i31.BYTE && (X = i31.RGB8I), O === i31.SHORT && (X = i31.RGB16I), O === i31.INT && (X = i31.RGB32I)),
 v === i31.RGBA_INTEGER && (O === i31.UNSIGNED_BYTE && (X = i31.RGBA8UI), O === i31.UNSIGNED_SHORT && (X = i31.RGBA16UI), O === i31.UNSIGNED_INT && (X = i31.RGBA32UI),
 O === i31.BYTE && (X = i31.RGBA8I), O === i31.SHORT && (X = i31.RGBA16I), O === i31.INT && (X = i31.RGBA32I)), v === i31.RGB && (O === i31.UNSIGNED_INT_5_9_9_9_REV && (X = i31.RGB9_E5),
 O === i31.UNSIGNED_INT_10F_11F_11F_REV && (X = i31.R11F_G11F_B10F)), v === i31.RGBA) {
      let we = ee ? Qs : $e.getTransfer(G);
      O === i31.FLOAT && (X = i31.RGBA32F), O === i31.HALF_FLOAT && (X = i31.RGBA16F), O === i31.UNSIGNED_BYTE && (X = we === et ? i31.SRGB8_ALPHA8 : i31.RGBA8),
 O === i31.UNSIGNED_SHORT_4_4_4_4 && (X = i31.RGBA4), O === i31.UNSIGNED_SHORT_5_5_5_1 && (X = i31.RGB5_A1);
    }
    return (X === i31.R16F || X === i31.R32F || X === i31.RG16F || X === i31.RG32F || X === i31.RGBA16F || X === i31.RGBA32F) && e.get("EXT_color_buffer_float"),
 X;
  }
  function x(E, v) {
    let O;
    return E ? v === null || v === di || v === bs ? O = i31.DEPTH24_STENCIL8 : v === En ? O = i31.DEPTH32F_STENCIL8 : v === Ss && (O = i31.DEPTH24_STENCIL8,
 console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : v === null || v === di || v === bs ? O = i31.DEPTH_COMPONENT24 : v === En ? O = i31.DEPTH_COMPONENT32F : v === Ss && (O = i31.DEPTH_COMPONENT16),
 O;
  }
  function C(E, v) {
    return m(E) === true || E.isFramebufferTexture && E.minFilter !== qt && E.minFilter !== vn ? Math.log2(Math.max(v.width, v.height)) + 1 : E.mipmaps !== void 0 && E.mipmaps.length > 0 ? E.mipmaps.length : E.isCompressedTexture && Array.isArray(E.image) ? v.mipmaps.length : 1;
  }
  function A(E) {
    let v = E.target;
    v.removeEventListener("dispose", A), D(v), v.isVideoTexture && h.delete(v);
  }
  function I(E) {
    let v = E.target;
    v.removeEventListener("dispose", I), _(v);
  }
  function D(E) {
    let v = n.get(E);
    if (v.__webglInit === void 0) return;
    let O = E.source, G = f.get(O);
    if (G) {
      let ee = G[v.__cacheKey];
      ee.usedTimes--, ee.usedTimes === 0 && S(E), Object.keys(G).length === 0 && f.delete(O);
    }
    n.remove(E);
  }
  function S(E) {
    let v = n.get(E);
    i31.deleteTexture(v.__webglTexture);
    let O = E.source, G = f.get(O);
    delete G[v.__cacheKey], a.memory.textures--;
  }
  function _(E) {
    let v = n.get(E);
    if (E.depthTexture && (E.depthTexture.dispose(), n.remove(E.depthTexture)), E.isWebGLCubeRenderTarget) for (let G = 0; G < 6; G++) {
      if (Array.isArray(v.__webglFramebuffer[G])) for (let ee = 0; ee < v.__webglFramebuffer[G].length; ee++) i31.deleteFramebuffer(v.__webglFramebuffer[G][ee]);
      else i31.deleteFramebuffer(v.__webglFramebuffer[G]);
      v.__webglDepthbuffer && i31.deleteRenderbuffer(v.__webglDepthbuffer[G]);
    }
    else {
      if (Array.isArray(v.__webglFramebuffer)) for (let G = 0; G < v.__webglFramebuffer.length; G++) i31.deleteFramebuffer(v.__webglFramebuffer[G]);
      else i31.deleteFramebuffer(v.__webglFramebuffer);
      if (v.__webglDepthbuffer && i31.deleteRenderbuffer(v.__webglDepthbuffer), v.__webglMultisampledFramebuffer && i31.deleteFramebuffer(v.__webglMultisampledFramebuffer),
 v.__webglColorRenderbuffer) for (let G = 0; G < v.__webglColorRenderbuffer.length; G++) v.__webglColorRenderbuffer[G] && i31.deleteRenderbuffer(v.__webglColorRenderbuffer[G]);
      v.__webglDepthRenderbuffer && i31.deleteRenderbuffer(v.__webglDepthRenderbuffer);
    }
    let O = E.textures;
    for (let G = 0, ee = O.length; G < ee; G++) {
      let X = n.get(O[G]);
      X.__webglTexture && (i31.deleteTexture(X.__webglTexture), a.memory.textures--), n.remove(O[G]);
    }
    n.remove(E);
  }
  let P = 0;
  function F() {
    P = 0;
  }
  function k() {
    let E = P;
    return E >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + E + " texture units while this GPU supports only " + s.maxTextures),
 P += 1, E;
  }
  function H(E) {
    let v = [];
    return v.push(E.wrapS), v.push(E.wrapT), v.push(E.wrapR || 0), v.push(E.magFilter), v.push(E.minFilter), v.push(E.anisotropy), v.push(E.internalFormat),
 v.push(E.format), v.push(E.type), v.push(E.generateMipmaps), v.push(E.premultiplyAlpha), v.push(E.flipY), v.push(E.unpackAlignment), v.push(E.colorSpace),
 v.join();
  }
  function Y(E, v) {
    let O = n.get(E);
    if (E.isVideoTexture && fe(E), E.isRenderTargetTexture === false && E.isExternalTexture !== true && E.version > 0 && O.__version !== E.version) {

      let G = E.image;
      if (G === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (G.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Z(O, E, v);
        return;
      }
    } else E.isExternalTexture && (O.__webglTexture = E.sourceTexture ? E.sourceTexture : null);
    t.bindTexture(i31.TEXTURE_2D, O.__webglTexture, i31.TEXTURE0 + v);
  }
  function W(E, v) {
    let O = n.get(E);
    if (E.isRenderTargetTexture === false && E.version > 0 && O.__version !== E.version) {
      Z(O, E, v);
      return;
    }
    t.bindTexture(i31.TEXTURE_2D_ARRAY, O.__webglTexture, i31.TEXTURE0 + v);
  }
  function ie(E, v) {
    let O = n.get(E);
    if (E.isRenderTargetTexture === false && E.version > 0 && O.__version !== E.version) {
      Z(O, E, v);
      return;
    }
    t.bindTexture(i31.TEXTURE_3D, O.__webglTexture, i31.TEXTURE0 + v);
  }
  function V(E, v) {
    let O = n.get(E);
    if (E.version > 0 && O.__version !== E.version) {
      ne(O, E, v);
      return;
    }
    t.bindTexture(i31.TEXTURE_CUBE_MAP, O.__webglTexture, i31.TEXTURE0 + v);
  }
  let de = { [Ai]: i31.REPEAT, [ri]: i31.CLAMP_TO_EDGE, [wa]: i31.MIRRORED_REPEAT }, ve = { [qt]: i31.NEAREST, [yu]: i31.NEAREST_MIPMAP_NEAREST,
 [Pr]: i31.NEAREST_MIPMAP_LINEAR, [vn]: i31.LINEAR, [Eo]: i31.LINEAR_MIPMAP_NEAREST, [fi]: i31.LINEAR_MIPMAP_LINEAR }, Se = { [Mu]: i31.NEVER,
 [Cu]: i31.ALWAYS, [Su]: i31.LESS, [Ic]: i31.LEQUAL, [bu]: i31.EQUAL, [Au]: i31.GEQUAL, [Tu]: i31.GREATER, [Eu]: i31.NOTEQUAL };
  function ze(E, v) {
    if (v.type === En && e.has("OES_texture_float_linear") === false && (v.magFilter === vn || v.magFilter === Eo || v.magFilter === Pr || v.magFilter === fi || v.minFilter === vn || v.minFilter === Eo || v.minFilter === Pr || v.minFilter === fi) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),
 i31.texParameteri(E, i31.TEXTURE_WRAP_S, de[v.wrapS]), i31.texParameteri(E, i31.TEXTURE_WRAP_T, de[v.wrapT]), (E === i31.TEXTURE_3D || E === i31.TEXTURE_2D_ARRAY) && i31.texParameteri(E,
 i31.TEXTURE_WRAP_R, de[v.wrapR]), i31.texParameteri(E, i31.TEXTURE_MAG_FILTER, ve[v.magFilter]), i31.texParameteri(E, i31.TEXTURE_MIN_FILTER,
 ve[v.minFilter]), v.compareFunction && (i31.texParameteri(E, i31.TEXTURE_COMPARE_MODE, i31.COMPARE_REF_TO_TEXTURE), i31.texParameteri(E, i31.TEXTURE_COMPARE_FUNC,
 Se[v.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
      if (v.magFilter === qt || v.minFilter !== Pr && v.minFilter !== fi || v.type === En && e.has("OES_texture_float_linear") === false) return;
      if (v.anisotropy > 1 || n.get(v).__currentAnisotropy) {
        let O = e.get("EXT_texture_filter_anisotropic");
        i31.texParameterf(E, O.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, s.getMaxAnisotropy())), n.get(v).__currentAnisotropy = v.anisotropy;
      }
    }
  }
  function Je(E, v) {
    let O = false;
    E.__webglInit === void 0 && (E.__webglInit = true, v.addEventListener("dispose", A));
    let G = v.source, ee = f.get(G);
    ee === void 0 && (ee = {}, f.set(G, ee));
    let X = H(v);
    if (X !== E.__cacheKey) {
      ee[X] === void 0 && (ee[X] = { texture: i31.createTexture(), usedTimes: 0 }, a.memory.textures++, O = true), ee[X].usedTimes++;
      let we = ee[E.__cacheKey];
      we !== void 0 && (ee[E.__cacheKey].usedTimes--, we.usedTimes === 0 && S(v)), E.__cacheKey = X, E.__webglTexture = ee[X].texture;
    }
    return O;
  }
  function st(E, v, O) {
    return Math.floor(Math.floor(E / O) / v);
  }
  function Qe(E, v, O, G) {
    let X = E.updateRanges;
    if (X.length === 0) t.texSubImage2D(i31.TEXTURE_2D, 0, 0, 0, v.width, v.height, O, G, v.data);
    else {
      X.sort((re, xe) => re.start - xe.start);
      let we = 0;
      for (let re = 1; re < X.length; re++) {
        let xe = X[we], Ue = X[re], Ie = xe.start + xe.count, ge = st(Ue.start, v.width, 4), Ve = st(xe.start, v.width, 4);
        Ue.start <= Ie + 1 && ge === Ve && st(Ue.start + Ue.count - 1, v.width, 4) === ge ? xe.count = Math.max(xe.count, Ue.start + Ue.count - xe.start) : (++we,
 X[we] = Ue);
      }
      X.length = we + 1;
      let he = i31.getParameter(i31.UNPACK_ROW_LENGTH), Ae = i31.getParameter(i31.UNPACK_SKIP_PIXELS), Ce = i31.getParameter(i31.UNPACK_SKIP_ROWS);
      i31.pixelStorei(i31.UNPACK_ROW_LENGTH, v.width);
      for (let re = 0, xe = X.length; re < xe; re++) {
        let Ue = X[re], Ie = Math.floor(Ue.start / 4), ge = Math.ceil(Ue.count / 4), Ve = Ie % v.width, L = Math.floor(Ie / v.width), le = ge,
 pe = 1;
        i31.pixelStorei(i31.UNPACK_SKIP_PIXELS, Ve), i31.pixelStorei(i31.UNPACK_SKIP_ROWS, L), t.texSubImage2D(i31.TEXTURE_2D, 0, Ve, L, le,
 pe, O, G, v.data);
      }
      E.clearUpdateRanges(), i31.pixelStorei(i31.UNPACK_ROW_LENGTH, he), i31.pixelStorei(i31.UNPACK_SKIP_PIXELS, Ae), i31.pixelStorei(i31.UNPACK_SKIP_ROWS,
 Ce);
    }
  }
  function Z(E, v, O) {
    let G = i31.TEXTURE_2D;
    (v.isDataArrayTexture || v.isCompressedArrayTexture) && (G = i31.TEXTURE_2D_ARRAY), v.isData3DTexture && (G = i31.TEXTURE_3D);
    let ee = Je(E, v), X = v.source;
    t.bindTexture(G, E.__webglTexture, i31.TEXTURE0 + O);
    let we = n.get(X);
    if (X.version !== we.__version || ee === true) {
      t.activeTexture(i31.TEXTURE0 + O);
      let he = $e.getPrimaries($e.workingColorSpace), Ae = v.colorSpace === Jn ? null : $e.getPrimaries(v.colorSpace), Ce = v.colorSpace === Jn || he === Ae ? i31.NONE : i31.BROWSER_DEFAULT_WEBGL;
      i31.pixelStorei(i31.UNPACK_FLIP_Y_WEBGL, v.flipY), i31.pixelStorei(i31.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), i31.pixelStorei(i31.UNPACK_ALIGNMENT,
 v.unpackAlignment), i31.pixelStorei(i31.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ce);
      let re = y(v.image, false, s.maxTextureSize);
      re = Be(v, re);
      let xe = r.convert(v.format, v.colorSpace), Ue = r.convert(v.type), Ie = M(v.internalFormat, xe, Ue, v.colorSpace, v.isVideoTexture);
      ze(G, v);
      let ge, Ve = v.mipmaps, L = v.isVideoTexture !== true, le = we.__version === void 0 || ee === true, pe = X.dataReady, be = C(v, re);
      if (v.isDepthTexture) Ie = x(v.format === Ts, v.type), le && (L ? t.texStorage2D(i31.TEXTURE_2D, 1, Ie, re.width, re.height) : t.texImage2D(i31.TEXTURE_2D,
 0, Ie, re.width, re.height, 0, xe, Ue, null));
      else if (v.isDataTexture) if (Ve.length > 0) {
        L && le && t.texStorage2D(i31.TEXTURE_2D, be, Ie, Ve[0].width, Ve[0].height);
        for (let ae = 0, Q = Ve.length; ae < Q; ae++) ge = Ve[ae], L ? pe && t.texSubImage2D(i31.TEXTURE_2D, ae, 0, 0, ge.width, ge.height, xe,
 Ue, ge.data) : t.texImage2D(i31.TEXTURE_2D, ae, Ie, ge.width, ge.height, 0, xe, Ue, ge.data);
        v.generateMipmaps = false;
      } else L ? (le && t.texStorage2D(i31.TEXTURE_2D, be, Ie, re.width, re.height), pe && Qe(v, re, xe, Ue)) : t.texImage2D(i31.TEXTURE_2D,
 0, Ie, re.width, re.height, 0, xe, Ue, re.data);
      else if (v.isCompressedTexture) if (v.isCompressedArrayTexture) {
        L && le && t.texStorage3D(i31.TEXTURE_2D_ARRAY, be, Ie, Ve[0].width, Ve[0].height, re.depth);
        for (let ae = 0, Q = Ve.length; ae < Q; ae++) if (ge = Ve[ae], v.format !== fn) if (xe !== null) if (L) {
          if (pe) if (v.layerUpdates.size > 0) {
            let Re = Oc(ge.width, ge.height, v.format, v.type);
            for (let ke of v.layerUpdates) {
              let dt = ge.data.subarray(ke * Re / ge.data.BYTES_PER_ELEMENT, (ke + 1) * Re / ge.data.BYTES_PER_ELEMENT);
              t.compressedTexSubImage3D(i31.TEXTURE_2D_ARRAY, ae, 0, 0, ke, ge.width, ge.height, 1, xe, dt);
            }
            v.clearLayerUpdates();
          } else t.compressedTexSubImage3D(i31.TEXTURE_2D_ARRAY, ae, 0, 0, 0, ge.width, ge.height, re.depth, xe, ge.data);
        } else t.compressedTexImage3D(i31.TEXTURE_2D_ARRAY, ae, Ie, ge.width, ge.height, re.depth, 0, ge.data, 0, 0);
        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else L ? pe && t.texSubImage3D(i31.TEXTURE_2D_ARRAY, ae, 0, 0, 0, ge.width, ge.height, re.depth, xe, Ue, ge.data) : t.texImage3D(i31.TEXTURE_2D_ARRAY,
 ae, Ie, ge.width, ge.height, re.depth, 0, xe, Ue, ge.data);
      } else {
        L && le && t.texStorage2D(i31.TEXTURE_2D, be, Ie, Ve[0].width, Ve[0].height);
        for (let ae = 0, Q = Ve.length; ae < Q; ae++) ge = Ve[ae], v.format !== fn ? xe !== null ? L ? pe && t.compressedTexSubImage2D(i31.TEXTURE_2D,
 ae, 0, 0, ge.width, ge.height, xe, ge.data) : t.compressedTexImage2D(i31.TEXTURE_2D, ae, Ie, ge.width, ge.height, 0, ge.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : L ? pe && t.texSubImage2D(i31.TEXTURE_2D,
 ae, 0, 0, ge.width, ge.height, xe, Ue, ge.data) : t.texImage2D(i31.TEXTURE_2D, ae, Ie, ge.width, ge.height, 0, xe, Ue, ge.data);
      }
      else if (v.isDataArrayTexture) if (L) {
        if (le && t.texStorage3D(i31.TEXTURE_2D_ARRAY, be, Ie, re.width, re.height, re.depth), pe) if (v.layerUpdates.size > 0) {
          let ae = Oc(re.width, re.height, v.format, v.type);
          for (let Q of v.layerUpdates) {
            let Re = re.data.subarray(Q * ae / re.data.BYTES_PER_ELEMENT, (Q + 1) * ae / re.data.BYTES_PER_ELEMENT);
            t.texSubImage3D(i31.TEXTURE_2D_ARRAY, 0, 0, 0, Q, re.width, re.height, 1, xe, Ue, Re);
          }
          v.clearLayerUpdates();
        } else t.texSubImage3D(i31.TEXTURE_2D_ARRAY, 0, 0, 0, 0, re.width, re.height, re.depth, xe, Ue, re.data);
      } else t.texImage3D(i31.TEXTURE_2D_ARRAY, 0, Ie, re.width, re.height, re.depth, 0, xe, Ue, re.data);
      else if (v.isData3DTexture) L ? (le && t.texStorage3D(i31.TEXTURE_3D, be, Ie, re.width, re.height, re.depth), pe && t.texSubImage3D(i31.TEXTURE_3D,
 0, 0, 0, 0, re.width, re.height, re.depth, xe, Ue, re.data)) : t.texImage3D(i31.TEXTURE_3D, 0, Ie, re.width, re.height, re.depth, 0, xe, Ue,
 re.data);
      else if (v.isFramebufferTexture) {
        if (le) if (L) t.texStorage2D(i31.TEXTURE_2D, be, Ie, re.width, re.height);
        else {
          let ae = re.width, Q = re.height;
          for (let Re = 0; Re < be; Re++) t.texImage2D(i31.TEXTURE_2D, Re, Ie, ae, Q, 0, xe, Ue, null), ae >>= 1, Q >>= 1;
        }
      } else if (Ve.length > 0) {
        if (L && le) {
          let ae = Oe(Ve[0]);
          t.texStorage2D(i31.TEXTURE_2D, be, Ie, ae.width, ae.height);
        }
        for (let ae = 0, Q = Ve.length; ae < Q; ae++) ge = Ve[ae], L ? pe && t.texSubImage2D(i31.TEXTURE_2D, ae, 0, 0, xe, Ue, ge) : t.texImage2D(i31.TEXTURE_2D,
 ae, Ie, xe, Ue, ge);
        v.generateMipmaps = false;
      } else if (L) {
        if (le) {
          let ae = Oe(re);
          t.texStorage2D(i31.TEXTURE_2D, be, Ie, ae.width, ae.height);
        }
        pe && t.texSubImage2D(i31.TEXTURE_2D, 0, 0, 0, xe, Ue, re);
      } else t.texImage2D(i31.TEXTURE_2D, 0, Ie, xe, Ue, re);
      m(v) && p(G), we.__version = X.version, v.onUpdate && v.onUpdate(v);
    }
    E.__version = v.version;
  }
  function ne(E, v, O) {
    if (v.image.length !== 6) return;
    let G = Je(E, v), ee = v.source;
    t.bindTexture(i31.TEXTURE_CUBE_MAP, E.__webglTexture, i31.TEXTURE0 + O);
    let X = n.get(ee);
    if (ee.version !== X.__version || G === true) {
      t.activeTexture(i31.TEXTURE0 + O);
      let we = $e.getPrimaries($e.workingColorSpace), he = v.colorSpace === Jn ? null : $e.getPrimaries(v.colorSpace), Ae = v.colorSpace === Jn || we === he ? i31.NONE : i31.BROWSER_DEFAULT_WEBGL;
      i31.pixelStorei(i31.UNPACK_FLIP_Y_WEBGL, v.flipY), i31.pixelStorei(i31.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), i31.pixelStorei(i31.UNPACK_ALIGNMENT,
 v.unpackAlignment), i31.pixelStorei(i31.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ae);
      let Ce = v.isCompressedTexture || v.image[0].isCompressedTexture, re = v.image[0] && v.image[0].isDataTexture, xe = [];
      for (let Q = 0; Q < 6; Q++) !Ce && !re ? xe[Q] = y(v.image[Q], true, s.maxCubemapSize) : xe[Q] = re ? v.image[Q].image : v.image[Q], xe[Q] = Be(v,
 xe[Q]);
      let Ue = xe[0], Ie = r.convert(v.format, v.colorSpace), ge = r.convert(v.type), Ve = M(v.internalFormat, Ie, ge, v.colorSpace), L = v.isVideoTexture !== true,
 le = X.__version === void 0 || G === true, pe = ee.dataReady, be = C(v, Ue);
      ze(i31.TEXTURE_CUBE_MAP, v);
      let ae;
      if (Ce) {
        L && le && t.texStorage2D(i31.TEXTURE_CUBE_MAP, be, Ve, Ue.width, Ue.height);
        for (let Q = 0; Q < 6; Q++) {
          ae = xe[Q].mipmaps;
          for (let Re = 0; Re < ae.length; Re++) {
            let ke = ae[Re];
            v.format !== fn ? Ie !== null ? L ? pe && t.compressedTexSubImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Re, 0, 0, ke.width, ke.height,
 Ie, ke.data) : t.compressedTexImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Re, Ve, ke.width, ke.height, 0, ke.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : L ? pe && t.texSubImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q,
 Re, 0, 0, ke.width, ke.height, Ie, ge, ke.data) : t.texImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Re, Ve, ke.width, ke.height, 0, Ie, ge,
 ke.data);
          }
        }
      } else {
        if (ae = v.mipmaps, L && le) {
          ae.length > 0 && be++;
          let Q = Oe(xe[0]);
          t.texStorage2D(i31.TEXTURE_CUBE_MAP, be, Ve, Q.width, Q.height);
        }
        for (let Q = 0; Q < 6; Q++) if (re) {
          L ? pe && t.texSubImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q, 0, 0, 0, xe[Q].width, xe[Q].height, Ie, ge, xe[Q].data) : t.texImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q,
 0, Ve, xe[Q].width, xe[Q].height, 0, Ie, ge, xe[Q].data);
          for (let Re = 0; Re < ae.length; Re++) {
            let dt = ae[Re].image[Q].image;
            L ? pe && t.texSubImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Re + 1, 0, 0, dt.width, dt.height, Ie, ge, dt.data) : t.texImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q,
 Re + 1, Ve, dt.width, dt.height, 0, Ie, ge, dt.data);
          }
        } else {
          L ? pe && t.texSubImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q, 0, 0, 0, Ie, ge, xe[Q]) : t.texImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q,
 0, Ve, Ie, ge, xe[Q]);
          for (let Re = 0; Re < ae.length; Re++) {
            let ke = ae[Re];
            L ? pe && t.texSubImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Re + 1, 0, 0, Ie, ge, ke.image[Q]) : t.texImage2D(i31.TEXTURE_CUBE_MAP_POSITIVE_X + Q,
 Re + 1, Ve, Ie, ge, ke.image[Q]);
          }
        }
      }
      m(v) && p(i31.TEXTURE_CUBE_MAP), X.__version = ee.version, v.onUpdate && v.onUpdate(v);
    }
    E.__version = v.version;
  }
  function Me(E, v, O, G, ee, X) {
    let we = r.convert(O.format, O.colorSpace), he = r.convert(O.type), Ae = M(O.internalFormat, we, he, O.colorSpace), Ce = n.get(v), re = n.get(O);
    if (re.__renderTarget = v, !Ce.__hasExternalTextures) {
      let xe = Math.max(1, v.width >> X), Ue = Math.max(1, v.height >> X);
      ee === i31.TEXTURE_3D || ee === i31.TEXTURE_2D_ARRAY ? t.texImage3D(ee, X, Ae, xe, Ue, v.depth, 0, we, he, null) : t.texImage2D(ee, X,
 Ae, xe, Ue, 0, we, he, null);
    }
    t.bindFramebuffer(i31.FRAMEBUFFER, E), se(v) ? o.framebufferTexture2DMultisampleEXT(i31.FRAMEBUFFER, G, ee, re.__webglTexture, 0, ue(v)) : (ee === i31.TEXTURE_2D || ee >= i31.TEXTURE_CUBE_MAP_POSITIVE_X && ee <= i31.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i31.framebufferTexture2D(i31.FRAMEBUFFER,
 G, ee, re.__webglTexture, X), t.bindFramebuffer(i31.FRAMEBUFFER, null);
  }
  function Pe(E, v, O) {
    if (i31.bindRenderbuffer(i31.RENDERBUFFER, E), v.depthBuffer) {
      let G = v.depthTexture, ee = G && G.isDepthTexture ? G.type : null, X = x(v.stencilBuffer, ee), we = v.stencilBuffer ? i31.DEPTH_STENCIL_ATTACHMENT : i31.DEPTH_ATTACHMENT,
 he = ue(v);
      se(v) ? o.renderbufferStorageMultisampleEXT(i31.RENDERBUFFER, he, X, v.width, v.height) : O ? i31.renderbufferStorageMultisample(i31.RENDERBUFFER,
 he, X, v.width, v.height) : i31.renderbufferStorage(i31.RENDERBUFFER, X, v.width, v.height), i31.framebufferRenderbuffer(i31.FRAMEBUFFER, we,
 i31.RENDERBUFFER, E);
    } else {
      let G = v.textures;
      for (let ee = 0; ee < G.length; ee++) {
        let X = G[ee], we = r.convert(X.format, X.colorSpace), he = r.convert(X.type), Ae = M(X.internalFormat, we, he, X.colorSpace), Ce = ue(v);
        O && se(v) === false ? i31.renderbufferStorageMultisample(i31.RENDERBUFFER, Ce, Ae, v.width, v.height) : se(v) ? o.renderbufferStorageMultisampleEXT(i31.RENDERBUFFER,
 Ce, Ae, v.width, v.height) : i31.renderbufferStorage(i31.RENDERBUFFER, Ae, v.width, v.height);
      }
    }
    i31.bindRenderbuffer(i31.RENDERBUFFER, null);
  }
  function Ee(E, v) {
    if (v && v.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (t.bindFramebuffer(i31.FRAMEBUFFER, E), !(v.depthTexture && v.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let G = n.get(v.depthTexture);
    G.__renderTarget = v, (!G.__webglTexture || v.depthTexture.image.width !== v.width || v.depthTexture.image.height !== v.height) && (v.depthTexture.image.width = v.width,
 v.depthTexture.image.height = v.height, v.depthTexture.needsUpdate = true), Y(v.depthTexture, 0);
    let ee = G.__webglTexture, X = ue(v);
    if (v.depthTexture.format === ls) se(v) ? o.framebufferTexture2DMultisampleEXT(i31.FRAMEBUFFER, i31.DEPTH_ATTACHMENT, i31.TEXTURE_2D, ee,
 0, X) : i31.framebufferTexture2D(i31.FRAMEBUFFER, i31.DEPTH_ATTACHMENT, i31.TEXTURE_2D, ee, 0);
    else if (v.depthTexture.format === Ts) se(v) ? o.framebufferTexture2DMultisampleEXT(i31.FRAMEBUFFER, i31.DEPTH_STENCIL_ATTACHMENT, i31.TEXTURE_2D,
 ee, 0, X) : i31.framebufferTexture2D(i31.FRAMEBUFFER, i31.DEPTH_STENCIL_ATTACHMENT, i31.TEXTURE_2D, ee, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function qe(E) {
    let v = n.get(E), O = E.isWebGLCubeRenderTarget === true;
    if (v.__boundDepthTexture !== E.depthTexture) {
      let G = E.depthTexture;
      if (v.__depthDisposeCallback && v.__depthDisposeCallback(), G) {
        let ee = () => {
          delete v.__boundDepthTexture, delete v.__depthDisposeCallback, G.removeEventListener("dispose", ee);
        };
        G.addEventListener("dispose", ee), v.__depthDisposeCallback = ee;
      }
      v.__boundDepthTexture = G;
    }
    if (E.depthTexture && !v.__autoAllocateDepthBuffer) {
      if (O) throw new Error("target.depthTexture not supported in Cube render targets");
      let G = E.texture.mipmaps;
      G && G.length > 0 ? Ee(v.__webglFramebuffer[0], E) : Ee(v.__webglFramebuffer, E);
    } else if (O) {
      v.__webglDepthbuffer = [];
      for (let G = 0; G < 6; G++) if (t.bindFramebuffer(i31.FRAMEBUFFER, v.__webglFramebuffer[G]), v.__webglDepthbuffer[G] === void 0) v.__webglDepthbuffer[G] = i31.createRenderbuffer(),
 Pe(v.__webglDepthbuffer[G], E, false);
      else {
        let ee = E.stencilBuffer ? i31.DEPTH_STENCIL_ATTACHMENT : i31.DEPTH_ATTACHMENT, X = v.__webglDepthbuffer[G];
        i31.bindRenderbuffer(i31.RENDERBUFFER, X), i31.framebufferRenderbuffer(i31.FRAMEBUFFER, ee, i31.RENDERBUFFER, X);
      }
    } else {
      let G = E.texture.mipmaps;
      if (G && G.length > 0 ? t.bindFramebuffer(i31.FRAMEBUFFER, v.__webglFramebuffer[0]) : t.bindFramebuffer(i31.FRAMEBUFFER, v.__webglFramebuffer),
 v.__webglDepthbuffer === void 0) v.__webglDepthbuffer = i31.createRenderbuffer(), Pe(v.__webglDepthbuffer, E, false);
      else {
        let ee = E.stencilBuffer ? i31.DEPTH_STENCIL_ATTACHMENT : i31.DEPTH_ATTACHMENT, X = v.__webglDepthbuffer;
        i31.bindRenderbuffer(i31.RENDERBUFFER, X), i31.framebufferRenderbuffer(i31.FRAMEBUFFER, ee, i31.RENDERBUFFER, X);
      }
    }
    t.bindFramebuffer(i31.FRAMEBUFFER, null);
  }
  function ft(E, v, O) {
    let G = n.get(E);
    v !== void 0 && Me(G.__webglFramebuffer, E, E.texture, i31.COLOR_ATTACHMENT0, i31.TEXTURE_2D, 0), O !== void 0 && qe(E);
  }
  function w(E) {
    let v = E.texture, O = n.get(E), G = n.get(v);
    E.addEventListener("dispose", I);
    let ee = E.textures, X = E.isWebGLCubeRenderTarget === true, we = ee.length > 1;
    if (we || (G.__webglTexture === void 0 && (G.__webglTexture = i31.createTexture()), G.__version = v.version, a.memory.textures++), X) {
      O.__webglFramebuffer = [];
      for (let he = 0; he < 6; he++) if (v.mipmaps && v.mipmaps.length > 0) {
        O.__webglFramebuffer[he] = [];
        for (let Ae = 0; Ae < v.mipmaps.length; Ae++) O.__webglFramebuffer[he][Ae] = i31.createFramebuffer();
      } else O.__webglFramebuffer[he] = i31.createFramebuffer();
    } else {
      if (v.mipmaps && v.mipmaps.length > 0) {
        O.__webglFramebuffer = [];
        for (let he = 0; he < v.mipmaps.length; he++) O.__webglFramebuffer[he] = i31.createFramebuffer();
      } else O.__webglFramebuffer = i31.createFramebuffer();
      if (we) for (let he = 0, Ae = ee.length; he < Ae; he++) {
        let Ce = n.get(ee[he]);
        Ce.__webglTexture === void 0 && (Ce.__webglTexture = i31.createTexture(), a.memory.textures++);
      }
      if (E.samples > 0 && se(E) === false) {
        O.__webglMultisampledFramebuffer = i31.createFramebuffer(), O.__webglColorRenderbuffer = [], t.bindFramebuffer(i31.FRAMEBUFFER, O.__webglMultisampledFramebuffer);
        for (let he = 0; he < ee.length; he++) {
          let Ae = ee[he];
          O.__webglColorRenderbuffer[he] = i31.createRenderbuffer(), i31.bindRenderbuffer(i31.RENDERBUFFER, O.__webglColorRenderbuffer[he]);
          let Ce = r.convert(Ae.format, Ae.colorSpace), re = r.convert(Ae.type), xe = M(Ae.internalFormat, Ce, re, Ae.colorSpace, E.isXRRenderTarget === true),
 Ue = ue(E);
          i31.renderbufferStorageMultisample(i31.RENDERBUFFER, Ue, xe, E.width, E.height), i31.framebufferRenderbuffer(i31.FRAMEBUFFER, i31.COLOR_ATTACHMENT0 + he,
 i31.RENDERBUFFER, O.__webglColorRenderbuffer[he]);
        }
        i31.bindRenderbuffer(i31.RENDERBUFFER, null), E.depthBuffer && (O.__webglDepthRenderbuffer = i31.createRenderbuffer(), Pe(O.__webglDepthRenderbuffer,
 E, true)), t.bindFramebuffer(i31.FRAMEBUFFER, null);
      }
    }
    if (X) {
      t.bindTexture(i31.TEXTURE_CUBE_MAP, G.__webglTexture), ze(i31.TEXTURE_CUBE_MAP, v);
      for (let he = 0; he < 6; he++) if (v.mipmaps && v.mipmaps.length > 0) for (let Ae = 0; Ae < v.mipmaps.length; Ae++) Me(O.__webglFramebuffer[he][Ae],
 E, v, i31.COLOR_ATTACHMENT0, i31.TEXTURE_CUBE_MAP_POSITIVE_X + he, Ae);
      else Me(O.__webglFramebuffer[he], E, v, i31.COLOR_ATTACHMENT0, i31.TEXTURE_CUBE_MAP_POSITIVE_X + he, 0);
      m(v) && p(i31.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (we) {
      for (let he = 0, Ae = ee.length; he < Ae; he++) {
        let Ce = ee[he], re = n.get(Ce), xe = i31.TEXTURE_2D;
        (E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) && (xe = E.isWebGL3DRenderTarget ? i31.TEXTURE_3D : i31.TEXTURE_2D_ARRAY), t.bindTexture(xe,
 re.__webglTexture), ze(xe, Ce), Me(O.__webglFramebuffer, E, Ce, i31.COLOR_ATTACHMENT0 + he, xe, 0), m(Ce) && p(xe);
      }
      t.unbindTexture();
    } else {
      let he = i31.TEXTURE_2D;
      if ((E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) && (he = E.isWebGL3DRenderTarget ? i31.TEXTURE_3D : i31.TEXTURE_2D_ARRAY),
 t.bindTexture(he, G.__webglTexture), ze(he, v), v.mipmaps && v.mipmaps.length > 0) for (let Ae = 0; Ae < v.mipmaps.length; Ae++) Me(O.__webglFramebuffer[Ae],
 E, v, i31.COLOR_ATTACHMENT0, he, Ae);
      else Me(O.__webglFramebuffer, E, v, i31.COLOR_ATTACHMENT0, he, 0);
      m(v) && p(he), t.unbindTexture();
    }
    E.depthBuffer && qe(E);
  }
  function te(E) {
    let v = E.textures;
    for (let O = 0, G = v.length; O < G; O++) {
      let ee = v[O];
      if (m(ee)) {
        let X = b(E), we = n.get(ee).__webglTexture;
        t.bindTexture(X, we), p(X), t.unbindTexture();
      }
    }
  }
  let J = [], $ = [];
  function K(E) {
    if (E.samples > 0) {
      if (se(E) === false) {
        let v = E.textures, O = E.width, G = E.height, ee = i31.COLOR_BUFFER_BIT, X = E.stencilBuffer ? i31.DEPTH_STENCIL_ATTACHMENT : i31.DEPTH_ATTACHMENT,
 we = n.get(E), he = v.length > 1;
        if (he) for (let Ce = 0; Ce < v.length; Ce++) t.bindFramebuffer(i31.FRAMEBUFFER, we.__webglMultisampledFramebuffer), i31.framebufferRenderbuffer(i31.FRAMEBUFFER,
 i31.COLOR_ATTACHMENT0 + Ce, i31.RENDERBUFFER, null), t.bindFramebuffer(i31.FRAMEBUFFER, we.__webglFramebuffer), i31.framebufferTexture2D(i31.DRAW_FRAMEBUFFER,
 i31.COLOR_ATTACHMENT0 + Ce, i31.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i31.READ_FRAMEBUFFER, we.__webglMultisampledFramebuffer);
        let Ae = E.texture.mipmaps;
        Ae && Ae.length > 0 ? t.bindFramebuffer(i31.DRAW_FRAMEBUFFER, we.__webglFramebuffer[0]) : t.bindFramebuffer(i31.DRAW_FRAMEBUFFER, we.__webglFramebuffer);
        for (let Ce = 0; Ce < v.length; Ce++) {
          if (E.resolveDepthBuffer && (E.depthBuffer && (ee |= i31.DEPTH_BUFFER_BIT), E.stencilBuffer && E.resolveStencilBuffer && (ee |= i31.STENCIL_BUFFER_BIT)),
 he) {
            i31.framebufferRenderbuffer(i31.READ_FRAMEBUFFER, i31.COLOR_ATTACHMENT0, i31.RENDERBUFFER, we.__webglColorRenderbuffer[Ce]);
            let re = n.get(v[Ce]).__webglTexture;
            i31.framebufferTexture2D(i31.DRAW_FRAMEBUFFER, i31.COLOR_ATTACHMENT0, i31.TEXTURE_2D, re, 0);
          }
          i31.blitFramebuffer(0, 0, O, G, 0, 0, O, G, ee, i31.NEAREST), l === true && (J.length = 0, $.length = 0, J.push(i31.COLOR_ATTACHMENT0 + Ce),
 E.depthBuffer && E.resolveDepthBuffer === false && (J.push(X), $.push(X), i31.invalidateFramebuffer(i31.DRAW_FRAMEBUFFER, $)), i31.invalidateFramebuffer(i31.READ_FRAMEBUFFER,
 J));
        }
        if (t.bindFramebuffer(i31.READ_FRAMEBUFFER, null), t.bindFramebuffer(i31.DRAW_FRAMEBUFFER, null), he) for (let Ce = 0; Ce < v.length;
 Ce++) {
          t.bindFramebuffer(i31.FRAMEBUFFER, we.__webglMultisampledFramebuffer), i31.framebufferRenderbuffer(i31.FRAMEBUFFER, i31.COLOR_ATTACHMENT0 + Ce,
 i31.RENDERBUFFER, we.__webglColorRenderbuffer[Ce]);
          let re = n.get(v[Ce]).__webglTexture;
          t.bindFramebuffer(i31.FRAMEBUFFER, we.__webglFramebuffer), i31.framebufferTexture2D(i31.DRAW_FRAMEBUFFER, i31.COLOR_ATTACHMENT0 + Ce,
 i31.TEXTURE_2D, re, 0);
        }
        t.bindFramebuffer(i31.DRAW_FRAMEBUFFER, we.__webglMultisampledFramebuffer);
      } else if (E.depthBuffer && E.resolveDepthBuffer === false && l) {
        let v = E.stencilBuffer ? i31.DEPTH_STENCIL_ATTACHMENT : i31.DEPTH_ATTACHMENT;
        i31.invalidateFramebuffer(i31.DRAW_FRAMEBUFFER, [v]);
      }
    }
  }
  function ue(E) {
    return Math.min(s.maxSamples, E.samples);
  }
  function se(E) {
    let v = n.get(E);
    return E.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && v.__useRenderToTexture !== false;
  }
  function fe(E) {
    let v = a.render.frame;
    h.get(E) !== v && (h.set(E, v), E.update());
  }
  function Be(E, v) {
    let O = E.colorSpace, G = E.format, ee = E.type;
    return E.isCompressedTexture === true || E.isVideoTexture === true || O !== Ci && O !== Jn && ($e.getTransfer(O) === et ? (G !== fn || ee !== Tn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:",
 O)), v;
  }
  function Oe(E) {
    return typeof HTMLImageElement < "u" && E instanceof HTMLImageElement ? (c.width = E.naturalWidth || E.width, c.height = E.naturalHeight || E.height) : typeof VideoFrame < "u" && E instanceof VideoFrame ? (c.width = E.displayWidth,
 c.height = E.displayHeight) : (c.width = E.width, c.height = E.height), c;
  }
  this.allocateTextureUnit = k, this.resetTextureUnits = F, this.setTexture2D = Y, this.setTexture2DArray = W, this.setTexture3D = ie, this.setTextureCube = V,
 this.rebindTextures = ft, this.setupRenderTarget = w, this.updateRenderTargetMipmap = te, this.updateMultisampleRenderTarget = K, this.setupDepthRenderbuffer = qe,
 this.setupFrameBufferTexture = Me, this.useMultisampledRTT = se;
}
function xy(i31, e) {
  function t(n, s = Jn) {
    let r, a = $e.getTransfer(s);
    if (n === Tn) return i31.UNSIGNED_BYTE;
    if (n === Co) return i31.UNSIGNED_SHORT_4_4_4_4;
    if (n === Ro) return i31.UNSIGNED_SHORT_5_5_5_1;
    if (n === Ec) return i31.UNSIGNED_INT_5_9_9_9_REV;
    if (n === Ac) return i31.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === bc) return i31.BYTE;
    if (n === Tc) return i31.SHORT;
    if (n === Ss) return i31.UNSIGNED_SHORT;
    if (n === Ao) return i31.INT;
    if (n === di) return i31.UNSIGNED_INT;
    if (n === En) return i31.FLOAT;
    if (n === un) return i31.HALF_FLOAT;
    if (n === Cc) return i31.ALPHA;
    if (n === Rc) return i31.RGB;
    if (n === fn) return i31.RGBA;
    if (n === ls) return i31.DEPTH_COMPONENT;
    if (n === Ts) return i31.DEPTH_STENCIL;
    if (n === wo) return i31.RED;
    if (n === Io) return i31.RED_INTEGER;
    if (n === wc) return i31.RG;
    if (n === Po) return i31.RG_INTEGER;
    if (n === Do) return i31.RGBA_INTEGER;
    if (n === Dr || n === Lr || n === Nr || n === Ur) if (a === et) if (r = e.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (n === Dr) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (n === Lr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (n === Nr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (n === Ur) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = e.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (n === Dr) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (n === Lr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (n === Nr) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (n === Ur) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (n === Lo || n === No || n === Uo || n === Fo) if (r = e.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (n === Lo) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (n === No) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (n === Uo) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (n === Fo) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (n === Oo || n === Bo || n === ko) if (r = e.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (n === Oo || n === Bo) return a === et ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (n === ko) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (n === zo || n === Go || n === Vo || n === Ho || n === Wo || n === Xo || n === Yo || n === qo || n === Zo || n === Ko || n === $o || n === Jo || n === Qo || n === jo) if (r = e.get("WEBGL_compressed_texture_astc"),
 r !== null) {
      if (n === zo) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (n === Go) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (n === Vo) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (n === Ho) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (n === Wo) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (n === Xo) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (n === Yo) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (n === qo) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (n === Zo) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (n === Ko) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (n === $o) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (n === Jo) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (n === Qo) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (n === jo) return a === et ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (n === el || n === tl || n === nl) if (r = e.get("EXT_texture_compression_bptc"), r !== null) {
      if (n === el) return a === et ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (n === tl) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (n === nl) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (n === il || n === sl || n === rl || n === al) if (r = e.get("EXT_texture_compression_rgtc"), r !== null) {
      if (n === il) return r.COMPRESSED_RED_RGTC1_EXT;
      if (n === sl) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (n === rl) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (n === al) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return n === bs ? i31.UNSIGNED_INT_24_8 : i31[n] !== void 0 ? i31[n] : null;
  }
  return { convert: t };
}
var vy = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, _y = `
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

}`, $c = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      let n = new fr(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      let t = e.cameras[0].viewport, n = new ut({ vertexShader: vy, fragmentShader: _y, uniforms: { depthColor: { value: this.texture }, depthWidth: {
 value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new q(new Un(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}, Jc = class extends Zn {
  constructor(e, t) {
    super();
    let n = this, s = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, f = null, d = null, g = null, y = typeof XRWebGLBinding < "u",
 m = new $c(), p = {}, b = t.getContextAttributes(), M = null, x = null, C = [], A = [], I = new j(), D = null, S = new Ut();
    S.viewport = new rt();
    let _ = new Ut();
    _.viewport = new rt();
    let P = [S, _], F = new oo(), k = null, H = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(Z) {
      let ne = C[Z];
      return ne === void 0 && (ne = new fs(), C[Z] = ne), ne.getTargetRaySpace();
    }, this.getControllerGrip = function(Z) {
      let ne = C[Z];
      return ne === void 0 && (ne = new fs(), C[Z] = ne), ne.getGripSpace();
    }, this.getHand = function(Z) {
      let ne = C[Z];
      return ne === void 0 && (ne = new fs(), C[Z] = ne), ne.getHandSpace();
    };
    function Y(Z) {
      let ne = A.indexOf(Z.inputSource);
      if (ne === -1) return;
      let Me = C[ne];
      Me !== void 0 && (Me.update(Z.inputSource, Z.frame, c || a), Me.dispatchEvent({ type: Z.type, data: Z.inputSource }));
    }
    function W() {
      s.removeEventListener("select", Y), s.removeEventListener("selectstart", Y), s.removeEventListener("selectend", Y), s.removeEventListener("squeeze",
 Y), s.removeEventListener("squeezestart", Y), s.removeEventListener("squeezeend", Y), s.removeEventListener("end", W), s.removeEventListener("inputsourceschange",
 ie);
      for (let Z = 0; Z < C.length; Z++) {
        let ne = A[Z];
        ne !== null && (A[Z] = null, C[Z].disconnect(ne));
      }
      k = null, H = null, m.reset();
      for (let Z in p) delete p[Z];
      e.setRenderTarget(M), d = null, f = null, u = null, s = null, x = null, Qe.stop(), n.isPresenting = false, e.setPixelRatio(D), e.setSize(I.width,
 I.height, false), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Z) {
      r = Z, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Z) {
      o = Z, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(Z) {
      c = Z;
    }, this.getBaseLayer = function() {
      return f !== null ? f : d;
    }, this.getBinding = function() {
      return u === null && y && (u = new XRWebGLBinding(s, t)), u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(Z) {
      if (s = Z, s !== null) {
        if (M = e.getRenderTarget(), s.addEventListener("select", Y), s.addEventListener("selectstart", Y), s.addEventListener("selectend", Y),
 s.addEventListener("squeeze", Y), s.addEventListener("squeezestart", Y), s.addEventListener("squeezeend", Y), s.addEventListener("end", W),
 s.addEventListener("inputsourceschange", ie), b.xrCompatible !== true && await t.makeXRCompatible(), D = e.getPixelRatio(), e.getSize(I), y && "createProjectionLayer" in XRWebGLBinding.prototype) {

          let Me = null, Pe = null, Ee = null;
          b.depth && (Ee = b.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, Me = b.stencil ? Ts : ls, Pe = b.stencil ? bs : di);
          let qe = { colorFormat: t.RGBA8, depthFormat: Ee, scaleFactor: r };
          u = this.getBinding(), f = u.createProjectionLayer(qe), s.updateRenderState({ layers: [f] }), e.setPixelRatio(1), e.setSize(f.textureWidth,
 f.textureHeight, false), x = new zt(f.textureWidth, f.textureHeight, { format: fn, type: Tn, depthTexture: new ur(f.textureWidth, f.textureHeight,
 Pe, void 0, void 0, void 0, void 0, void 0, void 0, Me), stencilBuffer: b.stencil, colorSpace: e.outputColorSpace, samples: b.antialias ? 4 : 0,
 resolveDepthBuffer: f.ignoreDepthValues === false, resolveStencilBuffer: f.ignoreDepthValues === false });
        } else {
          let Me = { antialias: b.antialias, alpha: true, depth: b.depth, stencil: b.stencil, framebufferScaleFactor: r };
          d = new XRWebGLLayer(s, t, Me), s.updateRenderState({ baseLayer: d }), e.setPixelRatio(1), e.setSize(d.framebufferWidth, d.framebufferHeight,
 false), x = new zt(d.framebufferWidth, d.framebufferHeight, { format: fn, type: Tn, colorSpace: e.outputColorSpace, stencilBuffer: b.stencil,
 resolveDepthBuffer: d.ignoreDepthValues === false, resolveStencilBuffer: d.ignoreDepthValues === false });
        }
        x.isXRRenderTarget = true, this.setFoveation(l), c = null, a = await s.requestReferenceSpace(o), Qe.setContext(s), Qe.start(), n.isPresenting = true,
 n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null) return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return m.getDepthTexture();
    };
    function ie(Z) {
      for (let ne = 0; ne < Z.removed.length; ne++) {
        let Me = Z.removed[ne], Pe = A.indexOf(Me);
        Pe >= 0 && (A[Pe] = null, C[Pe].disconnect(Me));
      }
      for (let ne = 0; ne < Z.added.length; ne++) {
        let Me = Z.added[ne], Pe = A.indexOf(Me);
        if (Pe === -1) {
          for (let qe = 0; qe < C.length; qe++) if (qe >= A.length) {
            A.push(Me), Pe = qe;
            break;
          } else if (A[qe] === null) {
            A[qe] = Me, Pe = qe;
            break;
          }
          if (Pe === -1) break;
        }
        let Ee = C[Pe];
        Ee && Ee.connect(Me);
      }
    }
    let V = new R(), de = new R();
    function ve(Z, ne, Me) {
      V.setFromMatrixPosition(ne.matrixWorld), de.setFromMatrixPosition(Me.matrixWorld);
      let Pe = V.distanceTo(de), Ee = ne.projectionMatrix.elements, qe = Me.projectionMatrix.elements, ft = Ee[14] / (Ee[10] - 1), w = Ee[14] / (Ee[10] + 1),
 te = (Ee[9] + 1) / Ee[5], J = (Ee[9] - 1) / Ee[5], $ = (Ee[8] - 1) / Ee[0], K = (qe[8] + 1) / qe[0], ue = ft * $, se = ft * K, fe = Pe / (-$ + K),
 Be = fe * -$;
      if (ne.matrixWorld.decompose(Z.position, Z.quaternion, Z.scale), Z.translateX(Be), Z.translateZ(fe), Z.matrixWorld.compose(Z.position,
 Z.quaternion, Z.scale), Z.matrixWorldInverse.copy(Z.matrixWorld).invert(), Ee[10] === -1) Z.projectionMatrix.copy(ne.projectionMatrix), Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);
      else {
        let Oe = ft + fe, E = w + fe, v = ue - Be, O = se + (Pe - Be), G = te * w / E * Oe, ee = J * w / E * Oe;
        Z.projectionMatrix.makePerspective(v, O, G, ee, Oe, E), Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert();
      }
    }
    function Se(Z, ne) {
      ne === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(ne.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert();
    }
    this.updateCamera = function(Z) {
      if (s === null) return;
      let ne = Z.near, Me = Z.far;
      m.texture !== null && (m.depthNear > 0 && (ne = m.depthNear), m.depthFar > 0 && (Me = m.depthFar)), F.near = _.near = S.near = ne, F.far = _.far = S.far = Me,
 (k !== F.near || H !== F.far) && (s.updateRenderState({ depthNear: F.near, depthFar: F.far }), k = F.near, H = F.far), F.layers.mask = Z.layers.mask | 6,
 S.layers.mask = F.layers.mask & 3, _.layers.mask = F.layers.mask & 5;
      let Pe = Z.parent, Ee = F.cameras;
      Se(F, Pe);
      for (let qe = 0; qe < Ee.length; qe++) Se(Ee[qe], Pe);
      Ee.length === 2 ? ve(F, S, _) : F.projectionMatrix.copy(S.projectionMatrix), ze(Z, F, Pe);
    };
    function ze(Z, ne, Me) {
      Me === null ? Z.matrix.copy(ne.matrixWorld) : (Z.matrix.copy(Me.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(ne.matrixWorld)), Z.matrix.decompose(Z.position,
 Z.quaternion, Z.scale), Z.updateMatrixWorld(true), Z.projectionMatrix.copy(ne.projectionMatrix), Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),
 Z.isPerspectiveCamera && (Z.fov = Da * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1);
    }
    this.getCamera = function() {
      return F;
    }, this.getFoveation = function() {
      if (!(f === null && d === null)) return l;
    }, this.setFoveation = function(Z) {
      l = Z, f !== null && (f.fixedFoveation = Z), d !== null && d.fixedFoveation !== void 0 && (d.fixedFoveation = Z);
    }, this.hasDepthSensing = function() {
      return m.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return m.getMesh(F);
    }, this.getCameraTexture = function(Z) {
      return p[Z];
    };
    let Je = null;
    function st(Z, ne) {
      if (h = ne.getViewerPose(c || a), g = ne, h !== null) {
        let Me = h.views;
        d !== null && (e.setRenderTargetFramebuffer(x, d.framebuffer), e.setRenderTarget(x));
        let Pe = false;
        Me.length !== F.cameras.length && (F.cameras.length = 0, Pe = true);
        for (let w = 0; w < Me.length; w++) {
          let te = Me[w], J = null;
          if (d !== null) J = d.getViewport(te);
          else {
            let K = u.getViewSubImage(f, te);
            J = K.viewport, w === 0 && (e.setRenderTargetTextures(x, K.colorTexture, K.depthStencilTexture), e.setRenderTarget(x));
          }
          let $ = P[w];
          $ === void 0 && ($ = new Ut(), $.layers.enable(w), $.viewport = new rt(), P[w] = $), $.matrix.fromArray(te.transform.matrix), $.matrix.decompose($.position,
 $.quaternion, $.scale), $.projectionMatrix.fromArray(te.projectionMatrix), $.projectionMatrixInverse.copy($.projectionMatrix).invert(), $.viewport.set(J.x,
 J.y, J.width, J.height), w === 0 && (F.matrix.copy($.matrix), F.matrix.decompose(F.position, F.quaternion, F.scale)), Pe === true && F.cameras.push($);
        }
        let Ee = s.enabledFeatures;
        if (Ee && Ee.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && y) {
          u = n.getBinding();
          let w = u.getDepthInformation(Me[0]);
          w && w.isValid && w.texture && m.init(w, s.renderState);
        }
        if (Ee && Ee.includes("camera-access") && y) {
          e.state.unbindTexture(), u = n.getBinding();
          for (let w = 0; w < Me.length; w++) {
            let te = Me[w].camera;
            if (te) {
              let J = p[te];
              J || (J = new fr(), p[te] = J);
              let $ = u.getCameraImage(te);
              J.sourceTexture = $;
            }
          }
        }
      }
      for (let Me = 0; Me < C.length; Me++) {
        let Pe = A[Me], Ee = C[Me];
        Pe !== null && Ee !== void 0 && Ee.update(Pe, ne, c || a);
      }
      Je && Je(Z, ne), ne.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: ne }), g = null;
    }
    let Qe = new of();
    Qe.setAnimationLoop(st), this.setAnimationLoop = function(Z) {
      Je = Z;
    }, this.dispose = function() {
    };
  }
}, Bi = new cn(), My = new tt();
function Sy(i31, e) {
  function t(m, p) {
    m.matrixAutoUpdate === true && m.updateMatrix(), p.value.copy(m.matrix);
  }
  function n(m, p) {
    p.color.getRGB(m.fogColor.value, Lc(i31)), p.isFog ? (m.fogNear.value = p.near, m.fogFar.value = p.far) : p.isFogExp2 && (m.fogDensity.value = p.density);
  }
  function s(m, p, b, M, x) {
    p.isMeshBasicMaterial || p.isMeshLambertMaterial ? r(m, p) : p.isMeshToonMaterial ? (r(m, p), u(m, p)) : p.isMeshPhongMaterial ? (r(m, p),
 h(m, p)) : p.isMeshStandardMaterial ? (r(m, p), f(m, p), p.isMeshPhysicalMaterial && d(m, p, x)) : p.isMeshMatcapMaterial ? (r(m, p), g(m, p)) : p.isMeshDepthMaterial ? r(m,
 p) : p.isMeshDistanceMaterial ? (r(m, p), y(m, p)) : p.isMeshNormalMaterial ? r(m, p) : p.isLineBasicMaterial ? (a(m, p), p.isLineDashedMaterial && o(m,
 p)) : p.isPointsMaterial ? l(m, p, b, M) : p.isSpriteMaterial ? c(m, p) : p.isShadowMaterial ? (m.color.value.copy(p.color), m.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = false);
  }
  function r(m, p) {
    m.opacity.value = p.opacity, p.color && m.diffuse.value.copy(p.color), p.emissive && m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),
 p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)),
 p.bumpMap && (m.bumpMap.value = p.bumpMap, t(p.bumpMap, m.bumpMapTransform), m.bumpScale.value = p.bumpScale, p.side === Ft && (m.bumpScale.value *= -1)),
 p.normalMap && (m.normalMap.value = p.normalMap, t(p.normalMap, m.normalMapTransform), m.normalScale.value.copy(p.normalScale), p.side === Ft && m.normalScale.value.negate()),
 p.displacementMap && (m.displacementMap.value = p.displacementMap, t(p.displacementMap, m.displacementMapTransform), m.displacementScale.value = p.displacementScale,
 m.displacementBias.value = p.displacementBias), p.emissiveMap && (m.emissiveMap.value = p.emissiveMap, t(p.emissiveMap, m.emissiveMapTransform)),
 p.specularMap && (m.specularMap.value = p.specularMap, t(p.specularMap, m.specularMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
    let b = e.get(p), M = b.envMap, x = b.envMapRotation;
    M && (m.envMap.value = M, Bi.copy(x), Bi.x *= -1, Bi.y *= -1, Bi.z *= -1, M.isCubeTexture && M.isRenderTargetTexture === false && (Bi.y *= -1,
 Bi.z *= -1), m.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(Bi)), m.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === false ? -1 : 1,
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
  function l(m, p, b, M) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.size.value = p.size * b, m.scale.value = M * 0.5, p.map && (m.map.value = p.map,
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
  function d(m, p, b) {
    m.ior.value = p.ior, p.sheen > 0 && (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), m.sheenRoughness.value = p.sheenRoughness,
 p.sheenColorMap && (m.sheenColorMap.value = p.sheenColorMap, t(p.sheenColorMap, m.sheenColorMapTransform)), p.sheenRoughnessMap && (m.sheenRoughnessMap.value = p.sheenRoughnessMap,
 t(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))), p.clearcoat > 0 && (m.clearcoat.value = p.clearcoat, m.clearcoatRoughness.value = p.clearcoatRoughness,
 p.clearcoatMap && (m.clearcoatMap.value = p.clearcoatMap, t(p.clearcoatMap, m.clearcoatMapTransform)), p.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap,
 t(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (m.clearcoatNormalMap.value = p.clearcoatNormalMap, t(p.clearcoatNormalMap,
 m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === Ft && m.clearcoatNormalScale.value.negate())),
 p.dispersion > 0 && (m.dispersion.value = p.dispersion), p.iridescence > 0 && (m.iridescence.value = p.iridescence, m.iridescenceIOR.value = p.iridescenceIOR,
 m.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1],
 p.iridescenceMap && (m.iridescenceMap.value = p.iridescenceMap, t(p.iridescenceMap, m.iridescenceMapTransform)), p.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = p.iridescenceThicknessMap,
 t(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), p.transmission > 0 && (m.transmission.value = p.transmission, m.transmissionSamplerMap.value = b.texture,
 m.transmissionSamplerSize.value.set(b.width, b.height), p.transmissionMap && (m.transmissionMap.value = p.transmissionMap, t(p.transmissionMap,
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
  function y(m, p) {
    let b = e.get(p).light;
    m.referencePosition.value.setFromMatrixPosition(b.matrixWorld), m.nearDistance.value = b.shadow.camera.near, m.farDistance.value = b.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
function by(i31, e, t, n) {
  let s = {}, r = {}, a = [], o = i31.getParameter(i31.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(b, M) {
    let x = M.program;
    n.uniformBlockBinding(b, x);
  }
  function c(b, M) {
    let x = s[b.id];
    x === void 0 && (g(b), x = h(b), s[b.id] = x, b.addEventListener("dispose", m));
    let C = M.program;
    n.updateUBOMapping(b, C);
    let A = e.render.frame;
    r[b.id] !== A && (f(b), r[b.id] = A);
  }
  function h(b) {
    let M = u();
    b.__bindingPointIndex = M;
    let x = i31.createBuffer(), C = b.__size, A = b.usage;
    return i31.bindBuffer(i31.UNIFORM_BUFFER, x), i31.bufferData(i31.UNIFORM_BUFFER, C, A), i31.bindBuffer(i31.UNIFORM_BUFFER, null), i31.bindBufferBase(i31.UNIFORM_BUFFER,
 M, x), x;
  }
  function u() {
    for (let b = 0; b < o; b++) if (a.indexOf(b) === -1) return a.push(b), b;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(b) {
    let M = s[b.id], x = b.uniforms, C = b.__cache;
    i31.bindBuffer(i31.UNIFORM_BUFFER, M);
    for (let A = 0, I = x.length; A < I; A++) {
      let D = Array.isArray(x[A]) ? x[A] : [x[A]];
      for (let S = 0, _ = D.length; S < _; S++) {
        let P = D[S];
        if (d(P, A, S, C) === true) {
          let F = P.__offset, k = Array.isArray(P.value) ? P.value : [P.value], H = 0;
          for (let Y = 0; Y < k.length; Y++) {
            let W = k[Y], ie = y(W);
            typeof W == "number" || typeof W == "boolean" ? (P.__data[0] = W, i31.bufferSubData(i31.UNIFORM_BUFFER, F + H, P.__data)) : W.isMatrix3 ? (P.__data[0] = W.elements[0],
 P.__data[1] = W.elements[1], P.__data[2] = W.elements[2], P.__data[3] = 0, P.__data[4] = W.elements[3], P.__data[5] = W.elements[4], P.__data[6] = W.elements[5],
 P.__data[7] = 0, P.__data[8] = W.elements[6], P.__data[9] = W.elements[7], P.__data[10] = W.elements[8], P.__data[11] = 0) : (W.toArray(P.__data,
 H), H += ie.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i31.bufferSubData(i31.UNIFORM_BUFFER, F, P.__data);
        }
      }
    }
    i31.bindBuffer(i31.UNIFORM_BUFFER, null);
  }
  function d(b, M, x, C) {
    let A = b.value, I = M + "_" + x;
    if (C[I] === void 0) return typeof A == "number" || typeof A == "boolean" ? C[I] = A : C[I] = A.clone(), true;
    {
      let D = C[I];
      if (typeof A == "number" || typeof A == "boolean") {
        if (D !== A) return C[I] = A, true;
      } else if (D.equals(A) === false) return D.copy(A), true;
    }
    return false;
  }
  function g(b) {
    let M = b.uniforms, x = 0, C = 16;
    for (let I = 0, D = M.length; I < D; I++) {
      let S = Array.isArray(M[I]) ? M[I] : [M[I]];
      for (let _ = 0, P = S.length; _ < P; _++) {
        let F = S[_], k = Array.isArray(F.value) ? F.value : [F.value];
        for (let H = 0, Y = k.length; H < Y; H++) {
          let W = k[H], ie = y(W), V = x % C, de = V % ie.boundary, ve = V + de;
          x += de, ve !== 0 && C - ve < ie.storage && (x += C - ve), F.__data = new Float32Array(ie.storage / Float32Array.BYTES_PER_ELEMENT),
 F.__offset = x, x += ie.storage;
        }
      }
    }
    let A = x % C;
    return A > 0 && (x += C - A), b.__size = x, b.__cache = {}, this;
  }
  function y(b) {
    let M = { boundary: 0, storage: 0 };
    return typeof b == "number" || typeof b == "boolean" ? (M.boundary = 4, M.storage = 4) : b.isVector2 ? (M.boundary = 8, M.storage = 8) : b.isVector3 || b.isColor ? (M.boundary = 16,
 M.storage = 12) : b.isVector4 ? (M.boundary = 16, M.storage = 16) : b.isMatrix3 ? (M.boundary = 48, M.storage = 48) : b.isMatrix4 ? (M.boundary = 64,
 M.storage = 64) : b.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",
 b), M;
  }
  function m(b) {
    let M = b.target;
    M.removeEventListener("dispose", m);
    let x = a.indexOf(M.__bindingPointIndex);
    a.splice(x, 1), i31.deleteBuffer(s[M.id]), delete s[M.id], delete r[M.id];
  }
  function p() {
    for (let b in s) i31.deleteBuffer(s[b]);
    a = [], s = {}, r = {};
  }
  return { bind: l, update: c, dispose: p };
}
var ul = class {
  constructor(e = {}) {
    let { canvas: t = Ru(), context: n = null, depth: s = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: l = true,
 preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: u = false, reversedDepthBuffer: f = false } = e;
    this.isWebGLRenderer = true;
    let d;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      d = n.getContextAttributes().alpha;
    } else d = a;
    let g = new Uint32Array(4), y = new Int32Array(4), m = null, p = null, b = [], M = [];
    this.domElement = t, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true,
 this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = $n, this.toneMappingExposure = 1,
 this.transmissionResolutionScale = 1;
    let x = this, C = false;
    this._outputColorSpace = Nt;
    let A = 0, I = 0, D = null, S = -1, _ = null, P = new rt(), F = new rt(), k = null, H = new ce(0), Y = 0, W = t.width, ie = t.height, V = 1,
 de = null, ve = null, Se = new rt(0, 0, W, ie), ze = new rt(0, 0, W, ie), Je = false, st = new ds(), Qe = false, Z = false, ne = new tt(), Me = new R(),
 Pe = new rt(), Ee = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, qe = false;
    function ft() {
      return D === null ? V : 1;
    }
    let w = n;
    function te(T, N) {
      return t.getContext(T, N);
    }
    try {
      let T = { alpha: true, depth: s, stencil: r, antialias: o, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: u };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${"180"}`), t.addEventListener("webglcontextlost", pe, false), t.addEventListener("webglcontextrestored",
 be, false), t.addEventListener("webglcontextcreationerror", ae, false), w === null) {
        let N = "webgl2";
        if (w = te(N, T), w === null) throw te(N) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (T) {
      throw console.error("THREE.WebGLRenderer: " + T.message), T;
    }
    let J, $, K, ue, se, fe, Be, Oe, E, v, O, G, ee, X, we, he, Ae, Ce, re, xe, Ue, Ie, ge, Ve;
    function L() {
      J = new Gg(w), J.init(), Ie = new xy(w, J), $ = new Ng(w, J, e, Ie), K = new gy(w, J), $.reversedDepthBuffer && f && K.buffers.depth.setReversed(true),
 ue = new Wg(w), se = new iy(), fe = new yy(w, J, K, se, $, Ie, ue), Be = new Fg(x), Oe = new zg(x), E = new $d(w), ge = new Dg(w, E), v = new Vg(w,
 E, ue, ge), O = new Yg(w, v, E, ue), re = new Xg(w, $, fe), he = new Ug(se), G = new ny(x, Be, Oe, J, $, ge, he), ee = new Sy(x, se), X = new ry(),
 we = new uy(J), Ce = new Pg(x, Be, Oe, K, O, d, l), Ae = new py(x, O, $), Ve = new by(w, ue, $, K), xe = new Lg(w, J, ue), Ue = new Hg(w, J,
 ue), ue.programs = G.programs, x.capabilities = $, x.extensions = J, x.properties = se, x.renderLists = X, x.shadowMap = Ae, x.state = K, x.info = ue;
    }
    L();
    let le = new Jc(x, w);
    this.xr = le, this.getContext = function() {
      return w;
    }, this.getContextAttributes = function() {
      return w.getContextAttributes();
    }, this.forceContextLoss = function() {
      let T = J.get("WEBGL_lose_context");
      T && T.loseContext();
    }, this.forceContextRestore = function() {
      let T = J.get("WEBGL_lose_context");
      T && T.restoreContext();
    }, this.getPixelRatio = function() {
      return V;
    }, this.setPixelRatio = function(T) {
      T !== void 0 && (V = T, this.setSize(W, ie, false));
    }, this.getSize = function(T) {
      return T.set(W, ie);
    }, this.setSize = function(T, N, B = true) {
      if (le.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      W = T, ie = N, t.width = Math.floor(T * V), t.height = Math.floor(N * V), B === true && (t.style.width = T + "px", t.style.height = N + "px"),
 this.setViewport(0, 0, T, N);
    }, this.getDrawingBufferSize = function(T) {
      return T.set(W * V, ie * V).floor();
    }, this.setDrawingBufferSize = function(T, N, B) {
      W = T, ie = N, V = B, t.width = Math.floor(T * B), t.height = Math.floor(N * B), this.setViewport(0, 0, T, N);
    }, this.getCurrentViewport = function(T) {
      return T.copy(P);
    }, this.getViewport = function(T) {
      return T.copy(Se);
    }, this.setViewport = function(T, N, B, z) {
      T.isVector4 ? Se.set(T.x, T.y, T.z, T.w) : Se.set(T, N, B, z), K.viewport(P.copy(Se).multiplyScalar(V).round());
    }, this.getScissor = function(T) {
      return T.copy(ze);
    }, this.setScissor = function(T, N, B, z) {
      T.isVector4 ? ze.set(T.x, T.y, T.z, T.w) : ze.set(T, N, B, z), K.scissor(F.copy(ze).multiplyScalar(V).round());
    }, this.getScissorTest = function() {
      return Je;
    }, this.setScissorTest = function(T) {
      K.setScissorTest(Je = T);
    }, this.setOpaqueSort = function(T) {
      de = T;
    }, this.setTransparentSort = function(T) {
      ve = T;
    }, this.getClearColor = function(T) {
      return T.copy(Ce.getClearColor());
    }, this.setClearColor = function() {
      Ce.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Ce.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ce.setClearAlpha(...arguments);
    }, this.clear = function(T = true, N = true, B = true) {
      let z = 0;
      if (T) {
        let U = false;
        if (D !== null) {
          let oe = D.texture.format;
          U = oe === Do || oe === Po || oe === Io;
        }
        if (U) {
          let oe = D.texture.type, ye = oe === Tn || oe === di || oe === Ss || oe === bs || oe === Co || oe === Ro, Te = Ce.getClearColor(),
 _e = Ce.getClearAlpha(), Ne = Te.r, Fe = Te.g, De = Te.b;
          ye ? (g[0] = Ne, g[1] = Fe, g[2] = De, g[3] = _e, w.clearBufferuiv(w.COLOR, 0, g)) : (y[0] = Ne, y[1] = Fe, y[2] = De, y[3] = _e, w.clearBufferiv(w.COLOR,
 0, y));
        } else z |= w.COLOR_BUFFER_BIT;
      }
      N && (z |= w.DEPTH_BUFFER_BIT), B && (z |= w.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), w.clear(z);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", pe, false), t.removeEventListener("webglcontextrestored", be, false), t.removeEventListener("webglcontextcreationerror",
 ae, false), Ce.dispose(), X.dispose(), we.dispose(), se.dispose(), Be.dispose(), Oe.dispose(), O.dispose(), ge.dispose(), Ve.dispose(), G.dispose(),
 le.dispose(), le.removeEventListener("sessionstart", An), le.removeEventListener("sessionend", lh), yi.stop();
    };
    function pe(T) {
      T.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), C = true;
    }
    function be() {
      console.log("THREE.WebGLRenderer: Context Restored."), C = false;
      let T = ue.autoReset, N = Ae.enabled, B = Ae.autoUpdate, z = Ae.needsUpdate, U = Ae.type;
      L(), ue.autoReset = T, Ae.enabled = N, Ae.autoUpdate = B, Ae.needsUpdate = z, Ae.type = U;
    }
    function ae(T) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", T.statusMessage);
    }
    function Q(T) {
      let N = T.target;
      N.removeEventListener("dispose", Q), Re(N);
    }
    function Re(T) {
      ke(T), se.remove(T);
    }
    function ke(T) {
      let N = se.get(T).programs;
      N !== void 0 && (N.forEach(function(B) {
        G.releaseProgram(B);
      }), T.isShaderMaterial && G.releaseShaderCache(T));
    }
    this.renderBufferDirect = function(T, N, B, z, U, oe) {
      N === null && (N = Ee);
      let ye = U.isMesh && U.matrixWorld.determinant() < 0, Te = Bf(T, N, B, z, U);
      K.setMaterial(z, ye);
      let _e = B.index, Ne = 1;
      if (z.wireframe === true) {
        if (_e = v.getWireframeAttribute(B), _e === void 0) return;
        Ne = 2;
      }
      let Fe = B.drawRange, De = B.attributes.position, Ze = Fe.start * Ne, lt = (Fe.start + Fe.count) * Ne;
      oe !== null && (Ze = Math.max(Ze, oe.start * Ne), lt = Math.min(lt, (oe.start + oe.count) * Ne)), _e !== null ? (Ze = Math.max(Ze, 0),
 lt = Math.min(lt, _e.count)) : De != null && (Ze = Math.max(Ze, 0), lt = Math.min(lt, De.count));
      let Tt = lt - Ze;
      if (Tt < 0 || Tt === 1 / 0) return;
      ge.setup(U, z, Te, B, _e);
      let yt, ht = xe;
      if (_e !== null && (yt = E.get(_e), ht = Ue, ht.setIndex(yt)), U.isMesh) z.wireframe === true ? (K.setLineWidth(z.wireframeLinewidth * ft()),
 ht.setMode(w.LINES)) : ht.setMode(w.TRIANGLES);
      else if (U.isLine) {
        let Le = z.linewidth;
        Le === void 0 && (Le = 1), K.setLineWidth(Le * ft()), U.isLineSegments ? ht.setMode(w.LINES) : U.isLineLoop ? ht.setMode(w.LINE_LOOP) : ht.setMode(w.LINE_STRIP);
      } else U.isPoints ? ht.setMode(w.POINTS) : U.isSprite && ht.setMode(w.TRIANGLES);
      if (U.isBatchedMesh) if (U._multiDrawInstances !== null) cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),
 ht.renderMultiDrawInstances(U._multiDrawStarts, U._multiDrawCounts, U._multiDrawCount, U._multiDrawInstances);
      else if (J.get("WEBGL_multi_draw")) ht.renderMultiDraw(U._multiDrawStarts, U._multiDrawCounts, U._multiDrawCount);
      else {
        let Le = U._multiDrawStarts, _t = U._multiDrawCounts, je = U._multiDrawCount, Jt = _e ? E.get(_e).bytesPerElement : 1, Hi = se.get(z).currentProgram.getUniforms();
        for (let Qt = 0; Qt < je; Qt++) Hi.setValue(w, "_gl_DrawID", Qt), ht.render(Le[Qt] / Jt, _t[Qt]);
      }
      else if (U.isInstancedMesh) ht.renderInstances(Ze, Tt, U.count);
      else if (B.isInstancedBufferGeometry) {
        let Le = B._maxInstanceCount !== void 0 ? B._maxInstanceCount : 1 / 0, _t = Math.min(B.instanceCount, Le);
        ht.renderInstances(Ze, Tt, _t);
      } else ht.render(Ze, Tt);
    };
    function dt(T, N, B) {
      T.transparent === true && T.side === bt && T.forceSinglePass === false ? (T.side = Ft, T.needsUpdate = true, Yr(T, N, B), T.side = Yn,
 T.needsUpdate = true, Yr(T, N, B), T.side = bt) : Yr(T, N, B);
    }
    this.compile = function(T, N, B = null) {
      B === null && (B = T), p = we.get(B), p.init(N), M.push(p), B.traverseVisible(function(U) {
        U.isLight && U.layers.test(N.layers) && (p.pushLight(U), U.castShadow && p.pushShadow(U));
      }), T !== B && T.traverseVisible(function(U) {
        U.isLight && U.layers.test(N.layers) && (p.pushLight(U), U.castShadow && p.pushShadow(U));
      }), p.setupLights();
      let z = /* @__PURE__ */ new Set();
      return T.traverse(function(U) {
        if (!(U.isMesh || U.isPoints || U.isLine || U.isSprite)) return;
        let oe = U.material;
        if (oe) if (Array.isArray(oe)) for (let ye = 0; ye < oe.length; ye++) {
          let Te = oe[ye];
          dt(Te, B, U), z.add(Te);
        }
        else dt(oe, B, U), z.add(oe);
      }), p = M.pop(), z;
    }, this.compileAsync = function(T, N, B = null) {
      let z = this.compile(T, N, B);
      return new Promise((U) => {
        function oe() {
          if (z.forEach(function(ye) {
            se.get(ye).currentProgram.isReady() && z.delete(ye);
          }), z.size === 0) {
            U(T);
            return;
          }
          setTimeout(oe, 10);
        }
        J.get("KHR_parallel_shader_compile") !== null ? oe() : setTimeout(oe, 10);
      });
    };
    let nt = null;
    function Bn(T) {
      nt && nt(T);
    }
    function An() {
      yi.stop();
    }
    function lh() {
      yi.start();
    }
    let yi = new of();
    yi.setAnimationLoop(Bn), typeof self < "u" && yi.setContext(self), this.setAnimationLoop = function(T) {
      nt = T, le.setAnimationLoop(T), T === null ? yi.stop() : yi.start();
    }, le.addEventListener("sessionstart", An), le.addEventListener("sessionend", lh), this.render = function(T, N) {
      if (N !== void 0 && N.isCamera !== true) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (C === true) return;
      if (T.matrixWorldAutoUpdate === true && T.updateMatrixWorld(), N.parent === null && N.matrixWorldAutoUpdate === true && N.updateMatrixWorld(),
 le.enabled === true && le.isPresenting === true && (le.cameraAutoUpdate === true && le.updateCamera(N), N = le.getCamera()), T.isScene === true && T.onBeforeRender(x,
 T, N, D), p = we.get(T, M.length), p.init(N), M.push(p), ne.multiplyMatrices(N.projectionMatrix, N.matrixWorldInverse), st.setFromProjectionMatrix(ne,
 xn, N.reversedDepth), Z = this.localClippingEnabled, Qe = he.init(this.clippingPlanes, Z), m = X.get(T, b.length), m.init(), b.push(m), le.enabled === true && le.isPresenting === true) {

        let oe = x.xr.getDepthSensingMesh();
        oe !== null && Rl(oe, N, -1 / 0, x.sortObjects);
      }
      Rl(T, N, 0, x.sortObjects), m.finish(), x.sortObjects === true && m.sort(de, ve), qe = le.enabled === false || le.isPresenting === false || le.hasDepthSensing() === false,
 qe && Ce.addToRenderList(m, T), this.info.render.frame++, Qe === true && he.beginShadows();
      let B = p.state.shadowsArray;
      Ae.render(B, T, N), Qe === true && he.endShadows(), this.info.autoReset === true && this.info.reset();
      let z = m.opaque, U = m.transmissive;
      if (p.setupLights(), N.isArrayCamera) {
        let oe = N.cameras;
        if (U.length > 0) for (let ye = 0, Te = oe.length; ye < Te; ye++) {
          let _e = oe[ye];
          hh(z, U, T, _e);
        }
        qe && Ce.render(T);
        for (let ye = 0, Te = oe.length; ye < Te; ye++) {
          let _e = oe[ye];
          ch(m, T, _e, _e.viewport);
        }
      } else U.length > 0 && hh(z, U, T, N), qe && Ce.render(T), ch(m, T, N);
      D !== null && I === 0 && (fe.updateMultisampleRenderTarget(D), fe.updateRenderTargetMipmap(D)), T.isScene === true && T.onAfterRender(x,
 T, N), ge.resetDefaultState(), S = -1, _ = null, M.pop(), M.length > 0 ? (p = M[M.length - 1], Qe === true && he.setGlobalState(x.clippingPlanes,
 p.state.camera)) : p = null, b.pop(), b.length > 0 ? m = b[b.length - 1] : m = null;
    };
    function Rl(T, N, B, z) {
      if (T.visible === false) return;
      if (T.layers.test(N.layers)) {
        if (T.isGroup) B = T.renderOrder;
        else if (T.isLOD) T.autoUpdate === true && T.update(N);
        else if (T.isLight) p.pushLight(T), T.castShadow && p.pushShadow(T);
        else if (T.isSprite) {
          if (!T.frustumCulled || st.intersectsSprite(T)) {
            z && Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ne);
            let ye = O.update(T), Te = T.material;
            Te.visible && m.push(T, ye, Te, B, Pe.z, null);
          }
        } else if ((T.isMesh || T.isLine || T.isPoints) && (!T.frustumCulled || st.intersectsObject(T))) {
          let ye = O.update(T), Te = T.material;
          if (z && (T.boundingSphere !== void 0 ? (T.boundingSphere === null && T.computeBoundingSphere(), Pe.copy(T.boundingSphere.center)) : (ye.boundingSphere === null && ye.computeBoundingSphere(),
 Pe.copy(ye.boundingSphere.center)), Pe.applyMatrix4(T.matrixWorld).applyMatrix4(ne)), Array.isArray(Te)) {
            let _e = ye.groups;
            for (let Ne = 0, Fe = _e.length; Ne < Fe; Ne++) {
              let De = _e[Ne], Ze = Te[De.materialIndex];
              Ze && Ze.visible && m.push(T, ye, Ze, B, Pe.z, De);
            }
          } else Te.visible && m.push(T, ye, Te, B, Pe.z, null);
        }
      }
      let oe = T.children;
      for (let ye = 0, Te = oe.length; ye < Te; ye++) Rl(oe[ye], N, B, z);
    }
    function ch(T, N, B, z) {
      let U = T.opaque, oe = T.transmissive, ye = T.transparent;
      p.setupLightsView(B), Qe === true && he.setGlobalState(x.clippingPlanes, B), z && K.viewport(P.copy(z)), U.length > 0 && Xr(U, N, B), oe.length > 0 && Xr(oe,
 N, B), ye.length > 0 && Xr(ye, N, B), K.buffers.depth.setTest(true), K.buffers.depth.setMask(true), K.buffers.color.setMask(true), K.setPolygonOffset(false);
    }
    function hh(T, N, B, z) {
      if ((B.isScene === true ? B.overrideMaterial : null) !== null) return;
      p.state.transmissionRenderTarget[z.id] === void 0 && (p.state.transmissionRenderTarget[z.id] = new zt(1, 1, { generateMipmaps: true, type: J.has("EXT_color_buffer_half_float") || J.has("EXT_color_buffer_float") ? un : Tn,
 minFilter: fi, samples: 4, stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: $e.workingColorSpace }));
      let oe = p.state.transmissionRenderTarget[z.id], ye = z.viewport || P;
      oe.setSize(ye.z * x.transmissionResolutionScale, ye.w * x.transmissionResolutionScale);
      let Te = x.getRenderTarget(), _e = x.getActiveCubeFace(), Ne = x.getActiveMipmapLevel();
      x.setRenderTarget(oe), x.getClearColor(H), Y = x.getClearAlpha(), Y < 1 && x.setClearColor(16777215, 0.5), x.clear(), qe && Ce.render(B);
      let Fe = x.toneMapping;
      x.toneMapping = $n;
      let De = z.viewport;
      if (z.viewport !== void 0 && (z.viewport = void 0), p.setupLightsView(z), Qe === true && he.setGlobalState(x.clippingPlanes, z), Xr(T,
 B, z), fe.updateMultisampleRenderTarget(oe), fe.updateRenderTargetMipmap(oe), J.has("WEBGL_multisampled_render_to_texture") === false) {
        let Ze = false;
        for (let lt = 0, Tt = N.length; lt < Tt; lt++) {
          let yt = N[lt], ht = yt.object, Le = yt.geometry, _t = yt.material, je = yt.group;
          if (_t.side === bt && ht.layers.test(z.layers)) {
            let Jt = _t.side;
            _t.side = Ft, _t.needsUpdate = true, uh(ht, B, z, Le, _t, je), _t.side = Jt, _t.needsUpdate = true, Ze = true;
          }
        }
        Ze === true && (fe.updateMultisampleRenderTarget(oe), fe.updateRenderTargetMipmap(oe));
      }
      x.setRenderTarget(Te, _e, Ne), x.setClearColor(H, Y), De !== void 0 && (z.viewport = De), x.toneMapping = Fe;
    }
    function Xr(T, N, B) {
      let z = N.isScene === true ? N.overrideMaterial : null;
      for (let U = 0, oe = T.length; U < oe; U++) {
        let ye = T[U], Te = ye.object, _e = ye.geometry, Ne = ye.group, Fe = ye.material;
        Fe.allowOverride === true && z !== null && (Fe = z), Te.layers.test(B.layers) && uh(Te, N, B, _e, Fe, Ne);
      }
    }
    function uh(T, N, B, z, U, oe) {
      T.onBeforeRender(x, N, B, z, U, oe), T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse, T.matrixWorld), T.normalMatrix.getNormalMatrix(T.modelViewMatrix),
 U.onBeforeRender(x, N, B, z, T, oe), U.transparent === true && U.side === bt && U.forceSinglePass === false ? (U.side = Ft, U.needsUpdate = true,
 x.renderBufferDirect(B, N, z, U, T, oe), U.side = Yn, U.needsUpdate = true, x.renderBufferDirect(B, N, z, U, T, oe), U.side = bt) : x.renderBufferDirect(B,
 N, z, U, T, oe), T.onAfterRender(x, N, B, z, U, oe);
    }
    function Yr(T, N, B) {
      N.isScene !== true && (N = Ee);
      let z = se.get(T), U = p.state.lights, oe = p.state.shadowsArray, ye = U.state.version, Te = G.getParameters(T, U.state, oe, N, B), _e = G.getProgramCacheKey(Te),
 Ne = z.programs;
      z.environment = T.isMeshStandardMaterial ? N.environment : null, z.fog = N.fog, z.envMap = (T.isMeshStandardMaterial ? Oe : Be).get(T.envMap || z.environment),
 z.envMapRotation = z.environment !== null && T.envMap === null ? N.environmentRotation : T.envMapRotation, Ne === void 0 && (T.addEventListener("dispose",
 Q), Ne = /* @__PURE__ */ new Map(), z.programs = Ne);
      let Fe = Ne.get(_e);
      if (Fe !== void 0) {
        if (z.currentProgram === Fe && z.lightsStateVersion === ye) return dh(T, Te), Fe;
      } else Te.uniforms = G.getUniforms(T), T.onBeforeCompile(Te, x), Fe = G.acquireProgram(Te, _e), Ne.set(_e, Fe), z.uniforms = Te.uniforms;
      let De = z.uniforms;
      return (!T.isShaderMaterial && !T.isRawShaderMaterial || T.clipping === true) && (De.clippingPlanes = he.uniform), dh(T, Te), z.needsLights = zf(T),
 z.lightsStateVersion = ye, z.needsLights && (De.ambientLightColor.value = U.state.ambient, De.lightProbe.value = U.state.probe, De.directionalLights.value = U.state.directional,
 De.directionalLightShadows.value = U.state.directionalShadow, De.spotLights.value = U.state.spot, De.spotLightShadows.value = U.state.spotShadow,
 De.rectAreaLights.value = U.state.rectArea, De.ltc_1.value = U.state.rectAreaLTC1, De.ltc_2.value = U.state.rectAreaLTC2, De.pointLights.value = U.state.point,
 De.pointLightShadows.value = U.state.pointShadow, De.hemisphereLights.value = U.state.hemi, De.directionalShadowMap.value = U.state.directionalShadowMap,
 De.directionalShadowMatrix.value = U.state.directionalShadowMatrix, De.spotShadowMap.value = U.state.spotShadowMap, De.spotLightMatrix.value = U.state.spotLightMatrix,
 De.spotLightMap.value = U.state.spotLightMap, De.pointShadowMap.value = U.state.pointShadowMap, De.pointShadowMatrix.value = U.state.pointShadowMatrix),
 z.currentProgram = Fe, z.uniformsList = null, Fe;
    }
    function fh(T) {
      if (T.uniformsList === null) {
        let N = T.currentProgram.getUniforms();
        T.uniformsList = Rs.seqWithValue(N.seq, T.uniforms);
      }
      return T.uniformsList;
    }
    function dh(T, N) {
      let B = se.get(T);
      B.outputColorSpace = N.outputColorSpace, B.batching = N.batching, B.batchingColor = N.batchingColor, B.instancing = N.instancing, B.instancingColor = N.instancingColor,
 B.instancingMorph = N.instancingMorph, B.skinning = N.skinning, B.morphTargets = N.morphTargets, B.morphNormals = N.morphNormals, B.morphColors = N.morphColors,
 B.morphTargetsCount = N.morphTargetsCount, B.numClippingPlanes = N.numClippingPlanes, B.numIntersection = N.numClipIntersection, B.vertexAlphas = N.vertexAlphas,
 B.vertexTangents = N.vertexTangents, B.toneMapping = N.toneMapping;
    }
    function Bf(T, N, B, z, U) {
      N.isScene !== true && (N = Ee), fe.resetTextureUnits();
      let oe = N.fog, ye = z.isMeshStandardMaterial ? N.environment : null, Te = D === null ? x.outputColorSpace : D.isXRRenderTarget === true ? D.texture.colorSpace : Ci,
 _e = (z.isMeshStandardMaterial ? Oe : Be).get(z.envMap || ye), Ne = z.vertexColors === true && !!B.attributes.color && B.attributes.color.itemSize === 4,
 Fe = !!B.attributes.tangent && (!!z.normalMap || z.anisotropy > 0), De = !!B.morphAttributes.position, Ze = !!B.morphAttributes.normal, lt = !!B.morphAttributes.color,
 Tt = $n;
      z.toneMapped && (D === null || D.isXRRenderTarget === true) && (Tt = x.toneMapping);
      let yt = B.morphAttributes.position || B.morphAttributes.normal || B.morphAttributes.color, ht = yt !== void 0 ? yt.length : 0, Le = se.get(z),
 _t = p.state.lights;
      if (Qe === true && (Z === true || T !== _)) {
        let Vt = T === _ && z.id === S;
        he.setState(z, T, Vt);
      }
      let je = false;
      z.version === Le.__version ? (Le.needsLights && Le.lightsStateVersion !== _t.state.version || Le.outputColorSpace !== Te || U.isBatchedMesh && Le.batching === false || !U.isBatchedMesh && Le.batching === true || U.isBatchedMesh && Le.batchingColor === true && U.colorTexture === null || U.isBatchedMesh && Le.batchingColor === false && U.colorTexture !== null || U.isInstancedMesh && Le.instancing === false || !U.isInstancedMesh && Le.instancing === true || U.isSkinnedMesh && Le.skinning === false || !U.isSkinnedMesh && Le.skinning === true || U.isInstancedMesh && Le.instancingColor === true && U.instanceColor === null || U.isInstancedMesh && Le.instancingColor === false && U.instanceColor !== null || U.isInstancedMesh && Le.instancingMorph === true && U.morphTexture === null || U.isInstancedMesh && Le.instancingMorph === false && U.morphTexture !== null || Le.envMap !== _e || z.fog === true && Le.fog !== oe || Le.numClippingPlanes !== void 0 && (Le.numClippingPlanes !== he.numPlanes || Le.numIntersection !== he.numIntersection) || Le.vertexAlphas !== Ne || Le.vertexTangents !== Fe || Le.morphTargets !== De || Le.morphNormals !== Ze || Le.morphColors !== lt || Le.toneMapping !== Tt || Le.morphTargetsCount !== ht) && (je = true) : (je = true,
 Le.__version = z.version);
      let Jt = Le.currentProgram;
      je === true && (Jt = Yr(z, N, U));
      let Hi = false, Qt = false, Fs = false, Mt = Jt.getUniforms(), an = Le.uniforms;
      if (K.useProgram(Jt.program) && (Hi = true, Qt = true, Fs = true), z.id !== S && (S = z.id, Qt = true), Hi || _ !== T) {
        K.buffers.depth.getReversed() && T.reversedDepth !== true && (T._reversedDepth = true, T.updateProjectionMatrix()), Mt.setValue(w, "projectionMatrix",
 T.projectionMatrix), Mt.setValue(w, "viewMatrix", T.matrixWorldInverse);
        let Yt = Mt.map.cameraPosition;
        Yt !== void 0 && Yt.setValue(w, Me.setFromMatrixPosition(T.matrixWorld)), $.logarithmicDepthBuffer && Mt.setValue(w, "logDepthBufFC",
 2 / (Math.log(T.far + 1) / Math.LN2)), (z.isMeshPhongMaterial || z.isMeshToonMaterial || z.isMeshLambertMaterial || z.isMeshBasicMaterial || z.isMeshStandardMaterial || z.isShaderMaterial) && Mt.setValue(w,
 "isOrthographic", T.isOrthographicCamera === true), _ !== T && (_ = T, Qt = true, Fs = true);
      }
      if (U.isSkinnedMesh) {
        Mt.setOptional(w, U, "bindMatrix"), Mt.setOptional(w, U, "bindMatrixInverse");
        let Vt = U.skeleton;
        Vt && (Vt.boneTexture === null && Vt.computeBoneTexture(), Mt.setValue(w, "boneTexture", Vt.boneTexture, fe));
      }
      U.isBatchedMesh && (Mt.setOptional(w, U, "batchingTexture"), Mt.setValue(w, "batchingTexture", U._matricesTexture, fe), Mt.setOptional(w,
 U, "batchingIdTexture"), Mt.setValue(w, "batchingIdTexture", U._indirectTexture, fe), Mt.setOptional(w, U, "batchingColorTexture"), U._colorsTexture !== null && Mt.setValue(w,
 "batchingColorTexture", U._colorsTexture, fe));
      let on = B.morphAttributes;
      if ((on.position !== void 0 || on.normal !== void 0 || on.color !== void 0) && re.update(U, B, Jt), (Qt || Le.receiveShadow !== U.receiveShadow) && (Le.receiveShadow = U.receiveShadow,
 Mt.setValue(w, "receiveShadow", U.receiveShadow)), z.isMeshGouraudMaterial && z.envMap !== null && (an.envMap.value = _e, an.flipEnvMap.value = _e.isCubeTexture && _e.isRenderTargetTexture === false ? -1 : 1),
 z.isMeshStandardMaterial && z.envMap === null && N.environment !== null && (an.envMapIntensity.value = N.environmentIntensity), Qt && (Mt.setValue(w,
 "toneMappingExposure", x.toneMappingExposure), Le.needsLights && kf(an, Fs), oe && z.fog === true && ee.refreshFogUniforms(an, oe), ee.refreshMaterialUniforms(an,
 z, V, ie, p.state.transmissionRenderTarget[T.id]), Rs.upload(w, fh(Le), an, fe)), z.isShaderMaterial && z.uniformsNeedUpdate === true && (Rs.upload(w,
 fh(Le), an, fe), z.uniformsNeedUpdate = false), z.isSpriteMaterial && Mt.setValue(w, "center", U.center), Mt.setValue(w, "modelViewMatrix",
 U.modelViewMatrix), Mt.setValue(w, "normalMatrix", U.normalMatrix), Mt.setValue(w, "modelMatrix", U.matrixWorld), z.isShaderMaterial || z.isRawShaderMaterial) {

        let Vt = z.uniformsGroups;
        for (let Yt = 0, wl = Vt.length; Yt < wl; Yt++) {
          let xi = Vt[Yt];
          Ve.update(xi, Jt), Ve.bind(xi, Jt);
        }
      }
      return Jt;
    }
    function kf(T, N) {
      T.ambientLightColor.needsUpdate = N, T.lightProbe.needsUpdate = N, T.directionalLights.needsUpdate = N, T.directionalLightShadows.needsUpdate = N,
 T.pointLights.needsUpdate = N, T.pointLightShadows.needsUpdate = N, T.spotLights.needsUpdate = N, T.spotLightShadows.needsUpdate = N, T.rectAreaLights.needsUpdate = N,
 T.hemisphereLights.needsUpdate = N;
    }
    function zf(T) {
      return T.isMeshLambertMaterial || T.isMeshToonMaterial || T.isMeshPhongMaterial || T.isMeshStandardMaterial || T.isShadowMaterial || T.isShaderMaterial && T.lights === true;
    }
    this.getActiveCubeFace = function() {
      return A;
    }, this.getActiveMipmapLevel = function() {
      return I;
    }, this.getRenderTarget = function() {
      return D;
    }, this.setRenderTargetTextures = function(T, N, B) {
      let z = se.get(T);
      z.__autoAllocateDepthBuffer = T.resolveDepthBuffer === false, z.__autoAllocateDepthBuffer === false && (z.__useRenderToTexture = false),
 se.get(T.texture).__webglTexture = N, se.get(T.depthTexture).__webglTexture = z.__autoAllocateDepthBuffer ? void 0 : B, z.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(T, N) {
      let B = se.get(T);
      B.__webglFramebuffer = N, B.__useDefaultFramebuffer = N === void 0;
    };
    let Gf = w.createFramebuffer();
    this.setRenderTarget = function(T, N = 0, B = 0) {
      D = T, A = N, I = B;
      let z = true, U = null, oe = false, ye = false;
      if (T) {
        let _e = se.get(T);
        if (_e.__useDefaultFramebuffer !== void 0) K.bindFramebuffer(w.FRAMEBUFFER, null), z = false;
        else if (_e.__webglFramebuffer === void 0) fe.setupRenderTarget(T);
        else if (_e.__hasExternalTextures) fe.rebindTextures(T, se.get(T.texture).__webglTexture, se.get(T.depthTexture).__webglTexture);
        else if (T.depthBuffer) {
          let De = T.depthTexture;
          if (_e.__boundDepthTexture !== De) {
            if (De !== null && se.has(De) && (T.width !== De.image.width || T.height !== De.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            fe.setupDepthRenderbuffer(T);
          }
        }
        let Ne = T.texture;
        (Ne.isData3DTexture || Ne.isDataArrayTexture || Ne.isCompressedArrayTexture) && (ye = true);
        let Fe = se.get(T).__webglFramebuffer;
        T.isWebGLCubeRenderTarget ? (Array.isArray(Fe[N]) ? U = Fe[N][B] : U = Fe[N], oe = true) : T.samples > 0 && fe.useMultisampledRTT(T) === false ? U = se.get(T).__webglMultisampledFramebuffer : Array.isArray(Fe) ? U = Fe[B] : U = Fe,
 P.copy(T.viewport), F.copy(T.scissor), k = T.scissorTest;
      } else P.copy(Se).multiplyScalar(V).floor(), F.copy(ze).multiplyScalar(V).floor(), k = Je;
      if (B !== 0 && (U = Gf), K.bindFramebuffer(w.FRAMEBUFFER, U) && z && K.drawBuffers(T, U), K.viewport(P), K.scissor(F), K.setScissorTest(k),
 oe) {
        let _e = se.get(T.texture);
        w.framebufferTexture2D(w.FRAMEBUFFER, w.COLOR_ATTACHMENT0, w.TEXTURE_CUBE_MAP_POSITIVE_X + N, _e.__webglTexture, B);
      } else if (ye) {
        let _e = N;
        for (let Ne = 0; Ne < T.textures.length; Ne++) {
          let Fe = se.get(T.textures[Ne]);
          w.framebufferTextureLayer(w.FRAMEBUFFER, w.COLOR_ATTACHMENT0 + Ne, Fe.__webglTexture, B, _e);
        }
      } else if (T !== null && B !== 0) {
        let _e = se.get(T.texture);
        w.framebufferTexture2D(w.FRAMEBUFFER, w.COLOR_ATTACHMENT0, w.TEXTURE_2D, _e.__webglTexture, B);
      }
      S = -1;
    }, this.readRenderTargetPixels = function(T, N, B, z, U, oe, ye, Te = 0) {
      if (!(T && T.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let _e = se.get(T).__webglFramebuffer;
      if (T.isWebGLCubeRenderTarget && ye !== void 0 && (_e = _e[ye]), _e) {
        K.bindFramebuffer(w.FRAMEBUFFER, _e);
        try {
          let Ne = T.textures[Te], Fe = Ne.format, De = Ne.type;
          if (!$.textureFormatReadable(Fe)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!$.textureTypeReadable(De)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          N >= 0 && N <= T.width - z && B >= 0 && B <= T.height - U && (T.textures.length > 1 && w.readBuffer(w.COLOR_ATTACHMENT0 + Te), w.readPixels(N,
 B, z, U, Ie.convert(Fe), Ie.convert(De), oe));
        } finally {
          let Ne = D !== null ? se.get(D).__webglFramebuffer : null;
          K.bindFramebuffer(w.FRAMEBUFFER, Ne);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(T, N, B, z, U, oe, ye, Te = 0) {
      if (!(T && T.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let _e = se.get(T).__webglFramebuffer;
      if (T.isWebGLCubeRenderTarget && ye !== void 0 && (_e = _e[ye]), _e) if (N >= 0 && N <= T.width - z && B >= 0 && B <= T.height - U) {
        K.bindFramebuffer(w.FRAMEBUFFER, _e);
        let Ne = T.textures[Te], Fe = Ne.format, De = Ne.type;
        if (!$.textureFormatReadable(Fe)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!$.textureTypeReadable(De)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        let Ze = w.createBuffer();
        w.bindBuffer(w.PIXEL_PACK_BUFFER, Ze), w.bufferData(w.PIXEL_PACK_BUFFER, oe.byteLength, w.STREAM_READ), T.textures.length > 1 && w.readBuffer(w.COLOR_ATTACHMENT0 + Te),
 w.readPixels(N, B, z, U, Ie.convert(Fe), Ie.convert(De), 0);
        let lt = D !== null ? se.get(D).__webglFramebuffer : null;
        K.bindFramebuffer(w.FRAMEBUFFER, lt);
        let Tt = w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return w.flush(), await wu(w, Tt, 4), w.bindBuffer(w.PIXEL_PACK_BUFFER, Ze), w.getBufferSubData(w.PIXEL_PACK_BUFFER, 0, oe), w.deleteBuffer(Ze),
 w.deleteSync(Tt), oe;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(T, N = null, B = 0) {
      let z = Math.pow(2, -B), U = Math.floor(T.image.width * z), oe = Math.floor(T.image.height * z), ye = N !== null ? N.x : 0, Te = N !== null ? N.y : 0;
      fe.setTexture2D(T, 0), w.copyTexSubImage2D(w.TEXTURE_2D, B, 0, 0, ye, Te, U, oe), K.unbindTexture();
    };
    let Vf = w.createFramebuffer(), Hf = w.createFramebuffer();
    this.copyTextureToTexture = function(T, N, B = null, z = null, U = 0, oe = null) {
      oe === null && (U !== 0 ? (cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),
 oe = U, U = 0) : oe = 0);
      let ye, Te, _e, Ne, Fe, De, Ze, lt, Tt, yt = T.isCompressedTexture ? T.mipmaps[oe] : T.image;
      if (B !== null) ye = B.max.x - B.min.x, Te = B.max.y - B.min.y, _e = B.isBox3 ? B.max.z - B.min.z : 1, Ne = B.min.x, Fe = B.min.y, De = B.isBox3 ? B.min.z : 0;
      else {
        let on = Math.pow(2, -U);
        ye = Math.floor(yt.width * on), Te = Math.floor(yt.height * on), T.isDataArrayTexture ? _e = yt.depth : T.isData3DTexture ? _e = Math.floor(yt.depth * on) : _e = 1,
 Ne = 0, Fe = 0, De = 0;
      }
      z !== null ? (Ze = z.x, lt = z.y, Tt = z.z) : (Ze = 0, lt = 0, Tt = 0);
      let ht = Ie.convert(N.format), Le = Ie.convert(N.type), _t;
      N.isData3DTexture ? (fe.setTexture3D(N, 0), _t = w.TEXTURE_3D) : N.isDataArrayTexture || N.isCompressedArrayTexture ? (fe.setTexture2DArray(N,
 0), _t = w.TEXTURE_2D_ARRAY) : (fe.setTexture2D(N, 0), _t = w.TEXTURE_2D), w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL, N.flipY), w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
 N.premultiplyAlpha), w.pixelStorei(w.UNPACK_ALIGNMENT, N.unpackAlignment);
      let je = w.getParameter(w.UNPACK_ROW_LENGTH), Jt = w.getParameter(w.UNPACK_IMAGE_HEIGHT), Hi = w.getParameter(w.UNPACK_SKIP_PIXELS), Qt = w.getParameter(w.UNPACK_SKIP_ROWS),
 Fs = w.getParameter(w.UNPACK_SKIP_IMAGES);
      w.pixelStorei(w.UNPACK_ROW_LENGTH, yt.width), w.pixelStorei(w.UNPACK_IMAGE_HEIGHT, yt.height), w.pixelStorei(w.UNPACK_SKIP_PIXELS, Ne),
 w.pixelStorei(w.UNPACK_SKIP_ROWS, Fe), w.pixelStorei(w.UNPACK_SKIP_IMAGES, De);
      let Mt = T.isDataArrayTexture || T.isData3DTexture, an = N.isDataArrayTexture || N.isData3DTexture;
      if (T.isDepthTexture) {
        let on = se.get(T), Vt = se.get(N), Yt = se.get(on.__renderTarget), wl = se.get(Vt.__renderTarget);
        K.bindFramebuffer(w.READ_FRAMEBUFFER, Yt.__webglFramebuffer), K.bindFramebuffer(w.DRAW_FRAMEBUFFER, wl.__webglFramebuffer);
        for (let xi = 0; xi < _e; xi++) Mt && (w.framebufferTextureLayer(w.READ_FRAMEBUFFER, w.COLOR_ATTACHMENT0, se.get(T).__webglTexture, U,
 De + xi), w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER, w.COLOR_ATTACHMENT0, se.get(N).__webglTexture, oe, Tt + xi)), w.blitFramebuffer(Ne,
 Fe, ye, Te, Ze, lt, ye, Te, w.DEPTH_BUFFER_BIT, w.NEAREST);
        K.bindFramebuffer(w.READ_FRAMEBUFFER, null), K.bindFramebuffer(w.DRAW_FRAMEBUFFER, null);
      } else if (U !== 0 || T.isRenderTargetTexture || se.has(T)) {
        let on = se.get(T), Vt = se.get(N);
        K.bindFramebuffer(w.READ_FRAMEBUFFER, Vf), K.bindFramebuffer(w.DRAW_FRAMEBUFFER, Hf);
        for (let Yt = 0; Yt < _e; Yt++) Mt ? w.framebufferTextureLayer(w.READ_FRAMEBUFFER, w.COLOR_ATTACHMENT0, on.__webglTexture, U, De + Yt) : w.framebufferTexture2D(w.READ_FRAMEBUFFER,
 w.COLOR_ATTACHMENT0, w.TEXTURE_2D, on.__webglTexture, U), an ? w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER, w.COLOR_ATTACHMENT0, Vt.__webglTexture,
 oe, Tt + Yt) : w.framebufferTexture2D(w.DRAW_FRAMEBUFFER, w.COLOR_ATTACHMENT0, w.TEXTURE_2D, Vt.__webglTexture, oe), U !== 0 ? w.blitFramebuffer(Ne,
 Fe, ye, Te, Ze, lt, ye, Te, w.COLOR_BUFFER_BIT, w.NEAREST) : an ? w.copyTexSubImage3D(_t, oe, Ze, lt, Tt + Yt, Ne, Fe, ye, Te) : w.copyTexSubImage2D(_t,
 oe, Ze, lt, Ne, Fe, ye, Te);
        K.bindFramebuffer(w.READ_FRAMEBUFFER, null), K.bindFramebuffer(w.DRAW_FRAMEBUFFER, null);
      } else an ? T.isDataTexture || T.isData3DTexture ? w.texSubImage3D(_t, oe, Ze, lt, Tt, ye, Te, _e, ht, Le, yt.data) : N.isCompressedArrayTexture ? w.compressedTexSubImage3D(_t,
 oe, Ze, lt, Tt, ye, Te, _e, ht, yt.data) : w.texSubImage3D(_t, oe, Ze, lt, Tt, ye, Te, _e, ht, Le, yt) : T.isDataTexture ? w.texSubImage2D(w.TEXTURE_2D,
 oe, Ze, lt, ye, Te, ht, Le, yt.data) : T.isCompressedTexture ? w.compressedTexSubImage2D(w.TEXTURE_2D, oe, Ze, lt, yt.width, yt.height, ht,
 yt.data) : w.texSubImage2D(w.TEXTURE_2D, oe, Ze, lt, ye, Te, ht, Le, yt);
      w.pixelStorei(w.UNPACK_ROW_LENGTH, je), w.pixelStorei(w.UNPACK_IMAGE_HEIGHT, Jt), w.pixelStorei(w.UNPACK_SKIP_PIXELS, Hi), w.pixelStorei(w.UNPACK_SKIP_ROWS,
 Qt), w.pixelStorei(w.UNPACK_SKIP_IMAGES, Fs), oe === 0 && N.generateMipmaps && w.generateMipmap(_t), K.unbindTexture();
    }, this.initRenderTarget = function(T) {
      se.get(T).__webglFramebuffer === void 0 && fe.setupRenderTarget(T);
    }, this.initTexture = function(T) {
      T.isCubeTexture ? fe.setTextureCube(T, 0) : T.isData3DTexture ? fe.setTexture3D(T, 0) : T.isDataArrayTexture || T.isCompressedArrayTexture ? fe.setTexture2DArray(T,
 0) : fe.setTexture2D(T, 0), K.unbindTexture();
    }, this.resetState = function() {
      A = 0, I = 0, D = null, K.reset(), ge.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return xn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    let t = this.getContext();
    t.drawingBufferColorSpace = $e._getDrawingBufferColorSpace(e), t.unpackColorSpace = $e._getUnpackColorSpace();
  }
};
var L_ = Object.freeze(["campaign", "endless", "blitz", "daily"]), N_ = Object.freeze(["campaign", "endless", "blitz"]), Ty = Object.freeze(["valkyrie",
 "aegis", "spectre", "helios"]), U_ = Object.freeze(["reactor", "hull", "shield", "chrono", "thrusters", "overclock", "prism", "salvage"]);
var Ey = Object.freeze([0, 400, 1e3, 1900, 3200, 5e3, 7400, 10500, 14500, 19500, 26e3]), F_ = Object.freeze([null, 1, 2, 3]);
var O_ = Object.freeze(["version", "mode", "frame", "shards", "foundry", "options", "codex", "run", "stats", "records"]), B_ = Object.freeze(["version",
 "mode", "frame", "shards", "foundry", "options", "codex", "unlocks", "mastery", "paints", "heat", "daily", "run", "stats", "records"]), k_ = Object.freeze(["autoFire",
 "screenShake", "gridFx"]), z_ = Object.freeze(["autoFire", "screenShake", "gridFx", "damageNumbers"]), Ay = Object.freeze(["mode", "frame",
 "sector", "wave", "score", "comboBest", "kills", "bosses", "hull", "maxHull", "shield", "maxShield", "flux", "maxFlux", "xp", "level", "timeLeftMs",
 "augments"]), G_ = Object.freeze([...Ay, "heat", "day", "stage", "node", "nodeMod", "draftTier", "choices", "routes", "rerolls", "banishes",
 "banished"]), Cy = Object.freeze(["runsPlayed", "campaignsWon", "sectorsCleared", "highestWave", "bossesDefeated", "totalKills", "bestCombo",
 "bestCampaignScore", "bestEndlessScore", "bestBlitzScore"]), V_ = Object.freeze([...Cy, "bestDailyScore", "evolutionsFormed", "perfectTimings",
 "elitesDefeated"]), H_ = Object.freeze(["score", "wave", "bosses", "combo"]), W_ = Object.freeze(["score", "wave", "bosses", "combo", "heat"]),
 X_ = Object.freeze(["unlocked", "selected", "best"]), Y_ = Object.freeze(["lastDay", "streak", "bestStreak", "todayScore", "runs"]);
var Or = Object.freeze([{ id: "valkyrie", index: 0, name: "Valkyrie-X", role: "Tachyon Interceptor", color: "#38f8ff", accent: "#9cfbff", trail: "#00c8ff",
 baseHull: 100, baseShield: 55, baseFlux: 100, speed: 445, fireInterval: 0.145, shotSpeed: 980, skillCooldown: 4.2, weaponName: "Twin Tachyon Rail-Lances",
 skillName: "Phase Blink & Echo Decoy", summary: "Blistering twin plasma rails. Blink in your movement direction and leave an explosive decoy." },
 { id: "aegis", index: 1, name: "Aegis-9", role: "Graviton Warden", color: "#ffc845", accent: "#fff1a8", trail: "#ff8c24", baseHull: 125, baseShield: 80,
 baseFlux: 105, speed: 395, fireInterval: 0.21, shotSpeed: 740, skillCooldown: 4.6, weaponName: "Ricochet Photon Chakrams", skillName: "Aegis Reflector Pulse",
 summary: "Bouncing photon discs. Reflector Pulse parries enemy lasers back as hyper-velocity golden bolts." }, { id: "spectre", index: 2, name: "Spectre-Zero",
 role: "Singularity Weaver", color: "#c86bff", accent: "#f2c4ff", trail: "#8a38ff", baseHull: 95, baseShield: 65, baseFlux: 125, speed: 425,
 fireInterval: 0.16, shotSpeed: 820, skillCooldown: 5.4, weaponName: "Phase Tether & Void Bolts", skillName: "Singularity Rift", summary: "Homing bolts and a tether beam. Cast a black hole and clear nearby shots." },
 { id: "helios", index: 3, name: "Helios-Prime", role: "Orbital Sovereign", color: "#ff4d8d", accent: "#ffb5cf", trail: "#ff2e63", baseHull: 115,
 baseShield: 70, baseFlux: 110, speed: 410, fireInterval: 0.185, shotSpeed: 840, skillCooldown: 5.8, weaponName: "Solar Cannon & Wing-Drones",
 skillName: "Dyson Orbital Lance", summary: "Piercing solar cannon and twin drones. Call down an orbital beam and clear nearby shots." }]), Ps = Object.freeze(Object.fromEntries(Or.map((i31) => [i31.id,
 i31]))), J_ = Object.freeze([{ frame: "valkyrie", price: 0, codexBit: null, requirement: "Standard issue" }, { frame: "aegis", price: 350, codexBit: 1,
 requirement: "Defeat SOL-ARCHON (Wave 4)" }, { frame: "spectre", price: 650, codexBit: 2, requirement: "Defeat CRYO-HYDRA (Wave 8)" }, { frame: "helios",
 price: 950, codexBit: 3, requirement: "Defeat PARADOX ENGINE (Wave 12)" }]), ff = Object.freeze([{ id: 0, name: "Factory Finish", level: 0 },
 { id: 1, name: "Solar Gold", level: 2, color: "#ffc845", accent: "#fff3b8", trail: "#ff9a1f" }, { id: 2, name: "Void Violet", level: 4, color: "#b56bff",
 accent: "#ecc9ff", trail: "#7a2cff" }, { id: 3, name: "Crimson Nova", level: 6, color: "#ff3d5a", accent: "#ffb3bf", trail: "#ff1f3d" }, { id: 4,
 name: "Prismatic White", level: 8, color: "#f4fbff", accent: "#ffffff", trail: "#8ff0ff" }]);
function Br(i31, e = 0) {
  let t = Ps[i31] || Or[0], n = ff[e] && e > 0 ? ff[e] : null;
  return { color: n ? n.color : t.color, accent: n ? n.accent : t.accent, trail: n ? n.trail : t.trail };
}
var pl = Object.freeze([{ id: 1, name: "Helios Dyson Ring", subtitle: "Solar Collector Lattice · Orbit 0.14 AU", gridColor: "rgba(56, 248, 255, 0.24)",
 glowColor: "#38f8ff", accentColor: "#ffb838", bgInner: "#07142b", bgOuter: "#030611", bossName: "SOL-ARCHON", bossTitle: "Solar Mirror Sentinel",
 bossColor: "#ffb838", bossHint: "Break the orbiting Solar Mirrors — they reflect your shots and shield the core." }, { id: 2, name: "Cryo-Lattice Relay",
 subtitle: "Sub-Zero Quantum Supercomputer Core", gridColor: "rgba(77, 242, 208, 0.25)", glowColor: "#4df2d0", accentColor: "#6b8dff", bgInner: "#061c28",
 bgOuter: "#020812", bossName: "CRYO-HYDRA", bossTitle: "Zero-Kelvin Phase Serpent", bossColor: "#4df2d0", bossHint: "Shatter the tail segments to expose the core. Frost shards slow your thrusters." },
 { id: 3, name: "Chronos Collider", subtitle: "Relativistic Particle Accelerator Ring", gridColor: "rgba(201, 107, 255, 0.25)", glowColor: "#c96bff",
 accentColor: "#ff3d9a", bgInner: "#18092c", bgOuter: "#05020e", bossName: "PARADOX ENGINE", bossTitle: "Counter-Rotating Temporal Core", bossColor: "#ff3d9a",
 bossHint: "Destroy its Echo Clones — while they live, the Engine rewinds its own damage." }, { id: 4, name: "Obsidian Singularity", subtitle: "Event-Horizon Accretion Megastructure",
 gridColor: "rgba(255, 120, 64, 0.25)", glowColor: "#ff7840", accentColor: "#9b59ff", bgInner: "#210c14", bgOuter: "#050208", bossName: "EVENTIDE LEVIATHAN",
 bossTitle: "Gravitational Dreadnought", bossColor: "#ff7840", bossHint: "Survive the gravity Collapse (Chrono halves the pull) — its core is EXPOSED for double damage." },
 { id: 5, name: "Omega Nexus", subtitle: "Hyper-Dimensional Citadel Apex", gridColor: "rgba(255, 230, 122, 0.27)", glowColor: "#ffe67a", accentColor: "#38f8ff",
 bgInner: "#1b1635", bgOuter: "#04030c", bossName: "ARCHITECT PRIME", bossTitle: "Transcendent Dyson Intelligence", bossColor: "#ffe67a", bossHint: "It copies every Exo-Frame skill. Auto-fire avoids its golden reflector shell." }]),
 Ry = Object.freeze({ common: { id: "common", label: "COMMON", color: "#9fb7d6", rank: 0, price: 70 }, rare: { id: "rare", label: "RARE", color: "#38c8ff",
 rank: 1, price: 120 }, epic: { id: "epic", label: "EPIC", color: "#c86bff", rank: 2, price: 190 }, legendary: { id: "legendary", label: "LEGENDARY",
 color: "#ffc845", rank: 3, price: 320 }, evolved: { id: "evolved", label: "EVOLUTION", color: "#ff5cf0", rank: 4, price: 0 } }), wy = Object.freeze([{
 common: 55, rare: 30, epic: 13, legendary: 2 }, { common: 0, rare: 65, epic: 29, legendary: 6 }, { common: 0, rare: 0, epic: 84, legendary: 16 }]),
 Iy = Object.freeze({ WEAPON: { tag: "WEAPON", name: "Armory Protocol", need: 3, color: "#38f8ff", desc: "+1 pierce on every projectile and +10% fire rate." },
 CHRONO: { tag: "CHRONO", name: "Time Lord", need: 3, color: "#9c7bff", desc: "Chrono-Dilation drains 35% less Flux and slows enemies even further." },
 DEFENSE: { tag: "DEFENSE", name: "Bulwark", need: 3, color: "#5eff9c", desc: "Shield regen ×1.6 and the first hit each wave is negated." },
 OFFENSE: { tag: "OFFENSE", name: "Killing Edge", need: 3, color: "#ff4d8d", desc: "+10% crit chance and crits deal 250% damage." }, SKILL: {
 tag: "SKILL", name: "Overcharge", need: 3, color: "#ffc845", desc: "-20% Signature Skill cooldown; every kill refunds 0.25s." } }), kr = Object.freeze([{
 id: 0, name: "Arc-Chain Capacitor", tag: "WEAPON", rarity: "rare", color: "#38f8ff", desc: "Hits arc lightning to up to 2 nearby hostiles for 55% damage." },
 { id: 1, name: "Prismatic Split-Lens", tag: "WEAPON", rarity: "rare", color: "#ff6beb", desc: "Primary weapon fires an additional angled twin-fan bolt." },
 { id: 2, name: "Hard-Light Orbitals", tag: "SKILL", rarity: "epic", color: "#ffc845", desc: "Summons 2 spinning neon glaives around your hull that slice foes & bullets." },
 { id: 3, name: "Singularity Warheads", tag: "OFFENSE", rarity: "epic", color: "#c86bff", desc: "Critical hits implode into mini gravity wells that pull enemies together." },
 { id: 4, name: "Ricochet Lattice", tag: "WEAPON", rarity: "rare", color: "#4df2d0", desc: "Projectiles bounce +1 additional time off arena barriers and targets." },
 { id: 5, name: "Chrono Supernova", tag: "CHRONO", rarity: "epic", color: "#38f8ff", desc: "Releasing Chrono-Dilation unleashes a radial shockwave around your frame." },
 { id: 6, name: "Flux Vampirism", tag: "DEFENSE", rarity: "common", color: "#ff4d8d", desc: "Kills restore +3 Aegis Shield; boss kills restore +35 Hull." },
 { id: 7, name: "Seeker Micro-Pods", tag: "WEAPON", rarity: "rare", color: "#ffb838", desc: "Every 3rd burst launches twin homing plasma micro-missiles." },
 { id: 8, name: "Ion Wake Thrusters", tag: "CHRONO", rarity: "common", color: "#4df2d0", desc: "+14% flight speed; leaves burning plasma trails during Chrono-Dilation." },
 { id: 9, name: "Tachyon Overclock", tag: "WEAPON", rarity: "common", color: "#38f8ff", desc: "+18% fire rate and +15% projectile velocity." },
 { id: 10, name: "Aegis Auto-Parry", tag: "DEFENSE", rarity: "rare", color: "#ffc845", desc: "Periodically emits a free mini-reflector ring that parries nearby shots." },
 { id: 11, name: "Hyper-Rail Core", tag: "WEAPON", rarity: "rare", color: "#ff5277", desc: "+22% weapon damage and projectiles pierce +1 hostile hull." },
 { id: 12, name: "Quantum Crit Matrix", tag: "OFFENSE", rarity: "rare", color: "#ffe67a", desc: "+18% critical strike chance for 200% hyper-plasma damage." },
 { id: 13, name: "Nanoweave Hull Plating", tag: "DEFENSE", rarity: "common", color: "#5eff9c", desc: "+35 Max Hull and immediately repairs +40 Hull integrity." },
 { id: 14, name: "Zero-Point Capacitor", tag: "CHRONO", rarity: "common", color: "#9c7bff", desc: "+30 Max Chrono Flux and +25% Flux regeneration speed." },
 { id: 15, name: "Quantum Magnetizer", tag: "UTILITY", rarity: "common", color: "#38f8ff", desc: "+65% Shard attraction radius and +20% Quantum Shard yield." },
 { id: 16, name: "Phase Echo Twin", tag: "SKILL", rarity: "epic", color: "#38f8ff", desc: "Signature Skill triggers a holographic twin volley of homing plasma shards." },
 { id: 17, name: "Harmonic Shield Matrix", tag: "DEFENSE", rarity: "common", color: "#6bb5ff", desc: "+30 Max Shield and 30% faster shield recharge delay." },
 { id: 18, name: "Executioner Optics", tag: "OFFENSE", rarity: "epic", color: "#ff4d8d", desc: "+35% damage to Bosses and enemies below 40% integrity." },
 { id: 19, name: "EMP Aegis Discharge", tag: "DEFENSE", rarity: "epic", color: "#ffe67a", desc: "When Shield breaks, triggers an automatic bullet-clearing EMP blast." },
 { id: 20, name: "Synchrotron Cooldown", tag: "SKILL", rarity: "epic", color: "#c86bff", desc: "-24% Signature Skill cooldown and +15% skill power." },
 { id: 21, name: "Graze Dynamo", tag: "CHRONO", rarity: "common", color: "#4df2d0", desc: "Doubles Flux & score gained from bullet Flux-Grazes." },
 { id: 22, name: "Prism Resonance", tag: "OFFENSE", rarity: "epic", color: "#ff94ff", desc: "Prism Pylons refract 7 rainbow beams instead of 5 at +30% power." },
 { id: 23, name: "Omega Reactor Core", tag: "APEX", rarity: "legendary", color: "#ffe67a", desc: "+15% all damage, +15 Max Shield, +15 Max Hull, and +10% move speed." },
 { id: 24, name: "Storm Lattice", tag: "EVOLVED", rarity: "evolved", color: "#7cfbff", recipe: [0, 9], desc: "Every hit chains lightning through 3 targets at 80% damage." },
 { id: 25, name: "Prism Storm", tag: "EVOLVED", rarity: "evolved", color: "#ff94ff", recipe: [1, 22], desc: "Every 5th burst refracts into a 7-beam rainbow fan straight from your frame." },
 { id: 26, name: "Event Horizon", tag: "EVOLVED", rarity: "evolved", color: "#c86bff", recipe: [3, 12], desc: "Crit implosions double in radius and power, pulling whole swarms together." },
 { id: 27, name: "Infinite Ricochet", tag: "EVOLVED", rarity: "evolved", color: "#4df2d0", recipe: [4, 7], desc: "Every bounce turns a projectile homing and adds +25% damage." },
 { id: 28, name: "Chronoshift", tag: "EVOLVED", rarity: "evolved", color: "#38f8ff", recipe: [5, 14], desc: "Releasing Chrono-Dilation freezes nearby enemies solid for 1.5s." },
 { id: 29, name: "Aegis Eternal", tag: "EVOLVED", rarity: "evolved", color: "#ffc845", recipe: [10, 19], desc: "Auto-Parry fires every 2.5s at double radius with homing golden returns." },
 { id: 30, name: "Nanite Phoenix", tag: "EVOLVED", rarity: "evolved", color: "#5eff9c", recipe: [13, 6], desc: "Once per wave, lethal damage instead restores 50% Hull and triggers an EMP." },
 { id: 31, name: "Twin Paradox", tag: "EVOLVED", rarity: "evolved", color: "#ffe67a", recipe: [16, 20], desc: "Your Signature Skill echoes a second time 0.4s later." }]);
var Py = Object.freeze(kr.filter((i31) => i31.rarity === "evolved")), Dy = Object.freeze([{ id: 1, key: "hardened", name: "Hardened Hulls", desc: "Enemies have +25% integrity." },
 { id: 2, key: "velocity", name: "Velocity Shift", desc: "Enemy projectiles fly 20% faster." }, { id: 3, key: "elites", name: "Elite Spawns",
 desc: "+20% of enemies spawn as Elites." }, { id: 4, key: "salvage", name: "Lean Salvage", desc: "Quantum Shard drops reduced by 25%." }, {
 id: 5, key: "swarm", name: "Swarm Protocol", desc: "+30% enemies every wave." }, { id: 6, key: "fractured", name: "Fractured Aegis", desc: "Shield regeneration −40%." },
 { id: 7, key: "overdrive", name: "Boss Overdrive", desc: "Bosses have +40% integrity and attack faster." }, { id: 8, key: "drag", name: "Temporal Drag",
 desc: "Chrono Flux regenerates 30% slower." }, { id: 9, key: "glass", name: "Glass Frame", desc: "Maximum Hull −30%." }, { id: 10, key: "omega",
 name: "Omega Rift", desc: "Enemies fire 25% more often." }]), Ly = Object.freeze([{ id: 0, key: "standard", icon: "⚔", name: "Standard Breach",
 color: "#38f8ff", desc: "A regular wave.", reward: "Standard augment draft" }, { id: 1, key: "elite", icon: "☠", name: "Elite Incursion", color: "#ff4d6d",
 desc: "Nearly half the wave spawns as armored Elites.", reward: "Rare+ draft · +40% shards" }, { id: 2, key: "bazaar", icon: "⬡", name: "Quantum Bazaar",
 color: "#ffc845", desc: "Dock at a black-market trader before a regular wave.", reward: "Buy augments, repairs & tokens" }, { id: 3, key: "repair",
 icon: "✚", name: "Repair Dock", color: "#5eff9c", desc: "Restore 60% Hull and gain a reroll token now.", reward: "No augment draft after this wave" },
 { id: 4, key: "anomaly", icon: "◈", name: "Rift Anomaly", color: "#c86bff", desc: "An unpredictable spacetime event warps the next wave.", reward: "Epic+ draft · +60% shards" }]),
 df = Object.freeze([{ id: 0, key: "gravity", name: "Gravity Storm", color: "#9b59ff", desc: "Roaming gravity wells drag ships and bullets." },
 { id: 1, key: "prism", name: "Prism Surge", color: "#ff94ff", desc: "Six Prism Pylons appear and refract 7 beams." }, { id: 2, key: "bullets",
 name: "Bullet Storm", color: "#ff4d6d", desc: "Enemies fire twice as often — and drop twice the shards." }, { id: 3, key: "golden", name: "Golden Swarm",
 color: "#ffc845", desc: "A swarm of fragile golden drones worth triple shards." }, { id: 4, key: "temporal", name: "Temporal Flux", color: "#38f8ff",
 desc: "Flux surges ×3 and Chrono is cheap — but enemies move 25% faster." }, { id: 5, key: "cores", name: "Volatile Cores", color: "#7cfbff",
 desc: "Four Tachyon Cores drift in and keep respawning." }]), Ny = Object.freeze({ repair: 60, reroll: 25, banish: 30 }), ml = Object.freeze([{
 tier: 0, min: 0, name: "OVERCLOCK", color: "#ffc845" }, { tier: 1, min: 5, name: "OVERCLOCK", color: "#4df2d0" }, { tier: 2, min: 10, name: "HYPERDRIVE",
 color: "#ffc845" }, { tier: 3, min: 25, name: "SINGULARITY", color: "#ff4d8d" }, { tier: 4, min: 50, name: "TRANSCENDENT", color: "#f4fbff" }]);
var Q_ = Object.freeze([{ key: "reactor", index: 0, name: "Reactor Output", icon: "⚡", unit: "+10% Weapon DMG / Lv", desc: "Amplifies primary plasma & beam core output." },
 { key: "hull", index: 1, name: "Nanoweave Hull", icon: "🛡", unit: "+20 Max Hull / Lv", desc: "Reinforces Exo-Frame structural armor integrity." },
 { key: "shield", index: 2, name: "Aegis Shielding", icon: "❖", unit: "+16 Max Shield / Lv", desc: "Expands regenerating hexagonal energy barrier." },
 { key: "chrono", index: 3, name: "Chrono Capacitor", icon: "⏳", unit: "+15% Flux & Regen / Lv", desc: "Extends spacetime dilation duration and recovery." },
 { key: "thrusters", index: 4, name: "Vector Thrusters", icon: "➤", unit: "+7% Speed & Cooldown / Lv", desc: "Boosts maneuvering thrust and Signature Skill haste." },
 { key: "overclock", index: 5, name: "Overclock Bus", icon: "✦", unit: "+12% Score & Grace / Lv", desc: "Extends combo decay window and score multiplier." },
 { key: "prism", index: 6, name: "Skill Amplifier", icon: "◈", unit: "+14% Skill Power / Lv", desc: "Supercharges Blink, Parry, Singularity & Orbital skills." },
 { key: "salvage", index: 7, name: "Shard Harvester", icon: "⬡", unit: "+15% Shards & Magnet / Lv", desc: "Increases permanent Quantum Shard extraction." }]),
 j_ = Object.freeze([{ bit: 0, name: "First Breach", desc: "Clear your first Quantum Rift wave." }, { bit: 1, name: "Mirror Breaker", desc: "Defeat SOL-ARCHON — unlocks Aegis-9." },
 { bit: 2, name: "Absolute Zero", desc: "Defeat CRYO-HYDRA — unlocks Spectre-Zero." }, { bit: 3, name: "Paradox Resolved", desc: "Defeat PARADOX ENGINE — unlocks Helios-Prime." },
 { bit: 4, name: "Event Horizon", desc: "Defeat EVENTIDE LEVIATHAN." }, { bit: 5, name: "Omega Vanguard", desc: "Conquer ARCHITECT PRIME & complete the Campaign." },
 { bit: 6, name: "Return to Sender", desc: "Parry 5+ projectiles with Aegis Reflector Pulse." }, { bit: 7, name: "Prismatic Maestro", desc: "Refract 15 shots through Prism Pylons in one run." },
 { bit: 8, name: "Time Walker", desc: "Flux-Graze 10 enemy projectiles during Chrono-Dilation." }, { bit: 9, name: "Overclocked ×25", desc: "Reach a 25× Overclock streak in a single run." },
 { bit: 10, name: "Endless Depth 12", desc: "Reach Wave 12 or higher in Endless Breach." }, { bit: 11, name: "Blitz Ace", desc: "Score 50,000+ points in a 180s Blitz Trial." },
 { bit: 12, name: "Cyber Foundry", desc: "Upgrade any Hangar Foundry system to Level 3." }, { bit: 13, name: "Full Spectrum", desc: "Clear a wave with all 4 Exo-Frame classes." },
 { bit: 14, name: "Augmented Apex", desc: "Equip 6+ Quantum Augments in a single run." }, { bit: 15, name: "Evolved Arsenal", desc: "Form your first Augment Evolution." },
 { bit: 16, name: "Heat Seeker", desc: "Win the Campaign at Rift Heat 5 or higher." }, { bit: 17, name: "Flawless Reflexes", desc: "Land 10 Perfect Timings in a single run." },
 { bit: 18, name: "Daily Devotee", desc: "Reach a 7-day Daily Rift streak." }, { bit: 19, name: "Full Synergy", desc: "Have 3 set bonuses active at once." }]);
var zr = [null, ["Thorn", 0, "#7eff9d", 0, "Living ship. Spits homing spores and feeds on kills."], ["Bastion", 1, "#ffb653", 160, "Pocket capital. Slow, heavy, with broadside batteries."],
 ["Needle", 2, "#e8a3ff", 170, "Fast interceptor. Fragile hull and a piercing lance."], ["Halo", 3, "#ff8259", 190, "Solar sail. Emits rings of burning plasma."],
 ["Vesper", 0, "#74deff", 130, "Drone tender. Two escorts fire independently."], ["Mirage", 2, "#ff84d1", 240, "Phase skiff. Chrono fires a rear guard of seekers."],
 ["Anvil", 1, "#a6afff", 260, "Siege ship. Slow shotgun volleys and armored hull."], ["Polaris", 3, "#fff590", 320, "Binary star. Alternating helices and charged bursts."]];
var iM = Math.PI * 2;
var Fy = [[[22, 0], [-17, 16], [-9, 0]], [[21, 0], [14, 7], [19, 17], [5, 13], [-10, 20], [-23, 18], [-9, 10], [-18, 6], [-12, 0]], [[31, 0],
 [24, 8], [11, 8], [8, 15], [-19, 15], [-24, 11], [-21, 0]], [[35, 0], [0, 5], [-17, 17], [-12, 5], [-21, 0]], [[20, 0], [13, 6], [3, 19], [-12,
 23], [-20, 18], [-6, 11], [-12, 0]], [[17, 0], [5, 7], [10, 18], [-14, 20], [-8, 7], [-22, 0]], [[28, 0], [-5, 17], [-25, 16], [1, 6], [-10,
 0]], [[21, 0], [18, 10], [23, 16], [0, 20], [-19, 13], [-17, 0]], [[25, 0], [5, 4], [13, 16], [7, 21], [-12, 18], [-16, 13], [-2, 9], [-22,
 0]]];
function jc(i31) {
  let e = Fy[i31];
  return [...e, ...e.slice(1, -1).reverse().map(([t, n]) => [t, -n])];
}
function pf(i31, e, t, n, s, r = 1, a = zr[e]?.[2] || "#7ffcff") {
  i31.save(), i31.translate(t, n), i31.rotate(s), i31.scale(r, r), i31.lineWidth = 1.6, i31.strokeStyle = a;
  let o = i31.createLinearGradient(0, -20, 0, 20);
  o.addColorStop(0, a), o.addColorStop(0.46, "#09162e"), o.addColorStop(0.85, "#37516f"), o.addColorStop(1, a), i31.fillStyle = o, i31.beginPath();
  for (let [l, c] of jc(e)) i31.lineTo(l, c);
  i31.closePath(), i31.fill(), i31.stroke(), i31.shadowColor = a, i31.shadowBlur = 8, i31.beginPath(), i31.moveTo(-4, 0), i31.lineTo(-28, 0),
 i31.stroke(), i31.fillStyle = "#f1fcff", i31.beginPath(), i31.ellipse(6, 0, 7, 2.5, 0, 0, Math.PI * 2), i31.fill(), i31.restore();
}
function Dt(i31 = "#101c36", { metalness: e = 0.86, roughness: t = 0.22, emissive: n = "#000000", emissiveIntensity: s = 0 } = {}) {
  return new Kt({ color: new ce(i31), metalness: e, roughness: t, emissive: new ce(n), emissiveIntensity: s });
}
function Ke(i31 = "#38f8ff", e = 1.85, t = 1) {
  let n = new ce(i31).multiplyScalar(e);
  return new at({ color: n, toneMapped: false, transparent: t < 1, opacity: t });
}
function dn(i31, e = 3.2, t = 0.9) {
  let n = new ys();
  i31.forEach(([r, a], o) => {
    o === 0 ? n.moveTo(r, a) : n.lineTo(r, a);
  }), n.closePath();
  let s = new Sr(n, { depth: e, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: t, bevelThickness: t });
  return s.rotateX(Math.PI * 0.5), s.translate(0, e * 0.5, 0), s;
}
function Gr(i31, e, t = 1) {
  let n = new We(), s = new at({ color: new ce(i31).multiplyScalar(2.1), transparent: true, opacity: 0.85, blending: it, depthWrite: false, toneMapped: false }),
 r = new Nn(3.4 * t, 18 * t, 10);
  r.rotateZ(Math.PI * 0.5), r.translate(-9 * t, 0, 0);
  let a = new q(r, s), o = Ke("#ffffff", 2.4), l = new Nn(1.7 * t, 10 * t, 8);
  l.rotateZ(Math.PI * 0.5), l.translate(-5 * t, 0, 0);
  let c = new q(l, o);
  if (n.add(a, c), e) {
    let h = new _n({ map: e, color: new ce(i31).multiplyScalar(2), blending: it, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false }),
 u = new Dn(h);
    u.scale.set(18 * t, 18 * t, 1), u.position.set(-2 * t, 0, 0), n.add(u);
  }
  return n;
}
function mf(i31, e = null, t = null) {
  let n = Ps[i31] || Or[0], s = t ? { ...n, color: t.color, accent: t.accent, trail: t.trail } : n, r = new We(), a = new We();
  r.add(a);
  let o = Dt("#0b152a", { metalness: 0.9, roughness: 0.22 }), l = Dt("#6e8bb8", { metalness: 0.86, roughness: 0.2 }), c = Dt("#050b18", { metalness: 0.96,
 roughness: 0.06, emissive: s.color, emissiveIntensity: 0.35 }), h = Ke(s.color, 2), u = Ke(s.accent, 1.7), f = [];
  if (i31 === "valkyrie") {
    let d = dn([[25, 0], [6, -7], [-11, -21], [-18, -16], [-10, -5], [-16, 0], [-10, 5], [-18, 16], [-11, 21], [6, 7]], 3.4, 0.85);
    a.add(new q(d, l));
    let g = dn([[18, 0], [2, -4.5], [-13, -3.5], [-13, 3.5], [2, 4.5]], 2.4, 0.6), y = new q(g, o);
    y.position.y = 2, a.add(y);
    let m = new q(new ot(4.2, 14, 10), c);
    m.scale.set(1.85, 0.72, 0.78), m.position.set(4.5, 4.2, 0), a.add(m);
    let p = new vt(8.5, 6.5, 1.1);
    for (let b of [-1, 1]) {
      let M = new q(p, l);
      M.position.set(-10, 4.5, b * 6.5), M.rotation.x = b * 0.36, M.rotation.z = -0.25, a.add(M);
      let x = new q(new Xt(0.95, 1.25, 16, 8), h);
      x.rotation.z = Math.PI * 0.5, x.position.set(11, 0.8, b * 9.8), a.add(x);
      let C = new q(new vt(11, 0.9, 1.2), h);
      C.position.set(-4, 1.2, b * 14), C.rotation.y = b * -0.45, a.add(C);
      let A = Gr(s.trail, e, 0.9);
      A.position.set(-15, 0.6, b * 4.2), a.add(A), f.push(A);
    }
  } else if (i31 === "aegis") {
    let d = dn([[22, 0], [8, -13], [-12, -16], [-17, 0], [-12, 16], [8, 13]], 4.2, 1.1);
    a.add(new q(d, o));
    let g = new q(dn([[16, 0], [4, -8], [-10, -9], [-10, 9], [4, 8]], 2.2, 0.7), l);
    g.position.y = 2.4, a.add(g);
    let y = new q(new gt(5.6, 1.05, 10, 24), h);
    y.rotation.x = Math.PI * 0.5, y.position.set(0, 4.6, 0), a.add(y), r.userData.gyro = y;
    let m = new q(new At(3.2, 0), u);
    m.position.set(0, 4.6, 0), a.add(m);
    let p = [];
    for (let M of [-1, 1]) {
      let x = new We(), C = new q(new vt(19, 3.2, 2.2), l), A = new q(new vt(20, 1.3, 2.6), h);
      x.add(C, A), x.position.set(1, 2.2, M * 21.5), x.rotation.y = M * -0.18, a.add(x), p.push({ mesh: x, side: M });
    }
    r.userData.wingShields = p;
    let b = Gr(s.trail, e, 1.15);
    b.position.set(-16.5, 1, 0), a.add(b), f.push(b);
  } else if (i31 === "spectre") {
    for (let p of [-1, 1]) {
      let b = dn([[24, p * 3.5], [9, p * 11], [-17, p * 21], [-19, p * 15], [-7, p * 6], [6, p * 2.5]], 3, 0.75);
      a.add(new q(b, o));
      let M = new q(new vt(14, 1.2, 1.4), h);
      M.position.set(14, 1.2, p * 5.2), M.rotation.y = p * -0.15, a.add(M);
    }
    let d = new We();
    d.position.set(-2, 2.6, 0);
    let g = new q(new ot(4.2, 16, 12), new at({ color: 327946 })), y = new q(new gt(6.8, 0.85, 10, 26), h);
    y.rotation.x = Math.PI * 0.5;
    let m = new q(new gt(5.6, 0.6, 8, 22), u);
    m.rotation.y = Math.PI * 0.35, d.add(g, y, m), a.add(d), r.userData.singGroup = d;
    for (let p of [-7, 7]) {
      let b = Gr(s.trail, e, 0.85);
      b.position.set(-12, 1, p), a.add(b), f.push(b);
    }
  } else {
    let d = dn([[24, 0], [8, -9], [-14, -10], [-18, 0], [-14, 10], [8, 9]], 3.8, 0.9);
    a.add(new q(d, l));
    let g = new q(new ot(4.5, 14, 10), c);
    g.scale.set(1.9, 0.8, 0.85), g.position.set(5, 4.2, 0), a.add(g);
    let y = new vt(15, 0.9, 10);
    for (let p of [-1, 1]) for (let b of [0.42, -0.32]) {
      let M = new q(y, o);
      M.position.set(-5, 2.2 + b * 8, p * 14), M.rotation.x = p * b, M.rotation.y = p * -0.28, a.add(M);
      let x = new q(new vt(15.4, 1.1, 1.1), h);
      x.position.set(-5, 2.2 + b * 8, p * 18.5), x.rotation.x = p * b, x.rotation.y = p * -0.28, a.add(x);
    }
    let m = Gr(s.trail, e, 1.2);
    m.position.set(-17, 1.2, 0), a.add(m), f.push(m);
  }
  return r.userData.bankGroup = a, r.userData.thrusters = f, r.userData.frameId = i31, r;
}
function eh(i31, e, t = 1, n = 0) {
  if (!i31) return;
  let { bankGroup: s, thrusters: r, gyro: a, wingShields: o, singGroup: l } = i31.userData;
  if (s && (i31.userData.living && (s.scale.z = 1 + 0.15 * Math.sin(e * 5)), s.rotation.x += (n - s.rotation.x) * 0.18), r) {
    let c = Math.max(0.25, t) * (0.9 + Math.sin(e * 42) * 0.16);
    for (let h of r) h.scale.set(c, 0.85 + c * 0.2, 0.85 + c * 0.2);
  }
  if (a && (a.rotation.z = e * 3.8), o) for (let c of o) c.mesh.position.y = 2.2 + Math.sin(e * 4.5 + c.side) * 1.4;
  l && (l.rotation.y = e * 4.2, l.rotation.z = Math.sin(e * 2.5) * 0.35);
}
function th(i31 = "#ff4d8d") {
  let e = new We(), t = new q(new At(5.5, 0), Dt("#dbe9ff"));
  t.scale.set(1.5, 0.65, 1);
  let n = new q(new gt(6.8, 0.75, 8, 18), Ke(i31, 2));
  return n.rotation.x = Math.PI * 0.5, e.add(t, n), e;
}
function gf(i31 = null) {
  let e = new We(), t = new At(26, 0);
  t.scale(0.88, 1.45, 0.88);
  let n = new Kt({ color: new ce("#a8f4ff"), metalness: 0.25, roughness: 0.08, emissive: new ce("#8a5cff"), emissiveIntensity: 0.65, transparent: true,
 opacity: 0.72 }), s = new q(t, n), r = new Ln(new Ii(t), new Mn({ color: new ce("#ffffff"), transparent: true, opacity: 0.9 })), a = new q(new At(10,
 0), Ke("#ffffff", 2.4)), o = new q(new gt(31, 1.15, 8, 28), Ke("#ff78f0", 1.9));
  if (o.rotation.x = Math.PI * 0.42, e.add(s, r, a, o), i31) {
    let l = new Dn(new _n({ map: i31, color: new ce("#7ceeff").multiplyScalar(1.6), blending: it, transparent: true, opacity: 0.38, depthWrite: false,
 toneMapped: false }));
    l.scale.set(62, 62, 1), e.add(l);
  }
  return e.userData = { crystal: s, crystalMat: n, inner: a, halo: o }, e;
}
function yf(i31 = null) {
  let e = new We(), t = new q(new ot(10.5, 16, 12), Ke("#38f8ff", 2.3)), n = new q(new gt(18, 1.2, 8, 24), Ke("#ffffff", 1.9)), s = new q(new gt(21,
 1.1, 8, 24), Ke("#38f8ff", 1.8));
  if (s.rotation.x = Math.PI * 0.5, e.add(t, n, s), i31) {
    let r = new Dn(new _n({ map: i31, color: new ce("#38f8ff").multiplyScalar(1.9), blending: it, transparent: true, opacity: 0.85, depthWrite: false,
 toneMapped: false }));
    r.scale.set(68, 68, 1), e.add(r);
  }
  return e.userData = { sphere: t, r1: n, r2: s }, e;
}
function xf(i31, e = "#ff4d6d", t = {}) {
  let n = new We(), s = Dt("#180d28", { metalness: 0.85, roughness: 0.24 }), r = Ke(e, 2);
  if (i31 === "solar_mirror") {
    let a = new q(new Xt(22, 22, 4, 6), Dt("#e9f2ff", { metalness: 1, roughness: 0.04 }));
    a.rotation.z = Math.PI * 0.5;
    let o = new q(new gt(23, 2, 6, 6), Ke("#ffd36b", 2.3));
    return o.rotation.y = Math.PI * 0.5, n.add(a, o), n.userData.spinRing = o, gl(n, t);
  }
  if (i31 === "hydra_segment") {
    let a = new q(new Sn(22, 1), Dt("#0a2432", { emissive: "#4df2d0", emissiveIntensity: 0.55 })), o = new q(new At(30, 0), Ke("#9cf6ff", 1.6,
 0.55));
    return o.scale.set(1, 0.35, 1), n.add(a, o), n.userData.tumble = o, gl(n, t);
  }
  if (i31 === "echo_clone") {
    let a = new at({ color: new ce("#ff3d9a").multiplyScalar(1.7), transparent: true, opacity: 0.55, wireframe: true, blending: it, depthWrite: false,
 toneMapped: false }), o = new q(new li(26, 0), a), l = new q(new ot(9, 12, 10), Ke("#ff7ac0", 2.2)), c = new q(new gt(34, 1.4, 8, 24), Ke("#ff3d9a",
 1.9));
    return c.rotation.x = Math.PI * 0.5, n.add(o, l, c), n.userData.tumble = o, n.userData.spinRing = c, gl(n, t);
  }
  if (i31 === "vector" || i31 === "mini_shard") {
    let a = i31 === "mini_shard" ? 0.65 : 1, o = new q(dn([[17 * a, 0], [-12 * a, -13 * a], [-7 * a, 0], [-12 * a, 13 * a]], 3.2 * a, 0.7 * a),
 s), l = new q(new At(4.8 * a, 0), r);
    l.position.set(2 * a, 2.5 * a, 0), n.add(o, l);
  } else if (i31 === "turret") {
    let a = new q(new At(18, 0), s);
    a.scale.set(1, 1.3, 1);
    let o = new q(new gt(21, 1.8, 8, 24), r);
    o.rotation.x = Math.PI * 0.5;
    let l = new q(new ot(6.5, 12, 10), r);
    l.position.y = 4, n.add(a, o, l), n.userData.spinRing = o;
  } else if (i31 === "sentinel") {
    let a = new q(new Xt(17, 20, 9, 8), s), o = new q(new ot(7, 12, 10), r);
    o.position.y = 4;
    let l = new Xt(28, 28, 16, 18, 1, true, -0.95, 1.9);
    l.rotateY(Math.PI * 0.5);
    let c = new at({ color: new ce("#7ceeff").multiplyScalar(1.9), transparent: true, opacity: 0.58, side: bt, blending: it, depthWrite: false,
 toneMapped: false }), h = new q(l, c);
    h.position.y = 3, n.add(a, o, h);
  } else if (i31 === "splitter") {
    let a = new q(new Sn(18, 0), s), o = new Ln(new Ii(a.geometry), new Mn({ color: new ce(e) })), l = new q(new At(8, 0), r);
    n.add(a, o, l), n.userData.tumble = a;
  } else {
    let a = new q(dn([[22, 0], [0, -15], [-18, 0], [0, 15]], 3.6, 0.8), s), o = new q(new vt(22, 1.5, 1.8), r);
    o.position.set(2, 2.2, -7), o.rotation.y = 0.32;
    let l = new q(new vt(22, 1.5, 1.8), r);
    l.position.set(2, 2.2, 7), l.rotation.y = -0.32;
    let c = new q(new ot(5, 10, 8), r);
    c.position.y = 3, n.add(a, o, l, c);
  }
  return gl(n, t);
}
var Oy = { volatile: "#ff8a3d", swift: "#7cfbff", armored: "#c9d6ff", barrage: "#ff4d8d" };
function gl(i31, e) {
  if (e.elite) {
    let t = new q(new gt(30, 2.2, 8, 30), Ke("#ffc845", 2.4));
    t.rotation.x = Math.PI * 0.5, t.position.y = 10;
    let n = new q(new gt(24, 1.1, 6, 24), Ke(Oy[e.affix] || "#ffffff", 2));
    n.rotation.x = Math.PI * 0.5, n.position.y = 4, i31.add(t, n), i31.userData.eliteHalo = t;
  }
  return i31;
}
function vf(i31 = 1, e = "#ffb838", t = null) {
  let n = new We(), s = Dt("#120a24", { metalness: 0.9, roughness: 0.16 }), r = Dt("#d0e2ff", { metalness: 0.88, roughness: 0.15 }), a = Ke(e,
 2.2), o = Ke("#ffffff", 2.6), l = new q(new li(36, 0), s);
  l.scale.set(1, 0.72, 1);
  let c = new Ln(new Ii(l.geometry), new Mn({ color: new ce(e) }));
  l.add(c);
  let h = new q(new ot(17, 20, 16), a), u = new q(new At(10, 0), o), f = new q(new gt(54, 2.6, 10, 40), a);
  f.rotation.x = Math.PI * 0.5;
  let d = new q(new gt(45, 1.9, 10, 36), o);
  d.rotation.x = Math.PI * 0.34;
  let g = new We(), y = 5 + i31;
  for (let m = 0; m < y; m++) {
    let p = m / y * Math.PI * 2, b = new We(), M = new q(new vt(10, 22, 16), m % 2 === 0 ? r : s), x = new q(new vt(11, 4, 17), a);
    b.add(M, x), b.position.set(Math.cos(p) * 62, 0, Math.sin(p) * 62), b.rotation.y = -p, g.add(b);
  }
  if (n.add(l, h, u, f, d, g), t) {
    let m = new Dn(new _n({ map: t, color: new ce(e).multiplyScalar(1.9), blending: it, transparent: true, opacity: 0.36, depthWrite: false,
 toneMapped: false }));
    m.scale.set(110, 110, 1), n.add(m);
  }
  return n.userData = { citadel: l, heart: h, innerHeart: u, outerRing: f, tiltedRing: d, monolithGroup: g }, n;
}
function _f(i31, e) {
  let t = zr[i31][2], n = new We(), s = new We();
  n.add(s);
  let r = Dt(i31 === 1 ? "#137252" : "#677da8", { emissive: t, emissiveIntensity: 0.17 }), a = Ke(t, 1.8), o = jc(i31);
  s.add(new q(dn(o, i31 === 2 ? 7 : 3, 0.65), r));
  let l = new q(dn(o, 0.5, 0.2), a);
  l.scale.set(1.07, 1, 1.08), s.add(l);
  let c = [];
  for (let u of [-1, 1]) {
    let f = new q(i31 === 1 ? new ot(3.3, 10, 8) : new At(3.5), a);
    f.position.set(-7, 2, u * (i31 === 3 ? 4 : 9)), f.scale.x = i31 === 2 ? 3.3 : 1.75, s.add(f);
    let d = Gr(t, e, 0.9);
    if (d.position.set(-14, 0, u * 5), s.add(d), c.push(d), i31 === 2 || i31 === 7) for (let g = 0; g < 3; g++) {
      let y = new q(new vt(9, 3, 2), Dt("#111932"));
      y.position.set(g * 6 - 13, 4, u * 11), s.add(y);
    }
  }
  let h = new q(new ot(4, 12, 9), Dt("#dae8ff", { emissive: t, emissiveIntensity: 0.95 }));
  return h.position.set(4, 3, 0), h.scale.x = 2.5, s.add(h), n.userData = { bankGroup: s, thrusters: c, living: i31 === 1 }, n;
}
var bf = 2 * Math.PI, $t = new pt(), Mf = new tt();
function Ot(i31, e, t, n = 0, s = 0, r = 0) {
  let a = new q(e, t);
  return a.position.set(n, s, r), i31.add(a), a;
}
function pi(i31, e, t, n, s = -Math.PI / 2) {
  let r = Ot(i31, new gt(e, t, 6, 64), n);
  return r.rotation.x = s, r;
}
function xl(i31, e, t, n) {
  let s = new Dn(new _n({ map: e, color: t, blending: it, depthWrite: false, opacity: 0.75 }));
  return s.scale.set(n, n, 1), i31.add(s), s;
}
function Sf(i31, e) {
  let t = new ut({ transparent: true, depthWrite: false, side: bt, uniforms: { clock: { value: 0 }, hue: { value: new ce(e) }, hole: { value: i31 } },
 vertexShader: `
      varying vec2 v;
      void main() {
        v = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`, fragmentShader: `
      uniform float clock;
      uniform vec3 hue;
      uniform bool hole;
      varying vec2 v;
      void main(){
        float r = length(v);
        if(r > 1.) discard;
        float l = log(r+.024);
        float f = atan(v.y,v.x) + clock*1.7 + l*2.8;
        float arms = .5+.5*cos(5.*f + sin(8.*l+clock*2.));
        float streaks = .5+.5*cos(109.*l+9.*clock+sin(f*7.)*1.4);
        float inner = hole ? .32 : .44;
        float edge = exp(-abs(r-inner)*46.);
        float disk = exp(-abs(r-inner)*5.) * (.22+arms*arms*1.5) * (.5+streaks*.85);
        vec3 rgb = hue*disk*1.1 + mix(hue,vec3(1.),.64)*edge*1.85;
        if (r<inner) {
          if(hole) rgb = rgb * smoothstep(inner-.018,inner,r);
          else rgb += vec3(.23,.04,.54)*(.4+streaks) + hue*pow(1.-r/inner,5.)*2.;
        }
        gl_FragColor=vec4(rgb,1.-smoothstep(.52,1.,r));
      }` }), n = new We(), s = Ot(n, new Un(2, 2), t);
  if (s.rotation.x = -Math.PI / 2, n.userData.clock = t.uniforms.clock, i31) pi(n, 0.345, 9e-3, Ke("#fff0a4", 2.4), -0.9), pi(n, 0.465, 6e-3,
 Ke("#ff7628", 1.5), -0.45), Ot(n, new ot(0.29, 32, 20), new at({ color: 65540 }));
  else for (let r = 0; r < 4; r++) {
    let a = pi(n, 0.48 - 0.083 * r, 9e-3, Ke(e, 1.35, 0.8));
    a.position.y = 0.13 - r * 0.058;
  }
  return n;
}
function By() {
  let i31 = new ut({ uniforms: { clock: { value: 0 }, planet: { value: false }, charge: { value: 0 } }, vertexShader: `
      varying vec3 pos, n;
      void main(){
        pos = position;
        n = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`, fragmentShader: `
      varying vec3 pos, n;
      uniform bool planet;
      uniform float clock, charge;
      float noise(vec3 p){
        return sin(p.x+sin(p.y*1.3))*cos(p.y+p.z*.37)*sin(p.z+cos(p.x));
      }
      void main(){
        vec3 v=normalize(pos);
        vec3 normal=normalize(n);
        float rim=pow(1.-max(dot(normal,vec3(0.,0.,1.)),0.),3.);
        float ground=noise(v*4.)+.5*noise(v*10.)+.24*noise(v*24.)+.13*noise(v*51.);
        vec3 col;
        if(planet) {
          float sunlight=clamp(dot(normal,normalize(vec3(-.65,.75,.3))),0.,1.);
          vec3 rock=mix(vec3(.022,.037,.18),vec3(.04,.42,.6),smoothstep(-.12,.09,ground));
          rock+=vec3(.47,.69,.78)*smoothstep(.33,.72,ground);
          float cracks=abs(noise(v*5. + .25*ground)+.16*ground);
          float lava=1.-smoothstep(.004,.012+.088*charge,cracks);
          col=rock*(sunlight+.15) + vec3(.27,.75,1.)*rim + vec3(2.8,.48,.04)*lava*(.14+1.8*charge);
          col+=vec3(1.1,.34,.04)*pow(charge,8.);
        } else {
          float jets=noise(9.*v+clock*.9)+.5*noise(20.*v-clock)+ground*.5;
          col=mix(vec3(1.4,.045,.006),vec3(2.5,1.15,.13),clamp(.32+.57*jets+charge*.55,0.,1.));
          col+=vec3(1.5,.98,.23)*rim+pow(charge,4.)*vec3(1.1,1.1,.85);
        }
        gl_FragColor=vec4(col,1.);
      }` });
  return new q(new ot(1, 48, 32), i31);
}
function ky(i31) {
  let e = new We();
  Ot(e, new ot(30, 24, 16), Ke("#d5faff", 2)), xl(e, i31, "#489aff", 240);
  for (let t = 0; t < 10; t++) {
    let n = bf * t / 10, s = pi(e, 42, 0.85, Ke("#69b6ff", 1.55, 0.7), n);
    s.scale.x = 1.55, s.position.set(0, 34 * Math.cos(n), 34 * Math.sin(n));
  }
  return e;
}
function zy(i31, e) {
  let t = new We(), n = i31 ? "#b552ff" : "#ff215c", s = Dt("#200e30", { emissive: n, emissiveIntensity: 0.058 }), r = Ke(n, 1.65), a = Dt(i31 ? "#c1b4ec" : "#6f1a43",
 { metalness: 0.6 }), o = new We();
  o.rotation.x = -0.95, t.add(o), Ot(o, new ot(77, 32, 24), s).scale.z = 0.49;
  let l = Ot(o, new ot(41, 32, 24), Ke(i31 ? "#cd82ff" : "#ff9059", 1.25), 0, 0, 24);
  l.scale.z = 0.53, Ot(o, new ot(1, 16, 12), new at({ color: 196876 }), 0, 0, 44).scale.set(i31 ? 30 : 10, 34, 6), Ot(o, new ot(4, 10, 8), Ke("#ffffff",
 2), -14, 13, 48), pi(o, 43, 2, r, 0).position.z = 32, pi(o, 72, 1.6, r, 0).position.z = 19;
  let c = new We();
  o.add(c);
  let h = new Nn(i31 ? 10 : 7, i31 ? 39 : 55, 4);
  for (let d = 0; d < (i31 ? 24 : 12); d++) {
    let g = bf * d / (i31 ? 24 : 12), y = i31 ? 53 : 80, m = Ot(c, h, d % 3 === 0 ? r : a, Math.cos(g) * y, Math.sin(g) * y, i31 ? 38 : 18);
    m.rotation.z = g + (i31 ? Math.PI / 2 : -Math.PI / 2) + 0.17;
  }
  if (i31) for (let d = 0; d < 3; d++) {
    let g = pi(c, 102 + d * 11, 2, r, 0.72);
    g.rotation.y = d * 1.9;
  }
  let u = new Zt(new At(1), s, 112), f = new Zt(new ot(1, 6, 4), r, 112);
  return u.frustumCulled = f.frustumCulled = false, t.add(u, f), xl(t, e, n, 340).material.opacity = 0.46, t.userData = { limbs: u, lights: f,
 crown: c, phase: i31, iris: l }, t;
}
function Gy(i31, e) {
  let { limbs: t, lights: n, crown: s, phase: r, iris: a } = i31.userData;
  s.rotation.z = e.t * (r ? 0.75 : -0.43), a.scale.y = 0.82 + 0.18 * Math.sin(2.6 * e.t);
  let o = e.attack?.left > 0;
  a.material.color.set(o ? "#ffefce" : e.color).multiplyScalar(o ? 1.35 : 1.05);
  let l = new R(), c = new R(), h = new R();
  for (let u = 0; u < 8; u++) {
    let f = Math.PI + e.angle + (u - 3.5) * (r ? 0.77 : 0.55);
    l.set(Math.cos(f) * 56, 0, Math.sin(f) * 56);
    for (let d = 0; d < 14; d++) {
      f += Math.sin(e.t * 3.1 + u * 5 - d * 0.5) * 0.22;
      let g = (r ? 10 : 16) * (1 - d * 0.025);
      c.set(l.x + g * Math.cos(f), Math.sin(d * 0.48 + u + e.t * 3) * 16, l.z + g * Math.sin(f)), h.lerpVectors(l, c, 0.5), Mf.lookAt(c, l, pt.DEFAULT_UP),
 $t.position.copy(h), $t.quaternion.setFromRotationMatrix(Mf);
      let y = (14 - d) * 1.25;
      $t.scale.set(y, y, l.distanceTo(c) * 0.95), $t.updateMatrix(), t.setMatrixAt(u * 14 + d, $t.matrix), $t.position.copy(c), $t.scale.setScalar(y * 0.27),
 $t.updateMatrix(), n.setMatrixAt(u * 14 + d, $t.matrix), l.copy(c);
    }
  }
  t.instanceMatrix.needsUpdate = n.instanceMatrix.needsUpdate = true;
}
function Tf(i31, e) {
  let t = new We(), n = i31 < 0, s = n ? "#ffab39" : "#be79ff", r = Dt(n ? "#ad6944" : "#6354a4", { roughness: 0.38, metalness: 0.65 }), a = Dt("#18203a"),
 o = Ke(s, 1.95), l = dn(n ? [[111, 21], [75, 53], [0, 86], [-79, 72], [-112, 33], [6, 14]] : [[120, 14], [42, 60], [-86, 114], [-48, 49], [-92,
 13], [51, 18]], 22, 3), c = new vt(69, 9, 9);
  for (let u of [-1, 1]) {
    let f = Ot(t, l, r);
    f.scale.z = u, Ot(t, l, a, 2, 10, 0).scale.set(0.85, 0.72, 0.82 * u), Ot(t, c, o, 50, 12, u * 24);
    for (let y = 0; y < 4; y++) {
      let m = Ot(t, c, o, -25 - y * 11, 21, u * (45 + y * 2));
      m.scale.set(0.22, 0.25, 0.5), m.rotation.y = u * 0.9;
    }
    let g = Ot(t, new Xt(10, 16, 60, 8), a, -69, 7, u * 38);
    g.rotation.z = Math.PI / 2, Ot(t, new ot(12, 12, 8), o, -97, 7, u * 38);
  }
  Ot(t, new Sn(49, 0), r).scale.set(1.57, 0.8, 1), pi(t, 38, 3, o).position.y = 32;
  let h = Ot(t, new At(24), o, 0, 34, 0);
  return xl(t, e, s, 212), t.userData.core = h, t;
}
var yl = class {
  constructor(e, t) {
    this.group = new We(), this.pool = /* @__PURE__ */ new Map(), this.glow = t, e.add(this.group);
  }
  show(e, t, n, s, r = 1) {
    let a = this.pool.get(e);
    return a || (a = t(), this.pool.set(e, a), this.group.add(a)), a.visible = true, a.position.set(n.x, s, n.y), a.scale.setScalar(r), a;
  }
  update(e) {
    if (this.group.visible = !!e, !e) return;
    for (let s of this.pool.values()) s.visible = false;
    let t = e.t, n = Math.min(1, t * 3, (e.duration - t) * 3);
    for (let [s, r] of e.ports.entries()) {
      let a = this.show("gate" + s, () => Sf(false, s ? "#a873ff" : "#30ffda"), r, 4, 117 * n);
      a.userData.clock.value = t * (s ? -1 : 1);
    }
    if (e.hunter && !e.horrors) {
      let s = this.show(e.kind, () => zy(e.kind === "maw", this.glow), e, -12, n);
      Gy(s, e);
    } else if (e.kind === "hole") {
      let s = this.show("hole", () => Sf(true, "#ff5c1e"), e, 3, 163 * n);
      s.userData.clock.value = t;
    } else if (e.kind === "pulsar") {
      let s = this.show("pulsar", () => ky(this.glow), e, 9, n);
      s.rotation.y = -e.angle, s.rotation.x = t * 3;
    } else if (e.kind === "planet" || e.kind === "nova") {
      let s = e.kind === "planet", r = Math.min(1, t / 3.4), a = s ? 82 : 47 + Math.sin(r * Math.PI) * 29, o = this.show("flare", () => xl(this.group,
 this.glow, e.color, 1), e, 10, 1);
      o.material.color.set(e.color);
      let l = e.burst ? Math.exp(-(t - 3.4) * 4) : r ** 4;
      if (o.scale.setScalar((210 + l * 460) * n), o.material.opacity = 0.22 + l * 0.6, e.burst) {
        let c = this.show("shrapnel", () => {
          let u = new Zt(new li(1), new Kt({ color: "#ffac57", emissive: "#ff4911", flatShading: true }), 76);
          return u.frustumCulled = false, u;
        }, e, 0), h = t - 3.4;
        c.material.emissiveIntensity = 2.2 * Math.exp(-h * 2.1);
        for (let u = 0; u < c.count; u++) {
          let f = 2.39996 * u, d = 39 + (95 + 120 * (1 + Math.sin(u * 51))) * h, g = Math.cos(f * 27) * (32 + h * 62) + h * 47 - h * h * 52;
          $t.position.set(Math.cos(f) * d, g, Math.sin(f) * d), $t.rotation.set(f + h * u * 0.31, h * 4.6, u + h * 1.52);
          let y = (3 + u % 11) * (s ? 1.55 : 0.5) * n * Math.exp(-0.52 * h);
          $t.scale.set(y, y * 0.72, y * 1.4), $t.updateMatrix(), c.setMatrixAt(u, $t.matrix);
        }
        c.instanceMatrix.needsUpdate = true;
      } else {
        let c = this.show("star", By, e, -17, n * a);
        c.rotation.y = t * 0.43, c.rotation.z = 0.28;
        let h = c.material.uniforms;
        h.planet.value = s, h.charge.value = r, h.clock.value = t;
      }
    }
  }
};
var vl = 2 * Math.PI, sn = "#48ffe3";
function pn(i31, e, t, n, s, r = false) {
  i31.beginPath(), i31.arc(e, t, n, 0, vl), r ? (i31.fillStyle = s, i31.fill()) : (i31.strokeStyle = s, i31.stroke());
}
function Rt(i31, e, t, n, s, r = 2) {
  i31.beginPath();
  for (let a = 0; a <= 72; a++) {
    let o = vl * a / 72, l = n(e.x + Math.cos(o) * t, e.y + Math.sin(o) * t);
    a === 0 ? i31.moveTo(l.x, l.y) : i31.lineTo(l.x, l.y);
  }
  i31.lineWidth = r, i31.strokeStyle = s, i31.stroke();
}
function Gi(i31, e, t, n, s, r, a) {
  let o = Math.atan2(t.y - e.y, t.x - e.x), l = -Math.sin(o) * r, c = Math.cos(o) * r;
  i31.save(), i31.beginPath();
  for (let [h, u] of [[e, 1], [t, 1], [t, -1], [e, -1]]) {
    let f = n(h.x + l * u, h.y + c * u);
    i31.lineTo(f.x, f.y);
  }
  if (i31.closePath(), i31.fillStyle = s + (a ? "66" : "30"), i31.fill(), i31.strokeStyle = s, i31.lineWidth = a ? 1 : 2, a || i31.setLineDash([7,
 5]), i31.stroke(), a) {
    let h = n(e.x, e.y), u = n(t.x, t.y);
    i31.strokeStyle = "#ffffff", i31.lineWidth = 3, i31.shadowBlur = 12, i31.shadowColor = s, i31.beginPath(), i31.moveTo(h.x, h.y), i31.lineTo(u.x,
 u.y), i31.stroke();
  }
  i31.restore();
}
function Vr(i31, e, t, n, s, r) {
  let a = Math.max(42, Math.min(t - 42, e.x)), o = Math.max(n < 470 ? 127 : t <= 740 ? 185 : 153, Math.min(n - 80, e.y));
  if (a === e.x && o === e.y) return;
  i31.save(), i31.translate(a, o), i31.fillStyle = "#041125f2", i31.beginPath(), i31.roundRect(-27, -10, 54, 20, 5), i31.fill(), i31.font = "bold 11px system-ui",
 i31.textAlign = "center", i31.fillStyle = s, i31.fillText(r, 0, 4);
  let l = Math.atan2(e.y - o, e.x - a);
  i31.rotate(l), i31.translate(14 + 17 * Math.abs(Math.cos(l)), 0), i31.beginPath(), i31.moveTo(7, 0), i31.lineTo(0, 5), i31.lineTo(0, -5), i31.fill(),
 i31.restore();
}
function Ef(i31, e, t, n, s) {
  if (e.phase !== "combat") return;
  Wy(i31, e, t, n, s), i31.save();
  for (let a of e.enemies) {
    if (a.type !== "colossus") continue;
    a.lance && Gi(i31, a, a.lance, t, a.color, 22, a.lance.fired);
    let o = t(a.x, a.y - 118);
    i31.fillStyle = "#030b1e", i31.fillRect(o.x - 43, o.y - 1, 86, 7), i31.fillStyle = a.color, i31.fillRect(o.x - 42, o.y, 84 * Math.max(0,
 a.hp / a.maxHp), 5);
  }
  let r = e.cosmos;
  if (r) {
    let { t: a, color: o } = r, l = t(r.x, r.y), c = t(e.player.x, e.player.y);
    if (r.kind === "hole") i31.setLineDash([6, 5]), Rt(i31, r, 55, t, "#ffbc60"), Rt(i31, r, 55 + 160 * (1 - a % 1), t, "#ffa85877", 1);
    else if (r.kind === "pulsar") {
      let h = 535 * Math.cos(r.angle), u = 535 * Math.sin(r.angle);
      for (let f of [-1, 1]) Gi(i31, { x: r.x + f * h * 0.064, y: r.y + f * u * 0.064 }, { x: r.x + f * h, y: r.y + f * u }, t, o, 16, a >= 1.5);
    } else if (r.kind === "rewind") {
      let h = e.player;
      i31.setLineDash([5, 8]);
      for (let u = 0; u < 4; u++) {
        let f = (u / 4 + a * 0.55) % 1;
        Rt(i31, h, 26 + 380 * (1 - f), t, sn + "99", 1.5);
      }
      for (let u of e.enemyBullets) {
        let f = t(u.x, u.y), d = t(u.x - u.vx * 0.26, u.y - u.vy * 0.26);
        i31.beginPath(), i31.moveTo(f.x, f.y), i31.lineTo(d.x, d.y), i31.stroke();
      }
    } else if (r.kind === "planet" || r.kind === "nova") if (r.saved) Rt(i31, r, 105, t, sn, 3);
    else if (r.burst) {
      let h = r.kind === "planet" ? sn : o;
      Rt(i31, r, r.radius, t, h + "45", 22), Rt(i31, r, r.radius, t, h, 5), Rt(i31, r, r.radius, t, "white", 1.6);
    } else i31.setLineDash([7, 5]), Rt(i31, r, 96 + 72 * (1 - a / 3.4), t, o, 2);
    else r.hunter && !r.horrors && (r.attack && r.attack.left > 0 && (r.kind === "hunger" ? Gi(i31, r, r.attack, t, o, 85, false) : (Rt(i31,
 r.attack, 94, t, o, 3), Rt(i31, r.attack, 94 * r.attack.left / 1.2, t, "#ffffff", 2))), Vr(i31, l, n, s, o, "FLEE"));
    if (r.hunter && r.ports[0]) {
      let h = t(r.ports[0].x, r.ports[0].y);
      Vr(i31, h, n, s, sn, "EXIT");
      let u = Math.atan2(h.y - c.y, h.x - c.x);
      i31.save(), i31.translate(c.x, c.y), i31.rotate(u), i31.beginPath(), i31.moveTo(52, 0), i31.lineTo(39, -8), i31.lineTo(39, 8), i31.closePath(),
 i31.fillStyle = sn, i31.fill(), i31.restore();
    }
    if (i31.setLineDash([]), (r.hunter || r.kind === "hole" || r.kind === "planet" || r.kind === "nova") && (r.horrors || Math.hypot(e.player.x - r.x,
 e.player.y - r.y) < 115)) {
      let h = e.player.aimAngle, u = t(e.player.x + Math.cos(h) * 30, e.player.y + Math.sin(h) * 30);
      i31.translate(c.x, c.y), i31.rotate(Math.atan2(u.y - c.y, u.x - c.x)), i31.lineWidth = 2, pn(i31, 0, 0, 18, sn), i31.beginPath(), i31.moveTo(15,
 0), i31.lineTo(-10, -9), i31.lineTo(-6, 0), i31.lineTo(-10, 9), i31.closePath(), i31.fillStyle = "#022641", i31.strokeStyle = "#b8ffff", i31.fill(),
 i31.stroke();
    }
  }
  i31.restore();
}
function nh(i31, e, t, n, s, r) {
  i31.save(), i31.translate(e.x, e.y);
  let a = i31.createRadialGradient(0, 0, 0, 0, 0, t * 1.7);
  a.addColorStop(0, "#fff"), a.addColorStop(0.38, n), a.addColorStop(0.65, n + "50"), a.addColorStop(1, n + "00"), pn(i31, 0, 0, t * 1.7, a,
 true), i31.rotate(s * 0.23);
  for (let o = 0; o < 28; o++) i31.rotate(vl / 28), i31.fillStyle = o % 2 ? n : "#ffffff", i31.beginPath(), i31.moveTo(t * 0.66, 0), i31.lineTo(t * (0.88 + 0.22 * Math.sin(s * 3 + o)),
 t * 0.1), i31.lineTo(t * 0.69, t * 0.18), i31.fill();
  i31.rotate(-s * 0.23), pn(i31, 0, 0, t * 0.67, "#0a0620", true), i31.scale(1, r ? 0.07 : 0.67), pn(i31, 0, 0, t * 0.57, n, true), pn(i31, Math.cos(s) * t * 0.12,
 0, t * 0.37, "#110621", true), pn(i31, -t * 0.13, -t * 0.14, t * 0.1, "#fff", true), i31.restore();
}
function Vy(i31, e, t, n, s, r) {
  let a = t(e.x, e.y), o = e.color;
  if (e.kind === "devourer") {
    i31.beginPath();
    for (let l = -1400; l <= 1400; l += 24) {
      let c = t(e.x + Math.sin(l * 0.22 + e.t * 5) * 18, l);
      i31.lineTo(c.x, c.y);
    }
    i31.lineTo(-60, r + 60), i31.lineTo(-60, -60), i31.closePath(), i31.fillStyle = "#040213d9", i31.fill(), i31.lineWidth = 3, i31.strokeStyle = o,
 i31.stroke();
    for (let l = -4; l <= 4; l++) nh(i31, t(e.x - 67, 162 * l), n * 64, o, e.t + l, false);
    return;
  }
  if (e.body) for (let l = e.body.length - 1; l >= 0; l--) {
    let c = e.body[l], h = t(c.x, c.y), u = (38 + Math.cos(l + e.t * 5) * 5) * n;
    pn(i31, h.x, h.y, u, "#200b28", true), pn(i31, h.x, h.y, u, o), pn(i31, h.x, h.y, u * 0.66, l % 3 === 0 ? o : "#814441", true), pn(i31, h.x,
 h.y, u * 0.45, "#170d2b", true);
  }
  if (e.kind === "silence" || e.radius) {
    let l = e.radius || 235;
    if (Rt(i31, e, l, t, o + "44", 16), Rt(i31, e, l, t, o), e.kind === "silence") for (let c = 0; c < 4; c++) Rt(i31, e, (1 - (e.t * 0.4 + c / 4) % 1) * l,
 t, o + "80", 1);
  }
  nh(i31, a, (e.kind === "sun" ? 101 : 68) * n, o, e.t, e.frozen || e.open === false), e.body || Vr(i31, a, s, r, o, e.frozen ? "HELD" : "FLEE");
}
function Hy(i31, e, t, n, s, r) {
  let a = t(e.moon.x, e.moon.y), o = n * 52;
  i31.save();
  let l = i31.createRadialGradient(a.x - o * 0.5, a.y - o * 0.6, 0, a.x, a.y, o);
  l.addColorStop(0, e.meltdown ? "#ffe7ac" : "#d1dcff"), l.addColorStop(0.6, e.meltdown ? "#dc5339" : "#5a5781"), l.addColorStop(1, "#141839"),
 pn(i31, a.x, a.y, o, l, true);
  for (let c = 0; c < 8; c++) pn(i31, a.x + o * 0.56 * Math.cos(c), a.y + o * 0.4 * Math.sin(2 * c), o * (0.05 + c * 0.013), "#11112866", true);
  e.beam?.life > 0 && Gi(i31, e.moon, e.beam, t, e.beam.color, 11, true), e.ally && Rt(i31, e.ally, 102, t, sn), e.meltdown && !e.departed && (Rt(i31,
 e.exit, 65, t, sn, 5), Vr(i31, t(e.exit.x, e.exit.y), s, r, sn, "EXIT"), Rt(i31, e.moon, 52 + 35 * (e.t % 1), t, "#ff9a58", 4)), i31.globalAlpha = 0.62;
  for (let c of e.fighters) {
    if (c.hp <= 0) continue;
    let h = t(c.x, c.y);
    if (h.x < 0 || h.y < 0 || h.x > s || h.y > r) continue;
    let u = Math.cos(c.angle) * 4, f = Math.sin(c.angle) * 4;
    if (i31.fillStyle = c.color, i31.beginPath(), i31.moveTo(h.x + u, h.y + f), i31.lineTo(h.x - u - f * 0.5, h.y - f + u * 0.5), i31.lineTo(h.x - u + f * 0.5,
 h.y - f - u * 0.5), i31.fill(), c.ray?.life > 0) {
      let d = t(c.ray.x, c.ray.y);
      i31.strokeStyle = c.color + "aa", i31.lineWidth = 1, i31.beginPath(), i31.moveTo(h.x, h.y), i31.lineTo(d.x, d.y), i31.stroke();
    }
  }
  i31.restore();
}
function Wy(i31, e, t, n, s) {
  let r = e.player, a = Math.max(0.27, Math.abs(t(r.x + 100, r.y).x - t(r.x, r.y).x) / 100);
  i31.save(), e.war && Hy(i31, e.war, t, a, n, s);
  for (let o of e.rocks) {
    let l = t(o.x, o.y);
    i31.beginPath();
    for (let c = 0; c < 9; c++) {
      let h = c * vl / 9 + o.x + e.time * 0.3, u = a * (18 + 6 * Math.cos(c * 4));
      i31.lineTo(l.x + Math.cos(h) * u, l.y + Math.sin(h) * u);
    }
    i31.closePath(), i31.fillStyle = "#635269", i31.fill(), i31.strokeStyle = "#e79a67", i31.stroke();
  }
  for (let o of [e.cache, e.turret]) {
    if (!o) continue;
    let l = t(o.x, o.y), c = o === e.cache, h = c ? "#ffc861" : sn;
    c && Vr(i31, l, n, s, h, "LOOT"), Rt(i31, o, c ? 57 : 36, t, h), i31.save(), i31.translate(l.x, l.y), i31.rotate(e.time), i31.fillStyle = h,
 i31.fillRect(-8, -8, 16, 16), i31.fillStyle = "#152345", i31.fillRect(-5, -5, 10, 10), c || i31.fillRect(-21, -2, 42, 4), i31.restore();
  }
  e.cutter?.life > 0 && Gi(i31, e.cutter, e.cutter.end, t, "#fff07e", 32, true), e.charge && Rt(i31, r, 23 + e.charge * 3, t, "#fff07e88", 2);
  for (let o of [...e.ghosts, ...e.wing]) {
    if (o.hp <= 0) continue;
    let l = t(o.x, o.y), c = e.ghosts.includes(o);
    o.ray?.life > 0 && Gi(i31, o, o.ray, t, "#ff82b7", 3, true), e.ghostAction === 2 && o === e.ghosts[0] && Gi(i31, r, o, t, sn, 4, true), pf(i31,
 o.vessel, l.x, l.y, o.angle || 0, Math.max(0.55, a), c ? "#ff82b7" : sn);
  }
  e.boss?.origin && (nh(i31, t(e.boss.x, e.boss.y), 86 * a, "#ffa4f6", e.time, false), e.boss.mech.mark && Rt(i31, e.boss.mech.mark, 110, t,
 "#ff64c1", 4));
  for (let o of e.cosmos?.horrors || []) Vy(i31, o, t, a, n, s);
  e.cosmos?.kind === "planet" && !e.cosmos.burst && Rt(i31, e.cosmos, 175, t, sn, 2), i31.restore();
}
function Af(i31, e, t, n, s, r, a) {
  let o = (s <= 740 ? 114 : 70) + (a ? 68 : 0), l = r - 60, c = Math.max(16, Math.min(s - 16, e)), h = Math.max(o + 12, Math.min(l - 12, t));
  if (i31.save(), i31.translate(c, h), i31.beginPath(), e !== c || t !== h) i31.rotate(Math.atan2(t - h, e - c)), i31.moveTo(-4, -6), i31.lineTo(4,
 0), i31.lineTo(-4, 6);
  else {
    let u = Math.max(13, n + 5), f = Math.min(10, u * 0.35);
    for (let d = 0; d < 4; d++) i31.moveTo(u - f, -u), i31.lineTo(u, -u), i31.lineTo(u, -u + f), i31.rotate(Math.PI / 2);
  }
  i31.strokeStyle = "#021127", i31.lineWidth = 4, i31.stroke(), i31.strokeStyle = "#84ffff", i31.lineWidth = 2, i31.stroke(), i31.restore();
}
var Ds = { name: "CopyShader", uniforms: { tDiffuse: { value: null }, opacity: { value: 1 } }, vertexShader: `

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
var rn = class {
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
}, Xy = new Li(-1, 1, 1, -1, 0, 1), ih = class extends mt {
  constructor() {
    super(), this.setAttribute("position", new Xe([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new Xe([0, 2, 0, 0, 2, 0], 2));
  }
}, Yy = new ih(), mi = class {
  constructor(e) {
    this._mesh = new q(Yy, e);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(e) {
    e.render(this._mesh, Xy);
  }
  get material() {
    return this._mesh.material;
  }
  set material(e) {
    this._mesh.material = e;
  }
};
var Ls = class extends rn {
  constructor(e, t = "tDiffuse") {
    super(), this.textureID = t, this.uniforms = null, this.material = null, e instanceof ut ? (this.uniforms = e.uniforms, this.material = e) : e && (this.uniforms = Qn.clone(e.uniforms),
 this.material = new ut({ name: e.name !== void 0 ? e.name : "unspecified", defines: Object.assign({}, e.defines), uniforms: this.uniforms, vertexShader: e.vertexShader,
 fragmentShader: e.fragmentShader })), this._fsQuad = new mi(this.material);
  }
  render(e, t, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this._fsQuad.material = this.material, this.renderToScreen ? (e.setRenderTarget(null),
 this._fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
var Hr = class extends rn {
  constructor(e, t) {
    super(), this.scene = e, this.camera = t, this.clear = true, this.needsSwap = false, this.inverse = false;
  }
  render(e, t, n) {
    let s = e.getContext(), r = e.state;
    r.buffers.color.setMask(false), r.buffers.depth.setMask(false), r.buffers.color.setLocked(true), r.buffers.depth.setLocked(true);
    let a, o;
    this.inverse ? (a = 0, o = 1) : (a = 1, o = 0), r.buffers.stencil.setTest(true), r.buffers.stencil.setOp(s.REPLACE, s.REPLACE, s.REPLACE),
 r.buffers.stencil.setFunc(s.ALWAYS, a, 4294967295), r.buffers.stencil.setClear(o), r.buffers.stencil.setLocked(true), e.setRenderTarget(n),
 this.clear && e.clear(), e.render(this.scene, this.camera), e.setRenderTarget(t), this.clear && e.clear(), e.render(this.scene, this.camera),
 r.buffers.color.setLocked(false), r.buffers.depth.setLocked(false), r.buffers.color.setMask(true), r.buffers.depth.setMask(true), r.buffers.stencil.setLocked(false),
 r.buffers.stencil.setFunc(s.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(s.KEEP, s.KEEP, s.KEEP), r.buffers.stencil.setLocked(true);
  }
}, _l = class extends rn {
  constructor() {
    super(), this.needsSwap = false;
  }
  render(e) {
    e.state.buffers.stencil.setLocked(false), e.state.buffers.stencil.setTest(false);
  }
};
var Ml = class {
  constructor(e, t) {
    if (this.renderer = e, this._pixelRatio = e.getPixelRatio(), t === void 0) {
      let n = e.getSize(new j());
      this._width = n.width, this._height = n.height, t = new zt(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: un }),
 t.texture.name = "EffectComposer.rt1";
    } else this._width = t.width, this._height = t.height;
    this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2, this.renderToScreen = true, this.passes = [], this.copyPass = new Ls(Ds), this.copyPass.material.blending = bn,
 this.clock = new wr();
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
    for (let s = 0, r = this.passes.length; s < r; s++) {
      let a = this.passes[s];
      if (a.enabled !== false) {
        if (a.renderToScreen = this.renderToScreen && this.isLastEnabledPass(s), a.render(this.renderer, this.writeBuffer, this.readBuffer, e,
 n), a.needsSwap) {
          if (n) {
            let o = this.renderer.getContext(), l = this.renderer.state.buffers.stencil;
            l.setFunc(o.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e), l.setFunc(o.EQUAL,
 1, 4294967295);
          }
          this.swapBuffers();
        }
        Hr !== void 0 && (a instanceof Hr ? n = true : a instanceof _l && (n = false));
      }
    }
    this.renderer.setRenderTarget(t);
  }
  reset(e) {
    if (e === void 0) {
      let t = this.renderer.getSize(new j());
      this._pixelRatio = this.renderer.getPixelRatio(), this._width = t.width, this._height = t.height, e = this.renderTarget1.clone(), e.setSize(this._width * this._pixelRatio,
 this._height * this._pixelRatio);
    }
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2;
  }
  setSize(e, t) {
    this._width = e, this._height = t;
    let n = this._width * this._pixelRatio, s = this._height * this._pixelRatio;
    this.renderTarget1.setSize(n, s), this.renderTarget2.setSize(n, s);
    for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(n, s);
  }
  setPixelRatio(e) {
    this._pixelRatio = e, this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
  }
};
var Sl = class extends rn {
  constructor(e, t, n = null, s = null, r = null) {
    super(), this.scene = e, this.camera = t, this.overrideMaterial = n, this.clearColor = s, this.clearAlpha = r, this.clear = true, this.clearDepth = false,
 this.needsSwap = false, this._oldClearColor = new ce();
  }
  render(e, t, n) {
    let s = e.autoClear;
    e.autoClear = false;
    let r, a;
    this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (e.getClearColor(this._oldClearColor),
 e.setClearColor(this.clearColor, e.getClearAlpha())), this.clearAlpha !== null && (r = e.getClearAlpha(), e.setClearAlpha(this.clearAlpha)),
 this.clearDepth == true && e.clearDepth(), e.setRenderTarget(this.renderToScreen ? null : n), this.clear === true && e.clear(e.autoClearColor,
 e.autoClearDepth, e.autoClearStencil), e.render(this.scene, this.camera), this.clearColor !== null && e.setClearColor(this._oldClearColor),
 this.clearAlpha !== null && e.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), e.autoClear = s;
  }
};
var Cf = { name: "LuminosityHighPassShader", uniforms: { tDiffuse: { value: null }, luminosityThreshold: { value: 1 }, smoothWidth: { value: 1 },
 defaultColor: { value: new ce(0) }, defaultOpacity: { value: 0 } }, vertexShader: `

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
var Ns = class i30 extends rn {
  constructor(e, t = 1, n, s) {
    super(), this.strength = t, this.radius = n, this.threshold = s, this.resolution = e !== void 0 ? new j(e.x, e.y) : new j(256, 256), this.clearColor = new ce(0,
 0, 0), this.needsSwap = false, this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new zt(r, a, { type: un }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = false;
    for (let h = 0; h < this.nMips; h++) {
      let u = new zt(r, a, { type: un });
      u.texture.name = "UnrealBloomPass.h" + h, u.texture.generateMipmaps = false, this.renderTargetsHorizontal.push(u);
      let f = new zt(r, a, { type: un });
      f.texture.name = "UnrealBloomPass.v" + h, f.texture.generateMipmaps = false, this.renderTargetsVertical.push(f), r = Math.round(r / 2),
 a = Math.round(a / 2);
    }
    let o = Cf;
    this.highPassUniforms = Qn.clone(o.uniforms), this.highPassUniforms.luminosityThreshold.value = s, this.highPassUniforms.smoothWidth.value = 0.01,
 this.materialHighPassFilter = new ut({ uniforms: this.highPassUniforms, vertexShader: o.vertexShader, fragmentShader: o.fragmentShader }), this.separableBlurMaterials = [];
    let l = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    for (let h = 0; h < this.nMips; h++) this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])), this.separableBlurMaterials[h].uniforms.invSize.value = new j(1 / r,
 1 / a), r = Math.round(r / 2), a = Math.round(a / 2);
    this.compositeMaterial = this._getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture,
 this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture,
 this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture,
 this.compositeMaterial.uniforms.bloomStrength.value = t, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    let c = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [new R(1, 1, 1), new R(1, 1, 1), new R(1, 1, 1), new R(1,
 1, 1), new R(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, this.copyUniforms = Qn.clone(Ds.uniforms),
 this.blendMaterial = new ut({ uniforms: this.copyUniforms, vertexShader: Ds.vertexShader, fragmentShader: Ds.fragmentShader, blending: it, depthTest: false,
 depthWrite: false, transparent: true }), this._oldClearColor = new ce(), this._oldClearAlpha = 1, this._basic = new at(), this._fsQuad = new mi(null);
  }
  dispose() {
    for (let e = 0; e < this.renderTargetsHorizontal.length; e++) this.renderTargetsHorizontal[e].dispose();
    for (let e = 0; e < this.renderTargetsVertical.length; e++) this.renderTargetsVertical[e].dispose();
    this.renderTargetBright.dispose();
    for (let e = 0; e < this.separableBlurMaterials.length; e++) this.separableBlurMaterials[e].dispose();
    this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this._basic.dispose(), this._fsQuad.dispose();
  }
  setSize(e, t) {
    let n = Math.round(e / 2), s = Math.round(t / 2);
    this.renderTargetBright.setSize(n, s);
    for (let r = 0; r < this.nMips; r++) this.renderTargetsHorizontal[r].setSize(n, s), this.renderTargetsVertical[r].setSize(n, s), this.separableBlurMaterials[r].uniforms.invSize.value = new j(1 / n,
 1 / s), n = Math.round(n / 2), s = Math.round(s / 2);
  }
  render(e, t, n, s, r) {
    e.getClearColor(this._oldClearColor), this._oldClearAlpha = e.getClearAlpha();
    let a = e.autoClear;
    e.autoClear = false, e.setClearColor(this.clearColor, 0), r && e.state.buffers.stencil.setTest(false), this.renderToScreen && (this._fsQuad.material = this._basic,
 this._basic.map = n.texture, e.setRenderTarget(null), e.clear(), this._fsQuad.render(e)), this.highPassUniforms.tDiffuse.value = n.texture,
 this.highPassUniforms.luminosityThreshold.value = this.threshold, this._fsQuad.material = this.materialHighPassFilter, e.setRenderTarget(this.renderTargetBright),
 e.clear(), this._fsQuad.render(e);
    let o = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++) this._fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = o.texture,
 this.separableBlurMaterials[l].uniforms.direction.value = i30.BlurDirectionX, e.setRenderTarget(this.renderTargetsHorizontal[l]), e.clear(),
 this._fsQuad.render(e), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = i30.BlurDirectionY,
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
    return new ut({ defines: { KERNEL_RADIUS: e }, uniforms: { colorTexture: { value: null }, invSize: { value: new j(0.5, 0.5) }, direction: {
 value: new j(0.5, 0.5) }, gaussianCoefficients: { value: t } }, vertexShader: `varying vec2 vUv;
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
    return new ut({ defines: { NUM_MIPS: e }, uniforms: { blurTexture1: { value: null }, blurTexture2: { value: null }, blurTexture3: { value: null },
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
Ns.BlurDirectionX = new j(1, 0);
Ns.BlurDirectionY = new j(0, 1);
var Wr = { name: "OutputShader", uniforms: { tDiffuse: { value: null }, toneMappingExposure: { value: 1 } }, vertexShader: `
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
var bl = class extends rn {
  constructor() {
    super(), this.uniforms = Qn.clone(Wr.uniforms), this.material = new Tr({ name: Wr.name, uniforms: this.uniforms, vertexShader: Wr.vertexShader,
 fragmentShader: Wr.fragmentShader }), this._fsQuad = new mi(this.material), this._outputColorSpace = null, this._toneMapping = null;
  }
  render(e, t, n) {
    this.uniforms.tDiffuse.value = n.texture, this.uniforms.toneMappingExposure.value = e.toneMappingExposure, (this._outputColorSpace !== e.outputColorSpace || this._toneMapping !== e.toneMapping) && (this._outputColorSpace = e.outputColorSpace,
 this._toneMapping = e.toneMapping, this.material.defines = {}, $e.getTransfer(this._outputColorSpace) === et && (this.material.defines.SRGB_TRANSFER = ""),
 this._toneMapping === yo ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === xo ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === vo ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === Ms ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === Mo ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === So ? this.material.defines.NEUTRAL_TONE_MAPPING = "" : this._toneMapping === _o && (this.material.defines.CUSTOM_TONE_MAPPING = ""),
 this.material.needsUpdate = true), this.renderToScreen === true ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(t),
 this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
var Tl = class extends Ri {
  constructor() {
    super();
    let e = new vt();
    e.deleteAttribute("uv");
    let t = new Kt({ side: Ft }), n = new Kt(), s = new ui(16777215, 900, 28, 2);
    s.position.set(0.418, 16.199, 0.3), this.add(s);
    let r = new q(e, t);
    r.position.set(-0.757, 13.219, 0.717), r.scale.set(31.713, 28.305, 28.591), this.add(r);
    let a = new Zt(e, n, 6), o = new pt();
    o.position.set(-10.906, 2.009, 1.846), o.rotation.set(0, -0.195, 0), o.scale.set(2.328, 7.905, 4.651), o.updateMatrix(), a.setMatrixAt(0,
 o.matrix), o.position.set(-5.607, -0.754, -0.758), o.rotation.set(0, 0.994, 0), o.scale.set(1.97, 1.534, 3.955), o.updateMatrix(), a.setMatrixAt(1,
 o.matrix), o.position.set(6.167, 0.857, 7.803), o.rotation.set(0, 0.561, 0), o.scale.set(3.927, 6.285, 3.687), o.updateMatrix(), a.setMatrixAt(2,
 o.matrix), o.position.set(-2.017, 0.018, 6.124), o.rotation.set(0, 0.333, 0), o.scale.set(2.002, 4.566, 2.064), o.updateMatrix(), a.setMatrixAt(3,
 o.matrix), o.position.set(2.291, -0.756, -2.621), o.rotation.set(0, -0.286, 0), o.scale.set(1.546, 1.552, 1.496), o.updateMatrix(), a.setMatrixAt(4,
 o.matrix), o.position.set(-2.193, -0.369, -5.547), o.rotation.set(0, 0.516, 0), o.scale.set(3.875, 3.487, 2.986), o.updateMatrix(), a.setMatrixAt(5,
 o.matrix), this.add(a);
    let l = new q(e, Us(50));
    l.position.set(-16.116, 14.37, 8.208), l.scale.set(0.1, 2.428, 2.739), this.add(l);
    let c = new q(e, Us(50));
    c.position.set(-16.109, 18.021, -8.207), c.scale.set(0.1, 2.425, 2.751), this.add(c);
    let h = new q(e, Us(17));
    h.position.set(14.904, 12.198, -1.832), h.scale.set(0.15, 4.265, 6.331), this.add(h);
    let u = new q(e, Us(43));
    u.position.set(-0.462, 8.89, 14.52), u.scale.set(4.38, 5.441, 0.088), this.add(u);
    let f = new q(e, Us(20));
    f.position.set(3.235, 11.486, -12.541), f.scale.set(2.5, 2, 0.1), this.add(f);
    let d = new q(e, Us(100));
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
function Us(i31) {
  return new Er({ color: 0, emissive: 16777215, emissiveIntensity: i31 });
}
var YM = Math.PI * 2;
var Rf = { devourer: ["The Devourer", "Fly right. The left edge is being eaten", "#ff516b", 12], watcher: ["The Watcher", "Hold C or Chrono to stare it down",
 "#92ff8b", 12], silence: ["The Silence", "Keep clear of its silent field", "#acb9fc", 12], serpent: ["Infinite Serpent", "Slip between the coils",
 "#ff8c3f", 13], sun: ["False Sun", "Flee before its eye opens", "#ffda75", 12], triad: ["Three impossible things", "Survive the wall, eye and serpent. Take the breach",
 "#ff6485", 14] };
var ZM = 2 * Math.PI;
var qy = Object.freeze({ STANDARD: 0, ELITE: 1, BAZAAR: 2, REPAIR: 3, ANOMALY: 4 }), JM = kr.filter((i31) => i31.id < 24).map((i31) => i31.id);
function sh(i31, e) {
  let t = 0;
  for (let n = 0; n < i31.length; n++) i31[n] === e && t++;
  return t;
}
var jM = Math.PI * 2;
var l1 = Math.PI * 2;
var Zy = "#48ffe3", c1 = { ...Rf, wormhole: ["Twin wormholes", "Fly through a spiral for overdrive", Zy, 4.6], planet: ["Planet fracture", "Use your skill near the planet to save it",
 "#ffbc60", 5.4], hunger: ["The Unwritten", "Invincible! Flee its red charge", "#ff527e", 12], maw: ["The Missing Hour", "Invincible! Dodge its next jump",
 "#de88ff", 13], hole: ["Black hole", "Fight the pull. Lure ships into the core", "#ff965e", 8], pulsar: ["Neutron star", "Slip between the rotating jets",
 "#76caff", 8], nova: ["Supernova", "Outrun the ring or use your skill", "#ff7648", 6], rewind: ["Time runs backwards", "Enemy shots return to their senders",
 "#72ffde", 3.5], duel: ["Colossus crossfire", "Pick a side or fight both fleets", "#ffc861", 6] };
var gi = 880, wf = 25, If = 25;
var nS = Math.PI * 2;
function Pf(i31 = 128) {
  let e = document.createElement("canvas");
  e.width = i31, e.height = i31;
  let t = e.getContext("2d"), n = i31 * 0.5, s = t.createRadialGradient(n, n, 0, n, n, n);
  s.addColorStop(0, "rgba(255, 255, 255, 1.0)"), s.addColorStop(0.18, "rgba(255, 255, 255, 0.85)"), s.addColorStop(0.45, "rgba(180, 235, 255, 0.32)"),
 s.addColorStop(0.75, "rgba(80, 180, 255, 0.08)"), s.addColorStop(1, "rgba(0, 0, 0, 0.0)"), t.fillStyle = s, t.fillRect(0, 0, i31, i31), t.save(),
 t.translate(n, n), t.fillStyle = "rgba(255, 255, 255, 0.55)", t.beginPath(), t.ellipse(0, 0, n * 0.82, n * 0.07, 0, 0, Math.PI * 2), t.fill(),
 t.beginPath(), t.ellipse(0, 0, n * 0.07, n * 0.82, 0, 0, Math.PI * 2), t.fill(), t.restore();
  let r = new ms(e);
  return r.colorSpace = Nt, r;
}
function Df(i31 = "#38f8ff", e = "#ffb838") {
  let t = document.createElement("canvas");
  t.width = 512, t.height = 128;
  let n = t.getContext("2d");
  n.fillStyle = "#070d1d", n.fillRect(0, 0, 512, 128), n.strokeStyle = "#182b4d", n.lineWidth = 2;
  for (let r = 0; r < 512; r += 32) n.beginPath(), n.moveTo(r, 0), n.lineTo(r, 128), n.stroke();
  for (let r = 16; r < 128; r += 32) n.beginPath(), n.moveTo(0, r), n.lineTo(512, r), n.stroke();
  n.fillStyle = i31, n.fillRect(0, 26, 512, 5), n.fillRect(0, 96, 512, 5);
  for (let r = 0; r < 64; r++) {
    let a = r * 47 % 496, o = 38 + r * 29 % 48;
    n.fillStyle = r % 3 === 0 ? e : i31, n.fillRect(a, o, r % 4 === 0 ? 14 : 6, 4);
  }
  let s = new ms(t);
  return s.wrapS = Ai, s.wrapT = Ai, s.repeat.set(14, 1), s.colorSpace = Nt, s;
}
function rh() {
  return new ut({ transparent: true, depthWrite: false, blending: it, side: bt, uniforms: { uTime: { value: 0 }, uPrimary: { value: new ce("#38f8ff") },
 uAccent: { value: new ce("#ffb838") }, uDilation: { value: 0 } }, vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `, fragmentShader: `
      uniform float uTime;
      uniform vec3 uPrimary;
      uniform vec3 uAccent;
      uniform float uDilation;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;

        float angle = atan(p.y, p.x);
        float spin = uTime * (1.15 - uDilation * 0.55);

        // Schwarzschild pitch-black event horizon + razor-sharp relativistic photon ring at r ~ 0.24
        if (r < 0.215) {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.96);
          return;
        }
        float innerCut = smoothstep(0.215, 0.245, r);
        float photonRing = exp(-pow((r - 0.245) * 38.0, 2.0)) * 1.35;

        // Spiral plasma accretion filaments (sub-bloom-threshold deep space richness!)
        float spiralCoord = angle * 3.0 + 7.5 / (r + 0.14) - spin * 2.1;
        float turb = fbm(vec2(r * 7.5 - spin * 0.7, sin(spiralCoord) * 1.8 + cos(angle * 2.0)));
        float spiralBands = 0.45 + 0.55 * sin(spiralCoord + turb * 3.4);

        // Radial disk envelope + Doppler relativistic beaming
        float diskEnv = smoothstep(0.22, 0.30, r) * (1.0 - smoothstep(0.42, 0.94, r));
        float doppler = 0.72 + 0.32 * cos(angle - uTime * 0.35);

        vec3 hotCore = vec3(1.0, 0.95, 0.85);
        vec3 midCol = mix(uAccent, uPrimary, smoothstep(0.26, 0.72, r));
        vec3 chronoTint = vec3(0.42, 0.72, 1.0);
        midCol = mix(midCol, chronoTint, uDilation * 0.55);

        float intensity = (diskEnv * (0.22 + 0.46 * turb * spiralBands) * doppler + photonRing) * innerCut;
        vec3 col = mix(midCol, hotCore, clamp(photonRing * 0.65 + pow(turb, 2.2) * 0.35, 0.0, 1.0));

        float alpha = clamp(intensity * 1.15, 0.0, 0.88) * (1.0 - smoothstep(0.82, 1.0, r));
        gl_FragColor = vec4(col * intensity, alpha);
      }
    ` });
}
function ah() {
  return new ut({ transparent: true, depthWrite: false, blending: it, side: bt, uniforms: { uTime: { value: 0 }, uColor: { value: new ce("#38f8ff") },
 uStrength: { value: 1 }, uHitFlash: { value: 0 } }, vertexShader: `
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `, fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uStrength;
      uniform float uHitFlash;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;

      // Procedural 3D hexagonal lattice pattern
      float hexGrid(vec2 p) {
        p *= 0.24;
        vec2 r = vec2(1.0, 1.7320508);
        vec2 h = r * 0.5;
        vec2 a = mod(p, r) - h;
        vec2 b = mod(p - h, r) - h;
        vec2 g = dot(a, a) < dot(b, b) ? a : b;
        float d = max(abs(g.x), dot(abs(g), normalize(r)));
        return smoothstep(0.41, 0.49, d);
      }

      void main() {
        float fresnel = pow(1.0 - abs(dot(normalize(vNormalW), normalize(vViewDir))), 2.2);
        float hex = hexGrid(vLocalPos.xz + vec2(vLocalPos.y * 0.5, uTime * 3.0));
        float scan = 0.5 + 0.5 * sin(vLocalPos.y * 0.35 - uTime * 6.5);

        float alpha = (fresnel * 0.65 + hex * 0.28 * scan + uHitFlash * 0.65) * uStrength;
        vec3 col = mix(uColor, vec3(1.0), uHitFlash * 0.6 + hex * 0.25);
        gl_FragColor = vec4(col * (1.35 + uHitFlash * 1.4), clamp(alpha, 0.0, 0.92));
      }
    ` });
}
function oh(i31 = "#38f8ff") {
  return new ut({ transparent: true, depthWrite: false, blending: it, side: bt, uniforms: { uTime: { value: 0 }, uColor: { value: new ce(i31) } },
 vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `, fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = atan(p.y, p.x);
        float swirl = sin(a * 5.0 - r * 11.0 + uTime * 6.5) * 0.5 + 0.5;
        float rim = exp(-pow((r - 0.84) * 8.0, 2.0)) * 1.6;
        float core = (1.0 - r) * (0.4 + 0.6 * swirl);
        float val = (core + rim) * (1.0 - smoothstep(0.92, 1.0, r));
        vec3 col = mix(uColor, vec3(1.0), rim * 0.45 + (1.0 - r) * 0.35);
        gl_FragColor = vec4(col * val * 1.5, clamp(val, 0.0, 0.95));
      }
    ` });
}
var Lf = { uniforms: { tDiffuse: { value: null }, uDilation: { value: 0 }, uPulse: { value: 0 }, uTime: { value: 0 } }, vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `, fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uDilation;
    uniform float uPulse;
    uniform float uTime;
    varying vec2 vUv;

    void main() {
      vec2 center = vUv - 0.5;
      float dist = length(center);

      // Subtle spacetime ripple wave during Chrono-Dilation or Boss shockwave pulses
      float ripple = sin(dist * 26.0 - uTime * 9.0) * 0.0028 * (uDilation * 0.8 + uPulse);
      vec2 uv = vUv + normalize(center + 1e-5) * ripple;

      // Radial RGB chromatic aberration toward edges during Chrono-Dilation / shockwaves
      float aber = dist * (0.0022 + uDilation * 0.011 + uPulse * 0.014);
      vec2 dir = normalize(center + 1e-5) * aber;

      float r = texture2D(tDiffuse, uv + dir).r;
      float g = texture2D(tDiffuse, uv).g;
      float b = texture2D(tDiffuse, uv - dir).b;
      vec3 col = vec3(r, g, b);

      // Holographic cyan-violet Chrono-Dilation edge aura & subtle cinematic contrast vignette
      float vig = smoothstep(0.38, 0.95, dist);
      vec3 chronoEdge = mix(vec3(0.15, 0.78, 1.0), vec3(0.62, 0.32, 1.0), 0.5 + 0.5 * sin(uTime * 2.5));
      col += chronoEdge * vig * uDilation * 0.22;
      col *= (1.0 - vig * 0.24);

      gl_FragColor = vec4(col, 1.0);
    }
  ` };
var El = 360, Nf = 220, Uf = 280, Ff = 28, Al = 16, wt = new pt(), Vi = new ce(), Cl = new R(), Of = class {
  constructor(e, t = null) {
    this.canvas = e, this.overlayCanvas = t || document.getElementById("fx-overlay-canvas"), this.octx = this.overlayCanvas ? this.overlayCanvas.getContext("2d") : null,
 this.kind = "webgl2-3d", this.width = 1280, this.height = 800, this.dpr = 1, this.camX = 0, this.camZ = 0, this.zoom = 1, this.prevShield = 0,
 this.shieldHitFlash = 0, this.postPulse = 0, this.activeSectorId = -1, this.gpu = new ul({ canvas: e, antialias: false, alpha: false, powerPreference: "high-performance" }),
 e.dataset.renderer = "webgl2-3d", this.gpu.outputColorSpace = Nt, this.gpu.toneMapping = Ms, this.gpu.toneMappingExposure = 1.18;
    let n = this.gpu.getContext(), s = n.getExtension("WEBGL_debug_renderer_info"), r = s ? String(n.getParameter(s.UNMASKED_RENDERER_WEBGL)) : "";
    this.software = /swiftshader|llvmpipe|software/i.test(r), this.scene = new Ri(), this.scene.background = new ce("#020510"), this.scene.fog = new or("#030714",
 24e-5);
    let a = new ws(this.gpu);
    this.envRT = a.fromScene(new Tl(), 0.04), this.scene.environment = this.envRT.texture, this.scene.environmentIntensity = 0.85, a.dispose(),
 this.camera = new Ut(52, 16 / 10, 8, 5500), this.composer = new Ml(this.gpu), this.renderPass = new Sl(this.scene, this.camera), this.bloomPass = new Ns(new j(1280,
 800), 0.38, 0.34, 1.03), this.chronoPass = new Ls(Lf), this.outputPass = new bl(), this.composer.addPass(this.renderPass), this.composer.addPass(this.bloomPass),
 this.composer.addPass(this.chronoPass), this.composer.addPass(this.outputPass), this.glowTex = Pf(128), this.dysonTex = Df("#38f8ff", "#ffb838"),
 this.hemiLight = new Cr("#78c8ff", "#160a2c", 1.35), this.dirLight = new Rr("#ffffff", 2.2), this.dirLight.position.set(320, 680, 260), this.playerLight = new ui("#38f8ff",
 4.5, 420, 1.4), this.actionLight = new ui("#ffb838", 0, 620, 1.3), this.scene.add(this.hemiLight, this.dirLight, this.playerLight, this.actionLight),
 this.buildStarfield3D(), this.buildDysonMegastructure3D(), this.buildDeformableWarpGrid3D(), this.buildArenaPerimeter3D(), this.buildCombatPools3D(),
 this.cosmicScene = new yl(this.scene, this.glowTex), this.colossi = /* @__PURE__ */ new Map();
  }
  buildStarfield3D() {
    let e = this.software ? 1400 : 2600, t = new Float32Array(e * 3), n = new Float32Array(e * 3), s = [new ce("#9cfbff"), new ce("#ffd89c"),
 new ce("#e0d4ff"), new ce("#ffffff"), new ce("#ff85c0")];
    for (let o = 0; o < e; o++) {
      let l = Math.sin(o * 12.9898 + 0.5) * 43758.5453, c = Math.sin(o * 78.233 + 1.9) * 29432.1234, h = Math.sin(o * 39.425 + 3.1) * 19283.7123,
 u = l - Math.floor(l), f = c - Math.floor(c), g = 1250 + (h - Math.floor(h)) * 2300, y = u * Math.PI * 2, m = Math.acos(2 * f - 1);
      t[o * 3] = g * Math.sin(m) * Math.cos(y), t[o * 3 + 1] = -950 + (f - 0.35) * 1850, t[o * 3 + 2] = g * Math.sin(m) * Math.sin(y);
      let p = s[o % s.length];
      n[o * 3] = p.r, n[o * 3 + 1] = p.g, n[o * 3 + 2] = p.b;
    }
    let r = new mt();
    r.setAttribute("position", new Et(t, 3)), r.setAttribute("color", new Et(n, 3));
    let a = new ps({ size: 22, map: this.glowTex, vertexColors: true, transparent: true, opacity: 0.88, blending: it, depthWrite: false, toneMapped: false });
    this.starPoints = new hr(r, a), this.scene.add(this.starPoints);
  }
  buildDysonMegastructure3D() {
    this.megaGroup = new We(), this.megaGroup.position.set(0, -210, -40), this.scene.add(this.megaGroup);
    let e = new q(new ot(142, 32, 24), new at({ color: 0 }));
    this.accretionMat = rh(), this.accretionMat.blending = qn;
    let t = new q(new Un(1320, 1320), this.accretionMat);
    t.rotation.x = -Math.PI * 0.43, this.blackHoleGroup = new We(), this.blackHoleGroup.add(t, e), this.megaGroup.add(this.blackHoleGroup);
    let n = new Kt({ color: new ce("#142444"), metalness: 0.88, roughness: 0.26, emissiveMap: this.dysonTex, emissive: new ce("#ffffff"), emissiveIntensity: 0.72 });
    this.dysonRings = [];
    let s = [{ r: 580, tube: 16, tiltX: 0.35, tiltZ: -0.22, speed: 0.11 }, { r: 980, tube: 28, tiltX: -0.26, tiltZ: 0.31, speed: -0.07 }, { r: 1420,
 tube: 38, tiltX: 0.48, tiltZ: 0.15, speed: 0.045 }];
    for (let r of s) {
      let a = new q(new gt(r.r, r.tube, 12, 72), n);
      a.rotation.x = Math.PI * 0.5 + r.tiltX, a.rotation.z = r.tiltZ, a.userData = r, this.megaGroup.add(a), this.dysonRings.push(a);
    }
  }
  buildDeformableWarpGrid3D() {
    let e = wf, t = If, n = t * (e - 1), s = e * (t - 1), r = (n + s) * 2;
    this.gridPositions = new Float32Array(r * 3), this.gridColors = new Float32Array(r * 3), this.gridIndicesMap = new Uint16Array(r);
    let a = 0;
    for (let u = 0; u < t; u++) for (let f = 0; f < e - 1; f++) this.gridIndicesMap[a++] = u * e + f, this.gridIndicesMap[a++] = u * e + f + 1;
    for (let u = 0; u < e; u++) for (let f = 0; f < t - 1; f++) this.gridIndicesMap[a++] = f * e + u, this.gridIndicesMap[a++] = (f + 1) * e + u;
    let o = new mt();
    o.setAttribute("position", new Et(this.gridPositions, 3)), o.setAttribute("color", new Et(this.gridColors, 3));
    let l = new Mn({ vertexColors: true, transparent: true, opacity: 0.78, blending: it, depthWrite: false, toneMapped: false });
    this.warpGridLines = new Ln(o, l), this.scene.add(this.warpGridLines);
    let c = new oi(gi, 64);
    c.rotateX(-Math.PI * 0.5);
    let h = new Kt({ color: new ce("#061024"), metalness: 0.9, roughness: 0.16, transparent: true, opacity: 0.34 });
    this.arenaFloor = new q(c, h), this.arenaFloor.position.y = -3, this.scene.add(this.arenaFloor);
  }
  buildArenaPerimeter3D() {
    this.perimeterGroup = new We(), this.scene.add(this.perimeterGroup), this.perimeterRingMat = Ke("#38f8ff", 2);
    let e = new q(new gt(gi, 3.6, 10, 96), this.perimeterRingMat);
    e.rotation.x = Math.PI * 0.5, e.position.y = 4, this.perimeterGroup.add(e);
    let t = new Xt(gi, gi, 34, 72, 1, true);
    this.wallMat = new at({ color: new ce("#38f8ff").multiplyScalar(1.3), transparent: true, opacity: 0.14, side: bt, blending: it, depthWrite: false,
 toneMapped: false });
    let n = new q(t, this.wallMat);
    n.position.y = 14, this.perimeterGroup.add(n);
    let s = Dt("#132242");
    for (let r = 0; r < 16; r++) {
      let a = r / 16 * Math.PI * 2, o = new We(), l = new q(new vt(14, 38, 14), s), c = new q(new At(7, 0), this.perimeterRingMat);
      c.position.y = 24, o.add(l, c), o.position.set(Math.cos(a) * (gi + 8), 12, Math.sin(a) * (gi + 8)), o.rotation.y = -a, this.perimeterGroup.add(o);
    }
    this.portalMeshes = [];
    for (let [r, a] of ["#38f8ff", "#ff3d9a"].entries()) {
      let o = new We(), l = new q(new gt(44, 3.8, 10, 36), Ke(a, 2.1));
      l.rotation.x = Math.PI * 0.5;
      let c = oh(a), h = new q(new oi(43, 32), c);
      h.rotation.x = -Math.PI * 0.5, h.position.y = 1;
      let u = new q(new gt(40, 2.2, 8, 28, Math.PI), Ke(a, 1.8));
      u.rotation.y = Math.PI * 0.5, o.add(l, h, u), o.position.set(r === 0 ? -775 : 775, 4, 0), o.userData = { vortexMat: c, arch: u }, this.scene.add(o),
 this.portalMeshes.push(o);
    }
  }
  buildCombatPools3D() {
    this.frameRigs = {}, this.lastPlayerAngle = -Math.PI * 0.5, this.playerBank = 0, this.telegraphPool = Array.from({ length: 16 }, () => {

      let u = new We(), f = new q(new vs(0.94, 1, 48), new at({ color: 16777215, transparent: true, opacity: 0.9, side: bt, blending: it, depthWrite: false,
 toneMapped: false })), d = new q(new oi(1, 40), new at({ color: 16777215, transparent: true, opacity: 0.25, side: bt, blending: it, depthWrite: false,
 toneMapped: false }));
      return f.rotation.x = -Math.PI * 0.5, d.rotation.x = -Math.PI * 0.5, u.add(f, d), u.userData = { ring: f, fill: d }, u.visible = false,
 this.scene.add(u), u;
    }), this.wellPool = Array.from({ length: 6 }, () => {
      let u = oh("#9b59ff"), f = new q(new oi(1, 40), u);
      return f.rotation.x = -Math.PI * 0.5, f.visible = false, this.scene.add(f), f;
    }), this.reflectShellMat = ah(), this.reflectShellMat.uniforms.uColor.value.set("#ffc845"), this.reflectShell = new q(new Sn(1, 2), this.reflectShellMat),
 this.reflectShell.visible = false, this.scene.add(this.reflectShell), this.hexShieldMat = ah(), this.hexShieldMesh = new q(new Sn(30, 2), this.hexShieldMat),
 this.hexShieldMesh.visible = false, this.scene.add(this.hexShieldMesh), this.wingDrones = [th("#ff4d8d"), th("#ff4d8d")];
    for (let u of this.wingDrones) u.visible = false, this.scene.add(u);
    this.orbitalBlades = [];
    let e = new At(9, 0);
    e.scale(1.8, 0.35, 0.65);
    let t = Ke("#ffc845", 2.2);
    for (let u = 0; u < 6; u++) {
      let f = new q(e, t);
      f.visible = false, this.scene.add(f), this.orbitalBlades.push(f);
    }
    this.ghostPool = [];
    for (let u = 0; u < Al; u++) {
      let f = new at({ color: new ce("#38f8ff").multiplyScalar(1.6), transparent: true, opacity: 0.45, blending: it, depthWrite: false, wireframe: u % 2 === 0,
 toneMapped: false }), d = new Nn(13, 34, 5);
      d.rotateZ(-Math.PI * 0.5);
      let g = new q(d, f);
      g.visible = false, this.scene.add(g), this.ghostPool.push(g);
    }
    this.prismRigs = Array.from({ length: 6 }, () => gf(this.glowTex));
    for (let u of this.prismRigs) u.visible = false, this.scene.add(u);
    this.coreRigs = Array.from({ length: 4 }, () => {
      let u = yf(this.glowTex);
      return u.visible = false, this.scene.add(u), u;
    }), this.enemyMap = /* @__PURE__ */ new Map();
    let n = new dr(1, 2.8, 4, 8);
    n.rotateZ(Math.PI * 0.5);
    let s = new at({ color: 16777215, toneMapped: false });
    this.playerBulletInst = new Zt(n, s, El), this.playerBulletInst.instanceMatrix.setUsage(Es), this.playerBulletInst.frustumCulled = false,
 this.scene.add(this.playerBulletInst);
    let r = new ot(1, 10, 8), a = new at({ color: 16777215, toneMapped: false });
    this.enemyBulletInst = new Zt(r, a, El), this.enemyBulletInst.instanceMatrix.setUsage(Es), this.enemyBulletInst.frustumCulled = false, this.scene.add(this.enemyBulletInst);
    let o = new At(8.5, 0);
    o.scale(0.8, 1.35, 0.8), this.shardInst = new Zt(o, Ke("#38f8ff", 2.2), Nf), this.shardInst.instanceMatrix.setUsage(Es), this.shardInst.frustumCulled = false,
 this.scene.add(this.shardInst);
    let l = new br(1, 0), c = new at({ color: 16777215, toneMapped: false });
    this.debrisInst = new Zt(l, c, Uf), this.debrisInst.instanceMatrix.setUsage(Es), this.debrisInst.frustumCulled = false, this.scene.add(this.debrisInst),
 this.shockwavePool = Array.from({ length: Ff }, () => {
      let u = new q(new gt(1, 0.035, 8, 42), new at({ color: 16777215, transparent: true, opacity: 0.85, blending: it, depthWrite: false, toneMapped: false }));
      return u.rotation.x = Math.PI * 0.5, u.visible = false, this.scene.add(u), u;
    }), this.singularityPool = Array.from({ length: 4 }, () => {
      let u = new We(), f = new q(new ot(22, 18, 14), new at({ color: 0 })), d = rh();
      d.uniforms.uPrimary.value.set("#c86bff"), d.uniforms.uAccent.value.set("#ff4d8d");
      let g = new q(new Un(2.2, 2.2), d);
      return g.rotation.x = -Math.PI * 0.45, u.add(f, g), u.userData = { disk: g, diskMat: d }, u.visible = false, this.scene.add(u), u;
    }), this.orbitalBeamPool = Array.from({ length: 3 }, () => {
      let u = new We(), f = new q(new Xt(1, 1, 820, 18, 1, true), new at({ color: new ce("#ff4d8d").multiplyScalar(2), transparent: true, opacity: 0.55,
 blending: it, side: bt, depthWrite: false, toneMapped: false }));
      f.position.y = 410;
      let d = new q(new Xt(0.42, 0.42, 820, 12, 1, true), new at({ color: new ce("#fff5d6").multiplyScalar(2.8), transparent: true, opacity: 0.92,
 blending: it, depthWrite: false, toneMapped: false }));
      d.position.y = 410;
      let g = new q(new vs(0.5, 1.25, 28), Ke("#ffe67a", 2.4, 0.8));
      return g.rotation.x = -Math.PI * 0.5, g.position.y = 2, u.add(f, d, g), u.userData = { outer: f, core: d, scorch: g }, u.visible = false,
 this.scene.add(u), u;
    }), this.lightningPos = new Float32Array(600 * 3);
    let h = new mt();
    h.setAttribute("position", new Et(this.lightningPos, 3)), h.setDrawRange(0, 0), this.lightningLines = new Ln(h, new Mn({ color: new ce("#7cfbff"),
 transparent: true, opacity: 0.95, blending: it, toneMapped: false })), this.lightningLines.frustumCulled = false, this.scene.add(this.lightningLines);
  }
  resize(e, t) {
    this.width = Math.max(280, Math.floor(e)), this.height = Math.max(200, Math.floor(t)), this.dpr = this.software ? 1 : Math.max(1, Math.min(2,
 window.devicePixelRatio || 1)), this.gpu.setPixelRatio(this.dpr), this.gpu.setSize(this.width, this.height, false), this.composer.setPixelRatio(this.dpr),
 this.composer.setSize(this.width, this.height), this.bloomPass.resolution.set(Math.floor(this.width * 0.6), Math.floor(this.height * 0.6)),
 this.camera.aspect = this.width / this.height, this.camera.updateProjectionMatrix();
    let n = Math.min(this.width, this.height);
    if (this.zoom = Math.max(0.52, Math.min(0.76, n / 920)), this.overlayCanvas) {
      let s = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
      this.overlayDpr = s, this.overlayCanvas.width = Math.floor(this.width * s), this.overlayCanvas.height = Math.floor(this.height * s);
    }
  }
  worldToScreen(e, t, n = 0) {
    return Cl.set(e, n, t).project(this.camera), { x: (Cl.x * 0.5 + 0.5) * this.width, y: (-Cl.y * 0.5 + 0.5) * this.height, visible: Cl.z < 1 };
  }
  applySectorTheme(e) {
    this.activeSectorId !== e.id && (this.activeSectorId = e.id, this.accretionMat.uniforms.uPrimary.value.set(e.glowColor), this.accretionMat.uniforms.uAccent.value.set(e.accentColor),
 this.perimeterRingMat.color.set(e.glowColor).multiplyScalar(2), this.wallMat.color.set(e.glowColor).multiplyScalar(1.3), this.hemiLight.color.set(e.glowColor));
  }
  getFrameRig(e, t = 0, n = 0) {
    let s = Ps[e] ? e : "valkyrie", r = n ? "vessel" + n : `${s}:${t}`, a = this.frameRigs[r];
    return a || (a = n ? _f(n, this.glowTex) : mf(s, this.glowTex, Br(s, t)), a.visible = false, this.scene.add(a), this.frameRigs[r] = a), a;
  }
  showOnlyRig(e) {
    for (let t of Object.values(this.frameRigs)) t.visible = t === e;
  }
  render(e, { gridFx: t = 2, screenShake: n = true, touchState: s = null, bgTime: r = 0, previewFrame: a = "valkyrie", previewPaint: o = 0, previewVessel: l = 0,
 damageNumbers: c = true } = {}) {
    this.showDamageNumbers = c;
    let h = e ? e.time : r, u = pl[(e ? e.sector : 1) - 1] || pl[0];
    this.applySectorTheme(u);
    let f = e ? e.dilation : 0;
    this.cosmicScene.update(e?.cosmos);
    let d = e?.cosmos, g = d ? Math.min(1, d.t * 2.1, (d.duration - d.t) * 2.1) : 0;
    this.blackHoleGroup.scale.setScalar(1 - 0.999 * g), this.accretionMat.uniforms.uTime.value = h, this.accretionMat.uniforms.uDilation.value = f,
 this.starPoints.rotation.y = h * 0.012;
    for (let _ of this.dysonRings) _.rotation.z = _.userData.tiltZ + h * _.userData.speed, _.rotation.y = h * _.userData.speed * 0.6;
    for (let _ of this.portalMeshes) _.userData.vortexMat.uniforms.uTime.value = h, _.userData.arch.rotation.z = Math.sin(h * 2.5) * 0.25, _.visible = !!e;
    if (!e) {
      this.warpGridLines.visible = false, this.arenaFloor.visible = false, this.perimeterGroup.visible = false, this.hideAllCombatEntities();
      let _ = this.getFrameRig(a, o, l);
      this.showOnlyRig(_), _.position.set(0, 112 + Math.sin(h * 2.2) * 3.5, 135), _.rotation.set(0.28, h * 0.65 + 0.75, 0.18), _.scale.setScalar(1.52),
 eh(_, h, 1.15, Math.sin(h * 1.4) * 0.26), this.playerLight.position.set(35, 165, 195), this.playerLight.color.set(Br(a, o).color), this.playerLight.intensity = 3.2,
 this.camera.fov = 48, this.camera.updateProjectionMatrix(), this.camera.position.set(Math.sin(h * 0.22) * 48, 138, 325), this.camera.lookAt(0,
 42, 0), this.chronoPass.uniforms.uDilation.value = 0, this.chronoPass.uniforms.uPulse.value = 0, this.chronoPass.uniforms.uTime.value = h, this.composer.render(),
 this.clearOverlay();
      return;
    }
    this.arenaFloor.visible = true, this.perimeterGroup.visible = true, this.warpGridLines.visible = t > 0;
    let y = e.player, m = y.x * 0.89 + Math.cos(y.aimAngle) * 32, p = y.y * 0.9 + Math.sin(y.aimAngle) * 32, b = Math.hypot(y.x - this.camX,
 y.y - this.camZ) > 220 ? 0.85 : 0.22;
    this.camX += (m - this.camX) * b, this.camZ += (p - this.camZ) * b;
    let M = 0, x = 0;
    n && e.shake > 0.2 && (M = Math.sin(h * 97) * e.shake * 0.85, x = Math.cos(h * 113) * e.shake * 0.85);
    let C = e.slowFx || 0, A = 51 + f * 4.5 + (y.warpBuff > 0 ? 3.5 : 0) - C * 3;
    Math.abs(this.camera.fov - A) > 0.05 && (this.camera.fov += (A - this.camera.fov) * 0.15, this.camera.updateProjectionMatrix());
    let I = e.cosmos?.hunter || e.cosmos?.kind === "duel" ? 1.24 : 1;
    this.eventZoom = (this.eventZoom || 1) + (I - (this.eventZoom || 1)) * 0.09;
    let D = 520 * this.eventZoom / this.zoom, S = 355 * this.eventZoom / this.zoom;
    this.camera.position.set(this.camX + M, D, this.camZ + S + x), this.camera.lookAt(this.camX + M * 0.4, -8, this.camZ + x * 0.4 - 16), t > 0 && this.syncWarpGrid3D(e.grid,
 u, t, f, e.tier || 0, h), this.perimeterRingMat.color.set(e.heat >= 1 ? "#ff6a3d" : u.glowColor).multiplyScalar(2), this.syncPlayer3D(e, h),
 this.syncArenaObjects3D(e, h), this.syncEnemiesAndBoss3D(e, h), this.syncProjectilesAndVfx3D(e, h), this.syncHazards3D(e, h), this.postPulse = Math.max(e.flash * 0.9,
 this.postPulse * 0.9), this.chronoPass.uniforms.uDilation.value = Math.max(f, C * 0.85), this.chronoPass.uniforms.uPulse.value = this.postPulse,
 this.chronoPass.uniforms.uTime.value = h, this.composer.render(), this.renderTacticalOverlay(e, u, s);
  }
  hideAllCombatEntities() {
    this.hexShieldMesh.visible = false;
    for (let e of this.wingDrones) e.visible = false;
    for (let e of this.orbitalBlades) e.visible = false;
    for (let e of this.ghostPool) e.visible = false;
    for (let e of this.prismRigs) e.visible = false;
    for (let e of this.coreRigs) e.visible = false;
    for (let e of this.singularityPool) e.visible = false;
    for (let e of this.orbitalBeamPool) e.visible = false;
    for (let e of this.shockwavePool) e.visible = false;
    for (let e of this.telegraphPool) e.visible = false;
    for (let e of this.wellPool) e.visible = false;
    this.reflectShell.visible = false;
    for (let [, e] of this.enemyMap) e.visible = false;
    this.playerBulletInst.count = 0, this.enemyBulletInst.count = 0, this.shardInst.count = 0, this.debrisInst.count = 0, this.lightningLines.geometry.setDrawRange(0,
 0);
  }
  syncWarpGrid3D(e, t, n, s, r = 0, a = 0) {
    let o = r >= 2 && ml[r]?.color || t.glowColor, l = Vi.set(s > 0.25 ? "#66d9ff" : o), c = r >= 3 ? 0.48 + Math.sin(a * 7) * 0.08 : 0.44, h = l.r * c,
 u = l.g * c, f = l.b * c, d = new ce(r >= 3 && ml[r]?.color || t.accentColor), g = this.gridIndicesMap, y = this.gridPositions, m = this.gridColors,
 p = g.length;
    for (let b = 0; b < p; b++) {
      let M = g[b], x = e.offX[M], C = e.offY[M], A = e.energy[M], I = Math.hypot(x, C), D = -Math.min(52, I * 0.65) + Math.sin(A * 4) * A * 12,
 S = b * 3;
      if (y[S] = e.baseX[M] + x, y[S + 1] = D, y[S + 2] = e.baseY[M] + C, n >= 2 && A > 0.05) {
        let _ = Math.min(2.1, A * 1.65);
        m[S] = h + d.r * _ + _ * 0.42, m[S + 1] = u + d.g * _ + _ * 0.42, m[S + 2] = f + d.b * _ + _ * 0.55;
      } else m[S] = h, m[S + 1] = u, m[S + 2] = f;
    }
    this.warpGridLines.geometry.attributes.position.needsUpdate = true, this.warpGridLines.geometry.attributes.color.needsUpdate = true;
  }
  syncPlayer3D(e, t) {
    let n = e.player, s = e.phase !== "defeat", r = e.colors || Br(e.frame, e.paint || 0), a = s ? this.getFrameRig(e.frame, e.paint || 0, e.history.activeVessel) : null;
    if (this.showOnlyRig(a), n.shield < this.prevShield - 1 && (this.shieldHitFlash = 1), this.prevShield = n.shield, this.shieldHitFlash = Math.max(0,
 this.shieldHitFlash - 0.06), s && a) {
      a.scale.setScalar(1.38), a.position.set(n.x, 12 + Math.sin(t * 5) * 1.5, n.y), a.rotation.y = -n.aimAngle;
      let h = Math.atan2(Math.sin(n.aimAngle - this.lastPlayerAngle), Math.cos(n.aimAngle - this.lastPlayerAngle));
      this.lastPlayerAngle = n.aimAngle;
      let u = -Math.sin(n.aimAngle), f = Math.cos(n.aimAngle), d = (n.vx * u + n.vy * f) / 420, g = Math.max(-0.62, Math.min(0.62, -h * 5.5 - d * 0.45));
      this.playerBank += (g - this.playerBank) * 0.22;
      let y = Math.min(1.4, Math.hypot(n.vx, n.vy) / 240 + 0.32);
      eh(a, t, y, this.playerBank), this.playerLight.position.set(n.x, 38, n.y), this.playerLight.color.set(r.color), this.playerLight.intensity = 4.2 + e.dilation * 2.5,
 n.shield > 0 || this.shieldHitFlash > 0.05 ? (this.hexShieldMesh.visible = true, this.hexShieldMesh.position.set(n.x, 12, n.y), this.hexShieldMat.uniforms.uTime.value = t,
 this.hexShieldMat.uniforms.uColor.value.set(r.color), this.hexShieldMat.uniforms.uStrength.value = Math.max(0.22, n.shield / Math.max(1, n.maxShield) * 0.55),
 this.hexShieldMat.uniforms.uHitFlash.value = this.shieldHitFlash) : this.hexShieldMesh.visible = false;
    } else this.hexShieldMesh.visible = false;
    for (let h = 0; h < 2; h++) {
      let u = this.wingDrones[h];
      if (s && e.frame === "helios") {
        u.visible = true;
        let f = t * 2.4 + (h === 0 ? 0 : Math.PI);
        u.position.set(n.x + Math.cos(f) * 46, 16 + Math.sin(t * 6 + h) * 2.5, n.y + Math.sin(f) * 46), u.rotation.y = -n.aimAngle;
      } else u.visible = false;
    }
    let o = sh(e.augments, 2), l = s && o > 0 ? Math.min(4, 1 + o) : 0;
    for (let h = 0; h < 6; h++) {
      let u = this.orbitalBlades[h];
      if (h < l) {
        u.visible = true;
        let f = t * 4.2 + h / l * Math.PI * 2;
        u.position.set(n.x + Math.cos(f) * 66, 13, n.y + Math.sin(f) * 66), u.rotation.y = -(f + Math.PI * 0.5);
      } else u.visible = false;
    }
    let c = 0;
    for (let h of n.afterimages) {
      if (c >= Al) break;
      let u = this.ghostPool[c++];
      u.visible = true, u.position.set(h.x, 11, h.y), u.rotation.y = -h.angle, u.material.color.set(h.color).multiplyScalar(1.8), u.material.opacity = h.life / h.maxLife * 0.52;
    }
    for (let h of e.decoys) {
      if (c >= Al) break;
      let u = this.ghostPool[c++];
      u.visible = true, u.position.set(h.x, 14, h.y), u.rotation.y = t * 6, u.material.color.set("#38f8ff").multiplyScalar(2.4), u.material.opacity = 0.78;
    }
    for (let h = c; h < Al; h++) this.ghostPool[h].visible = false;
  }
  syncArenaObjects3D(e, t) {
    for (let s = 0; s < this.prismRigs.length; s++) {
      let r = this.prismRigs[s], a = e.prisms[s];
      if (!a) {
        r.visible = false;
        continue;
      }
      r.visible = true, r.position.set(a.x, 22 + Math.sin(t * 2.5 + s) * 4, a.y), r.rotation.y = a.spin, r.userData.halo.rotation.z = t * 3.2;
      let o = 1 + a.charge * 0.35;
      r.scale.setScalar(o), r.userData.crystalMat.emissiveIntensity = 0.65 + a.charge * 1.8;
    }
    for (let s = 0; s < this.coreRigs.length; s++) {
      let r = this.coreRigs[s], a = e.cores[s];
      if (!a) {
        r.visible = false;
        continue;
      }
      r.visible = true, r.position.set(a.x, 18, a.y), r.userData.r1.rotation.x = t * 3.6, r.userData.r1.rotation.y = t * 2.2, r.userData.r2.rotation.z = -t * 4.1,
 r.scale.setScalar(1 + Math.sin(a.pulse) * 0.12);
    }
    for (let s = 0; s < this.singularityPool.length; s++) {
      let r = this.singularityPool[s], a = e.singularities[s];
      if (!a) {
        r.visible = false;
        continue;
      }
      r.visible = true, r.position.set(a.x, 10, a.y), r.userData.disk.scale.setScalar(a.r), r.userData.diskMat.uniforms.uTime.value = t * 2.4;
    }
    let n = false;
    for (let s = 0; s < this.orbitalBeamPool.length; s++) {
      let r = this.orbitalBeamPool[s], a = e.orbitalBeams[s];
      if (!a) {
        r.visible = false;
        continue;
      }
      r.visible = true;
      let o = Math.min(1, a.life / 0.35);
      r.position.set(a.x, 0, a.y);
      let l = a.r * 0.52 * (0.92 + Math.sin(t * 45) * 0.08);
      r.userData.outer.scale.set(l, 1, l), r.userData.core.scale.set(l, 1, l), r.userData.scorch.scale.setScalar(a.r * 0.95), r.userData.outer.material.opacity = 0.55 * o,
 r.userData.core.material.opacity = 0.95 * o, n || (n = true, this.actionLight.position.set(a.x, 85, a.y), this.actionLight.color.set("#ff94c2"),
 this.actionLight.intensity = 9 * o);
    }
    if (!n) if (e.singularities.length > 0) {
      let s = e.singularities[0];
      this.actionLight.position.set(s.x, 60, s.y), this.actionLight.color.set("#c86bff"), this.actionLight.intensity = 6.5;
    } else this.actionLight.intensity *= 0.85;
  }
  syncEnemiesAndBoss3D(e, t) {
    let n = /* @__PURE__ */ new Set();
    for (let s of e.war?.ally ? [...e.enemies, e.war.ally] : e.enemies) {
      let r = s.isBoss ? s.id || `boss-${s.sectorId}` : s.id;
      n.add(r);
      let a = this.enemyMap.get(r);
      if (a || (s.type === "colossus" ? (this.colossi.has(s.side) || this.colossi.set(s.side, Tf(s.side, this.glowTex)), a = this.colossi.get(s.side)) : a = s.isBoss ? vf(s.sectorId,
 s.color, this.glowTex) : xf(s.type, s.color, { elite: s.elite, affix: s.affix }), this.scene.add(a), this.enemyMap.set(r, a)), a.visible = true,
 s.type === "colossus") a.position.set(s.x, 16 + Math.sin(t * 2) * 4, s.y), a.rotation.y = -s.facing, a.userData.core.rotation.y = t * 2, a.userData.core.scale.setScalar(s.lance ? 1.5 : 1);
      else if (s.isBoss) {
        a.position.set(s.x, 26 + Math.sin(t * 2.8) * 5, s.y);
        let o = a.userData;
        o.citadel.rotation.y = s.angle * 0.8, o.outerRing.rotation.z = s.angle * 1.4, o.tiltedRing.rotation.y = -s.angle * 1.9, o.tiltedRing.rotation.z = t * 1.5,
 o.monolithGroup.rotation.y = -s.angle * 0.9;
        let l = s.mech?.collapseT > 0 ? 1.28 : 1, c = (1 + Math.sin(t * 9) * 0.14) * l;
        o.heart.scale.setScalar(c), o.innerHeart.rotation.x = t * 3, o.innerHeart.rotation.y = t * 4;
      } else {
        let o = s.isPart ? s.partKind === "segment" ? s.r / 22 : 1.05 : s.elite ? 1.42 : 1.25;
        a.scale.setScalar(o), a.position.set(s.x, s.isPart ? 20 + Math.sin(t * 4 + (s.orbitIndex || 0)) * 2.5 : 12, s.y), a.rotation.y = -s.facing,
 a.userData.spinRing && (a.userData.spinRing.rotation.z = t * 4), a.userData.tumble && (a.userData.tumble.rotation.x = t * 2.4, a.userData.tumble.rotation.z = t * 1.9),
 a.userData.eliteHalo && (a.userData.eliteHalo.rotation.z = -t * 3.2);
      }
    }
    e.boss && e.boss.hp > 0 && e.boss.mech?.reflectT > 0 ? (this.reflectShell.visible = true, this.reflectShell.position.set(e.boss.x, 26, e.boss.y),
 this.reflectShell.scale.setScalar(e.boss.r + 26), this.reflectShellMat.uniforms.uTime.value = t, this.reflectShellMat.uniforms.uStrength.value = 0.74,
 this.reflectShellMat.uniforms.uHitFlash.value = 0.35 + Math.sin(t * 22) * 0.25) : this.reflectShell.visible = false;
    for (let [s, r] of this.enemyMap) n.has(s) || (this.scene.remove(r), this.enemyMap.delete(s));
  }
  syncHazards3D(e, t) {
    for (let n = 0; n < this.telegraphPool.length; n++) {
      let s = this.telegraphPool[n], r = e.telegraphs[n];
      if (!r) {
        s.visible = false;
        continue;
      }
      s.visible = true;
      let a = Math.max(0.05, Math.min(1, r.t / Math.max(0.01, r.dur)));
      s.position.set(r.x, 3.2, r.y), s.scale.setScalar(r.r), s.userData.fill.scale.setScalar(a), s.userData.ring.material.color.set(r.color).multiplyScalar(2.3),
 s.userData.ring.material.opacity = 0.52 + Math.sin(t * 26) * 0.35, s.userData.fill.material.color.set(r.color).multiplyScalar(1.7), s.userData.fill.material.opacity = 0.14 + a * 0.3;
    }
    for (let n = 0; n < this.wellPool.length; n++) {
      let s = this.wellPool[n], r = e.wells[n];
      if (!r) {
        s.visible = false;
        continue;
      }
      s.visible = true, s.position.set(r.x, 2.4, r.y), s.scale.setScalar(r.r), s.material.uniforms.uTime.value = t * 2.2;
    }
  }
  syncProjectilesAndVfx3D(e, t) {
    let n = Math.min(El, e.playerBullets.length);
    this.playerBulletInst.count = n;
    for (let h = 0; h < n; h++) {
      let u = e.playerBullets[h], f = Math.atan2(u.vy, u.vx), d = Math.max(1.2, Math.min(3.4, Math.hypot(u.vx, u.vy) / 380));
      wt.position.set(u.x, 12, u.y), wt.rotation.set(0, -f, 0), wt.scale.set(u.r * d, u.r * 0.78, u.r * 0.78), wt.updateMatrix(), this.playerBulletInst.setMatrixAt(h,
 wt.matrix), Vi.set(u.color).multiplyScalar(2.4), this.playerBulletInst.setColorAt(h, Vi);
    }
    this.playerBulletInst.instanceMatrix.needsUpdate = true, this.playerBulletInst.instanceColor && (this.playerBulletInst.instanceColor.needsUpdate = true);
    let s = Math.min(El, e.enemyBullets.length);
    this.enemyBulletInst.count = s;
    let r = 1 + e.dilation * 2.2;
    for (let h = 0; h < s; h++) {
      let u = e.enemyBullets[h], f = Math.atan2(u.vy, u.vx);
      wt.position.set(u.x, 12, u.y), wt.rotation.set(0, -f, 0), wt.scale.set(u.r * 1.15 * r, u.r * 1.05, u.r * 1.05), wt.updateMatrix(), this.enemyBulletInst.setMatrixAt(h,
 wt.matrix), Vi.set(u.color).multiplyScalar(2.2), this.enemyBulletInst.setColorAt(h, Vi);
    }
    this.enemyBulletInst.instanceMatrix.needsUpdate = true, this.enemyBulletInst.instanceColor && (this.enemyBulletInst.instanceColor.needsUpdate = true);
    let a = Math.min(Nf, e.shards.length);
    this.shardInst.count = a;
    for (let h = 0; h < a; h++) {
      let u = e.shards[h];
      wt.position.set(u.x, 11 + Math.sin(t * 6 + h) * 3, u.y), wt.rotation.set(0, t * 3.5 + h, 0.25), wt.scale.setScalar(1), wt.updateMatrix(),
 this.shardInst.setMatrixAt(h, wt.matrix);
    }
    this.shardInst.instanceMatrix.needsUpdate = true;
    let o = Math.min(Uf, e.particles.length);
    this.debrisInst.count = o;
    for (let h = 0; h < o; h++) {
      let u = e.particles[h], f = 1 - Math.max(0, u.life / u.maxLife), d = 12 + Math.sin(f * Math.PI) * (u.shard ? 36 : 18);
      wt.position.set(u.x, d, u.y), wt.rotation.set(u.rot, u.rot * 1.3, u.rot * 0.7);
      let g = u.size * (u.shard ? 2.1 : 1.25) * (1 - f * 0.55);
      wt.scale.setScalar(Math.max(0.2, g)), wt.updateMatrix(), this.debrisInst.setMatrixAt(h, wt.matrix), Vi.set(u.color).multiplyScalar(2.5 * (1 - f * 0.5)),
 this.debrisInst.setColorAt(h, Vi);
    }
    this.debrisInst.instanceMatrix.needsUpdate = true, this.debrisInst.instanceColor && (this.debrisInst.instanceColor.needsUpdate = true);
    for (let h = 0; h < Ff; h++) {
      let u = this.shockwavePool[h], f = e.shockwaves[h];
      if (!f) {
        u.visible = false;
        continue;
      }
      u.visible = true;
      let d = 1 - f.t / f.dur;
      u.position.set(f.x, 6, f.y), u.scale.set(f.r, f.r, Math.max(8, f.width * 8)), u.material.color.set(f.color).multiplyScalar(2.2), u.material.opacity = d * 0.85;
    }
    let l = 0, c = (h, u, f, d, g, y) => {
      l + 6 > this.lightningPos.length || (this.lightningPos[l++] = h, this.lightningPos[l++] = u, this.lightningPos[l++] = f, this.lightningPos[l++] = d,
 this.lightningPos[l++] = g, this.lightningPos[l++] = y);
    };
    for (let h of e.lightnings) {
      let u = h.x1 + (h.x2 - h.x1) * 0.33 + Math.sin(t * 95 + h.x1) * 14, f = h.y1 + (h.y2 - h.y1) * 0.33 + Math.cos(t * 95 + h.y1) * 14, d = h.x1 + (h.x2 - h.x1) * 0.66 - Math.cos(t * 85 + h.x2) * 14,
 g = h.y1 + (h.y2 - h.y1) * 0.66 + Math.sin(t * 85 + h.y2) * 14;
      c(h.x1, 14, h.y1, u, 22, f), c(u, 22, f, d, 9, g), c(d, 9, g, h.x2, 14, h.y2);
    }
    if (e.player.tetherTarget && e.phase !== "defeat") {
      let h = e.player.x, u = e.player.y, f = e.player.tetherTarget.x, d = e.player.tetherTarget.y, g = 10;
      for (let y = 0; y < g; y++) {
        let m = y / g, p = (y + 1) / g, b = Math.sin(m * 12 - t * 24) * 7, M = Math.sin(p * 12 - t * 24) * 7;
        c(h + (f - h) * m, 14 + b, u + (d - u) * m, h + (f - h) * p, 14 + M, u + (d - u) * p);
      }
    }
    for (let h of e.enemies) !h.isBoss && h.telegraph > 0 && c(h.x, 12, h.y, h.x + Math.cos(h.chargeAngle) * 500, 12, h.y + Math.sin(h.chargeAngle) * 500);
    this.lightningLines.geometry.setDrawRange(0, l / 3), l > 0 && (this.lightningLines.geometry.attributes.position.needsUpdate = true);
  }
  clearOverlay() {
    this.octx && (this.octx.setTransform(1, 0, 0, 1, 0, 0), this.octx.clearRect(0, 0, this.overlayCanvas.width, this.overlayCanvas.height));
  }
  renderTacticalOverlay(e, t, n) {
    if (!this.octx) return;
    let s = this.octx, r = this.overlayDpr || 1;
    s.save(), s.setTransform(r, 0, 0, r, 0, 0), s.clearRect(0, 0, this.width, this.height), Ef(s, e, (l, c) => this.worldToScreen(l, c, 8), this.width,
 this.height);
    let a = e.target;
    if (a?.hp > 0 && e.phase === "combat") {
      let l = this.worldToScreen(a.x, a.y, 18), c = this.worldToScreen(a.x + a.r, a.y, 18);
      Af(s, l.x, l.y, c.x - l.x, this.width, this.height, !!(e.boss || e.cosmos));
    }
    for (let l of e.enemies) {
      if (l.isBoss || l.type === "colossus" || l.hp >= l.maxHp) continue;
      let c = this.worldToScreen(l.x, l.y, 32);
      if (!c.visible) continue;
      let h = 34;
      s.fillStyle = "rgba(2, 8, 22, 0.78)", s.fillRect(c.x - h * 0.5, c.y, h, 4), s.fillStyle = l.color, s.fillRect(c.x - h * 0.5, c.y, h * Math.max(0,
 l.hp / l.maxHp), 4);
    }
    if (s.textAlign = "center", s.textBaseline = "middle", this.showDamageNumbers !== false && e.dmgNumbers?.length) {
      for (let l of e.dmgNumbers) {
        let c = 1 - l.life / l.maxLife, h = this.worldToScreen(l.x + l.drift * c, l.y, 28 + c * 34);
        if (!h.visible) continue;
        s.globalAlpha = Math.min(1, l.life / l.maxLife * 1.65), s.font = l.crit ? '900 16px "Segoe UI", system-ui, sans-serif' : '800 12px "Segoe UI", system-ui, sans-serif';
        let u = l.crit ? `${l.value}!` : String(l.value);
        s.fillStyle = "rgba(2, 6, 18, 0.92)", s.fillText(u, h.x + 1.4, h.y + 1.4), s.fillStyle = l.crit ? "#ffe67a" : "#dff5ff", s.fillText(u,
 h.x, h.y);
      }
      s.globalAlpha = 1;
    }
    for (let l of e.callouts) {
      let c = (1 - l.life / l.maxLife) * 28, h = this.worldToScreen(l.x, l.y, 34 + c);
      if (!h.visible) continue;
      let u = Math.min(1, l.life / l.maxLife * 1.5);
      s.globalAlpha = u, s.font = `900 ${Math.round(14 * (l.scale || 1))}px "Segoe UI", system-ui, sans-serif`, s.fillStyle = "rgba(2, 6, 18, 0.9)",
 s.fillText(l.text, h.x + 1.5, h.y + 1.5), s.fillStyle = l.color, s.fillText(l.text, h.x, h.y);
    }
    if (s.globalAlpha = 1, e.announce && e.phase === "combat" && this.height > 480) {
      let l = e.announce, c = Math.min(1, Math.min(l.life / 0.28, (l.maxLife - l.life + 0.08) / 0.18)), h = (this.width <= 740 ? 141 : 98) + (e.boss || e.cosmos ? 68 : 0);
      s.save(), s.globalAlpha = c, s.font = '900 17px "Segoe UI", system-ui, sans-serif';
      let u = s.measureText(l.text).width;
      s.font = '600 11.5px "Segoe UI", system-ui, sans-serif';
      let f = l.sub ? s.measureText(l.sub).width : 0, d = Math.min(this.width - 28, Math.max(210, Math.max(u, f) + 36)), g = l.sub ? 46 : 32,
 y = (this.width - d) * 0.5, m = h - g * 0.5;
      s.fillStyle = "rgba(4, 10, 26, 0.84)", s.strokeStyle = l.color || "#38f8ff", s.lineWidth = 1.5, s.beginPath(), s.roundRect ? s.roundRect(y,
 m, d, g, 9) : s.rect(y, m, d, g), s.fill(), s.stroke(), s.font = '900 16px "Segoe UI", system-ui, sans-serif', s.fillStyle = l.color || "#38f8ff",
 s.fillText(l.text, this.width * 0.5, l.sub ? h - 8 : h, d - 12), l.sub && (s.font = '600 11px "Segoe UI", system-ui, sans-serif', s.fillStyle = "#c8def8",
 s.fillText(l.sub, this.width * 0.5, h + 10, d - 12)), s.restore();
    }
    if (e.phase === "combat" && this.width >= 540 && this.height >= 440) {
      let c = this.width - 40 - 18, h = this.height - 40 - 78, u = 40 / gi;
      s.fillStyle = "rgba(4, 11, 26, 0.78)", s.strokeStyle = `${t.glowColor}99`, s.lineWidth = 1.5, s.beginPath(), s.arc(c, h, 40, 0, Math.PI * 2),
 s.fill(), s.stroke();
      for (let f of e.prisms) s.fillStyle = "#9cfbff", s.fillRect(c + f.x * u - 1.5, h + f.y * u - 1.5, 3, 3);
      for (let f of e.enemies) {
        s.fillStyle = f.isBoss ? "#ffe67a" : f.isPart ? "#4df2d0" : f.elite ? "#ffc845" : "#ff4d6d";
        let d = f.isBoss ? 5.5 : f.elite ? 3.6 : 2.8;
        s.beginPath(), s.arc(c + f.x * u, h + f.y * u, d * 0.5, 0, Math.PI * 2), s.fill();
      }
      s.fillStyle = "#38f8ff", s.beginPath(), s.arc(c + e.player.x * u, h + e.player.y * u, 3.2, 0, Math.PI * 2), s.fill();
    }
    let o = (l, c, h, u, f) => {
      s.strokeStyle = `${f}77`, s.fillStyle = `${f}1c`, s.lineWidth = 2, s.beginPath(), s.arc(l, c, 44, 0, Math.PI * 2), s.fill(), s.stroke(),
 s.fillStyle = `${f}cc`, s.beginPath(), s.arc(h, u, 18, 0, Math.PI * 2), s.fill();
    };
    n?.moveActive && o(n.moveOriginX, n.moveOriginY, n.moveCurX, n.moveCurY, "#38f8ff"), n?.aimActive && o(n.aimOriginX, n.aimOriginY, n.aimCurX,
 n.aimCurY, "#ff4d8d"), s.restore();
  }
};
export { Of as ChronoRenderer3D };
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
