-- Testimonials table (matches model Testimonial in prisma/schema.prisma),
-- seeded with the two testimonials the owner approved on Dec 13, 2026, both
-- with the customer's consent on file.
CREATE TABLE IF NOT EXISTS "Testimonial" (
  id             TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  quote          TEXT NOT NULL,
  name           TEXT NOT NULL,
  practice       TEXT,
  location       TEXT,
  purchase       TEXT,
  "productMatch" TEXT,
  email          TEXT,
  status         TEXT NOT NULL DEFAULT 'PENDING',
  source         TEXT NOT NULL DEFAULT 'ADMIN',
  consent        BOOLEAN NOT NULL DEFAULT false,
  "order"        INTEGER NOT NULL DEFAULT 0,
  "createdAt"    TIMESTAMPTZ(6) NOT NULL DEFAULT now(),
  "updatedAt"    TIMESTAMPTZ(6) NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "Testimonial_status_idx" ON "Testimonial" (status);

-- The site reads this table through Prisma (server-side, table owner), never
-- through Supabase's public API. RLS with no policies keeps submitters' emails
-- out of reach of the public anon key.
ALTER TABLE "Testimonial" ENABLE ROW LEVEL SECURITY;

INSERT INTO "Testimonial" (quote, name, practice, location, purchase, "productMatch", status, source, consent, "order")
SELECT * FROM (VALUES
  ('We bought the R5 dental chair from MP MedPharma for our practice, and we''re very happy with it. I''d recommend them to other clinics.',
   'Dr. Amr A.', 'Stockton Dental', 'California', 'R5 Dental Chair Unit', 'dental chair R5', 'APPROVED', 'ADMIN', true, 0),
  ('We purchased a Moria device from MP MedPharma for our surgery center, and we''re very satisfied with it.',
   'Dr. Magdy Bedda', NULL, 'Gleem, Alexandria, Egypt', NULL, NULL, 'APPROVED', 'ADMIN', true, 1)
) AS seed(quote, name, practice, location, purchase, "productMatch", status, source, consent, "order")
WHERE NOT EXISTS (SELECT 1 FROM "Testimonial");
