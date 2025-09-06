/*
  # Create snippets table and set up RLS policies

  1. New Tables
    - `snippets`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `content` (text)
      - `platform` (text)
      - `tone` (text)
      - `tags` (text[])
      - `scheduled_at` (timestamptz)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `snippets` table
    - Add policies for:
      - Users can read their own snippets
      - Users can insert their own snippets
      - Users can update their own snippets
      - Users can delete their own snippets
    - Add check constraint for free tier snippet limit
*/

-- Create snippets table
CREATE TABLE IF NOT EXISTS snippets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  platform text NOT NULL,
  tone text NOT NULL,
  tags text[] DEFAULT '{}',
  scheduled_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  
  -- Add check constraints for valid platforms and tones
  CONSTRAINT valid_platform CHECK (platform IN ('Instagram', 'Twitter', 'LinkedIn', 'TikTok')),
  CONSTRAINT valid_tone CHECK (tone IN ('Professional', 'Casual', 'Humorous', 'Inspirational', 'Educational'))
);

-- Enable Row Level Security
ALTER TABLE snippets ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can read own snippets"
  ON snippets
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own snippets"
  ON snippets
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id AND
    -- Free tier users are limited to 30 snippets
    (
      SELECT COUNT(*) 
      FROM snippets 
      WHERE user_id = auth.uid()
    ) < 30
  );

CREATE POLICY "Users can update own snippets"
  ON snippets
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own snippets"
  ON snippets
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS snippets_user_id_idx ON snippets(user_id);
CREATE INDEX IF NOT EXISTS snippets_scheduled_at_idx ON snippets(scheduled_at);
CREATE INDEX IF NOT EXISTS snippets_created_at_idx ON snippets(created_at);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_snippets_updated_at
  BEFORE UPDATE ON snippets
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();