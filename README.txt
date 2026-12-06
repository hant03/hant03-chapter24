QUEEN CHAPTER 24 · THÚY HÀ — Website sinh nhật (bản tím)
=========================================================

Mở trang: nhấp đúp index.html (ưu tiên xem trên điện thoại; chạy được cả khi không có mạng).
Bản hồng cũ vẫn giữ ở file v1-hong.html.

NHẠC
- Bỏ file nhạc vào thư mục assets/music/ và đặt tên song.mp3
  -> trình phát sẽ hiện "A Thousand Years · Christina Perri".
- Muốn đổi tên bài / thêm nhiều bài: mở js/main.js, sửa mục TRACKS ở đầu file.
- Nếu chưa có file nhạc, trang tự phát giai điệu hộp nhạc "Lullaby for the Queen".
- Trên iPhone: tắt chế độ im lặng (gạt nút bên hông) thì mới nghe được nhạc.

CẤU TRÚC
- index.html        Nội dung: thiệp mời mở đầu, About Me (tuổi 23), My Journey, Lưu bút,
                    và thiệp "Lời nguyện ước 2027" mở ra khi bấm Play my wish
- css/style.css     Giao diện tím, hiệu ứng, phong bì + thiệp
- js/main.js        Trình phát nhạc, album 3 hành trình, xem ảnh, mở thiệp
- assets/img/       Ảnh: growth = trong năm nay, family = gia đình, love = tình yêu
- assets/deco/      Nền và hoạ tiết (lâu đài, ruy băng, tim pha lê, nơ, hoa hồng) tách từ ảnh mẫu

CHỈNH NHANH
- js/main.js  -> TRACKS : danh sách bài hát
- js/main.js  -> ALBUMS : tên + chú thích ảnh từng hành trình
- index.html  -> mục "THIỆP NGUYỆN ƯỚC 2027" : lời trong thiệp

LINH VẬT "BÉ MÙI"
- Chú cừu đội vương miện ở góc phải dưới (Hà tuổi Mùi 2003, năm 2027 Đinh Mùi là năm tuổi).
- Chạm vào Bé Mùi để bật / tắt nhạc. Đang phát nhạc thì Bé Mùi nhún nhảy, tắt thì ngủ "z z".

LƯU BÚT (mọi người gửi lời chúc)
- Mặc định: lời chúc chỉ lưu trên điện thoại / máy của người viết.
- Muốn MỌI NGƯỜI CÙNG THẤY lời chúc của nhau (khi đưa web lên mạng):
  làm theo hướng dẫn ở đầu file guestbook-google-apps-script.gs (khoảng 5 phút, miễn phí),
  rồi dán link vào js/main.js -> GUESTBOOK_URL. Lời chúc sẽ lưu vào Google Sheet của bạn.
