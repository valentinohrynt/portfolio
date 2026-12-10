import { projects, featured, archive } from './components/portfolioData';
test('curates released and documented projects without drafts', () => {
  expect(projects.map(p=>p.name)).toEqual(expect.arrayContaining(['Kudos','ManusiaIn','Invte','Drift','MentalQ']));
  expect(projects.map(p=>p.name)).not.toEqual(expect.arrayContaining(['ChiChi']));
  expect(projects.some(p=>p.name==='GramRift')).toBe(false);
  expect(new Set(projects.map(p=>p.name)).size).toBe(projects.length);
  expect(featured.length+archive.length).toBe(projects.length);
  expect(projects.every(p=>p.id&&p.en&&p.url.startsWith('https://'))).toBe(true);
});
