// Curated work only. A release or a previously published portfolio entry is not
// proof that every current feature works. Do not add unreleased/draft/alpha projects.
const github = 'https://github.com/valentinohrynt/';
export const projects = [
  {name:'Kudos', kind:'gift', group:'product', ai:true, stack:['Next.js','PostgreSQL','Cloudflare'], url:'https://kudos.my.id', id:'Halaman ucapan digital yang bisa dibuat sendiri dan dikirim lewat tautan.', en:'Create a personal greeting page and share it with someone through a link.'},
  {name:'ManusiaIn', kind:'text', group:'product', ai:true, stack:['Next.js','Hono','PostgreSQL'], url:'https://manusiain.web.id', id:'Alat pengolahan teks Bahasa Indonesia dengan akun, kredit, dan pembayaran.', en:'An Indonesian writing tool with user accounts, credits, and payments.'},
  {name:'Invte', kind:'invite', group:'product', ai:true, stack:['Next.js','Hono','Flutter'], url:'https://invte.web.id', id:'Undangan digital, RSVP, dan pencatatan kehadiran tamu melalui QR.', en:'Digital invitations, RSVPs, and QR-based guest check-in.'},
  {name:'Drift', kind:'ocean', group:'product', ai:true, stack:['Ionic React','Hono','TiDB'], url:'https://drift-production.hariyantovalentino.workers.dev/', release:'Android v1.0.8', id:'Tulis surat anonim, lepaskan ke laut virtual, dan temukan surat dari orang lain.', en:'Write an anonymous letter, send it out to sea, and discover letters from other people.'},
  {name:'MentalQ', kind:'mind', group:'team', stack:['Kotlin','Jetpack Compose','Room'], url:github+'MentalQ-MD', code:true, id:'Jurnal emosi Android. Proyek tim Bangkit yang masuk Top 50 Product Track dari 644 tim.', en:'An Android mood journal. Our Bangkit capstone placed in the Product Track Top 50 out of 644 teams.'},
  {name:'StockHub', kind:'stock', group:'study', ai:true, stack:['Laravel','MySQL','Python'], url:github+'stockhub-scm', code:true, id:'Pencatatan stok bahan baku dan pengingat restock untuk operasional F&B.', en:'Ingredient inventory and replenishment alerts for food and beverage operations.'},
  {name:'AgroSewa', kind:'field', group:'study', stack:['Laravel','MySQL','Blade'], url:github+'AgroSewa-PPL-A07', code:true, id:'Sistem peminjaman alat pertanian dengan alur pengajuan dan verifikasi.', en:'Agricultural equipment rentals with request and verification workflows.'},
  {name:'DESTINA', group:'study', stack:['CRITIC','VIKOR'], url:github+'destina-sppk', code:true, id:'Sistem rekomendasi wisata berdasarkan harga, rating, dan durasi.', en:'Tourism recommendations ranked by cost, rating, and duration.'},
  {name:'SutoriApp', group:'study', stack:['Kotlin','Android','Paging 3'], url:github+'SutoriApp', code:true, id:'Aplikasi berbagi cerita melalui foto dan lokasi.', en:'An Android app for sharing photo stories and locations.'},
  {name:'Dicoding Events', group:'study', stack:['Kotlin','Android','REST API'], url:github+'DicodingEvent', code:true, id:'Katalog dan detail acara dari API Dicoding.', en:'An Android event directory using the Dicoding API.'},
  {name:'Loan Default Risk Prediction', group:'study', stack:['Python','Random Forest'], url:github+'Loan-Default-Risk-Prediction', code:true, id:'Proyek klasifikasi risiko gagal bayar, dari persiapan data hingga evaluasi model.', en:'A loan-default classification project, from data preparation to model evaluation.'}
];
export const featured = projects.filter(p => p.kind);
export const archive = projects.filter(p => !p.kind);
