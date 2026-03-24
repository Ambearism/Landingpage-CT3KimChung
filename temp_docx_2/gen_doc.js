const fs = require('fs');
const docx = require('docx');
const path = require('path');

const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType } = docx;

const doc = new Document({
    sections: [{
        properties: {},
        children: [
            new Paragraph({
                children: [
                    new TextRun({
                        text: "HƯỚNG DẪN SỬ DỤNG - GIAO DIỆN NGƯỜI DÂN",
                        bold: true,
                        size: 36 // 18pt
                    })
                ],
                alignment: AlignmentType.CENTER,
            }),
            new Paragraph({ text: "" }),
            ...generateSteps()
        ],
    }],
});

function generateSteps() {
    const steps = [
        {
            title: "Bước 1: Giao diện màn hình chính (Đăng nhập)",
            note: "Khách hàng tham gia bốc thăm truy cập phần mềm bằng mã thiết bị cá nhân hoặc thiết bị tại hội trường. Tại giao diện chính, nhập thông tin định danh (số CCCD hoặc Số điện thoại) để hệ thống tra cứu hồ sơ bốc thăm.",
            image: "../08_user_login.png"
        },
        {
            title: "Bước 2: Nhập thông tin đăng nhập",
            note: "Sau khi khách hàng điền số CCCD và kiểm tra lại thông tin trên màn hình, khách hàng nhấn nút 'Tiếp tục' để chuyển sang bước tiếp theo.",
            image: "../09_user_login_filled.png"
        },
        {
            title: "Bước 3: Bước nhập mã xác thực (OTP)",
            note: "Hệ thống tra cứu xem hồ sơ hợp lệ. Nếu hợp lệ, một mã OTP gồm 6 chữ số sẽ được gửi về điện thoại. Khách hàng nhập mã số này vào 6 ô trống tương ứng và nhấn 'Xác nhận' để tiến hành điểm danh hoàn tất quá trình.",
            image: "../10_user_otp.png"
        }
    ];

    let children = [];
    for (const step of steps) {
        children.push(new Paragraph({
            children: [
                new TextRun({ text: step.title, bold: true, size: 28 }) // size is in half-points, 28 = 14pt
            ]
        }));
        children.push(new Paragraph({
            children: [
                new TextRun({ text: step.note, size: 24 })
            ]
        }));
        
        try {
            const imgPath = path.resolve(__dirname, step.image);
            if (fs.existsSync(imgPath)) {
                const imgBuffer = fs.readFileSync(imgPath);
                // We'll read the first few bytes to guess dimensions or just hardcode a reasonable size
                children.push(new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [
                        new ImageRun({
                            data: imgBuffer,
                            transformation: {
                                width: 500,
                                height: 281 // Approx 16:9 
                            }
                        })
                    ]
                }));
            } else {
                children.push(new Paragraph({ text: `[Không tìm thấy ảnh: ${step.image}]` }));
            }
        } catch (e) {
            children.push(new Paragraph({ text: `[Lỗi khi tải ảnh: ${step.image} - ${e.message}]` }));
        }
        
        children.push(new Paragraph({ text: "" }));
        children.push(new Paragraph({ text: "" }));
    }
    return children;
}

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("../Huong_Dan_Giao_Dien_Dan_Nhap_Ma.docx", buffer);
    console.log("SUCCESS");
}).catch(console.error);
