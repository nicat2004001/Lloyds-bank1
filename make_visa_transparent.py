"""Make black background transparent in Visa logo PNG."""
import sys
try:
    from PIL import Image
except ImportError:
    print("Install: pip install Pillow")
    sys.exit(1)

src = r"C:\Users\user\.cursor\projects\c-Users-user-Desktop-NeoQ\assets\c__Users_user_AppData_Roaming_Cursor_User_workspaceStorage_b80916840afc9daeef210132ee97f14b_images_visa-logo-black-and-white-3779d350-3ca0-420f-8b3b-dfa38d908398.png"
dest = r"c:\Users\user\Documents\lloyds-bank-web\public\visa-logo.png"

img = Image.open(src).convert("RGBA")
data = img.getdata()
threshold = 40
new_data = []
for item in data:
    r, g, b, a = item
    if r <= threshold and g <= threshold and b <= threshold:
        new_data.append((r, g, b, 0))
    else:
        new_data.append(item)
img.putdata(new_data)
img.save(dest, "PNG")
print("Saved:", dest)
