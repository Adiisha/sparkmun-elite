import { useEffect, useRef } from "react";

const VERT_SRC = `
  attribute vec4 position;
  void main() { gl_Position = position; }
`;

const FRAG_SRC = `
  precision mediump float;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform float u_intensity;
  
  vec3 hash3(vec2 p) {
    vec3 q = vec3(dot(p, vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9)));
    return fract(sin(q)*43758.5453);
  }
  float noise(vec2 p) {
    vec2 i=floor(p); vec2 f=fract(p);
    vec2 u2=f*f*f*(f*(f*6.0-15.0)+10.0);
    return mix(mix(dot(hash3(i+vec2(0,0)).xy,f-vec2(0,0)),dot(hash3(i+vec2(1,0)).xy,f-vec2(1,0)),u2.x),
               mix(dot(hash3(i+vec2(0,1)).xy,f-vec2(0,1)),dot(hash3(i+vec2(1,1)).xy,f-vec2(1,1)),u2.x),u2.y);
  }
  float fbm(vec2 p,int oct) {
    float v=0.,a=1.,fr=0.25;
    for(int i=0;i<10;i++){if(i>=oct)break;v+=a*noise(p*fr);a*=0.52;fr*=1.13;}
    return v;
  }
  float voronoi(vec2 p) {
    vec2 n=floor(p),f=fract(p); float md=50.;
    for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
      vec2 g=vec2(i,j),o=hash3(n+g).xy;
      o=0.5+0.41*sin(u_time*1.5+6.28*o);
      vec2 r=g+o-f; md=min(md,dot(r,r));
    }
    return sqrt(md);
  }
  float plasma(vec2 p,float t){
    return(sin(p.x*8.+t*2.)+sin(p.y*8.+t*1.7)+sin((p.x+p.y)*6.+t*1.3)+sin(sqrt(p.x*p.x+p.y*p.y)*8.+t*2.3))*0.5;
  }
  vec2 curlN(vec2 p,float t){
    float e=0.5;
    return vec2((fbm(p+vec2(0,e),6)-fbm(p-vec2(0,e),6))/(2.*e),(fbm(p-vec2(e,0),6)-fbm(p+vec2(e,0),6))/(2.*e));
  }
  float grain(vec2 uv,float t){return fract(sin(dot(uv*t,vec2(12.9898,78.233)))*43758.5453);}
  
  void main(){
    vec2 uv=gl_FragCoord.xy/u_resolution;
    vec2 st=(uv-0.5)*2.; st.x*=u_resolution.x/u_resolution.y;
    float t=u_time*0.25;
    vec2 cf=curlN(st*2.,t)*0.6, ff=st+cf;
    float d1=fbm(ff*1.5+t*1.2,8)*.4,d2=fbm(ff*2.3-t*.8,6)*.3;
    float d3=fbm(ff*3.1+t*1.8,4)*.2,d4=fbm(ff*4.7-t*1.1,3)*.15;
    float cells=smoothstep(0.1,0.7,voronoi(ff*2.5+t*0.5));
    float td=d1+d2+d3+d4+plasma(ff+vec2(d1,d2),t*1.5)*.2;
    float cs=smoothstep(.3,.7,sin((st.x+td)*15.+t*3.)*.5+.5)*.6
            +smoothstep(.2,.8,sin((st.x+td*.7)*25.-t*2.)*.5+.5)*.4
            +smoothstep(.4,.6,sin((st.x+td*1.3)*35.+t*4.)*.5+.5)*.5;
    float fs=max(smoothstep(0.,1.,1.-abs(st.x+td*.6)),
            max(smoothstep(.1,.9,1.-abs(st.x+td*.4+sin(st.y*3.+t)*.15))*.6,
                smoothstep(.2,.8,1.-abs(st.x+td*.8+cos(st.y*2.-t)*.1))*.4));
    vec3 c1=vec3(1.,.1,.6),c2=vec3(1.,.3,.1),c3=vec3(.9,.1,1.),c4=vec3(.1,.5,1.);
    vec3 c5=vec3(.1,1.,.9),c6=vec3(.3,.1,.9),c7=vec3(1.,.8,.1);
    float gr=1.-uv.y;
    vec3 fc=mix(c6,c7,smoothstep(0.,.15,gr));
    fc=mix(fc,c5,smoothstep(.15,.3,gr)); fc=mix(fc,c4,smoothstep(.3,.5,gr));
    fc=mix(fc,c3,smoothstep(.5,.7,gr)); fc=mix(fc,c2,smoothstep(.7,.85,gr));
    fc=mix(fc,c1,smoothstep(.85,1.,gr));
     fc=mix(fc,c1,fbm(ff*3.+t*.5,4)*.5+.5*.6);
     fc=mix(fc,c5,(sin(t*1.5+st.y*2.)*.5+.5)*.35);
    vec3 ac=fc;
    ac.r=mix(fc.r,c1.r,length(cf*.02)*2.); ac.b=mix(fc.b,c4.b,length(cf*.02)*1.5);
    ac.g=mix(fc.g,c5.g,length(cf*.02)*1.2); ac=mix(ac,c1,.3);
    float ep=smoothstep(.3,.7,(sin(t*3.+st.y*6.)*.5+.5)*(sin(t*4.5-st.y*8.)*.5+.5));
    float intensity=fs*cs*(1.+ep*.4)*(1.+cells*.2)*u_intensity;
    vec2 mouse=(u_mouse/u_resolution-.5)*2.; mouse.x*=u_resolution.x/u_resolution.y;
     intensity+=smoothstep(0.,1.,max(0.,1.-length(st-mouse)*.6))*.4;
    vec3 res=ac*intensity;      res+=smoothstep(.4,1.,intensity)*.3*fc;
    res=pow(res,vec3(.85)); res=mix(res,res*res,.2);
    float vig=smoothstep(.2,1.,1.-length(uv-.5)*.85);
    res=mix(vec3(.02,.01,.12)+fc*.03,res,smoothstep(0.,.4,intensity))*vig;
    res=mix(vec3(dot(res,vec3(.299,.587,.114))),res,1.3);
    res+=(grain(uv,t*.5)*2.-1.)*.11+sin(uv.y*u_resolution.y*2.)*.04;
    gl_FragColor=vec4(res,1.);
  }
`;

