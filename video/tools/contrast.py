"""WCAG-2.2-Kontrastprüfung aller Text/Hintergrund-Paare im Video.
Halbtransparente Flächen werden mit dem Untergrund verrechnet; beim Verlauf gilt die hellste Stelle."""
def hx(c):
    c = c.lstrip('#'); c = ''.join(ch * 2 for ch in c) if len(c) == 3 else c
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))
def over(fg, a, bg):  # fg (rgb) mit Deckkraft a über bg
    return tuple(round(f * a + b * (1 - a)) for f, b in zip(fg, bg))
def lum(rgb):
    def ch(v):
        v /= 255; return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = map(ch, rgb); return 0.2126 * r + 0.7152 * g + 0.0722 * b
def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True); return (la + 0.05) / (lb + 0.05)

BG = hx('#0b1878')                                   # hellste Stelle des Hintergrundverlaufs (dunkelste: #030059)
WHITE = (255, 255, 255)
glass = over(WHITE, 0.12, BG)                       # Karten (Intro/Outro), hellste Ecke
rule = over(WHITE, 0.06, BG)                        # Sicherheitsregeln
pill = over(hx('#0f172a'), 0.72, BG)                # Fortschrittsleiste
chip_blue = over(hx('#3b82f6'), 0.15, BG)           # Chips (Titelkarte, Überblick, Intro)
chip_ga = over(hx('#f97316'), 0.15, BG)
chip_red = over(hx('#ef4444'), 0.18, BG)
pairs = [
    # (Beschreibung, Text, Hintergrund, Schriftgröße px, fett?)
    ('Titel/Labels weiß auf Hintergrund', WHITE, BG, 28, True),
    ('„nur wenige Minuten“ (slate)', hx('#cbd5e1'), BG, 28, False),
    ('„Schritt n von 5“ (slate)', hx('#cbd5e1'), BG, 24, False),
    ('„AM ENDE HABEN SIE“ (slate)', hx('#cbd5e1'), BG, 30, False),
    ('Outro-Credit (slate)', hx('#cbd5e1'), BG, 26, False),
    ('Intro-Chip (sky) auf blauem Chip', hx('#bfdbfe'), chip_blue, 26, False),
    ('Karte: Untertitel blau (sky)', hx('#bfdbfe'), glass, 18, False),
    ('Karte: Untertitel orange', hx('#fed7aa'), glass, 18, False),
    ('Karte: Code grau (slate)', hx('#cbd5e1'), glass, 17, False),
    ('Karte: Code blau (sky)', hx('#bfdbfe'), glass, 17, False),
    ('Karte: Code grün', hx('#86efac'), glass, 17, False),
    ('Sicherheit: „.json“ (slate)', hx('#cbd5e1'), glass, 30, False),
    ('Sicherheit: Chip „Wichtig“', hx('#fecaca'), chip_red, 26, True),
    ('Sicherheit: Regeln weiß', WHITE, rule, 38, False),
    ('Hinweis: Chip-Text amber', hx('#fde68a'), over(hx('#f59e0b'), 0.16, BG), 26, True),
    ('Hinweis: Richtlinien-Name (slate)', hx('#cbd5e1'), rule, 20, False),
    ('Hinweis: Fehlermeldung rot auf rosa', hx('#a50e0e'), hx('#fce8e6'), 18, False),
    ('Fortschritt: Text weiß', WHITE, pill, 17, False),
    ('Fortschritt: inaktive Ziffern', WHITE, over(WHITE, 0.10, pill), 15, True),
    ('Titelkarte-Chip weiß (blau)', WHITE, chip_blue, 24, False),
    ('Titelkarte-Chip weiß (orange)', WHITE, chip_ga, 24, False),
    ('Infobox weiß auf dunkel', WHITE, hx('#1e293b'), 23, True),
    ('Merkblatt-Badge weiß', WHITE, hx('#0f172a'), 28, False),
    # Farbige Flächen mit weißer Schrift / weißen Symbolen (Symbole: Grafik, Ziel 3:1)
    ('Fortschritt: Ziffer weiß auf Blau (Füllung)', WHITE, hx('#2563eb'), 15, True),
    ('Fortschritt: Ziffer weiß auf Orange (Füllung)', WHITE, hx('#c2410c'), 15, True),
    ('Überblick/Titelkarte: Ziffer weiß auf Blau', WHITE, hx('#2563eb'), 56, True),
    ('Überblick/Titelkarte: Ziffer weiß auf Orange', WHITE, hx('#c2410c'), 56, True),
    ('Karten-Kachel „{ }“ / „#“ weiß', WHITE, hx('#c2410c'), 28, True),
    ('Häkchen weiß auf Grün (Grafik)', WHITE, hx('#047857'), 24, True),
    ('Schloss/X weiß auf Rot (Grafik)', WHITE, hx('#ef4444'), 24, True),
    # Nachgebaute Google-Oberfläche (helle Seite)
    ('UI: Text grau #5f6368 auf weiß', hx('#5f6368'), WHITE, 14, False),
    ('UI: Link/Button-Text #1a73e8 auf weiß', hx('#1a73e8'), WHITE, 16, False),
    ('UI: Buttonbeschriftung weiß auf #1a73e8', WHITE, hx('#1a73e8'), 17, True),
    ('UI: aktiver Menüpunkt #0b57d0 auf #e8f0fe', hx('#0b57d0'), hx('#e8f0fe'), 16, True),
    ('UI: „API Enabled“ grün auf hellgrün', hx('#137333'), hx('#e6f4ea'), 17, True),
    ('UI: deaktiviert „Delete“ #bdc1c6 (ausgenommen)', hx('#bdc1c6'), WHITE, 17, True),
]
print(f"{'Paar':52} {'Kontrast':>8}  Ziel  Ergebnis")
for name, fg, bg, size, bold in pairs:
    r = ratio(fg, bg)
    large = size >= 24 or (bold and size >= 18.66)
    need = 3.0 if large else 4.5
    ok = 'OK' if r >= need else 'ZU NIEDRIG'
    print(f"{name:52} {r:8.2f}  {need:>4}  {ok}")
