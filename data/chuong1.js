/**
 * ============================================================================
 * SCHEMA CHUẨN CHO MỖI FILE CHƯƠNG (data/chuongX.js)
 * Các chương tiếp theo (chuong2.js -> chuong5.js) PHẢI tuân thủ đúng cấu trúc
 * này để mục "Ôn tổng hợp" và thanh tiến độ hoạt động chính xác.
 * ----------------------------------------------------------------------------
 * window.QUIZ_DATA.push({
 *   id: "chuongX",                    // string duy nhất, trùng với TEXTBOOK_CHAPTERS
 *   number: X,                        // number (1, 2, 3, 4, 5)
 *   title: "Tên chương",              // string
 *   subtitle: "Mô tả ngắn",           // string
 *   pageRange: "Trang mục lục / PDF", // string
 *
 *   sourceNotes: [                    // string[] (HTML nhẹ) - ghi chú chỗ thiếu/mờ trong giáo trình
 *     "..."
 *   ],
 *
 *   sections: [                       // Tab 1: Tổng hợp trọng tâm theo từng mục
 *     {
 *       heading: "1.x. Tên mục",      // string
 *       sourceRef: "Mục 1.x (tr. ...)", // string
 *       bullets: ["<strong>...</strong> ..."], // string[] (HTML nhẹ)
 *       diagram: { root: "...", children: ["...", "...", "..."] } // tùy chọn
 *     }
 *   ],
 *
 *   comparisons: [                    // Tab 1: Bảng so sánh các khái niệm dễ nhầm
 *     {
 *       title: "Tên bảng",
 *       note: "Ghi chú ngắn (tùy chọn)",
 *       columns: ["Tiêu chí", "Cột A", "Cột B"],
 *       rows: [["...", "...", "..."]]
 *     }
 *   ],
 *
 *   flashcards: [                     // Tab 2: Flashcard
 *     {
 *       id: "c1-f1",                  // string duy nhất trong chương
 *       front: "Khái niệm / Học thuyết",
 *       definition: "Định nghĩa ngắn gọn bám sát giáo trình",
 *       example: "1 ví dụ doanh nghiệp thực tế",
 *       sourceRef: "Tên mục trong giáo trình (PDF tr. ...)"
 *     }
 *   ],
 *
 *   questions: [                      // Tab 3: Trắc nghiệm (A/B/C/D = index 0/1/2/3)
 *     {
 *       id: "c1-q1",                  // string duy nhất trong chương
 *       question: "Nội dung câu hỏi",
 *       options: ["PA A", "PA B", "PA C", "PA D"],
 *       answer: 0,                    // 0 | 1 | 2 | 3 (xáo trộn đều)
 *       explanation: "Giải thích ngắn gọn lý do đúng",
 *       sourceRef: "Tên mục trong giáo trình (PDF tr. ...)"
 *     }
 *   ],
 *
 *   coverage: [                       // Bảng kiểm tra độ phủ trắc nghiệm
 *     { section: "Tên mục giáo trình", questions: "Câu 1, 2" }
 *   ],
 *
 *   essays: [                         // Tab 4: Tự luận / Tình huống (3–5 câu)
 *     {
 *       id: "c1-e1",
 *       type: "Tự luận" | "Tình huống",
 *       question: "Đề bài",
 *       outline: ["Ý chính 1", "Ý chính 2"],
 *       sourceRef: "Tên mục trong giáo trình"
 *     }
 *   ]
 * });
 * ============================================================================
 */

