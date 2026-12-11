import React from 'react';
import 'devicon/devicon.min.css';
import { Database, FileCode, Layers, Workflow, TreeDeciduous, BarChart3, Code2, MessageSquare } from 'lucide-react';
import cline from '../assets/technology/cline.svg';
import hono from '../assets/technology/hono.svg';
import drizzle from '../assets/technology/drizzle.svg';
import tidb from '../assets/technology/tidb.svg';
import casaos from '../assets/technology/casaos.svg';
import immich from '../assets/technology/immich.svg';
import cloudflare from '../assets/technology/cloudflare.svg';
import codex from '../assets/technology/codex.svg';
import antigravity from '../assets/technology/antigravity.svg';
import gemini from '../assets/technology/gemini.svg';

const devicons = {
  "PHP": "php-plain",
  "Laravel": "laravel-original",
  "JavaScript": "javascript-plain",
  "Node.js": "nodejs-plain",
  "Express": "express-original",
  "MySQL": "mysql-original",
  "Kotlin": "kotlin-plain",
  "Flutter": "flutter-plain",
  "Dart": "dart-plain",
  "Git": "git-plain",
  "GitHub": "github-original",
  "React": "react-original",
  "Next.js": "nextjs-plain",
  "TypeScript": "typescript-plain",
  "PostgreSQL": "postgresql-plain",
  "Python": "python-plain",
  "Go": "go-plain",
  "Ionic React": "ionic-original",
  "Ionic Framework": "ionic-original",
  "Jetpack Compose": "jetpackcompose-plain",
  "Android": "android-plain",
  "Linux": "linux-plain",
  "Windows Server": "windows8-original",
  "Docker": "docker-plain",
  "GitHub Actions": "githubactions-plain"
};
const assets = { Cline:cline, Hono:hono, 'Drizzle ORM':drizzle, TiDB:tidb, CasaOS:casaos, Immich:immich, Cloudflare:cloudflare, Codex:codex, Antigravity:antigravity, Gemini:gemini };
const symbols = { SQL:Database, 'Prompt Engineering':MessageSquare, 'Sentiment Analysis':BarChart3, Room:Database, Blade:FileCode, 'Paging 3':Layers, 'REST API':Workflow, 'Random Forest':TreeDeciduous, CRITIC:BarChart3, VIKOR:BarChart3 };
export function TechnologyIcon({name}){
  if(assets[name])return <img className="technology-logo" src={assets[name]} alt="" aria-hidden="true" decoding="async"/>;
  if(devicons[name])return <i className={'technology-logo devicon-'+devicons[name]+' colored'} aria-hidden="true"/>;
  const Symbol=symbols[name]||Code2;
  return <Symbol className="technology-logo technology-symbol" aria-hidden="true" strokeWidth={1.8}/>;
}
export function TechnologyList({names,variant='skills'}){
  return <span className={'technology-list technology-list--'+variant}>{names.map(name=><span className="technology-item" key={name}><TechnologyIcon name={name}/><span>{name}</span></span>)}</span>;
}
