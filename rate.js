// قراءة سعر الدولار من نص القناة (6 أرقام لكل 100$) — تقبل كل طرق الكتابة:
// 170,200 / 170.200 / 170200 / 170 200 / ١٧٠٬٢٠٠
// ترجع الرقم بدون فواصل ("170200") أو null إذا ما موجود
const NUM = '(\\d{3})[.,،٫٬ ]?(\\d{3})(?!\\d)';
const SELL = new RegExp('البيع[^\\d]{0,40}' + NUM);
// يقبل صيغ الشراء المختلفة من المصدر: "الشراء" / "لشراء" / "شراء"
const BUY = new RegExp('(?:ال|ل)?شراء[^\\d]{0,40}' + NUM);
const latin = (t) => t.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660);
function pick(re, text) {
  const m = latin(text).match(re);
  return m ? m[1] + m[2] : null;
}
const readSell = (text) => pick(SELL, text);
const readBuy = (text) => pick(BUY, text);
module.exports = { readSell, readBuy };
