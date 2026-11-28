-- contact_messages: stores validated contact form submissions
CREATE TABLE IF NOT EXISTS contact_messages (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        varchar(100) NOT NULL
                CHECK (char_length(trim(name)) BETWEEN 2 AND 100),
  email       varchar(254) NOT NULL
                CHECK (
                  char_length(trim(email)) <= 254
                  AND trim(email) ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
                ),
  subject     varchar(150) NOT NULL
                CHECK (char_length(trim(subject)) BETWEEN 3 AND 150),
  message     text         NOT NULL
                CHECK (char_length(trim(message)) BETWEEN 10 AND 5000),
  created_at  timestamptz  NOT NULL DEFAULT now()
);

-- Index for reviewing recent messages
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
  ON contact_messages (created_at DESC);

-- Optional: index for abuse review by email
CREATE INDEX IF NOT EXISTS idx_contact_messages_email
  ON contact_messages (email);

-- Enable Row Level Security
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Revoke direct table access from anon and authenticated roles
-- Writes happen only through the Express server using the service role key
REVOKE ALL ON contact_messages FROM anon, authenticated;

