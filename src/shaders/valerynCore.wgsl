import { rotate2d } from "@vgpu/wgsl-std/math";

struct Params {
  mouse: vec2f,
  texel: vec2f,
  time: f32,
  hover: f32,
  scroll: f32,
  reduced: f32,
}

@group(0) @binding(0) var<uniform> params: Params;

// Smooth minimum for sculptural joins
fn smin(a: f32, b: f32, k: f32) -> f32 {
  let h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

// Chamfered box SDF
fn sdRoundBox(p: vec3f, b: vec3f, r: f32) -> f32 {
  let q = abs(p) - b + vec3f(r);
  return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

// Smooth slender torus SDF
fn sdTorus(p: vec3f, radius: f32, tube: f32) -> f32 {
  let q = vec2f(length(p.xz) - radius, p.y);
  return length(q) - tube;
}

// Precision beveled rectangular caliper band SDF
fn sdMachinedRing(p: vec3f, radius: f32, width: f32, height: f32, bevel: f32) -> f32 {
  let q = abs(vec2f(length(p.xz) - radius, p.y)) - vec2f(width, height);
  return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - bevel;
}

// Faceted architectural octahedron
fn sdOctahedron(p: vec3f, s: f32) -> f32 {
  let q = abs(p);
  return (q.x + q.y + q.z - s) * 0.57735027;
}

fn hash31(p: vec3f) -> f32 {
  var q = fract(p * 0.1031);
  q += dot(q, q.zyx + 31.32);
  return fract((q.x + q.y) * q.z);
}

fn noise3(x: vec3f) -> f32 {
  let i = floor(x);
  let f = fract(x);
  let u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash31(i + vec3f(0.0, 0.0, 0.0)), hash31(i + vec3f(1.0, 0.0, 0.0)), u.x),
      mix(hash31(i + vec3f(0.0, 1.0, 0.0)), hash31(i + vec3f(1.0, 1.0, 0.0)), u.x),
      u.y
    ),
    mix(
      mix(hash31(i + vec3f(0.0, 0.0, 1.0)), hash31(i + vec3f(1.0, 0.0, 1.0)), u.x),
      mix(hash31(i + vec3f(0.0, 1.0, 1.0)), hash31(i + vec3f(1.0, 1.0, 1.0)), u.x),
      u.y
    ),
    u.z
  );
}

// Studio softbox reflection environment for high-contrast bullion champagne gold & obsidian glass
fn sampleStudioEnv(refl: vec3f) -> vec3f {
  let dir = normalize(refl);
  // Warm key softbox upper-right
  let keyBand = smoothstep(0.45, 0.92, dot(dir, normalize(vec3f(0.55, 0.72, 0.42))));
  // Cool silk rim strip upper-left
  let rimBand = smoothstep(0.58, 0.96, dot(dir, normalize(vec3f(-0.78, 0.44, -0.45))));
  // Horizon studio bounce strip
  let horizonGlow = exp(-abs(dir.y - 0.08) * 9.5) * smoothstep(-0.2, 0.8, dir.z);
  // Crisp deep void in other directions for metallic contrast
  var env = vec3f(0.015, 0.013, 0.011);
  env += vec3f(1.65, 1.32, 0.88) * pow(keyBand, 2.2);
  env += vec3f(0.42, 0.46, 0.54) * pow(rimBand, 2.5);
  env += vec3f(0.48, 0.36, 0.22) * horizonGlow;
  return env;
}

