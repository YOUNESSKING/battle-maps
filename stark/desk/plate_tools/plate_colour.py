"""Brings the printed map of a rendered desk picture back to the colours of its sheet (look 2j); the desk, the props and the paper stay as rendered.
Why it is needed: the kit's late-sun lamp (1.0, .73, .40) and its AgX view turn the green into mustard and grey out the blue; the print handed to Blender has the
sheet's own colours (--paper is only the colour of the paper margin).
fit():   every map point is known in the picture and on the sheet, so the change is measured: log(sheet) = F(log(picture)) + a smooth quadratic over the sheet, per
         channel (F = colour matrix with second and third order terms, the quadratic = the lamps). shade = how the light falls, as ONE grey value, kept at `keep` of its strength.
apply(): inside the print outline only (soft 2 px edge). Folds, paper grain and prop shadows are not explained by the fit, so they stay."""
import numpy as np, cv2
E=4.0; LUM=np.array([.2126,.7152,.0722]); LEVEL=-.05; LEVEL_DESK_SHOT=-.10          # log brightness of the finished map: plates against the sheet; opening desk shot against its own frames (approved 2026-12-24)
WARMTH=.5                                # THE ONE NUMBER: how much of the lamp stays on the map. 0 = the sheet's own colours, light mostly evened; .5 = half of the lamp's tint and
                                         # all of its fall-off; 1 = the lamp's full tint on the ground. Rivers and sea always get the sheet's blue, and greens never turn redder than GREEN.
GREEN=.985                               # red / green of the ground at most (sheet .95, as rendered about 1.10 = mustard)
KEEP=lambda w: min(1.,.35+1.3*w)         # share of the lamp's fall-off (bright pool, dark side) that stays
quad=lambda u,v: np.stack([np.ones_like(u),u,v,u*u,u*v,v*v],-1)
def feat(P,simple=False):                               # log colour + its squares and products: the AgX curve bends colours differently in the dark and in the light
    if simple: return P
    c=P-4.2; r,g,b=c[:,0],c[:,1],c[:,2]; return np.stack([P[:,0],P[:,1],P[:,2],r*r,g*g,b*b,r*g,g*b,r*b,r**3,g**3,b**3],1)
def pairs(img,G,sheet,vis=None,w=1440,h=810):
    """the same map points in the picture and on the sheet: colours P, T (RGB) and sheet fractions u, v; vis = where the map is really seen (cards, pin: 0)"""
    R,C=G.shape[:2]; X,Y=np.meshgrid((np.arange(w)+.5)/w*(C-1),(np.arange(h)+.5)/h*(R-1)); m=cv2.remap(G,X.astype('float32'),Y.astype('float32'),cv2.INTER_LINEAR); H,W=img.shape[:2]
    ok=(m[...,0]>4)&(m[...,0]<W-4)&(m[...,1]>4)&(m[...,1]<H-4); ok[:8]=ok[-8:]=False; ok[:,:8]=ok[:,-8:]=False
    step=np.median(np.hypot(*np.moveaxis(np.diff(m,axis=1),-1,0))[ok[:,1:]]); k=max(1,int(round(step))); s=cv2.resize(sheet,(w,h),interpolation=cv2.INTER_AREA)
    if step<1: s=cv2.GaussianBlur(s,(0,0),.45/step)              # the picture is coarser than this view: compare at the picture's sharpness
    p=cv2.remap(cv2.blur(img,(k,k)) if k>1 else img,m[...,0],m[...,1],cv2.INTER_LINEAR)
    if vis is not None: ok&=cv2.remap(cv2.erode(vis,np.ones((9,9))),m[...,0],m[...,1],cv2.INTER_LINEAR)>.98
    u,v=np.meshgrid((np.arange(w)+.5)/w,(np.arange(h)+.5)/h); return p[ok].astype(float),s[ok].astype(float),u[ok],v[ok]
def fit(img,G,sheet): return solve(*pairs(img,G,sheet))
def solve(p,s,u,v,simple=False):
    """simple = straight colour matrix (the opening desk shot: its light moves, so only hue and saturation are taken and every pixel keeps its own light, see apply)"""
    P=np.log(p+E); T=np.log(s+E); Q=quad(u,v)
    A=np.concatenate([feat(P,simple),Q],1); q8=np.clip(((T-T.min(0))/(np.ptp(T,axis=0)+1e-6)*9.99).astype(int),0,9)@[100,10,1]; n=np.bincount(q8,minlength=1000); wt=np.minimum(np.sqrt(len(A)/40/n[q8]),12)      # rare colours (rivers, roads, the lettering of the key) count as much as the ground
    w0=wt
    for i in range(3):
        k_=np.linalg.lstsq(A*wt[:,None],T*wt[:,None],rcond=None)[0]; r=np.abs(T-A@k_).max(1); wt=w0/(1+(r/.35)**2)      # pixels that do not fit (a shadow, a fold) count less
    k_[-6:]+=np.linalg.lstsq(Q,T-A@k_,rcond=None)[0]                    # the lamps' share once more, every map point counting the same: no drift of the green across the sheet
    pred=np.exp(A@k_)-E; shade=np.linalg.lstsq(Q,(np.log(p@LUM+E)-np.log(s@LUM+E)),rcond=None)[0]; mean=(Q@shade).mean()
    return dict(k=k_,shade=shade,mean=mean,simple=simple,rms=float(np.sqrt(((pred-s)**2).mean())))
