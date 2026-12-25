export const groundVertex = `
  varying vec2 frame;
  void main() {
    frame = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`

export const groundFragment = `
  uniform sampler2D painting;
  uniform vec3 saffron;
  uniform vec2 root;
  uniform float aspect;
  uniform bool portrait;
  uniform float time;
  varying vec2 frame;

  float band(float x, float width) {
    float d = x / width;
    return exp(-d * d);
  }

  // The reflected light breaks into fine arcs across the surface.
  float trail(float r, float angle, float width, float speed) {
    float phase = angle - speed * time;
    float light = .5 + .5 * sin(3.*phase + sin(phase*5.));
    return band(r, width) * (.12 + .88 * light*light)
      + .18 * band(r, width*4.) * (.4 + .6 * sin(phase * 2. + 1.));
  }

  void main() {
    vec3 image = texture2D(painting, frame).rgb;
    vec2 p = (frame - root) * vec2(aspect, 1.);
    vec3 ice = vec3(.48, .74, 1.);
    vec3 sun = mix(saffron, vec3(1.), .36);

    // Use the same angle as the etched light. Separate only the edges of
    // the rays so the sky and the hills keep their original colours.
    float x = frame.x * aspect;
    float y = 1. - frame.y;
    float ray = x - y * (portrait ? .78 : 1.2);
    float stripe = ray - .07 + .006*sin(.16*time);
    vec3 spectrum = vec3(band(stripe-.013,.013), band(stripe,.014), band(stripe+.013,.012));
    float shafts = .48 * band(ray,.038) + .3 * band(ray-.14,.012) + .16 * band(ray+.055,.006);
    float veil = (1. - smoothstep(.1,.73,y)) * (.85 + .15*sin(time*.5));
    image += (sun * shafts * .29 + spectrum * .083) * veil;
    vec2 halo = (p - vec2(-.03,.32)) * vec2(portrait ? 4. : 2.7, 3.8);
    image += vec3(.06,.085,.12) * exp(-dot(halo,halo));

    if (abs(p.y) < .105) {
      vec2 disk = p / (portrait ? vec2(.45, .032) : vec2(.89, .054));
      float r = length(disk);
      float a = atan(disk.y,disk.x);
      float ripple = sin(p.y*1030. + sin(77.*p.x+time)*.62 + time*.39);
      // Occlude the trails at the silhouettes in front of the lake.
      float figures = 1. - smoothstep(.048,.084,abs(p.x + (portrait ? .116 : .171)));
      float water = mix(1., smoothstep(.25,.53,image.r), figures);
      water *= 1. - smoothstep(.84,1.,r);
      float inner = trail(r-.28,a,.017,.24) + .46*trail(r-.35,a+2.,.008,.15);
      float outer = trail(r-.78,a,.011,-.17) + .43*trail(r-.84,a+1.,.008,-.11);
      vec3 red = saffron * vec3(1.,.28,.3);
      vec3 rings = sun * inner + ice * outer + red * trail(r-.52,a,.018,.18);
      rings += ice * .16 * band(r-.79,.087) + red * .21 * band(r-.47,.11);
      rings += sun * .41 * band(r-.14,.062);
      float shadow = band(p.x + ripple*.007, .028 + .24*abs(p.y)) * step(p.y,0.);
      vec3 lake = image * (1. - .64*band(r,.76) - .25*shadow);
      lake += rings * (.74 + .16*ripple);
      lake += sun * (.16 + .16*ripple) * band(p.x,.072) * band(p.y,.055);
      float island = length(vec2(p.x, (p.y + .003)*9.)) + .003*ripple;
      lake = mix(vec3(.056,.037,.029), lake, smoothstep(.06, .123, island));
      image = mix(image,lake,water);
    }
    gl_FragColor = vec4(image,1.);
  }
`

export const woodVertex = `
  varying vec3 shade;
  uniform vec3 saffron;
  void main() {
    vec3 n = normalize(normalMatrix * normal);
    float rim = pow(1. - abs(n.z), 2.);
    vec3 light = mix(vec3(.32,.55,.95), saffron, .5 - .5*n.x);
    shade = vec3(.042,.033,.037) + light * (.032 + .23*rim) * (.38 + .62 * abs(n.x));
    float grain = sin(2413.*position.x + 211.*position.y + sin(position.y*79.)*6.);
    shade += vec3(.075,.048,.032)*max(0.,-n.y);
    shade *= .88 + .18*grain;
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
  varying float gleam;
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
    vec3 cool = mix(vec3(.28,.57,.98), vec3(.78,.92,1.),seed);
    vec3 warm = mix(saffron * vec3(1., .64, .39), vec3(1.,.84,.65),seed*seed);
    vec3 light = mix(cool, warm, smoothstep(.25,.45,aLight.y));
    float size = aLight.x;
    gleam = smoothstep(2.65, 3.5, size);
    light += (.13 + .7 * sparkle) * gleam * vec3(1.,.87,.77);
    size *= 1. + gleam * .66;
    radiance = light * aLight.z * (1. - .63 * depth) * (flicker + .68 * sparkle);
    gl_PointSize = max(1.5, scale * (3.2 / -camera.z) * size * (1. + .2 * sparkle));
  }
`
export const lightsFragment = `
  varying vec3 radiance;
  varying float gleam;
  void main() {
    vec2 uv = 2. * gl_PointCoord - 1.;
    float r2 = dot(uv,uv);
    float glow = 1.7*exp(-r2 * 23.) + .15*exp(-r2*4.5);
    float cross = exp(-min(uv.x*uv.x,uv.y*uv.y)*340.) * max(0., 1. - r2);
    gl_FragColor = vec4(radiance * (glow + gleam*cross), 1.);
  }
`
