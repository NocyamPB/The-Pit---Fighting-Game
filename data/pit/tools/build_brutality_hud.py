"""The Pit original pixel HUD generator. Python 3 + Pillow, build-time only.
Usage: python build_brutality_hud.py path/to/04.1B/armor_bar.sff output.sff
The input must be the unchanged 03.8A.2/04.1B atlas; verification prevents
unexpected replacement of custom glyphs. No external fonts or images.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import hashlib, io, struct, sys

# Hand-authored, thick 7x9 capital letter and digit masks. Original art.
PATTERNS = {
"B":["1111100","1100110","1100011","1100110","1111100","1100110","1100011","1100110","1111100"],
"R":["1111100","1100110","1100011","1100110","1111100","1101100","1100110","1100011","1100011"],
"U":["1100011","1100011","1100011","1100011","1100011","1100011","1100011","0110110","0011100"],
"T":["1111111","1111111","0011000","0011000","0011000","0011000","0011000","0011000","0011000"],
"A":["0011100","0110110","1100011","1100011","1111111","1100011","1100011","1100011","1100011"],
"L":["1100000","1100000","1100000","1100000","1100000","1100000","1100000","1111110","1111110"],
"I":["1111111","1111111","0011000","0011000","0011000","0011000","0011000","1111111","1111111"],
"Y":["1100011","1100011","0110110","0110110","0011100","0011000","0011000","0011000","0011000"],
"0":["0011100","0110110","1100011","1100011","1101011","1100011","1100011","0110110","0011100"],
"1":["0011000","0111000","1111000","0011000","0011000","0011000","0011000","0111100","0111100"],
"2":["0011100","0110110","1100011","0000011","0000110","0011100","0110000","1100000","1111111"],
"3":["1111100","0000110","0000011","0000110","0011100","0000110","0000011","0000110","1111100"],
"4":["1100110","1100110","1100110","1100110","1111111","0000110","0000110","0000110","0000110"],
"5":["1111111","1100000","1100000","1111100","0000110","0000011","0000011","1100110","0111100"],
"6":["0011110","0110000","1100000","1111100","1100110","1100011","1100011","0110110","0011100"],
"7":["1111111","0000011","0000110","0001100","0011000","0011000","0110000","0110000","0110000"],
"8":["0011100","0110110","1100011","0110110","0011100","0110110","1100011","0110110","0011100"],
"9":["0011100","0110110","1100011","1100011","0110111","0000011","0000011","0000110","0111100"]
}
# Label/digits share 24px canvas height and simple rightward 1:4 slant.
# Bitmap font Size=4,4 is kept untouched for existing HUD bars. Align
# all art to their top using sprite axes; countdown glyphs remain 4x4.
def mask(word):
    cell=2
    step=16
    w=step*len(word)+8
    h=24
    m=Image.new("L",(w,h),0)
    d=ImageDraw.Draw(m)
    for i,ch in enumerate(word):
        for yy,row in enumerate(PATTERNS[ch]):
            assert len(row)==7
            for xx,v in enumerate(row):
                if v=="1":
                    shear=(17-yy*cell)//4
                    x=2+i*step+xx*cell+shear
                    y=2+yy*cell
                    d.rectangle((x,y,x+1,y+1),fill=255)
    return m

def art(word,variant=0):
    m=mask(word)
    w,h=m.size
    broad=m.filter(ImageFilter.MaxFilter(5))
    close=m.filter(ImageFilter.MaxFilter(3))
    im=Image.new('RGBA',(w,h),(0,0,0,0))
    im.paste((76,11,24,255),(0,0,w,h),broad)
    im.paste((22,9,14,255),(0,0,w,h),close)
    # Ember gradient baked into PNG; no SDL/GL tint dependency.
    ramps=[
        [(255,224,151),(255,161,63),(240,79,33),(166,23,38)],
        [(255,245,187),(255,187,65),(255,87,36),(197,24,35)],
        [(255,255,222),(255,212,105),(255,122,43),(228,39,34)]
    ]
    ramp=ramps[variant]
    for y in range(h):
        t=max(0,min(1,(y-2)/17))*3
        a=min(2,int(t)); frac=t-a
        col=tuple(round(ramp[a][k]*(1-frac)+ramp[a+1][k]*frac) for k in range(3))+(255,)
        for x in range(w):
            if m.getpixel((x,y)):
                im.putpixel((x,y),col)
    # A few deterministic incandescent nicks along the top cap, leaving
    # letter silhouettes readable. No moving particle or gameplay clock.
    for x in range(4,w-3):
        if x%17==5 or x%23==8:
            yy=next((y for y in range(2,10) if m.getpixel((x,y))),None)
            if yy is not None:
                im.putpixel((x,yy), (255,245,198,255))
    return im

def strip(fill):
    im=Image.new("RGBA",(4,4))
    colors=([(255,194,78,255),(255,104,31,255),(192,24,34,255),(91,13,31,255)]
            if fill else [(82,34,38,255),(43,17,24,255),(43,17,24,255),(20,10,15,255)])
    for y,c in enumerate(colors):
        for x in range(4): im.putpixel((x,y),c)
    return im

def png_data(im):
    fp=io.BytesIO(); im.save(fp,format="PNG",optimize=True)
    return struct.pack("<I",im.width*im.height*4)+fp.getvalue()

def read_atlas(path):
    b=Path(path).read_bytes()
    assert hashlib.sha256(b).hexdigest()=="e5b427637581a8dffe2dca6085b0bbdd4df6c64e486b50c38040c9f0fec559ec", "Unexpected baseline atlas; back up and use the exact 04.1B asset."
    assert b[:12]==b'ElecbyteSpr\0' and b[12:16]==b'\0\1\0\2'
    off,n,paloff,paln,lstart,llen,tstart,tlen=struct.unpack_from("<8I",b,36)
    assert off==512 and n==15 and paln==0 and tlen==0 and tstart==len(b)
    assert lstart==off+n*28 and lstart+llen==len(b)
    nodes=[struct.unpack_from("<HHHHhhHBBIIHH",b,off+28*i) for i in range(n)]
    expected="ABXSETUGQHIJKLM"
    assert ''.join(chr(v[1]) for v in nodes)==expected
    assert all(v[0]==0 and v[2:4]==(4,4) and v[7:9]==(12,32) and v[12]==0 for v in nodes)
    return b,nodes,b[lstart:lstart+llen]

def make_atlas(src,out):
    b,nodes,payload=read_atlas(src)
    images={'N':art("BRUTALITY"),'Y':art("BRUTALITY",1),'V':art("BRUTALITY",2),
            'O':strip(False),'P':strip(True)}
    images.update({ch:art(ch) for ch in '0123456789'})
    assert len({v[1] for v in nodes}|{ord(c) for c in images})==len(nodes)+len(images)
    # Use unmodified 0,0 axes like the validated RGBA atlas, but align
    # tall glyphs by shifting their vertical axis 20 to the shared
    # 4px font baseline (24px image, 4px nominal font height).
    # Art uses a 2px clear bottom margin.
    for c,im in images.items():
        raw=png_data(im)
        axis_y=im.height-4 if im.height>4 else 0
        nodes.append((0,ord(c),im.width,im.height,0,axis_y,0,12,32,len(payload),len(raw),0,0))
        payload+=raw
    header=bytearray(b[:512])
    lstart=512+28*len(nodes)
    struct.pack_into("<8I",header,36,512,len(nodes),512,0,lstart,len(payload),lstart+len(payload),0)
    outdata=bytes(header)+b"".join(struct.pack("<HHHHhhHBBIIHH",*n) for n in nodes)+payload
    Path(out).write_bytes(outdata)
    # Round-trip: existing nodes and PNG bytes are byte-identical.
    oldbn,oldnodes,oldpayload=read_atlas(src)
    assert outdata[512:512+len(oldnodes)*28]==oldbn[512:512+len(oldnodes)*28]
    assert payload.startswith(oldpayload)
    for n in nodes:
        o,ln=n[9:11]
        raw=outdata[lstart+o:lstart+o+ln]
        assert struct.unpack_from('<I',raw)[0]==n[2]*n[3]*4
        decoded=Image.open(io.BytesIO(raw[4:])); decoded.load()
        assert decoded.size==n[2:4] and decoded.mode=="RGBA"
    return images

if __name__=="__main__":
    if len(sys.argv)!=3: raise SystemExit(__doc__)
    images=make_atlas(sys.argv[1],sys.argv[2])
    print("Validated 15 unchanged glyphs plus 15 original glyphs.")
    print("Word/digit dimensions:", images["N"].size, images["0"].size)
