"""Print every letter at every weight, to look at. python proof.py out.png"""
import os
import sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
F = lambda w, z: ImageFont.truetype(os.path.join(HERE, f"fonts/Boxy-{w}.ttf"), z)
im = Image.new("RGB", (2000, 2150), "white")
d = ImageDraw.Draw(im)
y = 20
for w, z, t in [("Heavy", 120, "ABCDEFGHIJKLMNOPQ"), ("Heavy", 120, "RSTUVWXYZ&@?!0123"), ("Heavy", 120, "abcdefghijklmnopqrstu"), ("Heavy", 120, "vwxyz 456789 Davey"),
                ("Regular", 120, "ABCDEFGHIJKLMNOPQRS"), ("Regular", 120, "TUVWXYZ 0123456789"), ("Regular", 120, "abcdefghijklmnopqrstuvwxyz"),
                ("Regular", 100, "&@?!$%#*()[]{}/\\+=<>×~^.,:;‘’“”'\"-–—©"),
                ("Bold", 100, "Describe a screen. It takes shape."), ("Semibold", 100, "Hamburgefonstiv AVATAR Type"),
                ("Regular", 44, "Say what a screen is for and it lands on a real canvas. 39 parts, 27 languages, $0."),
                ("Regular", 30, "Underneath it is text, so it pastes into a README, a chat or a commit, and stays editable."),
                ("Semibold", 30, "Underneath it is text, so it pastes into a README, a chat or a commit, and stays editable.")]:
    d.text((40, y), t, fill="#0A1F55", font=F(w, z))
    y += int(z * 1.32) + 12
im.save(sys.argv[1])
