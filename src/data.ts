import { Project, Benefit, WhyReason, ContactInfo } from './types';

export const contactData: ContactInfo = {
  phone: '0865168678',
  phoneDisplay: '0865 168 678',
  facebookUrl: 'https://www.facebook.com/share/1bVcmjNK4y/?mibextid=wwXIfr',
  facebookFanpageUrl: 'https://www.facebook.com/share/1bVcmjNK4y/?mibextid=wwXIfr',
  zaloGroupUrl: 'https://zalo.me/0865168678',
  zaloChatUrl: 'https://zalo.me/0865168678'
};

export const benefitsData: Benefit[] = [
  {
    id: 'b1',
    title: 'Phân tích dự án rõ ràng',
    description: 'Bóc tách ưu và nhược điểm từng dự án. Đưa ra góc nhìn sâu sắc về dòng tiền và tiềm năng tăng giá thực tế.',
    iconName: 'LineChart'
  },
  {
    id: 'b2',
    title: 'Tư vấn căn theo nhu cầu',
    description: 'Lựa chọn phương án dựa trên mục đích thực: mua để ở lâu dài, đầu tư dòng tiền, tích sản hay tối ưu cho thuê.',
    iconName: 'Home'
  },
  {
    id: 'b3',
    title: 'Cập nhật chính sách mới',
    description: 'Cung cấp trực tiếp quỹ căn ngoại giao độc quyền, bảng giá nội bộ, tiến độ thi công và chương trình hỗ trợ ngân hàng mới nhất.',
    iconName: 'FileText'
  },
  {
    id: 'b4',
    title: 'Đồng hành sau giao dịch',
    description: 'Hỗ trợ trọn vẹn từ lúc ký hợp đồng, đóng tiền, nhận nhà, làm sổ đỏ đến khi setup khai thác cho thuê hay chuyển nhượng.',
    iconName: 'ShieldCheck'
  }
];

export const projectsData: Project[] = [
  {
    id: 'p1',
    name: 'Vinhomes Smart City',
    status: 'active',
    description: 'Đại đô thị thông minh quy mô 280 ha tại phía Tây Hà Nội, vận hành theo mô hình "All-in-one" hiện đại. Hội tụ các phân khu căn hộ cao cấp tiêu biểu như Masteri West Heights, Lumière Evergreen, The Tonkin với không gian sống năng động và cộng đồng cư dân văn minh.',
    location: 'Đại lộ Thăng Long, Tây Mỗ – Đại Mỗ, Nam Từ Liêm, Hà Nội',
    developer: 'Vinhomes / Masterise Homes',
    highlights: [
      'Bộ 3 công viên liên hoàn 16,3 ha: Central Park (hồ điều hòa 4,8 ha), Sportia Park & Vườn Nhật Zen Park 6 ha',
      'Hệ sinh thái "All-in-one": Vincom Mega Mall, Bệnh viện Vinmec, hệ thống trường Vinschool & xe buýt điện VinBus',
      'Kết nối trực tiếp Đại lộ Thăng Long – Vành đai 3.5, đón đầu 3 tuyến Metro trọng điểm số 5, 6, 7'
    ],
    image: 'https://i.postimg.cc/PJ0jZFWF/vinhomes-smart-city.jpg',
    ctaText: 'Nhận bảng giá và quỹ căn mới nhất',
    priceEstimate: 'Khoảng 65 - 110 triệu/m²'
  },
  {
    id: 'p2',
    name: 'Imperia Sky Park',
    status: 'new',
    description: 'Tổ hợp căn hộ cao cấp chuẩn "Sky Living" do MIK Group phát triển trên quỹ đất ~4 ha ngay mặt tiền Đại lộ Thăng Long, gồm 6 tòa tháp cao 31–40 tầng. Kiến tạo không gian sống trên cao chuẩn resort giữa tâm điểm kết nối phía Tây Thủ đô.',
    location: 'Ô đất HH3, KĐT Nam An Khánh, Đại lộ Thăng Long, Hoài Đức, Hà Nội',
    developer: 'MIK Group',
    highlights: [
      'Tọa độ cửa ngõ phía Tây: mặt tiền Đại lộ Thăng Long, sát nút giao Vành đai 3.5 & tuyến Metro số 5 (Văn Cao – Hòa Lạc)',
      'Quy mô 6 tòa tháp (31–40 tầng) tích hợp nhà để xe nổi 7 tầng & hệ thống cầu nối liên tòa hiện đại',
      'Hệ sinh thái 68 tiện ích chuẩn resort: Sky Garden, Sky Pool, Sport Garden (tennis, pickleball, bóng rổ) & Business Lounge'
    ],
    image: 'https://i.postimg.cc/Rh2Bfb78/imperia-sky-park-kich-hoat-tam-diem-ket-noi-tay-thu-do.jpg',
    ctaText: 'Nhận bảng giá & quỹ căn đợt mới nhất',
    priceEstimate: 'Khoảng 85 - 95+ triệu/m²'
  },
  {
    id: 'p3',
    name: 'Lumière Hanoi Seasons Garden',
    status: 'active',
    description: 'Tổ hợp căn hộ hạng sang quy mô ~8,3 ha gồm 10 tòa tháp cao 35–46 tầng trên quỹ đất vàng nội đô hiếm hoi mặt tiền Nguyễn Trãi (khu Cao Xà Lá cũ). Mật độ xây dựng thấp chỉ ~28,8%, phát triển theo chuẩn quốc tế bộ sưu tập Lumière Series & Masteri Collection.',
    location: 'Số 233, 233B & 235 Nguyễn Trãi, Thanh Xuân, Hà Nội',
    developer: 'Masterise Homes',
    highlights: [
      'Quỹ đất vàng 8,3 ha mặt tiền Nguyễn Trãi, đối diện Royal City & liền kề ga Thượng Đình (Metro Cát Linh – Hà Đông)',
      'Quy mô 10 tòa tháp cao 35–46 tầng, mật độ xây dựng chỉ ~28,8% cùng hệ cảnh quan vườn 4 mùa nội đô hiếm có',
      'Đa dạng sản phẩm hạng sang từ Studio, 1PN–4PN đến Duplex, Penthouse tiêu chuẩn bàn giao quốc tế Masterise Homes'
    ],
    image: 'https://i.postimg.cc/90shTNdv/lumiere-hanoi-seasons-garden-1.jpg',
    ctaText: 'Đăng ký nhận thông tin sớm nhất',
    priceEstimate: 'Khoảng 120 - 170+ triệu/m²'
  },
  {
    id: 'p4',
    name: 'Masteri Grand Coast',
    status: 'new',
    description: 'Khu căn hộ compound phong cách nghỉ dưỡng (Resort Living) do Masterise Homes phát triển tại đại đô thị Vinhomes Ocean Park 2. Quy mô ~7,2 ha gồm 7 tòa tháp cao 27 tầng (phân khu The Wave & The Sand) với tầm nhìn trực diện công viên biển tạo sóng VinWonders Wave Park.',
    location: 'Vinhomes Ocean Park 2 (Ocean City), Văn Giang, Hưng Yên',
    developer: 'Masterise Homes',
    highlights: [
      'Vị trí "Front Row" trực diện công viên biển tạo sóng VinWonders Wave Park, kết nối nhanh Cao tốc Hà Nội – Hải Phòng & Vành đai 3.5',
      'Mật độ xây dựng chỉ 15,8%, sở hữu 4 công viên nội khu 5,3 ha cùng hơn 180 tiện ích đặc quyền chuẩn resort 5 sao',
      '02 tầng hầm liên thông toàn khu rộng rãi, giải quyết triệt để nhu cầu đỗ xe ô tô cho cư dân'
    ],
    image: 'https://i.postimg.cc/j5S88J22/V03-CT05-OVERVIEW-02.jpg',
    ctaText: 'Đăng ký nhận bảng giá & quỹ căn ngoại giao',
    priceEstimate: 'Khoảng 65 - 90 triệu/m²'
  }
];

