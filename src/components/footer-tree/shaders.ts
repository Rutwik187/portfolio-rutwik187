// Positions on the disk are world coordinates, so the spacing, density and
// apparent speed of the trails all follow the perspective of the camera.
export const groundVertex = `
  varying vec2 disk;
  void main() {
    disk = position.xz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`

export const groundFragment = `
  uniform vec3 saffron;
  uniform float time;
  varying vec2 disk;

  float band(float x, float centre, float width) {
    float d = (x - centre) / width;
    return exp(-d * d);
  }

  float hash(float x) {
    return fract(sin(x * 17.129) * 4375.7423);
  }

  void main() {
    vec3 night = vec3(.0314, .0353, .0431);
    float r = length(disk);
    float a = atan(disk.y, disk.x);
    float pixel = max(fwidth(r), .0001);
    float front = smoothstep(-1., 1., sin(a));

    // A few filaments are almost continuous. The rest break up into
    // moving points as they pass the viewer in the foreground.
    float lane = r * 118.;
    float id = floor(lane);
    float seed = hash(id);
    float aa = smoothstep(.0018, .008, pixel);
    float line = 1. - smoothstep(.025, .17 + .3*aa, abs(fract(lane) - .5));
    float phase = a - time * (.045 + .12 * seed) + 25. * seed;
    float streak = .5 + .5 * sin(phase * 3. + cos(phase * 7. + seed));
    float grain = mix(.05 + 2.2 * seed * line * (.13 + streak), .34, aa);
    float dust = pow(max(0.,cos(phase * floor(300. + 320.*seed))), 5.);
    float dots = mix(line * (.085 + 2.6 * dust), .105, aa);
    float textureLight = mix(grain, dots, smoothstep(.77, 1.23, r));
    float pulse = .79 + .21 * cos(3. * a + time * .4 + 10. * r);
    vec3 blue = vec3(.095,.26,.62);
    vec3 ice = vec3(.69,.84,1.);
    vec3 ember = saffron * vec3(1.,.095,.085);
    vec3 glow =
        ice * (.32 * band(r, .168, .085))
      + saffron * (.62 * band(r,.305,.117))
      + ember * (1.08 * band(r,.502,.12))
      + blue * (.45 * band(r,.914,.181))
      + blue * (.04 * band(r,1.15,.38));
    vec3 ribbons =
        ice * (1.08 * band(r,.172,.040) + .53 * band(r,.225,.024))
      + vec3(1.,.83,.6) * (.89 * band(r,.276,.039) + .4 * band(r,.365,.022))
      + saffron * (.38 * band(r,.399,.062))
      + ember * (.92 * band(r,.488,.065) + .55 * band(r,.625,.009))
      + ice * (.64 * band(r,.779,.006) + 1.39 * band(r,.895,.027) + .4 * band(r,1.011,.017))
      + blue * (.79 * band(r,.89,.1) + .41 * band(r,1.064,.069) + .19 * band(r,1.24,.22));

    float filament = .5 + .5 * sin(223. * r + sin(27. * r) * 3.);
    filament = mix(filament,.5,smoothstep(.003,.015,pixel));
    vec3 energy = glow * (.25 + .46*filament + .73*textureLight)
      + ribbons * (.14 + .71*filament + 1.2*textureLight);
    float current = .5 + .5 * sin(a*4. - time*.65 + r*15.);
    float fringe = .5 + .5 * sin(r * 460. + sin(122.*r));
    vec3 glint = mix(ice, saffron, mix(step(.74,seed),.25,aa));
    float fine = band(r,.735,.055) + .5*band(r,1.13,.14) + band(r,.4,.09);
    energy += glint * fine * mix(pow(fringe,4.),.26,aa) * (.15 + .88*current) * (.11+.89*grain);
    energy += ice * (.74 + .65 * current) * band(r,.913,.012);
    energy += vec3(.56,.81,1.) * .22 * band(r,.92,.085) * (.4+.6*current);
    energy += vec3(.68,.82,1.) * .42 * band(r,.21,.11);
    energy += saffron * (.3+.8*mix(streak,.5,aa)) * band(r,.448,.008);
    energy += ice * (.28 + .46*front) * dots * mix(.05 + .95*seed*seed,.23,aa)
      * smoothstep(.62,1.22,r) * (1.-smoothstep(1.18,1.94,r));
    energy += (ice + saffron) * .28 * band(r,.102,.007);
    energy *= (.63 + .37 * front) * pulse;
    energy *= 1. - smoothstep(1.24, 1.68, r);
    energy *= smoothstep(.065,.155,r);
    vec3 color = night + 1. - exp(-energy * 1.6);
    gl_FragColor = vec4(color, 1.);
  }
`

export const woodVertex = `
  varying vec3 shade;
  uniform vec3 saffron;
  void main() {
    vec3 n = normalMatrix * normal;
    float rim = pow(1. - abs(n.z), 2.);
    float side = n.x * .5 + .5;
    vec3 light = mix(vec3(.32,.55,.95), saffron, side);
    shade = vec3(.031,.035,.049) + light * (.02 + .235*rim) * (.44 + .56 * abs(n.x));
    shade += vec3(.055,.044,.036)*max(0.,-n.y);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`

export const woodFragment = `
  varying vec3 shade;
  void main() { gl_FragColor = vec4(shade, 1.); }
`

export const lightsVertex = `
  uniform vec3 saffron;
  uniform float time;
  uniform float scale;
  attribute vec4 aLight;
  varying vec3 radiance;
  void main() {
    float seed = aLight.w;
    vec3 p = position;
    float breeze = time * .57 + p.x*13. + p.z*6.;
    p.x += smoothstep(.16,.45,p.y) * (.003 * sin(breeze) + .001 * cos(31. * seed + time));
    vec4 camera = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * camera;
    float depth = smoothstep(2.72, 3.65, -camera.z);
    float flicker = .78 + .22 * sin(73. * seed + time * (.7 + seed * 1.1));
    float sparkle = pow(max(0., sin(62. * seed + time * .63)), 20.);
    float warmth = aLight.y;
    vec3 cool = mix(vec3(.29,.48,.93), vec3(.78,.92,1.),seed);
    vec3 warm = mix(saffron * vec3(1., .39, .3), vec3(1.,.84,.65),seed*seed);
    vec3 light = mix(cool, warm, smoothstep(.42,.62,warmth));
    float size = aLight.x;
    float gleam = smoothstep(2.4, 3.4, size);
    light += (.13 + .7 * sparkle) * gleam * vec3(1.,.87,.77);
    size *= 1. + gleam * .42;
    radiance = light * aLight.z * (1. - .63 * depth) * (flicker + .68 * sparkle) * (1. - .41 * smoothstep(.2,.49,p.y));
    gl_PointSize = max(2., scale * (3.2 / -camera.z) * size * (1. + .2 * sparkle));
  }
`
export const lightsFragment = `
  varying vec3 radiance;
  void main() {
    vec2 uv = 2. * gl_PointCoord - 1.;
    float r2 = dot(uv,uv);
    float glow = 1.55*exp(-r2 * 19.) + .16*exp(-r2*3.5);
    gl_FragColor = vec4(radiance * glow, 1.);
  }
`
