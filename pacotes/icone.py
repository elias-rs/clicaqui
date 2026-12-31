# Desenha o ícone do Clicaqui: um mouse branco na ponta de um fio em forma de C, sobre coral.
# Uso: python3 pacotes/icone.py (na pasta do projeto, com rsvg-convert e ImageMagick)
import os, subprocess
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

def svg(claro, peq=False):
    fundo = ('#FFF3EC', '#FFD9C7') if claro else ('#FF9A76', '#F0567A')
    fio = '#F0607A' if claro else '#FFFFFF'
    casco = ('#FF9A76', '#EE5578') if claro else ('#FFFFFF', '#FFE9E1')
    risco = '#FFFFFF' if claro else '#F0708A'
    l = 27 if peq else 19
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><linearGradient id="f" x2=".6" y2="1"><stop stop-color="{fundo[0]}"/><stop offset="1" stop-color="{fundo[1]}"/></linearGradient><linearGradient id="m" x2="0" y2="1"><stop stop-color="{casco[0]}"/><stop offset="1" stop-color="{casco[1]}"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#FFE48A"/><stop offset="1" stop-color="#FFC22E"/></linearGradient></defs>
<rect width="256" height="256" rx="58" fill="url(#f)"/><rect x="2" y="2" width="252" height="252" rx="56" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>
<path d="M172 112C172 74 146 46 112 46C68 46 40 82 40 128C40 176 70 210 112 210" fill="none" stroke="{fio}" stroke-width="{l}" stroke-linecap="round"/>
<path d="M172 100a46 46 0 0 1 46 46v26a46 46 0 0 1-92 0v-26a46 46 0 0 1 46-46z" fill="url(#m)"/>
<path d="M168 104a42 42 0 0 0-38 42v7h38z" fill="url(#b)"/>
<path d="M130 157h84" stroke="{risco}" stroke-width="{0 if peq else 4}" stroke-opacity=".45"/>
<rect x="{165 if peq else 166.5}" y="116" width="{14 if peq else 11}" height="28" rx="{7 if peq else 5.5}" fill="{risco}"/></svg>'''

w = lambda p, t: open(os.path.join(R, p), 'w').write(t)
w('icones/clicaqui.svg', svg(False)); w('icones/clicaqui-claro.svg', svg(True))
w('ui/capas/icone-escuro.svg', svg(False)); w('ui/capas/icone-claro.svg', svg(False))
w('/tmp/clicaqui-peq.svg', svg(False, True))
os.chdir(R)
for s in (16, 32, 48, 64, 128, 256, 512):
    o = '/tmp/clicaqui-peq.svg' if s < 48 else 'icones/clicaqui.svg'
    d = f'linux/share/icons/hicolor/{s}x{s}/apps'; os.makedirs(d, exist_ok=True)
    subprocess.run(['rsvg-convert', '-w', str(s), o, '-o', f'icones/clicaqui-{s}.png'], check=True)
    subprocess.run(['cp', f'icones/clicaqui-{s}.png', d + '/clicaqui.png'], check=True)
subprocess.run(['cp', 'icones/clicaqui.svg', 'linux/share/icons/hicolor/scalable/apps/'], check=True)
subprocess.run(['convert'] + [f'icones/clicaqui-{s}.png' for s in (16, 32, 48, 64, 128, 256)] + ['icones/clicaqui.ico'], check=True)
