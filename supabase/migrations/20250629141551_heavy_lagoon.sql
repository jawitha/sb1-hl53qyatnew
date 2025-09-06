/*
  # Add language column to snippets table

  1. Schema Changes
    - Add `language` column to `snippets` table (text, default: 'English')
    - Update existing snippets to have default language value
    - Add index for better query performance

  2. Security
    - No changes to RLS policies needed
    - Existing policies will work with new column
*/

-- Add language column to snippets table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'snippets' AND column_name = 'language'
  ) THEN
    ALTER TABLE snippets ADD COLUMN language text DEFAULT 'English';
  END IF;
END $$;

-- Update existing snippets to have default language
UPDATE snippets SET language = 'English' WHERE language IS NULL;

-- Make language column not null with default
ALTER TABLE snippets ALTER COLUMN language SET NOT NULL;
ALTER TABLE snippets ALTER COLUMN language SET DEFAULT 'English';

-- Add check constraint for valid languages
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.constraint_column_usage
    WHERE constraint_name = 'valid_language'
  ) THEN
    ALTER TABLE snippets ADD CONSTRAINT valid_language 
    CHECK (language IN ('English', 'Spanish', 'Hindi', 'French', 'German', 'Arabic', 'Chinese'));
  END IF;
END $$;

-- Create index for language filtering
CREATE INDEX IF NOT EXISTS snippets_language_idx ON snippets(language);