import { buildMilestones } from './CareerRoadmap';
const rows=[['Intern','Telkom','2025','Work'],['Mobile','Bangkit','2024–25','Training'],['Flutter','IDCamp','2024–25','Training'],['Degree','University','2022–2026','GPA'],['Staff','HIMASIF','2022–23','Organization']];
test('career road is chronological and keeps all source details',()=>{
  const nodes=buildMilestones(rows,'en');
  expect(nodes.map(n=>n.key)).toEqual(['university-start','organization','bangkit','idcamp','internship','graduation']);
  for(const row of rows)expect(nodes.some(n=>n.row===row)).toBe(true);
  expect(nodes[0].row[1]).toBe('University');
});
