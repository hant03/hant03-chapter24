/**
 * LƯU BÚT · Chapter 24 — lưu lời chúc vào Google Sheet (miễn phí)
 *
 * Cách dùng:
 * 1. Tạo một Google Sheet mới (tên tuỳ ý).
 * 2. Menu Tiện ích mở rộng > Apps Script, xoá code mẫu, dán toàn bộ file này vào, bấm Lưu.
 * 3. Bấm Triển khai > Triển khai mới > chọn loại "Ứng dụng web":
 *      - Thực thi với tư cách: Tôi
 *      - Người có quyền truy cập: Bất kỳ ai
 *    Bấm Triển khai, cấp quyền, rồi sao chép "URL ứng dụng web" (dạng https://script.google.com/macros/s/.../exec).
 * 4. Mở js/main.js, dán URL vào dòng:  const GUESTBOOK_URL = "....";
 * Xong! Lời chúc của mọi người sẽ hiện trong Sheet và trên website.
 */

const SHEET_NAME = "LuuBut";

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(["Thời gian", "Tên", "Lời chúc", "Biểu tượng"]);
  }
  return sh;
}

function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1);
  const data = rows
    .filter(r => r[1] && r[2])
    .map(r => ({ time: r[0], name: String(r[1]), msg: String(r[2]), icon: String(r[3] || "heart") }))
    .reverse();
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const d = JSON.parse(e.postData.contents || "{}");
    const name = String(d.name || "").trim().slice(0, 40);
    const msg = String(d.msg || "").trim().slice(0, 500);
    const icons = ["heart", "crown", "cake", "flower", "sparkle"];
    const icon = icons.indexOf(d.icon) >= 0 ? d.icon : "heart";
    if (name && msg) sheet_().appendRow([new Date(), name, msg, icon]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
