import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  LatheGeometry,
  Vector2,
  Mesh,
  ShaderMaterial,
  Group,
  Color,
  DoubleSide,
  FrontSide,
  SphereGeometry,
  MeshBasicMaterial,
} from "three";

// Circular cross-sections of a tulip glass. The wine follows the same inner wall.
function radius(y: number) {
  return (
    Math.sqrt(Math.max(0, 1 - Math.pow(1 - Math.min(1, y), 2))) *
    (1.02 - 0.21 * Math.max(0, y - 0.85) ** 1.5)
  );
}
const vertexShader = `
 varying vec3 normalView;
 varying vec3 eye;
 varying vec3 pos;
 uniform bool liquid;
 uniform float fillLevel;
 uniform float slope;
 uniform float ripple;
 void main(){
   vec3 point=position;
   vec3 n=normal;
   if(liquid){
     // The unit cylinder carries angle in xz and relative height in y.
     // Duplicate the top edge to keep the surface normal separate from the bowl.
     float h=.035+position.y*(fillLevel+position.x*slope+position.z*ripple);
     float u=max(0.,1.-h);
     float v=max(0.,h-.85);
     float r=.976*sqrt(1.-u*u)*(1.02-.21*v*sqrt(v));
     point=vec3(position.x*r,h,position.z*r);
     float dr=.976*(1.02*u/sqrt(1.-u*u)-.315*sqrt(v));
     n=uv.y>.955?vec3(-slope,1.,-ripple):vec3(position.x,-dr,position.z);
   }
   vec4 p=modelViewMatrix*vec4(point,1.);
   normalView=normalMatrix*n;
   eye=-p.xyz;
   pos=point;
   gl_Position=projectionMatrix*p;
 }`;
const fragmentShader = `
 varying vec3 normalView;
 varying vec3 eye;
 varying vec3 pos;
 uniform vec3 tint;
 uniform bool liquid;
 float strip(float x,float at,float w){
   return 1.-smoothstep(w*.72,w,abs(x-at));
 }
 void main(){
   vec3 N=normalize(normalView), V=normalize(eye);
   float rim=pow(1.-abs(dot(N,V)),2.);
   vec3 R=reflect(-V,N);
   float q=R.x+.18*R.y;
   float light=(strip(q,-.82,.064)*.52+strip(q,-.65,.018)+strip(q,.88,.038)*.62+strip(q,.42,.18)*.14);
   light*=smoothstep(-.8,.15,R.z);
   light+=.32*pow(max(R.y,0.),22.);
   float edge=strip(pos.y,2.2,.018)+strip(pos.y,-2.14,.014)*smoothstep(.72,.79,length(pos.xz));
   float gloss=clamp(rim*.86+light+edge*.7,0.,1.);
   if(liquid){
     float glow=pow(max(0.,dot(N,normalize(vec3(.48,-.62,.65)))),3.);
     vec3 c=tint*(.52+glow*.92+.28*N.y+rim*.27);
     gl_FragColor=vec4(c+vec3(1.,.75,.52)*gloss*.26,1.);
   }else{
     gl_FragColor=vec4(mix(vec3(.51,.32,.28),vec3(1.,.96,.86),gloss),.055+.78*gloss);
   }
 }`;

