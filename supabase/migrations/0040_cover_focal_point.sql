-- Let the uploader decide how a cover photo is framed (Simon, Nov 2026).
--
-- A cover is shown in several shapes — a 3:2 card and a wide page hero — so a
-- single stored focal point, applied as the image's object-position, re-crops
-- correctly everywhere without storing a separate crop per shape.
--
-- Null means "not chosen": the site keeps the top-anchored default, which is
-- what stops a standing paddler losing their head in the 3:2 card. Choosing a
-- point overrides it.
alter table events
  add column if not exists cover_focus_x smallint
    check (cover_focus_x is null or (cover_focus_x between 0 and 100)),
  add column if not exists cover_focus_y smallint
    check (cover_focus_y is null or (cover_focus_y between 0 and 100));

comment on column events.cover_focus_x is
  'Horizontal focal point of the cover, 0-100%. Null = use the default crop.';
comment on column events.cover_focus_y is
  'Vertical focal point of the cover, 0-100%. Null = use the default crop.';
