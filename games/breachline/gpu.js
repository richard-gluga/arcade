import { geometry } from './meshes.js'
import { vertex, fragment, screenVertex, resolve } from './lighting.js'

export function gpu(canvas) {
  const gl = canvas.getContext('webgl2', {
    antialias: false,
    alpha: false,
    powerPreference: 'high-performance',
  })
  if (!gl) throw Error('Enable WebGL 2 and hardware acceleration to play Breachline.')
  function pipeline(v, f) {
    const program = gl.createProgram()
    for (const [type, source] of [
      [gl.VERTEX_SHADER, v],
      [gl.FRAGMENT_SHADER, f],
    ]) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
      gl.attachShader(program, shader)
      gl.deleteShader(shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
    const uniforms = new Map()
    return {
      use: () => gl.useProgram(program),
      u(name) {
        if (!uniforms.has(name)) uniforms.set(name, gl.getUniformLocation(program, name))
        return uniforms.get(name)
      },
    }
  }
  const pass = pipeline(vertex, fragment),
    post = pipeline(screenVertex, resolve),
    u = pass.u
  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  const mesh = [],
    batches = geometry().map((data) => {
      const first = mesh.length / 7
      for (const v of data) mesh.push(v)
      return {
        first,
        count: data.length / 7,
        data: new Float32Array(12 * 512),
        n: 0,
        buffer: gl.createBuffer(),
      }
    })
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh), gl.STATIC_DRAW)
  for (let i = 0; i < 5; i++) {
    gl.enableVertexAttribArray(i)
    if (i < 2) gl.vertexAttribPointer(i, 3 + i, gl.FLOAT, false, 28, i * 12)
    else gl.vertexAttribDivisor(i, 1)
  }
  const bind = (i, t) => {
    gl.activeTexture(gl.TEXTURE0 + i)
    gl.bindTexture(gl.TEXTURE_2D, t)
  }
  function tex(unit, filter = gl.LINEAR) {
    let t = gl.createTexture()
    bind(unit, t)
    for (const edge of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, edge, gl.CLAMP_TO_EDGE)
    for (const f of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
      gl.texParameteri(gl.TEXTURE_2D, f, filter)
    return t
  }
  const attach = (kind, t) => gl.framebufferTexture2D(gl.FRAMEBUFFER, kind, gl.TEXTURE_2D, t, 0)
  const framebuffer = () => {
    const fb = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
    return fb
  }
  function makeShadowMap(size) {
    const map = tex(1)
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, size, size)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL)
    const fb = framebuffer()
    attach(gl.DEPTH_ATTACHMENT, map)
    gl.drawBuffers([gl.NONE])
    gl.readBuffer(gl.NONE)
    return { map, fb, size }
  }
  const full = makeShadowMap(2048),
    reduced = makeShadowMap(1024)
  const screen = framebuffer(),
    color = tex(3),
    depthTex = tex(4, gl.NEAREST)
  let width = 0,
    height = 0
  function target(w, h) {
    if (width === w && height === h) return
    width = w
    height = h
    gl.bindFramebuffer(gl.FRAMEBUFFER, screen)
    bind(3, color)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    attach(gl.COLOR_ATTACHMENT0, color)
    bind(4, depthTex)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.DEPTH_COMPONENT24,
      w,
      h,
      0,
      gl.DEPTH_COMPONENT,
      gl.UNSIGNED_INT,
      null,
    )
    attach(gl.DEPTH_ATTACHMENT, depthTex)
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
      throw Error('Unable to allocate scene framebuffer')
  }
  pass.use()
  gl.uniform1i(u('sun'), 1)
  gl.uniform1i(u('atlas'), 2)
  post.use()
  gl.uniform1i(post.u('scene'), 3)
  gl.uniform1i(post.u('zbuf'), 4)
  function surface(unit) {
    const t = tex(unit)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([120, 120, 120, 255]),
    )
    return (c) => {
      bind(unit, t)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.generateMipmap(gl.TEXTURE_2D)
    }
  }
  const texture = surface(0),
    upload = surface(2),
    image = new Image()
  image.crossOrigin = 'anonymous'
  image.onload = () => upload(image)
  image.src = 'assets/surfaces.webp'
  function add(type, x, y, z, w, l, h, a, color, glow = 0, axis = 0) {
    const b = batches[type]
    let d = b.data
    let i = b.n * 12
    if (i >= d.length) {
      b.data = new Float32Array(d.length * 2)
      b.data.set(d)
      d = b.data
    }
    b.n++
    d[i++] = x
    d[i++] = y
    d[i++] = z
    d[i++] = a
    d[i++] = w
    d[i++] = l
    d[i++] = h
    d[i++] = axis
    d[i++] = ((color >> 16) & 255) / 255
    d[i++] = ((color >> 8) & 255) / 255
    d[i++] = (color & 255) / 255
    d[i] = glow
  }
  const lights = new Float32Array(16)
  function draw(v, radar = 26, fog = 1, g) {
    const low = v.reduced ?? canvas.width < v.w * 0.9
    const { map, fb, size } = low ? reduced : full
    const supersample = low
      ? 1
      : Math.max(1, Math.min(1.55, Math.sqrt(3100000 / (canvas.width * canvas.height))))
    target(Math.round(canvas.width * supersample), Math.round(canvas.height * supersample))
    pass.use()
    gl.bindVertexArray(vao)
    gl.enable(gl.DEPTH_TEST)
    gl.enable(gl.CULL_FACE)
    gl.uniform4f(u('cam'), (2 * v.scale) / v.w, (2 * v.scale) / v.h, radar, fog)
    gl.uniform4f(u('axes'), v.c, v.s, v.tilt, v.up)
    gl.uniform3f(
      u('eye'),
      v.eye.x,
      v.eye.y,
      fog ? Math.min(66, Math.max(v.w / v.scale, v.h / v.scale / v.tilt) * 0.78) : 6,
    )
    gl.uniform2f(u('env'), g.time, g.f)
    lights.fill(0)
    let count = 0
    if (fog)
      for (let j = g.fx.length - 1; j >= 0 && count < 16; j--) {
        const f = g.fx[j]
        if (!['blast', 'flash', 'boom'].includes(f.type)) continue
        lights[count++] = f.x
        lights[count++] = f.y
        lights[count++] = f.z + 1
        lights[count++] = ((f.type === 'flash' ? 1.9 : 4) * f.life) / f.max
      }
    gl.uniform4fv(u('bursts[0]'), lights)
    for (const depth of [true, false]) {
      gl.frontFace(depth ? gl.CCW : gl.CW)
      bind(1, depth ? null : map)
      gl.bindFramebuffer(gl.FRAMEBUFFER, depth ? fb : screen)
      gl.viewport(0, 0, depth ? size : width, depth ? size : height)
      gl.clearColor(0.033, 0.068, 0.099, 0)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniform1i(u('depthPass'), depth)
      for (const b of batches) {
        if (!b.n) continue
        gl.bindBuffer(gl.ARRAY_BUFFER, b.buffer)
        if (depth) gl.bufferData(gl.ARRAY_BUFFER, b.data, gl.DYNAMIC_DRAW, 0, b.n * 12)
        const skip = depth && b.data[11] === -1 ? 1 : 0
        for (let i = 2; i < 5; i++)
          gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, skip * 48 + (i - 2) * 16)
        if (b.n > skip) gl.drawArraysInstanced(gl.TRIANGLES, b.first, b.count, b.n - skip)
        if (!depth) b.n = 0
      }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.bindVertexArray(null)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.disable(gl.DEPTH_TEST)
    gl.disable(gl.CULL_FACE)
    post.use()
    gl.uniform2f(post.u('stepSize'), 1 / width, 1 / height)
    gl.uniform1f(post.u('pixels'), (v.scale * width) / v.w)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  return { add, draw, texture }
}
