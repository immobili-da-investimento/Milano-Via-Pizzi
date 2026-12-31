const NEIGHBORHOOD_TABS = [{"id": "trasporti", "label": "Trasporti e Stazioni", "icon": "train-front", "summary": "Tram, metropolitana e treno, con il centro a 3,1 km.", "items": [{"name": "Tram, Via Ripamonti e Via Quaranta", "dist": "237 m", "time": "in linea d'aria", "note": "Collegamento diretto verso il centro"}, {"name": "Metro M3, Lodi TIBB", "dist": "1,2 km", "time": "in linea d'aria", "note": "Linea gialla"}, {"name": "Metro M3, Brenta", "dist": "1,4 km", "time": "in linea d'aria", "note": "Linea gialla"}, {"name": "Treno, Milano Scalo Romana", "dist": "1,3 km", "time": "in linea d'aria", "note": "Fermata ferroviaria"}, {"name": "Piazza del Duomo", "dist": "3,1 km", "time": "in linea d'aria", "note": "Il centro della città"}]}, {"id": "parcheggi", "label": "Parcheggi", "icon": "car", "summary": "Oltre ai due box dello stabile, due autorimesse vicine.", "items": [{"name": "Box auto B 1 e B 2", "dist": "in sede", "time": "nello stabile", "note": "Nello stabile, con accesso da Via Pizzi"}, {"name": "Parcheggio Ripamonti, Via Quaranta 6", "dist": "164 m", "time": "in linea d'aria", "note": "Autorimessa"}, {"name": "Parcheggio di Via Gargano", "dist": "273 m", "time": "in linea d'aria", "note": "Autorimessa"}]}, {"id": "servizi", "label": "Supermercati e Servizi", "icon": "shopping-bag", "summary": "Quattro supermercati e due farmacie entro 400 metri.", "items": [{"name": "Conad, Via Quaranta", "dist": "282 m", "time": "in linea d'aria", "note": "Supermercato"}, {"name": "Lidl, Via Ripamonti", "dist": "309 m", "time": "in linea d'aria", "note": "Supermercato"}, {"name": "Vivo Supermercati, Piazza Chiaradia", "dist": "318 m", "time": "in linea d'aria", "note": "Supermercato"}, {"name": "Iperal, Via Ripamonti", "dist": "352 m", "time": "in linea d'aria", "note": "Supermercato"}, {"name": "Farmacia, Via Alamanni", "dist": "351 m", "time": "in linea d'aria", "note": "Farmacia"}, {"name": "Farmacia Vigentino", "dist": "380 m", "time": "in linea d'aria", "note": "Farmacia"}]}, {"id": "scuole", "label": "Scuole e Università", "icon": "graduation-cap", "summary": "Una scuola internazionale vicina e due università entro 2,7 km.", "items": [{"name": "ICS Milan International School", "dist": "310 m", "time": "in linea d'aria", "note": "Scuola internazionale"}, {"name": "Università Bocconi", "dist": "1,6 km", "time": "in linea d'aria", "note": "Economia, giurisprudenza e scienze sociali"}, {"name": "Università Statale, Via Festa del Perdono", "dist": "2,7 km", "time": "in linea d'aria", "note": "Sede centrale"}]}, {"id": "cultura", "label": "Arte e Cultura", "icon": "landmark", "summary": "Due fondazioni di arte contemporanea a meno di un chilometro.", "items": [{"name": "Fondazione ICA Milano", "dist": "415 m", "time": "in linea d'aria", "note": "Mostre di arte contemporanea"}, {"name": "Fondazione Prada", "dist": "822 m", "time": "in linea d'aria", "note": "Museo e spazi per la cultura"}, {"name": "Symbiosis, Piazza Olivetti", "dist": "617 m", "time": "in linea d'aria", "note": "Quartiere per uffici"}]}, {"id": "salute", "label": "Salute", "icon": "heart-pulse", "summary": "Due ospedali specializzati entro 2,6 km.", "items": [{"name": "Ospedale Gaetano Pini", "dist": "2,1 km", "time": "in linea d'aria", "note": "Ortopedia e traumatologia"}, {"name": "Istituto Europeo di Oncologia", "dist": "2,5 km", "time": "in linea d'aria", "note": "Oncologia"}]}, {"id": "parchi", "label": "Parchi e Verde", "icon": "trees", "summary": "Tre parchi a meno di 2 km.", "items": [{"name": "Parco Alessandrina Ravizza", "dist": "1,4 km", "time": "in linea d'aria", "note": "Parco urbano"}, {"name": "Parco della Vettabbia", "dist": "1,8 km", "time": "in linea d'aria", "note": "Parco agricolo e naturale"}, {"name": "Parco della Resistenza", "dist": "1,8 km", "time": "in linea d'aria", "note": "Parco urbano"}]}];
const EXISTING_FLOORS = [{"num": "01", "floor": "P00", "building": "PA", "title": "Piano Terreno", "wing": "Locali Commerciali, Androne e Box", "height": "4,05 m", "totalMq": "260", "imgSrc": "images/2_PIANTA PIANO_01_STATO DI FATTO_PIANO TERRENO_Palazzina.jpg", "imgSrc2": "images/2_PIANTA PIANO_01_SENZA TRAMEZZI_PIANO TERRENO_Palazzina.jpg", "notes": "Locali commerciali su Via Pizzi e Via Foggia, androne con scala, due box con accesso da Via Pizzi."}, {"num": "02", "floor": "P01", "building": "PA", "title": "Piano Primo", "wing": "Appartamenti", "height": "3,17 m", "totalMq": "256", "imgSrc": "images/2_PIANTA PIANO_02_STATO DI FATTO_PIANO PRIMO_Palazzina.jpg", "imgSrc2": "images/2_PIANTA PIANO_02_SENZA TRAMEZZI_PIANO PRIMO_Palazzina.jpg", "notes": "Locali abitativi serviti dalla scala e dal ballatoio sul cortile, balconi su Via Pizzi."}, {"num": "03", "floor": "P02", "building": "PA", "title": "Piano Secondo", "wing": "Appartamenti", "height": "3,17 m", "totalMq": "255", "imgSrc": "images/2_PIANTA PIANO_03_STATO DI FATTO_PIANO SECONDO_Palazzina.jpg", "imgSrc2": "images/2_PIANTA PIANO_03_SENZA TRAMEZZI_PIANO SECONDO_Palazzina.jpg", "notes": "Locali abitativi serviti dalla scala e dal ballatoio sul cortile, balconi su Via Pizzi."}, {"num": "04", "floor": "P03", "building": "PA", "title": "Piano Terzo", "wing": "Appartamenti", "height": "3,06 m", "totalMq": "252", "imgSrc": "images/2_PIANTA PIANO_04_STATO DI FATTO_PIANO TERZO_Palazzina.jpg", "imgSrc2": "images/2_PIANTA PIANO_04_SENZA TRAMEZZI_PIANO TERZO_Palazzina.jpg", "notes": "Locali abitativi serviti dalla scala e dal ballatoio sul cortile, balconi su Via Pizzi."}, {"num": "05", "floor": "P04", "building": "PA", "title": "Sottotetto", "wing": "Sottotetto Non Abitabile", "height": "fino a 2,65 m", "totalMq": "84", "imgSrc": "images/2_PIANTA PIANO_05_STATO DI FATTO_SOTTOTETTO_Palazzina.jpg", "imgSrc2": "images/2_PIANTA PIANO_05_SENZA TRAMEZZI_SOTTOTETTO_Palazzina.jpg", "notes": "Sottotetto sotto le falde, non abitabile: nella S.C.V. conta al 35%."}, {"num": "06", "floor": "P00", "building": "LO", "title": "Piano Terreno", "wing": "Laboratorio Artigiano", "height": "4,05 m", "totalMq": "181", "imgSrc": "images/2_PIANTA PIANO_06_STATO DI FATTO_PIANO TERRENO_Loft.jpg", "imgSrc2": "images/2_PIANTA PIANO_06_SENZA TRAMEZZI_PIANO TERRENO_Loft.jpg", "notes": "Un unico ambiente con ingressi dal cortile, diviso da pilastri."}, {"num": "07", "floor": "P01", "building": "LO", "title": "Piano Primo", "wing": "Deposito", "height": "sotto le falde", "totalMq": "48", "imgSrc": "images/2_PIANTA PIANO_07_STATO DI FATTO_PIANO PRIMO_Loft.jpg", "imgSrc2": "images/2_PIANTA PIANO_07_SENZA TRAMEZZI_PIANO PRIMO_Loft.jpg", "notes": "Deposito sotto il tetto in legno: nella S.C.V. conta al 35%."}];
const EXISTING_SURVEY = [{"building": "PA", "code": "P00", "label": "Piano terreno", "lorda": 240, "scv": 260, "su": 144, "uso": "locali commerciali", "nota": "240 mq + 20 mq (50% box auto)", "locali": [{"nome": "Locale commerciale su Via Pizzi", "mq": 42, "h": "4,05", "su": true}, {"nome": "Locale commerciale sul cortile", "mq": 41, "h": "4,05", "su": true}, {"nome": "Locale commerciale d'angolo", "mq": 22, "h": "4,05", "su": true}, {"nome": "Locale commerciale su Via Foggia", "mq": 21, "h": "4,05", "su": true}, {"nome": "Locale commerciale su Via Pizzi", "mq": 18, "h": "4,05", "su": true}, {"nome": "Scala e androne", "mq": 69, "h": "", "su": false}, {"nome": "Box auto", "mq": 40, "h": "", "su": false}]}, {"building": "PA", "code": "P01", "label": "Piano 1°", "lorda": 240, "su": 177, "uso": "appartamenti", "nota": "240 mq + 16 mq (50% balconi e ballatoio)", "locali": [{"nome": "Locali abitativi su Via Pizzi, lato est", "mq": 58, "h": "3,17", "su": true}, {"nome": "Locali abitativi sul cortile, lato est", "mq": 57, "h": "3,17", "su": true}, {"nome": "Locali abitativi su Via Pizzi, lato Via Foggia", "mq": 41, "h": "3,17", "su": true}, {"nome": "Locali abitativi sul cortile, lato Via Foggia", "mq": 21, "h": "3,17", "su": true}, {"nome": "Scala", "mq": 17, "h": "", "su": false}], "scv": 256}, {"building": "PA", "code": "P02", "label": "Piano 2°", "lorda": 240, "su": 177, "uso": "appartamenti", "nota": "240 mq + 15 mq (50% balconi e ballatoio)", "locali": [{"nome": "Locali abitativi su Via Pizzi, lato est", "mq": 58, "h": "3,17", "su": true}, {"nome": "Locali abitativi sul cortile, lato est", "mq": 57, "h": "3,17", "su": true}, {"nome": "Locali abitativi su Via Pizzi, lato Via Foggia", "mq": 41, "h": "3,17", "su": true}, {"nome": "Locali abitativi sul cortile, lato Via Foggia", "mq": 21, "h": "3,17", "su": true}, {"nome": "Scala", "mq": 17, "h": "", "su": false}], "scv": 255}, {"building": "PA", "code": "P03", "label": "Piano 3°", "lorda": 240, "su": 177, "uso": "appartamenti", "nota": "240 mq + 12 mq (50% balconi e ballatoio)", "locali": [{"nome": "Locali abitativi su Via Pizzi, lato est", "mq": 58, "h": "3,06", "su": true}, {"nome": "Locali abitativi sul cortile, lato est", "mq": 57, "h": "3,06", "su": true}, {"nome": "Locali abitativi su Via Pizzi, lato Via Foggia", "mq": 41, "h": "3,06", "su": true}, {"nome": "Locali abitativi sul cortile, lato Via Foggia", "mq": 21, "h": "3,06", "su": true}, {"nome": "Scala", "mq": 17, "h": "", "su": false}], "scv": 252}, {"building": "PA", "code": "P04", "label": "Sottotetto", "lorda": 240, "scv": 84, "su": 0, "uso": "sottotetto non abitabile", "nota": "240 mq × 35%", "locali": [{"nome": "Sottotetto non abitabile", "mq": 209, "h": "", "su": false}]}, {"building": "LO", "code": "P00", "label": "Piano terreno", "lorda": 181, "scv": 181, "su": 156, "uso": "laboratorio artigiano", "nota": "", "locali": [{"nome": "Laboratorio", "mq": 156, "h": "4,05", "su": true}]}, {"building": "LO", "code": "P01", "label": "Piano 1°", "lorda": 138, "scv": 48, "su": 0, "uso": "deposito", "nota": "138 mq × 35%", "locali": [{"nome": "Deposito sotto le falde", "mq": 126, "h": "", "su": false}]}];
function renderTotals() {
const el = document.getElementById('tot-cards'); if (!el) return;
const f = n => typeof n === 'string' ? n : (n == null || n === '' || Math.round(Number(n)) === 0) ? '—' : (n < 0 ? '−' : '') + Math.abs(Math.round(Number(n))).toLocaleString('it-IT', { useGrouping: 'always' });
const sum = (a, g) => a.reduce((t, x) => t + g(x), 0);
const PLORDA = {"PA": 1200, "LO": 386};
const B = ['PA', 'LO'].map(code => {
const sv = EXISTING_SURVEY.filter(x => x.building === code), un = PROJECT_UNITS.filter(u => u.floor.startsWith(code));
return { lorda: sum(sv, x => x.lorda), sfScv: sum(sv, x => x.scv), sfSu: sum(sv, x => x.su), pLorda: PLORDA[code], pScv: sum(un, unitScv), pSu: sum(un, unitSlp) };
});
const T = Object.fromEntries(Object.keys(B[0]).map(k => [k, B[0][k] + B[1][k]]));
const tab = (title, kick, heads, rows, o = {}) => {
const hl = o.hl ?? heads.length - 2;
const big = o.big ? 'text-[11px] sm:text-base' : 'text-[11px] sm:text-xs';
return `<div class="bento-card bg-white overflow-hidden ${o.cls || ''}">
<div class="px-4 sm:px-5 pt-4 pb-3 border-b border-line"><div class="font-mono-tech text-[10px] uppercase tracking-wider text-brand font-semibold">${kick}</div><h3 class="font-bold text-base sm:text-lg text-ink">${title}</h3></div>
<div class="overflow-x-auto"><table class="w-full border-collapse ${o.vw ? 'table-fixed' : ''} font-mono-tech ${big}">${o.vw ? `<colgroup><col>${heads.slice(1).map(() => `<col style="width:${o.vw}">`).join('')}</colgroup>` : ''}
<thead class="text-[10px] sm:text-[11px] uppercase"><tr class="bg-pearl text-muted border-b-2 border-brand"><th class="py-2 px-2 sm:px-4 text-left font-semibold">${heads[0]}</th>${heads.slice(1).map((h, i) => `<th class="py-2 px-2 sm:px-4 ${o.hleft ? 'text-left' : 'text-right'} font-semibold ${i === hl ? 'bg-brand-tint text-brand' : ''}">${h}</th>`).join('')}</tr></thead>
<tbody class="text-ink">${rows.map(r => r.sec ? `<tr><td colspan="${heads.length}" class="pt-3 pb-1 px-2 sm:px-4 text-[10px] uppercase tracking-wider text-brand font-semibold">${r.sec}</td></tr>` :
`<tr class="${r.tot ? 'border-t-2 border-ink bg-pearl font-bold' : 'border-t border-line'}"><td class="py-2 px-2 sm:px-4 ${r.tot ? '' : 'text-ink'}">${r.k}</td>${r.v.map((v, i) => `<td class="py-2 px-2 sm:px-4 ${o.hleft ? 'text-left' : 'text-right'} whitespace-nowrap ${i === hl ? 'bg-brand-tint text-brand font-bold' : ''}">${f(v)}${typeof v === 'string' || v == null || Math.round(v) === 0 ? '' : ' mq'}</td>`).join('')}</tr>`).join('')}</tbody>
</table></div>${o.foot ? `<p class="px-4 sm:px-5 py-3.5 border-t border-line text-sm leading-relaxed text-ink/80">${o.foot}</p>` : ''}</div>`;
};
const HD = ['Superficie', 'Palazzina', 'Loft nel cortile', 'Totale'];
const rb = (k, g, tot) => ({ k, v: [g(B[0]), g(B[1]), g(T)], tot });
const attuale = tab('Stato attuale', 'Riepilogo', HD, [
rb('Superficie lorda costruita', c => c.lorda), rb('Superficie commerciale vendibile', c => c.sfScv, 1), rb('Superficie utile', c => c.sfSu, 1)], { big: 1,
foot: `I valori sono ricavati dalle tavole dello stato di fatto. La superficie commerciale conta i balconi e i box al 50%, il sottotetto e il deposito al 35%, e comprende scala e androne.` });
const progetto = tab('Progetto', 'Riepilogo', HD, [
rb('Superficie lorda costruita', c => c.pLorda), rb('Superficie commerciale vendibile', c => c.pScv, 1), rb('Superficie utile', c => c.pSu, 1)], { big: 1,
foot: `Rispetto allo stato attuale la superficie utile cresce del <strong>${((T.pSu - T.sfSu) / T.sfSu * 100).toLocaleString('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</strong>: il sottotetto della palazzina diventa abitabile e i loft guadagnano un soppalco. Le parti comuni (scala, ascensore, androne e cortile) non sono comprese nella superficie commerciale di progetto: restano in comproprietà tra i proprietari delle unità, ciascuno per la sua quota millesimale.` });
const dif = (a_, p_) => { const d = p_ - a_; if (!Math.round(d)) return '—'; return (d > 0 ? '+' : '−') + f(Math.abs(d)) + ' mq<span class="hidden sm:inline"> · </span><br class="sm:hidden">' + (d > 0 ? '+' : '−') + Math.abs(d / a_ * 100).toLocaleString('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%'; };
const confronto = tab('Confronto tra stato attuale e progetto', 'Valori complessivi · Palazzina + loft nel cortile', ['Superficie', 'Stato attuale', 'Progetto', 'Differenza'], [
{ k: 'Superficie lorda costruita', v: [T.lorda, T.pLorda, dif(T.lorda, T.pLorda)] },
{ k: 'Superficie commerciale vendibile', v: [T.sfScv, T.pScv, dif(T.sfScv, T.pScv)], tot: 1 },
{ k: 'Superficie utile', v: [T.sfSu, T.pSu, dif(T.sfSu, T.pSu)], tot: 1 }], { big: 1, hl: 1, cls: 'xl:col-span-2', vw: '20%', hleft: 1 });
el.className = 'grid grid-cols-1 xl:grid-cols-2 gap-4 items-start';
el.innerHTML = attuale + progetto + confronto;
document.getElementById('tot-note').innerHTML = '';
}
function renderSurvey() {
const body = document.getElementById('survey-body'); if (!body) return;
const fmt = n => String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
let html = '', tScv = 0, tSu = 0;
['PA', 'LO'].forEach(b => {
const fl = EXISTING_SURVEY.filter(f => f.building === b); if (!fl.length) return;
html += `<tr class="bg-pearl"><td colspan="4" class="py-2 px-3 font-semibold uppercase text-[11px] text-brand">${BUILDINGS[b].label}</td></tr>`;
fl.forEach(f => { tScv += f.scv; tSu += f.su;
html += `<tr><td class="py-2.5 px-3 font-semibold whitespace-nowrap">${f.label}</td><td class="py-2.5 px-3">${f.uso}</td><td class="py-2.5 px-3 text-right whitespace-nowrap">${fmt(f.scv)} mq</td><td class="py-2.5 px-3 text-right whitespace-nowrap">${f.su ? fmt(f.su) + ' mq' : '-'}</td></tr>`; });
});
body.innerHTML = html;
document.getElementById('survey-foot').innerHTML = `<tr><td class="py-3 px-3" colspan="2">Totale rilievo (S.C.V. con balconi e box al 50%, sottotetti al 35%)</td><td class="py-3 px-3 text-right whitespace-nowrap">${fmt(tScv)} mq</td><td class="py-3 px-3 text-right whitespace-nowrap">${fmt(tSu)} mq</td></tr>`;
const N = 'font-mono-tech text-xs sm:text-sm text-right whitespace-nowrap'; const TH2 = TH.replace('px-4', 'px-2 sm:px-4').replace('tracking-wider', 'sm:tracking-wider');
document.getElementById('survey-floors').innerHTML = EXISTING_SURVEY.map(f => `
<div class="bento-card overflow-hidden">${cardHead(pianoShort(f.label), f.uso ? 'Uso attuale: ' + f.uso : '', BUILDINGS[f.building].label, `sf-${f.building}-${f.code}`)}<div class="overflow-x-auto"><table class="w-full sm:min-w-[480px] text-left border-collapse">
<thead><tr><th class="${TH2}">Locale</th><th class="${TH2} text-right sm:w-44">Altezza</th><th class="${TH2} text-right sm:w-44">Superficie</th><th class="${TH2} text-center sm:w-28">In S.U.</th></tr></thead>
<tbody>${f.locali.map(r => `<tr class="border-t border-line"><td class="py-2.5 px-2 sm:px-4 text-sm font-semibold text-ink">${r.nome}</td><td class="py-2.5 px-2 sm:px-4 ${N} text-muted">${r.h ? r.h + ' m' : '–'}</td><td class="py-2.5 px-2 sm:px-4 ${N} text-ink">${fmt(r.mq)} mq</td><td class="py-2.5 px-2 sm:px-4 text-sm text-center text-muted">${r.su ? 'sì' : 'no'}</td></tr>`).join('')}</tbody>
<tfoot><tr class="bg-brand-tint border-t border-line"><td class="py-3 px-2 sm:px-4 text-sm font-semibold text-ink" colspan="2">S.U. · superficie utile</td><td class="py-3 px-2 sm:px-4 ${N} font-semibold text-brand">${f.su ? fmt(f.su) + ' mq' : '–'}</td><td></td></tr>
<tr class="bg-brand-tint border-t border-line"><td class="py-3 px-2 sm:px-4 text-sm font-semibold text-ink" colspan="2">S.C.V. · superficie commerciale vendibile${f.nota ? `<div class="text-xs font-normal text-muted">${f.nota}</div>` : ''}</td><td class="py-3 px-2 sm:px-4 ${N} font-semibold text-brand">${fmt(f.scv)} mq</td><td></td></tr></tfoot>
</table></div></div>`).join('');
}
const BUILDINGS = {
PA: { label: 'Palazzina', full: 'Palazzina su Via Pizzi e Via Foggia', levels: 'terreno · primo · secondo · terzo · sottotetto' },
LO: { label: 'Loft nel cortile', full: 'Manica dei loft nel cortile', levels: 'terreno · soppalco · sottotetto' }
};
const PROJECT_FLOORS = [{"id": "PA-P00", "building": "PA", "code": "P00", "label": "Piano Terreno", "arredata": "images/2_PIANTA PIANO_08_PROGETTO_PIANTA ARREDATA_PIANO TERRENO_Palazzina.jpg", "tecnica": "images/2_PIANTA PIANO_09_PROGETTO_TAVOLA TECNICA_PIANO TERRENO_Palazzina.jpg"}, {"id": "PA-P01", "building": "PA", "code": "P01", "label": "Piano Primo", "arredata": "images/2_PIANTA PIANO_10_PROGETTO_PIANTA ARREDATA_PIANO PRIMO_Palazzina.jpg", "tecnica": "images/2_PIANTA PIANO_11_PROGETTO_TAVOLA TECNICA_PIANO PRIMO_Palazzina.jpg"}, {"id": "PA-P02", "building": "PA", "code": "P02", "label": "Piano Secondo", "arredata": "images/2_PIANTA PIANO_12_PROGETTO_PIANTA ARREDATA_PIANO SECONDO_Palazzina.jpg", "tecnica": "images/2_PIANTA PIANO_13_PROGETTO_TAVOLA TECNICA_PIANO SECONDO_Palazzina.jpg"}, {"id": "PA-P03", "building": "PA", "code": "P03", "label": "Piano Terzo", "arredata": "images/2_PIANTA PIANO_14_PROGETTO_PIANTA ARREDATA_PIANO TERZO_Palazzina.jpg", "tecnica": "images/2_PIANTA PIANO_15_PROGETTO_TAVOLA TECNICA_PIANO TERZO_Palazzina.jpg"}, {"id": "PA-P04", "building": "PA", "code": "P04", "label": "Sottotetto", "arredata": "images/2_PIANTA PIANO_16_PROGETTO_PIANTA ARREDATA_SOTTOTETTO_Palazzina.jpg", "tecnica": "images/2_PIANTA PIANO_17_PROGETTO_TAVOLA TECNICA_SOTTOTETTO_Palazzina.jpg"}, {"id": "LO-P00", "building": "LO", "code": "P00", "label": "Piano Terreno", "arredata": "images/2_PIANTA PIANO_18_PROGETTO_PIANTA ARREDATA_PIANO TERRENO_Loft.jpg", "tecnica": "images/2_PIANTA PIANO_19_PROGETTO_TAVOLA TECNICA_PIANO TERRENO_Loft.jpg"}, {"id": "LO-P01", "building": "LO", "code": "P01", "label": "Soppalco", "arredata": "images/2_PIANTA PIANO_20_PROGETTO_PIANTA ARREDATA_SOPPALCO_Loft.jpg", "tecnica": "images/2_PIANTA PIANO_21_PROGETTO_TAVOLA TECNICA_SOPPALCO_Loft.jpg"}, {"id": "LO-P02", "building": "LO", "code": "P02", "label": "Sottotetto", "arredata": "images/2_PIANTA PIANO_22_PROGETTO_PIANTA ARREDATA_SOTTOTETTO_Loft.jpg", "tecnica": "images/2_PIANTA PIANO_23_PROGETTO_TAVOLA TECNICA_SOTTOTETTO_Loft.jpg"}];
const SCV_COEFF = [
{ key: 'vani_int',       comp: 'Vani principali e accessori diretti', cond: 'Superficie interna, muri interni e perimetrali (max 50 cm)', label: '100%', c: 1.00, o: '100%' },
{ key: 'vani_comuni',    comp: 'Vani principali e accessori diretti', cond: 'Muri in comune con altre unità (max 25 cm)', label: '50%', c: 0.50, o: '50%' },
{ key: 'balc_com_25',    comp: 'Balconi e logge', cond: 'Comunicanti con vani principali: fino a 25 mq', label: '50%', c: 0.50, o: '50%' },
{ key: 'balc_com_ecc',   comp: 'Balconi e logge', cond: 'Comunicanti: eccedenza oltre 25 mq', label: '50%', c: 0.50, o: '50%' },
{ key: 'balc_ncom_25',   comp: 'Balconi e logge', cond: 'Non comunicanti: fino a 25 mq', label: '50%', c: 0.50, o: '50%' },
{ key: 'balc_ncom_ecc',  comp: 'Balconi e logge', cond: 'Non comunicanti: eccedenza oltre 25 mq', label: '50%', c: 0.50, o: '50%' },
{ key: 'verande',        comp: 'Balconi e logge', cond: 'Verande/logge chiuse e abitabili', label: '80%', c: 0.80, o: '80%' },
{ key: 'terrazzi',       comp: 'Terrazzi', cond: 'Superficie del terrazzo', label: '35%', c: 0.35, o: '35%' },
{ key: 'ballatoio',      comp: 'Ballatoio comune', cond: 'Quota del ballatoio di accesso condiviso tra più unità', label: '50%', c: 0.50, o: '50%' },
{ key: 'disimpegno',     comp: 'Spazi in comproprietà', cond: 'Se presenti: superficie divisa in parti uguali tra le unità interessate, quota contata come vano', label: '100%', c: 1.00, o: '100%' },
{ key: 'cantina_coll',   comp: 'Cantina, soffitta, solaio', cond: 'Collegata ai vani principali', label: '25%', c: 0.25, o: '25%' },
{ key: 'cantina_ncoll',  comp: 'Cantina, soffitta, solaio', cond: 'Non collegata', label: '20%', c: 0.20, o: '20%' },
{ key: 'box',            comp: 'Box auto', cond: '', label: '50%', c: 0.50, o: '50%' },
{ key: 'posto_coperto',  comp: 'Posto auto', cond: 'Coperto', label: '35%', c: 0.35, o: '35%' },
{ key: 'posto_scoperto', comp: 'Posto auto', cond: 'Scoperto', label: '20%', c: 0.20, o: '20%' },
{ key: 'giardino',       comp: 'Cortile in uso esclusivo / area scoperta', cond: "Fino alla superficie dell'unità", label: '10%', c: 0.10, o: '10%' },
{ key: 'giardino_ecc',   comp: 'Cortile in uso esclusivo / area scoperta', cond: 'Eccedenza', label: '2%', c: 0.02, o: '2%' },
{ key: 'sgombero',       comp: 'Locali sgombero', cond: 'Sottotetti a uso sgombero (non abitabili)', label: '35%', c: 0.35, o: '35%' },
{ key: 'mansarda_rif',   comp: 'Mansarda non abitabile ma rifinita', cond: 'Collegata', label: '50%', c: 0.50, o: '50%' },
{ key: 'mansarda_abit',  comp: 'Sottotetto/mansarda abitabile', cond: 'Con requisiti di abitabilità e collegamento', label: '100%', c: 1.00, o: '100%' },
{ key: 'mansarda_hrid',  comp: 'Sottotetto/mansarda abitabile', cond: 'Parti con altezza inferiore 1.60 m', label: '35%', c: 0.35, o: '35%' }
];
const SLP_RULES = [
{ key: 'abitabili', el: 'Superficie di pavimento dei locali, misurata al filo interno dei muri', comp: 'Locali dell\'unità', cond: 'Superficie di pavimento al filo interno dei muri, con altezza pari o superiore a 1,60 m', norma: 'Inclusi', inc: true },
{ key: 'disimpegno', el: 'Quota degli spazi chiusi in comproprietà, se presenti (superficie divisa in parti uguali tra le unità interessate)', comp: 'Spazi in comproprietà', cond: 'Se presenti: quota di ciascuna unità, superficie divisa in parti uguali', norma: 'Inclusi', inc: true },
{ key: 'hbassa',    el: 'Parti di locale con altezza inferiore a 1,60 m', norma: 'Esclusi', inc: false },
{ key: 'muri',      el: 'Muri perimetrali e interni, pilastri, tramezzi', norma: 'Esclusi', inc: false },
{ key: 'sguinci',   el: 'Sguinci, vani di porte e finestre, nicchie', norma: 'Esclusi', inc: false },
{ key: 'scale',     el: 'Scale interne all\'unità', norma: 'Esclusi', inc: false },
{ key: 'comuni',    el: 'Parti comuni: vani scala, ascensori, androni e corridoi comuni', norma: 'Esclusi', inc: false },
{ key: 'balconi',   el: 'Balconi, terrazze, logge, porticati', norma: 'Esclusi', inc: false },
{ key: 'cantine',   el: 'Cantine, soffitte e locali di deposito', norma: 'Esclusi', inc: false },
{ key: 'sottotetti',el: 'Locali sgombero: sottotetti non abitabili', norma: 'Esclusi', inc: false },
{ key: 'box',       el: 'Box, autorimesse e posti auto', norma: 'Esclusi', inc: false },
{ key: 'tecnici',   el: 'Volumi e locali tecnici', norma: 'Esclusi', inc: false }
];
const SHOW_UNITS = true;
const PROJECT_UNITS = [{"floor": "LO-P00", "name": "Loft 1", "n": 1, "sup": {"vani_int": 45, "sgombero": 18}, "slpSup": {"abitabili": 37}, "locali": [["soggiorno | cucina", 20], ["bagno", 3], ["lavanderia", 4], ["soppalco", 10], ["sottotetto uso sgombero", 18]], "img": "images/3_PIANTA APPARTAMENTO_01_LOFT.jpg"}, {"floor": "LO-P00", "name": "Loft 2", "n": 2, "sup": {"vani_int": 42, "sgombero": 18}, "slpSup": {"abitabili": 37}, "locali": [["soggiorno | cucina", 20], ["bagno", 3], ["lavanderia", 4], ["soppalco", 10], ["sottotetto uso sgombero", 18]], "img": "images/3_PIANTA APPARTAMENTO_02_LOFT.jpg"}, {"floor": "LO-P00", "name": "Loft 3", "n": 3, "sup": {"vani_int": 42, "sgombero": 18}, "slpSup": {"abitabili": 37}, "locali": [["soggiorno | cucina", 20], ["bagno", 3], ["lavanderia", 4], ["soppalco", 10], ["sottotetto uso sgombero", 18]], "img": "images/3_PIANTA APPARTAMENTO_03_LOFT.jpg"}, {"floor": "LO-P00", "name": "Loft 4", "n": 4, "sup": {"vani_int": 42, "sgombero": 18}, "slpSup": {"abitabili": 37}, "locali": [["soggiorno | cucina", 20], ["bagno", 3], ["lavanderia", 4], ["soppalco", 10], ["sottotetto uso sgombero", 18]], "img": "images/3_PIANTA APPARTAMENTO_04_LOFT.jpg"}, {"floor": "LO-P00", "name": "Loft 5", "n": 5, "sup": {"vani_int": 42, "sgombero": 18}, "slpSup": {"abitabili": 37}, "locali": [["soggiorno | cucina", 20], ["bagno", 3], ["lavanderia", 4], ["soppalco", 10], ["sottotetto uso sgombero", 18]], "img": "images/3_PIANTA APPARTAMENTO_05_LOFT.jpg"}, {"floor": "LO-P00", "name": "Loft 6", "n": 6, "sup": {"vani_int": 43, "sgombero": 18}, "slpSup": {"abitabili": 37}, "locali": [["soggiorno | cucina", 20], ["bagno", 3], ["lavanderia", 4], ["soppalco", 10], ["sottotetto uso sgombero", 18]], "img": "images/3_PIANTA APPARTAMENTO_06_LOFT.jpg"}, {"floor": "PA-P00", "name": "Spazio 7", "n": 7, "sup": {"vani_int": 80}, "slpSup": {"abitabili": 61}, "locali": [["sala su via foggia", 19], ["bagno", 2], ["sala d’angolo", 22], ["ingresso e accoglienza", 18]], "img": "images/3_PIANTA APPARTAMENTO_07_PIANO TERRENO_PALAZZINA.jpg"}, {"floor": "PA-P00", "name": "Spazio 8", "n": 8, "sup": {"vani_int": 102}, "slpSup": {"abitabili": 83}, "locali": [["sala sul cortile", 39], ["bagno", 2], ["sala su via pizzi", 42]], "img": "images/3_PIANTA APPARTAMENTO_08_PIANO TERRENO_PALAZZINA.jpg"}, {"floor": "PA-P01", "name": "9", "n": 9, "sup": {"vani_int": 79, "balc_com_25": 9, "ballatoio": 6}, "slpSup": {"abitabili": 61}, "locali": [["soggiorno | cucina", 31], ["disimpegno", 3], ["bagno", 6], ["camera doppia", 21]], "img": "images/3_PIANTA APPARTAMENTO_09_PIANO 1_PALAZZINA.jpg"}, {"floor": "PA-P01", "name": "10", "n": 10, "sup": {"vani_int": 139, "balc_com_25": 12, "ballatoio": 6}, "slpSup": {"abitabili": 110}, "locali": [["soggiorno | cucina", 37], ["ingresso | disimpegno", 10], ["bagno", 5], ["studio", 10], ["camera doppia", 15], ["camera singola", 14], ["disimpegno", 2], ["bagno", 4], ["camera padronale", 13]], "img": "images/3_PIANTA APPARTAMENTO_10_PIANO 1_PALAZZINA.jpg"}, {"floor": "PA-P02", "name": "11", "n": 11, "sup": {"vani_int": 79, "balc_com_25": 9, "ballatoio": 6}, "slpSup": {"abitabili": 61}, "locali": [["soggiorno | cucina", 31], ["disimpegno", 3], ["bagno", 6], ["camera doppia", 21]], "img": "images/3_PIANTA APPARTAMENTO_11_PIANO 2_PALAZZINA.jpg"}, {"floor": "PA-P02", "name": "12", "n": 12, "sup": {"vani_int": 139, "balc_com_25": 9, "ballatoio": 6}, "slpSup": {"abitabili": 110}, "locali": [["soggiorno | cucina", 37], ["ingresso | disimpegno", 10], ["bagno", 5], ["studio", 10], ["camera doppia", 15], ["camera singola", 14], ["disimpegno", 2], ["bagno", 4], ["camera padronale", 13]], "img": "images/3_PIANTA APPARTAMENTO_12_PIANO 2_PALAZZINA.jpg"}, {"floor": "PA-P03", "name": "13", "n": 13, "sup": {"vani_int": 79, "balc_com_25": 6, "ballatoio": 4}, "slpSup": {"abitabili": 61}, "locali": [["soggiorno | cucina", 31], ["disimpegno", 3], ["bagno", 6], ["camera doppia", 21]], "img": "images/3_PIANTA APPARTAMENTO_13_PIANO 3_PALAZZINA.jpg"}, {"floor": "PA-P03", "name": "14", "n": 14, "sup": {"vani_int": 64, "ballatoio": 4}, "slpSup": {"abitabili": 51}, "locali": [["soggiorno | cucina", 17], ["ingresso", 5], ["bagno", 5], ["studio", 10], ["camera doppia", 14]], "img": "images/3_PIANTA APPARTAMENTO_14_PIANO 3_PALAZZINA.jpg"}, {"floor": "PA-P03", "name": "15", "n": 15, "sup": {"vani_int": 74, "balc_com_25": 6, "ballatoio": 4}, "slpSup": {"abitabili": 58}, "locali": [["soggiorno | cucina", 34], ["disimpegno", 4], ["bagno", 3], ["camera doppia", 17]], "img": "images/3_PIANTA APPARTAMENTO_15_PIANO 3_PALAZZINA.jpg"}, {"floor": "PA-P04", "name": "Attico 16", "n": 16, "sup": {"vani_int": 42, "terrazzi": 12}, "slpSup": {"abitabili": 35}, "locali": [["cucina", 12], ["ingresso", 3], ["bagno", 4], ["camera doppia", 16]], "img": "images/3_PIANTA APPARTAMENTO_16_SOTTOTETTO_PALAZZINA.jpg"}, {"floor": "PA-P04", "name": "Attico 17", "n": 17, "sup": {"vani_int": 45, "terrazzi": 13}, "slpSup": {"abitabili": 37}, "locali": [["soggiorno | cucina", 17], ["disimpegno", 2], ["bagno", 4], ["camera doppia", 14]], "img": "images/3_PIANTA APPARTAMENTO_17_SOTTOTETTO_PALAZZINA.jpg"}, {"floor": "PA-P04", "name": "Attico 18", "n": 18, "sup": {"vani_int": 79, "terrazzi": 13}, "slpSup": {"abitabili": 62}, "locali": [["soggiorno | cucina", 19], ["bagno", 4], ["ingresso", 2], ["camera doppia", 15], ["disimpegno", 3], ["bagno", 5], ["camera doppia", 14]], "img": "images/3_PIANTA APPARTAMENTO_18_SOTTOTETTO_PALAZZINA.jpg"}, {"floor": "PA-P00", "name": "Box B 1", "sup": {"box": 26}, "slpSup": {"abitabili": 0}, "locali": []}, {"floor": "PA-P00", "name": "Box B 2", "sup": {"box": 14}, "slpSup": {"abitabili": 0}, "locali": []}];
const VIEW_LABELS = { arredata: 'Pianta Arredata', tecnica: 'Tavola Tecnica' };
const state = {
activeTab: 'trasporti',
existingMode: 'esistente',
filterBuilding: 'ALL', filterFloor: 'ALL',
filterView: 'tutte',
lightbox: { open: false, type: null, itemId: null, unitView: 'arredata', zoom: 1, contentHtml: '', svgRaw: '', filename: 'planimetria.svg' }
};
function applyJustifiedLayout() {
const isWide = window.innerWidth >= 640;
document.querySelectorAll('.justified-row').forEach(row => {
row.querySelectorAll('.justified-item').forEach(item => {
const img = item.querySelector('img');
if (!img) return;
if (!isWide) {
item.style.flex = 'none';
item.style.width = '100%';
} else if (img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
const ratio = img.naturalWidth / img.naturalHeight;
item.style.width = '';
item.style.flex = `${ratio.toFixed(6)} 1 0%`;
}
});
});
}
function alignPositionRow() {
const row = document.getElementById('position-showcase-row');
const leftBox = document.getElementById('position-left-box');
const leftCaption = document.getElementById('position-left-caption');
const rightTop = document.getElementById('position-right-top');
const rightBottom = document.getElementById('position-right-bottom');
if (!row || !leftBox || !leftCaption || !rightTop || !rightBottom) return;
const leftImg = leftBox.querySelector('img');
if (window.innerWidth < 1024) { leftBox.style.width = ''; return; }
if (!leftImg?.complete || !leftImg.naturalWidth) return;
const rL = leftImg.naturalWidth / leftImg.naturalHeight;
const rowWidth = row.clientWidth - 20;
const chromeW = 22;
const chromeH = 22 + leftCaption.offsetHeight;
let wL = Math.round(rowWidth * 0.46);
leftBox.style.width = `${wL}px`;
applyJustifiedLayout();
for (let i = 0; i < 6; i++) {
const rightH = rightTop.offsetHeight + 16 + rightBottom.offsetHeight;
const targetImgH = Math.max(240, rightH - chromeH);
const nextW = Math.min(Math.round(rowWidth * 0.56), Math.max(Math.round(rowWidth * 0.36), Math.round(targetImgH * rL + chromeW)));
if (Math.abs(nextW - wL) <= 1) break;
wL = nextW;
leftBox.style.width = `${wL}px`;
applyJustifiedLayout();
}
}
function alignComplexShowcaseRow() {
const row = document.getElementById('complex-showcase-row');
const leftBox = document.getElementById('complex-left-box');
const rightBox = document.getElementById('complex-right-box');
const midText = document.getElementById('complex-mid-text');
const midPhotos = document.getElementById('complex-mid-photos');
if (!row || !leftBox || !rightBox || !midText || !midPhotos) return;
const leftImg = leftBox.querySelector('img');
const rightImg = rightBox.querySelector('img');
if (window.innerWidth < 1024) { leftBox.style.width = ''; rightBox.style.width = ''; return; }
if (!leftImg?.complete || !rightImg?.complete || !leftImg.naturalWidth || !rightImg.naturalWidth) return;
const rL = leftImg.naturalWidth / leftImg.naturalHeight;
const rR = rightImg.naturalWidth / rightImg.naturalHeight;
const rowWidth = row.clientWidth - 48;
let targetH = (rowWidth * 0.50) / (rL + rR);
leftBox.style.width = `${Math.round(targetH * rL)}px`;
rightBox.style.width = `${Math.round(targetH * rR)}px`;
applyJustifiedLayout();
const finalH = Math.max(290, midText.offsetHeight + 16 + midPhotos.offsetHeight);
leftBox.style.width = `${Math.round(finalH * rL)}px`;
rightBox.style.width = `${Math.round(finalH * rR)}px`;
applyJustifiedLayout();
}
function alignCulturaRows() {
const topRow = document.getElementById('cultura-top-row');
const leftBox = document.getElementById('cultura-left-box');
const rightBox = document.getElementById('cultura-right-box');
if (topRow && leftBox && rightBox) {
const leftImg = leftBox.querySelector('img');
if (window.innerWidth < 1024) {
leftBox.style.width = '';
} else if (leftImg?.complete && leftImg.naturalWidth) {
const rL = leftImg.naturalWidth / leftImg.naturalHeight;
const rowW = topRow.clientWidth - 24;
let wL = Math.round(rowW * 0.46);
leftBox.style.width = `${wL}px`;
for (let i = 0; i < 4; i++) {
const targetH = Math.max(300, rightBox.offsetHeight);
const nextW = Math.min(Math.round(rowW * 0.56), Math.max(Math.round(rowW * 0.34), Math.round(targetH * rL)));
if (Math.abs(nextW - wL) <= 1) break;
wL = nextW;
leftBox.style.width = `${wL}px`;
}
}
}
const botRow = document.getElementById('cultura-bottom-row');
const teatroBox = document.getElementById('cultura-teatro-box');
const midBox = document.getElementById('cultura-mid-box');
const cardsBox = document.getElementById('cultura-cards-box');
if (botRow && teatroBox && midBox && cardsBox) {
const midImg = midBox.querySelector('img');
if (window.innerWidth < 1024) {
midBox.style.width = '';
} else if (midImg?.complete && midImg.naturalWidth) {
const rM = midImg.naturalWidth / midImg.naturalHeight;
const rowW = botRow.clientWidth - 48;
const refH = Math.max(teatroBox.offsetHeight, cardsBox.offsetHeight);
const idealW = Math.round(refH * rM);
midBox.style.width = `${Math.min(Math.round(rowW * 0.36), Math.max(Math.round(rowW * 0.24), idealW))}px`;
}
}
}
function refreshAllPhotoLayouts() {
applyJustifiedLayout();
alignPositionRow();
alignComplexShowcaseRow();
alignCulturaRows();
}
function initJustifiedGalleries() {
document.querySelectorAll('.justified-row img, #position-showcase-row img, #complex-showcase-row img, #cultura-top-row img, #cultura-bottom-row img').forEach(img => {
if (!img.complete) img.addEventListener('load', refreshAllPhotoLayouts, { once: true });
});
refreshAllPhotoLayouts();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(refreshAllPhotoLayouts);
window.addEventListener('load', refreshAllPhotoLayouts);
window.addEventListener('resize', refreshAllPhotoLayouts);
if (typeof ResizeObserver !== 'undefined') {
const ro = new ResizeObserver(() => requestAnimationFrame(refreshAllPhotoLayouts));
const posRow = document.getElementById('position-showcase-row');
if (posRow) ro.observe(posRow);
}
}
function setHeroMedia(mode) {
['photo', 'sv', 'map'].forEach(m => {
document.getElementById(`hero-view-${m}`).classList.toggle('hidden', m !== mode);
document.getElementById(`hero-tab-${m}`).className = m === mode
? 'px-3 py-1.5 text-xs font-semibold bg-brand text-white cursor-pointer'
: 'px-3 py-1.5 text-xs font-semibold text-ink hover:bg-white cursor-pointer';
});
}
function renderNeighborhoodTabs() {
const tabsEl = document.getElementById('neighborhood-tabs');
const contentEl = document.getElementById('neighborhood-content');
tabsEl.innerHTML = NEIGHBORHOOD_TABS.map(tab => {
const active = tab.id === state.activeTab;
return `<button onclick="setNeighborhoodTab('${tab.id}')" class="flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${active ? 'border-brand text-brand bg-white' : 'border-transparent text-muted hover:text-ink hover:bg-white/60'}"><i data-lucide="${tab.icon}" class="w-4 h-4"></i><span>${tab.label}</span></button>`;
}).join('');
const activeData = NEIGHBORHOOD_TABS.find(t => t.id === state.activeTab);
contentEl.innerHTML = `<div class="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-line"><div class="text-sm font-medium text-ink">${activeData.summary}</div><span class="font-mono-tech text-xs text-brand font-semibold shrink-0 whitespace-nowrap">${activeData.items.length} PUNTI RILEVATI</span></div><div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">${activeData.items.map(item => `<div class="border border-line p-4 flex flex-col justify-between bg-pearl/30 hover:border-brand transition-colors"><div class="flex items-start justify-between gap-3 mb-2"><h4 class="font-bold text-sm text-ink">${item.name}</h4><span class="font-mono-tech text-xs font-semibold px-2 py-0.5 bg-brand-tint text-brand border border-brand/20 shrink-0 whitespace-nowrap">${item.dist}</span></div><div class="flex items-center justify-between text-xs mt-2 pt-2 border-t border-line"><span class="text-muted">${item.note}</span><span class="font-mono-tech font-semibold text-ink shrink-0 ml-2 whitespace-nowrap">${item.time}</span></div></div>`).join('')}</div>`;
lucide.createIcons();
}
function setNeighborhoodTab(tabId) { state.activeTab = tabId; renderNeighborhoodTabs(); }
function setExistingMode(mode) {
state.existingMode = mode;
document.getElementById('btn-mode-esistente').className = mode === 'esistente' ? 'px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer bg-brand text-white whitespace-nowrap' : 'px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-ink hover:bg-pearl whitespace-nowrap';
document.getElementById('btn-mode-senza-tramezzi').className = mode === 'senza_tramezzi' ? 'px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer bg-brand text-white whitespace-nowrap' : 'px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-ink hover:bg-pearl whitespace-nowrap';
renderExistingPlans();
}
function pianoShort(label) {
const l = String(label || '').split('—').pop().trim().toLowerCase();
const ord = { primo: '1°', secondo: '2°', terzo: '3°', quarto: '4°' };
if (l.includes('terreno')) return 'Piano terreno';
const m = l.match(/^(primo|secondo|terzo|quarto) piano seminterrato$/); if (m) return `Piano ${ord[m[1]]} seminterrato`;
if (l === 'piano seminterrato') return 'Piano seminterrato';
const n = l.match(/^piano (primo|secondo|terzo|quarto)$/); if (n) return `Piano ${ord[n[1]]}`;
return label;
}
const FLOOR_NOTES = {
'LO-P01': ['Soppalchi dei loft', 'Soppalchi dei loft 1 – 6: ognuno è compreso nella S.C.V. (100%) e nella S.U. del suo loft, riportate al piano terreno.'],
'LO-P02': ['Sottotetti dei loft', 'Sottotetti a uso sgombero dei loft 1 – 6: ognuno è compreso nella S.C.V. del suo loft (35%), non nella S.U.']
};
function apartmentsLine(floorId) {
const us = PROJECT_UNITS.filter(u => u.floor === floorId && !/^box/i.test(u.name));
if (!us.length) return FLOOR_NOTES[floorId] ? FLOOR_NOTES[floorId][0] : 'Unità in definizione';
const k = unitLabel(us[0]).split(' ')[0], pl = { Appartamento: 'Appartamenti', Spazio: 'Spazi', Attico: 'Attici', Loft: 'Loft' };
return `${us.length > 1 ? pl[k] : k} ${us.map(u => u.n).join(' - ')}`;
}
function existingSrc(fl) { return state.existingMode === 'esistente' ? fl.imgSrc : fl.imgSrc2; }
function existingCardHtml(fl) {
const src = existingSrc(fl);
return `<div id="sa-${fl.num}" class="bento-card bento-card-hover flex flex-col justify-between"><div class="p-4 border-b border-line bg-white"><div class="flex items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-wider font-semibold"><span class="text-brand">${fl.num} · Stato di fatto</span><span class="text-ink whitespace-nowrap">${pianoShort(fl.title)}</span></div><h3 class="font-bold text-sm text-ink mt-1">${fl.wing}</h3><div class="font-mono-tech text-[10px] text-muted mt-0.5">${fl.floor} · H. ${fl.height} · S.C.V. ${fl.totalMq} mq</div></div><div onclick="openExistingLightbox('${fl.num}')" class="p-4 cad-grid-bg-subtle cursor-pointer group relative"><div class="border border-line bg-white p-2 group-hover:border-brand transition-colors"><img src="${src}" alt="${BUILDINGS[fl.building].label}, ${fl.title}" class="w-full h-auto aspect-[297/210] object-contain block" loading="lazy" /></div><div class="zoom-hint absolute bottom-6 left-1/2 -translate-x-1/2 bg-brand text-white px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shadow"><i data-lucide="maximize-2" class="w-3.5 h-3.5"></i> A schermo intero</div></div><div class="p-4 border-t border-line bg-white flex flex-col gap-3"><p class="text-xs text-muted leading-relaxed">${fl.notes}</p><div class="flex items-center gap-2 pt-2 border-t border-line"><button onclick="openExistingLightbox('${fl.num}')" class="flex-1 inline-flex items-center justify-center gap-1.5 bg-white hover:bg-pearl text-ink border border-ink text-xs font-semibold py-2 px-3 transition-colors cursor-pointer whitespace-nowrap"><i data-lucide="maximize-2" class="w-3.5 h-3.5 text-brand"></i><span>A schermo intero</span></button><button onclick="downloadExistingPlan('${fl.num}')" class="inline-flex items-center justify-center gap-1.5 bg-brand hover:bg-brand-hover text-white text-xs font-semibold py-2 px-3.5 transition-colors cursor-pointer whitespace-nowrap"><i data-lucide="download" class="w-3.5 h-3.5"></i><span>Scarica</span></button></div></div></div>`;
}
function buildingHeaderHtml(key, extra) {
const b = BUILDINGS[key];
return `<div class="flex flex-wrap items-end justify-between gap-2 mb-4 pb-3 border-b border-line"><div><div class="font-mono-tech text-[11px] uppercase tracking-widest text-brand font-semibold">${b.full}</div><h3 class="text-xl font-bold text-ink mt-0.5">${b.label}</h3></div><span class="font-mono-tech text-[11px] text-muted">${extra || b.levels}</span></div>`;
}
function renderExistingPlans() {
document.getElementById('existing-plans-grid').innerHTML = ['PA', 'LO'].map(key => {
const floors = EXISTING_FLOORS.filter(f => f.building === key);
return `<div>${buildingHeaderHtml(key, `${floors.length} tavole`)}<div class="grid grid-cols-1 gap-6">${floors.map(existingCardHtml).join('')}</div></div>`;
}).join('');
lucide.createIcons();
}
function placeholderHtml(fl, view, heightClass) {
return `<div class="${heightClass} w-full flex flex-col items-center justify-center gap-2 text-center px-4"><i data-lucide="${view === 'arredata' ? 'sofa' : 'ruler'}" class="w-6 h-6 text-line"></i><div class="font-mono-tech text-[10px] uppercase tracking-wider text-muted">${VIEW_LABELS[view]} in arrivo</div><div class="font-mono-tech text-[9px] text-slate-400">${BUILDINGS[fl.building].label} · ${fl.label}</div></div>`;
}
function planImgHtml(fl, view, heightClass) {
return `<img src="${fl[view]}" alt="${VIEW_LABELS[view]} — ${BUILDINGS[fl.building].label} ${fl.label}" class="w-full ${heightClass} object-contain block" loading="lazy" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden'); lucide.createIcons();" /><div class="hidden">${placeholderHtml(fl, view, heightClass)}</div>`;
}
function projectPanelHtml(fl, view, heightClass) {
return `<div onclick="openProjectLightbox('${fl.id}', '${view}')" class="border border-line bg-white p-2 cursor-pointer group hover:border-brand transition-colors relative"><div class="font-mono-tech text-[10px] uppercase tracking-wider mb-1.5 flex items-center justify-between ${view === 'tecnica' ? 'text-brand font-semibold' : 'text-muted'}"><span>${view === 'arredata' ? '1 · ' : '2 · '}${VIEW_LABELS[view]}</span><i data-lucide="maximize-2" class="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity"></i></div>${planImgHtml(fl, view, heightClass)}<div class="zoom-hint absolute bottom-4 left-1/2 -translate-x-1/2 bg-brand text-white px-2.5 py-1 text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap shadow"><i data-lucide="maximize-2" class="w-3 h-3"></i> A schermo intero</div></div>`;
}
function projectCardHtml(fl) {
const views = state.filterView === 'tutte' ? ['arredata', 'tecnica'] : [state.filterView];
const both = views.length === 2;
const h = 'h-auto aspect-[297/210]';
return `<article id="pp-${fl.id}" class="bento-card bento-card-hover flex flex-col bg-white ${both ? 'xl:col-span-1' : ''}"><div class="p-4 border-b border-line"><div class="flex items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-wider font-semibold"><span class="text-brand">${fl.code} · Proposta progettuale</span><span class="text-ink whitespace-nowrap">${pianoShort(fl.label)}</span></div><h3 class="font-bold text-sm text-ink mt-1">${apartmentsLine(fl.id)}</h3><div class="font-mono-tech text-[10px] text-muted mt-0.5">${BUILDINGS[fl.building].full}</div></div><div class="p-3 sm:p-4 cad-grid-bg-subtle ${both ? 'grid grid-cols-1 gap-4' : 'w-full'}">${views.map(v => projectPanelHtml(fl, v, h)).join('')}</div>${projectDataHtml(fl, views)}<div class="p-4 border-t border-line flex items-center gap-2 mt-auto"><button onclick="openProjectLightbox('${fl.id}', '${views[0]}')" class="flex-1 inline-flex items-center justify-center gap-1.5 bg-white hover:bg-pearl text-ink border border-ink text-xs font-semibold py-2 px-3 transition-colors cursor-pointer whitespace-nowrap"><i data-lucide="maximize-2" class="w-3.5 h-3.5 text-brand"></i><span>A schermo intero</span></button><button onclick="downloadProjectPlan('${fl.id}', '${views[0]}')" class="inline-flex items-center justify-center gap-1.5 bg-brand hover:bg-brand-hover text-white text-xs font-semibold py-2 px-3.5 transition-colors cursor-pointer whitespace-nowrap"><i data-lucide="download" class="w-3.5 h-3.5"></i><span>Scarica</span></button></div></article>`;
}
function floorShort(f) { return `${f.building === 'PA' ? 'Palazzina' : 'Loft'} · ${pianoShort(f.label)}`; }
function viewsNow() { return state.filterView === 'tutte' ? ['arredata', 'tecnica'] : [state.filterView]; }
function renderProjectFilters() {
const nv = viewsNow().length, tot = PROJECT_FLOORS.length * nv;
const pill = (v, l, on) => `<button onclick="setFloorFilter('${v}')" class="px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${on ? 'bg-brand text-white border-brand' : 'bg-white text-ink border-line hover:border-ink'}">${l}</button>`;
document.getElementById('floor-filters').innerHTML = pill('ALL', `Tutti i piani (${tot})`, state.filterFloor === 'ALL') + PROJECT_FLOORS.map(f => pill(f.id, `${floorShort(f)} (${nv})`, state.filterFloor === f.id)).join('');
const views = [{ id: 'tutte', label: 'Tutte' }, { id: 'arredata', label: 'Arredate' }, { id: 'tecnica', label: 'Tecniche' }];
document.getElementById('view-filters').innerHTML = views.map(v => `<button onclick="setViewFilter('${v.id}')" class="px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${state.filterView === v.id ? 'bg-brand text-white' : 'text-ink hover:bg-pearl'}">${v.label}</button>`).join('');
document.getElementById('project-total').textContent = `${PROJECT_FLOORS.length * 2} planimetrie`;
}
function floorsShown() { return state.filterFloor === 'ALL' ? PROJECT_FLOORS : PROJECT_FLOORS.filter(f => f.id === state.filterFloor); }
function renderProjectGrid() {
const fl = floorsShown(), nv = viewsNow().length;
document.getElementById('project-count').textContent = `Visualizzate ${fl.length * nv} di ${PROJECT_FLOORS.length * 2} planimetrie${state.filterFloor === 'ALL' ? '' : ' — ' + floorShort(fl[0])}`;
document.getElementById('project-grid').innerHTML = `<div class="grid grid-cols-1 gap-6">${fl.map(projectCardHtml).join('')}</div>`;
lucide.createIcons();
}
function setFloorFilter(v) { state.filterFloor = v; renderProjectFilters(); renderProjectGrid(); }
function setBuildingFilter() { setFloorFilter('ALL'); }
function setViewFilter(v) { state.filterView = v; renderProjectFilters(); renderProjectGrid(); }
function formatMq(n) { return `${Number(n).toLocaleString('it-IT', { maximumFractionDigits: 2, useGrouping: 'always' })} mq`; }
const COEFF_BY_KEY = Object.fromEntries(SCV_COEFF.map(r => [r.key, r]));
function compMq(k, mq) { const v = (Number(mq) || 0) * (COEFF_BY_KEY[k] ? COEFF_BY_KEY[k].c : 0); return v > 0 ? Math.max(1, Math.round(v)) : 0; }
function unitScv(u) { if (u.sup) return Object.entries(u.sup).reduce((s, [k, mq]) => s + compMq(k, mq), 0)   ; return Number(u.scv) || 0; }
let summaryBuilding = 'ALL';
function unitsOf(floorId) { return PROJECT_UNITS.filter(u => u.floor === floorId); }
const SLP_BY_KEY = Object.fromEntries(SLP_RULES.map(r => [r.key, r]));
function unitSlp(u) { if (u.slpSup) return Object.entries(u.slpSup).reduce((s, [k, mq]) => s + (SLP_BY_KEY[k] && SLP_BY_KEY[k].inc ? (Number(mq) || 0) : 0), 0); return Number(u.slp) || 0; }
function totals(units) { return units.reduce((t, u) => ({ scv: t.scv + unitScv(u), slp: t.slp + unitSlp(u) }), { scv: 0, slp: 0 }); }
function mqOrDash(n, has) { return has ? formatMq(n) : '—'; }
const SCV_SHORT = { vani_comuni: 'muri in comune', balc_com_25: 'balconi', balc_com_ecc: 'balconi oltre 25 mq', balc_ncom_25: 'balconi', balc_ncom_ecc: 'balconi oltre 25 mq', verande: 'verande', cantina_coll: 'cantina', cantina_ncoll: 'cantina', box: 'box', posto_coperto: 'posto auto coperto', posto_scoperto: 'posto auto scoperto', giardino: 'cortile in uso esclusivo', giardino_ecc: 'giardino (eccedenza)', sgombero: 'locale sgombero', terrazzi: 'terrazzi', ballatoio: 'ballatoio', disimpegno: 'spazi in comproprietà', mansarda_rif: 'mansarda', mansarda_abit: 'mansarda abitabile', mansarda_hrid: 'mansarda h < 1,60 m' };
const SU_EXCL_RE = /balcon|terrazz|logg|cantin|box|posto auto|sottotett|soffitt|sgombero/i;
const mqR = n => Math.round(n * 100) / 100;
function unitLabel(u) { return /^\d+$/.test(String(u.name)) ? 'Appartamento ' + u.name : String(u.name); }
function scvExplainUnit(u) {
if (!u.sup) return `${unitLabel(u)} = ${formatMq(unitScv(u))}`;
const parts = Object.entries(u.sup).filter(([, mq]) => Number(mq)).map(([k, mq]) => k === 'vani_int' ? `superficie lorda ${formatMq(mq)}` : `${formatMq(compMq(k, mq))} (${COEFF_BY_KEY[k] ? COEFF_BY_KEY[k].o + ' ' : ''}${SCV_SHORT[k] || k}${/^cantina/.test(k) && u.cantina_id ? ' ' + u.cantina_id : ''})`);
return `${unitLabel(u)} ${parts.join(' + ')} = ${formatMq(mqR(unitScv(u)))}`;
}
function scvCompText(u) { return scvExplainUnit(u).slice(unitLabel(u).length).replace(/\s=\s[^=]*$/, '').trim(); }
function scvExample() {
const u = PROJECT_UNITS.find(x => x.sup);
if (!u) return SCV_EXAMPLE;
return Object.entries(u.sup).filter(([, mq]) => Number(mq)).map(([k, mq]) => [k === 'vani_int' ? `${u.name} · superficie lorda` : `${u.name} · ${SCV_SHORT[k] || k}`, Number(mq), k]);
}
function renderUnits() { if (typeof SHOW_UNITS !== 'undefined' && !SHOW_UNITS) return;
const sec = document.getElementById('unita'); const grid = document.getElementById('units-grid');
if (!sec || !grid || !PROJECT_UNITS.length) return;
sec.classList.remove('hidden');
['header nav', '#mobileMenu'].forEach(sel => { const m = document.querySelector(sel + ' a[href="#dati-metrature"]'); if (m && !document.querySelector(sel + ' a[href="#unita"]')) { const a = m.cloneNode(false); a.href = '#unita'; a.textContent = 'Singole Unità'; if (sel === '#mobileMenu') a.onclick = toggleMobileMenu; m.parentNode.insertBefore(a, m.closest('.navdd') || m); } });
grid.innerHTML = PROJECT_UNITS.filter(u => !/intero piano|^box/i.test(u.name)).map((u, i) => {
const fl = PROJECT_FLOORS.find(f => f.id === u.floor) || { label: '', building: 'PA' };
const pic = u.img ? `<div onclick="openUnitLightbox('${u.name}')" class="relative group cursor-pointer"><img src="${u.img}" alt="Planimetria ${unitLabel(u)}" class="w-full aspect-[4/3] object-contain block bg-white" loading="lazy" /><div class="zoom-hint absolute bottom-3 left-1/2 -translate-x-1/2 bg-brand text-white px-2.5 py-1 text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap shadow"><i data-lucide="maximize-2" class="w-3 h-3"></i> A schermo intero</div></div>` : `<div class="h-44 flex items-center justify-center text-xs text-muted bg-pearl">Planimetria in definizione</div>`;
const rooms = (u.locali || []).map(([n, mq]) => `<div class="flex justify-between gap-2 py-1 border-b border-dashed border-line text-xs"><span>${n}</span><span class="font-mono-tech font-semibold whitespace-nowrap">${formatMq(mq)}</span></div>`).join('');
return `<div id="unita-${u.n}" class="bento-card bg-white flex flex-col scroll-mt-20"><div class="p-4 border-b border-line"><div class="font-mono-tech text-[11px] uppercase tracking-wider text-brand font-semibold">Unità ${String(i + 1).padStart(2, '0')} · ${BUILDINGS[fl.building].label} | ${pianoShort(fl.label)}</div><h3 class="text-lg font-bold text-ink mt-1">${unitLabel(u)}</h3></div><div class="p-3 border-b border-line">${pic}</div><div class="p-4 space-y-3 flex-1">${rooms ? `<div>${rooms}</div>` : ''}<div class="grid grid-cols-2 gap-2"><button type="button" onclick="this.closest('.bento-card').querySelector('.scv-comp').classList.toggle('hidden')" class="text-left border border-line bg-brand-tint p-3 cursor-pointer hover:border-brand"><div class="font-mono-tech text-[10px] uppercase tracking-wider text-brand font-semibold">S.C.V. ▾</div><div class="font-mono-tech text-lg font-semibold text-brand">${formatMq(mqR(unitScv(u)))}</div></button><div class="border border-line p-3"><div class="font-mono-tech text-[10px] uppercase tracking-wider text-muted font-semibold">S.U.</div><div class="font-mono-tech text-lg font-semibold text-ink">${formatMq(mqR(unitSlp(u)))}</div></div></div><div class="scv-comp hidden border border-line bg-pearl p-3 text-xs leading-relaxed"><div>${scvCompText(u)}</div><div class="mt-2 font-semibold text-brand">S.C.V. · superficie commerciale vendibile = ${formatMq(mqR(unitScv(u)))}</div></div></div><div class="p-4 border-t border-line flex items-center gap-2"><button onclick="openUnitLightbox('${u.name}')" class="flex-1 inline-flex items-center justify-center gap-1.5 bg-white hover:bg-pearl text-ink border border-ink text-xs font-semibold py-2 px-3 cursor-pointer whitespace-nowrap"><i data-lucide="maximize-2" class="w-3.5 h-3.5 text-brand"></i><span>A schermo intero</span></button><button onclick="downloadUnitPlan('${u.name}')" class="inline-flex items-center justify-center gap-1.5 bg-brand hover:bg-brand-hover text-white text-xs font-semibold py-2 px-3.5 cursor-pointer whitespace-nowrap"><i data-lucide="download" class="w-3.5 h-3.5"></i><span>Scarica</span></button></div></div>`;
}).join('');
}
function projectDataHtml(fl, views) {
const box = 'border border-line bg-brand-tint p-3';
const lab = 'font-mono-tech text-[10px] uppercase tracking-wider text-brand font-semibold mb-1.5';
if (!views.includes('tecnica')) {
return `<div class="px-4 py-3 border-t border-line text-xs text-muted">Superfici S.C.V. e S.U. e metrature dei locali sono riportate nella tavola tecnica del piano. <button onclick="openProjectLightbox('${fl.id}', 'tecnica')" class="text-brand font-semibold hover:underline cursor-pointer">Vedi tavola tecnica</button></div>`;
}
const units = unitsOf(fl.id);
const head = `<div class="font-mono-tech text-[10px] uppercase tracking-wider text-muted mb-2">${views.length === 2 ? 'Dati della tavola tecnica' : 'Dati del piano'}</div>`;
if (!units.length) {
return `<div class="px-4 py-3 border-t border-line">${head}<div class="${box} text-xs text-muted">${FLOOR_NOTES[fl.id] ? FLOOR_NOTES[fl.id][1] : 'Superfici di progetto in definizione: S.C.V. (con le sue parti), S.U. e metrature dei singoli locali saranno riportate qui insieme alla tavola tecnica.'} <button onclick="openInfoModal('scv')" class="text-brand font-semibold hover:underline cursor-pointer">Specchietto S.C.V.</button> · <button onclick="openInfoModal('slp')" class="text-brand font-semibold hover:underline cursor-pointer">Specchietto S.U.</button></div></div>`;
}
const line = 'py-1 border-t border-dashed border-line';
const eq = 'font-mono-tech whitespace-nowrap text-right';
const scv = units.map((u, i) => `<span class="${line} ${i ? '' : 'border-t-0'} whitespace-nowrap">${unitLabel(u)}</span><span class="${line} ${i ? '' : 'border-t-0'} font-normal text-muted">${scvCompText(u)}</span><span class="${line} ${i ? '' : 'border-t-0'} font-mono-tech">=</span><span class="${line} ${i ? '' : 'border-t-0'} ${eq}">${formatMq(mqR(unitScv(u)))}</span>`).join('');
const su = units.map((u, i) => `<span class="${line} ${i ? '' : 'border-t-0'} whitespace-nowrap">${unitLabel(u)}</span><span class="${line} ${i ? '' : 'border-t-0'} font-mono-tech">=</span><span class="${line} ${i ? '' : 'border-t-0'} ${eq}">${formatMq(mqR(unitSlp(u)))}</span>`).join('');
const rooms = units.filter(u => Array.isArray(u.locali) && u.locali.length).map(u => {
let tot = 0;
const rows = u.locali.map(([n, mq]) => { const ex = SU_EXCL_RE.test(n); if (!ex) tot += Number(mq) || 0; return `<div class="flex justify-between gap-2 py-1 border-b border-dashed border-line text-xs ${ex ? 'text-muted' : 'text-ink'}"><span>${n}${ex ? ' <span class="font-mono-tech text-[9px] uppercase bg-white border border-line px-1 ml-1">escluso S.U.</span>' : ''}</span><span class="font-mono-tech font-semibold whitespace-nowrap">${formatMq(mq)}</span></div>`; }).join('');
return `<div class="pt-3"><div class="text-xs font-bold text-brand pb-1 mb-1 border-b border-line">${unitLabel(u)}</div><div class="mb-1.5">${rows}</div><div class="flex justify-between px-2.5 py-1.5 bg-brand-tint border border-line text-xs font-bold text-brand"><span>S.U. ${unitLabel(u)} · somma dei locali</span><span class="font-mono-tech whitespace-nowrap">${formatMq(mqR(tot))}</span></div></div>`;
}).join('');
return `<div class="px-4 py-3 border-t border-line">${head}<div class="grid grid-cols-1 md:grid-cols-2 gap-2"><div class="${box}"><div class="${lab}">S.C.V. · Commerciale</div><div class="text-xs font-semibold text-ink leading-relaxed grid gap-x-3" style="grid-template-columns:auto 1fr auto auto">${scv}</div></div><div class="${box}"><div class="${lab}">S.U. · Utile</div><div class="text-xs font-semibold text-ink leading-relaxed grid gap-x-3" style="grid-template-columns:1fr auto auto">${su}</div></div></div><div class="text-[11px] text-muted mt-2">Come si calcolano? <button onclick="openInfoModal('scv')" class="text-brand font-semibold hover:underline cursor-pointer">Specchietto S.C.V.</button> · <button onclick="openInfoModal('slp')" class="text-brand font-semibold hover:underline cursor-pointer">Specchietto S.U.</button></div>${rooms ? `<div class="text-xs font-bold text-ink mt-3">Superficie locali (mq)</div><div class="cols2 cols2-md">${rooms}</div>` : ''}</div>`;
}
const TH = 'py-3 px-4 font-mono-tech text-[11px] uppercase tracking-wider text-muted font-semibold';
function cardHead(title, note, badge, id) {
return `<div class="px-5 py-4 bg-brand-tint border-b border-line flex flex-wrap items-center justify-between gap-3"><div><h5 ${id ? `id="${id}" ` : ''}class="font-bold text-base text-ink scroll-mt-24">${title}</h5>${note ? `<div class="text-xs text-muted mt-0.5">${note}</div>` : ''}</div><span class="font-mono-tech text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 bg-brand text-white whitespace-nowrap">${badge}</span></div>`;
}
function renderBuildingSummaries() {
const kpi = document.getElementById('building-kpi-row');
const box = document.getElementById('building-summary-groups');
const groups = [
{ key: 'PA', title: 'Palazzina', floors: PROJECT_FLOORS.filter(f => f.building === 'PA') },
{ key: 'LO', title: 'Loft nel cortile', floors: PROJECT_FLOORS.filter(f => f.building === 'LO') },
{ key: 'ALL', title: 'Intero stabile', floors: PROJECT_FLOORS }
];
kpi.innerHTML = groups.map(g => {
const us = g.floors.flatMap(f => unitsOf(f.id)); const t = totals(us); const has = us.length > 0;
return `<div class="bento-card bg-brand-tint p-5"><h5 class="font-bold text-lg text-ink pb-2 mb-3 border-b border-brand/20">${g.title}</h5><dl class="space-y-3"><div><dt class="text-xs text-muted">Superficie Commerciale Vendibile (S.C.V.)</dt><dd class="font-mono-tech text-lg font-semibold text-brand">${mqOrDash(t.scv, has)}</dd></div><div><dt class="text-xs text-muted">Superficie Utile (S.U.)</dt><dd class="font-mono-tech text-lg font-semibold text-ink">${mqOrDash(t.slp, has)}</dd></div><div class="pt-2 border-t border-brand/20 text-sm font-semibold text-ink">${has ? `${us.length} unità ${us.length === 1 ? "complessiva" : "complessive"}` : 'Unità in definizione'}</div></dl></div>`;
}).join('');
box.innerHTML = groups.filter(g => g.key !== 'ALL').map(g => {
const all = g.floors.flatMap(f => unitsOf(f.id)); const T = totals(all); const hasAll = all.length > 0;
const rows = g.floors.map(f => {
const us = unitsOf(f.id); const t = totals(us); const has = us.length > 0;
const detail = has ? `<div class="grid gap-x-3 gap-y-0.5" style="grid-template-columns:auto auto auto auto auto;justify-content:start">${us.map(u => `<span class="font-semibold text-ink whitespace-nowrap pr-2">${unitLabel(u)}</span><span class="text-muted">S.C.V.</span><span class="font-mono-tech text-ink text-right whitespace-nowrap pr-3">${formatMq(unitScv(u))}</span><span class="text-muted">S.U.</span><span class="font-mono-tech text-ink text-right whitespace-nowrap">${formatMq(unitSlp(u))}</span>`).join('')}</div>` : `<span class="text-muted italic">${FLOOR_NOTES[f.id] ? FLOOR_NOTES[f.id][1] : 'Unità in definizione — dati dalle tavole di progetto'}</span>`;
return `<tr class="border-t border-line"><td class="py-3.5 px-4 font-semibold text-sm text-ink whitespace-nowrap align-top">${f.label}</td><td class="py-3.5 px-4 text-xs leading-relaxed">${detail}</td><td class="py-3.5 px-4 text-right font-mono-tech text-sm whitespace-nowrap align-top">${mqOrDash(t.scv, has)}</td><td class="py-3.5 px-4 text-right font-mono-tech text-sm whitespace-nowrap align-top">${mqOrDash(t.slp, has)}</td></tr>`;
}).join('');
return `<div class="bento-card overflow-hidden">${cardHead(g.title, `${g.floors.length} piani · ${BUILDINGS[g.key].levels} · Proposta progettuale`, hasAll ? `${all.length} unità ${all.length === 1 ? "complessiva" : "complessive"}` : 'In definizione')}<div class="overflow-x-auto"><table class="w-full min-w-[620px] text-left border-collapse"><thead><tr><th class="${TH} w-40 sm:w-56">Piano</th><th class="${TH}">Unità incluse (S.C.V. / S.U.)</th><th class="${TH} text-right">S.C.V.</th><th class="${TH} text-right">S.U.</th></tr></thead><tbody>${rows}</tbody><tfoot><tr class="bg-brand-tint border-t border-line"><td colspan="2" class="py-3.5 px-4 font-semibold text-sm text-ink">Superfici totali ${g.title} (${g.floors.length} piani)</td><td class="py-3.5 px-4 text-right font-mono-tech text-sm font-semibold text-brand whitespace-nowrap">${mqOrDash(T.scv, hasAll)}</td><td class="py-3.5 px-4 text-right font-mono-tech text-sm font-semibold text-brand whitespace-nowrap">${mqOrDash(T.slp, hasAll)}</td></tr></tfoot></table></div></div>`;
}).join('');
}
const DIFF_TABLE = { head: ['', 'S.C.V.', 'S.U.'], rows: [
['A cosa serve', 'Compravendita, stima e valutazione', 'Misura dello spazio realmente utilizzabile dei locali; confronto tra unità'],
['Coefficienti', 'Sì: ogni componente ha la sua percentuale', 'No: un elemento conta per intero o non conta'],
['Muri', 'Inclusi, con limiti di spessore (50 cm perimetrali, 25 cm in comune)', 'Esclusi, con pilastri, tramezzi, sguinci e vani di porte e finestre'],
['Pertinenze (balconi, cantine, box)', 'Contate in percentuale', 'Escluse'],
['Parti basse', 'Sottotetto abitabile: parti sotto 1,60 m al 35%', 'Parti sotto 1,60 m escluse']
] };
const NORM_NOTE = 'Guida indicativa. Per atti, perizie e pratiche edilizie vanno verificati i riferimenti ufficiali: per la S.C.V. la norma UNI EN 15733 e il D.P.R. 138/1998 (allegato C); per la S.U. le Definizioni uniformi del Regolamento Edilizio Tipo recepite dalla Regione Lombardia (Superficie utile), il D.M. 801/1977 (superficie utile abitabile) e il Regolamento Edilizio del Comune di Milano. L\'altezza minima di 1,60 m sotto la quale le parti non sono computate è il criterio adottato in questo documento. Le superfici si considerano secondo lo stato legittimo, cioè come risultano accatastate e autorizzate.';
const fmt = n => n.toLocaleString('it-IT', { maximumFractionDigits: 2, useGrouping: 'always' }) + ' mq';
const C = k => COEFF_BY_KEY[k].c;
const SCV_EXAMPLE = [
['Vani principali, muri interni e perimetrali (68 + 5 + 7 mq)', 80, 'vani_int'],
['Muri in comune con altre unità', 4, 'vani_comuni'],
['Balcone comunicante', 10, 'balc_com_25'],
['Cantina non collegata', 6, 'cantina_ncoll'],
['Box auto', 15, 'box'],
['Sottotetto a uso sgombero', 20, 'sgombero']
];
const pct = k => Math.round(C(k) * 100) + '%';
const INFO = {
scv: {
kicker: 'Specchietto coefficienti e guida al calcolo', title: 'Superficie Commerciale Vendibile (S.C.V.)', sub: '',
head: ['Componente', 'Condizione', 'Coefficiente'],
rows: () => SCV_COEFF.map(r => [r.comp, r.cond || '', r.o]),
tableTitle: 'Coefficienti di ponderazione',
top: () => `<h4>Come si calcola</h4><p>La Superficie Commerciale Vendibile (S.C.V.) è la superficie usata per stimare e vendere un immobile. Ogni parte viene misurata a sé e "pesata" con un coefficiente, perché un metro quadro di balcone o di cantina non vale quanto un metro quadro di abitazione.</p><ol><li>Si misura separatamente ogni componente: abitazione, balconi, cantina, box, sottotetto, giardino.</li><li>Si moltiplica ciascuna superficie per il suo coefficiente (tabella sotto).</li><li>Si sommano i risultati.</li></ol><div class="formula">S.C.V. = Σ (superficie del componente × coefficiente)</div>`,
bottom: () => {
let tot = 0;
const ex = scvExample().map(([n, s, k]) => { const r = s * C(k); tot += r; return `<tr><td>${n}</td><td class="n">${fmt(s)}</td><td class="n">${pct(k)}</td><td class="n">${fmt(r)}</td></tr>`; }).join('');
return `<h4>Come si misura ogni componente</h4>
<ul>
<li><strong>Abitazione (${pct('vani_int')})</strong> — superficie interna dei locali più i muri. Muri interni e perimetrali si contano per intero; dei perimetrali si considera al massimo uno spessore di 50 cm (un muro di 60 cm conta come 50 cm).</li>
<li><strong>Muri in comune con altre unità (${pct('vani_comuni')})</strong> — si conta metà dello spessore, fino a un massimo di 25 cm.</li>
<li><strong>Balconi e logge (${pct('balc_com_25')})</strong> — stesso coefficiente sia fino a 25 mq sia per l'eccedenza, comunicanti o no. Esempio: 10 mq × ${pct('balc_com_25')} = ${fmt(10 * C('balc_com_25'))}.</li>
<li><strong>Terrazzi (${pct('terrazzi')})</strong> — esempio: 18 mq × ${pct('terrazzi')} = ${fmt(18 * C('terrazzi'))}.</li>
<li><strong>Ballatoio comune (${pct('ballatoio')})</strong> — si conta la quota del ballatoio di accesso condiviso con altre unità. Esempio: quota di 4 mq × ${pct('ballatoio')} = ${fmt(4 * C('ballatoio'))}.</li>
<li><strong>Spazi in comproprietà (${pct('disimpegno')})</strong> — se uno spazio chiuso, per esempio un disimpegno, appartiene a più unità, la sua superficie si divide in parti uguali tra le proprietà interessate e ogni quota si conta come vano. Esempio: disimpegno di 6 mq comune a due unità → 3 mq a ciascuna.</li>
<li><strong>Verande e logge chiuse e abitabili (${pct('verande')})</strong> — esempio: 8 mq × ${pct('verande')} = ${fmt(8 * C('verande'))}.</li>
<li><strong>Cantina, soffitta, solaio</strong> — ${pct('cantina_coll')} se collegata ai vani principali, ${pct('cantina_ncoll')} se non collegata. Esempio: cantina non collegata di 6 mq × ${pct('cantina_ncoll')} = ${fmt(6 * C('cantina_ncoll'))}.</li>
<li><strong>Box e posti auto</strong> — box ${pct('box')} (15 mq × ${pct('box')} = ${fmt(15 * C('box'))}); posto auto coperto ${pct('posto_coperto')}; posto auto scoperto ${pct('posto_scoperto')}.</li>
<li><strong>Cortile in uso esclusivo o area scoperta</strong> — ${pct('giardino')} fino a una superficie pari a quella dell'unità, ${pct('giardino_ecc')} per la parte eccedente. Esempio: unità di 100 mq con cortile di 300 mq = 100 × ${pct('giardino')} + 200 × ${pct('giardino_ecc')} = ${fmt(100 * C('giardino') + 200 * C('giardino_ecc'))}.</li>
<li><strong>Locali sgombero e sottotetti</strong> — sottotetti a uso sgombero (non abitabili) ${pct('sgombero')}, collegati o no. Esempio: sottotetto di 22 mq × ${pct('sgombero')} = ${fmt(22 * C('sgombero'))}. Mansarda non abitabile ma rifinita e collegata ${pct('mansarda_rif')}; sottotetto abitabile con requisiti e collegamento ${pct('mansarda_abit')}, con le parti di altezza inferiore a 1,60 m al ${pct('mansarda_hrid')}.</li>
</ul>
<h4>Arrotondamento</h4>
<p>Le superfici si arrotondano al metro quadro: da ,1 a ,4 per difetto, da ,5 a ,9 per eccesso (25,4 → 25 mq; 25,5 → 26 mq). Sotto 1 mq si conta 1 mq, locale per locale: quattro sottotetti da 0,3 mq valgono 4 × 1 mq.</p>
<h4>Esempio di calcolo</h4>
<table class="ex"><thead><tr><th>Componente</th><th class="n">Superficie</th><th class="n">Coeff.</th><th class="n">Risultato</th></tr></thead><tbody>${ex}<tr class="tot"><td colspan="3">S.C.V. totale</td><td class="n">${fmt(tot)}</td></tr></tbody></table>
${diffHtml()}<div class="note">${NORM_NOTE}</div>`;
},
csvExtra: () => { let tot = 0; const r = [[], ['Esempio di calcolo'], ['Componente', 'Superficie (mq)', 'Coefficiente', 'Risultato (mq)']].concat(scvExample().map(([n, s, k]) => { const v = s * C(k); tot += v; return [n, String(s).replace('.', ','), pct(k), v.toLocaleString('it-IT')]; })); r.push(['S.C.V. totale', '', '', tot.toLocaleString('it-IT')]); return r; },
foot: 'S.C.V. = somma delle superfici di ogni componente moltiplicate per il rispettivo coefficiente.',
file: 'Guida_SCV_Via_Pizzi_17_Milano'
},
slp: {
kicker: 'Specchietto e guida al calcolo', title: 'Superficie Utile (S.U.)', sub: '',
head: ['Elemento', 'Di norma'],
rows: () => SLP_RULES.map(r => [r.el, r.norma]),
tableTitle: 'Cosa entra e cosa non entra',
top: () => `<h4>Che cos'è</h4><p>La Superficie Utile (S.U.) è la superficie di pavimento dei locali, misurata al netto di muri, pilastri, tramezzi, sguinci e vani di porte e finestre. Nel linguaggio comune è chiamata anche "superficie calpestabile netta" o "superficie netta": è lo spazio su cui si cammina e che si può arredare.</p><p>Non comprende le superfici accessorie (balconi, terrazze, logge, cantine, box, sottotetti non abitabili), le parti comuni e le parti di locale più basse di 1,60 m. Non usa coefficienti: ogni elemento entra per intero oppure non entra.</p><h4>Come si calcola</h4><ol><li>In ogni locale si misura la superficie del pavimento al filo interno dei muri (lunghezza × larghezza; i locali irregolari si scompongono in rettangoli e triangoli).</li><li>Si tolgono le parti con altezza inferiore a 1,60 m (per esempio sotto le falde del tetto) e le scale interne; sguinci e vani di porte e finestre non si misurano.</li><li>Si sommano i locali dell'unità. Balconi, cantine, box e parti comuni non si aggiungono.</li></ol><div class="formula">S.U. = Σ superficie netta di pavimento dei locali con altezza ≥ 1,60 m</div>`,
bottom: () => `<h4>Come si misura ogni elemento</h4>
<ul>
<li><strong>Locali (inclusi)</strong> — soggiorno, camere, cucina, bagni, disimpegni, corridoi e ripostigli interni all'unità, misurati da muro a muro sul pavimento finito.</li>
<li><strong>Muri, pilastri e tramezzi (esclusi)</strong> — non si contano né i muri perimetrali né quelli interni, a prescindere dallo spessore.</li>
<li><strong>Sguinci e vani di porte e finestre (esclusi)</strong> — la misura si ferma al filo del muro: la soglia di una porta o il davanzale di una finestra non entrano.</li>
<li><strong>Parti basse (escluse)</strong> — nei locali con soffitto inclinato si conta solo la parte con altezza pari o superiore a 1,60 m.</li>
<li><strong>Scale interne (escluse)</strong> — le scale che collegano i piani di un'unità su più livelli non si contano.</li>
<li><strong>Pertinenze e parti comuni (escluse)</strong> — balconi, terrazze, logge, cantine, soffitte, box, posti auto, vani scala e corridoi comuni.</li>
</ul>
<h4>Esempio di calcolo</h4>
<table class="ex"><thead><tr><th>Elemento</th><th class="n">Superficie</th><th class="n">Computata</th></tr></thead><tbody>
<tr><td>Locali dell'unità con altezza ≥ 1,60 m</td><td class="n">85 mq</td><td class="n">85 mq</td></tr>
<tr><td>Parte di mansarda con altezza inferiore a 1,60 m</td><td class="n">6 mq</td><td class="n">esclusa</td></tr>
<tr><td>Muri perimetrali, interni e pilastri</td><td class="n">14 mq</td><td class="n">esclusi</td></tr>
<tr><td>Sguinci e vani di porte e finestre</td><td class="n">2 mq</td><td class="n">esclusi</td></tr>
<tr><td>Balcone</td><td class="n">10 mq</td><td class="n">escluso</td></tr>
<tr><td>Cantina</td><td class="n">6 mq</td><td class="n">esclusa</td></tr>
<tr><td>Box auto</td><td class="n">15 mq</td><td class="n">escluso</td></tr>
<tr class="tot"><td colspan="2">S.U. totale</td><td class="n">85 mq</td></tr></tbody></table>
${diffHtml()}<div class="note">${NORM_NOTE}</div>`,
csvExtra: () => [[], ['Esempio di calcolo'], ['Elemento', 'Superficie (mq)', 'Computata (mq)'], ["Locali dell'unità con altezza ≥ 1,60 m", '85', '85'], ['Parte di mansarda con altezza inferiore a 1,60 m', '6', 'esclusa'], ['Muri perimetrali, interni e pilastri', '14', 'esclusi'], ['Sguinci e vani di porte e finestre', '2', 'esclusi'], ['Balcone', '10', 'escluso'], ['Cantina', '6', 'esclusa'], ['Box auto', '15', 'escluso'], ['S.U. totale', '', '85']],
foot: 'S.U. = somma delle superfici nette di pavimento dei locali con altezza ≥ 1,60 m; muri, pertinenze e parti comuni esclusi.',
file: 'Guida_SU_Via_Pizzi_17_Milano'
}
};
function diffHtml() { return `<h4>Differenze tra Superficie Commerciale Vendibile (S.C.V.) e Superficie Utile (S.U.)</h4><table class="ex"><thead><tr>${DIFF_TABLE.head.map(t => `<th>${t}</th>`).join('')}</tr></thead><tbody>${DIFF_TABLE.rows.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`; }
let infoKind = 'scv';
function infoRowsHtml(kind) {
const cfg = INFO[kind]; let prev = '';
return cfg.rows().map(r => {
const first = r[0] !== prev; prev = r[0];
const last = r[r.length - 1];
const lastCell = kind === 'slp'
? `<span class="font-mono-tech text-[11px] font-semibold px-2 py-0.5 border ${last === 'Inclusi' ? 'bg-brand text-white border-brand' : 'bg-white text-muted border-line'}">${last}</span>`
: last;
const mid = r.length === 3 ? `<td class="py-2.5 px-2.5 sm:px-4 text-xs sm:text-sm text-muted align-top">${r[1]}</td>` : '';
return `<tr class="${first || kind === 'slp' ? 'border-t border-line' : ''}"><td class="py-2.5 px-2.5 sm:px-4 text-xs sm:text-sm font-semibold text-ink align-top ${r.length === 3 ? 'w-[34%]' : ''}">${first || kind === 'slp' ? r[0] : ''}</td>${mid}<td class="py-2.5 px-2.5 sm:px-4 text-right font-mono-tech text-xs sm:text-sm font-semibold text-brand align-top">${lastCell}</td></tr>`;
}).join('');
}
function openInfoModal(kind) {
infoKind = kind; const cfg = INFO[kind];
document.getElementById('info-kicker').textContent = cfg.kicker;
document.getElementById('info-title').innerHTML = `${cfg.title} <span class="font-normal text-muted text-base">${cfg.sub}</span>`;
document.getElementById('info-guide-top').innerHTML = cfg.top() + `<h4>${cfg.tableTitle}</h4>`;
document.getElementById('info-head').innerHTML = '<tr>' + cfg.head.map((t, i) => `<th class="py-3 px-2.5 sm:px-4 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-muted font-semibold ${i === cfg.head.length - 1 ? 'text-right' : ''}">${t}</th>`).join('') + '</tr>';
document.getElementById('coeff-body').innerHTML = infoRowsHtml(kind);
document.getElementById('info-guide').innerHTML = cfg.bottom();
document.getElementById('info-foot').textContent = cfg.foot;
const m = document.getElementById('coeffModal'); m.classList.remove('hidden'); document.body.style.overflow = 'hidden';
const sc = m.querySelector('.overflow-auto'); if (sc) sc.scrollTop = 0; lucide.createIcons();
}
function closeInfoModal() { document.getElementById('coeffModal').classList.add('hidden'); document.body.style.overflow = ''; }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeInfoModal(); });
function infoRowsDedup(cfg) { let prev = ''; return cfg.rows().map(r => { const c = r[0] !== prev ? r[0] : ''; prev = r[0]; return [c].concat(r.slice(1)); }); }
function downloadInfoCsv() {
const cfg = INFO[infoKind];
const rows = [[`${cfg.kicker}: ${cfg.title} — Milano, Via Pizzi 17`], [cfg.foot], [], [cfg.tableTitle], cfg.head].concat(infoRowsDedup(cfg), cfg.csvExtra(), [[], ['Differenze tra Superficie Commerciale Vendibile (S.C.V.) e Superficie Utile (S.U.)'], DIFF_TABLE.head], DIFF_TABLE.rows, [[], [NORM_NOTE]]);
triggerCsvDownload(rows, cfg.file + '.csv');
}
function downloadInfoPdf() {
const cfg = INFO[infoKind]; const w = window.open('', '_blank'); if (!w) return;
const body = infoRowsDedup(cfg).map(r => `<tr class="${r[0] || infoKind === 'slp' ? 'first' : ''}">${r.map((c, i) => `<td class="${i === 0 ? 'k' : (i === r.length - 1 ? 'c' : '')}">${c}</td>`).join('')}</tr>`).join('');
const css = `@page{size:A4;margin:15mm}body{font-family:Helvetica,Arial,sans-serif;color:#0F172A;font-size:11px;max-width:780px;margin:0 auto;padding:12px}h1{font-size:19px;margin:0}.kick{font-family:monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#1B4332;font-weight:bold}.sub{color:#475569;margin:2px 0 16px}table.main{width:100%;border-collapse:collapse;margin:6px 0 4px}table.main th{background:#F1F6F3;text-align:left;font-size:9.5px;text-transform:uppercase;letter-spacing:.05em;color:#475569;padding:7px 8px;border-bottom:2px solid #1B4332}table.main th:last-child{text-align:right}table.main td{padding:5px 8px;vertical-align:top}table.main tr.first td{border-top:1px solid #CBD5E1}table.main td.c{text-align:right;font-weight:bold;color:#1B4332;white-space:nowrap}table.main td.k{font-weight:bold}
.guide h4{font-size:12.5px;margin:16px 0 5px}.guide h4:first-child{margin-top:0}.guide p,.guide li{font-size:11px;line-height:1.5;color:#334155}.guide p{margin:0 0 5px}.guide ol,.guide ul{margin:0 0 6px;padding-left:18px}.guide .formula{font-family:monospace;font-weight:bold;color:#1B4332;background:#F1F6F3;border-left:3px solid #1B4332;padding:6px 10px;margin:6px 0}.guide table.ex{width:100%;border-collapse:collapse;font-size:10.5px;margin:5px 0 8px}.guide table.ex th{text-align:left;font-size:9px;text-transform:uppercase;letter-spacing:.04em;color:#475569;background:#F4F6F8;padding:5px 7px;border-bottom:1px solid #CBD5E1}.guide table.ex td{padding:5px 7px;border-bottom:1px solid #E2E8F0;vertical-align:top}.guide .n{text-align:right;white-space:nowrap}.guide tr.tot td{font-weight:bold;color:#1B4332;background:#F1F6F3;border-top:2px solid #1B4332}.guide .note{font-size:9.5px;color:#475569;background:#F4F6F8;border:1px solid #E2E8F0;padding:7px 10px;margin-top:10px}h4{page-break-after:avoid;break-after:avoid}table,tr{page-break-inside:avoid}`;
w.document.write(`<!doctype html><html lang="it"><head><meta charset="utf-8"><title>${cfg.title} — Milano, Via Pizzi 17</title><style>${css}</style></head><body><div class="kick">${cfg.kicker}</div><h1>${cfg.title} <span style="font-weight:normal;color:#475569;font-size:15px">${cfg.sub}</span></h1><div class="sub">Via Pizzi 17, 20141 Milano</div><div class="guide">${cfg.top()}<h4>${cfg.tableTitle}</h4></div><table class="main"><thead><tr>${cfg.head.map(t => `<th>${t}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table><div class="guide">${cfg.bottom()}</div><script>window.onload=function(){window.print();}<\/script></body></html>`);
w.document.close();
}
let slpBuilding = 'ALL';
function renderSlpComposition() {
const opts = [{ v: 'PA', l: 'Palazzina' }, { v: 'LO', l: 'Loft nel cortile' }, { v: 'ALL', l: 'Intero stabile' }];
document.getElementById('slp-tabs').innerHTML = opts.map(o => `<button onclick="setSlpBuilding('${o.v}')" class="px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${slpBuilding === o.v ? 'bg-brand text-white border-brand' : 'bg-white text-ink border-line hover:border-ink'}">${o.l}</button>`).join('');
const floors = PROJECT_FLOORS.filter(f => slpBuilding === 'ALL' || f.building === slpBuilding).map(f => f.id);
const units = PROJECT_UNITS.filter(u => floors.includes(u.floor));
const sup = {}; SLP_RULES.forEach(r => sup[r.key] = 0);
units.forEach(u => Object.entries(u.slpSup || {}).forEach(([k, mq]) => { if (k in sup) sup[k] += Number(mq) || 0; }));
let tot = 0;
document.getElementById('slp-body').innerHTML = SLP_RULES.filter(r => r.inc).map(r => {
const S = sup[r.key]; const has = S > 0; tot += S;
return `<tr class="border-t border-line"><td class="py-2.5 px-4 text-sm font-semibold text-ink align-top">${r.comp || r.el}</td><td class="py-2.5 px-4 text-xs text-muted">${r.cond || '—'}</td><td class="py-2.5 px-4 text-right font-mono-tech text-sm whitespace-nowrap ${has ? 'text-ink' : 'text-slate-400'}">${has ? formatMq(S) : '— mq'}</td><td class="py-2.5 px-4 text-center whitespace-nowrap text-xs text-muted">—</td><td class="py-2.5 px-4 text-right font-mono-tech text-sm whitespace-nowrap ${has ? 'text-ink font-semibold' : 'text-slate-400'}">${has ? formatMq(S) : '— mq'}</td></tr>`;
}).join('');
const lbl = opts.find(o => o.v === slpBuilding).l;
document.getElementById('slp-title').textContent = 'Composizione della Superficie Utile (S.U.) | ' + lbl;
document.getElementById('slp-foot').innerHTML = `<tr class="bg-brand-tint border-t-2 border-brand"><td colspan="2" class="py-3.5 px-4 text-sm font-bold text-ink">Totale S.U. | ${lbl}</td><td class="py-3.5 px-4 text-right font-mono-tech text-sm font-semibold text-ink whitespace-nowrap">${tot > 0 ? formatMq(tot) : '—'}</td><td></td><td class="py-3.5 px-4 text-right font-mono-tech text-base font-bold text-brand whitespace-nowrap">${tot > 0 ? formatMq(tot) : '—'}</td></tr>`;
}
function setSlpBuilding(v) { slpBuilding = v; renderSlpComposition(); }
let scvBuilding = 'ALL';
function renderScvComposition() {
const opts = [{ v: 'PA', l: 'Palazzina' }, { v: 'LO', l: 'Loft nel cortile' }, { v: 'ALL', l: 'Intero stabile' }];
document.getElementById('scv-tabs').innerHTML = opts.map(o => `<button onclick="setScvBuilding('${o.v}')" class="px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${scvBuilding === o.v ? 'bg-brand text-white border-brand' : 'bg-white text-ink border-line hover:border-ink'}">${o.l}</button>`).join('');
const floors = PROJECT_FLOORS.filter(f => scvBuilding === 'ALL' || f.building === scvBuilding).map(f => f.id);
const units = PROJECT_UNITS.filter(u => floors.includes(u.floor));
const lorda = {}, comm = {}; SCV_COEFF.forEach(r => { lorda[r.key] = 0; comm[r.key] = 0; });
units.forEach(u => Object.entries(u.sup || {}).forEach(([k, mq]) => { if (k in lorda) { lorda[k] += Number(mq) || 0; comm[k] += compMq(k, mq); } }));
let prev = ''; let totL = 0; let totC = 0;
const anyScv = SCV_COEFF.some(r => lorda[r.key] > 0);
document.getElementById('scv-body').innerHTML = SCV_COEFF.filter(r => !anyScv || lorda[r.key] > 0).map(r => {
const first = r.comp !== prev; prev = r.comp;
const L = Math.round(lorda[r.key] * 10) / 10; const C = comm[r.key]; totL += L; totC += C; const has = L > 0;
return `<tr class="${first ? 'border-t border-line' : ''}"><td class="py-2.5 px-4 text-sm font-semibold text-ink align-top">${first ? r.comp : ''}</td><td class="py-2.5 px-4 text-xs text-muted">${r.cond || '—'}</td><td class="py-2.5 px-4 text-right font-mono-tech text-sm whitespace-nowrap ${has ? 'text-ink' : 'text-slate-400'}">${has ? formatMq(L) : '— mq'}</td><td class="py-2.5 px-4 text-center whitespace-nowrap"><span class="font-mono-tech text-[11px] font-semibold px-2 py-0.5 bg-pearl border border-line text-ink">× ${r.label}</span></td><td class="py-2.5 px-4 text-right font-mono-tech text-sm whitespace-nowrap ${has ? 'text-ink font-semibold' : 'text-slate-400'}">${has ? formatMq(C) : '— mq'}</td></tr>`;
}).join('');
const any = totL > 0;
document.getElementById('scv-title').textContent = 'Composizione della Superficie Commerciale Vendibile (S.C.V.) | ' + opts.find(o => o.v === scvBuilding).l;
document.getElementById('scv-foot').innerHTML = `<tr class="bg-brand-tint border-t-2 border-brand"><td colspan="2" class="py-3.5 px-4 text-sm font-bold text-ink">Totale S.C.V. | ${opts.find(o => o.v === scvBuilding).l}</td><td class="py-3.5 px-4 text-right font-mono-tech text-sm font-semibold text-ink whitespace-nowrap">${any ? formatMq(totL) : '—'}</td><td></td><td class="py-3.5 px-4 text-right font-mono-tech text-base font-bold text-brand whitespace-nowrap">${any ? formatMq(totC) : '—'}</td></tr>`;
}
function setScvBuilding(v) { scvBuilding = v; renderScvComposition(); }
function renderSummaryPills() {
const opts = [{ v: 'ALL', l: 'Tutti gli edifici' }, { v: 'PA', l: 'Palazzina' }, { v: 'LO', l: 'Loft nel cortile' }];
document.getElementById('summary-pills').innerHTML = opts.map(o => `<button onclick="setSummaryBuilding('${o.v}')" class="px-3.5 py-1.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${summaryBuilding === o.v ? 'bg-brand text-white border-brand' : 'bg-white text-ink border-line hover:border-ink'}">${o.l}</button>`).join('');
}
function renderSummary() {
const floors = PROJECT_FLOORS.filter(f => summaryBuilding === 'ALL' || f.building === summaryBuilding);
document.getElementById('summary-groups').innerHTML = floors.map(f => {
const us = unitsOf(f.id); const t = totals(us); const has = us.length > 0;
const rows = has ? us.map(u => `<tr class="border-t border-line"><td class="py-3 px-3 sm:px-4 font-semibold text-sm text-ink sm:whitespace-nowrap">${unitLabel(u)}<div class="sm:hidden mt-0.5 text-[11px] font-normal text-muted leading-snug">${scvCompText(u)}</div></td><td class="hidden sm:table-cell py-3 px-4 text-[13px] text-muted lg:whitespace-nowrap">${scvCompText(u)}</td><td class="py-3 px-4 text-right font-mono-tech text-sm whitespace-nowrap">${formatMq(unitScv(u))}</td><td class="py-3 px-4 text-right font-mono-tech text-sm whitespace-nowrap">${formatMq(unitSlp(u))}</td></tr>`).join('')
: `<tr class="border-t border-line"><td class="py-3 px-4 text-sm text-muted italic" colspan="2">${FLOOR_NOTES[f.id] ? FLOOR_NOTES[f.id][1] : 'Unità in definizione — dati dalle tavole di progetto'}</td><td class="py-3 px-4 text-right font-mono-tech text-sm text-muted">—</td><td class="py-3 px-4 text-right font-mono-tech text-sm text-muted">—</td></tr>`;
return `<div class="bento-card overflow-hidden">${cardHead(pianoShort(f.label), '', BUILDINGS[f.building].label, `pd-${f.id}`)}<div class="overflow-x-auto"><table class="w-full sm:min-w-[520px] text-left border-collapse"><thead><tr><th class="${TH} sm:w-44">Unità</th><th class="${TH} hidden sm:table-cell">Composizione S.C.V.</th><th class="${TH} text-right w-20 sm:w-32">S.C.V.</th><th class="${TH} text-right w-20 sm:w-32">S.U.</th></tr></thead><tbody>${rows}</tbody><tfoot><tr class="bg-brand-tint border-t border-line"><td class="py-3 px-4 font-semibold text-sm text-ink" colspan="2">Totale complessivo</td><td class="py-3 px-4 text-right font-mono-tech text-sm font-semibold text-brand whitespace-nowrap">${mqOrDash(t.scv, has)}</td><td class="py-3 px-4 text-right font-mono-tech text-sm font-semibold text-brand whitespace-nowrap">${mqOrDash(t.slp, has)}</td></tr></tfoot></table></div></div>`;
}).join('');
}
function setSummaryBuilding(v) { summaryBuilding = v; renderSummaryPills(); renderSummary(); }
function triggerCsvDownload(rows, filename) {
const csvContent = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n');
const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url; a.download = filename;
document.body.appendChild(a); a.click(); document.body.removeChild(a);
URL.revokeObjectURL(url);
}
function downloadDisponibilitaCsv() {
const rows = [...document.querySelectorAll('#disp-body tr')].map(r => [...r.cells].map(c => c.textContent.trim()));
triggerCsvDownload([['Unità', 'Edificio e piano', 'Numero', 'S.C.V.', 'S.U.', 'Stato']].concat(rows), 'Milano_Via_Pizzi_17_Disponibilita.csv');
}

const LB = { list: [], idx: 0, zoom: 1, fitW: 0, drag: null };
function lbItems(type) {
if (type === 'existing') return EXISTING_FLOORS.map(f => ({ type: 'existing', id: f.num }));
if (type === 'unit') return PROJECT_UNITS.filter(u => !/intero piano|^box/i.test(u.name) && u.img).map(u => ({ type: 'unit', id: u.name }));
const views = state.filterView === 'tutte' ? ['arredata', 'tecnica'] : [state.filterView];
const out = [];
floorsShown().forEach(f => views.forEach(v => { if (f[v]) out.push({ type: 'project', id: f.id, view: v }); }));
return out;
}
function openExistingLightbox(floorNum) {
LB.list = lbItems('existing'); LB.idx = Math.max(0, LB.list.findIndex(it => it.id === floorNum));
showLightboxModal();
}
function openUnitLightbox(name) { LB.list = lbItems('unit'); LB.idx = Math.max(0, LB.list.findIndex(it => it.id === name)); showLightboxModal(); }
function downloadUnitPlan(name) { const u = PROJECT_UNITS.find(x => x.name === name); if (!u || !u.img) return; const a = document.createElement('a'); a.href = (u.img); a.download = u.img; document.body.appendChild(a); a.click(); document.body.removeChild(a); }
function openProjectLightbox(floorId, view) {
LB.list = lbItems('project');
let i = LB.list.findIndex(it => it.id === floorId && it.view === view);
if (i < 0) { LB.list = PROJECT_FLOORS.flatMap(f => ['arredata', 'tecnica'].filter(v => f[v]).map(v => ({ type: 'project', id: f.id, view: v }))); i = Math.max(0, LB.list.findIndex(it => it.id === floorId && it.view === view)); }
LB.idx = i; showLightboxModal();
}
function renderLightboxSlide() {
const it = LB.list[LB.idx]; if (!it) return;
const img = document.getElementById('lb-img'), miss = document.getElementById('lb-missing'), toggle = document.getElementById('lb-view-toggle');
let src, fallback;
if (it.type === 'unit') {
const u = PROJECT_UNITS.find(x => x.name === it.id), fl = PROJECT_FLOORS.find(f => f.id === u.floor);
state.lightbox = { open: true, type: 'unit', itemId: u.name, zoom: 1, svgRaw: '', imgSrc: u.img, filename: u.img };
src = u.img; fallback = () => { img.classList.add('hidden'); miss.innerHTML = '<div class="h-[60vh] flex items-center justify-center text-slate-300 text-sm">Planimetria in definizione</div>'; miss.classList.remove('hidden'); };
document.getElementById('lb-badge').textContent = 'Singola unità';
document.getElementById('lb-title').textContent = `${unitLabel(u)} (${LB.idx + 1} / ${LB.list.length})`;
document.getElementById('lb-subtitle').textContent = `· ${floorShort(fl)} · S.C.V. ${unitScv(u)} mq · S.U. ${unitSlp(u)} mq`;
toggle.classList.add('hidden');
} else if (it.type === 'existing') {
const fl = EXISTING_FLOORS.find(f => f.num === it.id), raster = state.existingMode === 'esistente';
src = existingSrc(fl); fallback = null;
state.lightbox = { open: true, type: 'existing', itemId: fl.num, unitView: 'tecniche', zoom: 1, imgSrc: src, filename: src };
document.getElementById('lb-badge').textContent = `${fl.num} · Stato di fatto`;
document.getElementById('lb-title').textContent = `${BUILDINGS[fl.building].label} | ${pianoShort(fl.title)}${raster ? '' : ' — Senza Tramezzi'} (${LB.idx + 1} / ${LB.list.length})`;
document.getElementById('lb-subtitle').textContent = `S.C.V. ${fl.totalMq} mq · H. ${fl.height}`;
toggle.classList.add('hidden');
} else {
const fl = PROJECT_FLOORS.find(f => f.id === it.id), view = it.view;
state.lightbox = { open: true, type: 'project', itemId: fl.id, unitView: view, zoom: 1, svgRaw: '', imgSrc: fl[view], filename: fl[view].split('/').pop() };
src = fl[view];
fallback = () => { img.classList.add('hidden'); miss.innerHTML = placeholderHtml(fl, view, 'h-[60vh]'); miss.classList.remove('hidden'); lucide.createIcons(); };
document.getElementById('lb-badge').textContent = `${fl.code} · Proposta progettuale | ${VIEW_LABELS[view]}`;
document.getElementById('lb-title').textContent = `${apartmentsLine(fl.id)} (${LB.idx + 1} / ${LB.list.length})`;
document.getElementById('lb-subtitle').textContent = `· ${BUILDINGS[fl.building].label} | ${pianoShort(fl.label)}`;
toggle.classList.remove('hidden'); updateLightboxViewToggleButtons();
}
setLightboxZoomLevel(1);
miss.classList.add('hidden'); img.classList.remove('hidden'); delete img.dataset.fb;
img.onerror = fallback; img.alt = document.getElementById('lb-title').textContent; img.src = src;
document.getElementById('lb-prev').disabled = LB.idx <= 0;
document.getElementById('lb-next').disabled = LB.idx >= LB.list.length - 1;
}
function lbStep(d) { const n = LB.idx + d; if (n < 0 || n >= LB.list.length) return; LB.idx = n; renderLightboxSlide(); }
function setLightboxUnitView(view) {
const cur = LB.list[LB.idx]; if (!cur || cur.type !== 'project') return;
const i = LB.list.findIndex(it => it.id === cur.id && it.view === view);
if (i >= 0) LB.idx = i; else LB.list[LB.idx] = { type: 'project', id: cur.id, view };
renderLightboxSlide();
}
function updateLightboxViewToggleButtons() {
document.getElementById('lb-btn-arredate').className = state.lightbox.unitView === 'arredata' ? 'px-2.5 py-1 text-xs font-semibold bg-brand text-white cursor-pointer' : 'px-2.5 py-1 text-xs font-semibold text-slate-300 cursor-pointer';
document.getElementById('lb-btn-tecniche').className = state.lightbox.unitView === 'tecnica' ? 'px-2.5 py-1 text-xs font-semibold bg-brand text-white cursor-pointer' : 'px-2.5 py-1 text-xs font-semibold text-slate-300 cursor-pointer';
}
function showLightboxModal() {
document.getElementById('lightboxModal').classList.remove('hidden');
document.body.style.overflow = 'hidden';
renderLightboxSlide(); lucide.createIcons();
}
function closeLightbox() { document.getElementById('lightboxModal').classList.add('hidden'); document.body.style.overflow = ''; state.lightbox.open = false; }
function lbFitWidth() {
const st = document.getElementById('lb-viewport'), im = document.getElementById('lb-img'), cs = getComputedStyle(st);
const aw = st.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), ah = st.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
const nw = im.naturalWidth || 1, nh = im.naturalHeight || 1;
return Math.min(aw / nw, ah / nh) * nw;
}

function setLightboxZoomLevel(z, cx, cy) {
const st = document.getElementById('lb-viewport'), im = document.getElementById('lb-img');
z = Math.max(1, Math.min(4, Math.round(z * 100) / 100));
const sr = st.getBoundingClientRect(), r = im.getBoundingClientRect();
if (cx == null) { cx = sr.left + sr.width / 2; cy = sr.top + sr.height / 2; }
const fx = r.width ? (cx - r.left) / r.width : 0.5, fy = r.height ? (cy - r.top) / r.height : 0.5;
if (LB.zoom === 1 || !LB.fitW) LB.fitW = lbFitWidth();
LB.zoom = z;
if (z === 1) { st.classList.remove('zoomed'); im.style.width = ''; }
else { st.classList.add('zoomed'); im.style.width = Math.round(LB.fitW * z) + 'px'; }
document.getElementById('lb-zoom-level').textContent = z === 1 ? 'Adatta' : Math.round(z * 100) + '%';
if (z > 1) { const r2 = im.getBoundingClientRect(); st.scrollLeft += (r2.left + fx * r2.width) - cx; st.scrollTop += (r2.top + fy * r2.height) - cy; }
}
function zoomLightbox(delta) { setLightboxZoomLevel(LB.zoom + delta); }
function resetLightboxZoom() { setLightboxZoomLevel(1); }
function applyLightboxZoom() { setLightboxZoomLevel(LB.zoom); }
(function () {
const st = document.getElementById('lb-viewport'), im = document.getElementById('lb-img'), open = () => !document.getElementById('lightboxModal').classList.contains('hidden');
st.addEventListener('pointerdown', e => {
if (!st.classList.contains('zoomed') || e.pointerType !== 'mouse' || e.button !== 0) return;
LB.drag = { x: e.clientX, y: e.clientY, sl: st.scrollLeft, st: st.scrollTop }; st.classList.add('dragging'); e.preventDefault();
});
window.addEventListener('pointermove', e => { if (!LB.drag) return; st.scrollLeft = LB.drag.sl - (e.clientX - LB.drag.x); st.scrollTop = LB.drag.st - (e.clientY - LB.drag.y); });
window.addEventListener('pointerup', () => { if (LB.drag) { LB.drag = null; st.classList.remove('dragging'); } });
st.addEventListener('click', e => { if (LB.zoom === 1 && e.target === im) setLightboxZoomLevel(2, e.clientX, e.clientY); });
st.addEventListener('dblclick', () => { if (LB.zoom > 1) setLightboxZoomLevel(1); });
st.addEventListener('wheel', e => { if (!open()) return; e.preventDefault(); setLightboxZoomLevel(LB.zoom * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
document.getElementById('lb-zoom-in').addEventListener('click', e => { e.stopPropagation(); setLightboxZoomLevel(LB.zoom + 0.5); });
document.getElementById('lb-zoom-out').addEventListener('click', e => { e.stopPropagation(); setLightboxZoomLevel(LB.zoom - 0.5); });
document.getElementById('lb-zoom-fit').addEventListener('click', e => { e.stopPropagation(); setLightboxZoomLevel(1); });
document.getElementById('lb-prev').addEventListener('click', e => { e.stopPropagation(); lbStep(-1); });
document.getElementById('lb-next').addEventListener('click', e => { e.stopPropagation(); lbStep(1); });
window.addEventListener('resize', () => { if (open()) { LB.fitW = 0; setLightboxZoomLevel(1); } });
})();
function downloadActiveLightboxAsset() { if (state.lightbox.imgSrc) saveFile(state.lightbox.imgSrc); }
function saveFile(src) { const a = document.createElement('a'); a.href = src; a.download = src.split('/').pop(); document.body.appendChild(a); a.click(); a.remove(); }
function downloadExistingPlan(floorNum) { const fl = EXISTING_FLOORS.find(f => f.num === floorNum); if (fl) saveFile(existingSrc(fl)); }
function downloadProjectPlan(floorId, view) {
const fl = PROJECT_FLOORS.find(f => f.id === floorId);
if (!fl) return;
const a = document.createElement('a'); a.href = (fl[view]); a.download = fl[view].split('/').pop();
document.body.appendChild(a); a.click(); document.body.removeChild(a);
}
function toggleMobileMenu() { document.getElementById('mobileMenu').classList.toggle('hidden'); }
function openDossierModal(target = 'entrambi') {
document.getElementById('dossierForm').classList.remove('hidden');
document.getElementById('dossierSuccess').classList.add('hidden');
const rd = document.querySelector(`#dossierForm input[name=destinatario][value=${target === 'tecnico' ? 'crotti' : 'agenzia'}]`); if (rd) rd.checked = true;
document.getElementById('dfNdaText').innerHTML = ndaTextHtml();
document.getElementById('dfError').classList.add('hidden');
document.getElementById('dossierModal').classList.remove('hidden');
document.body.style.overflow = 'hidden';
lucide.createIcons();
}
function closeDossierModal() { document.getElementById('dossierModal').classList.add('hidden'); document.body.style.overflow = ''; }
function dfCfLive(force) {
const inp = document.getElementById('dfCf'), msg = document.getElementById('dfCfMsg'), est = document.getElementById('dfEstero').checked;
const v = inp.value.replace(/\s+/g, '');
if (!force && !est && v.length < (/^\d/.test(v) ? 11 : 16)) { msg.classList.add('hidden'); inp.classList.remove('border-red-600', 'border-brand'); return; }
if (!v && !force) { msg.classList.add('hidden'); return; }
const st = cfStatus(inp.value, est);
msg.textContent = st.ok ? (st.msg ? '✓︎ ' + st.msg : '') : st.msg;
msg.className = 'text-[11px] mt-1 ' + (st.ok ? 'text-brand font-semibold' : 'text-red-700 font-semibold') + (msg.textContent ? '' : ' hidden');
inp.classList.toggle('border-red-600', !st.ok); inp.classList.toggle('border-brand', st.ok);
}
async function handleDossierSubmit(e) {
e.preventDefault();
const f = e.target; const d = Object.fromEntries(new FormData(f).entries()); const err = document.getElementById('dfError');
const est = document.getElementById('dfEstero').checked;
const missing = [];
if (!(d.nome || '').trim()) missing.push('nome');
if (!(d.cognome || '').trim()) missing.push('cognome');
if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test((d.email || '').trim())) missing.push('email valida');
if (!cfStatus(d.cf, est).ok) { dfCfLive(true); missing.push((d.cf || '').trim() ? 'codice fiscale o partita IVA corretti' : 'codice fiscale o partita IVA'); }
if (!document.getElementById('dfAccetto').checked) missing.push('accettazione dell\'accordo di riservatezza');
if (!document.getElementById('dfPrivacy').checked) missing.push('consenso privacy');
if (missing.length) { err.textContent = 'Manca: ' + missing.join(', ') + '.'; err.classList.remove('hidden'); return; }
err.classList.add('hidden');
const now = new Date();
const id = 'VP17-' + now.toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 8).toUpperCase();
const record = { id, nome: (d.nome.trim() + ' ' + d.cognome.trim()).trim(), cf: d.cf.trim().toUpperCase().replace(/\s+/g, ''), estero: est, societa: (d.societa || '').trim(), ruolo: '', email: d.email.trim(), telefono: (d.telefono || '').trim(), data: now.toLocaleDateString('it-IT'), ora: now.toLocaleTimeString('it-IT') };
window.__vpNda = { id, nome: record.nome, email: record.email, data: record.data };
try { localStorage.setItem('vp17_nda', JSON.stringify(window.__vpNda)); } catch (er) {}
const target = d.destinatario === 'crotti' ? 'tecnico' : 'commerciale';
const btn = document.getElementById('dfSubmit'); btn.disabled = true;
const testo = [`Nome: ${record.nome}`, `Codice fiscale / P.IVA: ${record.cf}`, record.societa && `Società / Ente: ${record.societa}`, `Email: ${record.email}`, record.telefono && `Telefono: ${record.telefono}`, d.interesse && `Interesse: ${d.interesse}`, (d.note || '').trim() && `Messaggio: ${d.note.trim()}`, '', `Accordo di riservatezza accettato il ${record.data} alle ${record.ora}, codice ${id}`].filter(x => x !== undefined && x !== false && x !== null).filter((x, i, a) => x !== '' || i === a.length - 2).join('\n');
location.href = 'mailto:bragacrotti@gmail.com?subject=' + encodeURIComponent('Milano - Via Pizzi 17 | ' + (target === 'tecnico' ? 'Studio CROTTI, informazioni tecniche' : 'Agenzia Immobiliare, informazioni commerciali')) + '&body=' + encodeURIComponent(testo);
btn.disabled = false;
document.getElementById('dfOkTitle').textContent = "L'email è pronta";
document.getElementById('dfOkText').textContent = "Si è aperta un'email già compilata: premi Invia per spedirla. Se non si è aperta, scrivi a bragacrotti@gmail.com. Da ora puoi anche scaricare il dossier.";
document.getElementById('dossierForm').classList.add('hidden');
document.getElementById('dossierSuccess').classList.remove('hidden');
lucide.createIcons();
}
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') { if (state.lightbox.open) closeLightbox(); closeDossierModal(); }
if (state.lightbox.open && !document.getElementById('lightboxModal').classList.contains('hidden')) {
if (e.key === 'ArrowLeft') { e.preventDefault(); lbStep(-1); }
if (e.key === 'ArrowRight') { e.preventDefault(); lbStep(1); }
}
});
document.addEventListener('DOMContentLoaded', () => {
renderNeighborhoodTabs();
renderExistingPlans();
renderProjectFilters();
renderProjectGrid();
renderBuildingSummaries(); renderSurvey(); renderTotals();
renderUnits();
renderScvComposition();
renderSlpComposition();
renderSummaryPills();
renderSummary();
initJustifiedGalleries();
lucide.createIcons();
});
const NDA_OWNER = 'Agenzia Immobiliare, Via Esempio 1, 20100 Milano';
const NDA_CLAUSES = [
['Oggetto', `Il sottoscritto (di seguito "Ricevente") chiede di accedere alla documentazione relativa all'immobile di Via Pizzi 17, 20141 Milano (planimetrie, tavole di progetto, dati tecnici, dati economici, fotografie e ogni altro contenuto scaricabile; di seguito "Informazioni Riservate"), messa a disposizione da ${NDA_OWNER} (di seguito "Titolare").`],
['Obbligo di riservatezza', 'Il Ricevente si impegna a mantenere strettamente riservate le Informazioni Riservate, a non divulgarle, pubblicarle, cederle o renderle accessibili in alcun modo a terzi, e a utilizzarle esclusivamente per valutare un possibile interesse all\'acquisto, alla locazione o al finanziamento dell\'immobile.'],
['Comunicazione a collaboratori', 'Le Informazioni Riservate possono essere comunicate soltanto a dipendenti, consulenti o finanziatori del Ricevente che ne abbiano effettiva necessità per la valutazione, previo loro impegno a obblighi di riservatezza equivalenti. Il Ricevente risponde del loro operato.'],
['Esclusioni', 'L\'obbligo non si applica alle informazioni che siano già di pubblico dominio senza colpa del Ricevente, che fossero già legittimamente note al Ricevente, o la cui comunicazione sia imposta per legge o da un\'autorità, in quest\'ultimo caso previo avviso al Titolare ove consentito.'],
['Divieto di contatto', 'Il Ricevente si impegna a non contattare direttamente la proprietà, i conduttori o altri soggetti coinvolti nell\'operazione se non per il tramite del Titolare.'],
['Durata', 'Gli obblighi assunti restano validi per 24 (ventiquattro) mesi dalla data di sottoscrizione.'],
['Restituzione e distruzione', 'Su richiesta del Titolare, o in caso di mancato interesse, il Ricevente si impegna a distruggere o restituire le Informazioni Riservate e le eventuali copie.'],
['Responsabilità', 'In caso di violazione il Ricevente sarà tenuto al risarcimento dei danni subiti dal Titolare e dalla proprietà.'],
['Modalità di sottoscrizione', 'Il Ricevente sottoscrive e accetta il presente accordo spuntando l\'apposita casella e inviando il modulo online.'],
['Legge applicabile e foro', 'Il presente accordo è regolato dalla legge italiana. Per ogni controversia è competente in via esclusiva il Foro di Milano.']
];
function ndaTextHtml() { return NDA_CLAUSES.map((c, i) => `<p><strong>${i + 1}. ${c[0]}.</strong> ${c[1]}</p>`).join(''); }
let ndaPending = null; let ndaRecord = null; let ndaStep = 1; 
function ndaSigned() { try { return !!JSON.parse(localStorage.getItem('vp17_nda') || 'null'); } catch (e) { return !!window.__vpNda; } }
function requireNda(fn) { if (ndaSigned() || window.__vpNda) { fn(); return; } ndaPending = fn; openNdaModal(); }
function checkCf(cf) {
if (!/^[A-Z]{6}[0-9LMNPQRSTUV]{2}[A-EHLMPRST][0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{3}[A-Z]$/.test(cf)) return false;
const odd = { 0:1,1:0,2:5,3:7,4:9,5:13,6:15,7:17,8:19,9:21,A:1,B:0,C:5,D:7,E:9,F:13,G:15,H:17,I:19,J:21,K:2,L:4,M:18,N:20,O:11,P:3,Q:6,R:8,S:12,T:14,U:16,V:10,W:22,X:25,Y:24,Z:23 };
let s = 0;
for (let i = 0; i < 15; i++) { const c = cf[i]; s += (i % 2 === 0) ? odd[c] : (/\d/.test(c) ? +c : c.charCodeAt(0) - 65); }
return String.fromCharCode(65 + s % 26) === cf[15];
}
function checkPiva(p) {
if (!/^\d{11}$/.test(p) || /^0+$/.test(p)) return false;
let s = 0;
for (let i = 0; i < 10; i++) { let d = +p[i]; if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; } s += d; }
return (10 - s % 10) % 10 === +p[10];
}
function cfStatus(raw, estero) {
const v = (raw || '').toUpperCase().replace(/\s+/g, '');
if (estero === undefined) estero = document.getElementById('ndaEstero').checked;
if (estero) return v.length >= 4 ? { ok: true, msg: '' } : { ok: false, msg: 'Inserisci il codice fiscale del tuo Paese (Tax ID).' };
if (!v) return { ok: false, msg: 'Inserisci il codice fiscale (16 caratteri) o la partita IVA (11 cifre).' };
if (/^\d+$/.test(v)) {
if (v.length !== 11) return { ok: false, msg: `La partita IVA ha 11 cifre: ne hai inserite ${v.length}.` };
return checkPiva(v) ? { ok: true, msg: 'Partita IVA corretta.' } : { ok: false, msg: 'La partita IVA non risulta corretta: controlla le cifre, probabilmente una è sbagliata o invertita.' };
}
if (v.length !== 16) return { ok: false, msg: `Il codice fiscale ha 16 caratteri: ne hai inseriti ${v.length}.` };
if (!/^[A-Z]{6}[0-9LMNPQRSTUV]{2}[A-EHLMPRST][0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{3}[A-Z]$/.test(v)) return { ok: false, msg: 'Il codice fiscale non ha la forma corretta: controlla lettere e numeri (es. una O al posto di uno 0).' };
return checkCf(v) ? { ok: true, msg: 'Codice fiscale corretto.' } : { ok: false, msg: 'Il codice fiscale non risulta corretto: l\'ultima lettera non corrisponde, controlla i caratteri inseriti.' };
}
function cfLive(force) {
const inp = document.getElementById('ndaCf'); const msg = document.getElementById('cfMsg');
const est = document.getElementById('ndaEstero').checked;
document.getElementById('cfLabel').textContent = est ? 'Codice fiscale estero (Tax ID)' : 'Codice fiscale o Partita IVA';
const v = inp.value.replace(/\s+/g, '');
if (!force && v.length < (/^\d/.test(v) ? 11 : 16) && !est) { msg.classList.add('hidden'); inp.classList.remove('border-red-600', 'border-brand'); return; }
const st = cfStatus(inp.value);
if (!v && !force) { msg.classList.add('hidden'); return; }
msg.textContent = st.ok ? (st.msg ? '✓︎ ' + st.msg : '') : st.msg;
msg.className = 'text-[11px] mt-1 ' + (st.ok ? 'text-brand font-semibold' : 'text-red-700 font-semibold') + (msg.textContent ? '' : ' hidden');
inp.classList.toggle('border-red-600', !st.ok); inp.classList.toggle('border-brand', st.ok);
}
function ndaShowStep(n) {
ndaStep = n;
document.getElementById('ndaStep1').classList.toggle('hidden', n !== 1);
document.getElementById('ndaFull').classList.toggle('hidden', n !== 1);
document.getElementById('ndaStep2').classList.toggle('hidden', n !== 2);
document.getElementById('ndaSubmitLabel').textContent = n === 2 ? 'Verifica e scarica' : 'Accetta e scarica';
document.getElementById('ndaError').classList.add('hidden');
document.getElementById('ndaFootNote').style.visibility = n === 2 ? 'hidden' : '';
document.getElementById('ndaIntro').textContent = 'Per scaricare i documenti di Milano, Via Pizzi 17 compila i tuoi dati e accetta l\'accordo di riservatezza spuntando la casella. Basta farlo una volta: dopo potrai scaricare tutti i contenuti.';
if (n === 2) setTimeout(() => document.getElementById('ndaCode').focus(), 50);
}
function ndaBusy(b) { const s = document.getElementById('ndaSubmit'); s.disabled = b; }
function openNdaModal() {
document.getElementById('ndaText').innerHTML = ndaTextHtml();
ndaShowStep(1);
document.getElementById('ndaModal').classList.remove('hidden'); document.body.style.overflow = 'hidden';
const sc = document.getElementById('ndaForm'); if (sc) sc.scrollTop = 0;
lucide.createIcons();
}
function closeNdaModal() { document.getElementById('ndaModal').classList.add('hidden'); document.body.style.overflow = ''; ndaPending = null; }
function ndaComplete() {
const record = ndaRecord;
window.__vpNda = { id: record.id, nome: record.nome, email: record.email, data: record.data };
try { localStorage.setItem('vp17_nda', JSON.stringify({ id: record.id, nome: record.nome, email: record.email, data: record.data })); } catch (e) {}
const run = ndaPending; ndaPending = null;
document.getElementById('ndaModal').classList.add('hidden'); document.body.style.overflow = '';
if (run) setTimeout(run, 200);
}
async function submitNda(ev) {
ev.preventDefault();
const f = document.getElementById('ndaForm');
const d = Object.fromEntries(new FormData(f).entries()); const err = document.getElementById('ndaError');
const missing = [];
if (!(d.nome || '').trim()) missing.push('nome e cognome');
const cs = cfStatus(d.cf); if (!cs.ok) { cfLive(true); missing.push((d.cf || '').trim() ? 'codice fiscale o partita IVA corretti' : 'codice fiscale o partita IVA'); }
if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test((d.email || '').trim())) missing.push('email valida');
if (!f.accetto.checked) missing.push('accettazione dell\'accordo di riservatezza');
if (!f.privacy.checked) missing.push('consenso privacy');
if (missing.length) { err.textContent = 'Manca: ' + missing.join(', ') + '.'; err.classList.remove('hidden'); err.scrollIntoView({ block: 'nearest' }); return; }
const now = new Date();
const est = document.getElementById('ndaEstero').checked;
ndaRecord = { id: (ndaRecord && ndaRecord.email === d.email.trim()) ? ndaRecord.id : 'VP17-' + now.toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
nome: d.nome.trim(), cf: d.cf.trim().toUpperCase().replace(/\s+/g, ''), estero: est, societa: (d.societa || '').trim(), ruolo: (d.ruolo || '').trim(), email: d.email.trim(), telefono: (d.telefono || '').trim(), data: now.toLocaleDateString('it-IT'), ora: now.toLocaleTimeString('it-IT') };
ndaComplete();
}
function downloadTablesPdf() {
const a = document.createElement('a'); a.href = 'Tabelle_Via_Pizzi_17_Milano.pdf'; a.download = 'Tabelle_Via_Pizzi_17_Milano.pdf';
document.body.appendChild(a); a.click(); document.body.removeChild(a);
}
function downloadDossierPdf() {
const a = document.createElement('a'); a.href = 'Dossier_Via_Pizzi_17_Milano.pdf'; a.download = 'Dossier_Via_Pizzi_17_Milano.pdf';
document.body.appendChild(a); a.click(); document.body.removeChild(a);
}
['downloadDossierPdf', 'downloadTablesPdf', 'downloadInfoCsv', 'downloadInfoPdf', 'downloadActiveLightboxAsset', 'downloadDisponibilitaCsv', 'downloadExistingPlan', 'downloadProjectPlan'].forEach(n => {
const f = window[n]; if (typeof f !== 'function') return;
window[n] = function (...args) { const self = this; requireNda(() => f.apply(self, args)); };
});
(function () {
      var SUB = {
'#immobile': [['Il Complesso', 'Due Edifici'], ['Loft, Appartamenti e Attici', 'Un vecchio laboratorio'], ['Il Modello', 'Lo stabile, un piano'], ['I Punti di Forza', 'I punti di forza'], ['Capitolato e Chiavi in Mano', 'Capitolato personalizzabile'], ['Galleria Fotografica', 'Galleria Fotografica']],
'#zona': [['Trasporti', 'Il tram su'], ['Symbiosis e Scalo Romana', 'Una delle parti'], ['Per Chi Acquista', 'Per chi acquista per abitare'], ['Cultura', 'Tra officine'], ['Un Quartiere che Cambia', 'Un quartiere che']],
'#stato-attuale': [['Tutte le Planimetrie', '#stato-attuale']].concat(EXISTING_FLOORS.map(function (f) { return [BUILDINGS[f.building].label + ' | ' + pianoShort(f.title), '#sa-' + f.num]; })),
'#progetto': [['Scegli una Stanza', '#stanze'], ['Tutte le Tavole', '#progetto']].concat(PROJECT_FLOORS.map(function (f) { return [BUILDINGS[f.building].label + ' | ' + pianoShort(f.label), '#pp-' + f.id]; })),
'#dati-metrature': [
['Superfici totali', '#totali-confronto', 'H'], ['Stato attuale, progetto e confronto', '#totali-confronto'],
['Stato attuale', '#dm-stato-di-fatto', 'H'], ['Superfici per piano', '#rilievo'], ['Dettaglio dei locali · Palazzina', '#sf-PA-P00'], ['Dettaglio dei locali · Laboratorio', '#sf-LO-P00'],
['Progetto', '#riepilogo', 'H'], ["Dati riassuntivi dell'intero stabile", "Dati riassuntivi dell'intero stabile"], ['Composizione S.C.V. e S.U.', 'Composizione della Superficie Commerciale'], ['Dettaglio · Palazzina', '#pd-PA-P00'], ['Dettaglio · Loft nel cortile', '#pd-LO-P00'], ['Specchietto coefficienti S.C.V.', 'js:scv'], ['Specchietto S.U.', 'js:slp'],
['Disponibilità', '#dm-disponibilita', 'H'], ['Unità in vendita', 'Unità disponibili']
]
};

      function reach(href) {
        if (/^#pp-/.test(href) && !document.querySelector(href)) { state.filterView = 'tutte'; setBuildingFilter('ALL'); }
        var el = document.querySelector(href); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      var touch = window.matchMedia('(hover: none)').matches;
      function findTarget(sec, text, n) {
        var hs = sec.querySelectorAll('h2, h3, h4, h5');
        for (var i = 0; i < hs.length; i++) {
          if (hs[i].textContent.replace(/\s+/g, ' ').trim().indexOf(text) === 0) {
            if (!hs[i].id) hs[i].id = 'sub-' + sec.id + '-' + n;
            return '#' + hs[i].id;
          }
        }
        return null;
      }
      function build() {
        Object.keys(SUB).forEach(function (href) {
          var sec = document.querySelector(href); if (!sec) return;
          var items = SUB[href].map(function (it, n) { if (it[2] === 'H' || it[1].charAt(0) === '#' || it[1].indexOf('js:') === 0) return it; var t = findTarget(sec, it[1], n + 1); return t ? [it[0], t] : null; }).filter(Boolean);
          if (!items.length) return;
          var a = document.querySelector('header nav a[href="' + href + '"]');
          if (a) {
            var wrap = document.createElement('div'); wrap.className = 'navdd';
            a.parentNode.insertBefore(wrap, a); wrap.appendChild(a);
            a.insertAdjacentHTML('beforeend', '<span class="navdd-caret">▾</span>');
            var menu = document.createElement('div'); menu.className = 'navdd-menu';
            items.forEach(function (it) {
              if (it[2] === 'H') { var h = document.createElement('a'); h.href = it[1]; h.className = 'navdd-sep'; h.textContent = it[0]; h.addEventListener('click', function () { wrap.classList.remove('open'); }); menu.appendChild(h); return; }
              var l = document.createElement('a'); l.href = it[1].indexOf('js:') === 0 ? '#' : it[1]; l.textContent = it[0]; if (items.some(function (x) { return x[2] === 'H'; })) l.className = 'navdd-in';
              l.addEventListener('click', function (ev) { wrap.classList.remove('open'); if (it[1].indexOf('js:') === 0) { ev.preventDefault(); openInfoModal(it[1].slice(3)); } else if (/^#(pp|sa)-/.test(it[1])) { ev.preventDefault(); reach(it[1]); } }); menu.appendChild(l); });
            wrap.appendChild(menu);
            a.addEventListener('click', function (e) {
              if (touch && !wrap.classList.contains('open')) {
                e.preventDefault();
                document.querySelectorAll('.navdd.open').forEach(function (o) { o.classList.remove('open'); });
                wrap.classList.add('open');
              } else { wrap.classList.remove('open'); }
            });
          }
          var m = document.querySelector('#mobileMenu a[href="' + href + '"]');
          if (m) {
            var box = document.createElement('div'); box.className = 'mob-sub hidden';
            items.forEach(function (it) {
              if (it[2] === 'H') { var h = document.createElement('a'); h.href = it[1]; h.className = 'block px-3 pt-2 pb-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-brand font-semibold'; h.textContent = it[0]; h.addEventListener('click', function () { toggleMobileMenu(); }); box.appendChild(h); return; }
              var l = document.createElement('a'); l.href = it[1].indexOf('js:') === 0 ? '#' : it[1]; l.textContent = it[0]; l.className = 'block px-3 py-1.5 text-sm text-muted hover:bg-pearl';
              l.addEventListener('click', function (ev) { toggleMobileMenu(); if (it[1].indexOf('js:') === 0) { ev.preventDefault(); openInfoModal(it[1].slice(3)); } else if (/^#(pp|sa)-/.test(it[1])) { ev.preventDefault(); setTimeout(function () { reach(it[1]); }, 30); } }); box.appendChild(l); });
            m.insertAdjacentElement('afterend', box);
            m.insertAdjacentHTML('beforeend', ' <span class="navdd-caret">▾</span>');
            m.onclick = function (e) {
              if (box.classList.contains('hidden')) { e.preventDefault(); box.classList.remove('hidden'); }
              else { toggleMobileMenu(); }
            };
          }
        });
        document.addEventListener('click', function (e) { if (!e.target.closest('.navdd')) document.querySelectorAll('.navdd.open').forEach(function (o) { o.classList.remove('open'); }); });
      }
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
    })();
(function () {
const V = window.VISTE, FO = {loft_soggiorno:'06_LOFT SOGGIORNO',loft_pranzo:'17_LOFT PRANZO',loft_soppalco:'12_LOFT SOPPALCO',app_soggiorno:'11_SOGGIORNO',app_cucina:'14_CUCINA',app_camera:'15_CAMERA',sottotetto_soggiorno:'07_ATTICO',sottotetto_camera:'16_ATTICO CAMERA'};
const CASE = [['loft', 'Loft | Piano terreno'], ['soppalco', 'Loft | Soppalco'], ['appartamenti', 'Appartamenti | Piano 1°'], ['attici', 'Attici | Sottotetto']];
const $ = id => document.getElementById(id), dis = $('dis'), pia = $('pia'), [sotto, sopra] = dis.querySelectorAll('img'), ra = dis.querySelector('input'), fermo = matchMedia('(prefers-reduced-motion:reduce)').matches;
let giro = 0, visto = false;
const mette = x => { ra.value = x; dis.style.setProperty('--v', x + '%'); };
const anima = () => { const q = ++giro, t0 = performance.now(); if (fermo) return mette(62); const s = t => { if (q !== giro) return; const u = Math.min(1, Math.max(0, (t - t0) / 1700)); mette(62 * u * u * (3 - 2 * u)); if (u < 1) requestAnimationFrame(s); }; mette(0); requestAnimationFrame(s); };
function stanza(c, k) {
const v = V[c].v.find(x => x.k === k); pia.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); pia.querySelector('polygon').setAttribute('points', v.c);
$('nst').textContent = CASE.find(x => x[0] === c)[1] + ' | ' + v.n; sotto.src = 'images/disegno_' + k + '.png'; sopra.src = 'images/1_FOTO_' + FO[k] + '.jpg'; sopra.alt = v.n; const q = ++giro; mette(0);
Promise.all([sotto.decode(), sopra.decode()]).then(() => { if (q === giro && visto) anima(); }, () => mette(62));
}
function casa(i) {
const c = CASE[i][0], q = V[c]; $('tabs').innerHTML = CASE.map((x, n) => `<button type="button" class="mpill px-3 py-1.5 text-xs font-semibold border cursor-pointer whitespace-nowrap" aria-pressed="${n === i}">${x[1]}</button>`).join(''); $('tabs').querySelectorAll('button').forEach((b, n) => b.onclick = () => casa(n));
pia.innerHTML = `<img src="images/scelta_${c}.png" width="${q.w}" height="${q.h}" alt="Pianta: ${CASE[i][1]}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points=""/></svg>` + q.v.map(v => `<button type="button" data-k="${v.k}" style="left:${v.p[0]}%;top:${v.p[1]}%" aria-label="${v.n}" aria-pressed="false"></button>`).join('');
pia.querySelectorAll('button').forEach(b => b.onclick = () => stanza(c, b.dataset.k)); stanza(c, q.v[0].k);
}
ra.addEventListener('input', () => { giro++; mette(+ra.value); });
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { visto = true; o.disconnect(); anima(); } }, { threshold: .4 }).observe(dis);
casa(0);
})();
(function () {
const f = document.getElementById('fac'), r = f.querySelector('input'), t = [...document.querySelectorAll('#fac-tasti button')], fermo = matchMedia('(prefers-reduced-motion:reduce)').matches;
let giro = 0;
const metti = v => { r.value = v; f.style.setProperty('--a', Math.min(100, v) + '%'); f.style.setProperty('--b', Math.max(0, v - 100) + '%'); t.forEach(b => b.setAttribute('aria-pressed', Math.abs(b.dataset.v - v) < 50)); };
const vai = (v, ms) => new Promise(ok => { const q = ++giro, a = +r.value, t0 = performance.now(); if (fermo) { metti(v); return ok(true); } const s = n => { if (q !== giro) return ok(false); const u = Math.min(1, Math.max(0, (n - t0) / ms)); metti(a + (v - a) * u * u * (3 - 2 * u)); u < 1 ? requestAnimationFrame(s) : ok(true); }; requestAnimationFrame(s); });
const attesa = ms => { const q = giro; return new Promise(ok => setTimeout(() => ok(q === giro), ms)); };
r.addEventListener('input', () => { giro++; metti(+r.value); });
t.forEach(b => b.addEventListener('click', () => { setHeroMedia('photo'); vai(+b.dataset.v, 1100); }));
metti(100);
if (!fermo) Promise.all([...f.querySelectorAll('img')].map(i => i.decode())).then(async () => { if (giro) return; metti(0); if (await attesa(900) && await vai(100, 2600) && await attesa(1600) && await vai(200, 2600) && await attesa(2200)) vai(100, 1800); }, () => {});
})();
