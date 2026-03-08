import { useEffect, useRef } from "react";

const RADIUS = 280;
const CENTER = 320;
const COLOR = "0, 245, 255";

const buildIcosphere = () => {
  const t = (1 + Math.sqrt(5)) / 2;
  const verts: [number, number, number][] = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map(([x, y, z]) => {
    const len = Math.sqrt(x * x + y * y + z * z);
    return [x / len, y / len, z / len] as [number, number, number];
  });

  const faces: [number, number, number][] = [
    [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],
    [1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
    [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],
    [4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1],
  ];

  const midCache: Record<string, number> = {};
  const getMid = (a: number, b: number): number => {
    const key = Math.min(a, b) + "_" + Math.max(a, b);
    if (midCache[key] !== undefined) return midCache[key];
    const [ax, ay, az] = verts[a];
    const [bx, by, bz] = verts[b];
    const mx = (ax + bx) / 2, my = (ay + by) / 2, mz = (az + bz) / 2;
    const len = Math.sqrt(mx * mx + my * my + mz * mz);
    verts.push([mx / len, my / len, mz / len]);
    midCache[key] = verts.length - 1;
    return midCache[key];
  };

  const subFaces: [number, number, number][] = [];
  for (const [a, b, c] of faces) {
    const ab = getMid(a, b), bc = getMid(b, c), ca = getMid(c, a);
    subFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
  }

  const edgeSet = new Set<string>();
  for (const [a, b, c] of subFaces) {
    for (const [i, j] of [[a, b], [b, c], [c, a]]) {
      edgeSet.add(Math.min(i, j) + "_" + Math.max(i, j));
    }
  }
  const edges = Array.from(edgeSet).map(k => k.split("_").map(Number) as [number, number]);
  return { verts, edges };
};

const project = (v: [number, number, number], rx: number, ry: number): [number, number] => {
  const x = v[0] * Math.cos(ry) - v[2] * Math.sin(ry);
  const z = v[0] * Math.sin(ry) + v[2] * Math.cos(ry);
  const y = v[1];
  const y2 = y * Math.cos(rx) - z * Math.sin(rx);
  return [CENTER + x * RADIUS, CENTER + y2 * RADIUS];
};

const drawSphere = (
  ctx: CanvasRenderingContext2D,
  verts: [number, number, number][],
  edges: [number, number][],
  rx: number,
  ry: number,
  lineOpacity: number,
  dotOpacity: number,
) => {
  ctx.clearRect(0, 0, 640, 640);
  ctx.strokeStyle = `rgba(${COLOR}, ${lineOpacity})`;
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  for (const [a, b] of edges) {
    const [x1, y1] = project(verts[a], rx, ry);
    const [x2, y2] = project(verts[b], rx, ry);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
  }
  ctx.stroke();
  ctx.fillStyle = `rgba(${COLOR}, ${dotOpacity})`;
  for (const v of verts) {
    const [px, py] = project(v, rx, ry);
    ctx.beginPath();
    ctx.arc(px, py, 1, 0, Math.PI * 2);
    ctx.fill();
  }
};

const BackgroundIcosphere = () => {
  const topRef = useRef<HTMLCanvasElement>(null);
  const botRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const scrollY = useRef(0);
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  useEffect(() => {
    const topCanvas = topRef.current;
    const botCanvas = botRef.current;
    if (!topCanvas || !botCanvas) return;
    const topCtx = topCanvas.getContext("2d");
    const botCtx = botCanvas.getContext("2d");
    if (!topCtx || !botCtx) return;

    const { verts, edges } = buildIcosphere();

    const onScroll = () => { scrollY.current = window.scrollY; };
    const onMouse = (e: MouseEvent) => {
      mouseX.current = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY.current = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse, { passive: true });

    let time = 0;
    const draw = () => {
      time += 0.003;
      const px = mouseX.current * 0.05;
      const py = mouseY.current * 0.05;
      const sr = scrollY.current * 0.0001;

      drawSphere(topCtx, verts, edges, time * 0.4 + py + sr, time * 0.6 + px, 0.25, 0.35);
      drawSphere(botCtx, verts, edges, time * 0.3 - py + sr * 0.5, -time * 0.5 - px, 0.18, 0.25);

      animRef.current = requestAnimationFrame(draw);
    };
    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  const shared = "fixed pointer-events-none z-[1]";

  return (
    <>
      <canvas
        ref={topRef}
        width={640}
        height={640}
        className={shared}
        style={{
          top: "-12%", right: "-10%",
          width: "40vw", maxWidth: "600px", height: "auto",
          opacity: 0.12, filter: "blur(0.5px)",
        }}
      />
      <canvas
        ref={botRef}
        width={640}
        height={640}
        className={shared}
        style={{
          bottom: "-15%", left: "-12%",
          width: "35vw", maxWidth: "500px", height: "auto",
          opacity: 0.07, filter: "blur(1px)",
        }}
      />
    </>
  );
};

export default BackgroundIcosphere;