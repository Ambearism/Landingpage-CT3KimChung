import sys
import subprocess
import os

def install_and_import(package, import_name=None):
    if import_name is None:
        import_name = package
    try:
        __import__(import_name)
    except ImportError:
        subprocess.check_call([sys.executable, "-m", "pip", "install", package])
    finally:
        globals()[import_name] = __import__(import_name)

install_and_import('python-docx', 'docx')

from docx import Document
from docx.shared import Inches, Pt
from docx.enum.text import WD_PARAGRAPH_ALIGNMENT

doc = Document()

# Add Title
title = doc.add_heading('HƯỚNG DẪN SỬ DỤNG - GIAO DIỆN NGƯỜI DÂN', 0)
title.alignment = WD_PARAGRAPH_ALIGNMENT.CENTER

steps = [
    {
        "title": "Bước 1: Giao diện màn hình chính (Đăng nhập)",
        "note": "Khách hàng tham gia bốc thăm truy cập vào hệ thống bằng thiết bị cá nhân hoặc thiết bị tại hội trường. Tại giao diện chính, hệ thống sẽ yêu cầu khách hàng nhập thông tin định danh (số CCCD hoặc Số điện thoại) để hệ thống tra cứu hồ sơ tham gia bốc thăm.",
        "image": "08_user_login.png"
    },
    {
        "title": "Bước 2: Nhập thông tin đăng nhập",
        "note": "Sau khi khách hàng điền số CCCD và kiểm tra lại thông tin, khách hàng nhấn nút 'Tiếp tục' để chuyển sang bước tiếp theo.",
        "image": "09_user_login_filled.png"
    },
    {
        "title": "Bước 3: Bước nhập mã xác thực (OTP)",
        "note": "Hệ thống tự động tra cứu xem hồ sơ có hợp lệ hay không. Nếu hợp lệ, hệ thống sẽ yêu cầu cung cấp mã OTP gồm 6 chữ số. Mã OTP sẽ được gửi về số điện thoại đã đăng ký hoặc hiển thị trực tiếp. Khách hàng nhập mã số này vào 6 ô trống tương ứng và nhấn 'Xác nhận' để tiến hành điểm danh hoàn tất.",
        "image": "10_user_otp.png"
    }
]

for step in steps:
    p = doc.add_paragraph()
    r = p.add_run(step["title"])
    r.bold = True
    r.font.size = Pt(14)
    
    p_note = doc.add_paragraph()
    p_note.add_run(step["note"])
    
    img_path = os.path.join(os.getcwd(), step["image"])
    if os.path.exists(img_path):
        doc.add_picture(img_path, width=Inches(6.0))
        last_paragraph = doc.paragraphs[-1] 
        last_paragraph.alignment = WD_PARAGRAPH_ALIGNMENT.CENTER
    else:
        doc.add_paragraph(f"[Không tìm thấy ảnh: {step['image']}]")
        
    doc.add_paragraph("\n")

output_path = os.path.join(os.getcwd(), "Huong_Dan_Giao_Dien_Dan_Nhap_Ma.docx")
doc.save(output_path)
print(f"Document saved to {output_path}")
