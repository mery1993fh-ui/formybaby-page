# Builds page.html (YouCan version) from index.html: scoped CSS under #fmb, CDN media links.
import re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
CDN = 'https://cdn.jsdelivr.net/gh/mery1993fh-ui/formybaby-page@main/'
src = (ROOT / 'index.html').read_text(encoding='utf8')

def scope_sel(sel):
    out = []
    for s in sel.split(','):
        s = s.strip()
        if not s: continue
        m = re.match(r'^html((?:\[[^\]]*\])+)\s*(.*)$', s)
        if m:
            rest = re.sub(r'^body(?=[\s\[:.>]|$)', '', m.group(2)).strip()
            out.append('html' + m.group(1) + ' #fmb' + (' ' + rest if rest else '')); continue
        s2 = re.sub(r'^(:root|html|body)(?=[\s\[:.>]|$)', '#fmb', s)
        if s2 != s: out.append(s2); continue
        out.append('#fmb ' + s)
        if s == '*': out[-1] = '#fmb,#fmb *'
    return ','.join(out)

def scope(css):
    res, i, n = [], 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0: res.append(css[i:]); break
        head = css[i:j].strip()
        # find matching brace
        d, k = 1, j + 1
        while d and k < n:
            if css[k] == '{': d += 1
            elif css[k] == '}': d -= 1
            k += 1
        body = css[j+1:k-1]
        if head.startswith('@media') or head.startswith('@supports'):
            res.append(head + '{' + scope(body) + '}')
        elif head.startswith('@'):
            res.append(head + '{' + body + '}')
        else:
            res.append(scope_sel(head) + '{' + body + '}')
        i = k
    return '\n'.join(res)

style = re.sub(r'/\*.*?\*/', '', re.search(r'<style>(.*?)</style>', src, re.S).group(1), flags=re.S)
body = re.search(r'<body>(.*?)<script>', src, re.S).group(1)
script = re.search(r'<script>(.*?)</script>', src, re.S).group(1)
css = scope(style) + '\n#fmb{color-scheme:light;position:relative;text-align:start}\n'
media = lambda t: re.sub(r'''(["'(])media/''', r'\1' + CDN + 'media/', t)
out = '<style id="fmb-css">' + css + '</style>\n<div id="fmb">' + media(body) + '</div>\n<script>' + media(script) + '</script>\n'
(ROOT / 'page.html').write_text(out, encoding='utf8')
print('page.html', len(out))