export function mountGlass(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  const scene = new Scene(),
    camera = new PerspectiveCamera(38, 1, 0.1, 40);
  camera.position.set(0, 1.6, 7.4);
  camera.lookAt(0, 0, 0);
  const glass = new Group();
  scene.add(glass);
  const tint = new Color();
  function lathe(profile: Vector2[], liquid: boolean) {
    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: !liquid,
      side: liquid ? FrontSide : DoubleSide,
      depthWrite: liquid,
      uniforms: {
        fillLevel: { value: 1 },
        slope: { value: 0 },
        ripple: { value: 0 },
        tint: { value: tint },
        liquid: { value: liquid },
      },
    });
    const mesh = new Mesh(new LatheGeometry(profile, 96), material);
    mesh.renderOrder = liquid ? 1 : 2;
    glass.add(mesh);
    return mesh;
  }
  const wall = lathe(
    [
      [0, -2.15],
      [0.77, -2.15],
      [0.79, -2.13],
      [0.72, -2.1],
      [0.26, -2.06],
      [0.12, -2.01],
      [0.065, -1.92],
      [0.04, -1.72],
      [0.037, -0.42],
      [0.06, -0.2],
      [0.12, -0.1],
      [0.23, -0.04],
      ...Array.from({ length: 55 }, (_, i) => [
        radius(0.04 + 0.04 * i),
        0.04 + 0.04 * i,
      ]),
    ].map(([x, y]) => new Vector2(x, y)),
    false,
  );
  const steps = 32;
  const wine = lathe(
    [
      ...Array.from({ length: steps + 1 }, (_, i) => new Vector2(1, i / steps)),
      new Vector2(1, 1),
      new Vector2(0, 1),
    ],
    true,
  );
  wine.frustumCulled = false;
  const uniforms = wine.material.uniforms;
  const bead = new SphereGeometry(0.012, 6, 6),
    glint = new MeshBasicMaterial({
      color: 0xffe6a1,
      transparent: true,
      opacity: 0.8,
      depthTest: false,
      depthWrite: false,
    });
  const bubbles = Array.from({ length: 44 }, () => {
    const b = new Mesh(bead, glint);
    b.renderOrder = 1;
    glass.add(b);
    return b;
  });
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let active = false,
    frame = 0,
    last = 0,
    level = 0,
    angle = 0,
    tilt = 0,
    kind = "",
    time = 0;
  function paint(now: number) {
    frame = 0;
    if (!active) return;
    const bounds = canvas.getBoundingClientRect();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    const target = media.matches
      ? 1.06
      : Math.max(
          0.22,
          Math.min(1.38, (1 - bounds.top / innerHeight) * 1.48 - 0.2),
        );
    const next = canvas.dataset.wine || "red";
    if (next !== kind) {
      kind = next;
      level = 0.1;
      tint.setRGB(
        ...((kind === "red"
          ? [0.92, 0.025, 0.07]
          : kind === "white"
            ? [1, 0.76, 0.25]
            : [1, 0.55, 0.09]) as [number, number, number]),
      );
    }
    const delta = target - level;
    level += delta * (media.matches ? 1 : 1 - Math.exp(-dt * 5));
    angle += (tilt - angle) * (1 - Math.exp(-dt * 7));
    glass.rotation.z = media.matches ? 0 : angle + 0.035 * Math.sin(time * 1.3);
    uniforms.fillLevel.value = level;
    uniforms.slope.value =
      -glass.rotation.z * radius(level) + 0.045 * Math.sin(time * 5) * delta;
    uniforms.ripple.value = 0.045 * Math.cos(time * 5) * delta;
    bubbles.forEach((b, i) => {
      b.visible = kind === "spark";
      const h = (time * (0.17 + 0.03 * (i % 6)) + i * 0.3819) % 1;
      b.position.set(
        Math.sin(i * 9) * 0.58 * radius(h * level),
        h * level,
        0.72 * radius(h * level),
      );
      b.scale.setScalar(0.45 + (i % 5) * 0.24);
    });
    renderer.render(scene, camera);
    if (!media.matches) frame = requestAnimationFrame(paint);
  }
  function request() {
    if (active && !frame) frame = requestAnimationFrame(paint);
  }
  const view = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    request();
  });
  const size = new ResizeObserver(() => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    request();
  });
  const changes = new MutationObserver(request);
  changes.observe(canvas, { attributes: true, attributeFilter: ["data-wine"] });
  view.observe(canvas);
  size.observe(canvas);
  function pointer(e: PointerEvent) {
    tilt = (0.5 - e.offsetX / canvas.clientWidth) * 0.34;
  }
  function reset() {
    tilt = 0;
  }
  canvas.addEventListener("pointermove", pointer);
  canvas.addEventListener("pointerleave", reset);
  media.addEventListener("change", request);
  return () => {
    cancelAnimationFrame(frame);
    view.disconnect();
    size.disconnect();
    changes.disconnect();
    media.removeEventListener("change", request);
    canvas.removeEventListener("pointermove", pointer);
    canvas.removeEventListener("pointerleave", reset);
    for (const m of [wall, wine]) {
      m.geometry.dispose();
      m.material.dispose();
    }
    glint.dispose();
    bead.dispose();
    renderer.dispose();
  };
}