// Scene map returns: x = SDF distance, y = material id, z = local pattern coordinate
// mat: 1.0 twisted obsidian monolith core, 2.0 brushed champagne armillary/nodes, 3.0 radiant keystone, 4.0 datum ring floor
fn mapScene(pos: vec3f) -> vec3f {
  let anim = mix(1.0, 0.0, params.reduced);
  let t = params.time * 0.34 * anim;

  // Slightly elevated sculpture center so bottom/top overlay captions sit cleanly in void
  let cPos = pos - vec3f(0.0, 0.04, 0.0);

  // 1. Central Twisted Obsidian Architectural Spine (monolithic sculptural obelisk)
  var pCore = cPos;
  let coreBob = sin(t * 0.9) * 0.028;
  pCore.y -= coreBob;
  // Architectural subtle helical torsion along Y-axis
  let twistAngle = pCore.y * 0.68 + t * 0.24 + params.hover * 0.12;
  let coreXZ = rotate2d(pCore.xz, twistAngle);
  pCore = vec3f(coreXZ.x, pCore.y, coreXZ.y);
  // Subtle recessed architectural waist channel (no harsh break)
  let waist = 1.0 - 0.12 * exp(-pCore.y * pCore.y * 9.0);
  let dCore = sdRoundBox(pCore, vec3f(0.21 * waist, 0.70, 0.21 * waist), 0.026);

  // Two flanking architectural obsidian fins floating symmetrically in helical balance
  var pFin = pCore;
  pFin.x = abs(pFin.x) - 0.31;
  let dFins = sdRoundBox(pFin, vec3f(0.036, 0.48, 0.125), 0.012);

  let dObsidian = smin(dCore, dFins, 0.025);
  var res = vec3f(dObsidian, 1.0, pCore.y);

  // Precision inlaid champagne datum ring embracing the core waist chamfer
  let dCollar = sdMachinedRing(vec3f(pCore.x, pCore.y - 0.02, pCore.z), 0.242, 0.011, 0.008, 0.0025);
  if (dCollar < res.x) {
    res = vec3f(dCollar, 2.0, atan2(pCore.z, pCore.x));
  }

  // 2. Interlocking Champagne Gold Armillary Caliper Rings
  // Ring A — Outer machined brass meridian ring
  var rA = cPos;
  let rAyz = rotate2d(rA.yz, 0.52 + sin(t * 0.42) * 0.18 + params.hover * 0.08);
  rA = vec3f(rA.x, rAyz.x, rAyz.y);
  let rAxz = rotate2d(rA.xz, t * 0.32);
  rA = vec3f(rAxz.x, rA.y, rAxz.y);
  let angleA = atan2(rA.z, rA.x);
  let ticksA = smoothstep(0.76, 0.99, cos(angleA * 48.0)) * 0.0014;
  let dRingA = sdMachinedRing(rA, 0.96, 0.019 - ticksA, 0.011, 0.004);
  if (dRingA < res.x) {
    res = vec3f(dRingA, 2.0, angleA);
  }

  // Ring B — Orthogonal architectural inclination ring
  var rB = cPos;
  let rBxy = rotate2d(rB.xy, -0.78 - t * 0.24);
  rB = vec3f(rBxy.x, rBxy.y, rB.z);
  let rByz = rotate2d(rB.yz, 0.46 + cos(t * 0.36) * 0.22);
  rB = vec3f(rB.x, rByz.x, rByz.y);
  let angleB = atan2(rB.z, rB.x);
  let ticksB = smoothstep(0.80, 0.99, cos(angleB * 36.0)) * 0.0012;
  let dRingB = sdMachinedRing(rB, 0.80, 0.015 - ticksB, 0.009, 0.004);
  if (dRingB < res.x) {
    res = vec3f(dRingB, 2.0, angleB);
  }

  // Ring C — Equatorial chronometer halo + 12 polar precision index ticks
  var rC = cPos;
  let rCyz = rotate2d(rC.yz, -0.22);
  rC = vec3f(rC.x, rCyz.x, rCyz.y);
  let rCxz = rotate2d(rC.xz, -t * 0.18);
  rC = vec3f(rCxz.x, rC.y, rCxz.y);
  let dRingC = sdTorus(rC, 1.12, 0.0085);
  if (dRingC < res.x) {
    res = vec3f(dRingC, 2.0, atan2(rC.z, rC.x));
  }

  // Polar angular repetition for 12 suspended champagne hour-index calibration pins on Ring C
  let sector = 0.52359877; // 2*PI / 12
  let ang = atan2(rC.z, rC.x);
  let repAng = (fract(ang / sector + 0.5) - 0.5) * sector;
  let rad = length(rC.xz);
  let pPin = vec3f(rad - 1.12, rC.y, sin(repAng) * rad);
  let dPins = sdRoundBox(pPin, vec3f(0.020, 0.011, 0.0065), 0.0025);
  if (dPins < res.x) {
    res = vec3f(dPins, 2.0, ang);
  }

  // 3. Suspended Chamfered Champagne Keystone Octahedron floating within crown
  var pKey = cPos - vec3f(0.0, 0.88 + sin(t * 1.1) * 0.03, 0.0);
  let kxz = rotate2d(pKey.xz, t * 0.58);
  pKey = vec3f(kxz.x, pKey.y, kxz.y);
  pKey.y *= 0.72;
  let dKeystone = sdOctahedron(pKey, 0.11) - 0.006;
  if (dKeystone < res.x) {
    res = vec3f(dKeystone, 3.0, length(pKey));
  }

  // 4. Recessed Architectural Reflective Plinth Plane (far enough below to keep generous void)
  let dFloor = pos.y + 1.28;
  if (dFloor < res.x) {
    res = vec3f(dFloor, 4.0, 0.0);
  }

  return res;
}

