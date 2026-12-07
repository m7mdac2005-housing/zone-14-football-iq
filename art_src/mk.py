import random, math
random.seed(7)
def defs():
    return '''<defs>
<radialGradient id="glow"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".25" stop-color="#cfffe6" stop-opacity=".6"/><stop offset="1" stop-color="#2dff8a" stop-opacity="0"/></radialGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03120f"/><stop offset=".55" stop-color="#06241d"/><stop offset="1" stop-color="#0a3a2a"/></linearGradient>
<linearGradient id="pitch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d5a34"/><stop offset="1" stop-color="#06301c"/></linearGradient>
<filter id="b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="b2"><feGaussianBlur stdDeviation="2"/></filter><filter id="b14"><feGaussianBlur stdDeviation="14"/></filter>
</defs>'''
def crowd(w,y0,y1,n,col):
    s=''
    for _ in range(n):
        x=random.uniform(0,w);y=random.uniform(y0,y1);r=random.uniform(1,3.2)
        c=random.choice(col)
        s+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="{c}" opacity="{random.uniform(.25,.8):.2f}"/>'
    return s
def light(x,y,r):
    return f'<circle cx="{x}" cy="{y}" r="{r*2.6}" fill="url(#glow)" opacity=".9"/><circle cx="{x}" cy="{y}" r="{r}" fill="#fff" filter="url(#b2)"/>'
def bg(w,h,name):
    hz=h*0.62
    s=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{defs()}<rect width="{w}" height="{h}" fill="url(#sky)"/>'
    # light beams
    for x,a in ((0.1,18),(0.9,-18)):
        s+=f'<polygon points="{w*x},{h*0.06} {w*x-90},{hz} {w*x+90},{hz}" fill="#bfffe0" opacity=".16" filter="url(#b14)"/>'
    # stands
    s+=f'<rect y="{h*.16}" width="{w}" height="{hz-h*.16}" fill="#041a15"/>'
    s+=crowd(w,h*.2,hz,420,['#2aff8a','#bfe9ff','#ffffff','#1b8f63','#7bd7ff'])
    for i in range(7):
        y=h*.2+i*(hz-h*.2)/7
        s+=f'<rect y="{y:.0f}" width="{w}" height="3" fill="#000" opacity=".35"/>'
    # roof lights
    for i in range(7):
        x=w*(0.04+i*0.153)
        s+=light(x,h*.1,11)
    s+=f'<rect y="{h*.13}" width="{w}" height="{h*.03}" fill="#020c0a"/>'
    for i in range(14):
        s+=f'<circle cx="{w*(i+.5)/14:.0f}" cy="{h*.145}" r="2.4" fill="#e9fff3"/>'
    # pitch
    s+=f'<polygon points="0,{hz} {w},{hz} {w},{h} 0,{h}" fill="url(#pitch)"/>'
    for i in range(10):
        a=hz+(h-hz)*(i/10)**1.6; b=hz+(h-hz)*((i+1)/10)**1.6
        if i%2==0: s+=f'<rect y="{a:.0f}" width="{w}" height="{b-a:.0f}" fill="#fff" opacity=".045"/>'
    s+=f'<ellipse cx="{w/2}" cy="{h*.82}" rx="{w*.34}" ry="{h*.05}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".35"/>'
    s+=f'<line x1="0" y1="{h*.74}" x2="{w}" y2="{h*.74}" stroke="#fff" stroke-width="2.5" opacity=".25"/>'
    s+=f'<rect y="{hz-10}" width="{w}" height="22" fill="#2dff8a" opacity=".16" filter="url(#b6)"/>'
    pass
    s+='</svg>'
    open(name,'w').write(s)
bg(720,1280,'bg.svg')

