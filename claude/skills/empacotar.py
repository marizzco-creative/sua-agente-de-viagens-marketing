"""Monta o zip de uma skill para enviar no Claude da Gaby.

Uso, na raiz do repositório de marketing:  python claude/skills/empacotar.py gestao-do-app
O guia de tom de voz entra no zip a partir de 02_estrategia, sem cópia guardada no repositório.
O zip sai em claude/skills/_zips/, que fica fora do Git.
"""
import sys
import zipfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
COMUNS = {"references/tom-de-voz.md": RAIZ / "02_estrategia" / "tom-de-voz.md"}

nome = sys.argv[1]
pasta = RAIZ / "claude" / "skills" / nome
saida = RAIZ / "claude" / "skills" / "_zips" / f"{nome}.zip"
saida.parent.mkdir(exist_ok=True)

with zipfile.ZipFile(saida, "w", zipfile.ZIP_DEFLATED) as z:
    for arquivo in sorted(pasta.rglob("*")):
        if arquivo.is_file():
            z.write(arquivo, f"{nome}/{arquivo.relative_to(pasta).as_posix()}")
    for destino, origem in COMUNS.items():
        z.write(origem, f"{nome}/{destino}")

print(saida)
with zipfile.ZipFile(saida) as z:
    for n in z.namelist():
        print(" ", n)