def warm(n,p,wm,lum):
    """n = corrected colour, p = as rendered: gives the ground `wm` of the lamp's tint back at the same brightness; blue things none"""
    if wm<=0: return n
    n=np.maximum(n,1); L=n@lum; b=np.clip(((n[:,2]-n[:,0])/L+.22)/.20,0,1); a=(wm*(1-b*b*(3-2*b)))[:,None]; o=np.exp((1-a)*np.log(n)+a*np.log(np.maximum(p,1)*(L/np.maximum(p@lum,1))[:,None]))
    x=o[:,0]/o[:,1]; lim=np.maximum(n[:,0]/n[:,1],GREEN); o[:,0]=np.where((n[:,0]<n[:,1])&(x>lim),o[:,1]*lim,o[:,0]); return o*(L/(o@lum))[:,None]
def apply(img,uv,mask,c,level,rivers=.3,base=None,warmth=None):
    """img RGB uint8; uv (h, w, 2) sheet fraction of every pixel; mask 0..1; level = log brightness of the finished map against the sheet"""
    wm=WARMTH if warmth is None else warmth; keep=KEEP(wm); lum=LUM.astype('float32')
    h,w=img.shape[:2]; out=img.astype('float32'); ys,xs=np.where(mask>0)
    for a in range(0,len(ys),4000000):
        y,x=ys[a:a+4000000],xs[a:a+4000000]; p=out[y,x]; q=quad(np.clip(uv[y,x,0],0,1),np.clip(uv[y,x,1],0,1)).astype('float32')
        t=np.concatenate([feat(np.log(p+E),c['simple']),q],1)@c['k'].astype('float32'); r=keep*(q@c['shade'].astype('float32')-c['mean'])+level; n=(np.exp(t)-E)*np.exp(r)[:,None]; n=(np.maximum(np.exp(t)-E,1)*((p@LUM.astype('float32'))/(np.maximum(np.exp(t)-E,1)@LUM.astype('float32')))[:,None]*np.exp(level)) if c['simple'] else n; n=warm(n,p,wm,lum); n=np.where(n>204,204+51*np.tanh((n-204)/51),n)
        g=mask[y,x][:,None]; out[y,x]=p*(1-g)+n*g
    if rivers:                               # thin blue lines lose a little in a far view: what is bluer than the ground round it gets `rivers` more of that difference
        d=out[...,2]-out[...,0]; q=2; lo=cv2.resize(cv2.GaussianBlur(cv2.resize(d*mask,(w//q,h//q),interpolation=cv2.INTER_AREA),(0,0),14*w/3840/q*2),(w,h)); mm=cv2.resize(cv2.GaussianBlur(cv2.resize(mask,(w//q,h//q),interpolation=cv2.INTER_AREA),(0,0),14*w/3840/q*2),(w,h))
        x=np.clip(d-lo/np.maximum(mm,.05)-6,0,60)*rivers*mask; out[...,2]+=x; out[...,1]+=.55*x
    if base is not None: g=mask[...,None]; b=img.astype('float32'); out=out+(1-g)*(base.astype('float32')-b)      # outside the print: the picture as it was graded before
    return (np.clip(out,0,255)+.5).astype('uint8')
def uv_mask(G,W,H,feather=2.0):
    """sheet fraction and print mask of every picture pixel, from the lattice"""
    R,C=G.shape[:2]; f=4; uv=np.full((H//f+1,W//f+1,2),0,'float32'); gu,gv=np.meshgrid(np.arange(C)/(C-1),np.arange(R)/(R-1)); src=G.reshape(-1,2).astype('float64'); dst=np.stack([gu,gv],-1).reshape(-1,2)
    near=(src[:,0]>-W)&(src[:,0]<2*W)&(src[:,1]>-H)&(src[:,1]<2*H); M=cv2.findHomography(src[near],dst[near])[0]; xx,yy=np.meshgrid(np.arange(W//f+1)*f+f/2-.5,np.arange(H//f+1)*f+f/2-.5); z=M@np.stack([xx.ravel(),yy.ravel(),np.ones(xx.size)]); uv=(z[:2]/z[2]).T.reshape(H//f+1,W//f+1,2).astype('float32')
    uv=cv2.resize(uv,((W//f+1)*f,(H//f+1)*f),interpolation=cv2.INTER_LINEAR)[:H,:W]
    edge=np.concatenate([G[0],G[1:,-1],G[-1,::-1][1:],G[::-1,0][1:]]); ss=1; m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[np.round(np.clip(edge,-30000,30000)*16).astype(np.int32)],255,cv2.LINE_AA,4); m=cv2.erode(m,np.ones((3,3),np.uint8)); m=cv2.GaussianBlur(m,(0,0),feather/2); return uv,m.astype('float32')/255
