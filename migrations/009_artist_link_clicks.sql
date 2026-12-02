-- Anonymous click tally for artist share links (/bc/<artist>).
-- Stores only the artist slug and the time. No IP, cookie, or visitor id.
CREATE TABLE IF NOT EXISTS artist_link_clicks (
  id bigserial PRIMARY KEY,
  slug text NOT NULL,
  clicked_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS artist_link_clicks_slug_idx ON artist_link_clicks (slug);
