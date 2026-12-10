import { removeStudioBackground } from './portraitMask';
const rgba = (w,h) => {
  const data = new Uint8ClampedArray(w*h*4);
  for(let i=0;i<w*h;i++)data.set([253,253,253,255],i*4);
  return data;
};
const set = (data,w,x,y,color) => data.set(color,(y*w+x)*4);
const alpha = (data,w,x,y) => data[(y*w+x)*4+3];
test('removes the neutral white background without deleting bright skin at its boundary',()=>{
  const w=100,h=100,data=rgba(w,h);
  for(let y=24;y<75;y++)for(let x=36;x<65;x++)set(data,w,x,y,[70,55,42,255]);
  set(data,w,64,40,[249,244,238,255]);
  set(data,w,60,40,[255,255,255,255]);
  removeStudioBackground(data,w,h);
  expect(alpha(data,w,0,0)).toBe(0);
  expect(alpha(data,w,64,40)).toBe(255);
  expect(alpha(data,w,60,40)).toBe(255);
  expect(alpha(data,w,50,40)).toBe(255);
});
test('preserves warm pale pixels even on the outer image edge',()=>{
  const data=rgba(20,20);
  set(data,20,19,10,[255,235,230,255]);
  removeStudioBackground(data,20,20);
  expect(alpha(data,20,19,10)).toBe(255);
  expect(alpha(data,20,0,0)).toBe(0);
});