fn calcNormal(p: vec3f) -> vec3f {
  let e = vec2f(0.001, -0.001);
  return normalize(
    e.xyy * mapScene(p + e.xyy).x +
    e.yyx * mapScene(p + e.yyx).x +
    e.yxy * mapScene(p + e.yxy).x +
    e.xxx * mapScene(p + e.xxx).x
  );
}

fn calcSoftShadow(ro: vec3f, rd: vec3f) -> f32 {
  var res = 1.0;
  var t = 0.04;
  for (var i = 0; i < 12; i = i + 1) {
    let h = mapScene(ro + rd * t).x;
    res = min(res, 12.0 * max(h, 0.0) / t);
    t += clamp(h, 0.03, 0.28);
    if (res < 0.02 || t > 3.6) {
      break;
    }
  }
  return clamp(res, 0.0, 1.0);
}

fn calcAO(pos: vec3f, nor: vec3f) -> f32 {
  var occ = 0.0;
  var sca = 1.0;
  for (var i = 0; i < 5; i = i + 1) {
    let h = 0.025 + 0.07 * f32(i);
    let d = mapScene(pos + h * nor).x;
    occ += (h - d) * sca;
    sca *= 0.72;
  }
  return clamp(1.0 - 2.4 * occ, 0.0, 1.0);
}