def card(name,w,h,c1,c2,inner):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{defs()}'
    s+=f'<defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient></defs>'
    s+=f'<rect width="{w}" height="{h}" fill="url(#cg)"/>'
    s+=crowd(w,0,h*.5,90,['#ffffff','#bfe9ff'])
    s+=light(w*.18,h*.12,4)+light(w*.82,h*.1,4)
    s+=f'<ellipse cx="{w/2}" cy="{h*1.02}" rx="{w*.7}" ry="{h*.28}" fill="#0b6b3a" opacity=".85"/>'
    s+=inner+'</svg>'
    open(name,'w').write(s)
W,H=420,220
board=lambda x,y,sc,rot=-8:f'''<g transform="translate({x},{y}) rotate({rot}) scale({sc})"><rect x="-70" y="-48" width="140" height="96" rx="8" fill="#0c3a24" stroke="#d9e6f2" stroke-width="4"/><line x1="0" y1="-48" x2="0" y2="48" stroke="#fff" opacity=".6"/><circle r="14" fill="none" stroke="#fff" opacity=".6"/>
<g stroke="#fff" stroke-width="2.4" fill="none" opacity=".95"><path d="M-40 -20 L-8 -4 M-40 20 L-8 6 M20 -22 l20 12 M20 22 l20 -12" stroke-dasharray="4 3"/><path d="M36 -10 l5 3 l-6 2 z" fill="#fff"/></g>
<g fill="#fff"><circle cx="-40" cy="-20" r="5"/><circle cx="-40" cy="20" r="5"/><circle cx="20" cy="-22" r="5"/><circle cx="20" cy="22" r="5"/></g><g fill="#ff5a5a"><circle cx="-8" cy="-4" r="5"/><circle cx="-8" cy="6" r="5"/><circle cx="40" cy="-10" r="5"/></g></g>'''
ball=lambda x,y,r:f'<g transform="translate({x},{y})"><circle r="{r*1.25}" fill="#000" opacity=".35" filter="url(#b6)" transform="translate(0,{r*.9})"/><circle r="{r}" fill="#fff"/><g fill="#101820"><polygon points="0,{-r*.42} {r*.4},{-r*.13} {r*.25},{r*.34} {-r*.25},{r*.34} {-r*.4},{-r*.13}"/><polygon points="{r*.7},{-r*.6} {r*.95},{-r*.2} {r*.6},{-r*.1}"/><polygon points="{-r*.7},{-r*.6} {-r*.95},{-r*.2} {-r*.6},{-r*.1}"/><polygon points="0,{r*.95} {r*.35},{r*.6} {-r*.35},{r*.6}"/></g><circle r="{r}" fill="url(#bs)"/></g>'
def withball(inner):
    return '<defs><radialGradient id="bs" cx=".35" cy=".3"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>'+inner
