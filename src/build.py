import sys,re
import os
base=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'base_style.css')).read()
EXTRA="""
.fig{display:flex;justify-content:center;margin:12px 0;overflow-x:auto}
.fig svg{height:auto}
.home{display:inline-block;margin-bottom:10px;color:var(--priT);font-weight:700;text-decoration:none;font-size:15px}
.home:hover{text-decoration:underline}
.opt svg{flex:none}
.concept td svg{display:block}
th{background:var(--priS);color:var(--priT)}
"""
style=base.replace('</style>',EXTRA+'</style>')
def build(out,title,sub,subj_js,extra_css=''):
    core=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'core.js')).read()
    helpers,engine=core.split('/*ENGINE*/')
    js='{\n'+helpers+'\n'+open(subj_js).read()+'\n'+engine+'\n}'
    html=f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap" rel="stylesheet">
{style.replace('</style>',extra_css+'</style>')}
</head>
<body>
<header class="top">
  <a class="home" href="../">← 과목 선택</a>
  <h1>{title}</h1>
  <div class="sub">{sub}</div>
</header>
<nav class="tabs" aria-label="메뉴"><div class="in" id="tabs"></div></nav>
<main id="main"></main>
<script>
{js}
</script>
</body>
</html>'''
    import os;os.makedirs(os.path.dirname(out),exist_ok=True)
    open(out,'w').write(html)
if __name__=='__main__':
    build(*sys.argv[1:])