fn acesToneMap(x: vec3f) -> vec3f {
  let a = 2.51;
  let b = 0.03;
  let c = 2.43;
  let d = 0.59;
  let e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), vec3f(0.0), vec3f(1.0));
}

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let res = vec2f(1.0 / max(params.texel.x, 1e-5), 1.0 / max(params.texel.y, 1e-5));
  let aspect = res.x / res.y;
  let p = vec2f((uv.x - 0.5) * aspect, 0.5 - uv.y);

  // Generous architectural distance so full 3D caliper silhouette breathes cleanly in void
  let anim = mix(1.0, 0.0, params.reduced);
  let m = (params.mouse - vec2f(0.5)) * vec2f(1.0, -1.0);
  let yaw = m.x * 0.78 + sin(params.time * 0.12 * anim) * 0.22;
  let pitch = 0.22 + m.y * 0.34;
  let camDist = 5.72 - params.hover * 0.20;

  let ro = vec3f(
    sin(yaw) * cos(pitch) * camDist,
    sin(pitch) * camDist + 0.08,
    cos(yaw) * cos(pitch) * camDist
  );
  let lookTarget = vec3f(0.0, 0.04, 0.0);
  let ww = normalize(lookTarget - ro);
  let uu = normalize(cross(ww, vec3f(0.0, 1.0, 0.0)));
  let vv = cross(uu, ww);
  let rd = normalize(p.x * uu + p.y * vv + 2.05 * ww);

  // Deep obsidian void backdrop so background melts invisibly into #080706 card surface
  let champagneCore = vec3f(0.91, 0.74, 0.52);
  let champagneHi = vec3f(1.00, 0.90, 0.76);
  let slateRim = vec3f(0.36, 0.42, 0.52);

  let centerGlow = exp(-dot(p, p) * 5.2);
  var col = vec3f(0.0018, 0.0015, 0.0013) + vec3f(0.013, 0.0095, 0.006) * centerGlow;

  var t = 0.0;
  var hit = vec3f(-1.0);
  for (var i = 0; i < 84; i = i + 1) {
    let cur = ro + rd * t;
    let d = mapScene(cur);
    if (d.x < 0.0009) {
      hit = vec3f(t, d.y, d.z);
      break;
    }
    t += d.x * 0.82;
    if (t > 10.5) {
      break;
    }
  }

  // Subtle pinpoint halo behind upper keystone
  let keystonePos = vec3f(0.0, 0.92 + sin(params.time * 0.34 * 1.1 * anim) * 0.03, 0.0);
  let coreDist = length(cross(rd, keystonePos - ro));
  col += champagneCore * exp(-coreDist * 5.8) * (0.11 + 0.07 * params.hover);

  if (hit.x > 0.0) {
    let pos = ro + rd * hit.x;
    let nor = calcNormal(pos);
    let viewDir = -rd;
    let reflDir = reflect(rd, nor);
    let matId = hit.y;

    let keyDir = normalize(vec3f(0.65, 0.78, 0.55));
    let rimDir = normalize(vec3f(-0.82, 0.38, -0.52));
    let coreVec = keystonePos - pos;
    let coreDistSq = max(dot(coreVec, coreVec), 0.16);
    let coreDir = normalize(coreVec);

    let ao = calcAO(pos, nor);
    let sha = calcSoftShadow(pos + nor * 0.004, keyDir);

    let ndlKey = max(dot(nor, keyDir), 0.0);
    let ndlRim = max(dot(nor, rimDir), 0.0);
    let ndlCore = max(dot(nor, coreDir), 0.0);
    let fresnel = pow(clamp(1.0 - max(dot(nor, viewDir), 0.0), 0.0, 1.0), 4.5);

    var albedo = vec3f(0.008, 0.007, 0.006);
    var rough = 0.20;
    var metalness = 0.10;
    var emission = vec3f(0.0);

    if (matId < 1.5) {
      // 1.0 — Honed Obsidian Core with silky dark stone grain
      let micro = noise3(pos * 9.0 + vec3f(0.0, params.time * 0.02 * anim, 0.0));
      albedo = mix(vec3f(0.005, 0.0045, 0.004), vec3f(0.015, 0.012, 0.010), micro);
      rough = 0.16;
      metalness = 0.24;
    } else if (matId < 2.5) {
      // 2.0 — Brushed Champagne Bullion Rings, Waist Collar & Index Pins
      let brushed = sin(hit.z * 120.0) * 0.05;
      albedo = mix(vec3f(0.66, 0.50, 0.31), champagneHi, 0.45 + brushed);
      rough = 0.14;
      metalness = 0.96;
    } else if (matId < 3.5) {
      // 3.0 — Metallic Brushed Champagne Keystone Crown (driven by crisp facet HDR reflection)
      albedo = mix(vec3f(0.72, 0.55, 0.34), champagneHi, 0.6);
      rough = 0.07;
      metalness = 0.98;
      emission = champagneCore * (0.14 + 0.12 * params.hover) * (0.35 + 0.65 * fresnel);
    } else {
      // 4.0 — Honed Black Mirror Plinth dissolving rapidly before any horizon seam forms
      let rFloor = length(pos.xz);
      let ringDist = min(abs(rFloor - 1.15), abs(rFloor - 1.65));
      let datumRing = 1.0 - smoothstep(0.0, 0.008, ringDist);
      let gx = abs(fract(pos.x * 1.35 - 0.5) - 0.5) / 0.010;
      let gz = abs(fract(pos.z * 1.35 - 0.5) - 0.5) / 0.010;
      let crosshair = 1.0 - min(min(gx, gz), 1.0);
      let floorFade = exp(-rFloor * 1.48);
      albedo = vec3f(0.003, 0.0028, 0.0025);
      emission += champagneCore * (datumRing * 0.26 + crosshair * 0.07) * floorFade;
      rough = 0.24;
      metalness = 0.30;
    }

    let envSpec = sampleStudioEnv(reflDir);
    let hKey = normalize(keyDir + viewDir);
    let hCore = normalize(coreDir + viewDir);
    let shininess = mix(170.0, 18.0, rough);
    let specKey = pow(max(dot(nor, hKey), 0.0), shininess);
    let specCore = pow(max(dot(nor, hCore), 0.0), 40.0);

    let F0 = mix(vec3f(0.045), albedo, metalness);
    let F = F0 + (1.0 - F0) * fresnel;

    // Direct studio diffuse + high-contrast HDR metallic reflection
    var surfaceCol = albedo * (1.0 - metalness) * (
      champagneHi * ndlKey * (0.20 + 0.80 * sha) * 1.2 +
      slateRim * ndlRim * 0.28 +
      champagneCore * (ndlCore / (1.0 + coreDistSq * 2.5)) * 1.0 +
      vec3f(0.010, 0.009, 0.008) * ao
    );

    surfaceCol += F * envSpec * mix(0.28, 1.08, metalness) * (0.35 + 0.65 * ao);
    surfaceCol += F * champagneHi * specKey * (0.25 + 0.75 * sha) * 1.15;
    surfaceCol += F * champagneCore * (specCore / (1.0 + coreDistSq * 1.8)) * 0.75;
    surfaceCol += emission;

    // Seamless studio cyclorama dissolve (no visible floor horizon line)
    let distFog = exp(-0.24 * max(hit.x - 4.4, 0.0) * max(hit.x - 4.4, 0.0));
    col = mix(vec3f(0.0018, 0.0015, 0.0013) + vec3f(0.013, 0.0095, 0.006) * centerGlow, surfaceCol, distFog);
  }

  // Deep radial vignette matching #080706 surround seamlessly
  let edgeVig = 1.0 - smoothstep(0.32, 0.98, length(p * vec2f(0.92, 0.76)));
  col *= mix(0.35, 1.0, edgeVig);

  col = acesToneMap(col);
  col = pow(col, vec3f(1.0 / 2.2));

  let dither = (hash31(vec3f(uv * res, fract(params.time) * 60.0)) - 0.5) / 255.0;
  col = clamp(col + dither, vec3f(0.0), vec3f(1.0));

  return vec4f(col, 1.0);
}
