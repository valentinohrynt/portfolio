export function removeStudioBackground(data,w,h) {
  const n=w*h,seen=new Uint8Array(n),queue=new Int32Array(n);
  let head=0,tail=0;
  // Inner face/hair landmarks, normalized for this particular studio portrait.
  // Keep even pure-white highlights inside this region fully opaque.
  const face=[[.365,.27],[.39,.18],[.49,.145],[.59,.18],[.628,.25],[.642,.35],[.653,.405],[.64,.445],[.628,.49],[.599,.54],[.59,.59],[.60,.64],[.49,.68],[.405,.64],[.407,.55],[.368,.49],[.347,.44],[.347,.38]];
  const protectedPixel=(i)=>{
    const x=(i%w+.5)/w,y=(Math.floor(i/w)+.5)/h;
    if(x<.34||x>.66||y<.14||y>.69)return false;
    let inside=false;
    for(let a=0,b=face.length-1;a<face.length;b=a++){
      const [ax,ay]=face[a],[bx,by]=face[b];
      if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
    }
    return inside;
  };
  const visit=i=>{
    if(seen[i]||protectedPixel(i))return;
    const j=i*4,lo=Math.min(data[j],data[j+1],data[j+2]),hi=Math.max(data[j],data[j+1],data[j+2]);
    // Actual background is nearly neutral white. Warm skin highlights and
    // pale clothing are deliberately excluded, even if connected to it.
    if(lo<247||hi-lo>5)return;
    seen[i]=1;queue[tail++]=i;
  };
  for(let x=0;x<w;x++){visit(x);visit((h-1)*w+x)}
  for(let y=0;y<h;y++){visit(y*w);visit(y*w+w-1)}
  while(head<tail){
    const i=queue[head++],x=i%w,y=Math.floor(i/w);
    if(x>0)visit(i-1);
    if(x<w-1)visit(i+1);
    if(y>0)visit(i-w);
    if(y<h-1)visit(i+w);
  }
  for(let i=0;i<n;i++){
    if(seen[i]){data[i*4+3]=0;continue}
    // Do not feather skin or subject edges using a luminance key. A slight
    // pale edge is preferable to a hole in the person's face.
  }
  return data;
}