export const reasonsData: WhyReason[] = [
  {
    id: 'r1',
    title: 'Nhiều năm thực chiến tư vấn Vinhomes & Imperia',
    text: 'Từng trực tiếp tư vấn và giao dịch thành công hàng trăm căn hộ cao cấp, nắm rõ đặc thù thiết kế, pháp lý và điểm mạnh yếu từng phân khu.',
    highlightText: 'Kinh nghiệm'
  },
  {
    id: 'r2',
    title: 'Am hiểu sâu sắc thị trường BĐS Hà Nội',
    text: 'Phân tích đa chiều về dự án của Vinhomes, MIK Group & Masterise Homes từ bài toán dòng tiền chi tiết đến tiềm năng khai thác thực tế.',
    highlightText: 'Am hiểu sâu'
  },
  {
    id: 'r3',
    title: 'Tư vấn nhu cầu thực - Đặt chữ Tâm lên đầu',
    text: 'Nói KHÔNG với tư vấn lèo lái hay chốt ảo. Tôi lắng nghe mong muốn thực sự, khả năng tài chính của quý khách để tìm ra căn hộ khớp chuẩn 100%.',
    highlightText: 'Chữ Tâm hàng đầu'
  },
  {
    id: 'r4',
    title: 'Thiết lập dòng tiền thông minh chi tiết',
    text: 'Tính toán chính xác mọi phương án: Vay ngân hàng ưu đãi lãi suất, thanh toán tiến độ hay thanh toán sớm để chiết khấu tối đa.',
    highlightText: 'Chuyên nghiệp'
  },
  {
    id: 'r5',
    title: 'Đồng hành dài lâu trọn vòng đời sản phẩm',
    text: 'Không dừng lại khi nhận bàn giao, tôi hỗ trợ trọn vẹn mọi thủ tục pháp lý, nhận nhà, cho thuê hay chuyển nhượng sau này.',
    highlightText: 'Đồng hành dài lâu'
  }
];
