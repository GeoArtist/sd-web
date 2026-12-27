// GLSL of the terrain (WebGL2). RAMP is the height scale.
const RAMP = `vec3 ramp(float t){vec3 a=vec3(.05,.27,.38),b=vec3(.247,.882,1.),c=vec3(.71,.76,1.),d=vec3(.996,.67,.992);
  return t<.35?mix(a,b,t/.35):t<.7?mix(b,c,(t-.35)/.35):mix(c,d,(t-.7)/.3);}`;

/**
 * Ground: lit surface with contour lines, turning into a flat map. The river is drawn
 * per pixel from the curve of `riverZ` in world.ts, so its banks are smooth at any size.
 */
export const surface = {
  vertex: `#version 300 es
in vec3 position;in vec2 slope;in float edge;
uniform mat4 matrix;uniform float flatten;
out float height;out vec3 normal;out vec2 place;out float skirt;
void main(){
  height=position.z;normal=normalize(vec3(-slope.x,1.,-slope.y));
  place=position.xy;skirt=edge;
  gl_Position=matrix*vec4(position.x,skirt>.5?-.09:height*flatten,position.y,1.);
}`,
  fragment: `#version 300 es
precision highp float;
in float height;in vec3 normal;in vec2 place;in float skirt;
uniform float top,map,lines,water,sweep,levels;
out vec4 colour;
${RAMP}
void main(){
  if(place.x>sweep)discard;
  float share=clamp(height/top,0.,1.);
  float f=height*levels,e=fwidth(f)+1e-5;
  float line=1.-smoothstep(.35,1.35,abs(fract(f-.5)-.5)/e);
  float major=step(abs(mod(floor(f+.5),5.)),.1);
  line*=(.55+.45*major)*(1.-smoothstep(.35,.9,e))*step(.0004,e)*step(skirt,.001);
  float light=clamp(dot(normal,normalize(vec3(-.55,.75,-.35))),0.,1.);
  vec3 tint=ramp(share);
  vec3 relief=mix(tint*(.16+.92*light*light),vec3(.92,.98,1.),line*lines*.34);
  vec3 sheet=mix(vec3(.031,.065,.13),vec3(.07,.13,.22),share);
  sheet=mix(sheet,tint,line*lines*(.6+.4*major));
  vec3 result=mix(relief,sheet,map);
  float bend=2.4*place.x+.5,turn=6.*place.x;
  float middle=.22*sin(bend)+.06*sin(turn)+.2;
  float slope=.528*cos(bend)+.36*cos(turn);
  float shore=abs(place.y-middle)/sqrt(1.+slope*slope);
  float soft=fwidth(shore)+.0015;
  float river=1.-smoothstep(.026-soft,.026+soft,shore);
  float bank=smoothstep(.016,.026,shore)*river;
  vec3 stream=mix(vec3(.16,.62,.86),vec3(.1,.42,.66),map);
  result=mix(result,mix(stream,vec3(.45,.9,1.),bank*.55),river*water*step(skirt,.001));
  if(skirt>.001)result=mix(result,vec3(.02,.05,.1),.35+.65*skirt);
  result+=vec3(.75,1.,1.)*(1.-smoothstep(0.,.03,sweep-place.x))*step(sweep,1.02);
  colour=vec4(result,1.);
}`,
};

/** The point cloud: raw, then coloured by class and settled on the mesh. */
export const points = {
  vertex: `#version 300 es
in vec3 position;in vec3 settled;in vec2 traits;
uniform mat4 matrix;uniform float settle,classes,size,scan,flatten,top;uniform vec4 opacity;
out vec4 colour;
${RAMP}
void main(){
  float kind=traits.x,shade=traits.y;
  vec3 p=mix(position,settled,settle*step(kind,1.5));
  p.y*=flatten;
  gl_Position=matrix*vec4(p,1.);
  float alpha=kind<.5?opacity.x:kind<1.5?opacity.y:kind<2.5?opacity.z:opacity.w;
  float seen=smoothstep(.0,.05,scan-p.x);
  float edge=seen*(1.-smoothstep(.02,.32,scan-p.x))*step(scan,1.3);
  vec3 raw=mix(ramp(clamp(position.y/top*.9+.16,0.,1.)),vec3(1.),.12)*(.55+.45*shade);
  vec3 classed=kind<1.5?vec3(.247,.882,1.):kind<2.5?vec3(.996,.67,.992):vec3(1.);
  vec3 tint=mix(raw,classed*(.72+.28*shade),classes);
  colour=vec4(mix(tint,vec3(1.),edge),alpha*seen);
  gl_PointSize=size*(kind>1.5?1.25:1.)*(1.+edge*1.2)*(3.4/gl_Position.w);
  if(colour.a<.01)gl_Position=vec4(2.,2.,2.,1.);
}`,
  fragment: `#version 300 es
precision mediump float;in vec4 colour;out vec4 result;
void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d);if(r>.25)discard;result=vec4(colour.rgb,colour.a*smoothstep(.25,.12,r));}`,
};

/** The mesh between the points of the ground. */
export const mesh = {
  vertex: `#version 300 es
in vec3 position;uniform mat4 matrix;uniform float flatten;out vec2 place;out float height;
void main(){place=position.xz;height=position.y;gl_Position=matrix*vec4(position.x,position.y*flatten+.002,position.z,1.);}`,
  fragment: `#version 300 es
precision mediump float;in vec2 place;in float height;uniform float opacity,sweep,top;out vec4 colour;
${RAMP}
void main(){if(place.x<sweep)discard;colour=vec4(ramp(clamp(height/top,0.,1.)),opacity);}`,
};

/** Houses growing out of the ground. */
export const houses = {
  vertex: `#version 300 es
in vec4 position;in vec3 normal;uniform mat4 matrix;uniform float grow,flatten;out float light;
void main(){light=.45+.55*max(0.,dot(normal,normalize(vec3(-.55,.75,-.35))));
gl_Position=matrix*vec4(position.x,mix(position.w,position.y,grow)*flatten+.004,position.z,1.);}`,
  fragment: `#version 300 es
precision mediump float;in float light;uniform float opacity,map;out vec4 colour;
void main(){colour=vec4(mix(vec3(.93,.97,1.)*light,vec3(.92,.96,1.),map),opacity);}`,
};

/** The way of the water: a ribbon already placed on the screen (see drawFlow). */
export const flow = {
  vertex: `#version 300 es
in vec4 position;void main(){gl_Position=position;}`,
  fragment: `#version 300 es
precision mediump float;uniform vec4 tint;out vec4 colour;void main(){colour=tint;}`,
};
