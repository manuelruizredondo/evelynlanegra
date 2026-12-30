"""Genera public/media/mapa-gira.json (contornos ligeros para el mapa de la gira).

Uso:  python3 -I scripts/gen-mapa.py countries-50m.json
Fuente: Natural Earth (dominio público), paquete npm world-atlas 2.0.2.
Los puntos van en grados Mercator x 50, con la Y hacia abajo y codificados como diferencias.
"""
import json, math, sys
PAISES = {"724", "756", "380", "170", "642", "528", "276", "688", "320", "032", "214", "036", "392", "410", "504"}
topo = json.load(open(sys.argv[1]))
kx, ky = topo["transform"]["scale"]; tx, ty = topo["transform"]["translate"]
arcos = []
for a in topo["arcs"]:
    x = y = 0; pts = []
    for dx, dy in a:
        x += dx; y += dy; pts.append((x * kx + tx, y * ky + ty))
    arcos.append(pts)

def anillo(ids):
    r = []
    for i in ids:
        p = arcos[i] if i >= 0 else arcos[~i][::-1]
        r += p[1:] if r else p
    return r

def simplifica(p, tol):
    if len(p) < 5: return p
    lejos = max(range(len(p)), key=lambda i: math.dist(p[0], p[i]))
    guarda = {0, lejos, len(p) - 1}; pila = [(0, lejos), (lejos, len(p) - 1)]
    while pila:
        a, b = pila.pop()
        if b - a < 2: continue
        (x1, y1), (x2, y2) = p[a], p[b]; l = math.hypot(x2 - x1, y2 - y1) or 1e-9
        d, m = max((abs((x2 - x1) * (y1 - p[i][1]) - (x1 - p[i][0]) * (y2 - y1)) / l, i) for i in range(a + 1, b))
        if d > tol: guarda.add(m); pila += [(a, m), (m, b)]
    return [p[i] for i in sorted(guarda)]

def codifica(geoms):
    out = []
    for g in geoms:
        polis = [g["arcs"]] if g["type"] == "Polygon" else g.get("arcs", [])
        for poli in polis:
            for ids in poli:
                r = anillo(ids); xs = [a for a, _ in r]; ys = [b for _, b in r]
                if max(ys) < -58: continue  # Antártida
                cerca = max(xs) > -20 and min(xs) < 35 and max(ys) > 25 and min(ys) < 62
                if max(max(xs) - min(xs), max(ys) - min(ys)) < (0.12 if cerca else 0.5): continue
                enc = []; ax = ay = 0
                for lon, lat in simplifica(r, 0.03 if cerca else 0.13):
                    lat = max(-80, min(80, lat))
                    X = round(lon * 50); Y = round(-math.degrees(math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))) * 50)
                    enc += [X - ax, Y - ay]; ax, ay = X, Y
                out.append(enc)
    return out

o = topo["objects"]; paises = o["countries"]["geometries"]
hay = {g.get("id") for g in paises}; assert PAISES <= hay, PAISES - hay
datos = {"tierra": codifica(o["land"]["geometries"]), "gira": codifica([g for g in paises if g.get("id") in PAISES])}
json.dump(datos, open("public/media/mapa-gira.json", "w"), separators=(",", ":"))
print({k: (len(v), sum(len(r) // 2 for r in v)) for k, v in datos.items()})
