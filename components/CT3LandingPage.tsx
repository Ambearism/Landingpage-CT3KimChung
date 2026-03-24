import React, { useState } from 'react';
import { 
  MapPin, Building, Users, FileText, Phone, CalendarDays, 
  CheckCircle2, ArrowRight, ChevronDown, Award, Home,
  FileCheck, Wallet, Info
} from 'lucide-react';
import './CT3LandingPage.css';

export const CT3LandingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'profiles' | 'pricing'>('overview');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="ct3-landing-page">
      {/* HEADER NAVIGATION */}
      <header className="ct3-header glassmorphism">
        <div className="ct3-header-container">
          <div className="ct3-logo">
            <span className="logo-text">CT3<span className="text-highlight">Kim Chung</span></span>
          </div>
          <nav className="ct3-nav">
            <button onClick={() => scrollToSection('overview')}>Tổng quan</button>
            <button onClick={() => scrollToSection('priority')}>Đối tượng ưu tiên</button>
            <button onClick={() => scrollToSection('dossier')}>Hồ sơ</button>
            <button className="btn-primary" onClick={() => window.location.href = '/?role=user'}>Đăng Nhập</button>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="ct3-hero">
        <div className="ct3-hero-bg"></div>
        <div className="ct3-hero-overlay"></div>
        <div className="ct3-hero-content">
          <div className="badge fade-in-up">DỰ ÁN NHÀ Ở XÃ HỘI TRỌNG ĐIỂM 2026</div>
          <h1 className="fade-in-up delay-1">Khởi nguồn an cư <br/><span className="text-gradient">Kiến tạo tương lai</span></h1>
          <p className="fade-in-up delay-2">
            Khu nhà ở xã hội tại ô đất CT3, Khu đô thị mới Kim Chung, Đông Anh, Hà Nội. 
            Dự án liên danh giữa HANDICO và VIGLACERA, mang đến không gian sống hiện đại, tiện nghi với giá cả phải chăng.
          </p>
          <div className="ct3-hero-actions fade-in-up delay-3">
            <button className="btn-primary large" onClick={() => scrollToSection('dossier')}>
              Hướng dẫn nộp hồ sơ <ArrowRight size={20} className="ml-2" />
            </button>
            <button className="btn-outline large" onClick={() => scrollToSection('overview')}>
              Tìm hiểu thêm
            </button>
          </div>
        </div>
        <div className="ct3-hero-scroll" onClick={() => scrollToSection('overview')}>
          <ChevronDown size={32} className="bounce-animation" />
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="ct3-stats-banner">
        <div className="ct3-container stats-grid">
          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <Home size={24} />
            </div>
            <div className="stat-info">
              <h3>1.104</h3>
              <p>Căn hộ tiện nghi</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <MapPin size={24} />
            </div>
            <div className="stat-info">
              <h3>Đông Anh</h3>
              <p>Vị trí đắc địa</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <CalendarDays size={24} />
            </div>
            <div className="stat-info">
              <h3>Quý IV/2026</h3>
              <p>Dự kiến bàn giao</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <Award size={24} />
            </div>
            <div className="stat-info">
              <h3>Handico & Viglacera</h3>
              <p>Liên danh Chủ đầu tư</p>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTION */}
      <section id="overview" className="ct3-section light-bg">
        <div className="ct3-container">
          <div className="section-header text-center">
            <h2 className="section-title">Tổng Quan Dự Án</h2>
            <p className="section-subtitle">Thông tin chi tiết về dự án nhà ở xã hội CT3 Kim Chung</p>
          </div>
          
          <div className="overview-content">
            <div className="overview-image-wrapper">
              <img src="/ct3_kim_chung.jpg" alt="Phối cảnh dự án" className="overview-image" />
              <div className="glass-floating-card">
                <div className="pulse-dot"></div>
                <p>Khởi công: <strong>03/03/2025</strong></p>
                <p>Nộp hồ sơ: <strong>01/10/2025</strong></p>
              </div>
            </div>
            
            <div className="overview-details">
              <h3 className="content-title">Không gian sống xanh - Hiện đại</h3>
              <p className="content-desc">Dự án CT3 Kim Chung được đầu tư mạnh vào mảng thiết kế với tiêu chí: không góc chết, tận dụng 100% không gian và ánh sáng tự nhiên. Các căn hộ được trau chuốt từng góc cạnh, đáp ứng nhu cầu sống hiện đại của gia đình bạn.</p>
              
              <ul className="details-list">
                <li>
                  <div className="icon-box"><Info /></div>
                  <div className="detail-text">
                    <strong>Quy mô xây dựng</strong>
                    <span>3 đơn nguyên (CT3A, CT3B, CT3C) cao 12 tầng & 1 tum. Tổng diện tích sàn ~66.684m2.</span>
                  </div>
                </li>
                <li>
                  <div className="icon-box"><MapPin /></div>
                  <div className="detail-text">
                    <strong>Vị trí thuận lợi</strong>
                    <span>Gần KCN Bắc Thăng Long, Bệnh viện Nhiệt đới (500m), Trường cấp 3 Kim Chung. 3 tuyến ĐS đô thị tương lai.</span>
                  </div>
                </li>
                <li>
                  <div className="icon-box"><Home /></div>
                  <div className="detail-text">
                    <strong>Đa dạng diện tích</strong>
                    <span>Căn hộ từ 1PN đến 3PN (39m2 - 63m2). Hành lang rộng rãi, đảm bảo thông gió, phòng cháy chữa cháy an toàn.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TABS SECTION (Đối tượng & Hồ sơ & Giá bán) */}
      <section className="ct3-section dark-bg">
        <div className="ct3-container">
          <div className="ct3-tabs">
            <button 
              className={`ct3-tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <Users size={20} className="mr-2"/> Đối tượng ưu tiên
            </button>
            <button 
              className={`ct3-tab ${activeTab === 'dossier' ? 'active' : ''}`}
              onClick={() => setActiveTab('dossier')}
            >
              <FileCheck size={20} className="mr-2"/> Thành phần hồ sơ
            </button>
          </div>

          <div className="tab-contents">
            {/* ĐỐI TƯỢNG ƯU TIÊN */}
            {activeTab === 'overview' && (
              <div id="priority" className="tab-pane fade-in">
                <h3 className="tab-title text-gradient">Điều kiện & Đối tượng mua NOXH</h3>
                <p className="tab-desc mb-6">Theo Luật nhà ở số 27/2023/QH15 và Nghị định 100/2024/NĐ-CP, dự án dành cho 11 nhóm đối tượng chính sách nếu đáp ứng đủ các điều kiện:</p>
                
                <div className="condition-cards">
                  <div className="condition-card">
                    <div className="condition-icon blue"><Home /></div>
                    <h4>Điều kiện về nhà ở</h4>
                    <ul>
                      <li><CheckCircle2 size={16}/> Chưa có nhà ở thuộc sở hữu tại HN.</li>
                      <li><CheckCircle2 size={16}/> Chưa từng mua, thuê mua NOXH.</li>
                      <li><CheckCircle2 size={16}/> Diện tích bình quân thấp hơn mức quy định.</li>
                    </ul>
                  </div>
                  <div className="condition-card">
                    <div className="condition-icon green"><Wallet /></div>
                    <h4>Điều kiện về thu nhập</h4>
                    <ul>
                      <li><CheckCircle2 size={16}/> Độc thân: Thu nhập &lt; 20 triệu/tháng.</li>
                      <li><CheckCircle2 size={16}/> Đã kết hôn: Tổng thu nhập 2 vợ chồng &lt; 40 triệu/tháng.</li>
                      <li><CheckCircle2 size={16}/> Lực lượng vũ trang có quy định riêng theo cấp hàm sỹ quan đại tá.</li>
                    </ul>
                  </div>
                </div>

                <div className="priority-list-container mt-8">
                  <h4>11 Nhóm Đối Tượng Chính (Tóm tắt)</h4>
                  <div className="priority-grid">
                    <div className="priority-item"><span>1</span> Người có công với cách mạng.</div>
                    <div className="priority-item"><span>2</span> Hộ gia đình nghèo/cận nghèo nông thôn.</div>
                    <div className="priority-item"><span>3</span> Hộ nông thôn bị ảnh hưởng thiên tai.</div>
                    <div className="priority-item"><span>4</span> Người thu nhập thấp, hộ nghèo khu vực đô thị.</div>
                    <div className="priority-item"><span>5</span> Công nhân, người lao động tại KCN & ngoài KCN.</div>
                    <div className="priority-item"><span>6</span> Sĩ quan, quân nhân chuyên nghiệp, LLVT.</div>
                    <div className="priority-item"><span>7</span> Cán bộ, công chức, viên chức Nhà nước.</div>
                    <div className="priority-item"><span>8</span> Đối tượng đã trả lại nhà ở công vụ.</div>
                    <div className="priority-item"><span>9</span> Học sinh, sinh viên, trường nội trú.</div>
                    <div className="priority-item"><span>10</span> Hộ gia đình bị thu hồi đất chưa được bồi thường.</div>
                    <div className="priority-item"><span>11</span> Doanh nghiệp, HTX trong khu công nghiệp.</div>
                  </div>
                </div>
              </div>
            )}

            {/* THÀNH PHẦN HỒ SƠ */}
            {activeTab === 'dossier' && (
              <div id="dossier" className="tab-pane fade-in">
                <h3 className="tab-title text-gradient">Thành phần hồ sơ đăng ký</h3>
                <p className="tab-desc mb-6">Theo Thông tư 05/2024/TT-BXD, Quý khách cần chuẩn bị đầy đủ các giấy tờ sau để nộp đơn hợp lệ từ ngày <strong>01/10/2025</strong> đến <strong>11/11/2025</strong>.</p>
                
                <div className="dossier-list">
                  <div className="doc-item">
                    <div className="doc-number">01</div>
                    <div className="doc-content">
                      <h5>Đơn đăng ký mua NOXH</h5>
                      <p>Mẫu số 01 Phụ lục II Nghị định 100/2024/NĐ-CP (Bản gốc).</p>
                    </div>
                  </div>
                  <div className="doc-item">
                    <div className="doc-number">02</div>
                    <div className="doc-content">
                      <h5>Xác nhận đối tượng & Điều kiện thu nhập</h5>
                      <p>Giấy xác nhận của cơ quan công tác (Mẫu 04) hoặc UBND Phường/Xã nếu lao động tự do (Mẫu 05).</p>
                    </div>
                  </div>
                  <div className="doc-item">
                    <div className="doc-number">03</div>
                    <div className="doc-content">
                      <h5>Xác nhận tình trạng nhà ở</h5>
                      <p>Xin tại Văn phòng đăng ký đất đai / UBND Nơi cư trú (Mẫu 02 nếu chưa có, Mẫu 03 nếu đã có nhưng chật hẹp).</p>
                    </div>
                  </div>
                  <div className="doc-item">
                    <div className="doc-number">04</div>
                    <div className="doc-content">
                      <h5>Giấy tờ tùy thân & Cư trú</h5>
                      <p>Bản sao thực CCCD (2 vợ chồng), Giấy đăng ký kết hôn / Giấy xác nhận độc thân. Giấy xác nhận cư trú hợp pháp CT07.</p>
                    </div>
                  </div>
                  <div className="doc-item">
                    <div className="doc-number">05</div>
                    <div className="doc-content">
                      <h5>Bảng lương & BHXH (nếu có)</h5>
                      <p>Bảng lương có xác nhận của doanh nghiệp. Xác nhận đóng BHXH (tuỳ yêu cầu cụ thể của CĐT lúc mở bán).</p>
                    </div>
                  </div>
                </div>

                <div className="info-alert mt-6">
                  <strong>Lưu ý:</strong> Người nộp hồ sơ phải chịu trách nhiệm hoàn toàn trước pháp luật về tính trung thực và chính xác của các giấy tờ kê khai.
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="ct3-footer">
        <div className="ct3-container footer-grid">
          <div className="footer-col">
            <div className="ct3-logo mb-4">
              <span className="logo-text">CT3<span className="text-highlight">Kim Chung</span></span>
            </div>
            <p className="text-sm opacity-80 mt-2">
              Dự án Nhà ở xã hội kiểu mẫu mang đến mái ấm hạnh phúc cho hàng ngàn gia đình.
              Thiết kế hiện đại, tiện ích đồng bộ, cộng đồng văn minh.
            </p>
          </div>
          <div className="footer-col">
            <h4 className="footer-title">Chủ Đầu Tư:</h4>
            <ul className="footer-contact">
              <li><Building size={16} className="mr-2"/> Tổng công ty Đầu tư & Phát triển nhà HN (HANDICO)</li>
              <li><Phone size={16} className="mr-2"/> ĐT: (84-24) 9347799 - Hotline: 0981 699 699</li>
              <li className="mt-4"><Building size={16} className="mr-2"/> Tổng công ty Viglacera - CTCP</li>
              <li><Phone size={16} className="mr-2"/> ĐT: (84-24) 35536660 - Hotline: 0334 002 002</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-title">Địa Chỉ Nộp Hồ Sơ</h4>
            <ul className="footer-contact">
              <li><MapPin size={16} className="mr-2"/> Phòng bán hàng, tầng 01, ô đất CT3, xã Kim Chung, huyện Đông Anh, Thành phố Hà Nội.</li>
              <li className="flex items-center mt-3 text-emerald-400 font-medium whitespace-nowrap">
                <FileText size={16} className="mr-2"/> Mở tiếp nhận: 01/10/2025 - 11/11/2025
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Bản quyền thuộc Liên danh HANDICO & VIGLACERA. Thiết kế và triển khai bởi VGC Smart Draw System.</p>
        </div>
      </footer>
    </div>
  );
};