window.QUIZ_DATA.push({
  id: "chuong1",
  number: 1,
  title: "Tổng quan về tâm lý học quản lý",
  subtitle: "Khái niệm, bản chất, vai trò, chức năng, phân loại tâm lý người; đối tượng và phương pháp nghiên cứu của tâm lý học quản lý.",
  pageRange: "Mục lục tr. 9–19 · PDF tr. 6–16",

  sourceNotes: [
    "<strong>Lệch số trang:</strong> Mục lục ghi Chương 1 từ trang 9–19, nhưng bản PDF thực tế in từ trang 6 đến trang 16 (Chương 2 bắt đầu ở PDF trang 17).",
    "<strong>Thiếu tiêu đề mục 1.1.2:</strong> Mục lục có <em>1.1.2. Đặc điểm của tâm lý người</em> (tr. 13), nhưng trong nội dung PDF tr. 10–11 không đánh số 1.1.2 mà chỉ mở đầu bằng câu <em>“Khi nói đến tâm lý người cần nắm một số đặc điểm cơ bản sau:”</em>.",
    "<strong>Sơ đồ PDF tr. 10 bị cắt chữ:</strong> Ô trên cùng của sơ đồ hiển thị bị khuất thành <em>“Các hiện tượng tâm”</em> (khả năng đầy đủ theo ngữ cảnh là <em>“Các hiện tượng tâm lý”</em>), nối với 3 ô: <em>Các quá trình tâm lý</em>, <em>Các trạng thái tâm lý</em>, <em>Các thuộc tính tâm lý</em>.",
    "<strong>Nội dung thiếu giải thích:</strong> Trong mục <em>1.3.2 – Phương pháp đàm thoại (phỏng vấn)</em>, giáo trình liệt kê 4 loại câu hỏi nhưng chỉ ghi tên <strong>“Câu hỏi chặn đầu”</strong> mà không nêu định nghĩa hay ví dụ.",
    "<strong>Mục rất ngắn:</strong> Mục <strong>“Phương pháp nghiên cứu sản phẩm”</strong> (cuối PDF tr. 16) chỉ có 1 câu định nghĩa ngắn, không có lưu ý hay ví dụ; tài liệu cũng nằm sau đoạn tổng kết nguyên tắc nghiên cứu.",
    "<strong>Lỗi chính tả gốc trong tài liệu:</strong> Một số từ bị gõ dính/sai dấu trong bài giảng gốc (VD: <em>Vôthức</em>, <em>thưc thể</em>, <em>sản phầm</em>, <em>đòan kết</em>, <em>qúa trình</em>); dữ liệu ôn tập giữ nguyên nghĩa và chuẩn hóa chính tả cho dễ đọc."
  ],

  sections: [
    {
      heading: "1.1.1.a. Khái niệm tâm lý",
      sourceRef: "Mục 1.1.1.a · PDF tr. 6",
      bullets: [
        "<strong>Định nghĩa chính:</strong> Tâm lý là sự phản ánh sự vật, hiện tượng của thế giới khách quan (của bản thân, tự nhiên, xã hội) vào bộ não con người, được tích lũy và biểu hiện thành các hiện tượng tâm lý.",
        "<strong>Cách nhận biết:</strong> Không ai biết được tâm lý trước khi chúng biểu hiện ra bên ngoài qua <em>lời nói, nét mặt (thái độ) và hành động</em>.",
        "<strong>Cách hiểu thực tiễn:</strong> Là sự hiểu biết về ý muốn, nhu cầu, thị hiếu của người khác, cách cư xử/xử lý tình huống của họ và khả năng chinh phục đối tượng."
      ]
    },
    {
      heading: "1.1.1.b. Bản chất tự nhiên của tâm lý",
      sourceRef: "Mục 1.1.1.b (a) · PDF tr. 6–7",
      bullets: [
        "<strong>Quan điểm duy vật biện chứng:</strong> Tâm lý người là sự phản ánh hiện thực khách quan vào não người thông qua <em>“lăng kính chủ quan”</em> (bác bỏ quan điểm trời sinh/thượng đế và quan điểm cơ học cho rằng “não tiết ra tâm lý như gan tiết ra mật”).",
        "<strong>Phản ánh nói chung:</strong> Thuộc tính chung của mọi vật chất vận động (cơ, lý, hóa → sinh vật → xã hội, trong đó có phản ánh tâm lý). Ví dụ: nước chảy đá mòn; viên phấn viết lên bảng đen.",
        "<strong>Phản ánh tâm lý là đặc biệt:</strong> Tác động của hiện thực khách quan vào hệ thần kinh và não bộ (tổ chức cao nhất của vật chất). Trích dẫn C.Mác: tinh thần, tư tưởng, tâm lý là vật chất được chuyển vào đầu óc và biến đổi trong đó.",
        "<strong>2 đặc điểm của hình ảnh tâm lý:</strong> (1) <em>Sinh động và sáng tạo</em> (khác hình ảnh “chết cứng” trong gương); (2) <em>Mang tính chủ thể</em> (khác người hoặc khác thời điểm/trạng thái ở cùng một người thì mức độ, sắc thái tâm lý khác nhau).",
        "<strong>Yếu tố tạo nên khác biệt giữa người với người:</strong> Đặc điểm cơ thể/giác quan/hệ thần kinh/não bộ; hoàn cảnh sống; điều kiện giáo dục; mức độ tích cực hoạt động và giao lưu."
      ]
    },
    {
      heading: "1.1.1.b. Bản chất xã hội – lịch sử",
      sourceRef: "Mục 1.1.1.b (b) · PDF tr. 7–8",
      bullets: [
        "<strong>Nguồn gốc xã hội quyết định:</strong> Tâm lý có nguồn gốc từ thế giới khách quan (tự nhiên & xã hội), nhưng nguồn gốc xã hội (kinh tế, đạo đức, pháp quyền, gia đình, nhóm, cộng đồng) giữ vai trò quyết định. Thoát ly quan hệ xã hội → mất bản tính người.",
        "<strong>Sản phẩm của hoạt động và giao tiếp:</strong> Con người vừa là thực thể tự nhiên vừa là thực thể xã hội; phần tự nhiên được xã hội hóa ở mức cao nhất.",
        "<strong>Lĩnh hội kinh nghiệm xã hội – văn hóa:</strong> Thông qua hoạt động và giao tiếp, trong đó <em>giáo dục giữ vai trò chủ đạo</em>, còn <em>hoạt động và quan hệ giao tiếp có tính quyết định</em>.",
        "<strong>Tính lịch sử:</strong> Hình thành, phát triển và biến đổi theo lịch sử cá nhân, dân tộc và cộng đồng.",
        "<strong>4 lưu ý khi nghiên cứu/cải tạo tâm lý:</strong> (1) Đặt trong hoàn cảnh khách quan cụ thể; (2) Quan tâm đặc trưng riêng từng đối tượng; (3) Đưa con người vào hoạt động và giao tiếp; (4) Nghiên cứu môi trường, văn hóa và quan hệ xã hội."
      ]
    },
    {
      heading: "1.1.1.c & 1.1.1.d. Vai trò và chức năng của tâm lý",
      sourceRef: "Mục 1.1.1.c–d · PDF tr. 8–9",
      bullets: [
        "<strong>Vai trò trong quản lý:</strong> Tạo ra hoặc làm mất đi niềm tin và môi trường tâm lý tốt đẹp, ảnh hưởng đáng kể đến hiệu quả kinh tế.",
        "<strong>Số liệu nêu trong giáo trình:</strong> Môi trường tâm lý tốt lành (vui vẻ, phấn khởi) giúp năng suất lao động <strong>tăng 20–30%</strong> so với môi trường nặng nề, ức chế.",
        "<strong>Mức sử dụng tiềm năng:</strong> Điều kiện bình thường con người chỉ dùng <strong>20–30%</strong> tiềm năng (cơ bắp và trí tuệ); gặp hoàn cảnh đột biến (quyết tâm, căm thù, ý chí chống lại cái chết...) mới huy động tới <strong>50–60%</strong>.",
        "<strong>3 chức năng của tâm lý:</strong> (1) <em>Định hướng</em> (động cơ, động lực thúc đẩy); (2) <em>Điều khiển</em> (xác định mục tiêu và dẫn dắt hành động); (3) <em>Kiểm tra, điều chỉnh</em> (tự đánh giá, so sánh yêu cầu để chỉnh sửa hành vi)."
      ]
    },
    {
      heading: "1.1.1.e. Phân loại hiện tượng tâm lý",
      sourceRef: "Mục 1.1.1.e · PDF tr. 9–10",
      bullets: [
        "<strong>Theo sự tham gia điều chỉnh của ý thức:</strong> Gồm <em>Có ý thức</em> (chiếm đa số; định hướng, tạo ý chí, tự cải tạo bản thân) và <em>Không ý thức / Vô thức</em> (5 nhóm nguyên nhân: bệnh lý; ức chế thần kinh như thôi miên/ám thị/mộng du; bản năng; tiềm thức — ban đầu có ý thức rồi lặp lại nên ẩn đi; hiện tượng “vụt sáng”).",
        "<strong>Theo thời gian tồn tại và mức độ ổn định:</strong> Gồm <em>Quá trình tâm lý</em> (ngắn, có mở đầu – diễn biến – kết thúc: nhận thức, cảm xúc, hành động ý chí), <em>Trạng thái tâm lý</em> (tương đối dài, làm nền, khó rõ điểm đầu/cuối: tập trung, mệt mỏi, hồ hởi, bi quan) và <em>Thuộc tính tâm lý</em> (ổn định, bền vững, có thể gắn cả đời: xu hướng, năng lực, tính cách, khí chất).",
        "<strong>Mối quan hệ:</strong> Ba loại quá trình – trạng thái – thuộc tính không tách rời mà luôn tác động, chi phối lẫn nhau."
      ],
      diagram: {
        root: "Các hiện tượng tâm [lý]",
        children: ["Các quá trình tâm lý", "Các trạng thái tâm lý", "Các thuộc tính tâm lý"]
      }
    },
    {
      heading: "Đặc điểm cơ bản & 2 dạng hiện tượng tâm lý (Mục lục ghi 1.1.2)",
      sourceRef: "Không đánh số trong nội dung · PDF tr. 10–11",
      bullets: [
        "<strong>6 đặc điểm cơ bản:</strong> (1) Hiện tượng tinh thần/đời sống nội tâm (không thể cân, đong, đo, đếm trực tiếp); (2) Gần gũi, thân thuộc; (3) Phong phú, đa dạng, đầy tính tiềm tàng (VD: thần đồng, giác quan thứ sáu); (4) Có tính chủ thể nên không ai giống ai; (5) Kết quả của quá trình xã hội hóa; (6) Có sức mạnh to lớn (thí nghiệm năm 1902 của nhà bác học Đan Mạch Cô-phen-hap trên tử tù về tự ám thị).",
        "<strong>2 dạng hiện tượng cần chú ý:</strong> <em>Tâm lý cá nhân</em> (nhận thức, cảm xúc, ý chí, ý thức, ngôn ngữ trong một con người) và <em>Tâm lý tập thể / xã hội</em> (nảy sinh trong quan hệ giữa người với người hoặc một nhóm người: giao tiếp, tâm lý tập thể, tâm trạng tập thể)."
      ]
    },
    {
      heading: "1.2. Đối tượng và nội dung của môn học",
      sourceRef: "Mục 1.2.1 – 1.2.2 · PDF tr. 11–12",
      bullets: [
        "<strong>Tâm lý học (1.2.1.a):</strong> Khoa học nghiên cứu các hiện tượng tâm lý nhằm mô tả, dự đoán, lý giải hành vi cả về thể chất lẫn tinh thần của con người.",
        "<strong>Tâm lý học quản lý (1.2.1.b):</strong> Nhánh của tâm lý học, ứng dụng tâm lý vào quản lý kinh tế; nghiên cứu các quy luật và biểu hiện tâm lý của cá nhân, tập thể, đám đông, xã hội khi tham gia hoạt động kinh tế.",
        "<strong>Vai trò với nhà lãnh đạo:</strong> Giúp hiểu hành vi cấp dưới, sắp xếp cán bộ hợp lý, ứng xử mềm dẻo nhưng cương quyết, đoàn kết tập thể. Con người luôn giữ vị trí trung tâm trong quản lý.",
        "<strong>Đối tượng nghiên cứu (1.2.2):</strong> Trực tiếp là toàn bộ hiện tượng tâm lý của <em>cá nhân và tập thể người lao động (đối tượng quản lý)</em>; ngoài ra còn nghiên cứu hoạt động tâm lý của <em>bản thân nhà quản lý (chủ thể quản lý)</em> như nhân cách, phong cách, đạo đức, uy tín, ra quyết định.",
        "<strong>Ứng dụng thực tế:</strong> Tuyển nhân viên giỏi nhất, giảm vắng mặt, cải thiện truyền đạt thông tin, tăng thỏa mãn công việc."
      ]
    },
    {
      heading: "1.3.1. Nguyên tắc nghiên cứu tâm lý người",
      sourceRef: "Mục 1.3.1 · PDF tr. 13",
      bullets: [
        "<strong>Tính khách quan:</strong> Nghiên cứu đúng bản chất, không đưa ý chủ quan. Khó vì (1) con người có thể che giấu tâm lý khi biết bị nghiên cứu; (2) chỉ suy luận gián tiếp qua biểu hiện bên ngoài. Cần loại bỏ yếu tố ngoại lai (sợ hãi, tâm trạng, ảnh hưởng người khác).",
        "<strong>Tính toàn diện và hệ thống:</strong> Con người đóng nhiều vai trò nên cần nghiên cứu tất cả các mặt.",
        "<strong>Tính biện chứng và lịch sử:</strong> Nghiên cứu con người trong mối quan hệ tác động qua lại với môi trường.",
        "<strong>Tính sâu sắc và khoa học:</strong> Nghiên cứu phải đảm bảo tính hiệu lực và độ tin cậy chấp nhận được.",
        "<strong>Kết hợp nhiều phương pháp (nguyên tắc tuyệt đối):</strong> Vì mỗi phương pháp đều gián tiếp và dễ có sai số nên phải phối hợp nhiều phương pháp để tăng độ chính xác.",
        "<strong>Ghi chú tổng kết cuối PDF tr. 16:</strong> Giáo trình nhắc thêm 4 nguyên tắc cần quán triệt: quyết định luận, khách quan, tiếp cận giá trị – hoạt động – nhân cách, nguyên tắc phát triển."
      ]
    },
    {
      heading: "1.3.2. Các phương pháp nghiên cứu (Nhóm 1: Trực tiếp & tình huống)",
      sourceRef: "Mục 1.3.2 · PDF tr. 13–15",
      bullets: [
        "<strong>Quan sát:</strong> Dùng giác quan ghi nhận, đánh giá biểu hiện bên ngoài một cách có hệ thống. 3 phạm vi: cá nhân (nhân trắc, ăn mặc/trang điểm, ngôn ngữ giao tiếp, ngôn ngữ biểu cảm), tập thể (dư luận, bầu không khí), thị trường (xu hướng tiêu dùng, thị hiếu, thói quen mua). Lưu ý: điều kiện bình thường, có kế hoạch/thiết bị, khách quan, nhiều khía cạnh.",
        "<strong>Thực nghiệm tự nhiên (thử bằng tình huống):</strong> Chủ động tạo tình huống tự nhiên để đối tượng bộc lộ phẩm chất (trung thực/giả dối, siêng năng/lười biếng, đạo đức/năng lực khi đề bạt, phù hợp cơ cấu quản trị). Lưu ý: chọn tiêu chuẩn đúng đắn; loại bỏ yếu tố khách quan gây nhiễu.",
        "<strong>Đàm thoại (phỏng vấn):</strong> Đặt câu hỏi trong giao tiếp để tìm hiểu tâm tư, năng lực, phục vụ tuyển chọn/đề bạt. Gồm <strong>3 giai đoạn</strong> (làm quen → thực hiện nội dung → kết thúc) và <strong>4 loại câu hỏi</strong> (trực tiếp, tiếp xúc, gián tiếp, chặn đầu — <em>chặn đầu chưa có định nghĩa</em>)."
      ]
    },
    {
      heading: "1.3.2. Các phương pháp nghiên cứu (Nhóm 2: Phiếu, Test, Tài liệu, Sản phẩm)",
      sourceRef: "Mục 1.3.2 · PDF tr. 15–16",
      bullets: [
        "<strong>Anket (bản câu hỏi):</strong> Đặt nhiều câu hỏi cho số đông (thăm dò dư luận tập thể về thu nhập, phân công, đề bạt; điều tra khách hàng). <strong>Kết cấu 3 phần:</strong> (1) Tiếp xúc làm quen & hướng dẫn; (2) Nội dung chính (câu hỏi đóng/mở); (3) Câu hỏi tâm lý chức năng giảm căng thẳng, cảm ơn, hẹn gặp sau. Lưu ý: rõ ràng, không gợi ý tốt/xấu, tế nhị với vấn đề nhạy cảm.",
        "<strong>Trắc nghiệm tâm lý (Test):</strong> Phép thử đo lường tâm lý đã chuẩn hóa. <strong>4 phần:</strong> văn bản Test, hướng dẫn quy trình, hướng dẫn đánh giá, bản chuẩn hóa. Ưu: bộc lộ trực tiếp, nhanh/đơn giản, lượng hóa được. Hạn chế: khó chuẩn hóa; ít thấy quá trình suy nghĩ. Áp dụng: tuyển chọn, đánh giá nhân viên.",
        "<strong>Nghiên cứu tài liệu liên quan:</strong> Nghiên cứu gián tiếp qua hồ sơ, lý lịch, tài liệu lưu trữ. Lưu ý: kiểm tra tính chính xác/trung thực và cập nhật liên tục, có hệ thống.",
        "<strong>Nghiên cứu sản phẩm:</strong> Thông qua các sản phẩm người đó làm ra để đoán định tâm lý của họ (<em>mục ngắn nhất, chỉ có 1 câu trong giáo trình</em>)."
      ]
    }
  ],

  comparisons: [
    {
      title: "Bảng 1: So sánh Quá trình – Trạng thái – Thuộc tính tâm lý",
      note: "Phân loại theo thời gian tồn tại và mức độ ổn định (Mục 1.1.1.e, PDF tr. 9–10).",
      columns: ["Tiêu chí", "Quá trình tâm lý", "Trạng thái tâm lý", "Thuộc tính tâm lý"],
      rows: [
        ["<strong>Thời gian tồn tại</strong>", "Tương đối ngắn", "Tương đối dài", "Rất dài, có thể gắn bó cả đời"],
        ["<strong>Ranh giới đầu – cuối</strong>", "Rõ ràng: mở đầu, diễn biến, kết thúc", "Không rõ điểm bắt đầu và kết thúc; chỉ biết khi đã xuất hiện", "Ổn định, bền vững (nhưng vẫn đổi khi hoàn cảnh/tuổi tác đổi)"],
        ["<strong>Vai trò</strong>", "Điều chỉnh ban đầu đối với hành vi; nguồn gốc đời sống tinh thần", "Làm nền cho quá trình tâm lý và thuộc tính tâm lý biểu hiện", "Tạo nét riêng về nội dung nhân cách của mỗi người"],
        ["<strong>Ví dụ giáo trình</strong>", "Cảm giác, tri giác, tư duy, tưởng tượng; cảm xúc; hành động ý chí", "Tập trung, chú ý, lơ đãng, mệt mỏi, hồ hởi, bi quan, chán nản", "Xu hướng, năng lực, tính cách, khí chất"]
      ]
    },
    {
      title: "Bảng 2: So sánh Hiện tượng có ý thức và Không có ý thức (Vô thức)",
      note: "Phân loại theo sự tham gia điều chỉnh của ý thức (Mục 1.1.1.e, PDF tr. 9).",
      columns: ["Tiêu chí", "Tâm lý có ý thức", "Tâm lý không có ý thức (Vô thức)"],
      rows: [
        ["<strong>Sự nhận biết</strong>", "Con người nhận biết được sự tồn tại và diễn biến", "Con người không nhận biết về sự tồn tại của chúng"],
        ["<strong>Mức độ phổ biến</strong>", "Chiếm đa số các hiện tượng tâm lý ở người", "Xuất hiện do các nhóm nguyên nhân đặc biệt"],
        ["<strong>Chức năng / Nguyên nhân</strong>", "Định hướng, điều khiển, xác định mục đích, tạo ý chí, tự cải tạo bản thân", "Bệnh lý (hoang tưởng, ảo giác); ức chế thần kinh (thôi miên, ám thị, mộng du); bản năng; tiềm thức (lặp lại nhiều lần nên ẩn đi); “vụt sáng”"]
      ]
    },
    {
      title: "Bảng 3: So sánh Hình ảnh tâm lý và Phản ánh vật lý (cơ – lý – hóa)",
      note: "Mục 1.1.1.b (a), PDF tr. 6–7.",
      columns: ["Tiêu chí", "Phản ánh cơ – lý – hóa (VD: ảnh trong gương)", "Phản ánh tâm lý (hình ảnh tâm lý)"],
      rows: [
        ["<strong>Cơ quan phản ánh</strong>", "Vật chất vô sinh / sự vật thông thường", "Hệ thần kinh và não bộ con người"],
        ["<strong>Tính chất hình ảnh</strong>", "“Chết cứng”, rập khuôn thụ động", "Sinh động, sáng tạo"],
        ["<strong>Tính chủ thể</strong>", "Không qua “lăng kính chủ quan”", "Chịu ảnh hưởng, phụ thuộc mạnh vào chủ thể (sắc thái, mức độ khác nhau)"]
      ]
    },
    {
      title: "Bảng 4: So sánh 7 phương pháp nghiên cứu tâm lý học quản lý",
      note: "Mục 1.3.2, PDF tr. 13–16.",
      columns: ["Phương pháp", "Cách thu thập thông tin", "Ứng dụng chính trong quản lý", "Lưu ý / Hạn chế nổi bật"],
      rows: [
        ["<strong>Quan sát</strong>", "Dùng giác quan ghi nhận biểu hiện bên ngoài có hệ thống", "Đánh giá cá nhân, tâm lý tập thể, thị trường tiêu dùng", "Điều kiện bình thường, có kế hoạch/thiết bị, khách quan, đa khía cạnh"],
        ["<strong>Thực nghiệm tự nhiên</strong>", "Chủ động tạo tình huống tự nhiên để bộc lộ phẩm chất", "Tìm hiểu tính cách (trung thực/lười), kiểm tra khi đề bạt, cơ cấu quản trị", "Chọn tiêu chuẩn đúng; loại yếu tố khách quan gây nhiễu"],
        ["<strong>Đàm thoại (Phỏng vấn)</strong>", "Đặt câu hỏi trực tiếp trong quá trình giao tiếp", "Tìm hiểu tâm tư, thăm dò ý kiến, tuyển chọn, đề bạt", "3 giai đoạn; 4 loại câu hỏi (<em>chặn đầu</em> chưa có định nghĩa)"],
        ["<strong>Anket (Bản câu hỏi)</strong>", "Phát bản câu hỏi chuẩn cho số lượng lớn đối tượng", "Thăm dò dư luận tập thể, điều tra khách hàng", "3 phần; câu hỏi rõ ràng, không gợi ý tốt/xấu, tế nhị"],
        ["<strong>Test (Trắc nghiệm)</strong>", "Phép thử tâm lý đã chuẩn hóa gồm 4 phần", "Tuyển chọn và đánh giá nhân viên nhanh, lượng hóa", "Khó soạn bộ chuẩn hóa; ít thấy quá trình suy nghĩ"],
        ["<strong>Nghiên cứu tài liệu</strong>", "Đọc hồ sơ, lý lịch, văn bản lưu trữ (gián tiếp)", "Tìm hiểu quá trình công tác cá nhân, tập thể", "Cần trung thực, chính xác và cập nhật liên tục"],
        ["<strong>Nghiên cứu sản phẩm</strong>", "Phân tích sản phẩm do đối tượng tạo ra", "Đoán định tâm lý qua kết quả làm ra", "<em>Giáo trình chỉ nêu 1 câu ngắn, không có lưu ý/ví dụ</em>"]
      ]
    }
  ],

  flashcards: [
    {
      id: "c1-f1",
      front: "Khái niệm tâm lý",
      definition: "Sự phản ánh sự vật, hiện tượng của thế giới khách quan (bản thân, tự nhiên, xã hội) vào bộ não con người, được tích lũy và biểu hiện ra bên ngoài qua lời nói, nét mặt (thái độ) và hành động.",
      example: "Trưởng phòng không thể đọc suy nghĩ nhân viên, nhưng nhận biết sự bất mãn qua việc nhân viên ít phát biểu, nét mặt căng thẳng và giảm năng suất.",
      sourceRef: "Mục 1.1.1.a (PDF tr. 6)"
    },
    {
      id: "c1-f2",
      front: "Bản chất tự nhiên của tâm lý",
      definition: "Tâm lý người là sự phản ánh hiện thực khách quan vào não người thông qua “lăng kính chủ quan” — không do thượng đế sinh ra và không phải do não tiết ra như gan tiết ra mật.",
      example: "Hai nhân viên cùng nghe tin doanh nghiệp sáp nhập: người lạc quan xem đây là cơ hội thăng tiến, người bi quan lo lắng bị cắt giảm nhân sự.",
      sourceRef: "Mục 1.1.1.b (a) (PDF tr. 6–7)"
    },
    {
      id: "c1-f3",
      front: "Tính sinh động và sáng tạo của hình ảnh tâm lý",
      definition: "Hình ảnh tâm lý khác về chất so với hình ảnh cơ – lý – hóa (như ảnh “chết cứng” trong gương) vì nó sinh động, phong phú và có tính sáng tạo.",
      example: "Cùng một bản báo cáo tài chính, giám đốc giỏi không chỉ đọc số liệu khô khan mà còn tưởng tượng ra kịch bản dòng tiền quý tới để ra quyết định.",
      sourceRef: "Mục 1.1.1.b (a) (PDF tr. 7)"
    },
    {
      id: "c1-f4",
      front: "Tính chủ thể của tâm lý người",
      definition: "Cùng một hiện thực khách quan nhưng các chủ thể khác nhau (hoặc cùng một chủ thể ở thời điểm, trạng thái khác nhau) sẽ có hình ảnh tâm lý, mức độ và sắc thái khác nhau.",
      example: "Cùng một lời phê bình của sếp, nhân viên đang mệt mỏi vào cuối ngày dễ phản ứng tự ái hơn so với khi họ đang thoải mái vào buổi sáng.",
      sourceRef: "Mục 1.1.1.b (a) (PDF tr. 7)"
    },
    {
      id: "c1-f5",
      front: "Bản chất xã hội – lịch sử của tâm lý",
      definition: "Tâm lý người có nguồn gốc xã hội mang tính quyết định, là sản phẩm của hoạt động và giao tiếp, lĩnh hội kinh nghiệm văn hóa – xã hội và chịu chế ước của lịch sử cá nhân, cộng đồng.",
      example: "Tư duy làm việc của thế hệ nhân viên Gen Z chịu ảnh hưởng mạnh từ bối cảnh chuyển đổi số và văn hóa giao tiếp cởi mở, khác với thế hệ trước.",
      sourceRef: "Mục 1.1.1.b (b) (PDF tr. 7–8)"
    },
    {
      id: "c1-f6",
      front: "Vai trò của tâm lý & số liệu năng suất",
      definition: "Môi trường tâm lý tốt lành giúp tăng 20–30% năng suất lao động. Ở điều kiện bình thường, con người chỉ dùng 20–30% tiềm năng; hoàn cảnh đột biến mới huy động tới 50–60%.",
      example: "Khi công ty giữ không khí làm việc cởi mở và tin cậy, đội ngũ kinh doanh đạt hiệu suất cao hơn hẳn so với thời điểm căng thẳng vì chỉ trích nội bộ.",
      sourceRef: "Mục 1.1.1.c (PDF tr. 8)"
    },
    {
      id: "c1-f7",
      front: "3 chức năng của tâm lý",
      definition: "(1) Định hướng (động cơ, động lực); (2) Điều khiển (xác định mục tiêu và dẫn dắt hành động); (3) Kiểm tra, điều chỉnh (tự đánh giá kết quả, so sánh yêu cầu để chỉnh hành vi).",
      example: "Nhân viên muốn đạt thưởng quý (định hướng) nên lập kế hoạch gọi khách hàng mỗi ngày (điều khiển) và tự đổi kịch bản tư vấn khi thấy tỷ lệ chốt thấp (điều chỉnh).",
      sourceRef: "Mục 1.1.1.d (PDF tr. 8–9)"
    },
    {
      id: "c1-f8",
      front: "Hiện tượng tâm lý có ý thức",
      definition: "Những hiện tượng tâm lý có sự tham gia điều chỉnh của ý thức, con người nhận biết được sự tồn tại và diễn biến của chúng; chiếm đa số trong đời sống tâm lý người.",
      example: "Kế toán trưởng chủ động tập trung chú ý và tư duy logic để kiểm tra chênh lệch số liệu trước kỳ kiểm toán.",
      sourceRef: "Mục 1.1.1.e (PDF tr. 9)"
    },
    {
      id: "c1-f9",
      front: "Hiện tượng vô thức & tiềm thức",
      definition: "Vô thức là hiện tượng không có ý thức tham gia điều chỉnh (gồm bệnh lý, ức chế thần kinh, bản năng, tiềm thức, “vụt sáng”). Tiềm thức vốn ban đầu có ý thức nhưng lặp lại nhiều lần nên ý thức ẩn đi.",
      example: "Nhân viên lái xe giao hàng đi quen tuyến đường mỗi ngày đến mức thao tác gần như tự động, chỉ tập trung lại khi gặp chướng ngại bất ngờ.",
      sourceRef: "Mục 1.1.1.e (PDF tr. 9)"
    },
    {
      id: "c1-f10",
      front: "Quá trình tâm lý",
      definition: "Hiện tượng tâm lý diễn ra tương đối ngắn, có mở đầu, diễn biến và kết thúc; gồm 3 loại: quá trình nhận thức, quá trình cảm xúc và quá trình hành động ý chí.",
      example: "Trong một cuộc họp chốt hợp đồng, nhân viên trải qua việc lắng nghe – phân tích điều khoản (nhận thức), thấy hào hứng (cảm xúc) và kiên trì đàm phán (ý chí).",
      sourceRef: "Mục 1.1.1.e (PDF tr. 9–10)"
    },
    {
      id: "c1-f11",
      front: "Trạng thái tâm lý",
      definition: "Hiện tượng tâm lý diễn ra tương đối dài, làm nền cho quá trình và thuộc tính tâm lý biểu hiện; thường khó xác định rõ thời điểm bắt đầu và kết thúc.",
      example: "Cả phòng dự án rơi vào trạng thái mệt mỏi và bi quan kéo dài nhiều tuần sau khi liên tiếp bị khách hàng hủy lịch nghiệm thu.",
      sourceRef: "Mục 1.1.1.e (PDF tr. 10)"
    },
    {
      id: "c1-f12",
      front: "Thuộc tính tâm lý",
      definition: "Hiện tượng tâm lý đã trở nên ổn định, bền vững, tạo nét riêng của mỗi người và có thể gắn bó cả đời (VD: xu hướng, năng lực, tính cách, khí chất).",
      example: "Một quản lý có tính cách cẩn trọng và năng lực phân tích tốt sẽ giữ phong cách ra quyết định chắc chắn qua nhiều dự án khác nhau.",
      sourceRef: "Mục 1.1.1.e (PDF tr. 10)"
    },
    {
      id: "c1-f13",
      front: "Sức mạnh to lớn của tâm lý (Thí nghiệm Cô-phen-hap 1902)",
      definition: "Nhà bác học Đan Mạch Cô-phen-hap năm 1902 thí nghiệm trên tử tù, chứng minh con người có thể tự ám thị dẫn đến hậu quả nghiêm trọng chỉ trong thời gian ngắn.",
      example: "Trong doanh nghiệp, tin đồn phá sản chưa kiểm chứng có thể khiến nhân sự hoang mang tự nghỉ việc hàng loạt dù tình hình tài chính vẫn ổn.",
      sourceRef: "Đặc điểm cơ bản (PDF tr. 11)"
    },
    {
      id: "c1-f14",
      front: "Tâm lý cá nhân vs. Tâm lý tập thể (xã hội)",
      definition: "Tâm lý cá nhân nảy sinh trong một con người (nhận thức, cảm xúc, ý chí, ngôn ngữ). Tâm lý tập thể nảy sinh trong quan hệ giữa người với người hoặc một nhóm người (giao tiếp, tâm trạng tập thể).",
      example: "Sự tự ti của một thực tập sinh là tâm lý cá nhân; còn tinh thần hăng hái của cả đội sales cuối tháng là tâm lý tập thể.",
      sourceRef: "Đặc điểm cơ bản (PDF tr. 11)"
    },
    {
      id: "c1-f15",
      front: "Tâm lý học quản lý",
      definition: "Một nhánh của tâm lý học ứng dụng vào quản lý kinh tế; nghiên cứu các quy luật và biểu hiện tâm lý của cá nhân, tập thể, đám đông, xã hội khi tham gia hoạt động kinh tế.",
      example: "Giám đốc nhân sự vận dụng tâm lý học quản lý để bố trí nhân viên đúng sở trường, giải quyết xung đột và gắn kết phòng ban.",
      sourceRef: "Mục 1.2.1.b (PDF tr. 12)"
    },
    {
      id: "c1-f16",
      front: "Đối tượng nghiên cứu của tâm lý học quản lý",
      definition: "Trực tiếp: toàn bộ hiện tượng tâm lý của cá nhân và tập thể người lao động (đối tượng quản lý). Ngoài ra: hoạt động tâm lý của bản thân nhà quản lý (chủ thể quản lý).",
      example: "Khi khảo sát hiệu quả điều hành, công ty vừa nghiên cứu động lực của công nhân vừa đánh giá uy tín và phong cách ra quyết định của quản đốc.",
      sourceRef: "Mục 1.2.2 (PDF tr. 12)"
    },
    {
      id: "c1-f17",
      front: "Nguyên tắc đảm bảo tính khách quan",
      definition: "Nghiên cứu đúng bản chất, không đưa ý chủ quan vào kết quả. Cần loại bỏ yếu tố ngoại lai (sợ hãi, tâm trạng, ảnh hưởng người khác) vì con người có thể che giấu tâm lý và ta chỉ suy luận gián tiếp.",
      example: "Khi lấy ý kiến nhân viên về sếp trực tiếp, bộ phận nhân sự cho khảo sát ẩn danh để tránh tâm lý sợ bị trù dập.",
      sourceRef: "Mục 1.3.1 (PDF tr. 13)"
    },
    {
      id: "c1-f18",
      front: "Nguyên tắc kết hợp nhiều phương pháp",
      definition: "Là nguyên tắc tuyệt đối cần tuân thủ khi nghiên cứu tâm lý người vì mỗi phương pháp đều là gián tiếp, dễ có sai số lớn do suy đoán chủ quan.",
      example: "Khi tuyển trưởng nhóm, doanh nghiệp kết hợp phỏng vấn, bài Test năng lực, kiểm tra hồ sơ và giao tình huống thử thách thực tế.",
      sourceRef: "Mục 1.3.1 (PDF tr. 13)"
    },
    {
      id: "c1-f19",
      front: "Phương pháp quan sát",
      definition: "Dùng các giác quan ghi nhận và đánh giá đặc điểm tâm lý qua biểu hiện bên ngoài một cách có hệ thống, khoa học (áp dụng cho cá nhân, tập thể và thị trường).",
      example: "Nhân viên nghiên cứu thị trường đứng tại siêu thị quan sát hành vi chọn hàng, nét mặt và thói quen mua của khách hàng trong điều kiện bình thường.",
      sourceRef: "Mục 1.3.2 – Quan sát (PDF tr. 13–14)"
    },
    {
      id: "c1-f20",
      front: "Phương pháp thực nghiệm tự nhiên",
      definition: "Chủ động tạo ra tình huống tự nhiên để đối tượng bộc lộ phẩm chất tâm lý (VD: trung thực, siêng năng, năng lực lãnh đạo khi đề bạt).",
      example: "Trước khi bổ nhiệm phó phòng, giám đốc giao nhân viên tạm thời điều phối một dự án gấp để quan sát cách xử lý áp lực và tinh thần trách nhiệm.",
      sourceRef: "Mục 1.3.2 – Thực nghiệm tự nhiên (PDF tr. 14)"
    },
    {
      id: "c1-f21",
      front: "Phương pháp đàm thoại (Phỏng vấn)",
      definition: "Đặt câu hỏi trong quá trình giao tiếp để tìm hiểu tâm lý đối tượng. Gồm 3 giai đoạn (làm quen, thực hiện nội dung, kết thúc) và 4 loại câu hỏi (trực tiếp, tiếp xúc, gián tiếp, chặn đầu).",
      example: "Nhà tuyển dụng mở đầu bằng câu hỏi xã giao (làm quen), sau đó hỏi gián tiếp về cách ứng viên xử lý bất đồng với đồng nghiệp cũ.",
      sourceRef: "Mục 1.3.2 – Đàm thoại (PDF tr. 14–15)"
    },
    {
      id: "c1-f22",
      front: "Phương pháp Anket (Bản câu hỏi)",
      definition: "Dùng bảng câu hỏi xây dựng theo nguyên tắc cho số lượng lớn đối tượng nhằm thăm dò dư luận tập thể hoặc tâm lý khách hàng. Gồm 3 phần: làm quen, nội dung chính (đóng/mở), tâm lý chức năng.",
      example: "Công ty phát phiếu Anket cho toàn bộ 500 nhân viên để khảo sát mức độ hài lòng với chính sách phân phối thu nhập và phân công lao động.",
      sourceRef: "Mục 1.3.2 – Anket (PDF tr. 15)"
    },
    {
      id: "c1-f23",
      front: "Phương pháp trắc nghiệm tâm lý (Test)",
      definition: "Phép thử đo lường tâm lý đã chuẩn hóa trên mẫu tiêu biểu, gồm 4 phần: văn bản Test, hướng dẫn quy trình, hướng dẫn đánh giá, bản chuẩn hóa. Ưu: nhanh, lượng hóa; hạn chế: khó chuẩn hóa, ít thấy quá trình nghĩ.",
      example: "Ngân hàng dùng bài Test IQ và tư duy số đã chuẩn hóa để sàng lọc nhanh hàng trăm ứng viên giao dịch viên trong vòng đầu.",
      sourceRef: "Mục 1.3.2 – Test (PDF tr. 15–16)"
    },
    {
      id: "c1-f24",
      front: "Nghiên cứu tài liệu & Nghiên cứu sản phẩm",
      definition: "Nghiên cứu tài liệu là tìm hiểu gián tiếp qua hồ sơ, lý lịch, lưu trữ (cần trung thực và cập nhật liên tục). Nghiên cứu sản phẩm là thông qua sản phẩm đối tượng làm ra để đoán định tâm lý của họ.",
      example: "Trưởng phòng thiết kế vừa xem hồ sơ đánh giá nhân sự định kỳ (tài liệu) vừa nhận xét tính tỉ mỉ của nhân viên qua bản vẽ đã nộp (sản phẩm).",
      sourceRef: "Mục 1.3.2 – Tài liệu & Sản phẩm (PDF tr. 16)"
    }
  ],

  // Phân bố đáp án đúng: A(0)=11, B(1)=11, C(2)=10, D(3)=10 (tổng 42 câu)
  questions: [
    // Câu 1–2: 1.1.1.a Khái niệm tâm lý
    {
      id: "c1-q1",
      question: "Theo giáo trình, tâm lý con người được nhận biết ra bên ngoài thông qua những biểu hiện nào?",
      options: [
        "Lời nói, nét mặt (thái độ) và hành động của con người",
        "Kích thước hộp sọ, trọng lượng và cấu tạo của bộ não",
        "Các chỉ số xét nghiệm sinh hóa định kỳ trong cơ thể",
        "Trình độ học vấn và bằng cấp chuyên môn được cấp phát"
      ],
      answer: 0,
      explanation: "Tâm lý không thể biết trước khi được thể hiện ra bên ngoài thành lời nói, nét mặt (thái độ) và hành động.",
      sourceRef: "Mục 1.1.1.a – Khái niệm tâm lý (PDF tr. 6)"
    },
    {
      id: "c1-q2",
      question: "Một quản lý mới nhận xét rằng “nhìn qua bảng lương là biết ngay nhân viên đang nghĩ gì”. Nhận xét này chưa đúng với khái niệm tâm lý vì lý do nào?",
      options: [
        "Tâm lý chỉ tồn tại ở khách hàng, không tồn tại ở nhân viên",
        "Tâm lý phải suy qua lời nói, thái độ và hành động thực tế",
        "Tâm lý hoàn toàn do di truyền quyết định ngay từ lúc sinh",
        "Tâm lý chỉ xuất hiện khi nhân viên gặp sự cố bất ngờ"
      ],
      answer: 1,
      explanation: "Theo giáo trình, không ai biết được tâm lý người khác nếu nó chưa biểu hiện ra bên ngoài qua lời nói, nét mặt (thái độ) và hành động.",
      sourceRef: "Mục 1.1.1.a – Khái niệm tâm lý (PDF tr. 6)"
    },
    // Câu 3–5: 1.1.1.b (a) Bản chất tự nhiên
    {
      id: "c1-q3",
      question: "Chủ nghĩa duy vật biện chứng bác bỏ quan điểm nào về bản chất tự nhiên của tâm lý người?",
      options: [
        "Tâm lý là sự phản ánh hiện thực khách quan vào não người",
        "Phản ánh tâm lý diễn ra thông qua hệ thần kinh và não bộ",
        "Tâm lý do não tiết ra một cách cơ học như gan tiết ra mật",
        "Tâm lý được hình thành qua lăng kính chủ quan của mỗi người"
      ],
      answer: 2,
      explanation: "Giáo trình khẳng định tâm lý không do thượng đế sinh ra và cũng không do não tiết ra như gan tiết ra mật.",
      sourceRef: "Mục 1.1.1.b (a) – Bản chất tự nhiên (PDF tr. 6)"
    },
    {
      id: "c1-q4",
      question: "Điểm khác biệt về chất giữa “hình ảnh tâm lý” về một cuốn sách trong đầu người biết chữ với hình ảnh cuốn sách trong gương là gì?",
      options: [
        "Hình ảnh trong gương sắc nét và có độ phân giải cao hơn",
        "Hình ảnh tâm lý tồn tại vĩnh viễn và không bao giờ phai mờ",
        "Hình ảnh trong gương chịu sự tác động của cảm xúc cá nhân",
        "Hình ảnh tâm lý mang tính sinh động, sáng tạo và chủ thể"
      ],
      answer: 3,
      explanation: "Hình ảnh vật lý trong gương là hình ảnh “chết cứng”, còn hình ảnh tâm lý mang tính sinh động, sáng tạo và tính chủ thể.",
      sourceRef: "Mục 1.1.1.b (a) – Bản chất tự nhiên (PDF tr. 7)"
    },
    {
      id: "c1-q5",
      question: "Một nhân viên nghe cùng một lời nhận xét của sếp nhưng buổi sáng thấy bình thường, còn cuối ngày khi đang mệt lại thấy tự ái. Điều này minh họa đặc điểm nào?",
      options: [
        "Tính chủ thể thay đổi theo thời điểm và trạng thái cơ thể",
        "Bản chất cơ học của phản ánh vật lý trong tự nhiên",
        "Hiện tượng tâm lý không có ý thức mang tính bệnh lý",
        "Tính bất biến của các thuộc tính tâm lý qua thời gian"
      ],
      answer: 0,
      explanation: "Cùng một hiện thực khách quan tác động vào một chủ thể duy nhất nhưng ở thời điểm, trạng thái khác nhau sẽ tạo sắc thái tâm lý khác nhau.",
      sourceRef: "Mục 1.1.1.b (a) – Bản chất tự nhiên (PDF tr. 7)"
    },
    // Câu 6–8: 1.1.1.b (b) Bản chất xã hội – lịch sử
    {
      id: "c1-q6",
      question: "Trong hai nguồn gốc tự nhiên và xã hội của tâm lý người, yếu tố nào giữ vai trò quyết định bản chất tâm lý người?",
      options: [
        "Nguồn gốc tự nhiên vì quyết định cấu tạo cơ thể và não bộ",
        "Nguồn gốc xã hội qua các mối quan hệ người với người",
        "Nguồn gốc sinh học vì giống hệt các loài động vật cao cấp",
        "Nguồn gốc địa lý vì quyết định hoàn toàn điều kiện khí hậu"
      ],
      answer: 1,
      explanation: "Giáo trình nêu rõ: trong thế giới khách quan, nguồn gốc xã hội là cái quyết định bản chất tâm lý người.",
      sourceRef: "Mục 1.1.1.b (b) – Bản chất xã hội (PDF tr. 7)"
    },
    {
      id: "c1-q7",
      question: "Trong quá trình cá nhân lĩnh hội kinh nghiệm xã hội và nền văn hóa, yếu tố nào giữ vai trò chủ đạo theo giáo trình?",
      options: [
        "Cấu trúc bẩm sinh của hệ thần kinh và các giác quan",
        "Hoạt động nghỉ ngơi, giải trí thuần túy của cá nhân",
        "Giáo dục giữ vai trò chủ đạo trong quá trình lĩnh hội",
        "Điều kiện thời tiết nơi cá nhân sinh sống và làm việc"
      ],
      answer: 2,
      explanation: "Giáo trình ghi rõ: giáo dục giữ vai trò chủ đạo, còn hoạt động và mối quan hệ giao tiếp của con người trong xã hội có tính quyết định.",
      sourceRef: "Mục 1.1.1.b (b) – Bản chất xã hội (PDF tr. 8)"
    },
    {
      id: "c1-q8",
      question: "Nếu một doanh nghiệp muốn hình thành tinh thần hợp tác cho nhân viên mới dựa trên nguyên tắc “tâm lý là sản phẩm của hoạt động và giao tiếp”, cách làm phù hợp nhất là gì?",
      options: [
        "Chỉ phát tài liệu nội quy để nhân viên tự đọc tại bàn riêng",
        "Tách riêng từng nhân viên để tránh ảnh hưởng tâm lý lẫn nhau",
        "Giảm tối đa các cuộc họp và hoạt động trao đổi nhóm",
        "Đưa nhân viên tham gia trực tiếp dự án và giao tiếp nhóm"
      ],
      answer: 3,
      explanation: "Vì tâm lý là sản phẩm của hoạt động và giao tiếp, nên cần đưa con người tham gia vào hoạt động, giao tiếp để hình thành các nét tâm lý.",
      sourceRef: "Mục 1.1.1.b (b) – Bản chất xã hội (PDF tr. 8)"
    },
    // Câu 9–10: 1.1.1.c Vai trò tâm lý
    {
      id: "c1-q9",
      question: "Theo số liệu nêu trong giáo trình, làm việc trong môi trường tâm lý tốt lành giúp năng suất lao động tăng khoảng bao nhiêu so với môi trường nặng nề, ức chế?",
      options: [
        "Tăng khoảng 20–30% năng suất lao động",
        "Tăng khoảng 5–10% năng suất lao động",
        "Tăng khoảng 50–60% năng suất lao động",
        "Tăng khoảng 80–90% năng suất lao động"
      ],
      answer: 0,
      explanation: "Giáo trình nêu ví dụ: trong môi trường tâm lý tốt lành (vui vẻ, phấn khởi), năng suất lao động tăng từ 20–30%.",
      sourceRef: "Mục 1.1.1.c – Vai trò của tâm lý (PDF tr. 8)"
    },
    {
      id: "c1-q10",
      question: "Con người trong điều kiện bình thường và trong hoàn cảnh đột biến lần lượt sử dụng khoảng bao nhiêu tiềm năng (sức cơ bắp và trí tuệ) của mình?",
      options: [
        "Bình thường 10–15%; đột biến 30–40% tiềm năng",
        "Bình thường 20–30%; đột biến 50–60% tiềm năng",
        "Bình thường 40–50%; đột biến 70–80% tiềm năng",
        "Bình thường 50–60%; đột biến 90–100% tiềm năng"
      ],
      answer: 1,
      explanation: "Theo giáo trình: bình thường chỉ dùng 20–30% tiềm năng; gặp hoàn cảnh đột biến mới huy động tới 50–60%.",
      sourceRef: "Mục 1.1.1.c – Vai trò của tâm lý (PDF tr. 8)"
    },
    // Câu 11–12: 1.1.1.d Chức năng tâm lý
    {
      id: "c1-q11",
      question: "Chức năng nào của tâm lý thể hiện ở việc tạo ra động cơ, động lực thúc đẩy con người hành động?",
      options: [
        "Chức năng kiểm tra và điều chỉnh hành vi cá nhân",
        "Chức năng điều khiển các thao tác kỹ thuật cụ thể",
        "Chức năng định hướng tâm lý đối với hoạt động",
        "Chức năng dự đoán xu hướng thị trường tiêu dùng"
      ],
      answer: 2,
      explanation: "Chức năng định hướng tâm lý thể hiện ở động cơ, động lực thúc đẩy khiến con người hành động.",
      sourceRef: "Mục 1.1.1.d – Chức năng của tâm lý (PDF tr. 8)"
    },
    {
      id: "c1-q12",
      question: "Sau khi chốt được 3 hợp đồng thấp hơn chỉ tiêu đề ra, nhân viên kinh doanh tự đánh giá lại cách tư vấn và thay đổi kịch bản gọi khách. Đây là biểu hiện của chức năng nào?",
      options: [
        "Chức năng định hướng tâm lý ban đầu",
        "Chức năng ghi nhớ hình ảnh máy móc",
        "Chức năng ám thị trong trạng thái vô thức",
        "Chức năng kiểm tra và điều chỉnh hành vi"
      ],
      answer: 3,
      explanation: "Tự đánh giá kết quả hoạt động, so sánh với yêu cầu đặt ra để điều chỉnh hành vi là chức năng kiểm tra, điều chỉnh.",
      sourceRef: "Mục 1.1.1.d – Chức năng của tâm lý (PDF tr. 9)"
    },
    // Câu 13–14: 1.1.1.e Phân loại theo ý thức
    {
      id: "c1-q13",
      question: "Đâu là đặc điểm của “tiềm thức” được giáo trình xếp vào nhóm nguyên nhân gây ra hiện tượng tâm lý không có ý thức?",
      options: [
        "Vốn có ý thức nhưng lặp lại nhiều lần nên ý thức ẩn đi",
        "Do rối loạn bệnh lý thần kinh như ảo giác, hoang tưởng",
        "Chỉ xuất hiện khi con người bị thôi miên hoặc mộng du",
        "Hoàn toàn không bao giờ quay lại chịu kiểm soát ý thức"
      ],
      answer: 0,
      explanation: "Tiềm thức là hiện tượng vốn ban đầu có ý thức, do lặp lại nhiều lần nên ý thức ẩn đi và chỉ quay lại kiểm soát khi cần thiết.",
      sourceRef: "Mục 1.1.1.e – Phân loại theo ý thức (PDF tr. 9)"
    },
    {
      id: "c1-q14",
      question: "Phát biểu nào sau đây đúng về mối quan hệ giữa hiện tượng tâm lý có ý thức và không có ý thức ở con người?",
      options: [
        "Hiện tượng vô thức luôn chiếm tỷ lệ lớn hơn ý thức",
        "Đa số hiện tượng tâm lý ở người là có ý thức tham gia",
        "Ý thức chỉ có tác dụng khi ngủ và không tạo ra ý chí",
        "Con người không thể tự cải tạo bản thân nhờ ý thức"
      ],
      answer: 1,
      explanation: "Giáo trình khẳng định đa số các hiện tượng tâm lý ở người là những hiện tượng tâm lý có ý thức.",
      sourceRef: "Mục 1.1.1.e – Phân loại theo ý thức (PDF tr. 9)"
    },
    // Câu 15–18: 1.1.1.e Phân loại theo thời gian tồn tại & độ ổn định
    {
      id: "c1-q15",
      question: "Quá trình tâm lý gồm 3 loại quá trình nào sau đây?",
      options: [
        "Quá trình làm quen, thực hiện nội dung và kết thúc",
        "Quá trình xu hướng, năng lực và tính cách cá nhân",
        "Quá trình nhận thức, cảm xúc và hành động ý chí",
        "Quá trình định hướng, điều khiển và kiểm tra lại"
      ],
      answer: 2,
      explanation: "Ba loại quá trình tâm lý là: nhận thức (cảm tính & lý tính), cảm xúc và hành động ý chí.",
      sourceRef: "Mục 1.1.1.e – Phân loại theo thời gian (PDF tr. 9–10)"
    },
    {
      id: "c1-q16",
      question: "Nhóm hiện tượng tâm lý nào diễn ra trong thời gian tương đối dài, đóng vai trò làm nền và thường không rõ thời điểm bắt đầu hay kết thúc?",
      options: [
        "Các quá trình nhận thức cảm tính và lý tính",
        "Các thuộc tính tâm lý bền vững suốt cuộc đời",
        "Các phản xạ cơ học không có não bộ tham gia",
        "Các trạng thái tâm lý như mệt mỏi hay phấn khởi"
      ],
      answer: 3,
      explanation: "Trạng thái tâm lý (tập trung, lơ đãng, mệt mỏi, hồ hởi, bi quan...) diễn ra tương đối dài, làm nền và khó rõ lúc bắt đầu/kết thúc.",
      sourceRef: "Mục 1.1.1.e – Phân loại theo thời gian (PDF tr. 10)"
    },
    {
      id: "c1-q17",
      question: "Tập hợp nào sau đây gồm toàn bộ các “thuộc tính tâm lý” cá nhân?",
      options: [
        "Xu hướng, năng lực, tính cách và khí chất cá nhân",
        "Cảm giác, tri giác, tư duy và trí tưởng tượng",
        "Lơ đãng, mệt mỏi, hồ hởi và bi quan kéo dài",
        "Vui buồn nhất thời, chú ý và hành động ý chí"
      ],
      answer: 0,
      explanation: "Giáo trình lấy ví dụ các thuộc tính tâm lý gồm: xu hướng, năng lực, tính cách, khí chất.",
      sourceRef: "Mục 1.1.1.e – Phân loại theo thời gian (PDF tr. 10)"
    },
    {
      id: "c1-q18",
      question: "Theo sơ đồ và phân tích ở PDF trang 10, phát biểu nào đúng về mối quan hệ giữa quá trình, trạng thái và thuộc tính tâm lý?",
      options: [
        "Ba loại hoàn toàn tách rời và độc lập với nhau",
        "Luôn ảnh hưởng, tác động và chi phối lẫn nhau",
        "Thuộc tính tâm lý không bao giờ thay đổi khi lớn tuổi",
        "Trạng thái tâm lý chỉ do thuộc tính tạo ra một chiều"
      ],
      answer: 1,
      explanation: "Các quá trình, trạng thái và thuộc tính tâm lý không tách rời mà luôn ảnh hưởng và chi phối lẫn nhau; thuộc tính vẫn có thể đổi theo hoàn cảnh, tuổi tác.",
      sourceRef: "Mục 1.1.1.e – Sơ đồ (PDF tr. 10)"
    },
    // Câu 19–21: Đặc điểm cơ bản & 2 dạng hiện tượng (Mục lục 1.1.2)
    {
      id: "c1-q19",
      question: "Thí nghiệm năm 1902 của nhà bác học Đan Mạch Cô-phen-hap trên một tử tù được giáo trình dẫn ra nhằm minh họa đặc điểm nào của tâm lý người?",
      options: [
        "Tâm lý là hiện tượng gần gũi và quen thuộc hằng ngày",
        "Tâm lý là kết quả duy nhất của quá trình xã hội hóa",
        "Tâm lý có sức mạnh to lớn thông qua việc tự ám thị",
        "Tâm lý dễ dàng đo đếm trực tiếp bằng dụng cụ cơ học"
      ],
      answer: 2,
      explanation: "Thí nghiệm này chứng minh con người có thể tự ám thị mình, cho thấy tâm lý có sức mạnh to lớn.",
      sourceRef: "Đặc điểm cơ bản – Mục lục 1.1.2 (PDF tr. 11)"
    },
    {
      id: "c1-q20",
      question: "Vì sao giáo trình nói tâm lý người “không thể cân, đong, đo, đếm trực tiếp”?",
      options: [
        "Vì não bộ các nhà bác học luôn lớn hơn người thường",
        "Vì khoa học chưa từng quan tâm nghiên cứu tâm lý người",
        "Vì tâm lý chỉ xuất hiện ở những trường hợp bất thường",
        "Vì tâm lý là hiện tượng tinh thần, chỉ đoán qua biểu hiện"
      ],
      answer: 3,
      explanation: "Tâm lý là đời sống nội tâm; chưa thấy sự khác biệt vật lý ở não nhà bác học và ta chỉ đoán định qua biểu hiện bên ngoài.",
      sourceRef: "Đặc điểm cơ bản – Mục lục 1.1.2 (PDF tr. 10)"
    },
    {
      id: "c1-q21",
      question: "Hiện tượng nào dưới đây thuộc về “tâm lý tập thể (tâm lý xã hội)” chứ không phải tâm lý cá nhân đơn thuần?",
      options: [
        "Tâm trạng phấn khởi lan tỏa chung của cả phòng kinh doanh",
        "Trí tưởng tượng phong phú riêng của một nhân viên thiết kế",
        "Quá trình tư duy giải bài toán logic của một kỹ sư phần mềm",
        "Cảm giác lạnh tay khi nhân viên làm việc dưới máy điều hòa"
      ],
      answer: 0,
      explanation: "Tâm lý tập thể/xã hội nảy sinh trong quan hệ giữa người với người hoặc một nhóm người (giao tiếp, tâm trạng tập thể).",
      sourceRef: "Hai dạng hiện tượng – Mục lục 1.1.2 (PDF tr. 11)"
    },
    // Câu 22–25: 1.2.1 & 1.2.2 Tâm lý học quản lý & Đối tượng nghiên cứu
    {
      id: "c1-q22",
      question: "Tâm lý học nói chung nghiên cứu các hiện tượng tâm lý nhằm mục đích gì?",
      options: [
        "Chỉ nhằm thống kê số lượng lao động trong doanh nghiệp",
        "Mô tả, dự đoán và lý giải hành vi thể chất lẫn tinh thần",
        "Thay thế hoàn toàn kiến thức kinh tế, tài chính, kỹ thuật",
        "Chẩn đoán các bệnh lý nội khoa không liên quan tinh thần"
      ],
      answer: 1,
      explanation: "Mục 1.2.1.a định nghĩa: tâm lý học nhằm mô tả, dự đoán, lý giải các hành vi cả về thể chất lẫn tinh thần của con người.",
      sourceRef: "Mục 1.2.1.a – Khái niệm tâm lý học (PDF tr. 11)"
    },
    {
      id: "c1-q23",
      question: "Phát biểu nào định nghĩa đúng nhất về “tâm lý học quản lý”?",
      options: [
        "Khoa học nghiên cứu riêng quy trình sản xuất công nghiệp",
        "Bộ môn chuyên lập kế hoạch ngân sách cho doanh nghiệp",
        "Nhánh tâm lý học ứng dụng vào hoạt động quản lý kinh tế",
        "Nghệ thuật giao tiếp cá nhân tách rời tổ chức kinh tế"
      ],
      answer: 2,
      explanation: "Tâm lý học quản lý là một nhánh của tâm lý học nói chung, nghiên cứu việc ứng dụng tâm lý vào công tác quản lý kinh tế.",
      sourceRef: "Mục 1.2.1.b – Tâm lý học quản lý (PDF tr. 12)"
    },
    {
      id: "c1-q24",
      question: "Đối tượng nghiên cứu trực tiếp của tâm lý học quản lý là gì?",
      options: [
        "Các quy luật biến động cung cầu trên thị trường tài chính",
        "Cơ chế vận hành máy móc trong dây chuyền sản xuất lớn",
        "Chỉ riêng đặc điểm nhân cách và uy tín của người giám đốc",
        "Hiện tượng tâm lý cá nhân và tập thể người lao động"
      ],
      answer: 3,
      explanation: "Đối tượng trực tiếp là toàn bộ hiện tượng tâm lý cá nhân và tập thể người lao động (đối tượng quản lý); ngoài ra còn nghiên cứu tâm lý nhà quản lý.",
      sourceRef: "Mục 1.2.2 – Đối tượng nghiên cứu (PDF tr. 12)"
    },
    {
      id: "c1-q25",
      question: "Ngoài đối tượng quản lý, tâm lý học quản lý còn nghiên cứu nhóm vấn đề nào thuộc về “chủ thể quản lý”?",
      options: [
        "Nhân cách, phong cách, đạo đức, uy tín và việc ra quyết định",
        "Cấu trúc lương cơ bản và chính sách bảo hiểm bắt buộc",
        "Công thức tính giá thành và định mức tiêu hao vật tư",
        "Quy trình bảo trì hệ thống điện nước trong nhà xưởng"
      ],
      answer: 0,
      explanation: "Chủ thể quản lý (nhà quản lý) được nghiên cứu qua đặc điểm nhân cách, phong cách, đạo đức, uy tín và tâm lý ra quyết định.",
      sourceRef: "Mục 1.2.2 – Đối tượng nghiên cứu (PDF tr. 12)"
    },
    // Câu 26–28: 1.3.1 Nguyên tắc nghiên cứu
    {
      id: "c1-q26",
      question: "Vì sao việc đảm bảo tính khách quan khi nghiên cứu tâm lý người lại rất khó khăn?",
      options: [
        "Vì người nghiên cứu không được phép sử dụng bảng hỏi",
        "Vì con người có thể che giấu và chỉ suy luận gián tiếp",
        "Vì tâm lý người hoàn toàn không biểu hiện ra bên ngoài",
        "Vì mỗi doanh nghiệp chỉ có một phương pháp nghiên cứu"
      ],
      answer: 1,
      explanation: "Có 2 lý do: đối tượng có thể che giấu tâm lý khi biết bị nghiên cứu, và ta chỉ đoán định gián tiếp qua biểu hiện bên ngoài.",
      sourceRef: "Mục 1.3.1 – Nguyên tắc khách quan (PDF tr. 13)"
    },
    {
      id: "c1-q27",
      question: "Nguyên tắc nào được giáo trình nhấn mạnh là “nguyên tắc tuyệt đối cần tuân thủ” khi nghiên cứu tâm lý người?",
      options: [
        "Chỉ dùng duy nhất phương pháp Test tâm lý chuẩn hóa",
        "Chỉ tiến hành quan sát kín không lập kế hoạch trước",
        "Phải kết hợp nhiều phương pháp nghiên cứu với nhau",
        "Chỉ dựa vào lời khai trực tiếp của nhân viên cấp dưới"
      ],
      answer: 2,
      explanation: "Vì mỗi phương pháp đều gián tiếp và dễ có sai số lớn, nên phải kết hợp nhiều phương pháp là nguyên tắc tuyệt đối.",
      sourceRef: "Mục 1.3.1 – Kết hợp nhiều phương pháp (PDF tr. 13)"
    },
    {
      id: "c1-q28",
      question: "Khi đánh giá tâm lý một trưởng phòng, nhà nghiên cứu phải xem xét cả vai trò ở công ty lẫn quan hệ với đồng nghiệp trong bối cảnh môi trường thay đổi. Cách làm này thể hiện những nguyên tắc nào?",
      options: [
        "Nguyên tắc ngẫu nhiên và nguyên tắc giản lược dữ liệu",
        "Nguyên tắc chủ quan và nguyên tắc tách rời hoàn cảnh",
        "Nguyên tắc duy nhất Test và nguyên tắc rút gọn thời gian",
        "Nguyên tắc toàn diện, hệ thống, biện chứng và lịch sử"
      ],
      answer: 3,
      explanation: "Xem xét nhiều mặt/vai trò là toàn diện và hệ thống; đặt trong quan hệ qua lại với môi trường là biện chứng và lịch sử.",
      sourceRef: "Mục 1.3.1 – Các nguyên tắc (PDF tr. 13)"
    },
    // Câu 29–30: 1.3.2 Quan sát
    {
      id: "c1-q29",
      question: "Khi vận dụng phương pháp quan sát để tìm hiểu tâm lý cá nhân trong lúc tiếp xúc, giáo trình liệt kê cần lưu ý nhóm dấu hiệu nào?",
      options: [
        "Nhân trắc, ăn mặc/trang điểm, ngôn ngữ giao tiếp và biểu cảm",
        "Điểm trung bình đại học, bảng lương cũ và số năm công tác",
        "Kết quả bài Test IQ, giấy khám sức khỏe và lý lịch trích ngang",
        "Số lượng khách hàng quen, doanh số tháng và thưởng cuối năm"
      ],
      answer: 0,
      explanation: "4 dấu hiệu nêu trong mục Quan sát cá nhân: đặc điểm nhân trắc ổn định, bộ mặt tâm lý bên ngoài (ăn mặc/trang điểm), ngôn ngữ giao tiếp, ngôn ngữ biểu cảm.",
      sourceRef: "Mục 1.3.2 – Phương pháp quan sát (PDF tr. 13)"
    },
    {
      id: "c1-q30",
      question: "Một công ty bán lẻ muốn nắm bắt thị hiếu và thói quen mua hàng của khách tại siêu thị bằng phương pháp quan sát. Lưu ý nào là đúng?",
      options: [
        "Nên thông báo trước để khách cố tình diễn theo kịch bản",
        "Cần quan sát trong điều kiện bình thường, có kế hoạch cụ thể",
        "Chỉ cần quan sát một lần duy nhất vào ngày khai trương",
        "Có thể bỏ qua tính khách quan nếu nhân viên thấy quen thuộc"
      ],
      answer: 1,
      explanation: "Quan sát phải tiến hành trong điều kiện bình thường, có kế hoạch chi tiết/thiết bị, khách quan và từ nhiều khía cạnh.",
      sourceRef: "Mục 1.3.2 – Phương pháp quan sát (PDF tr. 14)"
    },
    // Câu 31–32: 1.3.2 Thực nghiệm tự nhiên
    {
      id: "c1-q31",
      question: "Bản chất của phương pháp “thực nghiệm tự nhiên (thử bằng tình huống)” là gì?",
      options: [
        "Dùng các phiếu khảo sát hàng loạt cho khách hàng điền",
        "Phân tích lại toàn bộ hồ sơ nhân sự lưu trong kho cũ",
        "Chủ động tạo tình huống tự nhiên để bộc lộ phẩm chất",
        "Ghi chép lại hành vi mà tuyệt đối không tác động gì"
      ],
      answer: 2,
      explanation: "Người nghiên cứu chủ động tạo ra các tình huống tự nhiên để đối tượng bộc lộ những phẩm chất tâm lý cần nghiên cứu.",
      sourceRef: "Mục 1.3.2 – Thực nghiệm tự nhiên (PDF tr. 14)"
    },
    {
      id: "c1-q32",
      question: "Trước khi đề bạt một nhân viên lên làm phó phòng, giám đốc giao cho họ xử lý một tình huống thực tế của đơn vị để kiểm tra năng lực và đạo đức. Lưu ý nào cần đảm bảo?",
      options: [
        "Không cần chọn tiêu chuẩn đánh giá trước khi thực hiện",
        "Giữ nguyên các yếu tố nhiễu để kết quả thêm bất ngờ",
        "Thay thế hoàn toàn bằng việc xem lại ảnh thẻ của nhân viên",
        "Chọn tiêu chuẩn đúng và loại bỏ yếu tố khách quan ảnh hưởng"
      ],
      answer: 3,
      explanation: "Hai lưu ý của thực nghiệm tự nhiên: chọn tiêu chuẩn thực nghiệm đúng đắn và loại bỏ các yếu tố khách quan ảnh hưởng đến kết quả.",
      sourceRef: "Mục 1.3.2 – Thực nghiệm tự nhiên (PDF tr. 14)"
    },
    // Câu 33–34: 1.3.2 Đàm thoại (Phỏng vấn)
    {
      id: "c1-q33",
      question: "Ba giai đoạn thường tiến hành trong phương pháp đàm thoại (phỏng vấn) lần lượt là gì?",
      options: [
        "Làm quen → Thực hiện nội dung đàm thoại → Kết thúc",
        "Phát phiếu Anket → Chấm điểm Test → Công bố kết quả",
        "Đọc hồ sơ lưu trữ → Chấm sản phẩm → Lưu kho dữ liệu",
        "Chuẩn hóa đề bài → Phát vấn nhóm → Ra quyết định ngay"
      ],
      answer: 0,
      explanation: "Phỏng vấn thường gồm 3 giai đoạn: làm quen, thực hiện nội dung đàm thoại và kết thúc.",
      sourceRef: "Mục 1.3.2 – Đàm thoại / Phỏng vấn (PDF tr. 14)"
    },
    {
      id: "c1-q34",
      question: "Khi không tiện hỏi thẳng ứng viên về một vấn đề nhạy cảm (B), nhà tuyển dụng hỏi sang vấn đề liên quan (A) để suy ra B. Đây là loại câu hỏi phỏng vấn nào?",
      options: [
        "Câu hỏi trực tiếp đánh thẳng vào vấn đề",
        "Câu hỏi gián tiếp hỏi A để suy ra B",
        "Câu hỏi tiếp xúc nhằm tạo sự thân thiện",
        "Câu hỏi mở nằm ở phần kết thúc Anket"
      ],
      answer: 1,
      explanation: "Câu hỏi gián tiếp là hỏi A để suy ra B khi không tiện hỏi trực tiếp B (còn câu hỏi chặn đầu chỉ được nêu tên, chưa có định nghĩa trong giáo trình).",
      sourceRef: "Mục 1.3.2 – Đàm thoại / Phỏng vấn (PDF tr. 15)"
    },
    // Câu 35–36: 1.3.2 Anket (Bản câu hỏi)
    {
      id: "c1-q35",
      question: "Kết cấu chuẩn của một bản câu hỏi Anket theo giáo trình gồm 3 phần nào?",
      options: [
        "Văn bản Test, hướng dẫn chấm điểm và bản chuẩn hóa",
        "Giới thiệu sản phẩm, bảng giá và thông tin bảo hành",
        "Tiếp xúc làm quen, nội dung chính và tâm lý chức năng",
        "Hồ sơ lý lịch, biên bản quan sát và lời kết thúc chung"
      ],
      answer: 2,
      explanation: "Bản Anket gồm: (1) tiếp xúc làm quen & hướng dẫn, (2) nội dung chính (câu hỏi đóng/mở), (3) câu hỏi tâm lý chức năng giảm căng thẳng, cảm ơn.",
      sourceRef: "Mục 1.3.2 – Phương pháp Anket (PDF tr. 15)"
    },
    {
      id: "c1-q36",
      question: "Câu hỏi nào sau đây VI PHẠM lưu ý khi thiết kế bản Anket trong doanh nghiệp?",
      options: [
        "Câu hỏi ngắn gọn, rõ ràng, phù hợp trình độ nhân viên",
        "Câu hỏi trình bày tế nhị khi chạm tới quyền lợi, uy tín",
        "Sử dụng kết hợp hợp lý dạng câu hỏi đóng và câu hỏi mở",
        "Câu hỏi gợi ý sẵn đáp án nào là tốt, đáp án nào là xấu"
      ],
      answer: 3,
      explanation: "Giáo trình lưu ý: câu hỏi Anket không nên hàm chứa gợi ý cách trả lời thế này là tốt, thế kia là xấu.",
      sourceRef: "Mục 1.3.2 – Phương pháp Anket (PDF tr. 15)"
    },
    // Câu 37–39: 1.3.2 Trắc nghiệm tâm lý (Test)
    {
      id: "c1-q37",
      question: "Mỗi bộ trắc nghiệm tâm lý (Test) chuẩn hóa gồm đủ 4 phần nào sau đây?",
      options: [
        "Văn bản Test, hướng dẫn quy trình, đánh giá và bản chuẩn hóa",
        "Câu hỏi mở, câu hỏi đóng, phần cảm ơn và lời hẹn gặp lại",
        "Hồ sơ nhân sự, bằng cấp, bảng lương và nhận xét trưởng phòng",
        "Giai đoạn làm quen, nội dung chính, kết thúc và tổng hợp"
      ],
      answer: 0,
      explanation: "Bộ Test gồm 4 phần: văn bản Test, hướng dẫn quy trình tiến hành, hướng dẫn đánh giá, bản chuẩn hóa.",
      sourceRef: "Mục 1.3.2 – Trắc nghiệm tâm lý (PDF tr. 15)"
    },
    {
      id: "c1-q38",
      question: "Đâu là hạn chế nổi bật của phương pháp trắc nghiệm tâm lý (Test) so với phỏng vấn sâu?",
      options: [
        "Không thể tiến hành nhanh chóng trên nhóm đông ứng viên",
        "Khó chuẩn hóa và ít bộc lộ quá trình suy nghĩ đối tượng",
        "Hoàn toàn không có khả năng lượng hóa chỉ tiêu tâm lý",
        "Không bao giờ áp dụng được cho tuyển chọn nhân viên"
      ],
      answer: 1,
      explanation: "Hạn chế của Test: khó soạn thảo bộ chuẩn hóa và chủ yếu cho biết kết quả, ít bộc lộ quá trình suy nghĩ.",
      sourceRef: "Mục 1.3.2 – Trắc nghiệm tâm lý (PDF tr. 16)"
    },
    {
      id: "c1-q39",
      question: "Ưu điểm giúp doanh nghiệp thường dùng bài Test ở vòng sàng lọc đầu khi tuyển dụng số lượng lớn là gì?",
      options: [
        "Cho thấy toàn bộ đời sống riêng tư và lịch sử gia đình",
        "Dễ dàng tự soạn ngẫu nhiên mà không cần bản chuẩn hóa",
        "Nhanh chóng, đơn giản và lượng hóa chỉ tiêu tâm lý",
        "Loại bỏ hoàn toàn sai số chủ quan của mọi cuộc phỏng vấn"
      ],
      answer: 2,
      explanation: "Test có 3 ưu điểm: làm hiện tượng tâm lý trực tiếp bộc lộ qua giải Test, tiến hành nhanh chóng/đơn giản và lượng hóa được chỉ tiêu tâm lý.",
      sourceRef: "Mục 1.3.2 – Trắc nghiệm tâm lý (PDF tr. 15–16)"
    },
    // Câu 40–41: 1.3.2 Nghiên cứu tài liệu
    {
      id: "c1-q40",
      question: "Phương pháp nghiên cứu tài liệu liên quan đến đối tượng có bản chất là gì?",
      options: [
        "Tạo tình huống thực tế để nhân viên bộc lộ tính trung thực",
        "Dùng các giác quan quan sát khách hàng trực tiếp tại quầy",
        "Cho ứng viên làm bài đo lường đã chuẩn hóa để lấy điểm số",
        "Nghiên cứu gián tiếp qua hồ sơ, lý lịch và tài liệu lưu trữ"
      ],
      answer: 3,
      explanation: "Đây là phương pháp nghiên cứu tâm lý gián tiếp thông qua hồ sơ, lý lịch, các tài liệu lưu trữ khác của cá nhân, tập thể.",
      sourceRef: "Mục 1.3.2 – Nghiên cứu tài liệu (PDF tr. 16)"
    },
    {
      id: "c1-q41",
      question: "Hai lưu ý quan trọng khi sử dụng phương pháp nghiên cứu tài liệu liên quan là gì?",
      options: [
        "Đảm bảo tính chính xác, trung thực và bổ sung liên tục",
        "Thiết kế nhiều câu hỏi đóng mở và không gợi ý đáp án",
        "Ghi hình bí mật trong phòng họp và không cần lưu hồ sơ",
        "Chỉ xem văn bản cũ một lần duy nhất khi mới tuyển dụng"
      ],
      answer: 0,
      explanation: "Giáo trình nêu 2 lưu ý: tính chính xác/trung thực của văn bản, hồ sơ; và phải theo dõi bổ sung liên tục, có hệ thống.",
      sourceRef: "Mục 1.3.2 – Nghiên cứu tài liệu (PDF tr. 16)"
    },
    // Câu 42: 1.3.2 Nghiên cứu sản phẩm
    {
      id: "c1-q42",
      question: "Một trưởng phòng thiết kế nhận xét nhân viên có tính tỉ mỉ và cẩn trọng khi xem bản vẽ kỹ thuật mà nhân viên đó hoàn thành. Việc này phù hợp với phương pháp nào?",
      options: [
        "Phương pháp Anket thăm dò dư luận tập thể",
        "Phương pháp nghiên cứu sản phẩm của đối tượng",
        "Phương pháp đàm thoại dùng câu hỏi gián tiếp",
        "Phương pháp thực nghiệm tự nhiên theo nhóm"
      ],
      answer: 1,
      explanation: "Phương pháp nghiên cứu sản phẩm là thông qua các sản phẩm người đó làm ra để đoán định tâm lý của họ (giáo trình chỉ nêu 1 câu ngắn ở cuối mục 1.3.2).",
      sourceRef: "Mục 1.3.2 – Nghiên cứu sản phẩm (PDF tr. 16)"
    }
  ],

  coverage: [
    { section: "1.1.1.a – Khái niệm tâm lý", questions: "Câu 1, 2" },
    { section: "1.1.1.b (a) – Bản chất tự nhiên & đặc điểm hình ảnh tâm lý", questions: "Câu 3, 4, 5" },
    { section: "1.1.1.b (b) – Bản chất xã hội – lịch sử", questions: "Câu 6, 7, 8" },
    { section: "1.1.1.c – Vai trò của tâm lý & số liệu năng suất/tiềm năng", questions: "Câu 9, 10" },
    { section: "1.1.1.d – Chức năng của tâm lý (định hướng, điều khiển, kiểm tra – điều chỉnh)", questions: "Câu 11, 12" },
    { section: "1.1.1.e – Phân loại theo ý thức (có ý thức / vô thức / tiềm thức)", questions: "Câu 13, 14" },
    { section: "1.1.1.e – Phân loại theo thời gian & độ ổn định + sơ đồ PDF tr. 10", questions: "Câu 15, 16, 17, 18" },
    { section: "Mục lục 1.1.2 (không đánh số trong PDF tr. 10–11) – Đặc điểm cơ bản & 2 dạng hiện tượng", questions: "Câu 19, 20, 21" },
    { section: "1.2.1 – Khái niệm tâm lý học và tâm lý học quản lý", questions: "Câu 22, 23" },
    { section: "1.2.2 – Đối tượng nghiên cứu của tâm lý học quản lý", questions: "Câu 24, 25" },
    { section: "1.3.1 – Nguyên tắc nghiên cứu tâm lý người", questions: "Câu 26, 27, 28" },
    { section: "1.3.2 – Phương pháp quan sát", questions: "Câu 29, 30" },
    { section: "1.3.2 – Phương pháp thực nghiệm tự nhiên (thử bằng tình huống)", questions: "Câu 31, 32" },
    { section: "1.3.2 – Phương pháp đàm thoại (phỏng vấn)", questions: "Câu 33, 34" },
    { section: "1.3.2 – Phương pháp Anket (bản câu hỏi)", questions: "Câu 35, 36" },
    { section: "1.3.2 – Phương pháp trắc nghiệm tâm lý (Test)", questions: "Câu 37, 38, 39" },
    { section: "1.3.2 – Phương pháp nghiên cứu tài liệu liên quan", questions: "Câu 40, 41" },
    { section: "1.3.2 – Phương pháp nghiên cứu sản phẩm (cuối chương)", questions: "Câu 42" }
  ],

  essays: [
    {
      id: "c1-e1",
      type: "Tự luận",
      question: "Phân tích bản chất tự nhiên và bản chất xã hội – lịch sử của tâm lý người. Từ đó rút ra ý nghĩa thực tiễn đối với nhà quản lý trong doanh nghiệp.",
      outline: [
        "<strong>Nêu khái niệm tâm lý</strong> (Mục 1.1.1.a): sự phản ánh thế giới khách quan vào não người, biểu hiện qua lời nói, nét mặt (thái độ) và hành động.",
        "<strong>Bản chất tự nhiên:</strong> bác bỏ quan điểm trời sinh và cơ học (“não tiết ra tâm lý như gan tiết ra mật”); nhấn mạnh phản ánh đặc biệt qua hệ thần kinh/não bộ; hai đặc điểm của hình ảnh tâm lý là <em>sinh động, sáng tạo</em> và <em>tính chủ thể</em>.",
        "<strong>Bản chất xã hội – lịch sử:</strong> nguồn gốc xã hội quyết định; sản phẩm của hoạt động và giao tiếp; lĩnh hội kinh nghiệm văn hóa (giáo dục chủ đạo, hoạt động & giao tiếp quyết định); chịu chế ước của lịch sử cá nhân và cộng đồng.",
        "<strong>Ý nghĩa cho nhà quản lý:</strong> đặt nhân viên trong hoàn cảnh cụ thể; tôn trọng khác biệt cá nhân (tính chủ thể); tổ chức hoạt động nhóm và giao tiếp để hình thành nét tâm lý tích cực; quan tâm môi trường văn hóa doanh nghiệp."
      ],
      sourceRef: "Mục 1.1.1.a–b (PDF tr. 6–8)"
    },
    {
      id: "c1-e2",
      type: "Tự luận",
      question: "Phân biệt 3 loại hiện tượng tâm lý theo thời gian tồn tại và mức độ ổn định (quá trình tâm lý, trạng thái tâm lý, thuộc tính tâm lý) và nêu mối quan hệ giữa chúng.",
      outline: [
        "<strong>Quá trình tâm lý:</strong> thời gian ngắn, có mở đầu – diễn biến – kết thúc rõ; gồm 3 loại (nhận thức, cảm xúc, hành động ý chí).",
        "<strong>Trạng thái tâm lý:</strong> tương đối dài, làm nền cho quá trình và thuộc tính tâm lý; thường không rõ điểm đầu/cuối (tập trung, mệt mỏi, hồ hởi, bi quan...).",
        "<strong>Thuộc tính tâm lý:</strong> ổn định, bền vững, tạo nét riêng của cá nhân, có thể gắn cả đời nhưng vẫn đổi theo hoàn cảnh/tuổi tác (xu hướng, năng lực, tính cách, khí chất).",
        "<strong>Mối quan hệ:</strong> không tách rời mà luôn tác động, chi phối lẫn nhau (theo sơ đồ PDF tr. 10).",
        "<strong>Liên hệ doanh nghiệp:</strong> ví dụ một nhân viên đang mệt mỏi (trạng thái) làm giảm hiệu quả tư duy (quá trình), nhưng tính cách kiên trì (thuộc tính) vẫn giúp hoàn thành công việc."
      ],
      sourceRef: "Mục 1.1.1.e (PDF tr. 9–10)"
    },
    {
      id: "c1-e3",
      type: "Tình huống",
      question: "Một công ty chuẩn bị đề bạt một trưởng nhóm lên vị trí phó phòng kinh doanh nhưng chỉ dựa vào duy nhất 1 bài Test IQ để quyết định. Dựa vào mục 1.3.1 và 1.3.2, hãy nhận xét cách làm trên và đề xuất quy trình đánh giá phù hợp hơn.",
      outline: [
        "<strong>Nhận xét hạn chế:</strong> vi phạm <em>nguyên tắc tuyệt đối phải kết hợp nhiều phương pháp</em> (Mục 1.3.1); bài Test dù nhanh và lượng hóa nhưng có hạn chế là ít bộc lộ quá trình suy nghĩ và khó đảm bảo chuẩn hóa tuyệt đối.",
        "<strong>Đề xuất kết hợp đa phương pháp (Mục 1.3.2):</strong> (1) <em>Nghiên cứu tài liệu</em> (hồ sơ công tác, thành tích, cập nhật liên tục) + <em>nghiên cứu sản phẩm</em> (kết quả dự án/báo cáo đã làm); (2) <em>Thực nghiệm tự nhiên</em> (giao tình huống điều phối thực tế); (3) <em>Phỏng vấn (đàm thoại)</em> theo 3 giai đoạn để hiểu tâm tư, lập trường; (4) <em>Quan sát</em> biểu hiện hằng ngày trong điều kiện bình thường.",
        "<strong>Quán triệt nguyên tắc đảm bảo tính khách quan:</strong> chọn tiêu chuẩn rõ ràng, loại bỏ yếu tố ngoại lai và định kiến cá nhân."
      ],
      sourceRef: "Mục 1.3.1 – 1.3.2 (PDF tr. 13–16)"
    },
    {
      id: "c1-e4",
      type: "Tình huống",
      question: "Một phòng ban có không khí làm việc nặng nề, nhân viên hay im lặng và năng suất sụt giảm. Hãy vận dụng kiến thức Chương 1 về vai trò tâm lý, nguyên tắc khách quan và phương pháp Anket để đề xuất cách khảo sát nguyên nhân.",
      outline: [
        "<strong>Cơ sở lý thuyết (Mục 1.1.1.c):</strong> môi trường tâm lý tốt lành giúp tăng 20–30% năng suất lao động so với môi trường nặng nề, ức chế; bình thường con người mới dùng 20–30% tiềm năng.",
        "<strong>Áp dụng nguyên tắc khách quan (Mục 1.3.1):</strong> đảm bảo ẩn danh để loại bỏ yếu tố ngoại lai (nỗi sợ bị trù dập, ảnh hưởng đồng nghiệp), vì đối tượng có thể che giấu tâm lý.",
        "<strong>Thiết kế bản Anket (Mục 1.3.2):</strong> đủ 3 phần (tiếp xúc làm quen & hướng dẫn → nội dung chính đóng/mở về phân công, thu nhập, môi trường → tâm lý chức năng giảm căng thẳng, cảm ơn); câu hỏi rõ ràng, không gợi ý tốt/xấu, tế nhị với vấn đề nhạy cảm.",
        "<strong>Kết hợp thêm phương pháp khác:</strong> quan sát bầu không khí tập thể và đàm thoại riêng một số nhân sự để kiểm chứng chéo."
      ],
      sourceRef: "Mục 1.1.1.c, 1.3.1, 1.3.2 (PDF tr. 8, 13, 15)"
    }
  ]
});
