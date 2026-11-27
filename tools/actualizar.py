"""Copia meses.json dentro de index.html (para que la landing funcione también sin servidor) y comprueba las rutas.
Uso: python tools/actualizar.py   (desde la raíz del repositorio)"""
import json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(os.path.join(R, 'meses.json'), encoding='utf-8'))
mal = []
def planas():
    for m in d['meses']:
        for e in (m.get('entrevistas') or [m]):
            yield {**m, **e, 'estado': e.get('estado', m.get('estado'))}
for m in planas():
    if m.get('estado') == 'publicado':
        for k in ('ficha', 'recorrido', 'foto', 'video', 'poster'):
            p = m.get(k, '').split('#')[0]
            if p.startswith('http'): continue
            if p.lower().endswith('.mp4') and k != 'video': mal.append(f"{m['id']}: {k} es un mp4")
            if p and not os.path.exists(os.path.join(R, p)): mal.append(f"{m['id']}: {k} -> {p}")
if mal: print('Rutas que no existen:\n  ' + '\n  '.join(mal)); sys.exit(1)
f = os.path.join(R, 'index.html'); h = open(f, encoding='utf-8').read()
js = json.dumps(d, ensure_ascii=False).replace('</', '<\\/')
h2 = re.sub(r'(<script type="application/json" id="catalogo">)(.*?)(</script>)', lambda x: x.group(1) + js + x.group(3), h, flags=re.S)
open(f, 'w', encoding='utf-8').write(h2)
P = list(planas()); ids = [m['id'] for m in P]
assert len(ids) == len(set(ids)), 'ids repetidos'
print('ok:', len(d['meses']), 'meses,', len(P), 'entradas,', sum(m.get('estado') == 'publicado' for m in P), 'publicadas')
