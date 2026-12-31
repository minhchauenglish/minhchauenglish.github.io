# Minh Châu Little Genius 360

## Chạy thử
Dùng Node.js 24. Từ thư mục dự án, chạy `npm ci --legacy-peer-deps` rồi `npm run dev`. Truy cập http://localhost:3000. Kiểm tra mã bằng `npm run lint`, tạo bản triển khai bằng `npm run build`. Đưa toàn bộ nội dung dist lên thư mục gốc của máy chủ HTTPS. Bản web dựng sẵn cũng chạy được bằng `python -m http.server 8080` trong thư mục có index.html, sau đó mở http://localhost:8080. Mở trực tiếp index.html bằng file:// có thể gây lỗi.

## Chơi cùng con
Chọn độ tuổi ở trang đầu. Với trẻ 3–6 tuổi, thử một lượt 5 phút, sau đó dùng mục Chơi cùng gia đình. Nghe một ngôn ngữ mỗi lượt. Làm mẫu rồi chờ con đáp bằng lời, cử chỉ hoặc hình vẽ. Nếu con mệt, dừng ngay. Với trẻ nhỏ hơn, người lớn luôn đồng hành. Chế độ 0–18 tháng chỉ dành cho người lớn đọc hướng dẫn.

Bảy trò mới kết hợp ghi nhớ, phân loại, nhịp điệu, vận động, kể chuyện, quan sát và nhận biết cảm xúc. Trẻ có thể đổi vai với người lớn. Không chấm điểm câu chuyện hoặc suy diễn năng lực của trẻ theo bán cầu não.

## Giọng đọc tích hợp
Ứng dụng dùng VAIS tiếng Việt và Lessac tiếng Anh Mỹ. Bộ phát không gọi giọng hệ điều hành. Dùng các đoạn có sẵn cho lời cố định. Với câu mới, thiết bị tải bộ xử lý WebAssembly và mô hình ngôn ngữ từ chính máy chủ ứng dụng rồi tạo giọng tại chỗ. Không gửi nội dung đọc ra dịch vụ bên ngoài. Tệp âm thanh do cha mẹ tự nhập có thể mang giọng khác.

Dùng trình duyệt hiện đại có WebAssembly, Web Audio và Web Workers. Khi đưa lên web, giữ nguyên các thư mục voice, phonics và speech ở gốc website. Máy chủ phải cho phép tệp .onnx khoảng 61 MiB mỗi giọng, .data và .wasm. Lần tải bộ đọc đầu có thể chậm. Chưa bảo đảm dùng ngoại tuyến nếu thiết bị chưa có đủ tệp. Khi lỗi tải, app báo để thử lại và không chuyển sang giọng hệ thống. Để dùng tại máy không cần Internet, giải nén trọn bản web và chạy máy chủ cục bộ như trên.

## Kiểm tra
Bản nguồn có lệnh `npx tsx scripts/verifyVoices.ts`. Đã đối chiếu khóa âm thanh cho 744 thẻ, từ và câu trọng tâm 52 tuần, hai bảng chữ cái, 112 từ ghép âm và 45 nhóm Phonics. Có 3.315 mục âm thanh được tra theo văn bản hoặc tên chữ và 72 mẫu WAV Phonics. Một số chữ khác nhau có âm giống nhau. Các mẫu âm bật ngắn hơn nhiều so với nguyên âm. Tên chữ, âm và từ minh họa có nút riêng. Với gem, phím g phát /dʒ/. Với live nghĩa sinh sống, từ riêng dùng /lɪv/.

Đã thử câu mới khi trình duyệt không có Speech Synthesis, kiểm tra tệp giải mã được, biên độ, liên kết và phát thử trên Chromium. Đã đối chiếu chọn mẫu bằng nhận dạng tiếng nói. Kết quả nhận dạng không phải điểm đánh giá phát âm. Các mẫu đơn được tạo và biên tập từ giọng tổng hợp, chưa được chuyên gia ngữ âm nghe duyệt toàn bộ. Cần nghe thử trước khi dùng để sửa phát âm cho trẻ. Một số từ đa nghĩa, từ riêng hoặc câu pha hai ngôn ngữ vẫn có thể bị đọc sai.

## Nguồn và quyền sử dụng
Thông tin mô hình VAIS 1000, Lessac, ONNX Runtime và bộ chuyển âm vị nằm trong speech/licenses ở bản web hoặc public/speech/licenses ở mã nguồn. Nên kiểm tra điều khoản dữ liệu và mô hình trước khi phân phối thương mại.

## Luyện nghe gem và gym
Vào Ngữ âm → Ghép vần CVC → Luyện nghe gem và gym. Bấm “Nghe từng âm rồi ghép” để nghe /dʒ/ – /ɛ/ – /m/ rồi cả từ gem. Chữ g trong gum vẫn phát /ɡ/. Bé có thể chạm từng chữ để nghe riêng hoặc bấm câu ví dụ. Khi nghe cùng con, hãy để bé chỉ vào hình viên đá quý khi nghe gem. Với gym, mời con làm động tác vươn vai như đang ở phòng tập. Không ép bé đọc lại nhiều lần.

Đã so sánh các mẫu bằng nhận dạng âm vị, đo nguyên âm và thử nhận dạng từ trong câu. Các phương pháp tự động có thể nhầm giữa những từ gần âm, đặc biệt là âm riêng lẻ. Không dùng kết quả này làm thang điểm cho trẻ.


## Nghe từ trong câu
Trong phần Ghép vần CVC, chọn một từ rồi bấm nút có câu tiếng Anh ngay bên dưới. Với gem, dùng câu mẫu trong phần phân biệt gem và gym. Mỗi lượt chỉ cần nghe vài từ. Dừng lại để bé chỉ tranh hoặc nhắc lại nếu muốn. Các âm bật rất ngắn, tránh đọc thêm “ờ” sau âm. Ứng dụng dùng giọng Anh Mỹ, với dog và log cùng nhóm nguyên âm /ɑ/ như trong bài short o. Phát âm có thể khác theo vùng.
