"""save one bake round's pictures: python3 battle_desk/make_round.py TAG "title"  (from kingsmountain_test/)"""
import sys
from PIL import Image, ImageDraw, ImageFont
R='/home/user/battle-maps'; K='battle_desk'; tag=sys.argv[1]; title=sys.argv[2]
f=ImageFont.truetype(f'{R}/research/style_tests/roads_towns/towns/fonts/eb-garamond-latin-600-normal.ttf',30)
im=Image.open(f'{K}/build/ridge_bake_{tag}.jpg'); im.save(f'{K}/rounds/{tag}_ridge_bake_5760.jpg',quality=92)
im.resize((2880,1620),Image.LANCZOS).save(f'{K}/rounds/{tag}_ridge_bake_wide_2880.jpg',quality=90); im.resize((640,360),Image.LANCZOS).save(f'{K}/rounds/{tag}_ridge_bake_phone_640.jpg',quality=90)
y=Image.open(f'{R}/research/style_tests/roads_towns/owner_ref_yarmouk.png').convert('RGB'); c=Image.open(f'{R}/research/style_tests/map_six_places/out_closer_view_1920.jpg').convert('RGB'); pb=Image.open(f'{R}/research/style_tests/map_six_places/print_base.jpg').convert('RGB')
PW,PH=1180,664
def fit(a):
    r=max(PW/a.width,PH/a.height); a=a.resize((round(a.width*r),round(a.height*r)),Image.LANCZOS); x=(a.width-PW)//2; yy=(a.height-PH)//2; return a.crop((x,yy,x+PW,yy+PH))
def crop(a,cx,cy,w):
    h=w*PH/PW; return a.crop((int(cx-w/2),int(cy-h/2),int(cx+w/2),int(cy+h/2))).resize((PW,PH),Image.LANCZOS)
cx,cy=(1440-960)*6,(811-470)*6
crop(im,cx+200,cy-150,1920).resize((1920,1080),Image.LANCZOS).save(f'{K}/rounds/{tag}_ridge_bake_closest_1920.jpg',quality=92)
crop(im,cx-560,cy+330,1920).resize((1920,1080),Image.LANCZOS).save(f'{K}/rounds/{tag}_ridge_bake_closest_sw_1920.jpg',quality=92)
tiles=[("1  THE OWNER'S REFERENCE (Yarmouk battle map)",fit(y)),("3  THE DESK SHEET UP CLOSE (out_closer_view_1920.jpg)",fit(c)),("3b THE DESK SHEET, print pixels 1:1 (print_base.jpg, 1180 px window)",crop(pb,2050,1900,1180)),
       (f"THE RIDGE {tag}: whole sheet (the battle's wide view)",fit(im)),(f"THE RIDGE {tag} at the battle's closest framing (1920 px window)",crop(im,cx+200,cy-150,1920)),(f"THE RIDGE {tag}, print pixels 1:1 (1180 px window), to set beside 3b",crop(im,cx+420,cy-560,1180))]
S=Image.new('RGB',(3*PW+80,2*(PH+60)+70),(16,16,16)); d=ImageDraw.Draw(S); d.text((20,14),title,font=f,fill=(236,226,196))
for i,(t,a) in enumerate(tiles):
    x=20+(i%3)*(PW+20); yy=64+(i//3)*(PH+60); S.paste(a,(x,yy)); d.text((x,yy+PH+8),t,font=f,fill=(240,200,120))
S.save(f'{K}/rounds/{tag}_beside_refs.jpg',quality=90); print('round saved', tag)
