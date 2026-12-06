/* ALTERNEXT — interactions du site vitrine et prototype de démo (données fictives, tout reste local) */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toastEl = $('#toast');
  let toastT;
  const toast = (m) => { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2400); };

  /* Header + menu mobile */
  const header = $('.site-header');
  addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 8), { passive: true });
  const menuBtn = $('.menu-btn'), menu = $('#menu');
  menuBtn.addEventListener('click', () => { const o = menu.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
  menu.addEventListener('click', e => { if (e.target.closest('a')) { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); } });

  /* Reveal au scroll */
  const rev = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    rev.forEach(el => io.observe(el));
  } else rev.forEach(el => el.classList.add('in'));

  /* Compteurs */
  const fmt = (v, d) => v.toFixed(d).replace('.', ',');
  const co = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; co.unobserve(e.target);
    const el = e.target, end = parseFloat(el.dataset.count), d = +(el.dataset.dec || 0), p = el.dataset.prefix || '', s = el.dataset.suffix || '';
    const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1100), v = end * (1 - Math.pow(1 - k, 3)); el.textContent = p + fmt(v, d) + s; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 }) : null;
  if (co) $$('[data-count]').forEach(el => co.observe(el));

  /* Médias optionnels (affiche / teaser) */
  const vid = $('#teaser video source');
  if (vid) vid.addEventListener('error', () => {
    const v = $('#teaser video');
    const d = document.createElement('div'); d.className = 'placeholder';
    d.innerHTML = '<b>Teaser · ≈ 2 min</b><span>Dépose ton fichier dans assets/video/teaser.mp4</span>';
    v.replaceWith(d);
  });

  /* ---------- DÉMO ---------- */
  const OFFERS = [
    { id: 1, title: 'Développeur·se IA / LLM en alternance', co: 'Kairos Data', city: 'Paris 9e', rhythm: '3 sem. entreprise / 1 sem. école', score: 94, hidden: false, kw: ['Python', 'LLM', 'RAG'], mission: 'prototyper des assistants à base de LLM' },
    { id: 2, title: 'Développeur·se back-end Node.js', co: 'Atelier Nova', city: 'Paris 11e', rhythm: '2 j. entreprise / 3 j. école', score: 88, hidden: false, kw: ['Node.js', 'API REST', 'PostgreSQL'], mission: 'concevoir des API pour une application mobile' },
    { id: 3, title: 'Candidature spontanée · Data engineer', co: 'Maison Lumen (recrute souvent en alternance)', city: 'Boulogne-Billancourt', rhythm: '3 sem. / 1 sem.', score: 91, hidden: true, kw: ['Python', 'SQL', 'pipelines'], mission: 'fiabiliser des pipelines de données' },
    { id: 4, title: 'Développeur·se front React', co: 'Studio Pivot', city: 'Paris 2e', rhythm: '3 sem. / 1 sem.', score: 79, hidden: false, kw: ['React', 'TypeScript', 'accessibilité'], mission: 'construire des interfaces accessibles' },
    { id: 5, title: 'Candidature spontanée · ML engineer', co: 'Orbis Santé (PME en croissance)', city: 'Paris 13e', rhythm: '3 sem. / 1 sem.', score: 86, hidden: true, kw: ['Machine learning', 'Python', 'MLOps'], mission: 'industrialiser des modèles de prédiction' },
    { id: 6, title: 'Administrateur·rice systèmes et réseaux', co: 'Cadence Infra', city: 'Lyon', rhythm: '2 sem. / 2 sem.', score: 52, hidden: false, kw: ['Linux', 'réseau'], mission: 'superviser une infrastructure' }
  ];
  const STAGES = ['À envoyer', 'Envoyée', 'Entretien', 'Offre'];
  const REMIND = ['Relire et envoyer demain 9 h', 'Relance prévue dans 7 jours', 'Préparer l’entretien : jeudi, 14 h', 'Répondre sous 48 h'];
  let pipeline = [];
  try { pipeline = JSON.parse(localStorage.getItem('alternext-demo') || '[]'); } catch (_) {}
  const save = () => { try { localStorage.setItem('alternext-demo', JSON.stringify(pipeline)); } catch (_) {} };
  const byId = id => OFFERS.find(o => o.id === +id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Onglets (flèches clavier) */
  const tabs = $$('[role=tab]');
  const show = tab => {
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; });
    if (tab.id === 't-suivre') renderKanban();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
      const n = tabs[(i + k + tabs.length) % tabs.length]; n.focus(); show(n); e.preventDefault();
    });
  });

  /* Trouver */
  let filter = 'all';
  const offersEl = $('#offers');
  const renderOffers = () => {
    const list = OFFERS.filter(o => filter === 'all' || (filter === 'good' && o.score >= 85) || (filter === 'hidden' && o.hidden)).sort((a, b) => b.score - a.score);
    offersEl.innerHTML = list.map(o => `<li class="offer"><div><h4>${esc(o.title)}<span class="badge ${o.hidden ? 'hid' : 'pub'}">${o.hidden ? 'Cachée' : 'Publiée'}</span></h4><small>${esc(o.co)} · ${esc(o.city)} · ${esc(o.rhythm)}</small></div><span class="score ${o.score < 60 ? 'low' : ''}" aria-label="Compatibilité ${o.score} pour cent">${o.score} %</span><button class="btn btn-primary btn-sm" data-add="${o.id}">${pipeline.some(p => p.id === o.id) ? 'Dans le pipeline ✓' : 'Ajouter'}</button></li>`).join('');
  };
  $$('[data-f]').forEach(b => b.addEventListener('click', () => { filter = b.dataset.f; $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); renderOffers(); }));
  const addToPipe = id => {
    if (pipeline.some(p => p.id === +id)) return toast('Déjà dans ton pipeline');
    pipeline.push({ id: +id, stage: 0 }); save(); renderOffers(); toast('Ajoutée au pipeline · rappel programmé');
  };
  offersEl.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) addToPipe(b.dataset.add); });

  /* Postuler */
  const sel = $('#sel-offer'), tone = $('#sel-tone');
  sel.innerHTML = OFFERS.filter(o => o.score >= 75).map(o => `<option value="${o.id}">${esc(o.title)} — ${esc(o.co.split(' (')[0])}</option>`).join('');
  const TONES = {
    direct: { hi: 'Bonjour,', mid: 'Je souhaite rejoindre', end: 'Je suis disponible pour un échange cette semaine.', sign: 'Cordialement,' },
    chaleureux: { hi: 'Bonjour à toute l’équipe,', mid: 'Votre projet m’a donné envie de rejoindre', end: 'J’aurais grand plaisir à en discuter avec vous.', sign: 'Bien chaleureusement,' },
    technique: { hi: 'Bonjour,', mid: 'Mon parcours à Epitech correspond au poste chez', end: 'Je peux vous présenter un projet associé en entretien.', sign: 'Bien cordialement,' }
  };
  let typing;
  const generate = () => {
    const o = byId(sel.value), t = TONES[tone.value];
    $('#cv-out').innerHTML = `<p><b>Profil</b> · Étudiant·e MSC 1 Epitech Paris, alternance dès septembre 2027.</p><p><b>Compétences mises en avant</b></p><ul>${o.kw.map(k => `<li>${esc(k)}</li>`).join('')}</ul><p><b>Projet clé</b> : ${esc(o.mission)} (projet d’école reformulé selon l’offre).</p><span class="ok">✔ Adapté à l’offre · ${o.score} % de match</span>`;
    const txt = `${t.hi}\n\n${t.mid} ${o.co.split(' (')[0]} comme ${o.title.replace('Candidature spontanée · ', '').toLowerCase()}. J’ai déjà travaillé sur ${o.kw[0]} et ${o.kw[1] || o.kw[0]}, et je serais ravi·e de ${o.mission}.\n\nMon rythme (${o.rhythm}) est compatible avec votre organisation.\n\n${t.end}\n\n${t.sign}\nL’étudiant·e`;
    const out = $('#letter-out'); clearTimeout(typing);
    if (reduce) { out.textContent = txt; return; }
    out.textContent = ''; let i = 0;
    const tick = () => { out.textContent = txt.slice(0, i += 3); if (i < txt.length) typing = setTimeout(tick, 14); };
    tick();
  };
  $('#gen').addEventListener('click', generate);
  sel.addEventListener('change', generate); tone.addEventListener('change', generate);
  $('#to-pipe').addEventListener('click', () => addToPipe(sel.value));

  /* Suivre */
  const kan = $('#kanban');
  const renderKanban = () => {
    kan.innerHTML = STAGES.map((s, i) => `<div class="col"><h4>${s}<span>${pipeline.filter(p => p.stage === i).length}</span></h4>${pipeline.filter(p => p.stage === i).map(p => { const o = byId(p.id); return `<button class="k-card" data-id="${p.id}" title="Faire avancer">${esc(o.title.replace('Candidature spontanée · ', 'Spontanée · '))}<small>${esc(o.co.split(' (')[0])}</small></button>`; }).join('')}</div>`).join('');
    const rem = pipeline.filter(p => p.stage < 3).slice(0, 3);
    $('#reminders').innerHTML = pipeline.length ? `<b>Rappels automatiques</b><ul style="margin:6px 0 0;padding-left:18px">${rem.map(p => `<li>${esc(byId(p.id).co.split(' (')[0])} : ${REMIND[p.stage]}</li>`).join('')}</ul>` : '<b>Rien à suivre pour l’instant.</b> Ajoute une offre depuis « Trouver » : <button class="chip" id="seed">ou charger un exemple</button>';
  };
  kan.addEventListener('click', e => {
    const c = e.target.closest('.k-card'); if (!c) return;
    const p = pipeline.find(x => x.id === +c.dataset.id); p.stage = (p.stage + 1) % 4; save(); renderKanban();
    toast(p.stage === 0 ? 'Retour à « À envoyer »' : `Passée en « ${STAGES[p.stage]} »`);
  });
  $('#reminders').addEventListener('click', e => { if (e.target.id === 'seed') { pipeline = [{ id: 1, stage: 1 }, { id: 3, stage: 0 }, { id: 2, stage: 2 }]; save(); renderKanban(); renderOffers(); } });

  /* Préparer */
  const QS = [
    { c: 'Technique', q: 'Explique la différence entre un LLM et un moteur de recherche classique.', a: 'Un moteur retrouve des documents existants ; un LLM génère du texte. Cite le RAG pour combiner les deux.' },
    { c: 'Technique', q: 'Comment évaluerais-tu la qualité d’une réponse générée par une IA ?', a: 'Jeu de test, critères explicites (exactitude, source), relecture humaine, métriques suivies dans le temps.' },
    { c: 'Technique', q: 'Décris un projet d’école dont tu es fier·ère.', a: 'Structure : contexte, ton rôle, un défi technique, le résultat chiffré, ce que tu referais autrement.' },
    { c: 'Motivation', q: 'Pourquoi cette entreprise, et pourquoi l’alternance ?', a: 'Relie 1 fait précis sur l’entreprise à ton projet professionnel ; évite les généralités.' },
    { c: 'Motivation', q: 'Où te vois-tu dans trois ans ?', a: 'Montre une trajectoire plausible, liée au métier visé, sans promesse irréaliste.' },
    { c: 'Rythme', q: 'Comment gères-tu l’alternance entre l’école et l’entreprise ?', a: 'Donne un exemple d’organisation concret : agenda, rituels de transmission, points avec le tuteur.' },
    { c: 'Rythme', q: 'Que feras-tu si une mission tombe pendant une semaine de cours ?', a: 'Anticipe avec ton tuteur, priorise, communique tôt ; montre ta fiabilité.' }
  ];
  let cat = 'all', qi = 0, shown = false;
  const flash = $('#flash');
  const cur = () => QS.filter(x => cat === 'all' || x.c === cat);
  const renderQ = () => {
    const l = cur(); const x = l[qi % l.length];
    flash.innerHTML = `<small>${esc(x.c)}</small><div class="q">${esc(x.q)}</div>${shown ? `<div class="a">${esc(x.a)}</div>` : '<div class="a" style="opacity:.7">Clique pour voir le conseil</div>'}`;
    $('#q-count').textContent = `${(qi % l.length) + 1} / ${l.length}`;
  };
  flash.addEventListener('click', () => { shown = !shown; renderQ(); });
  $('#next-q').addEventListener('click', () => { qi++; shown = false; renderQ(); });
  $$('[data-c]').forEach(b => b.addEventListener('click', () => { cat = b.dataset.c; qi = 0; shown = false; $$('[data-c]').forEach(x => x.setAttribute('aria-pressed', x === b)); renderQ(); }));

  renderOffers(); generate(); renderKanban(); renderQ();
})();
