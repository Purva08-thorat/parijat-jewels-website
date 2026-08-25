import os
import fitz  # PyMuPDF
from PIL import Image

pdf_candidates = [
    r"C:\Users\purva\.gemini\antigravity-ide\brain\05dd35b3-885f-40f9-8804-19ab220d768c\.user_uploaded\media_1787591413367.pdf",
    r"d:\Internship\ParijatJwellery\PJ Jewels.pdf",
    r"d:\Internship\PJ Jewels.pdf",
]

pdf_path = None
for p in pdf_candidates:
    if os.path.exists(p):
        pdf_path = p
        break

if not pdf_path:
    raise FileNotFoundError("Could not find PJ Jewels PDF file!")

print(f"Opening PDF: {pdf_path}")
doc = fitz.open(pdf_path)
out_dir = r"d:\Internship\ParijatJwellery\public\assets\pj"
os.makedirs(out_dir, exist_ok=True)

print(f"Total pages: {len(doc)}")

# Render each page at 2x resolution (144 dpi or 2.0 scale)
for i, page in enumerate(doc):
    page_num = i + 1
    zoom = 2.0  # High quality
    mat = fitz.Matrix(zoom, zoom)
    pix = page.get_pixmap(matrix=mat, alpha=False)
    
    filename = f"card-{page_num}.png"
    filepath = os.path.join(out_dir, filename)
    pix.save(filepath)
    print(f"Saved {filepath} ({pix.width}x{pix.height})")

# Also create targeted crops for logos, badges, and thank you cards
# Page 1: Logo & Marathi badge & Thank you
img_p1 = Image.open(os.path.join(out_dir, "card-1.png"))
w1, h1 = img_p1.size

# Crop Logo (Top-left area of page 1 or page 2)
# In page 1, the top left has "PJ JEWELS by Meghana" + crown crest
logo_crop = img_p1.crop((int(w1 * 0.08), int(h1 * 0.08), int(w1 * 0.42), int(h1 * 0.35)))
logo_crop.save(os.path.join(out_dir, "logo.png"))
print("Saved logo.png")

# In page 5/6/10, "पारिजात PJ jewels" badge
img_p6 = Image.open(os.path.join(out_dir, "card-6.png"))
w6, h6 = img_p6.size
marathi_badge = img_p6.crop((int(w6 * 0.05), int(h6 * 0.06), int(w6 * 0.95), int(h6 * 0.32)))
marathi_badge.save(os.path.join(out_dir, "badge-marathi.png"))
print("Saved badge-marathi.png")

# Page 3 or 4: Thank you note & orders badge
img_p3 = Image.open(os.path.join(out_dir, "card-3.png"))
w3, h3 = img_p3.size
thankyou_crop = img_p3.crop((int(w3 * 0.05), int(h3 * 0.80), int(w3 * 0.95), int(h3 * 0.96)))
thankyou_crop.save(os.path.join(out_dir, "thankyou-card.png"))
print("Saved thankyou-card.png")

# Also save standalone hero pieces for orbital rotation
for i in range(1, 18):
    source_path = os.path.join(out_dir, f"card-{i}.png")
    if os.path.exists(source_path):
        img = Image.open(source_path)
        w, h = img.size
        # Crop center piece
        center_crop = img.crop((int(w * 0.05), int(h * 0.05), int(w * 0.95), int(h * 0.95)))
        center_crop.save(os.path.join(out_dir, f"jewel-{i}.png"))

print("All PDF assets extracted successfully!")
