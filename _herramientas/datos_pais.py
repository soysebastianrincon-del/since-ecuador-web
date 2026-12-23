"""Genera _data/casos_pauta.yml, _data/resultado_pauta.yml y _data/pais_v2.yml para un país.
Uso: python3 datos_pais.py mx|ec|co RUTA_SITIO
Fuentes: seguimientos diarios del Drive (Camargo, IVLU, SmartShop), hoja de ventas + Meta (Por el Planeta),
reportes de Cuatrimotos (nov 2026) y Dra. Raquel (14-20 dic 2026), Meta Ads vía Windsor. Revisado 22-dic-2026."""
import sys, os
pais, sitio = sys.argv[1], sys.argv[2]
TRM = 3459.43                 # COP por USD, TRM del 18-dic-2026
COP_MXN = 0.005773            # MXN por COP, referencia del 19-dic-2026
MXN_USD = 1 / (TRM * COP_MXN) # USD por MXN derivado de las dos anteriores
CFG = {
 'mx': dict(cod='MXN', nombre='pesos mexicanos', sep=',', dec='.', cop=COP_MXN, mxn=1.0,
            nota='Montos en pesos mexicanos; los que estaban en pesos colombianos se convirtieron a 0.005773 MXN por COP (19 de diciembre de 2026).',
            demo_ciudad='en la CDMX', demo_pregunta='¿Cuál te late más?'),
 'ec': dict(cod='USD', nombre='dólares', sep='.', dec=',', cop=1/TRM, mxn=MXN_USD,
            nota='Montos en dólares; los que estaban en pesos colombianos o mexicanos se convirtieron con la TRM del 18 de diciembre de 2026 (3.459,43 COP por dólar).',
            demo_ciudad='en Quito', demo_pregunta='¿Cuál le queda mejor?'),
 'co': dict(cod='COP', nombre='pesos colombianos', sep='.', dec=',', cop=1.0, mxn=1/COP_MXN,
            nota='Montos en pesos colombianos; el caso de México se convirtió a 173 COP por peso mexicano (19 de diciembre de 2026).',
            demo_ciudad='en Bogotá', demo_pregunta='¿Cuál le sirve más?'),
}[pais]
def fmt(v):
    s = f"{round(v):,}"
    return s.replace(',', cfg_sep) if (cfg_sep := CFG['sep']) != ',' else s
def roas(v): return f"{v:.1f}".replace('.', CFG['dec'])
def conv(v, mon): return v * (CFG['cop'] if mon == 'COP' else CFG['mxn'])
casos = [  # giro, periodo, moneda original, inversión, ventas, nota
 ("Consultorio dental en México", "14 al 20 de diciembre de 2026", 'MXN', 513.12, 10950, "6 ventas reportadas por el consultorio y 51 conversaciones por WhatsApp desde los anuncios."),
 ("Centro de estética facial y corporal", "sep–nov 2026", 'COP', 10253742, 138057500, "Seguimiento diario de la cuenta: ventas cerradas de pacientes que llegaron por anuncios."),
 ("Clínica de rejuvenecimiento facial y capilar", "sep–nov 2026", 'COP', 16767105, 125000022, "Seguimiento diario de la cuenta: ventas cerradas de pacientes que llegaron por anuncios."),
 ("Comercio con ventas por WhatsApp", "marzo 2026", 'COP', 2276977, 23510000, "Seguimiento diario de la cuenta: ventas cerradas por WhatsApp desde anuncios."),
 ("Tienda en línea de productos para el hogar", "sep–nov 2026", 'COP', 4402999, 26823000, "Ventas totales de la tienda entre la inversión en Meta."),
 ("Venta de cuatrimotos y vehículos todoterreno", "noviembre 2026", 'COP', 1479446, 215840000, "Reporte de ventas del negocio y Meta Ads: " + fmt(3641) + " conversaciones por WhatsApp desde los anuncios."),
]
y = f"# Generado por _herramientas/datos_pais.py ({pais}). Casos sin nombre ni ciudad. Montos en {CFG['cod']}.\n"
for g, per, mon, inv, ven, nota in casos:
    y += f'- giro: "{g}"\n  periodo: "{per}"\n  inversion: "{fmt(conv(inv,mon))}"\n  ventas: "{fmt(conv(ven,mon))}"\n  roas: "{roas(ven/inv)}"\n  nota: "{nota}"\n'
open(os.path.join(sitio, '_data/casos_pauta.yml'), 'w').write(y)
meses = [("Ene",8849000),("Feb",8720000),("Mar",10374000),("Abr",9343000),("May",9650000),("Jun",11148000),("Jul",10032000),("Ago",8602000),("Sep",7838000),("Oct",5823000,"malo"),("Nov",13162000,"bueno")]
def corto(v):
    if CFG['cod'] == 'COP': return f"${v/1e6:.1f} M".replace('.', ',')
    if CFG['cod'] == 'USD': return f"${v/1000:.1f} mil".replace('.0 mil',' mil').replace('.', CFG['dec'])
    return f"${round(v/1000)} mil"
y = f"# Generado por _herramientas/datos_pais.py ({pais}). Ventas 2026 de un cliente ecommerce (hoja «VENTAS 2026»), en {CFG['cod']}.\n"
y += 'cliente: "Cliente del sector ecommerce"\ngiro: "Tienda en línea de productos para el hogar"\n'
y += f'moneda: "{CFG["cod"]}"\nnombre_moneda: "{CFG["nombre"]}"\ncaptura: {"true" if pais=="co" else "false"}\n'
tot = 0
y += 'meses:\n'
for m in meses:
    v = conv(m[1], 'COP'); tot += v
    y += f'  - {{ mes: "{m[0]}", ventas: {round(v)}, etiqueta: "{corto(v)}", tabla: "${fmt(v)}"' + (f', marca: {m[2]}' if len(m) > 2 else '') + ' }\n'
y += f'octubre: "${fmt(conv(5823000,"COP"))}"\nnoviembre: "${fmt(conv(13162000,"COP"))}"\ntotal: "${fmt(tot)}"\n'
y += f'nota: "{"Cifras en pesos colombianos, sin IVA desglosado." if pais=="co" else "Cifras convertidas de pesos colombianos a " + CFG["nombre"] + ", sin IVA desglosado."}"\n'
open(os.path.join(sitio, '_data/resultado_pauta.yml'), 'w').write(y)
open(os.path.join(sitio, '_data/pais_v2.yml'), 'w').write(
 f'# Generado por _herramientas/datos_pais.py ({pais}).\nmoneda: "{CFG["cod"]}"\nnombre_moneda: "{CFG["nombre"]}"\nnota_conversion: "{CFG["nota"]}"\ndemo_ciudad: "{CFG["demo_ciudad"]}"\ndemo_pregunta: "{CFG["demo_pregunta"]}"\n')
print('ok', pais)
