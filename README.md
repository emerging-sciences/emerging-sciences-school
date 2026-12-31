# Emerging Sciences

## Google Sheet
1. Nayi Google Sheet > File > Import > content-sheet-template.csv.
2. Har lecture/material/mock ke liye ek row.
3. File > Share > Publish to web > sheet tab, CSV > Publish.
4. Link ko config.js me SHEET_CSV ke quotes ke andar paste karke commit karein.

| column | kya likhna hai |
|---|---|
| class | 1 se 12 |
| subject | website par jo English naam hai, jaise Mathematics |
| medium | English ya Hindi (khali = dono) |
| type | lecture, material ya mock |
| chapter | chapter ka naam |
| title | lecture/material ka naam; built-in mock me test ka naam |
| link | https:// wala YouTube, Drive ya Google Form link |
| question, A, B, C, D, answer | sirf built-in mock ke liye; har question ek row; answer = A/B/C/D |

Published sheet public hoti hai: usme private data na rakhein. Built-in mock ke answers bhi dekhe ja sakte hain, isliye ye sirf practice ke liye hai.

## Doubt box ko Telegram se jodna
1. Telegram me @BotFather > /newbot. Token copy karein (kisi ko na dein, GitHub par na daalein).
2. Apne naye bot ko kholkar Start dabayein aur "hi" bhejein.
3. Browser me https://api.telegram.org/bot<TOKEN>/getUpdates kholein; "chat":{"id": ...} wala number CHAT_ID hai.
4. script.google.com > New project > telegram-doubt.gs ka code paste karein.
5. Project Settings > Script Properties: BOT_TOKEN aur CHAT_ID.
6. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Authorize karein.
7. /exec wala URL config.js me DOUBT_URL me paste karke commit karein.
