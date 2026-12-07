import { buildCar, buildFaces, frameGeometry, paintCar } from './voxelGeometry';

test('voxel car has exposed geometry and projects within the canvas from all angles', () => {
  const cells = buildCar();
  const faces = buildFaces(cells);
  expect(cells.size).toBeGreaterThan(500);
  expect(faces.length).toBeGreaterThan(300);
  for (let i = 0; i < 36; i++) {
    const visible = frameGeometry(faces, i * Math.PI / 18);
    expect(visible.length).toBeGreaterThan(150);
    expect(visible.every((p, j) => j === 0 || p.depth >= visible[j - 1].depth)).toBe(true);
    expect(visible.every(p => p.points.every(([x,y]) => Number.isFinite(x) && Number.isFinite(y) && x >= 0 && x <= 320 && y >= 0 && y <= 190))).toBe(true);
  }
});

test('renderer draws the projected car using only Canvas 2D commands', () => {
  const ctx = {};
  for (const method of ['clearRect','fillRect','beginPath','ellipse','fill','moveTo','lineTo','closePath','stroke']) ctx[method] = jest.fn();
  paintCar(ctx, buildFaces(buildCar()), .8, 350);
  expect(ctx.clearRect).toHaveBeenCalledWith(0,0,320,190);
  expect(ctx.fill.mock.calls.length).toBeGreaterThan(150);
});
