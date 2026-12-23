/**
 * Draws one logo made of moulded pieces, lit from above, optionally behind reeded glass.
 * Every logo is described with five pieces in a box one unit wide (y points down), so any logo can turn into
 * any other: piece 0 is always the gold one. A logo with fewer pieces lays the spare ones exactly on top of
 * each other.
 */
export const vertex = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`

export const fragment = `
precision highp float;
uniform vec2 res;        // canvas size, device pixels
uniform float px;        // device pixels per css pixel
uniform vec2 at;         // middle of the logo, css pixels from the top left
uniform float size;      // width of the logo's box, css pixels
uniform float turn;      // rotation, radians
uniform vec2 tilt;       // lean towards the pointer
uniform vec2 lamp;       // where the light has moved to
uniform float reed;      // 0 clear, 1 behind reeded glass
uniform float flute;     // width of one flute, css pixels
uniform vec4 veil;       // fades the picture out behind words: along x (xy) or y (zw)
uniform float show;      // overall strength
uniform int from, to;
uniform float t;         // 0 = from, 1 = to
uniform vec4 kick[5];    // each piece's own move: x, y, turn, scale

const vec3 BG = vec3(.0314, .0471, .102);

float smax(float a, float b, float k){ float h = max(k - abs(a - b), 0.) / k; return max(a, b) + h*h*k*.25; }
float smin(float a, float b, float k){ return -smax(-a, -b, k); }
/* box with its own radius per corner: top left, top right, bottom right, bottom left */
float box(vec2 p, vec2 b, vec4 r){
  float c = p.x > 0. ? (p.y > 0. ? r.z : r.y) : (p.y > 0. ? r.w : r.x);
  vec2 q = abs(p) - b + c;
  return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - c;
}
float bar(vec2 p){ return smax(box(p - vec2(.2, 0.), vec2(.3416, .4687), vec4(.27)), p.x - .1416, .07); }
float dee(vec2 p, float w){ return box(p, vec2(w, .141), vec4(.06, .14, .14, .06)); }
float flap(vec2 p){ return smax(box(p - vec2(0., .2), vec2(.4687, .3113), vec4(.2)), p.y - .1113, .08); }
float wallet(vec2 p){
  float d = box(p, vec2(.4775, .298), vec4(.045, .045, .2, .2));
  float hole = box(p - vec2(.36, -.037), vec2(.302, .195), vec4(.194, .02, .02, .194));
  return smax(d, -hole, .05);
}
float shackle(vec2 p){
  p.y -= .107;
  float d = abs(length(vec2(p.x, min(p.y, 0.))) - .21) - .085;
  return smax(d, p.y - .0815, .07);
}
float lockBody(vec2 p){ return box(p, vec2(.4336, .2666), vec4(.075, .075, .25, .25)); }
float stump(vec2 p){ return box(p, vec2(.1, .288), vec4(.07, .07, .098, .098)); }
float bell(vec2 p){
  float dome = box(p - vec2(0., .1), vec2(.343, .4555), vec4(.342, .342, .04, .04));
  dome = smax(dome, p.y - .3, .05);
  float foot = box(p - vec2(0., .288), vec2(.4258, .067), vec4(.06, .06, .064, .064));
  return smin(dome, foot, .16);
}
float clapper(vec2 p){
  return smax(box(p, vec2(.1875, .1015), vec4(.06, .06, .09, .09)), length(p + vec2(0., .11)) - .2115, .03);
}

/* Logos: 0 Eternivity, 1 wallet, 2 padlock, 3 stumps, 4 bell */
float piece(int logo, int i, vec2 p){
  if (logo == 0) return i == 0 ? bar(p) : dee(p, i == 2 || i == 4 ? .198 : .258);
  if (logo == 1) return i == 0 ? box(p, vec2(.1806, .1396), vec4(.138, .06, .06, .138)) : i == 1 ? flap(p) : wallet(p);
  if (logo == 2) return i == 0 ? shackle(p) : lockBody(p);
  if (logo == 3) return i == 0 ? box(p, vec2(.2793, .1015), vec4(.1, .06, .06, .1)) : i == 1 ? length(p) - .1685 : stump(p);
  return i == 0 ? clapper(p) : bell(p);
}
vec2 middle(int logo, int i){
  if (logo == 0) return i == 0 ? vec2(-.288, 0.) : i == 1 ? vec2(.17, -.337) : i == 3 ? vec2(.17, .337) : vec2(.11, 0.);
  if (logo == 1) return i == 0 ? vec2(.298, .1) : i == 1 ? vec2(0., -.326) : vec2(0., .14);
  if (logo == 2) return i == 0 ? vec2(0., -.29) : vec2(0., .212);
  if (logo == 3) return i == 0 ? vec2(-.197, -.258) : i == 1 ? vec2(.309, -.308) : vec2(i == 2 ? -.373 : i == 3 ? -.107 : .16, .1885);
  return i == 0 ? vec2(0., .377) : vec2(0., -.123);
}
vec3 paint(int logo, int i){
  if (i == 0) return vec3(.86, .58, .19);
  if (logo == 0) return i == 1 ? vec3(.10, .32, .93) : i == 3 ? vec3(.47, .76, .14) : vec3(.05, .67, .59);
  if (logo == 1) return vec3(.47, .76, .14);
  if (logo == 2) return vec3(.08, .30, .92);
  if (logo == 3) return vec3(.93, .17, .12);
  return vec3(.05, .67, .59);
}
/* Rounded edge: how far in the piece turns flat */
float edge(int logo, int i){
  if (logo == 3) return i == 1 ? .1685 : i == 0 ? .075 : .07;
  return i == 0 ? .085 : .062;
}

