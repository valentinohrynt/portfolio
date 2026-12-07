export function buildCar() {
  const cells=new Map();
  const key=(x,y,z)=>[x,y,z].join(",");
  const put=(x,y,z,color)=>cells.set(key(x,y,z),{x,y,z,color});
  const box=(x0,x1,y0,y1,z0,z1,color)=>{for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)put(x,y,z,color);};
  const blue="#2489f2", light="#6dc9ff", deep="#1256a7", glass="#173951", trim="#0b172a";
  box(-11,11,2,3,-4,4,deep);
  box(-10,10,4,4,-5,5,blue);
  box(-10,10,3,3,-5,5,blue);
  box(-11,11,2,2,-4,4,trim);
  box(-11,-9,4,4,-4,4,light);
  box(7,11,4,4,-4,4,light);
  box(-7,5,5,5,-4,4,blue);
  box(-6,4,6,6,-4,4,glass);
  box(-5,3,7,7,-3,3,glass);
  box(-4,2,8,8,-3,3,blue);
  box(-5,-5,7,7,-3,3,light);
  box(3,3,7,7,-3,3,light);
  for(const z of [-4,4]) {
    box(-6,-6,6,6,z,z,light);
    box(4,4,6,6,z,z,light);
    box(-1,-1,6,7,z<0?-3:3,z<0?-3:3,deep);
    box(-1,0,4,4,z<0?-5:5,z<0?-5:5,light);
    box(-5,-4,5,5,z<0?-5:5,z<0?-5:5,deep);
  }
  for(const x of [-7,7]) for(const side of [-1,1]) {
    for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++){
      if(dx*dx+dy*dy>5)continue;
      const px=x+dx,py=2+dy;
      cells.delete(key(px,py,side*5));
      put(px,py,side*5,trim);
      put(px,py,side*6,dx*dx+dy*dy<=2?"#7791a9":"#101c2c");
      if(dx===0&&dy===0)put(px,py,side*6,"#c6e9ff");
    }
  }
  for(const z of [-4,-3,3,4]) {put(11,3,z,"#d9f5ff");put(-11,3,z,"#ff6379");}
  box(11,11,2,2,-2,2,"#253e58");
  box(-11,-11,2,2,-2,2,"#253e58");
  box(-10,-7,5,5,-4,4,deep);
  box(-9,-8,6,6,-4,4,blue);
  box(-9,-9,5,5,-4,-4,trim);box(-9,-9,5,5,4,4,trim);
  return cells;
}

export function buildFaces(cells) {
  const sides=[
    {n:[1,0,0],v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],shade:.83},
    {n:[-1,0,0],v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],shade:.66},
    {n:[0,1,0],v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],shade:1.06},
    {n:[0,-1,0],v:[[0,0,1],[0,0,0],[1,0,0],[1,0,1]],shade:.52},
    {n:[0,0,1],v:[[1,0,1],[1,1,1],[0,1,1],[0,0,1]],shade:.91},
    {n:[0,0,-1],v:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],shade:.73}
  ];
  const colors=new Map(),faces=[];
  for(const {x,y,z,color} of cells.values())for(const {n,v,shade} of sides){
    if(cells.has([x+n[0],y+n[1],z+n[2]].join(",")))continue;
    const k=color+":"+shade;
    if(!colors.has(k)){
      const channels=[1,3,5].map(i=>Math.min(255,Math.round(parseInt(color.slice(i,i+2),16)*shade)));
      colors.set(k,"rgb("+channels.join(",")+")");
    }
    faces.push({n,color:colors.get(k),center:[x+.5+n[0]*.5,y+.5+n[1]*.5,z+.5+n[2]*.5],vertices:v.map(([a,b,c])=>[x+a,y+b,z+c])});
  }
  return faces;
}

export function frameGeometry(faces,yaw) {
  const cos=Math.cos(yaw),sin=Math.sin(yaw),elev=.48,ce=Math.cos(elev),se=Math.sin(elev);
  const camera=[sin*ce,se,cos*ce];
  const right=[cos,0,-sin],up=[-sin*se,ce,-cos*se];
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const project=p=>[Math.round(160+dot(p,right)*7.5),Math.round(125-dot(p,up)*7.5)];
  const visible=[];
  for(const f of faces){
    if(dot(f.n,camera)<=.00001)continue;
    visible.push({depth:dot(f.center,camera),color:f.color,points:f.vertices.map(project)});
  }
  return visible.sort((a,b)=>a.depth-b.depth);
}

export function paintCar(ctx,faces,yaw,time=0) {
  ctx.clearRect(0,0,320,190);
  ctx.fillStyle="rgba(41,125,212,.14)";
  for(let i=0;i<5;i++){const y=125+i*12;ctx.fillRect(14,y,292,1);}
  ctx.fillStyle="rgba(75,166,255,.20)";
  const shift=Math.floor(time/45)%35;
  for(let i=-1;i<10;i++)ctx.fillRect(i*35-shift,166,20,2);
  ctx.fillStyle="rgba(1,10,28,.34)";
  ctx.beginPath();ctx.ellipse(160,139,103,18,0,0,Math.PI*2);ctx.fill();
  const polygons=frameGeometry(faces,yaw);
  for(const f of polygons){
    ctx.beginPath();ctx.moveTo(...f.points[0]);for(let i=1;i<f.points.length;i++)ctx.lineTo(...f.points[i]);ctx.closePath();
    ctx.fillStyle=f.color;ctx.fill();ctx.strokeStyle=f.color;ctx.lineWidth=.65;ctx.stroke();
  }
}
