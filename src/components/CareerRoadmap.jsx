import React from 'react';
import { GraduationCap, Users, Smartphone, Briefcase, Flag, Code2 } from 'lucide-react';

const labels = {
  en:{education:'Education',community:'Organization',training:'Training',work:'Internship',intro:'From university to industry',overlap:'Bangkit and IDCamp overlapped in 2024–2025.',startRole:'Started university',startDesc:'Began my Information Systems degree.',graduate:'Graduation',end:'2026'},
  id:{education:'Pendidikan',community:'Organisasi',training:'Pelatihan',work:'Magang',intro:'Dari kuliah ke dunia kerja',overlap:'Periode Bangkit dan IDCamp beririsan pada 2024–2025.',startRole:'Mulai kuliah',startDesc:'Memulai studi Sistem Informasi.',graduate:'Kelulusan',end:'2026'}
};

export function buildMilestones(rows, language) {
  const t=labels[language]||labels.en;
  const [intern,bangkit,idcamp,degree,org]=rows;
  return [
    {key:'university-start',year:'2022',category:'education',icon:GraduationCap,row:[t.startRole,degree[1],'2022',t.startDesc]},
    {key:'organization',year:'2022–23',category:'community',icon:Users,row:org},
    {key:'bangkit',year:'2024–25',category:'training',icon:Smartphone,row:bangkit},
    {key:'idcamp',year:'2024–25',category:'training',icon:Code2,row:idcamp},
    {key:'internship',year:'2025',category:'work',icon:Briefcase,row:intern},
    {key:'graduation',year:'2026',category:'education',icon:Flag,row:degree}
  ];
}

export function CareerRoadmap({rows,language='en'}){
  const t=labels[language]||labels.en;
  const milestones=buildMilestones(rows,language);
  return <div className="career-roadmap">
    <div className="roadmap-intro">
      <p>{t.intro}</p>
      <span className="roadmap-years">2022 <span aria-hidden="true">→</span> 2026</span>
    </div>
    <ol className="roadmap-route">
      {milestones.map(({key,year,category,icon:Icon,row},index)=>{
        const [role,org,period,desc]=row;
        return <li key={key} className={'roadmap-stop '+(index%2?'roadmap-right':'roadmap-left')+' roadmap-'+category+(index===0?' roadmap-start':'')+(index===milestones.length-1?' roadmap-finish':'')}>
          {index<milestones.length-1&&<svg className="roadmap-segment" viewBox="0 0 150 200" preserveAspectRatio="none" aria-hidden="true">
            <path className="roadmap-road" d={index%2?'M112 0 C112 93 38 107 38 200':'M38 0 C38 93 112 107 112 200'}/>
            <path className="roadmap-road-marking" d={index%2?'M112 0 C112 93 38 107 38 200':'M38 0 C38 93 112 107 112 200'}/>
          </svg>}
          <div className="roadmap-node" aria-hidden="true"><Icon size={22} strokeWidth={1.8}/></div>
          <span className="roadmap-year" aria-hidden="true">{year}</span>
          <article className="roadmap-card">
            <div className="roadmap-meta"><span>{t[category]}</span><time>{period}</time></div>
            <h3>{role}</h3>
            <div className="roadmap-org">{org}</div>
            <p>{desc}</p>
          </article>
        </li>;
      })}
    </ol>
    <p className="roadmap-note">{t.overlap}</p>
  </div>;
}
