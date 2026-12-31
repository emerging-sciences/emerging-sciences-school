// Google Apps Script. Token yahan NA likhein: Project Settings > Script Properties me BOT_TOKEN aur CHAT_ID dalein.
function doPost(e) {
  var cache = CacheService.getScriptCache(), count = Number(cache.get('n') || 0);
  if (count >= 10) return reply(false);
  cache.put('n', String(count + 1), 60);
  var p = PropertiesService.getScriptProperties(), d = JSON.parse(e.postData.contents);
  var msg = 'New doubt\nName: ' + String(d.name || '-').slice(0, 60) + '\nReply to: ' + String(d.contact || 'not given').slice(0, 80) + '\nClass: ' + String(d.cls || '-').slice(0, 20) + '\n\n' + String(d.text || '').slice(0, 800);
  var data = { chat_id: p.getProperty('CHAT_ID') };
  var method = 'sendMessage';
  if (d.photo && d.photo.length < 4000000) {
    method = 'sendPhoto';
    data.caption = msg;
    data.photo = Utilities.newBlob(Utilities.base64Decode(d.photo), 'image/jpeg', 'doubt.jpg');
  } else data.text = msg;
  var res = UrlFetchApp.fetch('https://api.telegram.org/bot' + p.getProperty('BOT_TOKEN') + '/' + method, { method: 'post', payload: data, muteHttpExceptions: true });
  return reply(res.getResponseCode() === 200);
}
function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
