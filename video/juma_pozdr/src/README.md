# Поздравление «Джума мубарак» (12 с)

- `start.jpg` — стартовый кадр (vidIQ, GPT Image 2.6), клип — MiniMax H3 768p, 12 с, движение от первого лица к мечети.
- `overlay.js` — прозрачные надписи по языкам (рукописный Great Vibes + Montserrat, логотип и адрес канала): `node overlay.js` → `ov_<lang>.png`.
- Сборка: клип масштабируется до 1080×1920, надпись проявляется с 0,5 с, музыка `video/muzyka/3_juma_zima.m4a` с затуханием в конце.
- Публикация: `python3 post_video.py video/juma_pozdr juma_pozdr ru kz qq uz tj en`.