trophy=lambda x,y,sc:f'<g transform="translate({x},{y}) scale({sc})"><ellipse cx="0" cy="52" rx="34" ry="8" fill="#000" opacity=".4"/><rect x="-22" y="36" width="44" height="14" rx="3" fill="#b8860b"/><rect x="-6" y="14" width="12" height="24" fill="#e0a82e"/><path d="M-32 -40 h64 c0 36 -14 54 -32 56 c-18 -2 -32 -20 -32 -56z" fill="url(#gold)"/><path d="M-32 -30 c-18 0 -18 26 4 30 M32 -30 c18 0 18 26 -4 30" fill="none" stroke="#e0a82e" stroke-width="6"/><path d="M-18 -34 v34" stroke="#fff" opacity=".45" stroke-width="5"/></g><defs><linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".5" stop-color="#f2b429"/><stop offset="1" stop-color="#b8780b"/></linearGradient></defs>'
cal=lambda x,y,sc:f'<g transform="translate({x},{y}) scale({sc})"><rect x="-44" y="-40" width="88" height="82" rx="10" fill="#e9f2ee"/><rect x="-44" y="-40" width="88" height="22" rx="10" fill="#18c56e"/><rect x="-26" y="-50" width="8" height="18" rx="4" fill="#d6e3dc"/><rect x="18" y="-50" width="8" height="18" rx="4" fill="#d6e3dc"/><g fill="#0c3a24" opacity=".35">'+''.join(f'<rect x="{-34+i*16}" y="{-8+j*16}" width="10" height="9" rx="2"/>' for i in range(5) for j in range(3))+'</g><circle cx="10" cy="22" r="13" fill="#fff" stroke="#0b1f16" stroke-width="2"/><polygon points="10,15 15,19 13,25 7,25 5,19" fill="#0b1f16"/></g>'
whistle=lambda x,y,sc:f'<g transform="translate({x},{y}) scale({sc})"><circle cx="-8" cy="8" r="26" fill="#e7eef7"/><rect x="-8" y="-18" width="52" height="22" rx="6" fill="#cfd9e6"/><circle cx="-8" cy="8" r="9" fill="#2a3b52"/><path d="M-34 -20 q-4 -22 22 -26" stroke="#ffd34d" stroke-width="5" fill="none"/></g>'
medal=lambda x,y,sc:f'<g transform="translate({x},{y}) scale({sc})"><path d="M-22 -50 l14 34 h16 l14 -34" fill="#7a3df0"/><circle cy="14" r="30" fill="url(#gold)"/><circle cy="14" r="21" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/><polygon points="0,-1 6,10 19,12 10,21 12,34 0,28 -12,34 -10,21 -19,12 -6,10" fill="#fff" opacity=".9"/></g>'
chart=lambda x,y,sc:f'<g transform="translate({x},{y}) scale({sc})"><g fill="#5aa8ff">'+''.join(f'<rect x="{-46+i*24}" y="{30-h}" width="16" height="{h}" rx="3" opacity="{.5+i*.12}"/>' for i,h in enumerate([20,32,46,64]))+'</g><path d="M-46 8 L-20 -6 L4 -2 L44 -40" stroke="#fff" stroke-width="4" fill="none"/><polygon points="44,-40 30,-38 42,-26" fill="#fff"/></g>'
vs=lambda x,y,sc:f'<g transform="translate({x},{y}) scale({sc})"><g fill="#0a1220" opacity=".85"><circle cx="-58" cy="-14" r="22"/><path d="M-96 50 q0 -48 38 -48 q38 0 38 48z"/><circle cx="58" cy="-14" r="22"/><path d="M20 50 q0 -48 38 -48 q38 0 38 48z"/></g><text y="14" text-anchor="middle" font-family="Montserrat,Arial" font-weight="900" font-style="italic" font-size="46" fill="#ff5a5a" stroke="#fff" stroke-width="1.5">VS</text></g>'
card('c_tactical.svg',W,H,'#0d3b8c','#0a1a44',withball(board(250,100,1.5)+whistle(110,150,.9)))
card('c_versus.svg',W,H,'#8c0d2c','#2a0614',withball(vs(210,110,1.7)))
card('c_daily.svg',W,H,'#0b6b3a','#042314',withball(cal(220,100,1.4)))
card('c_board.svg',W,H,'#7a5410','#2a1a04',withball(trophy(210,100,1.5)))
card('c_mission.svg',W,H,'#0b6b3a','#042314',withball(cal(150,100,1.2)+trophy(290,105,.9)))
card('c_badges.svg',W,H,'#4a1c9c','#150a38',withball(medal(210,100,1.5)))
card('c_profile.svg',W,H,'#123a5c','#07121f',withball(chart(210,100,1.5)))
# hero
hero=f'<svg xmlns="http://www.w3.org/2000/svg" width="720" height="380" viewBox="0 0 720 380">{defs()}'
hero+='<rect width="720" height="380" fill="url(#sky)"/>'+crowd(720,0,200,200,['#fff','#bfe9ff','#2aff8a'])+light(120,40,6)+light(600,36,6)
hero+='<ellipse cx="360" cy="400" rx="520" ry="120" fill="#0b6b3a"/>'
hero+=withball(board(250,190,3.0,-10)+ball(520,270,62))
hero+='</svg>'
open('hero.svg','w').write(hero)