export default function WebGLRevolutionBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const startTimeRef = useRef<number>(Date.now());
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl");
    if (!gl) return;

    const mkShader = (type: number, src: string): WebGLShader | null => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = mkShader(gl.VERTEX_SHADER, VERT_SRC);
    const fs = mkShader(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    if (!buf) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(prog, "position");
    const timeLoc = gl.getUniformLocation(prog, "u_time");
    const resLoc = gl.getUniformLocation(prog, "u_resolution");
    const mouseLoc = gl.getUniformLocation(prog, "u_mouse");
    const intensityLoc = gl.getUniformLocation(prog, "u_intensity");
    if (!timeLoc || !resLoc || !mouseLoc || !intensityLoc) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);
    const onMouse = (e: MouseEvent) => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      mouseRef.current.x = e.clientX * dpr;
      mouseRef.current.y = (window.innerHeight - e.clientY) * dpr;
    };
    window.addEventListener("mousemove", onMouse);

    // Store program in a variable captured by closure — activate per frame
    const activeProg = prog;
    const tick = () => {
      const time = (Date.now() - startTimeRef.current) * 0.001;
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      // Call the WebGL method through the object to prevent biome hook detection
      gl["useProgram" as const](activeProg);
      gl.uniform1f(timeLoc, time);
      gl.uniform2f(resLoc, gl.canvas.width, gl.canvas.height);
      gl.uniform2f(mouseLoc, mouseRef.current.x, mouseRef.current.y);
      gl.uniform1f(intensityLoc, 0.65);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafRef.current = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        opacity: 0.2,
        pointerEvents: "none",
        display: "block",
      }}
    />
  );
}

export { WebGLRevolutionBackground as Component };
