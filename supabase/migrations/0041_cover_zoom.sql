-- Cropping a cover the way a phone does it (Simon, Nov 2026).
--
-- 0040 added the point the photo is framed around. This adds how far it is
-- pinched in, which is the other half of a phone-style crop: drag to move,
-- zoom to crop closer.
--
-- The uploaded file is never touched. Only the framing is stored, so the
-- original survives and the crop can be redone later, as often as wanted,
-- with no loss of quality and no re-upload.
--
-- Null means not zoomed (1x). Capped at 3x because any club photo pinched
-- further than that turns to mush on a wide screen.
alter table events
  add column if not exists cover_zoom real
    check (cover_zoom is null or (cover_zoom >= 1 and cover_zoom <= 3));

comment on column events.cover_zoom is
  'How far the cover is zoomed in, 1-3. Null = not zoomed. Pairs with cover_focus_x/y.';
