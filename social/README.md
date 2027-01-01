# Instagram и TikTok @nur.dua.kz — автопостинг (решение владельца, 28.12.2026)

Каждый день в Instagram и TikTok @nur.dua.kz уходят **все посты канала @nur_dua_kz** в то же время (Ташкент),
кроме ночного аудио 22:00 (владелец: «не ставить»). Публикует vidIQ по расписанию.

- Instagram: platformAccountId `29697399819917568`
- TikTok: platformAccountId `_000U-0aRnVsT7YLu_kN6dejtpXKy5FnLmIE`; настройки выбрал владелец:
  privacyLevel `PUBLIC_TO_EVERYONE`, allowComment `true`, musicUsageConfirmed `true`, autoAddMusic `false`.

## Как поставить день
1. `python3 social/build.py ГГГГ-ММ-ДД` → `social/media/<дата>/plan.json` + картинки 1080×1350
   (карточка 06:30 из `out/kz`, текстовые посты — `social/slides.js`, ролики — из `video/schedule.json`).
2. Посмотреть картинки (не обрезан ли текст), закоммитить и запушить.
3. Каждую картинку — `vidiq_upload_image` по raw-ссылке
   `https://raw.githubusercontent.com/dulatun-source/nur-kanal/<sha>/<путь>`; ролик — `vidiq_video_upload` по такой же ссылке.
4. На каждый пост — `vidiq_social_post_draft_create` (Instagram + TikTok, `publishAt` с `+05:00`,
   у TikTok-фото `title` = первая строка, до 90 знаков), затем `vidiq_social_post_publish`.
5. postId записать в `social/media/<дата>/scheduled.json`.

## Старые посты (владелец, 28.12.2026: «По 6 в день»)
`social/archive.json` (из `social/archive.py`) — 117 старых постов канала до 29.12, по 6 в день
в слоты 07:30, 11:00, 14:00, 15:00, 17:00, 22:30 (29.12 → 17.01). Посты о джуме — в пятницу.
`build.py` берёт их сам; ставятся так же, как обычные.

## Лимит TikTok
vidIQ пускает в TikTok около 10 постов в сутки (pacing `daily_limit`), Instagram — все 14.
Если у TikTok-назначения черновика есть `pacing`, его не публикуем (publish с `publicationIds` только Instagram),
а пару postId/publicationId дописываем в `social/tiktok_queue.json`. Каждый день, когда в TikTok есть место,
берём из очереди первые: `draft_update` (TikTok publishAt на свободное время дня) → publish с этим publicationId.
Между постами в одном аккаунте — не меньше часа (pacing `too_close`).

## Ролики о битвах в Instagram/TikTok
Идут по хронологии: Бадр (IG 29.12 19:00, TikTok 30.12 09:00), Ухуд (IG 29.12 20:00, TikTok 30.12 20:00),
далее — по video/schedule.json. В TikTok ролик битвы не раньше предыдущей битвы.

## Только посты Telegram (решение владельца 29.12.2026)
«Сделай точно как в тг каналах. Много постов не надо»: старые посты (archive.json) больше не ставятся,
очередь TikTok очищена. В Instagram и TikTok идут только посты @nur_dua_kz этого дня (без ночного аудио).
Если TikTok упирается в дневной лимит — у TikTok-назначения ставим `allowDeferral: true` (время то же):
vidIQ сам выпускает пост, как только освободится место. suggestedPublishAt у vidIQ меняется от вызова к вызову, вручную не подбираем.
TikTok-пост не ставить ближе часа к другому (12:30 → 13:30, если в 12:30 уже что-то стоит).

## Формат роликов (одобрено владельцем 29.12.2026)
`build.py` делает копию ролика для Reels/TikTok: кадр уменьшен на 5 % (1000 px) и стоит по центру
1080×1920 на фоне цвета края ролика → `social/media/<дата>/v<ЧЧММ>.mp4`. В план идёт эта копия.
Вариант 880 px сверху (утро 29.12) владелец отклонил: много пустого места.
Telegram получает исходный ролик. Уже вышедшие посты не переделываем.

- Ролики, которые владелец прислал сам, ставятся в IG/TikTok сразу; их postId уже есть в `social/media/<дата>/scheduled.json` — ежедневная задача такие посты не ставит повторно (дописывает файл, не перезаписывает).
- Подпись к ролику (владелец 30.12.2026): арабский оригинал + смысл на языке канала (ru — русский, kz — казахский и т. д.); в IG/TikTok — казахский.

## Анонсы «в HH:MM будет пост» (владелец 01.01.2027)
Если в подписи есть строка-анонс поста на время, которого нет в Instagram/TikTok
(например «бүгін 16:30-да пайдалы пост болады»), в IG/TikTok эту строку удалять.