float softbox(vec2 p, vec2 b, float s){ vec2 d = abs(p) - b; return smoothstep(s, -s, max(d.x, d.y)); }

mat2 rot(float a){ float s = sin(a), c = cos(a); return mat2(c, s, -s, c); }

void main(){
  vec2 c = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / px;   // css pixels
  vec2 page = c;
  float f = fract(c.x / flute) - .5;
  float lens = c.x - f * flute + sin(f * 3.14159) * flute * 1.9;
  c.x = mix(c.x, lens, reed);

  vec3 col = BG;
  vec2 q = (c - at) / size;
  float far = length(q);

  /* Coloured light the pieces throw on the wall behind */
  vec3 wash = mix(paint(from, 2), paint(to, 2), t);
  vec3 gold = vec3(.86, .58, .19);
  float g1 = exp(-3.2 * dot(q - vec2(.12, .05), q - vec2(.12, .05)));
  float g2 = exp(-6. * dot(q + vec2(.3, .05), q + vec2(.3, .05)));
  col += (wash * g1 * .17 + gold * g2 * .07);

  if (far < 1.15) {
    q = rot(-turn) * q;
    q /= 1. + dot(q, tilt);                                      // leans in perspective
    float soft = mix(1.1, 3.4, reed) / size;
    float busy = sin(t * 3.14159);

    for (int n = 0; n < 5; n++) {
      int i = n == 0 ? 2 : n == 1 ? 3 : n == 2 ? 4 : n == 3 ? 1 : 0;
      vec4 k = i == 0 ? kick[0] : i == 1 ? kick[1] : i == 2 ? kick[2] : i == 3 ? kick[3] : kick[4];
      float fi = float(i);
      float m = smoothstep(0., 1., clamp(t * 1.32 - fi * .08, 0., 1.));
      float mid = sin(m * 3.14159);
      vec2 o = mix(middle(from, i), middle(to, i), m);
      o = rot(mid * .5) * o * (1. + mid * .28) + k.xy;            // swings out and round on its way
      vec2 p = rot(-(k.z + mid * (fi - 2.) * .35)) * (q - o) / (1. + k.w);

      if (dot(p, p) > .55) continue;
      float d = mix(piece(from, i, p), piece(to, i, p), m);
      if (d > .2) continue;

      /* Shade on whatever is behind */
      float sh = mix(piece(from, i, p - vec2(.012, .05)), piece(to, i, p - vec2(.012, .05)), m);
      col *= 1. - .42 * smoothstep(.07, -.04, sh);
      if (d > soft) continue;

      vec2 e = vec2(.004, 0.);
      vec2 grad = vec2(
        mix(piece(from, i, p + e.xy), piece(to, i, p + e.xy), m) - mix(piece(from, i, p - e.xy), piece(to, i, p - e.xy), m),
        mix(piece(from, i, p + e.yx), piece(to, i, p + e.yx), m) - mix(piece(from, i, p - e.yx), piece(to, i, p - e.yx), m));
      grad /= max(length(grad), .0001);
      float w = mix(edge(from, i), edge(to, i), m);
      float b = clamp(-d / w, 0., 1.);
      float s = (1. - b);
      vec2 nx = grad * s + p * .32 * b;                           // a very slightly domed face
      nx += tilt * .9;
      nx = nx / max(1., length(nx) * 1.001);
      vec3 N = vec3(nx, sqrt(max(0., 1. - dot(nx, nx))));
      vec3 R = vec3(2. * N.z * N.xy, 2. * N.z * N.z - 1.);
      vec2 r = R.xy - lamp;

      vec3 base = mix(paint(from, i), paint(to, i), m);
      float up = clamp(.5 - p.y / .62, 0., 1.);
      float key = clamp(dot(N, normalize(vec3(-.32, -.72, .62))), 0., 1.);

      /* What the glossy surface mirrors: a window overhead, a strip each side, a low card */
      float win = softbox(r - vec2(-.06, -.64), vec2(.52, .15), .05);
      float ball = (from == 3 && i == 1 ? 1. - m : 0.) + (to == 3 && i == 1 ? m : 0.);
      float side = softbox(r - vec2(.70, .02), vec2(.05, .46), .035) + .7 * softbox(r - vec2(-.74, .0), vec2(.045, .5), .035);
      float low = softbox(r - vec2(0., .82), vec2(.42, .05), .05);
      float sheen = softbox(vec2(R.x - lamp.x + .03, R.y - lamp.y + .165), vec2(.24, .085), .035) * b;

      vec3 body;
      if (i == 0) {
        vec2 g = p / mix(from == 0 ? vec2(.14, .47) : vec2(.19, .12), to == 0 ? vec2(.14, .47) : vec2(.19, .12), m) - lamp * 1.6;
        float band = softbox(g - vec2(.34, .0), vec2(.13, .5), .16) * b;
        float dark = softbox(g - vec2(-.36, .28), vec2(.07, .3), .3) * b;
        body = base * (.5 + .74 * key + .16 * up);
        body = mix(body, vec3(.40, .20, .03), dark * .62 + .5 * low);
        body = mix(body, vec3(1., .95, .76), clamp(win * .95 + side * .8 + band * .72, 0., 1.));
        body += vec3(.25, .13, .02) * pow(s, 3.) * .5;
      } else {
        body = base * (.30 + .66 * key + .30 * up);
        body = mix(body, base * .24, pow(clamp(N.y, 0., 1.), 1.6) * .85);   // underside
        body = mix(body, vec3(1.), .13 * up * b);
        win = mix(win, softbox(N.xy - lamp * .5 - vec2(-.2, -.42), vec2(.22, .1), .06) * 1.15, ball);
        body += vec3(1.) * (win * .58 + side * .5 * (1. - ball) + sheen * .22 * (1. - ball));
        body += base * low * .7 * (1. - ball);
      }

      /* Marks cut into the body: the keyhole and the tick */
      if (i == 2 || i == 3 || i == 4 || i == 1) {
        float lk = (from == 2 ? 1. - m : 0.) + (to == 2 ? m : 0.);
        float bl = (from == 4 ? 1. - m : 0.) + (to == 4 ? m : 0.);
        if (lk > .6) {
          float h = min(length(p + vec2(0., .056)) - .078, max(abs(p.x) - .034, abs(p.y - .04) - .08));
          float a = smoothstep(soft, -soft, h) * smoothstep(.6, .95, lk);
          body = mix(body, vec3(.0, .055, .33) * (1. + .9 * smoothstep(-.02, .0, h)), a);
        }
        if (bl > .6) {
          vec2 v = p - vec2(-.045, .092);
          vec2 u = rot(.785) * v;
          float h = min(max(abs(u.x) - .034, abs(u.y + .05) - .084), max(abs(u.y) - .034, abs(u.x - .123) - .157));
          h = min(max(abs(v.x + v.y) * .7071 - .034, abs((v.x - v.y) * .7071 - .123) - .157),
                  max(abs(v.x - v.y) * .7071 - .034, abs((v.x + v.y) * .7071 + .052) - .086));
          float a = smoothstep(soft, -soft, h) * smoothstep(.6, .95, bl);
          body = mix(body, vec3(.0, .19, .165) * (1. + .6 * smoothstep(-.012, .0, h)), a);
        }
      }
      col = mix(col, body, smoothstep(soft, -soft, d));
    }
  }

  /* The glass itself: a bright leading edge and a dark trailing one on each flute */
  if (reed > .001) {
    float lum = dot(col, vec3(.33));
    float hi = exp(-pow((f + .5) / .045, 2.)), lo = exp(-pow((f - .5) / .1, 2.));
    vec3 g = col * (1. - .42 * lo) * (1. + .1 * cos(f * 6.28318)) + hi * (.02 + .3 * lum);
    col = mix(col, g, reed);
  }
  vec2 s01 = page / (res / px);
  float v = mix(1., smoothstep(veil.x, veil.y, s01.x), step(.0001, veil.y)) * mix(1., smoothstep(veil.z, veil.w, s01.y), step(.0001, veil.w));
  col = mix(BG, col, v * show);
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;   // no banding
  gl_FragColor = vec4(col, 1.);
}`
